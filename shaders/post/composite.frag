// FRACTURE · post/composite.frag
// Final composite: bloom mix, ACES tone mapping and film grain.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uScene; uniform sampler2D uB1; uniform sampler2D uB2; uniform sampler2D uB3;
uniform float uBloom; uniform float uTime; uniform vec2 uRes; uniform float uGrain;
varying vec2 vUv;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture2D(uScene, vUv).rgb;
  c += (texture2D(uB1, vUv).rgb * 0.55 + texture2D(uB2, vUv).rgb * 0.75 + texture2D(uB3, vUv).rgb * 0.9) * uBloom;
  c = aces(c * 1.15);
  vec2 v = vUv - 0.5; v.x *= uRes.x / uRes.y;
  c *= 1.0 - smoothstep(0.45, 1.25, length(v)) * 0.7;
  c = pow(c, vec3(1.0 / 2.2));
  c += (h(vUv * uRes + fract(uTime) * 91.0) - 0.5) * uGrain;
  gl_FragColor = vec4(c, 1.0);
}
