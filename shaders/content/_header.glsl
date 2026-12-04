// FRACTURE · content/_header.glsl
// Shared uniforms and helpers prepended to every projection style.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

uniform sampler2D uStruct; uniform sampler2D uEdge; uniform sampler2D uPaint; uniform sampler2D uPrev;
uniform float uTime; uniform float uClock; uniform float uSpeed; uniform float uIntensity; uniform float uTrans;
uniform float uIdle; uniform float uReduced; uniform float uAspect;
uniform vec2 uCursor; uniform float uCursorOn;
uniform vec4 uBursts[8];
uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
uniform vec4 uAudio; uniform float uAudioOn; uniform vec2 uBeat;
varying vec2 vUv;
// ── includes common/noise.glsl ──
vec3 pal(float t){ t = fract(t);
  if (t < 0.3333) return mix(uA, uB, t * 3.0);
  if (t < 0.6666) return mix(uB, uC, (t - 0.3333) * 3.0);
  return mix(uC, uA, (t - 0.6666) * 3.0); }
bool isT(vec4 s, float t){ return abs(s.r - t) < 0.5; }
float burstAge(vec4 b){ return (uClock - b.z) * uSpeed; }
