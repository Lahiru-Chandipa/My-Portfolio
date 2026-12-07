/**
 * Zero-allocation 3D bubble physics engine combining:
 * - O(N) spatial hash grid (intrusive linked lists in Int32Arrays)
 * - Boids collective schooling (separation, alignment, cohesion)
 * - Soft elastic sphere-to-sphere collision response
 * - Smooth organic 3D flow currents & cursor interaction field
 */

export interface PhysicsConfig {
  count: number;
  boundsX: number;
  boundsY: number;
  boundsZ: number;
}

const HASH_TABLE_SIZE = 4096; // Power of 2 for fast bitmasking
const HASH_MASK = HASH_TABLE_SIZE - 1;
const CELL_SIZE = 1.65;
const INV_CELL_SIZE = 1 / CELL_SIZE;

const MAX_SPEED = 5.6;
const MIN_SPEED = 0.68;
const NEIGHBOR_RADIUS = 2.35;
const NEIGHBOR_RADIUS_SQ = NEIGHBOR_RADIUS * NEIGHBOR_RADIUS;

export class BubblePhysics {
  readonly count: number;
  readonly posX: Float32Array;
  readonly posY: Float32Array;
  readonly posZ: Float32Array;
  readonly velX: Float32Array;
  readonly velY: Float32Array;
  readonly velZ: Float32Array;
  readonly radius: Float32Array;
  readonly seed: Float32Array;

  boundsX: number;
  boundsY: number;
  boundsZ: number;

  // Pre-allocated spatial hash linked-list buffers (zero per-frame GC)
  private readonly cellHead = new Int32Array(HASH_TABLE_SIZE);
  private readonly nextNode: Int32Array;

  constructor({ count, boundsX, boundsY, boundsZ }: PhysicsConfig) {
    this.count = count;
    this.boundsX = boundsX;
    this.boundsY = boundsY;
    this.boundsZ = boundsZ;

    this.posX = new Float32Array(count);
    this.posY = new Float32Array(count);
    this.posZ = new Float32Array(count);
    this.velX = new Float32Array(count);
    this.velY = new Float32Array(count);
    this.velZ = new Float32Array(count);
    this.radius = new Float32Array(count);
    this.seed = new Float32Array(count);
    this.nextNode = new Int32Array(count);

    this.initialize();
  }

  private initialize() {
    for (let i = 0; i < this.count; i++) {
      // Natural asymmetric distribution (richer clusters + airy open spaces)
      const clusterBias = Math.random() < 0.48;
      if (clusterBias) {
        const u = Math.pow(Math.random(), 1.55);
        this.posX[i] = -this.boundsX * 0.98 + u * this.boundsX * 1.35;
      } else {
        this.posX[i] = (Math.random() * 2 - 1) * this.boundsX;
      }

      this.posY[i] = (Math.random() * 2 - 1) * this.boundsY;
      this.posZ[i] = (Math.random() * 2 - 1) * this.boundsZ;

      const angle = Math.random() * Math.PI * 2;
      const elev = (Math.random() * 2 - 1) * 0.7;
      const speed = 1.1 + Math.random() * 1.5;
      this.velX[i] = Math.cos(angle) * Math.cos(elev) * speed;
      this.velY[i] = Math.sin(elev) * speed;
      this.velZ[i] = Math.sin(angle) * Math.cos(elev) * speed;

      // Varied physical sphere radii (small micro-pearls to large hero glass spheres)
      const roll = Math.random();
      this.radius[i] =
        roll > 0.91
          ? 0.48 + Math.random() * 0.34
          : roll > 0.56
            ? 0.25 + Math.random() * 0.22
            : 0.11 + Math.random() * 0.14;

      this.seed[i] = Math.random();
    }
  }

  setBounds(boundsX: number, boundsY: number, boundsZ: number) {
    this.boundsX = boundsX;
    this.boundsY = boundsY;
    this.boundsZ = boundsZ;
  }

  private hashCell(cx: number, cy: number, cz: number): number {
    return ((cx * 73856093) ^ (cy * 19349663) ^ (cz * 83492791)) & HASH_MASK;
  }

