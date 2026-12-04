// FRACTURE · post/bright-pass.frag
// Bloom threshold.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uTex; uniform float uTh; varying vec2 vUv;
void main(){ vec3 c = texture2D(uTex, vUv).rgb; float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(uTh, uTh + 0.6, l), 1.0); }
