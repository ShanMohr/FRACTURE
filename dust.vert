// FRACTURE · particles/dust.vert
// Dust particles drifting through the projector beam.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

attribute vec4 aRand;
uniform float uTime; uniform float uDpr; uniform mat4 uProjVP;
varying vec2 vPuv; varying float vA;
void main(){
  vec3 p = position;
  float t = uTime * (0.2 + aRand.x * 0.5);
  p.x += sin(t + aRand.y * 6.28) * 0.8;
  p.y = mod(p.y + t * 0.6, 18.0);
  p.z += cos(t * 0.7 + aRand.z * 6.28) * 0.8;
  vec4 pc = uProjVP * vec4(p, 1.0);
  vPuv = pc.xy / pc.w * 0.5 + 0.5;
  vA = aRand.w * smoothstep(0.0, 2.0, p.y) * smoothstep(18.0, 14.0, p.y);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_PointSize = (1.2 + aRand.w * 2.4) * uDpr * (32.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