  private rebuildGrid() {
    this.cellHead.fill(-1);
    const { count, posX, posY, posZ, cellHead, nextNode } = this;

    for (let i = 0; i < count; i++) {
      const cx = Math.floor(posX[i] * INV_CELL_SIZE);
      const cy = Math.floor(posY[i] * INV_CELL_SIZE);
      const cz = Math.floor(posZ[i] * INV_CELL_SIZE);
      const h = this.hashCell(cx, cy, cz);
      nextNode[i] = cellHead[h];
      cellHead[h] = i;
    }
  }

  /**
   * Advances the 3D simulation by `dt` seconds.
   * `cursorActive` scales the smooth repulsion/swirl around `(cursorX, cursorY, cursorZ)`.
   */
  step(
    dt: number,
    timeSec: number,
    cursorX: number,
    cursorY: number,
    cursorZ: number,
    cursorActive: number
  ) {
    const safeDt = Math.min(0.033, Math.max(0.004, dt));
    const {
      count,
      posX,
      posY,
      posZ,
      velX,
      velY,
      velZ,
      radius,
      seed,
      cellHead,
      nextNode,
      boundsX,
      boundsY,
      boundsZ,
    } = this;

    this.rebuildGrid();

    const cursorRadius = 4.2;
    const cursorRadiusSq = cursorRadius * cursorRadius;

    for (let i = 0; i < count; i++) {
      const px = posX[i];
      const py = posY[i];
      const pz = posZ[i];
      const ri = radius[i];

      const cx = Math.floor(px * INV_CELL_SIZE);
      const cy = Math.floor(py * INV_CELL_SIZE);
      const cz = Math.floor(pz * INV_CELL_SIZE);

      let sepX = 0, sepY = 0, sepZ = 0;
      let aliX = 0, aliY = 0, aliZ = 0;
      let cohX = 0, cohY = 0, cohZ = 0;
      let neighbors = 0;

      // Visit 3x3x3 neighboring spatial hash cells
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          for (let oz = -1; oz <= 1; oz++) {
            let j = cellHead[this.hashCell(cx + ox, cy + oy, cz + oz)];
            while (j !== -1) {
              if (j !== i) {
                const dx = px - posX[j];
                const dy = py - posY[j];
                const dz = pz - posZ[j];
                const distSq = dx * dx + dy * dy + dz * dz;

                if (distSq > 1e-6 && distSq < NEIGHBOR_RADIUS_SQ) {
                  const dist = Math.sqrt(distSq);
                  const minDist = ri + radius[j] + 0.08;

                  if (dist < minDist) {
                    // Soft elastic sphere-to-sphere collision response & de-penetration
                    const overlap = minDist - dist;
                    const invDist = 1 / dist;
                    const nx = dx * invDist;
                    const ny = dy * invDist;
                    const nz = dz * invDist;

                    // Mass proportional to radius^3 so small bubbles yield gracefully to large ones
                    const massI = ri * ri * ri;
                    const rj = radius[j];
                    const massJ = rj * rj * rj;
                    const share = massJ / (massI + massJ);

                    const push = overlap * 0.42 * share;
                    posX[i] += nx * push;
                    posY[i] += ny * push;
                    posZ[i] += nz * push;

                    // Gentle relative velocity impulse along contact normal
                    const rvx = velX[i] - velX[j];
                    const rvy = velY[i] - velY[j];
                    const rvz = velZ[i] - velZ[j];
                    const velAlongNormal = rvx * nx + rvy * ny + rvz * nz;
                    if (velAlongNormal < 0) {
                      const impulse = -1.25 * velAlongNormal * share;
                      velX[i] += nx * impulse;
                      velY[i] += ny * impulse;
                      velZ[i] += nz * impulse;
                    }
                  } else {
                    // Collective Boids schooling forces
                    const invDist = 1 / dist;
                    const weight = 1 - dist / NEIGHBOR_RADIUS;

                    // Soft personal spacing
                    if (dist < minDist + 0.7) {
                      const repulse = (minDist + 0.7 - dist) * invDist;
                      sepX += dx * repulse;
                      sepY += dy * repulse;
                      sepZ += dz * repulse;
                    }

                    aliX += velX[j] * weight;
                    aliY += velY[j] * weight;
                    aliZ += velZ[j] * weight;

                    cohX += posX[j] * weight;
                    cohY += posY[j] * weight;
                    cohZ += posZ[j] * weight;
                    neighbors += weight;
                  }
                }
              }
              j = nextNode[j];
            }
          }
        }
      }

