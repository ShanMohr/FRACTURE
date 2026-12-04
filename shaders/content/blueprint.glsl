// FRACTURE · content/blueprint.glsl
// Style 6 · Blueprint: a drafting pen traces every edge of the structure.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

float gridL(vec2 g, float w){ vec2 l = abs(fract(g - 0.5) - 0.5) / max(fwidth(g), vec2(1e-4)); return 1.0 - min(min(l.x, l.y) / w, 1.0); }
vec3 art(vec2 p, vec2 q, vec4 s, vec4 e){
  vec3 paper = mix(uA, vec3(0.02, 0.07, 0.2), 0.7) * 0.3;
  vec3 ink = mix(uC, vec3(0.85, 0.95, 1.0), 0.55);
  vec3 col = paper;
  col += ink * (gridL(q * 48.0, 1.0) * 0.05 + gridL(q * 9.6, 1.3) * 0.12);
  float cyc = mod(uTime * 0.065, 1.6);
  float prog = min(cyc, 1.0);
  float order = s.g * 0.62 + (s.b * 0.6 + s.a * 0.4) * 0.3;
  float drawn = step(order, prog);
  float front = exp(-pow((order - prog) * 38.0, 2.0));
  col += ink * e.r * (drawn * 1.15 + front * 3.2);
  col += uC * e.g * front * 0.9;
  float fill = smoothstep(order + 0.04, order + 0.22, prog) * e.b;
  float hatch = step(0.86, fract((q.x + q.y) * 70.0));
  col += ink * hatch * fill * 0.09 * (isT(s, 3.0) ? 0.0 : 1.0);
  if (isT(s, 3.0)) col += uB * 0.14 * fill;
  // dimension ticks along element bounds
  float tick = step(0.94, fract(s.a * 10.0)) * smoothstep(0.06, 0.0, min(s.b, 1.0 - s.b)) * fill;
  col += ink * tick * 0.5;
  col = mix(col, paper + ink * e.r * 0.15, smoothstep(1.4, 1.6, cyc));
  vec2 cq = vec2(uCursor.x * uAspect, uCursor.y);
  vec2 dd = abs(q - cq);
  float cross = (smoothstep(0.0022, 0.0, dd.x) + smoothstep(0.0022, 0.0, dd.y)) * uCursorOn;
  float circ = smoothstep(0.0035, 0.0, abs(length(q - cq) - 0.065)) * uCursorOn;
  float ang = atan(q.y - cq.y, q.x - cq.x);
  float ticks = step(0.9, fract(ang / 6.2832 * 24.0)) * smoothstep(0.012, 0.0, abs(length(q - cq) - 0.08)) * uCursorOn;
  col += uC * (cross * 0.7 + circ * 1.6 + ticks * 1.2);
  col += ink * e.r * uCursorOn * exp(-pow(length(q - cq) / 0.12, 2.0)) * 1.5;
  for (int i = 0; i < 8; i++){
    vec4 b = uBursts[i]; float age = burstAge(b);
    if (b.w <= 0.0 || age < 0.0 || age > 6.0) continue;
    float d = length(q - vec2(b.x * uAspect, b.y));
    float R = uReduced > 0.5 ? 0.1 : age * 0.33;
    col += uC * smoothstep(0.004, 0.0, abs(d - R)) * exp(-age * 0.6) * 2.0;
    col += ink * e.r * smoothstep(0.06, 0.0, abs(d - R)) * exp(-age * 0.5) * 2.5;
  }
  return col;
}
