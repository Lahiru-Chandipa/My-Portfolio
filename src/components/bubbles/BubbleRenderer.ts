import type { BubblePhysics } from './BubblePhysics';
import {
  BG_FRAGMENT_SHADER,
  BG_VERTEX_SHADER,
  BUBBLE_FRAGMENT_SHADER,
  BUBBLE_VERTEX_SHADER,
  ORB_FRAGMENT_SHADER,
  ORB_VERTEX_SHADER,
} from './BubbleShaders';

interface InstancedApi {
  drawArraysInstanced: (mode: number, first: number, count: number, primcount: number) => void;
  vertexAttribDivisor: (index: number, divisor: number) => void;
}

const INSTANCE_FLOATS = 5; // x, y, z, radius, seed
const INSTANCE_STRIDE_BYTES = INSTANCE_FLOATS * Float32Array.BYTES_PER_ELEMENT;
const QUAD_VERTICES = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
const CAMERA_FOCAL = 1.65;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertexSrc: string,
  fragmentSrc: string
): WebGLProgram | null {
  const vert = compileShader(gl, gl.VERTEX_SHADER, vertexSrc);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSrc);
  if (!vert || !frag) {
    if (vert) gl.deleteShader(vert);
    if (frag) gl.deleteShader(frag);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    return null;
  }

  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

export class BubbleRenderer {
  private readonly gl: WebGLRenderingContext;
  private readonly instanced: InstancedApi;

  private readonly bgProgram: WebGLProgram;
  private readonly bubbleProgram: WebGLProgram;
  private readonly orbProgram: WebGLProgram;

  private readonly quadBuffer: WebGLBuffer;
  private readonly instanceBuffer: WebGLBuffer;

  // Attribute locations
  private readonly bgQuadLoc: number;
  private readonly bubbleQuadLoc: number;
  private readonly bubblePosRadLoc: number;
  private readonly bubbleSeedLoc: number;
  private readonly orbQuadLoc: number;

  // Uniform locations
  private readonly bgResLoc: WebGLUniformLocation | null;
  private readonly bgLightNdcLoc: WebGLUniformLocation | null;
  private readonly bgLightStrengthLoc: WebGLUniformLocation | null;

  private readonly bubbleCamLoc: WebGLUniformLocation | null;
  private readonly bubbleFocalLoc: WebGLUniformLocation | null;
  private readonly bubbleAspectLoc: WebGLUniformLocation | null;
  private readonly bubbleLightPosLoc: WebGLUniformLocation | null;
  private readonly bubbleLightStrengthLoc: WebGLUniformLocation | null;
  private readonly bubbleQualityLoc: WebGLUniformLocation | null;

  private readonly orbCamLoc: WebGLUniformLocation | null;
  private readonly orbLightPosLoc: WebGLUniformLocation | null;
  private readonly orbRadiusLoc: WebGLUniformLocation | null;
  private readonly orbFocalLoc: WebGLUniformLocation | null;
  private readonly orbAspectLoc: WebGLUniformLocation | null;
  private readonly orbLightStrengthLoc: WebGLUniformLocation | null;

  // Pre-allocated sort & instance upload buffers (zero per-frame GC)
  private readonly order: Int32Array;
  private readonly instanceData: Float32Array;
  private readonly maxInstances: number;

  private aspect = 1;
  private pixelWidth = 1;
  private pixelHeight = 1;

  readonly cameraZ = 13.5;

  static create(canvas: HTMLCanvasElement, maxInstances: number): BubbleRenderer | null {
    const contextAttrs: WebGLContextAttributes = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    };

    const gl2 = canvas.getContext('webgl2', contextAttrs);
    if (gl2) {
      const instanced: InstancedApi = {
        drawArraysInstanced: (m, f, c, p) => gl2.drawArraysInstanced(m, f, c, p),
        vertexAttribDivisor: (i, d) => gl2.vertexAttribDivisor(i, d),
      };
      return BubbleRenderer.init(gl2, instanced, maxInstances);
    }

    const gl1 = canvas.getContext('webgl', contextAttrs);
    if (!gl1) return null;
    const ext = gl1.getExtension('ANGLE_instanced_arrays');
    if (!ext) return null;