      let ax = sepX * 1.45;
      let ay = sepY * 1.45;
      let az = sepZ * 1.45;

      if (neighbors > 0.001) {
        const invN = 1 / neighbors;
        // Alignment toward local school heading
        ax += (aliX * invN - velX[i]) * 0.72;
        ay += (aliY * invN - velY[i]) * 0.72;
        az += (aliZ * invN - velZ[i]) * 0.72;

        // Gentle cohesion toward local school center
        ax += (cohX * invN - px) * 0.24;
        ay += (cohY * invN - py) * 0.24;
        az += (cohZ * invN - pz) * 0.24;
      }

      // Organic 3D curl-like ambient flow currents (livelier continuous motion)
      const phase = seed[i] * 6.28318;
      ax += Math.sin(py * 0.38 + timeSec * 0.75 + phase) * 1.35;
      ay += Math.cos(px * 0.34 - timeSec * 0.64 + phase) * 1.15;
      az += Math.sin((px - py) * 0.3 + timeSec * 0.68) * 0.95;

      // Smooth cursor interaction field (responsive fluid repulsion + tangential swirl)
      if (cursorActive > 0.01) {
        const cdx = px - cursorX;
        const cdy = py - cursorY;
        const cdz = pz - cursorZ;
        const cDistSq = cdx * cdx + cdy * cdy + cdz * cdz;

        if (cDistSq > 1e-4 && cDistSq < cursorRadiusSq) {
          const cDist = Math.sqrt(cDistSq);
          const falloff = 1 - cDist / cursorRadius;
          const smoothFalloff = falloff * falloff * cursorActive;
          const invC = 1 / cDist;

          // Responsive radial push away from cursor light core + organic tangential eddy
          const pushForce = smoothFalloff * 14.5;
          const swirlForce = smoothFalloff * 4.2;
          ax += (cdx * invC) * pushForce - (cdy * invC) * swirlForce;
          ay += (cdy * invC) * pushForce + (cdx * invC) * swirlForce;
          az += (cdz * invC) * pushForce * 0.7;
        }
      }

      // Smooth volumetric containment (soft spring pull near outer edges, no harsh wall bounces)
      const marginX = boundsX * 0.86;
      const marginY = boundsY * 0.84;
      const marginZ = boundsZ * 0.82;

      if (px > marginX) ax -= (px - marginX) * 1.6;
      else if (px < -marginX) ax -= (px + marginX) * 1.6;

      if (py > marginY) ay -= (py - marginY) * 1.6;
      else if (py < -marginY) ay -= (py + marginY) * 1.6;

      if (pz > marginZ) az -= (pz - marginZ) * 1.9;
      else if (pz < -marginZ) az -= (pz + marginZ) * 1.9;

      // Integrate velocity with smooth fluid damping
      let vx = (velX[i] + ax * safeDt) * 0.992;
      let vy = (velY[i] + ay * safeDt) * 0.992;
      let vz = (velZ[i] + az * safeDt) * 0.992;

      // Clamp speed within natural organic band (larger spheres glide slightly more serenely)
      const speedSq = vx * vx + vy * vy + vz * vz;
      const maxS = MAX_SPEED * (1.12 - ri * 0.35);
      if (speedSq > maxS * maxS) {
        const s = maxS / Math.sqrt(speedSq);
        vx *= s;
        vy *= s;
        vz *= s;
      } else if (speedSq < MIN_SPEED * MIN_SPEED && speedSq > 1e-6) {
        const s = MIN_SPEED / Math.sqrt(speedSq);
        vx *= s;
        vy *= s;
        vz *= s;
      }

      velX[i] = vx;
      velY[i] = vy;
      velZ[i] = vz;

      posX[i] += vx * safeDt;
      posY[i] += vy * safeDt;
      posZ[i] += vz * safeDt;
    }
  }
}
