// FRACTURE · post/gaussian-blur.frag
// Linear-sampled 9-tap gaussian blur for the bloom chain.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uTex; uniform vec2 uDir; varying vec2 vUv;
void main(){
  vec3 c = texture2D(uTex, vUv).rgb * 0.2270;
  c += (texture2D(uTex, vUv + uDir * 1.3846).rgb + texture2D(uTex, vUv - uDir * 1.3846).rgb) * 0.3162;
  c += (texture2D(uTex, vUv + uDir * 3.2308).rgb + texture2D(uTex, vUv - uDir * 3.2308).rgb) * 0.0703;
  gl_FragColor = vec4(c, 1.0);
}
