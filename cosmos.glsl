// FRACTURE · content/cosmos.glsl
// Style 5 · Cosmos: nebulae, stars and a drifting galaxy behind the windows.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

float stars(vec2 q, float sc, float th){
  vec2 g = floor(q * sc), f = fract(q * sc); vec2 r = h22(g);
  float on = step(th, h21(g + 7.13));
  float tw = uReduced > 0.5 ? 0.85 : 0.6 + 0.4 * sin(uTime * (1.5 + r.x * 4.0) + r.y * 30.0);
  return on * smoothstep(0.09, 0.0, length(f - r * 0.8 - 0.1)) * tw * (0.5 + r.x);
}
vec3 art(vec2 p, vec2 q, vec4 s, vec4 e){
  vec2 par = (uCursor - 0.5) * uCursorOn;
  float n = fbm(q * 1.8 + vec2(uTime * 0.015, 0.0) + fbm(q * 3.2 - uTime * 0.01));
  vec3 col = mix(uA, uB, smoothstep(0.3, 0.75, n)) * pow(n, 2.6) * 1.1;
  col += mix(uC, uA, 0.5) * pow(fbm(q * 6.0 + 3.0), 4.0) * 0.35;
  col += vec3(1.0) * stars(q + par * 0.02, 70.0, 0.8) * 1.2;
  col += mix(uC, vec3(1.0), 0.5) * stars(q + par * 0.05, 34.0, 0.88) * 1.6;
  col += uC * stars(q + par * 0.1, 15.0, 0.94) * 2.6;
  vec2 cq = vec2(uCursor.x * uAspect, uCursor.y);
  vec2 gc = mix(vec2((0.5 + 0.22 * sin(uTime * 0.05)) * uAspect, 0.62 + 0.08 * cos(uTime * 0.07)), cq, uCursorOn);
  vec2 d = q - gc; float r = length(d); float a = atan(d.y, d.x);
  float arms = pow(0.5 + 0.5 * sin(2.0 * a - log(r + 1e-3) * 6.0 + uTime * 0.5), 3.0);
  float gal = arms * exp(-r * 6.5) * 1.5 + exp(-r * r * 320.0) * 2.2;
  col += mix(uB, uC, 0.5 + 0.5 * sin(a)) * gal * (0.45 + 0.55 * fbm(d * 18.0 + uTime * 0.05));
  if (isT(s, 3.0) || isT(s, 8.0)){
    vec2 lc = s.ba - vec2(0.5, 0.45); float lr = length(lc), la = atan(lc.y, lc.x);
    float k = floor((la + 3.1416) * 9.0);
    float speed = uReduced > 0.5 ? 0.05 : 0.45;
    float streak = pow(h11(k), 6.0) * smoothstep(0.0, 0.3, fract(-lr * 1.4 + uTime * speed + h11(k + 3.0)));
    col = col * 0.35 + mix(uA, uC, clamp(lr * 2.0, 0.0, 1.0)) * streak * 2.2 + uB * exp(-lr * 5.0) * 0.55;
  }
  for (int i = 0; i < 8; i++){
    vec4 b = uBursts[i]; float age = burstAge(b);
    if (b.w <= 0.0 || age < 0.0 || age > 8.0) continue;
    float d2 = length(q - vec2(b.x * uAspect, b.y));
    float shell = uReduced > 0.5 ? 0.0 : exp(-pow((d2 - age * 0.28) * 22.0, 2.0)) * 1.6;
    col += mix(uC, vec3(1.0), 0.5) * (exp(-d2 * d2 * 380.0) * 3.0 + shell) * exp(-age * 0.55) * b.w;
  }
  col += uB * e.r * 0.16;
  return col;
}
