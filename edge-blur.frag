// FRACTURE · structure/edge-blur.frag
// Separable blur that softens the edge map into glow falloff.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uTex; uniform vec2 uDir; uniform float uFromR;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(uTex, vUv);
  float w[5]; w[0] = 0.227; w[1] = 0.194; w[2] = 0.121; w[3] = 0.054; w[4] = 0.016;
  float src = uFromR > 0.5 ? c.r : c.g;
  float acc = src * w[0];
  for (int i = 1; i < 5; i++){
    vec4 a = texture2D(uTex, vUv + uDir * float(i)); vec4 b = texture2D(uTex, vUv - uDir * float(i));
    acc += ((uFromR > 0.5 ? a.r : a.g) + (uFromR > 0.5 ? b.r : b.g)) * w[i];
  }
  gl_FragColor = vec4(c.r, acc, c.b, 1.0);
}
