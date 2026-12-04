// FRACTURE · interaction/paint.frag
// Feedback buffer: cursor strokes, hover glow and click bursts that decay over time.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uPrev; uniform float uDecay; uniform vec2 uA; uniform vec2 uB; uniform float uDown;
uniform float uRadius; uniform float uAspect; uniform float uHover; uniform float uClear;
uniform vec4 uBursts[8]; uniform float uClock; uniform float uSpeed; uniform float uReduced;
varying vec2 vUv;
float segD(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0); return length(pa - ba * h); }
void main(){
  float v = texture2D(uPrev, vUv).r * uDecay * (1.0 - uClear);
  vec2 q = vec2(vUv.x * uAspect, vUv.y);
  float d = segD(q, vec2(uA.x * uAspect, uA.y), vec2(uB.x * uAspect, uB.y));
  v += uDown * exp(-pow(d / uRadius, 2.0)) * 0.22;
  v += uHover * exp(-pow(d / (uRadius * 0.8), 2.0)) * 0.012;
  for (int i = 0; i < 8; i++){
    vec4 b = uBursts[i];
    float age = (uClock - b.z) * uSpeed;
    if (b.w <= 0.0 || age < 0.0 || age > 4.0) continue;
    float R = uReduced > 0.5 ? 0.12 : age * 0.42;
    float dd = length(q - vec2(b.x * uAspect, b.y));
    v += b.w * exp(-pow((dd - R) / 0.035, 2.0)) * 0.05 * exp(-age * 0.8);
  }
  gl_FragColor = vec4(min(v, 1.25), 0.0, 0.0, 1.0);
}
