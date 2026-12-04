// FRACTURE · projection/facade.frag
// Projective texturing: samples the content from the projector, with shadow test and falloff.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uContent; uniform sampler2D uProjDepth; uniform mat4 uProjVP; uniform vec3 uProjPos;
uniform float uMirror; uniform float uGround; uniform vec2 uDepthTexel; uniform float uGain;
varying vec3 vW; varying vec3 vRW; varying vec3 vRN; varying vec2 vId; varying vec2 vLocal;
// ── includes common/noise.glsl ──
void main(){
  vec3 N = normalize(vRN);
  float ty = vId.x;
  vec2 wp = abs(N.x) > 0.6 ? vec2(vRW.z, vRW.y) : abs(N.y) > 0.6 ? vec2(vRW.x, vRW.z) : vRW.xy;
  float n = fbm3(wp * 1.9 + vRW.z * 0.3);
  vec3 alb = vec3(0.6, 0.58, 0.54) * (0.74 + 0.4 * n);
  if (abs(ty - 1.0) < 0.5){
    float row = floor(wp.y / 0.62);
    float bx = wp.x / 1.3 + 0.5 * mod(row, 2.0);
    float jy = abs(fract(wp.y / 0.62) - 0.5), jx = abs(fract(bx) - 0.5);
    float joint = max(smoothstep(0.455, 0.5, jy), smoothstep(0.475, 0.5, jx));
    alb *= 1.0 - 0.38 * joint;
  }
  if (abs(ty - 3.0) < 0.5) alb = vec3(0.03, 0.035, 0.045);
  if (abs(ty - 8.0) < 0.5) alb = vec3(0.11, 0.085, 0.07) * (0.8 + 0.4 * n);
  if (abs(ty - 5.0) < 0.5) alb *= 1.06;
  if (abs(ty - 7.0) < 0.5) alb *= 0.88;
  if (abs(ty - 10.0) < 0.5) alb = vec3(0.13, 0.13, 0.14) * (0.55 + 0.6 * fbm3(vRW.xz * 0.6));

  vec3 L = normalize(vec3(-0.55, 0.75, 0.4));
  float dif = max(dot(N, L), 0.0);
  vec3 col = alb * (vec3(0.012, 0.015, 0.026) * (0.55 + 0.45 * N.y) + vec3(0.035, 0.042, 0.065) * dif);

  vec4 pc = uProjVP * vec4(vRW, 1.0);
  vec3 ndc = pc.xyz / pc.w;
  vec2 puv = ndc.xy * 0.5 + 0.5;
  float inF = step(0.0, pc.w) * step(0.0, puv.x) * step(puv.x, 1.0) * step(0.0, puv.y) * step(puv.y, 1.0);
  float dz = ndc.z * 0.5 + 0.5;
  float lit = 0.0;
  for (int i = 0; i < 4; i++){
    vec2 o = (i == 0 ? vec2(0.5, 0.5) : i == 1 ? vec2(-0.5, 0.5) : i == 2 ? vec2(0.5, -0.5) : vec2(-0.5, -0.5)) * uDepthTexel;
    lit += step(dz - 0.00035, texture2D(uProjDepth, puv + o).r);
  }
  lit *= 0.25;
  vec3 Lp = normalize(uProjPos - vRW);
  float face = max(dot(N, Lp), 0.0);
  vec3 proj = texture2D(uContent, puv).rgb * inF;
  col += alb * proj * face * lit * uGain * 1.9;
  if (abs(ty - 3.0) < 0.5) col += proj * lit * 0.55 * uGain;
  float alpha = 1.0;
  if (uGround > 0.5){
    float puddle = smoothstep(0.45, 0.7, fbm3(vRW.xz * 0.35 + 4.0));
    alpha = mix(0.86, 0.5, puddle) * smoothstep(60.0, 30.0, abs(vRW.z - 10.0) + abs(vRW.x) * 0.4);
    alpha = max(alpha, 0.0);
  }
  if (uMirror > 0.5) col *= 0.5 * exp(min(vW.y, 0.0) * 0.16);
  gl_FragColor = vec4(col, alpha);
}
