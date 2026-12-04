// FRACTURE · particles/dust.frag
// Particles pick up colour from the projected content.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uContent; uniform float uGain;
varying vec2 vPuv; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 c = texture2D(uContent, clamp(vPuv, 0.0, 1.0)).rgb;
  gl_FragColor = vec4(c * a * vA * 0.9 * uGain + vec3(0.02, 0.025, 0.035) * a * vA, 1.0);
}
