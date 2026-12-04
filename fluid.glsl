// FRACTURE · content/fluid.glsl
// Style 3 · Fluid: liquid light pours down columns and along cornices.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

vec3 art(vec2 p, vec2 q, vec4 s, vec4 e){
  float t = uTime * 0.3;
  vec2 dir = normalize(vec2(0.35, -0.25));
  if (isT(s, 2.0) || isT(s, 9.0)) dir = vec2(0.0, -1.0);
  else if (isT(s, 5.0)) dir = vec2(s.g > 0.5 ? 1.0 : -1.0, 0.0);
  else if (isT(s, 6.0)) dir = normalize(vec2(s.b < 0.5 ? 1.0 : -1.0, 0.55));
  else if (isT(s, 3.0) || isT(s, 8.0)) dir = vec2(0.0, -0.3);
  else if (isT(s, 7.0)) dir = vec2(s.b < 0.5 ? -1.0 : 1.0, 0.0);
  vec2 cq = vec2(uCursor.x * uAspect, uCursor.y);
  vec2 dc = q - cq; float dl = length(dc);
  vec2 w = q + uCursorOn * normalize(dc + 1e-5) * 0.035 * sin(dl * 42.0 - uTime * 5.0) * exp(-dl * 6.0);
  for (int i = 0; i < 8; i++){
    vec4 b = uBursts[i]; float age = burstAge(b);
    if (b.w <= 0.0 || age < 0.0 || age > 5.0) continue;
    vec2 db = q - vec2(b.x * uAspect, b.y); float d = length(db);
    w += normalize(db + 1e-5) * 0.06 * b.w * sin((d - age * 0.45) * 30.0) * exp(-abs(d - age * 0.45) * 7.0) * exp(-age * 0.7);
  }
  vec2 dn = normalize(dir); vec2 perp = vec2(-dn.y, dn.x);
  vec2 uvf = vec2(dot(w, perp) * 5.5, dot(w, dn) * 1.3 - t * 2.2 * length(dir));
  float w1 = fbm(uvf + 1.6 * fbm(uvf * 1.7 + vec2(t * 0.3, -t * 0.2)));
  float bands = pow(1.0 - abs(sin(w1 * 9.0 + t)), 6.0);
  float bands2 = pow(1.0 - abs(sin(w1 * 17.0 - t * 1.3)), 14.0);
  vec3 col = pal(w1 * 1.3 + t * 0.04) * (0.12 + 1.05 * bands) + mix(uC, vec3(1.0), 0.3) * bands2 * 0.9;
  col += mix(uB, uC, 0.5) * e.g * 1.3 * (0.5 + 0.5 * sin(w1 * 22.0 + t * 3.0));
  col *= 0.8 + 0.35 * s.g;
  col *= 1.0 - 0.55 * e.r;
  return col;
}
