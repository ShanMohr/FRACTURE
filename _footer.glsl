// FRACTURE · content/_footer.glsl
// Reveal mask and main(): blends the active style with interaction and transitions.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

float reveal(vec2 p, vec2 q){
  float r = uIdle;
  vec2 c = vec2(uCursor.x * uAspect, uCursor.y);
  r += uCursorOn * exp(-pow(length(q - c) / 0.21, 2.0));
  r += texture2D(uPaint, p).r;
  for (int i = 0; i < 8; i++){
    vec4 b = uBursts[i]; float age = burstAge(b);
    if (b.w <= 0.0 || age < 0.0 || age > 7.0) continue;
    float d = length(q - vec2(b.x * uAspect, b.y));
    float R = uReduced > 0.5 ? 0.0 : age * 0.42;
    r += b.w * (exp(-pow((d - R) / 0.06, 2.0)) * exp(-age * 0.45) * 1.4 + exp(-d * d / 0.03) * exp(-age * 0.9));
  }
  r += uAudioOn * (uAudio.x * 0.9 + uBeat.y * exp(-uBeat.x * 3.0) * 0.6);
  return clamp(r, 0.0, 1.6);
}
void main(){
  vec2 p = vUv;
  vec2 q = vec2(p.x * uAspect, p.y);
  vec4 s = texture2D(uStruct, p);
  vec4 e = texture2D(uEdge, p);
  vec3 col = vec3(0.0);
  if (s.r > 0.5) {
    col = art(p, q, s, e);
    float rv = reveal(p, q);
    // the ground only catches spill from the projector
    float g = isT(s, 10.0) ? 0.35 : 1.0;
    col *= rv * uIntensity * g;
  }
  col = max(col, 0.0);
  if (uTrans < 1.0) {
    float k = smoothstep(s.g * 0.55, s.g * 0.55 + 0.45, uTrans);
    col = mix(texture2D(uPrev, p).rgb, col, k);
  }
  gl_FragColor = vec4(col, 1.0);
}
