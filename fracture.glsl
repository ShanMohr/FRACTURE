// FRACTURE · content/fracture.glsl
// Style 2 · Fracture: the building splinters into shards, then reassembles.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

vec3 art(vec2 p, vec2 q, vec4 s, vec4 e){
  float sc = 8.5;
  vec2 g = floor(q * sc), f = fract(q * sc);
  float md = 8.0, md2 = 8.0; vec2 mid = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
    vec2 o = vec2(float(x), float(y)); vec2 pt = o + h22(g + o) - f; float d = dot(pt, pt);
    if (d < md){ md2 = md; md = d; mid = g + o; } else if (d < md2) md2 = d;
  }
  float border = sqrt(md2) - sqrt(md);
  float id = h21(mid + floor(s.g * 23.0) * 0.37);
  vec2 cellC = (mid + h22(mid)) / sc;
  float brk = smoothstep(0.62, 1.0, 0.5 + 0.5 * sin(uTime * 0.42 + id * 6.283));
  vec2 cq = vec2(uCursor.x * uAspect, uCursor.y);
  brk = max(brk, uCursorOn * smoothstep(0.32, 0.0, length(cellC - cq)));
  for (int i = 0; i < 8; i++){
    vec4 b = uBursts[i]; float age = burstAge(b);
    if (b.w <= 0.0 || age < 0.0 || age > 6.0) continue;
    float dd = length(cellC - vec2(b.x * uAspect, b.y));
    brk = max(brk, b.w * smoothstep(0.55, 0.0, dd - age * 0.18) * smoothstep(6.0, 2.5, age));
  }
  brk += uAudioOn * uBeat.y * exp(-uBeat.x * 4.0) * 0.6 * step(0.5, id);
  brk = clamp(brk, 0.0, 1.0);
  vec2 dir = normalize(h22(mid * 1.31) - 0.5 + 1e-4);
  float ang = (id - 0.5) * 1.3 * brk;
  vec2 rel = q - cellC;
  rel = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * rel;
  vec2 q2 = cellC + rel * (1.0 - 0.12 * brk) + dir * 0.07 * brk;
  vec2 p2 = vec2(q2.x / uAspect, q2.y);
  vec4 e2 = texture2D(uEdge, p2);
  float facet = 0.5 + 0.5 * dot(normalize(vec3(dir * (0.4 + brk), 1.0)), normalize(vec3(-0.5, 0.6, 0.65)));
  vec3 col = mix(uA, uB, id) * (0.18 + 0.6 * facet * facet) * (0.35 + 0.65 * e2.b);
  col += mix(uC, vec3(1.0), 0.3) * e2.r * (1.3 + brk);
  col += uC * smoothstep(0.05, 0.0, border) * (0.15 + 1.6 * brk);
  float gap = smoothstep(0.0, 0.05, border - brk * 0.06);
  col *= mix(0.03, 1.0, gap);
  col *= 1.0 - 0.5 * e.r * (1.0 - brk);
  return col;
}
