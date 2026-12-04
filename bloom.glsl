// FRACTURE · content/bloom.glsl
// Style 1 · Bloom: flowers unfurl across the facade while vines climb the columns.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

vec3 flower(vec2 q, vec2 c, float age, float sd, inout float cov){
  vec2 d = q - c; float r = length(d); float a = atan(d.y, d.x);
  float g = 1.0 - exp(-age * 0.32);
  float R = (0.17 + 0.2 * sd) * g;
  float n = floor(5.0 + sd * 4.0);
  float spin = uTime * 0.04 * (sd - 0.5) + sd * 6.283;
  vec3 col = vec3(0.0); float cv = 0.0;
  for (int L = 0; L < 3; L++){
    float fl = float(L);
    float nl = n + fl * 2.0;
    float aa = a + spin * (1.0 + fl * 0.5) + fl * 0.9;
    float pet = pow(abs(cos(aa * nl * 0.5)), 0.65 + fl * 0.5);
    float Rl = R * (1.0 - fl * 0.27) * (1.0 + 0.04 * sin(uTime * 0.8 + fl + sd * 9.0));
    float edge = Rl * (0.3 + 0.7 * pet);
    float inside = smoothstep(edge, edge - 0.01, r);
    float t = r / max(Rl, 1e-3);
    vec3 pc = mix(uC, mix(uA, uB, fl * 0.5), smoothstep(0.0, 0.95, t));
    float vein = 0.72 + 0.28 * cos(aa * nl * 7.0) * smoothstep(0.15, 0.9, t);
    float rim = smoothstep(edge - 0.025, edge - 0.004, r) * inside;
    vec3 c2 = pc * vein * (0.55 + 0.45 * (1.0 - t)) + rim * uC * 0.9;
    col = mix(col, c2, inside); cv = max(cv, inside);
  }
  float core = exp(-r * r / max(0.0004 + R * R * 0.012, 1e-5));
  col += mix(uC, vec3(1.0), 0.4) * core * 1.6 * g;
  cov = max(cv, core * g);
  return col;
}
vec3 art(vec2 p, vec2 q, vec4 s, vec4 e){
  float n = fbm(q * 3.0 + vec2(0.0, uTime * 0.04));
  vec3 col = mix(uA, uB, n) * 0.1 * (0.7 + 0.3 * sin(n * 14.0 + uTime * 0.3));
  for (int i = 0; i < 6; i++){
    float fi = float(i);
    vec2 c = vec2((0.1 + 0.8 * h11(fi * 7.1 + 1.0)) * uAspect, 0.2 + 0.62 * h11(fi * 3.3 + 5.0));
    float life = 26.0;
    float age = mod(uTime * 0.6 + h11(fi + 0.5) * life, life);
    float fade = smoothstep(life, life - 4.0, age);
    float cv = 0.0; vec3 f = flower(q, c, age, h11(fi * 1.7 + 0.3), cv);
    col = mix(col, f, cv * fade);
  }
  for (int i = 0; i < 8; i++){
    vec4 b = uBursts[i]; float age = burstAge(b);
    if (b.w <= 0.0 || age < 0.0) continue;
    float fade = smoothstep(30.0, 22.0, age);
    float cv = 0.0; vec3 f = flower(q, vec2(b.x * uAspect, b.y), age * 2.2 + 0.4, h11(b.z), cv);
    col = mix(col, f, cv * fade);
  }
  // vines climb the columns and pilasters
  if (isT(s, 2.0) || isT(s, 9.0)){
    float grow = fract(uTime * 0.035 + s.g);
    float x = s.b - 0.5 - 0.2 * sin(s.a * 13.0 + s.g * 6.0);
    float vine = smoothstep(0.05, 0.0, abs(x)) * step(s.a, grow);
    float leafY = fract(s.a * 9.0);
    float leaf = smoothstep(0.22, 0.0, length(vec2((x - sign(sin(s.a * 28.0)) * 0.12) * 2.2, leafY - 0.5) * vec2(1.0, 1.6))) * step(s.a, grow - 0.03);
    col += uB * vine * 1.3 + mix(uB, uA, 0.5) * leaf * 0.9;
  }
  if (isT(s, 3.0)) col = col * 0.7 + uC * 0.35 * (0.6 + 0.4 * fbm(q * 9.0 + uTime * 0.1));
  col *= 0.85 + 0.3 * s.g;
  col *= 1.0 - 0.75 * e.r;
  col += uA * e.g * 0.12;
  return col;
}
