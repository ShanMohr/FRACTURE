// FRACTURE · structure/edges.frag
// Depth- and id-aware edge detection over the structure map.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uStruct; uniform sampler2D uDepth; uniform vec2 uTexel;
varying vec2 vUv;
float lin(float d){ float n = 8.0, f = 140.0; float z = d * 2.0 - 1.0; return (2.0 * n * f) / (f + n - z * (f - n)); }
void main(){
  vec4 c = texture2D(uStruct, vUv);
  float dc = lin(texture2D(uDepth, vUv).r);
  float e = 0.0;
  for (int i = 0; i < 4; i++){
    vec2 o = (i == 0 ? vec2(1,0) : i == 1 ? vec2(-1,0) : i == 2 ? vec2(0,1) : vec2(0,-1)) * uTexel * 1.25;
    vec4 s = texture2D(uStruct, vUv + o);
    e = max(e, step(0.002, abs(s.g - c.g)) + step(0.5, abs(s.r - c.r)));
    e = max(e, smoothstep(0.25, 0.9, abs(lin(texture2D(uDepth, vUv + o).r) - dc)));
  }
  float mask = step(0.5, c.r) * (1.0 - step(9.5, c.r));
  gl_FragColor = vec4(clamp(e, 0.0, 1.0) * step(0.5, c.r), 0.0, mask, 1.0);
}
