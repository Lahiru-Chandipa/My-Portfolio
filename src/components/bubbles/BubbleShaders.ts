export const BG_VERTEX_SHADER = `
  attribute vec2 a_quad;
  varying vec2 v_uv;
  void main() {
    v_uv = a_quad * 0.5 + 0.5;
    gl_Position = vec4(a_quad, 0.0, 1.0);
  }
`;

export const BG_FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform vec2 u_lightNdc;
  uniform float u_lightStrength;

  void main() {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = v_uv * 2.0 - 1.0;
    vec2 lightDelta = vec2((p.x - u_lightNdc.x) * aspect, p.y - u_lightNdc.y);
    float d = length(lightDelta);

    // Deep near-black midnight void so transparent glass bubbles pop crisply
    vec3 abyss = vec3(0.008, 0.018, 0.042);
    vec3 midNavy = vec3(0.014, 0.036, 0.084);
    float verticalGrad = smoothstep(0.0, 1.0, v_uv.y);
    vec3 col = mix(abyss, midNavy, verticalGrad * 0.55);

    // Focused volumetric scatter around the 3D cursor light source
    float innerHalo = exp(-d * d * 5.2);
    float midScatter = exp(-d * 2.3);
    float wideHaze = exp(-d * 1.15);

    vec3 frostTint = vec3(0.76, 0.89, 1.0);
    vec3 azureTint = vec3(0.24, 0.52, 0.88);
    vec3 deepCobalt = vec3(0.06, 0.18, 0.42);

    col += frostTint * innerHalo * 0.22 * u_lightStrength;
    col += azureTint * midScatter * 0.15 * u_lightStrength;
    col += deepCobalt * wideHaze * 0.11 * u_lightStrength;

    // Gentle edge vignette to preserve crisp foreground text legibility
    float vig = 1.0 - smoothstep(0.45, 1.48, length(vec2(p.x * 0.85, p.y)));
    col *= 0.65 + 0.35 * vig;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const BUBBLE_VERTEX_SHADER = `
  attribute vec2 a_quad;
  attribute vec4 a_instancePosRad;
  attribute float a_instanceSeed;

  uniform vec3 u_cameraPos;
  uniform float u_focal;
  uniform float u_aspect;

  varying vec2 v_uv;
  varying vec3 v_center;
  varying float v_radius;
  varying float v_seed;
  varying float v_depth;

  void main() {
    vec3 center = a_instancePosRad.xyz;
    float radius = a_instancePosRad.w;

    // Camera looks down -Z from u_cameraPos
    vec3 viewCenter = center - u_cameraPos;
    float distZ = -viewCenter.z;

    if (distZ <= radius + 0.5) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      v_uv = vec2(2.0);
      v_center = center;
      v_radius = radius;
      v_seed = a_instanceSeed;
      v_depth = 0.0;
      return;
    }

    // Slight billboard inflation accounts for perspective foreshortening + smooth AA rim
    float pad = 1.06;
    vec2 ndcCenter = vec2(
      (viewCenter.x * u_focal) / (distZ * u_aspect),
      (viewCenter.y * u_focal) / distZ
    );
    vec2 ndcHalf = vec2(
      (radius * pad * u_focal) / (distZ * u_aspect),
      (radius * pad * u_focal) / distZ
    );

    v_uv = a_quad * pad;
    v_center = center;
    v_radius = radius;
    v_seed = a_instanceSeed;
    v_depth = distZ;

    gl_Position = vec4(ndcCenter + a_quad * ndcHalf, 0.0, 1.0);
  }
`;

export const BUBBLE_FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  varying vec3 v_center;
  varying float v_radius;
  varying float v_seed;
  varying float v_depth;

  uniform vec3 u_cameraPos;
  uniform vec3 u_lightPos;
  uniform float u_lightStrength;
  uniform float u_quality;

  // Procedural dark-studio environment dome for realistic glass reflection & refraction
  vec3 sampleEnvironment(vec3 dir) {
    float up = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 darkFloor = vec3(0.015, 0.038, 0.085);
    vec3 coolHorizon = vec3(0.06, 0.16, 0.34);
    vec3 softSky = vec3(0.16, 0.34, 0.58);
    vec3 env = mix(darkFloor, coolHorizon, smoothstep(0.15, 0.55, up));
    env = mix(env, softSky, smoothstep(0.55, 0.96, up));

    // Soft overhead studio softbox highlight
    float softbox = pow(max(dot(dir, normalize(vec3(-0.35, 0.85, 0.38))), 0.0), 10.0);
    env += vec3(0.42, 0.66, 0.94) * softbox * 0.55;
    return env;
  }

  // Subtle physical thin-film interference tint along grazing glass edges
  vec3 thinFilmTint(float phase) {
    return 0.52 + 0.48 * cos(6.28318 * (vec3(0.95, 0.88, 0.82) * phase + vec3(0.56, 0.72, 0.92)));
  }

  void main() {
    float r2 = dot(v_uv, v_uv);
    if (r2 >= 1.0) discard;

    float r = sqrt(r2);
    float edgeAA = 1.0 - smoothstep(0.92, 1.0, r);

    // Analytic 3D sphere normal & surface point
    vec3 N = vec3(v_uv.x, v_uv.y, sqrt(max(0.0, 1.0 - r2)));
    vec3 worldPos = v_center + N * v_radius;
    vec3 V = normalize(u_cameraPos - worldPos);

    // Vector & physically attenuated distance to the cursor-following 3D light
    vec3 toLight = u_lightPos - worldPos;
    float lightDist = length(toLight);
    vec3 L = toLight / max(lightDist, 0.001);
    float atten = u_lightStrength / (1.0 + lightDist * lightDist * 0.095);

    float NdotV = max(dot(N, V), 0.0);
    float NdotL = dot(N, L);

    // Schlick Fresnel (enhanced glass edge visibility against dark void)
    float fresnel = 0.07 + 0.93 * pow(1.0 - NdotV, 2.8);

    // Environmental reflection & refracted transmission
    vec3 R = reflect(-V, N);
    vec3 envRefl = sampleEnvironment(R);

    vec3 interiorCol = vec3(0.014, 0.036, 0.088);
    if (u_quality > 0.5) {
      vec3 T = refract(-V, N, 0.68);
      vec3 envRefr = sampleEnvironment(T);
      // Bright caustic glow when light transmits straight through the glass sphere
      float caustic = pow(max(dot(T, -L), 0.0), 4.5) * atten;
      interiorCol = envRefr * 0.65 + vec3(0.62, 0.84, 1.0) * caustic * 0.95;
    }

    // Soft wrap diffuse & luminous backlit silhouette rim from the cursor light
    float wrapLight = clamp((NdotL + 0.35) / 1.35, 0.0, 1.0);
    float backLit = pow(1.0 - NdotV, 2.1) * clamp((-NdotL + 0.6) / 1.6, 0.0, 1.0);

    vec3 lightCol = vec3(0.74, 0.9, 1.0);
    vec3 cobaltBounce = vec3(0.2, 0.54, 0.94);

    // Dual specular highlights (sharp glass pinpoint + broad curved sheen)
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float specSharp = pow(NdotH, 68.0) * 1.85 * atten;
    float specBroad = pow(NdotH, 10.0) * 0.45 * atten;

    // Subtle fixed key rim so far spheres still read cleanly as 3D glass
    vec3 skyKey = normalize(vec3(-0.45, 0.72, 0.52));
    vec3 skyHalf = normalize(skyKey + V);
    float specSky = pow(max(dot(N, skyHalf), 0.0), 26.0) * 0.38;

    // Combine glass body, Fresnel reflection, lighting, and subtle thin-film iridescence
    vec3 col = mix(interiorCol, envRefl * 1.45, fresnel);
    col += cobaltBounce * wrapLight * atten * 0.78;
    col += lightCol * backLit * atten * 1.35;
    col += vec3(0.94, 0.98, 1.0) * (specSharp + specBroad + specSky);

    if (u_quality > 0.5) {
      vec3 irid = thinFilmTint(NdotV * 1.6 + v_seed * 1.3 + NdotL * 0.35);
      col += irid * fresnel * (0.2 + atten * 0.52);
    }

    // Subtle depth-dependent atmospheric attenuation
    float depthFade = exp(-max(0.0, v_depth - 6.0) * 0.055);
    vec3 fogCol = vec3(0.012, 0.032, 0.075);
    col = mix(fogCol, col, clamp(depthFade, 0.28, 1.0));

    // Crisp translucent glass opacity so spheres stand out cleanly
    float glassAlpha = clamp(
      0.38 + fresnel * 0.54 + (specSharp + specBroad) * 0.4 + atten * 0.2,
      0.32,
      0.96
    );

    gl_FragColor = vec4(col, glassAlpha * edgeAA * clamp(depthFade + 0.18, 0.0, 1.0));
  }
`;

export const ORB_VERTEX_SHADER = `
  attribute vec2 a_quad;

  uniform vec3 u_cameraPos;
  uniform vec3 u_lightPos;
  uniform float u_orbRadius;
  uniform float u_focal;
  uniform float u_aspect;

  varying vec2 v_uv;

  void main() {
    vec3 viewCenter = u_lightPos - u_cameraPos;
    float distZ = max(1.0, -viewCenter.z);

    vec2 ndcCenter = vec2(
      (viewCenter.x * u_focal) / (distZ * u_aspect),
      (viewCenter.y * u_focal) / distZ
    );
    vec2 ndcHalf = vec2(
      (u_orbRadius * u_focal) / (distZ * u_aspect),
      (u_orbRadius * u_focal) / distZ
    );

    v_uv = a_quad;
    gl_Position = vec4(ndcCenter + a_quad * ndcHalf, 0.0, 1.0);
  }
`;

export const ORB_FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  uniform float u_lightStrength;

  void main() {
    float r = length(v_uv);
    if (r >= 1.0) discard;

    // Soft glowing pearl core + volumetric bloom around the cursor light orb
    float core = 1.0 - smoothstep(0.0, 0.22, r);
    float inner = exp(-r * r * 14.0);
    float halo = exp(-r * 3.8) * (1.0 - smoothstep(0.6, 1.0, r));

    vec3 whiteHot = vec3(1.0, 0.99, 1.0);
    vec3 frostBlue = vec3(0.74, 0.9, 1.0);
    vec3 azureGlow = vec3(0.32, 0.68, 0.98);

    vec3 col = whiteHot * core * 0.56 + frostBlue * inner * 0.5 + azureGlow * halo * 0.38;
    float alpha = clamp((core * 0.55 + inner * 0.34 + halo * 0.25) * u_lightStrength, 0.0, 0.58);

    gl_FragColor = vec4(col, alpha);
  }
`;