    const instanced: InstancedApi = {
      drawArraysInstanced: (m, f, c, p) => ext.drawArraysInstancedANGLE(m, f, c, p),
      vertexAttribDivisor: (i, d) => ext.vertexAttribDivisorANGLE(i, d),
    };
    return BubbleRenderer.init(gl1, instanced, maxInstances);
  }

  private static init(
    gl: WebGLRenderingContext,
    instanced: InstancedApi,
    maxInstances: number
  ): BubbleRenderer | null {
    const bgProgram = createProgram(gl, BG_VERTEX_SHADER, BG_FRAGMENT_SHADER);
    const bubbleProgram = createProgram(gl, BUBBLE_VERTEX_SHADER, BUBBLE_FRAGMENT_SHADER);
    const orbProgram = createProgram(gl, ORB_VERTEX_SHADER, ORB_FRAGMENT_SHADER);
    const quadBuffer = gl.createBuffer();
    const instanceBuffer = gl.createBuffer();

    if (!bgProgram || !bubbleProgram || !orbProgram || !quadBuffer || !instanceBuffer) {
      if (bgProgram) gl.deleteProgram(bgProgram);
      if (bubbleProgram) gl.deleteProgram(bubbleProgram);
      if (orbProgram) gl.deleteProgram(orbProgram);
      if (quadBuffer) gl.deleteBuffer(quadBuffer);
      if (instanceBuffer) gl.deleteBuffer(instanceBuffer);
      return null;
    }

    return new BubbleRenderer(
      gl,
      instanced,
      bgProgram,
      bubbleProgram,
      orbProgram,
      quadBuffer,
      instanceBuffer,
      maxInstances
    );
  }

  private constructor(
    gl: WebGLRenderingContext,
    instanced: InstancedApi,
    bgProgram: WebGLProgram,
    bubbleProgram: WebGLProgram,
    orbProgram: WebGLProgram,
    quadBuffer: WebGLBuffer,
    instanceBuffer: WebGLBuffer,
    maxInstances: number
  ) {
    this.gl = gl;
    this.instanced = instanced;
    this.bgProgram = bgProgram;
    this.bubbleProgram = bubbleProgram;
    this.orbProgram = orbProgram;
    this.quadBuffer = quadBuffer;
    this.instanceBuffer = instanceBuffer;
    this.maxInstances = maxInstances;

    this.order = new Int32Array(maxInstances);
    for (let i = 0; i < maxInstances; i++) this.order[i] = i;
    this.instanceData = new Float32Array(maxInstances * INSTANCE_FLOATS);

    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, QUAD_VERTICES, gl.STATIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, this.instanceData.byteLength, gl.DYNAMIC_DRAW);

    this.bgQuadLoc = gl.getAttribLocation(bgProgram, 'a_quad');
    this.bgResLoc = gl.getUniformLocation(bgProgram, 'u_resolution');
    this.bgLightNdcLoc = gl.getUniformLocation(bgProgram, 'u_lightNdc');
    this.bgLightStrengthLoc = gl.getUniformLocation(bgProgram, 'u_lightStrength');

    this.bubbleQuadLoc = gl.getAttribLocation(bubbleProgram, 'a_quad');
    this.bubblePosRadLoc = gl.getAttribLocation(bubbleProgram, 'a_instancePosRad');
    this.bubbleSeedLoc = gl.getAttribLocation(bubbleProgram, 'a_instanceSeed');
    this.bubbleCamLoc = gl.getUniformLocation(bubbleProgram, 'u_cameraPos');
    this.bubbleFocalLoc = gl.getUniformLocation(bubbleProgram, 'u_focal');
    this.bubbleAspectLoc = gl.getUniformLocation(bubbleProgram, 'u_aspect');
    this.bubbleLightPosLoc = gl.getUniformLocation(bubbleProgram, 'u_lightPos');
    this.bubbleLightStrengthLoc = gl.getUniformLocation(bubbleProgram, 'u_lightStrength');
    this.bubbleQualityLoc = gl.getUniformLocation(bubbleProgram, 'u_quality');

    this.orbQuadLoc = gl.getAttribLocation(orbProgram, 'a_quad');
    this.orbCamLoc = gl.getUniformLocation(orbProgram, 'u_cameraPos');
    this.orbLightPosLoc = gl.getUniformLocation(orbProgram, 'u_lightPos');
    this.orbRadiusLoc = gl.getUniformLocation(orbProgram, 'u_orbRadius');
    this.orbFocalLoc = gl.getUniformLocation(orbProgram, 'u_focal');
    this.orbAspectLoc = gl.getUniformLocation(orbProgram, 'u_aspect');
    this.orbLightStrengthLoc = gl.getUniformLocation(orbProgram, 'u_lightStrength');
  }

  resize(cssWidth: number, cssHeight: number, dpr: number) {
    this.pixelWidth = Math.max(1, Math.floor(cssWidth * dpr));
    this.pixelHeight = Math.max(1, Math.floor(cssHeight * dpr));
    this.aspect = this.pixelWidth / this.pixelHeight;

    const canvas = this.gl.canvas as HTMLCanvasElement;
    canvas.width = this.pixelWidth;
    canvas.height = this.pixelHeight;
    this.gl.viewport(0, 0, this.pixelWidth, this.pixelHeight);
  }

  /** Computes visible world half-extents at the Z = 0 plane so physics fills any screen ratio. */
  getWorldHalfExtents(): { halfX: number; halfY: number } {
    const halfY = this.cameraZ / CAMERA_FOCAL;
    return { halfX: halfY * this.aspect, halfY };
  }

  /** Converts normalized screen coordinates (-1..1) to world space on the given Z plane. */
  ndcToWorld(ndcX: number, ndcY: number, planeZ: number, camX: number, camY: number) {
    const distZ = this.cameraZ - planeZ;
    return {
      x: camX + (ndcX * distZ * this.aspect) / CAMERA_FOCAL,
      y: camY + (ndcY * distZ) / CAMERA_FOCAL,
      z: planeZ,
    };
  }

  private drawBubbleBatch(startInstance: number, instanceCount: number) {
    if (instanceCount <= 0) return;
    const { gl, instanced } = this;
    const baseOffset = startInstance * INSTANCE_STRIDE_BYTES;

    gl.bindBuffer(gl.ARRAY_BUFFER, this.instanceBuffer);
    gl.enableVertexAttribArray(this.bubblePosRadLoc);
    gl.vertexAttribPointer(this.bubblePosRadLoc, 4, gl.FLOAT, false, INSTANCE_STRIDE_BYTES, baseOffset);
    instanced.vertexAttribDivisor(this.bubblePosRadLoc, 1);

    gl.enableVertexAttribArray(this.bubbleSeedLoc);
    gl.vertexAttribPointer(
      this.bubbleSeedLoc,
      1,
      gl.FLOAT,
      false,
      INSTANCE_STRIDE_BYTES,
      baseOffset + 16
    );
    instanced.vertexAttribDivisor(this.bubbleSeedLoc, 1);

    instanced.drawArraysInstanced(gl.TRIANGLES, 0, 6, instanceCount);

    instanced.vertexAttribDivisor(this.bubblePosRadLoc, 0);
    instanced.vertexAttribDivisor(this.bubbleSeedLoc, 0);
    gl.disableVertexAttribArray(this.bubblePosRadLoc);
    gl.disableVertexAttribArray(this.bubbleSeedLoc);
  }

  render(
    physics: BubblePhysics,
    camX: number,
    camY: number,
    lightX: number,
    lightY: number,
    lightZ: number,
    lightStrength: number,
    highQuality: boolean
  ) {
    const { gl, order, instanceData } = this;
    const count = Math.min(physics.count, this.maxInstances);
    const { posX, posY, posZ, radius, seed } = physics;

    // Nearly-sorted insertion sort (back-to-front: smallest Z farthest from cameraZ)
    for (let i = 1; i < count; i++) {
      const key = order[i];
      const keyZ = posZ[key];
      let j = i - 1;
      while (j >= 0 && posZ[order[j]] > keyZ) {
        order[j + 1] = order[j];
        j--;
      }
      order[j + 1] = key;
    }

    // Pack sorted instances into typed buffer & find depth split around lightZ
    let splitIndex = 0;
    for (let i = 0; i < count; i++) {
      const idx = order[i];
      const z = posZ[idx];
      if (z < lightZ) splitIndex = i + 1;

      const offset = i * INSTANCE_FLOATS;
      instanceData[offset] = posX[idx];
      instanceData[offset + 1] = posY[idx];
      instanceData[offset + 2] = z;
      instanceData[offset + 3] = radius[idx];
      instanceData[offset + 4] = seed[idx];
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, this.instanceBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, instanceData.subarray(0, count * INSTANCE_FLOATS));

    // Project 3D cursor light to NDC for atmospheric scatter pass
    const lightDistZ = Math.max(1, this.cameraZ - lightZ);
    const lightNdcX = ((lightX - camX) * CAMERA_FOCAL) / (lightDistZ * this.aspect);
    const lightNdcY = ((lightY - camY) * CAMERA_FOCAL) / lightDistZ;

    // 1. Background studio void + volumetric cursor light scatter
    gl.disable(gl.BLEND);
    gl.useProgram(this.bgProgram);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
    gl.enableVertexAttribArray(this.bgQuadLoc);
    gl.vertexAttribPointer(this.bgQuadLoc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(this.bgResLoc, this.pixelWidth, this.pixelHeight);
    gl.uniform2f(this.bgLightNdcLoc, lightNdcX, lightNdcY);
    gl.uniform1f(this.bgLightStrengthLoc, lightStrength);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.disableVertexAttribArray(this.bgQuadLoc);

    // 2. Back glass bubbles (behind cursor light orb)
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(this.bubbleProgram);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
    gl.enableVertexAttribArray(this.bubbleQuadLoc);
    gl.vertexAttribPointer(this.bubbleQuadLoc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3f(this.bubbleCamLoc, camX, camY, this.cameraZ);
    gl.uniform1f(this.bubbleFocalLoc, CAMERA_FOCAL);
    gl.uniform1f(this.bubbleAspectLoc, this.aspect);
    gl.uniform3f(this.bubbleLightPosLoc, lightX, lightY, lightZ);
    gl.uniform1f(this.bubbleLightStrengthLoc, lightStrength);
    gl.uniform1f(this.bubbleQualityLoc, highQuality ? 1.0 : 0.0);

    this.drawBubbleBatch(0, splitIndex);
    gl.disableVertexAttribArray(this.bubbleQuadLoc);

    // 3. 3D cursor light orb rendered at its true Z-depth
    gl.useProgram(this.orbProgram);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
    gl.enableVertexAttribArray(this.orbQuadLoc);
    gl.vertexAttribPointer(this.orbQuadLoc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3f(this.orbCamLoc, camX, camY, this.cameraZ);
    gl.uniform3f(this.orbLightPosLoc, lightX, lightY, lightZ);
    gl.uniform1f(this.orbRadiusLoc, 0.85);
    gl.uniform1f(this.orbFocalLoc, CAMERA_FOCAL);
    gl.uniform1f(this.orbAspectLoc, this.aspect);
    gl.uniform1f(this.orbLightStrengthLoc, lightStrength);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.disableVertexAttribArray(this.orbQuadLoc);

    // 4. Front glass bubbles (passing in front of the glowing orb for authentic silhouette depth!)
    gl.useProgram(this.bubbleProgram);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
    gl.enableVertexAttribArray(this.bubbleQuadLoc);
    gl.vertexAttribPointer(this.bubbleQuadLoc, 2, gl.FLOAT, false, 0, 0);
    this.drawBubbleBatch(splitIndex, count - splitIndex);
    gl.disableVertexAttribArray(this.bubbleQuadLoc);
  }

  dispose() {
    const { gl } = this;
    gl.deleteBuffer(this.quadBuffer);
    gl.deleteBuffer(this.instanceBuffer);
    gl.deleteProgram(this.bgProgram);
    gl.deleteProgram(this.bubbleProgram);
    gl.deleteProgram(this.orbProgram);
  }
}
