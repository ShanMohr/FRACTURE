// FRACTURE · content/pulse.glsl
// Style 4 · Pulse: waves ripple through the architecture; columns become level meters.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

float ring(float d, float age, float v){ float R = age * v; return exp(-pow((d - R) * 16.0, 2.0)) * exp(-age * 0.55); }
vec3 art(vec2 p, vec2 q, vec4 s, vec4 e){
  vec2 c0 = vec2(0.5 * uAspect, 0.42);
  float sig = 0.0;
  float per = 2.6;
  if (uReduced < 0.5){
    for (int k = 0; k < 3; k++){ float age = mod(uTime, per) + float(k) * per; sig += ring(length(q - c0), age, 0.32) * 0.7; }
    vec2 cq = vec2(uCursor.x * uAspect, uCursor.y);
    for (int k = 0; k < 3; k++){ float age = mod(uTime * 1.3, 1.1) + float(k) * 1.1; sig += ring(length(q - cq), age, 0.45) * uCursorOn; }
  } else {
    sig += 0.25 + 0.15 * sin(uTime * 0.6);
  }
  for (int i = 0; i < 8; i++){
    vec4 b = uBursts[i]; float age = burstAge(b);
    if (b.w <= 0.0 || age < 0.0 || age > 6.0) continue;
    float d = length(q - vec2(b.x * uAspect, b.y));
    sig += uReduced > 0.5 ? exp(-d * d / 0.02) * exp(-age) * 2.0 : ring(d, age, 0.55) * 2.2 * b.w;
  }
  sig += uAudioOn * ring(length(q - c0), uBeat.x * 1.2, 0.8) * uBeat.y * 2.5;
  float el = sig * (0.45 + 0.9 * s.g);
  vec3 col = uA * 0.04;
  col += mix(uA, uB, s.g) * el * 0.85;
  col += mix(uC, vec3(1.0), 0.2) * e.r * (0.12 + sig * 2.6);
  col += uB * e.g * sig * 0.7;
  if (isT(s, 2.0) || isT(s, 9.0)){
    float lvl = uAudioOn > 0.5 ? clamp(uAudio.y * 1.25 + (s.g - 0.5) * 0.25 * uAudio.z, 0.0, 1.0)
                               : 0.35 + 0.25 * sin(uTime * 1.1 + s.g * 12.0);
    float seg = step(0.32, fract(s.a * 16.0));
    float lit = step(s.a, lvl) * seg;
    float peak = smoothstep(0.03, 0.0, abs(s.a - lvl)) * seg;
    col += mix(uA, uC, s.a) * lit * 1.15 + uC * peak * 1.5;
  }
  if (isT(s, 3.0)) col += uB * (uAudioOn * uAudio.z * 1.6 + 0.25 * sig);
  if (isT(s, 6.0)) col += uC * (uAudioOn * uAudio.w * 1.8 + 0.2 * sig);
  if (uReduced < 0.5) col += uA * 0.3 * pow(0.5 + 0.5 * sin(p.y * 28.0 - uTime * 2.5), 24.0) * e.b;
  return col;
}
