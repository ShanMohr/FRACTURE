(() => {
  var _e = null,
    je = (r) => {
      _e = r;
    },
    K = () => _e;
  var R = {
      wall: 1,
      column: 2,
      glass: 3,
      frame: 4,
      trim: 5,
      pediment: 6,
      steps: 7,
      door: 8,
      pilaster: 9,
      ground: 10,
    },
    ft = 0,
    Ge = (() => {
      let r = 7;
      return () => (r = (r * 16807) % 2147483647) / 2147483647;
    })();
  function z(r, e, o = {}) {
    let a = K(),
      n = r.index ? r.toNonIndexed() : r;
    (o.matrix && n.applyMatrix4(o.matrix), n.computeBoundingBox());
    let t = n.boundingBox,
      l = n.attributes.position,
      c = l.count,
      x = new Float32Array(c * 2),
      T = new Float32Array(c * 2),
      v = o.seed != null ? o.seed : Ge(),
      y = Math.max(t.max.x - t.min.x, 1e-4),
      k = Math.max(t.max.y - t.min.y, 1e-4);
    for (let g = 0; g < c; g++)
      ((x[g * 2] = e),
        (x[g * 2 + 1] = v),
        (T[g * 2] = (l.getX(g) - t.min.x) / y),
        (T[g * 2 + 1] = (l.getY(g) - t.min.y) / k));
    return (
      n.setAttribute("aId", new a.BufferAttribute(x, 2)),
      n.setAttribute("aLocal", new a.BufferAttribute(T, 2)),
      n.attributes.normal || n.computeVertexNormals(),
      ft++,
      n
    );
  }
  function Oe(r) {
    let e = K(),
      o = ["position", "normal", "aId", "aLocal"],
      a = { position: 3, normal: 3, aId: 2, aLocal: 2 },
      n = 0;
    r.forEach((l) => (n += l.attributes.position.count));
    let t = new e.BufferGeometry();
    return (
      o.forEach((l) => {
        let c = new Float32Array(n * a[l]),
          x = 0;
        (r.forEach((T) => {
          (c.set(T.attributes[l].array, x),
            (x += T.attributes[l].array.length));
        }),
          t.setAttribute(l, new e.BufferAttribute(c, a[l])));
      }),
      t.computeBoundingBox(),
      t.computeBoundingSphere(),
      t
    );
  }
  var W = (r = 0, e = 0, o = 0) => new (K().Matrix4)().makeTranslation(r, e, o);
  function q(r, e, o, a, n, t, l, c) {
    let x = K();
    return z(new x.BoxGeometry(r, e, o), l, { matrix: W(a, n, t), seed: c });
  }
  function mt(r, e, o) {
    let a = K(),
      n = new a.CylinderGeometry(r * 0.9, r, e, o * 4, 1, !0),
      t = n.attributes.position;
    for (let l = 0; l < t.count; l++) {
      let c = t.getX(l),
        x = t.getZ(l),
        T = Math.atan2(x, c),
        v = Math.hypot(c, x),
        y = 1 - 0.07 * Math.pow(Math.abs(Math.cos(T * o * 0.5)), 3);
      (t.setX(l, Math.cos(T) * v * y), t.setZ(l, Math.sin(T) * v * y));
    }
    return (n.computeVertexNormals(), n);
  }
  function fe(r, e, o, a, n) {
    let t = a / 2;
    return (
      r.moveTo(e - t, o),
      r.lineTo(e + t, o),
      r.lineTo(e + t, o + n - t),
      r.absarc(e, o + n - t, t, 0, Math.PI, !1),
      r.lineTo(e - t, o),
      r
    );
  }
  function me(r, e, o, a, n) {
    return (
      r.moveTo(e - a / 2, o),
      r.lineTo(e + a / 2, o),
      r.lineTo(e + a / 2, o + n),
      r.lineTo(e - a / 2, o + n),
      r.lineTo(e - a / 2, o),
      r
    );
  }
  function Ee(r, e, o, a, n, t, l, c) {
    let x = K(),
      T = Ge(),
      v = t ? fe(new x.Shape(), e, o, a, n) : me(new x.Shape(), e, o, a, n);
    r.push(
      z(new x.ShapeGeometry(v, 24), R.glass, {
        matrix: W(0, 0, l - c),
        seed: T,
      }),
    );
    let y = l - c + 0.06;
    r.push(
      q(
        0.09,
        n - (t ? a / 2 : 0) + (t ? a * 0.35 : 0),
        0.1,
        e,
        o + (n - (t ? a * 0.15 : 0)) / 2,
        y,
        R.frame,
        T,
      ),
    );
    for (let w = 1; w <= (n > 3 ? 2 : 1); w++)
      r.push(
        q(
          a,
          0.08,
          0.1,
          e,
          o + ((n - (t ? a / 2 : 0)) * w) / ((n > 3 ? 2 : 1) + 1),
          y,
          R.frame,
          T,
        ),
      );
    let k = 0.22,
      g = t
        ? fe(new x.Shape(), e, o - 0.02, a + k * 2, n + k)
        : me(new x.Shape(), e, o - k, a + k * 2, n + k * 2),
      p = t
        ? fe(new x.Path(), e, o - 0.02, a, n)
        : me(new x.Path(), e, o, a, n);
    (g.holes.push(p),
      r.push(
        z(
          new x.ExtrudeGeometry(g, {
            depth: 0.14,
            bevelEnabled: !1,
            curveSegments: 20,
          }),
          R.frame,
          { matrix: W(0, 0, l), seed: T },
        ),
      ),
      t
        ? r.push(q(0.36, 0.5, 0.22, e, o + n + 0.05, l + 0.1, R.trim, T))
        : (r.push(q(a + 0.7, 0.18, 0.4, e, o - k - 0.09, l + 0.15, R.trim, T)),
          r.push(
            q(a + 0.8, 0.16, 0.36, e, o + n + k + 0.1, l + 0.13, R.trim, T),
          )));
  }
  function ze() {
    let r = K(),
      e = [],
      o = 30,
      a = 8.2,
      n = o - a * 2,
      t = 1.3,
      l = 11.2,
      c = 0,
      x = -2.6;
    for (let f = 0; f < 4; f++) {
      let d = t / 4;
      e.push(
        q(
          n + 2.2 - f * 0.5,
          d,
          3.6 - f * 0.55,
          0,
          d * (f + 0.5),
          1.4 - f * 0.27,
          R.steps,
          0.1 + f * 0.07,
        ),
      );
    }
    (e.push(q(o + 0.6, t, 2.2, 0, t / 2, -0.9, R.steps, 0.05)),
      [-1, 1].forEach((f) => {
        let d = f * (n / 2 + a / 2),
          h = me(new r.Shape(), d, t, a, l),
          C = [],
          S = 2;
        for (let A = 0; A < S; A++) {
          let D = d + (A - (S - 1) / 2) * 3.7;
          (C.push({ x: D, y: t + 1, w: 1.9, h: 3.8, arch: !0 }),
            C.push({ x: D, y: t + 6.3, w: 1.7, h: 2.6, arch: !1 }));
        }
        C.forEach((A) =>
          h.holes.push(
            A.arch
              ? fe(new r.Path(), A.x, A.y, A.w, A.h)
              : me(new r.Path(), A.x, A.y, A.w, A.h),
          ),
        );
        let F = new r.ExtrudeGeometry(h, {
          depth: 1.6,
          bevelEnabled: !1,
          curveSegments: 24,
        });
        (e.push(
          z(F, R.wall, { matrix: W(0, 0, c - 1.6), seed: f < 0 ? 0.31 : 0.67 }),
        ),
          C.forEach((A) => Ee(e, A.x, A.y, A.w, A.h, A.arch, c, 0.55)),
          [-1, 0, 1].forEach((A) => {
            let D = d + A * (a / 2 - 0.35);
            (e.push(
              q(
                0.62,
                l - 1.6,
                0.22,
                D,
                t + (l - 1.6) / 2,
                c + 0.11,
                R.pilaster,
              ),
            ),
              e.push(
                q(0.86, 0.32, 0.36, D, t + l - 1.6 + 0.16, c + 0.16, R.trim),
              ),
              e.push(q(0.86, 0.3, 0.34, D, t + 0.15, c + 0.16, R.trim)));
          }),
          e.push(q(a + 0.2, 0.26, 0.32, d, t + 5.55, c + 0.14, R.trim)),
          e.push(q(a + 0.3, 0.5, 0.5, d, t + l - 1.2, c + 0.22, R.trim)),
          e.push(q(a + 0.3, 0.25, 0.9, d, t + l - 0.85, c - 0.2, R.trim)));
        for (let A = 0; A < 11; A++) {
          let D = d - a / 2 + 0.5 + (A * (a - 1)) / 10,
            j = new r.LatheGeometry(
              [
                new r.Vector2(0, 0),
                new r.Vector2(0.14, 0),
                new r.Vector2(0.1, 0.12),
                new r.Vector2(0.17, 0.32),
                new r.Vector2(0.08, 0.55),
                new r.Vector2(0.13, 0.62),
                new r.Vector2(0, 0.64),
              ],
              10,
            );
          e.push(
            z(j, R.trim, { matrix: W(D, t + l - 0.72, c - 0.1), seed: 0.9 }),
          );
        }
        e.push(q(a + 0.3, 0.22, 0.9, d, t + l - 0, c - 0.2, R.trim));
      }));
    {
      let f = me(new r.Shape(), 0, t, n, l - 1.7),
        d = { x: 0, y: t, w: 2.6, h: 5.4 };
      f.holes.push(fe(new r.Path(), d.x, d.y + 0.001, d.w, d.h));
      let h = [-3.9, 3.9];
      (h.forEach((S) => f.holes.push(fe(new r.Path(), S, t + 1.3, 1.6, 3.6))),
        h.forEach((S) => f.holes.push(me(new r.Path(), S, t + 6.3, 1.5, 1.9))),
        e.push(
          z(
            new r.ExtrudeGeometry(f, {
              depth: 1,
              bevelEnabled: !1,
              curveSegments: 24,
            }),
            R.wall,
            { matrix: W(0, 0, x - 1), seed: 0.5 },
          ),
        ));
      let C = fe(new r.Shape(), 0, t, d.w, d.h);
      (e.push(
        z(new r.ShapeGeometry(C, 24), R.door, {
          matrix: W(0, 0, x - 0.7),
          seed: 0.44,
        }),
      ),
        [-0.62, 0.62].forEach((S) => {
          (e.push(q(1, 1.6, 0.08, S, t + 0.9, x - 0.64, R.frame, 0.44)),
            e.push(q(1, 1.9, 0.08, S, t + 3, x - 0.64, R.frame, 0.44)));
        }),
        Ee(e, 0, t - 0.02, d.w, d.h, !0, x, 0.001),
        h.forEach((S) => Ee(e, S, t + 1.3, 1.6, 3.6, !0, x, 0.5)),
        h.forEach((S) => Ee(e, S, t + 6.3, 1.5, 1.9, !1, x, 0.5)));
    }
    let T = t + l - 3,
      v = T - t - 0.7,
      y = 6;
    for (let f = 0; f < y; f++) {
      let d = -n / 2 + 1 + (f * (n - 2)) / (y - 1),
        h = 1.2,
        C = 0.12 + f * 0.13;
      (e.push(
        z(mt(0.5, v, 20), R.column, {
          matrix: W(d, t + 0.35 + v / 2, h),
          seed: C,
        }),
      ),
        e.push(q(1.25, 0.24, 1.25, d, t + 0.12, h, R.trim, C)),
        e.push(
          z(
            new r.TorusGeometry(0.53, 0.11, 8, 28).rotateX(Math.PI / 2),
            R.trim,
            { matrix: W(d, t + 0.32, h), seed: C },
          ),
        ),
        e.push(
          z(new r.CylinderGeometry(0.66, 0.46, 0.32, 28), R.trim, {
            matrix: W(d, T - 0.2, h),
            seed: C,
          }),
        ),
        e.push(q(1.42, 0.22, 1.42, d, T, h, R.trim, C)),
        [-1, 1].forEach((S) =>
          e.push(
            z(
              new r.CylinderGeometry(0.2, 0.2, 1.1, 18).rotateX(Math.PI / 2),
              R.trim,
              { matrix: W(d + S * 0.6, T - 0.22, h), seed: C },
            ),
          ),
        ));
    }
    let k = T + 0.11,
      g = 4.6,
      p = 0.15;
    (e.push(q(n + 0.4, 0.55, g, 0, k + 0.275, p - 0.95, R.trim, 0.21)),
      e.push(
        q(n + 0.2, 0.75, g - 0.2, 0, k + 0.55 + 0.375, p - 1, R.wall, 0.58),
      ));
    for (let f = 0; f < 15; f++) {
      let d = -n / 2 + 0.6 + (f * (n - 1.2)) / 14;
      e.push(
        q(
          0.28,
          0.62,
          0.12,
          d,
          k + 0.92,
          p - 1 + (g - 0.2) / 2 + 0.06,
          R.frame,
          0.6 + f * 0.01,
        ),
      );
    }
    e.push(q(n + 1, 0.45, g + 0.6, 0, k + 1.3 + 0.225, p - 0.9, R.trim, 0.27));
    {
      let f = k + 1.75,
        d = 2.5,
        h = n + 1,
        C = new r.Shape();
      (C.moveTo(-h / 2, 0),
        C.lineTo(h / 2, 0),
        C.lineTo(0, d),
        C.lineTo(-h / 2, 0));
      let S = new r.Path(),
        F = h - 2,
        A = d - 0.62;
      (S.moveTo(-F / 2, 0.28),
        S.lineTo(0, 0.28 + A * 0.88),
        S.lineTo(F / 2, 0.28),
        S.lineTo(-F / 2, 0.28),
        C.holes.push(S),
        e.push(
          z(
            new r.ExtrudeGeometry(C, { depth: 0.7, bevelEnabled: !1 }),
            R.trim,
            { matrix: W(0, f, p + 1.25 - 0.7 + 0.3), seed: 0.83 },
          ),
        ));
      let D = new r.Shape();
      (D.moveTo(-F / 2, 0.28),
        D.lineTo(F / 2, 0.28),
        D.lineTo(0, 0.28 + A * 0.88),
        D.lineTo(-F / 2, 0.28),
        e.push(
          z(
            new r.ExtrudeGeometry(D, { depth: 0.6, bevelEnabled: !1 }),
            R.pediment,
            { matrix: W(0, f, p + 1.25 - 0.7 - 0.25), seed: 0.77 },
          ),
        ));
      let j = new r.Shape();
      j.absarc(0, 0, 0.62, 0, Math.PI * 2, !1);
      let ee = new r.Path();
      (ee.absarc(0, 0, 0.42, 0, Math.PI * 2, !0),
        j.holes.push(ee),
        e.push(
          z(
            new r.ExtrudeGeometry(j, {
              depth: 0.16,
              bevelEnabled: !1,
              curveSegments: 32,
            }),
            R.frame,
            { matrix: W(0, f + 1.05, p + 0.47), seed: 0.95 },
          ),
        ),
        e.push(
          z(new r.CircleGeometry(0.42, 32), R.glass, {
            matrix: W(0, f + 1.05, p + 0.42),
            seed: 0.95,
          }),
        ),
        e.push(q(h - 0.2, 0.4, 6, 0, f + 0.2, p - 3, R.trim, 0.85)));
    }
    e.push(q(o, l, 6, 0, t + l / 2, -5.2, R.wall, 0.2));
    let w = Oe(e),
      M = z(
        new r.PlaneGeometry(140, 70, 1, 1).rotateX(-Math.PI / 2),
        R.ground,
        { matrix: W(0, 0, 20), seed: 0 },
      );
    return {
      geo: w,
      groundGeo: Oe([M]),
      width: o,
      height: t + l + 4.3,
      centerY: (t + l + 4.3) / 2,
    };
  }
  var We = `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    Ve = `
float h11(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h22(vec2 p){ float n = h21(p); return vec2(n, h21(p + n + 1.7)); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), u.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++){ v += a * vnoise(p); p = m * p; a *= 0.5; } return v; }
float fbm3(vec2 p){ float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 3; i++){ v += a * vnoise(p); p = m * p; a *= 0.5; } return v; }
`,
    He = `
attribute vec2 aId; attribute vec2 aLocal;
varying vec2 vId; varying vec2 vLocal;
void main(){ vId = aId; vLocal = aLocal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,
    Ne = `
varying vec2 vId; varying vec2 vLocal;
void main(){ gl_FragColor = vec4(vId.x, vId.y, vLocal); }`,
    $e = `
uniform sampler2D uStruct; uniform sampler2D uDepth; uniform vec2 uTexel;
varying vec2 vUv;
float lin(float d){ float n = 8.0, f = 140.0; float z = d * 2.0 - 1.0; return (2.0 * n * f) / (f + n - z * (f - n)); }
void main(){
  vec4 c = texture2D(uStruct, vUv);
  float dc = lin(texture2D(uDepth, vUv).r);
  float e = 0.0;
  for (int i = 0; i < 4; i++){
    vec2 o = (i == 0 ? vec2(1,0) : i == 1 ? vec2(-1,0) : i == 2 ? vec2(0,1) : vec2(0,-1)) * uTexel * 1.25;
    vec4 s = texture2D(uStruct, vUv + o);
    e = max(e, step(0.002, abs(s.g - c.g)) + step(0.5, abs(s.r - c.r)));
    e = max(e, smoothstep(0.25, 0.9, abs(lin(texture2D(uDepth, vUv + o).r) - dc)));
  }
  float mask = step(0.5, c.r) * (1.0 - step(9.5, c.r));
  gl_FragColor = vec4(clamp(e, 0.0, 1.0) * step(0.5, c.r), 0.0, mask, 1.0);
}`,
    Xe = `
uniform sampler2D uTex; uniform vec2 uDir; uniform float uFromR;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(uTex, vUv);
  float w[5]; w[0] = 0.227; w[1] = 0.194; w[2] = 0.121; w[3] = 0.054; w[4] = 0.016;
  float src = uFromR > 0.5 ? c.r : c.g;
  float acc = src * w[0];
  for (int i = 1; i < 5; i++){
    vec4 a = texture2D(uTex, vUv + uDir * float(i)); vec4 b = texture2D(uTex, vUv - uDir * float(i));
    acc += ((uFromR > 0.5 ? a.r : a.g) + (uFromR > 0.5 ? b.r : b.g)) * w[i];
  }
  gl_FragColor = vec4(c.r, acc, c.b, 1.0);
}`,
    Ye = `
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
}`,
    vt = `
uniform sampler2D uStruct; uniform sampler2D uEdge; uniform sampler2D uPaint; uniform sampler2D uPrev;
uniform float uTime; uniform float uClock; uniform float uSpeed; uniform float uIntensity; uniform float uTrans;
uniform float uIdle; uniform float uReduced; uniform float uAspect;
uniform vec2 uCursor; uniform float uCursorOn;
uniform vec4 uBursts[8];
uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
uniform vec4 uAudio; uniform float uAudioOn; uniform vec2 uBeat;
varying vec2 vUv;
${Ve}
vec3 pal(float t){ t = fract(t);
  if (t < 0.3333) return mix(uA, uB, t * 3.0);
  if (t < 0.6666) return mix(uB, uC, (t - 0.3333) * 3.0);
  return mix(uC, uA, (t - 0.6666) * 3.0); }
bool isT(vec4 s, float t){ return abs(s.r - t) < 0.5; }
float burstAge(vec4 b){ return (uClock - b.z) * uSpeed; }
`,
    ht = `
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
}`,
    gt = `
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
}`,
    xt = `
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
}`,
    bt = `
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
}`,
    wt = `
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
}`,
    yt = `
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
}`,
    Tt = `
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
}`,
    Qe = ["bloom", "fracture", "fluid", "pulse", "cosmos", "blueprint"],
    Ct = {
      bloom: gt,
      fracture: xt,
      fluid: bt,
      pulse: wt,
      cosmos: yt,
      blueprint: Tt,
    },
    Ze = (r) => vt + Ct[r] + ht,
    Je = `
attribute vec2 aId; attribute vec2 aLocal;
uniform float uMirror;
varying vec3 vW; varying vec3 vRW; varying vec3 vRN; varying vec2 vId; varying vec2 vLocal;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vec3 n = normalize(mat3(modelMatrix) * normal);
  vW = w.xyz;
  vRW = uMirror > 0.5 ? vec3(w.x, -w.y, w.z) : w.xyz;
  vRN = uMirror > 0.5 ? vec3(n.x, -n.y, n.z) : n;
  vId = aId; vLocal = aLocal;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
    Ke = `
uniform sampler2D uContent; uniform sampler2D uProjDepth; uniform mat4 uProjVP; uniform vec3 uProjPos;
uniform float uMirror; uniform float uGround; uniform vec2 uDepthTexel; uniform float uGain;
varying vec3 vW; varying vec3 vRW; varying vec3 vRN; varying vec2 vId; varying vec2 vLocal;
${Ve}
void main(){
  vec3 N = normalize(vRN);
  float ty = vId.x;
  vec2 wp = abs(N.x) > 0.6 ? vec2(vRW.z, vRW.y) : abs(N.y) > 0.6 ? vec2(vRW.x, vRW.z) : vRW.xy;
  float n = fbm3(wp * 1.9 + vRW.z * 0.3);
  vec3 alb = vec3(0.6, 0.58, 0.54) * (0.74 + 0.4 * n);
  if (abs(ty - 1.0) < 0.5){
    float row = floor(wp.y / 0.62);
    float bx = wp.x / 1.3 + 0.5 * mod(row, 2.0);
    float jy = abs(fract(wp.y / 0.62) - 0.5), jx = abs(fract(bx) - 0.5);
    float joint = max(smoothstep(0.455, 0.5, jy), smoothstep(0.475, 0.5, jx));
    alb *= 1.0 - 0.38 * joint;
  }
  if (abs(ty - 3.0) < 0.5) alb = vec3(0.03, 0.035, 0.045);
  if (abs(ty - 8.0) < 0.5) alb = vec3(0.11, 0.085, 0.07) * (0.8 + 0.4 * n);
  if (abs(ty - 5.0) < 0.5) alb *= 1.06;
  if (abs(ty - 7.0) < 0.5) alb *= 0.88;
  if (abs(ty - 10.0) < 0.5) alb = vec3(0.13, 0.13, 0.14) * (0.55 + 0.6 * fbm3(vRW.xz * 0.6));

  vec3 L = normalize(vec3(-0.55, 0.75, 0.4));
  float dif = max(dot(N, L), 0.0);
  vec3 col = alb * (vec3(0.012, 0.015, 0.026) * (0.55 + 0.45 * N.y) + vec3(0.035, 0.042, 0.065) * dif);

  vec4 pc = uProjVP * vec4(vRW, 1.0);
  vec3 ndc = pc.xyz / pc.w;
  vec2 puv = ndc.xy * 0.5 + 0.5;
  float inF = step(0.0, pc.w) * step(0.0, puv.x) * step(puv.x, 1.0) * step(0.0, puv.y) * step(puv.y, 1.0);
  float dz = ndc.z * 0.5 + 0.5;
  float lit = 0.0;
  for (int i = 0; i < 4; i++){
    vec2 o = (i == 0 ? vec2(0.5, 0.5) : i == 1 ? vec2(-0.5, 0.5) : i == 2 ? vec2(0.5, -0.5) : vec2(-0.5, -0.5)) * uDepthTexel;
    lit += step(dz - 0.00035, texture2D(uProjDepth, puv + o).r);
  }
  lit *= 0.25;
  vec3 Lp = normalize(uProjPos - vRW);
  float face = max(dot(N, Lp), 0.0);
  vec3 proj = texture2D(uContent, puv).rgb * inF;
  col += alb * proj * face * lit * uGain * 1.9;
  if (abs(ty - 3.0) < 0.5) col += proj * lit * 0.55 * uGain;
  float alpha = 1.0;
  if (uGround > 0.5){
    float puddle = smoothstep(0.45, 0.7, fbm3(vRW.xz * 0.35 + 4.0));
    alpha = mix(0.86, 0.5, puddle) * smoothstep(60.0, 30.0, abs(vRW.z - 10.0) + abs(vRW.x) * 0.4);
    alpha = max(alpha, 0.0);
  }
  if (uMirror > 0.5) col *= 0.5 * exp(min(vW.y, 0.0) * 0.16);
  gl_FragColor = vec4(col, alpha);
}`,
    et = `
attribute vec4 aRand;
uniform float uTime; uniform float uDpr; uniform mat4 uProjVP;
varying vec2 vPuv; varying float vA;
void main(){
  vec3 p = position;
  float t = uTime * (0.2 + aRand.x * 0.5);
  p.x += sin(t + aRand.y * 6.28) * 0.8;
  p.y = mod(p.y + t * 0.6, 18.0);
  p.z += cos(t * 0.7 + aRand.z * 6.28) * 0.8;
  vec4 pc = uProjVP * vec4(p, 1.0);
  vPuv = pc.xy / pc.w * 0.5 + 0.5;
  vA = aRand.w * smoothstep(0.0, 2.0, p.y) * smoothstep(18.0, 14.0, p.y);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_PointSize = (1.2 + aRand.w * 2.4) * uDpr * (32.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}`,
    tt = `
uniform sampler2D uContent; uniform float uGain;
varying vec2 vPuv; varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 c = texture2D(uContent, clamp(vPuv, 0.0, 1.0)).rgb;
  gl_FragColor = vec4(c * a * vA * 0.9 * uGain + vec3(0.02, 0.025, 0.035) * a * vA, 1.0);
}`,
    ot = `
uniform sampler2D uTex; uniform float uTh; varying vec2 vUv;
void main(){ vec3 c = texture2D(uTex, vUv).rgb; float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(uTh, uTh + 0.6, l), 1.0); }`,
    at = `
uniform sampler2D uTex; uniform vec2 uDir; varying vec2 vUv;
void main(){
  vec3 c = texture2D(uTex, vUv).rgb * 0.2270;
  c += (texture2D(uTex, vUv + uDir * 1.3846).rgb + texture2D(uTex, vUv - uDir * 1.3846).rgb) * 0.3162;
  c += (texture2D(uTex, vUv + uDir * 3.2308).rgb + texture2D(uTex, vUv - uDir * 3.2308).rgb) * 0.0703;
  gl_FragColor = vec4(c, 1.0);
}`,
    rt = `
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
}`;
  var Pe = {
    high: {
      dpr: 2,
      proj: [1280, 800],
      paint: [640, 400],
      samples: 4,
      bloomLv: 3,
      dust: 1800,
      mirror: !0,
    },
    medium: {
      dpr: 1.5,
      proj: [1024, 640],
      paint: [512, 320],
      samples: 2,
      bloomLv: 3,
      dust: 1e3,
      mirror: !0,
    },
    low: {
      dpr: 1,
      proj: [768, 480],
      paint: [384, 240],
      samples: 0,
      bloomLv: 2,
      dust: 400,
      mirror: !1,
    },
  };
  function nt(r, e = {}) {
    let o = K(),
      a = Pe[e.quality || "high"],
      n = new o.WebGLRenderer({
        canvas: r,
        antialias: !1,
        alpha: !1,
        powerPreference: "high-performance",
        preserveDrawingBuffer: !!e.preserve,
      });
    if (
      ((n.autoClear = !1),
      n.setClearColor(0, 1),
      !(n.getContext() instanceof WebGL2RenderingContext))
    )
      throw new Error("webgl2");
    if (
      !n.extensions.has("EXT_color_buffer_float") &&
      !n.extensions.has("EXT_color_buffer_half_float")
    )
      throw new Error("float-rt");
    let l = o.HalfFloatType,
      c = (u, b, P = {}) =>
        new o.WebGLRenderTarget(
          u,
          b,
          Object.assign(
            {
              type: l,
              minFilter: o.LinearFilter,
              magFilter: o.LinearFilter,
              depthBuffer: !1,
            },
            P,
          ),
        ),
      x = ze(),
      T = new o.Scene(),
      v = new o.PerspectiveCamera(30, 1, 1, 400),
      y = new o.PerspectiveCamera(30, 1.6, 8, 140);
    (y.position.set(0, 7.6, 46),
      y.lookAt(0, 7.4, 0),
      y.updateMatrixWorld(),
      y.updateProjectionMatrix());
    let k = new o.Matrix4().multiplyMatrices(
        y.projectionMatrix,
        y.matrixWorldInverse,
      ),
      g = a.proj[0],
      p = a.proj[1],
      w = new o.Scene(),
      M = new o.OrthographicCamera(-1, 1, 1, -1, 0, 1),
      f = new o.Mesh(new o.PlaneGeometry(2, 2), null);
    ((f.frustumCulled = !1), w.add(f));
    let d = (u, b) => {
        ((f.material = u), n.setRenderTarget(b), n.render(w, M));
      },
      h = (u, b) =>
        new o.ShaderMaterial({
          vertexShader: We,
          fragmentShader: u,
          uniforms: b,
          depthTest: !1,
          depthWrite: !1,
        }),
      C = new o.ShaderMaterial({ vertexShader: He, fragmentShader: Ne }),
      S = new o.Scene(),
      F = new o.Mesh(x.geo, C),
      A = new o.Mesh(x.groundGeo, C);
    S.add(F, A);
    let D,
      j,
      ee,
      X,
      V,
      N,
      Y,
      te = {
        uStruct: { value: null },
        uDepth: { value: null },
        uTexel: { value: new o.Vector2() },
      },
      Le = h($e, te),
      Q = {
        uTex: { value: null },
        uDir: { value: new o.Vector2() },
        uFromR: { value: 1 },
      },
      ve = h(Xe, Q);
    function he() {
      [D, j, ee, X, V].forEach((b) => b && b.dispose());
      let u = new o.DepthTexture(g, p);
      ((u.type = o.FloatType),
        (D = new o.WebGLRenderTarget(g, p, {
          type: l,
          minFilter: o.NearestFilter,
          magFilter: o.NearestFilter,
          depthBuffer: !0,
          depthTexture: u,
        })),
        (j = c(g, p)),
        (ee = c(g, p)),
        (X = c(g, p)),
        (V = c(g, p)),
        n.setRenderTarget(D),
        n.setClearColor(0, 0),
        n.clear(),
        n.render(S, y),
        n.setClearColor(0, 1),
        (te.uStruct.value = D.texture),
        (te.uDepth.value = u),
        te.uTexel.value.set(1 / g, 1 / p),
        d(Le, j));
      for (let b = 0; b < 2; b++)
        ((Q.uTex.value = j.texture),
          Q.uDir.value.set(2.2 / g, 0),
          (Q.uFromR.value = b === 0 ? 1 : 0),
          d(ve, ee),
          (Q.uTex.value = ee.texture),
          Q.uDir.value.set(0, 2.2 / p),
          (Q.uFromR.value = 0),
          d(ve, j));
      (n.setRenderTarget(V), n.clear());
    }
    let I = {
        uPrev: { value: null },
        uDecay: { value: 0.995 },
        uA: { value: new o.Vector2(-1, -1) },
        uB: { value: new o.Vector2(-1, -1) },
        uDown: { value: 0 },
        uRadius: { value: 0.07 },
        uAspect: { value: 1.6 },
        uHover: { value: 0 },
        uClear: { value: 0 },
        uBursts: {
          value: Array.from({ length: 8 }, () => new o.Vector4(0, 0, -99, 0)),
        },
        uClock: { value: 0 },
        uSpeed: { value: 1 },
        uReduced: { value: 0 },
      },
      ge = h(Ye, I);
    function we() {
      ([N, Y].forEach((u) => u && u.dispose()),
        (N = c(a.paint[0], a.paint[1])),
        (Y = c(a.paint[0], a.paint[1])),
        [N, Y].forEach((u) => {
          (n.setRenderTarget(u), n.clear());
        }));
    }
    let B = {
        uStruct: { value: null },
        uEdge: { value: null },
        uPaint: { value: null },
        uPrev: { value: null },
        uTime: { value: 0 },
        uClock: { value: 0 },
        uSpeed: { value: 1 },
        uIntensity: { value: 1 },
        uTrans: { value: 1 },
        uIdle: { value: 0.07 },
        uReduced: { value: 0 },
        uAspect: { value: g / p },
        uCursor: { value: new o.Vector2(0.5, 0.5) },
        uCursorOn: { value: 0 },
        uBursts: I.uBursts,
        uA: { value: new o.Color() },
        uB: { value: new o.Color() },
        uC: { value: new o.Color() },
        uAudio: { value: new o.Vector4() },
        uAudioOn: { value: 0 },
        uBeat: { value: new o.Vector2(99, 0) },
      },
      se = {};
    Qe.forEach((u) => {
      se[u] = h(Ze(u), B);
    });
    let le = () => ({
        uContent: { value: null },
        uProjDepth: { value: null },
        uProjVP: { value: k },
        uProjPos: { value: y.position },
        uMirror: { value: 0 },
        uGround: { value: 0 },
        uDepthTexel: { value: new o.Vector2(1 / g, 1 / p) },
        uGain: { value: 1 },
      }),
      Z = { building: le(), mirror: le(), ground: le() };
    ((Z.mirror.uMirror.value = 1), (Z.ground.uGround.value = 1));
    let oe = (u, b = {}) =>
        new o.ShaderMaterial(
          Object.assign(
            { vertexShader: Je, fragmentShader: Ke, uniforms: u },
            b,
          ),
        ),
      ye = new o.Mesh(x.geo, oe(Z.building)),
      ce = new o.Mesh(x.geo, oe(Z.mirror));
    ce.scale.y = -1;
    let ae = new o.Mesh(
      x.groundGeo,
      oe(Z.ground, { transparent: !0, depthWrite: !0 }),
    );
    ((ae.renderOrder = 2), T.add(ye, ce, ae));
    let $,
      xe = {
        uTime: { value: 0 },
        uDpr: { value: 1 },
        uProjVP: { value: k },
        uContent: { value: null },
        uGain: { value: 1 },
      };
    function ue() {
      $ && (T.remove($), $.geometry.dispose());
      let u = a.dust,
        b = new Float32Array(u * 3),
        P = new Float32Array(u * 4);
      for (let U = 0; U < u; U++)
        ((b[U * 3] = (Math.random() - 0.5) * 40),
          (b[U * 3 + 1] = Math.random() * 18),
          (b[U * 3 + 2] = 2 + Math.random() * 30),
          P.set(
            [Math.random(), Math.random(), Math.random(), Math.random()],
            U * 4,
          ));
      let E = new o.BufferGeometry();
      (E.setAttribute("position", new o.BufferAttribute(b, 3)),
        E.setAttribute("aRand", new o.BufferAttribute(P, 4)),
        ($ = new o.Points(
          E,
          new o.ShaderMaterial({
            vertexShader: et,
            fragmentShader: tt,
            uniforms: xe,
            transparent: !0,
            depthWrite: !1,
            blending: o.AdditiveBlending,
          }),
        )),
        ($.frustumCulled = !1),
        ($.renderOrder = 3),
        T.add($));
    }
    let re,
      ne,
      O = [],
      Ce = { uTex: { value: null }, uTh: { value: 0.55 } },
      Se = h(ot, Ce),
      ie = { uTex: { value: null }, uDir: { value: new o.Vector2() } },
      be = h(at, ie),
      H = {
        uScene: { value: null },
        uB1: { value: null },
        uB2: { value: null },
        uB3: { value: null },
        uBloom: { value: 1 },
        uTime: { value: 0 },
        uRes: { value: new o.Vector2() },
        uGrain: { value: 0.025 },
      },
      Te = h(rt, H),
      de = new o.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    de.needsUpdate = !0;
    let i = 1,
      m = 1;
    function L() {
      [re, ne, ...O.flat()].forEach((E) => E && E.dispose());
      let u = Math.min(window.devicePixelRatio || 1, a.dpr);
      (n.setPixelRatio(u), n.setSize(i, m, !1));
      let b = Math.max(1, Math.round(i * u)),
        P = Math.max(1, Math.round(m * u));
      ((re = new o.WebGLRenderTarget(b, P, {
        type: l,
        depthBuffer: !0,
        samples: a.samples,
      })),
        (ne = c(b >> 1, P >> 1)),
        (O = []));
      for (let E = 0; E < a.bloomLv; E++) {
        let U = 1 << (E + 1);
        O.push([
          c(Math.max(1, (b / U) | 0), Math.max(1, (P / U) | 0)),
          c(Math.max(1, (b / U) | 0), Math.max(1, (P / U) | 0)),
        ]);
      }
      (H.uRes.value.set(b, P), (xe.uDpr.value = u));
    }
    function _() {
      let u = i / m;
      v.aspect = u;
      let b = u < 1,
        P = b ? 48 : 46,
        E = b ? 6.6 : 7.6;
      (v.position.set(b ? 2.2 : 4.6, b ? 3.6 : 4.4, P), v.lookAt(0, E, 0));
      let U = b ? 31.5 : 34.5,
        Me = b ? 18 : 21,
        ke = (2 * Math.atan(U / 2 / P / u) * 180) / Math.PI,
        G = (2 * Math.atan(Me / 2 / P) * 180) / Math.PI;
      ((v.fov = Math.max(ke, G)), v.updateProjectionMatrix());
    }
    let s = {
        mode: "bloom",
        prevMode: null,
        time: 0,
        clock: 0,
        speed: 1,
        intensity: 1,
        reduced: !1,
        cursor: null,
        cursorOn: 0,
        lastPaint: null,
        down: !1,
        trans: 1,
        burstIdx: 0,
        clearPaint: !1,
        demo: !0,
        lastInput: 0,
        demoT: 0,
      },
      J = new o.Raycaster(),
      qe = new o.Vector2(),
      ut = new o.Plane(new o.Vector3(0, 0, 1), 0),
      dt = new o.Vector3();
    function Ue(u, b) {
      (qe.set(u, b), J.setFromCamera(qe, v));
      let P = J.intersectObjects([ye, ae], !1)[0],
        E = P ? P.point : J.ray.intersectPlane(ut, dt);
      if (!E) return null;
      let U = E.clone().applyMatrix4(k);
      return new o.Vector2(U.x * 0.5 + 0.5, U.y * 0.5 + 0.5);
    }
    let pe = {
        renderer: n,
        camera: v,
        quality: e.quality || "high",
        pointer(u, b, P) {
          if (((s.lastInput = s.clock), (s.demo = !1), P === "leave")) {
            ((s.cursorOn = 0), (s.down = !1), (s.lastPaint = null));
            return;
          }
          let E = Ue(u, b);
          E &&
            ((s.cursor = E),
            (s.cursorOn = 1),
            P === "down" &&
              ((s.down = !0),
              (s.downAt = s.clock),
              (s.downUV = E.clone()),
              (s.lastPaint = E.clone()),
              (s.moved = 0)),
            P === "up" &&
              (s.down &&
                s.clock - s.downAt < 0.35 &&
                s.moved < 0.03 &&
                pe.burst(E.x, E.y, 1),
              (s.down = !1),
              (s.lastPaint = null)),
            P === "move" &&
              s.down &&
              s.downUV &&
              (s.moved = Math.max(s.moved, E.distanceTo(s.downUV))));
        },
        burst(u, b, P = 1) {
          I.uBursts.value[s.burstIdx++ % 8].set(u, b, s.clock, P);
        },
        burstAtScreen(u, b, P = 1) {
          let E = Ue(u, b);
          E && pe.burst(E.x, E.y, P);
        },
        setMode(u) {
          if (u === s.mode || !se[u]) return;
          let b = V;
          ((V = X), (X = b), (s.mode = u), (s.trans = 0));
        },
        setPalette(u, b, P) {
          (B.uA.value.set(u), B.uB.value.set(b), B.uC.value.set(P));
        },
        setSpeed(u) {
          s.speed = u;
        },
        setIntensity(u) {
          s.intensity = u;
        },
        setReduced(u) {
          s.reduced = !!u;
        },
        setAudio(u, b, P, E) {
          (B.uAudio.value.set(u[0], u[1], u[2], u[3]),
            B.uBeat.value.set(b, P),
            (B.uAudioOn.value = E ? 1 : 0));
        },
        reset() {
          ((s.clearPaint = !0),
            (s.time = 0),
            (s.demo = !0),
            (s.lastInput = s.clock),
            (s.demoT = 0),
            (s.cursorOn = 0),
            (s.ghostLast = null),
            I.uBursts.value.forEach((u) => u.set(0, 0, -99, 0)));
        },
        get mode() {
          return s.mode;
        },
        get cursorUV() {
          return s.cursorOn ? s.cursor : null;
        },
        resize(u, b) {
          ((i = Math.max(1, u)), (m = Math.max(1, b)), L(), _());
        },
        setQuality(u) {
          !Pe[u] ||
            pe.quality === u ||
            ((pe.quality = u),
            (a = Pe[u]),
            (g = a.proj[0]),
            (p = a.proj[1]),
            he(),
            we(),
            ue(),
            L(),
            (ce.visible = a.mirror),
            Object.values(Z).forEach((b) =>
              b.uDepthTexel.value.set(1 / g, 1 / p),
            ));
        },
        render: pt,
        dispose() {
          n.dispose();
        },
      },
      Ae = !1;
    function pt(u) {
      u = Math.min(u, 0.1);
      let b = s.speed * (s.reduced ? 0.3 : 1);
      ((s.clock += u), (s.time += u * b));
      let P = s.clock - s.lastInput,
        E = null;
      if (!s.reduced && P > 7) {
        s.demoT += u;
        let G = s.demoT * 0.13;
        ((E = new o.Vector2(
          0.5 + 0.36 * Math.sin(G * 1.7) * Math.cos(G * 0.6),
          0.45 + 0.24 * Math.sin(G * 2.3 + 1),
        )),
          Math.random() < u * 0.12 && pe.burst(E.x, E.y, 0.7));
      }
      let U = E || (s.cursorOn ? s.cursor : null);
      if (
        ((I.uPrev.value = (Ae ? Y : N).texture),
        (I.uDecay.value = Math.pow(s.reduced ? 0.93 : 0.9, u)),
        (I.uClock.value = s.clock),
        (I.uSpeed.value = b),
        (I.uReduced.value = s.reduced ? 1 : 0),
        (I.uClear.value = s.clearPaint ? 1 : 0),
        (s.clearPaint = !1),
        (I.uAspect.value = g / p),
        U)
      ) {
        let G = (E ? s.ghostLast : s.lastPaint) || U;
        (I.uA.value.copy(G),
          I.uB.value.copy(U),
          (I.uDown.value = E ? 0.28 : s.down ? 1 : 0),
          (I.uHover.value = 1),
          E ? (s.ghostLast = U.clone()) : s.down && (s.lastPaint = U.clone()));
      } else ((I.uDown.value = 0), (I.uHover.value = 0));
      let Me = Ae ? N : Y;
      (d(ge, Me),
        (Ae = !Ae),
        s.trans < 1 &&
          (s.trans = Math.min(1, s.trans + u / (s.reduced ? 0.6 : 1.4))),
        (B.uStruct.value = D.texture),
        (B.uEdge.value = j.texture),
        (B.uPaint.value = Me.texture),
        (B.uPrev.value = V.texture),
        (B.uTime.value = s.time),
        (B.uClock.value = s.clock),
        (B.uSpeed.value = b),
        (B.uIntensity.value = s.intensity),
        (B.uTrans.value = s.trans),
        (B.uReduced.value = s.reduced ? 1 : 0),
        (B.uAspect.value = g / p),
        E
          ? (B.uCursor.value.copy(E), (B.uCursorOn.value = 0.55))
          : s.cursorOn
            ? (B.uCursor.value.copy(s.cursor), (B.uCursorOn.value = 1))
            : (B.uCursorOn.value = Math.max(0, B.uCursorOn.value - u * 2)),
        (B.uIdle.value = 0.018 + 0.012 * s.intensity),
        d(se[s.mode], X),
        Object.values(Z).forEach((G) => {
          ((G.uContent.value = X.texture),
            (G.uProjDepth.value = D.depthTexture),
            (G.uGain.value = 1));
        }),
        (xe.uTime.value = s.time),
        (xe.uContent.value = X.texture),
        n.setRenderTarget(re),
        n.setClearColor(131846, 1),
        n.clear(),
        n.render(T, v),
        n.setClearColor(0, 1),
        (Ce.uTex.value = re.texture),
        d(Se, ne));
      let ke = ne;
      (O.forEach(([G, Ie]) => {
        ((ie.uTex.value = ke.texture),
          ie.uDir.value.set(1 / G.width, 0),
          d(be, G),
          (ie.uTex.value = G.texture),
          ie.uDir.value.set(0, 1 / G.height),
          d(be, Ie),
          (ke = Ie));
      }),
        (H.uScene.value = re.texture),
        (H.uB1.value = O[0] ? O[0][1].texture : de),
        (H.uB2.value = O[1] ? O[1][1].texture : de),
        (H.uB3.value = O[2] ? O[2][1].texture : de),
        (H.uTime.value = s.clock),
        (H.uGrain.value = s.reduced ? 0 : 0.022),
        d(Te, null));
    }
    return (
      he(),
      we(),
      ue(),
      (ce.visible = a.mirror),
      pe.resize(r.clientWidth || 800, r.clientHeight || 500),
      pe
    );
  }
  function it() {
    let r = null,
      e = null,
      o = null,
      a = null,
      n = null,
      t = null,
      l = null,
      c = [0, 0, 0, 0],
      x = [0.2, 0.2, 0.2, 0.2],
      T = 0,
      v = 99,
      y = 0,
      k = 9;
    function g() {
      if (!r) {
        let w = window.AudioContext || window.webkitAudioContext;
        if (!w) throw new Error("no-webaudio");
        ((r = new w()),
          (e = r.createAnalyser()),
          (e.fftSize = 1024),
          (e.smoothingTimeConstant = 0.6),
          (o = new Uint8Array(e.frequencyBinCount)));
      }
      r.state === "suspended" && r.resume();
    }
    function p() {
      if (t) {
        try {
          t.disconnect();
        } catch {}
        t = null;
      }
      (a && (a.getTracks().forEach((w) => w.stop()), (a = null)),
        n && (n.pause(), URL.revokeObjectURL(n.src), (n = null)));
      try {
        e && e.disconnect();
      } catch {}
      ((l = null), c.fill(0), (y = 0));
    }
    return {
      get mode() {
        return l;
      },
      get active() {
        return !!l;
      },
      async startMic() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
          throw new Error("unsupported");
        let w = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: !1,
            noiseSuppression: !1,
            autoGainControl: !1,
          },
        });
        (p(),
          g(),
          (a = w),
          (t = r.createMediaStreamSource(a)),
          t.connect(e),
          (l = "mic"));
      },
      async startFile(w) {
        (p(),
          g(),
          (n = new Audio()),
          (n.src = URL.createObjectURL(w)),
          (n.loop = !0),
          (t = r.createMediaElementSource(n)),
          t.connect(e),
          e.connect(r.destination),
          await n.play(),
          (l = "file"));
      },
      stop() {
        p();
      },
      update(w) {
        if (((v += w), (k += w), !l))
          return ((y = Math.max(0, y - w)), { lv: c, beatAge: v, beatAmp: y });
        e.getByteFrequencyData(o);
        let M = r.sampleRate / e.fftSize,
          f = (h, C) => {
            let S = 0,
              F = 0;
            for (
              let A = Math.max(1, Math.floor(h / M));
              A <= Math.min(o.length - 1, Math.ceil(C / M));
              A++
            )
              ((S += o[A]), F++);
            return F ? S / F / 255 : 0;
          },
          d = [f(30, 8e3), f(30, 160), f(160, 2200), f(2200, 9e3)];
        for (let h = 0; h < 4; h++) {
          x[h] = Math.max(x[h] * Math.pow(0.85, w), d[h], 0.06);
          let C = Math.min(1, d[h] / x[h]);
          c[h] += (C * C - c[h]) * Math.min(1, w * 14);
        }
        return (
          (T += (d[1] - T) * Math.min(1, w * 2.5)),
          d[1] > T * 1.3 + 0.03 &&
            d[1] > 0.18 &&
            k > 0.28 &&
            ((v = 0), (y = Math.min(1, d[1] * 1.4)), (k = 0)),
          { lv: c, beatAge: v, beatAmp: y, beat: k === 0 }
        );
      },
    };
  }
  var At = "0.4.1675469240";
  function Mt(r) {
    return new Promise((e, o) => {
      if (window.Hands) return e();
      let a = document.createElement("script");
      ((a.src = r),
        (a.crossOrigin = "anonymous"),
        (a.onload = e),
        (a.onerror = () => o(new Error("script"))),
        document.head.appendChild(a));
    });
  }
  function st({ onMove: r, onPinch: e, onLost: o, preview: a }) {
    let n =
        window.MTC_MP_BASE ||
        `https://cdn.jsdelivr.net/npm/@mediapipe/hands@${At}/`,
      t = null,
      l = null,
      c = null,
      x = !1,
      T = !1,
      v = 0,
      y = !1,
      k = 0,
      g = a ? a.getContext("2d") : null;
    function p(f) {
      if (!g || !t) return;
      let d = a.width,
        h = a.height;
      (g.save(),
        g.translate(d, 0),
        g.scale(-1, 1),
        (g.globalAlpha = 0.55),
        g.drawImage(t, 0, 0, d, h),
        g.restore(),
        f &&
          ((g.fillStyle = "#fff"),
          f.forEach((C, S) => {
            ((g.globalAlpha = S === 8 || S === 4 ? 1 : 0.6),
              g.beginPath(),
              g.arc((1 - C.x) * d, C.y * h, S === 8 ? 4 : 2, 0, Math.PI * 2),
              g.fill());
          }),
          (g.globalAlpha = 1)));
    }
    function w(f) {
      let d = f.multiHandLandmarks && f.multiHandLandmarks[0];
      if ((p(d), !d)) {
        performance.now() - k > 600 &&
          k &&
          ((k = 0), y && ((y = !1), e(!1)), o());
        return;
      }
      k = performance.now();
      let h = d[8],
        C = d[4],
        S = Math.max(-1, Math.min(1, (1 - h.x - 0.5) / 0.34)),
        F = Math.max(-1, Math.min(1, -(h.y - 0.5) / 0.3)),
        A = Math.hypot(d[0].x - d[9].x, d[0].y - d[9].y) || 0.1,
        D = Math.hypot(h.x - C.x, h.y - C.y) / A;
      (r(S, F),
        !y && D < 0.32
          ? ((y = !0), e(!0))
          : y && D > 0.45 && ((y = !1), e(!1)));
    }
    async function M() {
      if (x) {
        if (!T && t.readyState >= 2) {
          T = !0;
          try {
            await c.send({ image: t });
          } catch {}
          T = !1;
        }
        v = requestAnimationFrame(M);
      }
    }
    return {
      get running() {
        return x;
      },
      async start() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
          throw new Error("unsupported");
        ((l = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480, facingMode: "user" },
          audio: !1,
        })),
          (t = document.createElement("video")),
          (t.playsInline = !0),
          (t.muted = !0),
          (t.srcObject = l),
          await t.play());
        try {
          (await Mt(n + "hands.js"),
            (c = new window.Hands({ locateFile: (f) => n + f })),
            c.setOptions({
              maxNumHands: 1,
              modelComplexity: 0,
              minDetectionConfidence: 0.6,
              minTrackingConfidence: 0.5,
              selfieMode: !1,
            }),
            c.onResults(w),
            await c.initialize());
        } catch {
          throw (this.stop(), new Error("model"));
        }
        ((x = !0), M());
      },
      stop() {
        if (
          ((x = !1),
          cancelAnimationFrame(v),
          l && l.getTracks().forEach((f) => f.stop()),
          (l = null),
          (t = null),
          c)
        ) {
          try {
            c.close();
          } catch {}
          c = null;
        }
        (y && ((y = !1), e(!1)), g && g.clearRect(0, 0, a.width, a.height));
      },
    };
  }
  function lt(r) {
    let e = r.getContext("2d"),
      o = document.createElement("canvas"),
      a = o.getContext("2d"),
      n = 1,
      t = 1,
      l = ["#00ffd0", "#7a5cff", "#ff4fd8"],
      c = null,
      x = !1,
      T = 0,
      v = !1,
      y = 1,
      k = 1;
    function g(p, w, M, f) {
      let d = Math.min(n / 34, t / 22),
        h = n / 2,
        C = t * 0.86,
        S = (F, A, D, j) => p.rect(h + F * d, C - (A + j) * d, D * d, j * d);
      if (
        (p.beginPath(),
        S(-15.3, 0, 30.6, 1.3),
        S(-15, 1.3, 8.2, 11.2),
        S(6.8, 1.3, 8.2, 11.2),
        S(-6.8, 1.3, 13.6, 9.5),
        S(-7.3, 10.8, 14.6, 1.75),
        p.moveTo(h - 7.3 * d, C - 12.55 * d),
        p.lineTo(h, C - 15.05 * d),
        p.lineTo(h + 7.3 * d, C - 12.55 * d),
        p.closePath(),
        !f)
      ) {
        ((p.fillStyle = w), p.fill(), p.beginPath());
        for (let F = 0; F < 6; F++) {
          let A = -5.8 + F * 2.32;
          S(A - 0.5, 1.3, 1, 9.5);
        }
        ([-13, -9.3, 9.3, 13].forEach((F) => {
          (S(F - 0.95, 2.3, 1.9, 3.8), S(F - 0.85, 7.6, 1.7, 2.6));
        }),
          S(-1.3, 1.3, 2.6, 5.4),
          (p.strokeStyle = M),
          (p.lineWidth = 1.2),
          p.stroke());
      }
    }
    return {
      resize(p, w) {
        ((n = p), (t = w));
        let M = Math.min(devicePixelRatio || 1, 2);
        ((r.width = o.width = p * M),
          (r.height = o.height = w * M),
          e.setTransform(M, 0, 0, M, 0, 0),
          a.setTransform(M, 0, 0, M, 0, 0));
      },
      pointer(p, w, M) {
        if (M === "leave") {
          ((c = null), (x = !1));
          return;
        }
        ((c = [p, w]), M === "down" && (x = !0), M === "up" && (x = !1));
      },
      burstAtScreen() {},
      setPalette(p, w, M) {
        l = [p, w, M];
      },
      setReduced(p) {
        v = p;
      },
      setIntensity(p) {
        y = p;
      },
      setSpeed(p) {
        k = p;
      },
      reset() {
        a.clearRect(0, 0, n, t);
      },
      render(p) {
        if (
          ((T += p * k * (v ? 0.3 : 1)),
          (a.globalCompositeOperation = "destination-out"),
          (a.fillStyle = `rgba(0,0,0,${Math.min(1, p * 0.7)})`),
          a.fillRect(0, 0, n, t),
          (a.globalCompositeOperation = "lighter"),
          c && x)
        ) {
          let M = Math.min(n, t) * 0.09,
            f = a.createRadialGradient(c[0], c[1], 0, c[0], c[1], M);
          (f.addColorStop(0, l[Math.floor(T * 0.5) % 3] + "30"),
            f.addColorStop(1, "#0000"),
            (a.fillStyle = f),
            a.fillRect(c[0] - M, c[1] - M, M * 2, M * 2));
        }
        if (
          ((e.globalCompositeOperation = "source-over"),
          (e.fillStyle = "#020306"),
          e.fillRect(0, 0, n, t),
          g(e, "#15171d", "#262a33"),
          e.save(),
          g(e, 0, 0, !0),
          e.clip(),
          (e.globalAlpha = Math.min(1, y)),
          (e.globalCompositeOperation = "lighter"),
          e.drawImage(o, 0, 0, n, t),
          c)
        ) {
          let M = Math.min(n, t) * 0.22,
            f = e.createRadialGradient(c[0], c[1], 0, c[0], c[1], M);
          (f.addColorStop(0, l[1] + "55"),
            f.addColorStop(0.5, l[0] + "22"),
            f.addColorStop(1, "#0000"),
            (e.fillStyle = f),
            e.fillRect(c[0] - M, c[1] - M, M * 2, M * 2));
        }
        let w = e.createLinearGradient(0, 0, n, 0);
        (w.addColorStop(0, l[0] + "0c"),
          w.addColorStop(0.5, l[1] + "08"),
          w.addColorStop(1, l[2] + "0c"),
          (e.fillStyle = w),
          e.fillRect(0, 0, n, t),
          e.restore());
      },
    };
  }
  var kt = [
      window.MTC_THREE_URL,
      "https://cdn.jsdelivr.net/npm/three@0.186.1/+esm",
      "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js",
    ].filter(Boolean),
    Re = [
      {
        id: "bloom",
        name: "Bloom",
        desc: "Oversized flowers unfurl across the facade while vines climb the columns.",
      },
      {
        id: "fracture",
        name: "Fracture",
        desc: "The building splinters into shards, then pieces itself back together.",
      },
      {
        id: "fluid",
        name: "Fluid",
        desc: "Liquid light pours down the columns and runs along the cornices.",
      },
      {
        id: "pulse",
        name: "Pulse",
        desc: "Waves ripple through the architecture and the columns become level meters.",
      },
      {
        id: "cosmos",
        name: "Cosmos",
        desc: "Nebulae, stars and a drifting galaxy. The windows open onto deep space.",
      },
      {
        id: "blueprint",
        name: "Blueprint",
        desc: "A drafting pen traces every edge of the structure, line by line.",
      },
    ],
    Be = [
      { id: "aurora", name: "Aurora", c: ["#00ffc8", "#6d5cff", "#ff4fd8"] },
      { id: "ember", name: "Ember", c: ["#ff4d1a", "#ffb000", "#ff2e63"] },
      { id: "lagoon", name: "Lagoon", c: ["#0091ff", "#00f0a8", "#d9fff6"] },
      { id: "prism", name: "Prism", c: ["#ff2f7d", "#22e6ff", "#ffe14a"] },
      { id: "moon", name: "Moonlight", c: ["#b8c4ff", "#5d6cff", "#ffffff"] },
    ],
    Et = `
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;600;800;900&family=Instrument+Serif:ital@0;1&display=swap');
:host{display:block;--bg:#050608;--ink:#eef0f4;--mute:#9aa0ad;--line:rgba(255,255,255,.1);--acc:#ff4fd8;
  background:var(--bg);color:var(--ink);font:300 16px/1.6 'Lexend',system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
*{box-sizing:border-box;min-width:0}
button,input,label{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}

.intro{padding:112px max(5vw,20px) 30px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:24px 56px;align-items:end;max-width:1440px;margin:0 auto}
.eyebrow{font:600 12px/1 'Lexend',sans-serif;letter-spacing:.22em;color:var(--mute);margin:0 0 14px}
h1{font:900 clamp(64px,11vw,168px)/.82 'Lexend',sans-serif;letter-spacing:-.06em;margin:0;
  background:linear-gradient(100deg,#fff 30%,var(--acc) 65%,#fff 95%);-webkit-background-clip:text;background-clip:text;color:transparent}
.tag{font:italic 400 clamp(26px,2.6vw,38px)/1.1 'Instrument Serif',Georgia,serif;margin:0 0 10px}
.lede{color:var(--mute);margin:0;max-width:34em}

.install{position:relative;background:#000}
.stage{position:relative;height:clamp(460px,78vh,920px);overflow:hidden;touch-action:none;outline:none}
.stage canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:crosshair}
.loading{position:absolute;inset:0;display:grid;place-items:center;color:var(--mute);font-size:14px;letter-spacing:.06em;transition:opacity .6s}
.loading.done{opacity:0;pointer-events:none}
.hint{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);margin:0;padding:10px 18px;border-radius:999px;
  background:rgba(8,9,12,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px var(--line);
  font-size:14px;white-space:nowrap;transition:opacity .8s,transform .8s;pointer-events:none}
.hint.gone{opacity:0;transform:translate(-50%,8px)}
.status{position:absolute;top:18px;right:18px;max-width:min(360px,80%);margin:0;padding:10px 14px;border-radius:12px;background:rgba(8,9,12,.7);
  box-shadow:inset 0 0 0 1px var(--line);font-size:13px;line-height:1.4;opacity:0;transform:translateY(-6px);transition:.4s;pointer-events:none}
.status.on{opacity:1;transform:none}
.readout{position:absolute;left:18px;top:18px;margin:0;font:400 12px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;color:#bfe6ff;opacity:0;transition:.3s;pointer-events:none}
.readout.on{opacity:.85}
.cam{position:absolute;left:18px;bottom:18px;width:168px;border-radius:12px;overflow:hidden;background:#000;box-shadow:0 0 0 1px var(--line);display:none}
.cam.on{display:block}
.cam canvas{display:block;width:100%;height:auto}
.cam p{margin:0;padding:6px 10px;font-size:12px;color:var(--mute)}
.fbnote{position:absolute;left:50%;top:18px;transform:translateX(-50%);margin:0;font-size:13px;color:var(--mute);display:none;text-align:center;width:90%}
.fbnote.on{display:block}

.panel{border-top:1px solid var(--line);background:#07080b;padding:14px max(3vw,14px) 16px;display:grid;gap:12px;transition:opacity .4s}
.modes{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -4px;padding:2px 4px}
.modes::-webkit-scrollbar{display:none}
.mode{flex:none;min-height:44px;padding:0 18px;border-radius:999px;border:0;background:transparent;box-shadow:inset 0 0 0 1px var(--line);
  font:600 13px/1 'Lexend',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);transition:.25s}
.mode:hover{color:var(--ink)}
.mode[aria-checked=true]{background:var(--ink);color:#050608;box-shadow:none}
.desc{margin:0;color:var(--mute);font-size:14px;min-height:1.6em}
.row{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center}
.grp{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.lbl{font-size:12px;color:var(--mute);letter-spacing:.04em;margin-right:2px}
.sw{width:44px;height:30px;border-radius:999px;border:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);overflow:hidden;box-shadow:inset 0 0 0 1px var(--line)}
.sw span{display:block}
.sw[aria-pressed=true]{box-shadow:0 0 0 2px #050608,0 0 0 4px var(--ink)}
.chip{min-height:36px;padding:0 14px;border-radius:999px;border:0;background:rgba(255,255,255,.06);font-size:13px;display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.chip:hover{background:rgba(255,255,255,.12)}
.chip[aria-pressed=true]{background:var(--acc);color:#050608;font-weight:600}
.chip.static{background:transparent;box-shadow:inset 0 0 0 1px var(--line);cursor:default}
.dot{width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.8}
.custom{display:none;gap:6px}
.custom.on{display:flex}
.custom input{width:36px;height:30px;padding:0;border:0;border-radius:8px;background:none}
.rng{display:flex;align-items:center;gap:10px}
.rng input{width:120px;accent-color:var(--acc)}
.rng output{font-size:12px;color:var(--mute);width:3.2em}
.file{position:relative;overflow:hidden}
.file input{position:absolute;inset:0;opacity:0;cursor:pointer}
.more{display:none}
.adjust{display:none}

.install.fs{position:fixed;inset:0;z-index:2147483000}
.install:fullscreen .stage,.install.fs .stage{height:100%}
.install:fullscreen,.install.fs{height:100%}
.install:fullscreen .panel,.install.fs .panel{position:absolute;left:0;right:0;bottom:0;background:rgba(5,6,8,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.install:fullscreen .panel.idle,.install.fs .panel.idle{opacity:0;pointer-events:none}
.install:fullscreen .hint,.install.fs .hint{bottom:auto;top:24px}

.notes{max-width:1240px;margin:0 auto;padding:80px max(5vw,20px) 96px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px}
.notes h2{font:800 20px/1.2 'Lexend',sans-serif;letter-spacing:-.01em;margin:0 0 10px}
.notes p{margin:0;color:var(--mute);font-size:15.5px}
.tech{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:8px 0 0}
.tech li{padding:8px 14px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);font-size:13px;color:var(--ink)}

@media (max-width:900px){
  .intro{grid-template-columns:1fr;padding-top:96px;gap:14px}
  .notes{grid-template-columns:1fr;gap:28px;padding-top:56px}
}
@media (max-width:640px){
  .stage{height:min(66vh,118vw);min-height:380px}
  .hint{font-size:12.5px;bottom:16px;white-space:normal;text-align:center;width:max-content;max-width:88%}
  .adjust{display:inline-flex}
  .more{display:none;gap:14px}
  .more.open{display:grid;flex-basis:100%;order:2}
  .full{display:none}
  .rng input{width:100%}
  .rng{display:grid;grid-template-columns:auto 1fr auto}
  .cam{width:120px}
}
@media (min-width:641px){ .more{display:contents} }
@media (prefers-reduced-motion:reduce){ .hint,.status,.loading,.mode{transition:none} }
`,
    Rt = `
<header class="intro">
  <div>
    <p class="eyebrow">CREATIVE CODING / 001</p>
    <h1>FRACTURE</h1>
  </div>
  <div>
    <p class="tag">Architecture becomes a canvas.</p>
    <p class="lede">An interactive exploration of light, motion, architecture and generative art.</p>
  </div>
</header>
<div class="install">
  <div class="stage" tabindex="0" role="application" aria-roledescription="interactive projection mapping installation"
       aria-label="FRACTURE installation. Move, click or touch to light the building. Keys 1 to 6 change the projection, arrow keys move the light, Enter makes a burst, R resets.">
    <canvas class="gl" aria-hidden="true"></canvas>
    <div class="loading">Warming up the projector</div>
    <p class="hint">Move, click or touch to bring the architecture to life.</p>
    <p class="status" role="status" aria-live="polite"></p>
    <p class="readout" aria-hidden="true"></p>
    <p class="fbnote">Showing a simplified version, because this browser can't run the full WebGL installation.</p>
    <div class="cam"><canvas width="320" height="240"></canvas><p>Point to steer. Pinch to paint.</p></div>
  </div>
  <div class="panel">
    <div class="modes" role="radiogroup" aria-label="Projection style">
      ${Re.map((r, e) => `<button class="mode" role="radio" data-mode="${r.id}" aria-checked="${e === 0}" tabindex="${e === 0 ? 0 : -1}">${r.name}</button>`).join("")}
    </div>
    <p class="desc" aria-live="polite">${Re[0].desc}</p>
    <div class="row">
      <div class="more">
        <div class="grp" role="group" aria-label="Colour palette">
          <span class="lbl">Palette</span>
          ${Be.map((r, e) => `<button class="sw" data-pal="${r.id}" aria-pressed="${e === 0}" aria-label="${r.name}" title="${r.name}">${r.c.map((o) => `<span style="background:${o}"></span>`).join("")}</button>`).join("")}
          <button class="chip" data-pal="custom" aria-pressed="false">Custom</button>
          <span class="custom">
            <input type="color" aria-label="Custom colour 1" value="#00ffc8">
            <input type="color" aria-label="Custom colour 2" value="#6d5cff">
            <input type="color" aria-label="Custom colour 3" value="#ff4fd8">
          </span>
        </div>
        <div class="grp">
          <label class="rng"><span class="lbl">Speed</span><input type="range" class="speed" min="0.1" max="2" step="0.05" value="1"><output>1.0x</output></label>
          <label class="rng"><span class="lbl">Intensity</span><input type="range" class="intensity" min="0.2" max="1.6" step="0.05" value="1"><output>100%</output></label>
        </div>
        <div class="grp" role="group" aria-label="Ways to control the installation">
          <span class="lbl">Control</span>
          <span class="chip static"><span class="dot"></span>Mouse / touch</span>
          <button class="chip gesture" aria-pressed="false">Gesture</button>
          <button class="chip mic" aria-pressed="false">Sound</button>
          <label class="chip file">Play a track<input type="file" accept="audio/*" aria-label="Choose an audio file to drive the projection"></label>
        </div>
        <div class="grp">
          <button class="chip motion" aria-pressed="false">Reduce motion</button>
        </div>
      </div>
      <div class="grp">
        <button class="chip adjust" aria-expanded="false">Adjust</button>
        <button class="chip reset">Reset</button>
        <button class="chip full">Fullscreen</button>
      </div>
    </div>
  </div>
</div>
<section class="notes" aria-label="About the experiment">
  <div>
    <h2>The experiment</h2>
    <p>FRACTURE asks what happens when a building becomes a screen that listens. A virtual projector throws generative light onto a 3D facade in real time, so every column, arch and window can be addressed on its own. Your cursor, a pinch of your fingers or the beat of a song decides what the building becomes.</p>
  </div>
  <div>
    <h2>Under the hood</h2>
    <p>The facade is a procedural Three.js model with every surface tagged by type. Rendered from the projector's point of view, it becomes a structure map that six GLSL shaders draw into. The result is projected back onto the geometry with projective texturing, projector shadows and bloom. MediaPipe tracks your hand and the Web Audio API turns sound into light.</p>
  </div>
  <div>
    <h2>Beyond the screen</h2>
    <p>The same pipeline drives real projection mapping. Swap the virtual projector for a calibrated one and the model for a survey of a real building, and the browser prototype becomes a festival piece: the cursor becomes a crowd seen by depth cameras, the microphone a live band.</p>
  </div>
  <ul class="tech" aria-label="Technology">
    <li>Three.js</li><li>WebGL2</li><li>GLSL shaders</li><li>Projective texture mapping</li><li>MediaPipe Hands</li><li>Web Audio API</li><li>JavaScript</li>
  </ul>
</section>`,
    De = null;
  function Lt() {
    return (
      De ||
        (De = (async () => {
          let r,
            e = (a) => new Function("u", "return import(u)")(a),
            o = (a) =>
              new Promise((n, t) => {
                let l = "__mtcThree" + Math.random().toString(36).slice(2),
                  c = document.createElement("script");
                ((c.type = "module"),
                  (c.textContent = `import * as T from ${JSON.stringify(a)}; window[${JSON.stringify(l)}] = T; window.dispatchEvent(new Event(${JSON.stringify(l)}));`));
                let x = () => {
                  let T = window[l];
                  (delete window[l],
                    c.remove(),
                    T ? n(T) : t(new Error("module")));
                };
                (window.addEventListener(l, x, { once: !0 }),
                  (c.onerror = () => t(new Error("script"))),
                  setTimeout(() => t(new Error("timeout")), 15e3),
                  document.head.appendChild(c));
              });
          for (let a of kt)
            for (let n of [e, o])
              try {
                let t = await n(a);
                if (t && t.WebGLRenderer) return (je(t), t);
              } catch (t) {
                r = t;
              }
          throw r || new Error("three");
        })()),
      De
    );
  }
  function ct() {
    try {
      let e = new URLSearchParams(location.search).get("motion");
      if (e === "reduce") return !0;
      if (e === "full") return !1;
    } catch {}
    try {
      let e = localStorage.getItem("mtc-motion");
      if (e === "reduce") return !0;
      if (e === "full") return !1;
    } catch {}
    let r =
      (window.matchMedia && window.matchMedia.__orig) || window.matchMedia;
    try {
      return r.call(window, "(prefers-reduced-motion: reduce)").matches;
    } catch {
      return !1;
    }
  }
  var Fe = class extends HTMLElement {
    connectedCallback() {
      if (this._root) return;
      let e = (this._root = this.attachShadow({ mode: "open" }));
      ((e.innerHTML = `<style>${Et}</style>${Rt}`), this.boot());
    }
    disconnectedCallback() {
      (cancelAnimationFrame(this._raf), (this._alive = !1));
    }
    async boot() {
      let e = (i) => this._root.querySelector(i),
        o = (i) => [...this._root.querySelectorAll(i)],
        a = e(".stage"),
        n = e("canvas.gl"),
        t = e(".install"),
        l = e(".panel"),
        c = e(".hint"),
        x = e(".status"),
        T = e(".readout");
      this._alive = !0;
      let v = null,
        y = !1,
        k = it(),
        g = null,
        p = ct(),
        w = Be[0].c.slice(),
        M = 1,
        f = 1,
        d = 0,
        h = (i, m = 4200) => {
          ((x.textContent = i),
            x.classList.add("on"),
            clearTimeout(d),
            (d = setTimeout(() => x.classList.remove("on"), m)));
        },
        C = () => c.classList.add("gone"),
        S = () => this.style.setProperty("--acc", w[2]),
        F = (() => {
          let i =
            Math.min(screen.width, screen.height) < 760 ||
            matchMedia("(pointer:coarse)").matches;
          return window.MTC_FIXED_QUALITY
            ? window.MTC_FIXED_QUALITY
            : i
              ? navigator.deviceMemory && navigator.deviceMemory <= 4
                ? "low"
                : "medium"
              : "high";
        })();
      try {
        (await Lt(),
          (v = nt(n, { quality: F, preserve: !!window.MTC_PRESERVE })),
          n.addEventListener("webglcontextlost", (i) => {
            (i.preventDefault(), A());
          }));
      } catch (i) {
        (console.warn("[FRACTURE] using 2D fallback:", i),
          (this.dataset.fallbackReason = String((i && i.message) || i).slice(
            0,
            120,
          )),
          A());
      }
      function A() {
        y = !0;
        let i = document.createElement("canvas");
        ((i.className = "gl"),
          i.setAttribute("aria-hidden", "true"),
          n.replaceWith(i),
          (v = lt(i)),
          e(".fbnote").classList.add("on"),
          v.resize(a.clientWidth, a.clientHeight),
          v.setPalette(...w),
          v.setReduced(p),
          v.setIntensity(f),
          v.setSpeed(M));
      }
      if (!this._alive) return;
      (e(".loading").classList.add("done"), (this._engine = v));
      let D = () => {
        (v.setPalette(w[0], w[1], w[2]), S());
      };
      (D(),
        v.setReduced(p),
        v.setSpeed(M),
        v.setIntensity(f),
        new ResizeObserver(() =>
          v.resize(a.clientWidth, a.clientHeight),
        ).observe(a));
      let ee = (i) => {
          let m = a.getBoundingClientRect();
          return [
            ((i.clientX - m.left) / m.width) * 2 - 1,
            -(((i.clientY - m.top) / m.height) * 2 - 1),
            i.clientX - m.left,
            i.clientY - m.top,
          ];
        },
        X = (i, m) => {
          let [L, _, s, J] = ee(i);
          y ? v.pointer(s, J, m) : v.pointer(L, _, m);
        };
      (a.addEventListener("pointerdown", (i) => {
        if (i.button === 0) {
          try {
            a.setPointerCapture(i.pointerId);
          } catch {}
          (C(), X(i, "down"));
        }
      }),
        a.addEventListener("pointermove", (i) => {
          (g && g.running) ||
            ((i.pointerType !== "touch" || i.buttons) && X(i, "move"));
        }),
        a.addEventListener("pointerup", (i) => {
          (X(i, "up"), i.pointerType === "touch" && v.pointer(0, 0, "leave"));
        }),
        a.addEventListener("pointercancel", () => v.pointer(0, 0, "leave")),
        a.addEventListener("pointerleave", (i) => {
          a.hasPointerCapture(i.pointerId) || v.pointer(0, 0, "leave");
        }),
        a.addEventListener("pointerenter", C));
      let V = 0,
        N = 0.1;
      a.addEventListener("keydown", (i) => {
        let m = i.key;
        if (/^[1-6]$/.test(m)) {
          (te(Re[+m - 1].id), i.preventDefault());
          return;
        }
        if (m === "r" || m === "R") {
          I();
          return;
        }
        if (m === "f" || m === "F") {
          le();
          return;
        }
        let L = 0.06;
        if (m === "ArrowLeft") V -= L;
        else if (m === "ArrowRight") V += L;
        else if (m === "ArrowUp") N += L;
        else if (m === "ArrowDown") N -= L;
        else if (m === "Enter" || m === " ") {
          (C(), y || v.burstAtScreen(V, N, 1), i.preventDefault());
          return;
        } else return;
        (i.preventDefault(),
          C(),
          (V = Math.max(-0.95, Math.min(0.95, V))),
          (N = Math.max(-0.9, Math.min(0.9, N))),
          y || v.pointer(V, N, "move"));
      });
      let Y = o(".mode"),
        te = (i) => {
          (y || v.setMode(i),
            Y.forEach((m) => {
              let L = m.dataset.mode === i;
              if (
                (m.setAttribute("aria-checked", L),
                (m.tabIndex = L ? 0 : -1),
                L)
              ) {
                let _ = m.parentElement,
                  s = m.offsetLeft - _.offsetLeft,
                  J = s + m.offsetWidth;
                (s < _.scrollLeft || J > _.scrollLeft + _.clientWidth) &&
                  _.scrollTo({ left: s - 12, behavior: p ? "auto" : "smooth" });
              }
            }),
            (e(".desc").textContent = Re.find((m) => m.id === i).desc),
            (this.dataset.mode = i));
        };
      Y.forEach((i, m) => {
        (i.addEventListener("click", () => te(i.dataset.mode)),
          i.addEventListener("keydown", (L) => {
            let _ = L.key === "ArrowRight" ? 1 : L.key === "ArrowLeft" ? -1 : 0;
            if (!_) return;
            L.preventDefault();
            let s = Y[(m + _ + Y.length) % Y.length];
            (s.focus(), te(s.dataset.mode));
          }));
      });
      let Le = e(".custom"),
        Q = o(".custom input");
      (o("[data-pal]").forEach((i) =>
        i.addEventListener("click", () => {
          o("[data-pal]").forEach((L) =>
            L.setAttribute("aria-pressed", L === i),
          );
          let m = i.dataset.pal;
          (Le.classList.toggle("on", m === "custom"),
            (w =
              m === "custom"
                ? Q.map((L) => L.value)
                : Be.find((L) => L.id === m).c.slice()),
            m !== "custom" && w.forEach((L, _) => (Q[_].value = L)),
            D());
        }),
      ),
        Q.forEach((i, m) =>
          i.addEventListener("input", () => {
            ((w[m] = i.value), D());
          }),
        ));
      let ve = e(".speed"),
        he = e(".intensity");
      (ve.addEventListener("input", () => {
        ((M = +ve.value),
          (ve.nextElementSibling.value = M.toFixed(1) + "x"),
          v.setSpeed(M));
      }),
        he.addEventListener("input", () => {
          ((f = +he.value),
            (he.nextElementSibling.value = Math.round(f * 100) + "%"),
            v.setIntensity(f));
        }));
      let I = () => {
        (v.reset(),
          c.classList.remove("gone"),
          h("The building is dark again.", 2200));
      };
      e(".reset").addEventListener("click", I);
      let ge = 0,
        we = e(".full"),
        B = () =>
          document.fullscreenElement === t ||
          this._root.fullscreenElement === t ||
          t.classList.contains("fs"),
        se = () => {
          ((we.textContent = B() ? "Exit fullscreen" : "Fullscreen"),
            l.classList.remove("idle"),
            clearTimeout(ge),
            B() && (ge = setTimeout(() => l.classList.add("idle"), 3200)));
        },
        le = async () => {
          if (B())
            t.classList.contains("fs")
              ? t.classList.remove("fs")
              : document.exitFullscreen &&
                (await document.exitFullscreen().catch(() => {}));
          else {
            let i = !1;
            if (t.requestFullscreen)
              try {
                (await t.requestFullscreen(), (i = !0));
              } catch {}
            i || t.classList.add("fs");
          }
          (se(), a.focus());
        };
      (we.addEventListener("click", le),
        document.addEventListener("fullscreenchange", se),
        document.addEventListener("keydown", (i) => {
          i.key === "Escape" &&
            t.classList.contains("fs") &&
            (t.classList.remove("fs"), se());
        }),
        t.addEventListener("pointermove", () => {
          (l.classList.remove("idle"),
            clearTimeout(ge),
            B() && (ge = setTimeout(() => l.classList.add("idle"), 2600)));
        }));
      let Z = e(".motion"),
        oe = (i) => {
          ((p = i), v.setReduced(i), Z.setAttribute("aria-pressed", i));
        };
      (oe(p),
        Z.addEventListener("click", () => {
          (oe(!p),
            h(
              p
                ? "Motion reduced. Animation is slower and calmer."
                : "Full motion on.",
              2400,
            ));
        }),
        window.addEventListener("mtc:motion", () => oe(ct())),
        window.addEventListener("message", (i) => {
          let m = i.data;
          m && m.type === "mtc-motion" && oe(m.value === "reduce");
        }));
      let ye = e(".adjust"),
        ce = e(".more");
      ye.addEventListener("click", () => {
        let i = !ce.classList.contains("open");
        (ce.classList.toggle("open", i), ye.setAttribute("aria-expanded", i));
      });
      let ae = e(".mic"),
        $ = e(".file input"),
        xe = (i) => {
          let m = i && i.name;
          return m === "NotAllowedError" || m === "SecurityError"
            ? "Microphone access is off here, so sound mode can\u2019t listen. Try \u201CPlay a track\u201D instead."
            : m === "NotFoundError"
              ? "No microphone was found. Try \u201CPlay a track\u201D instead."
              : "The microphone isn\u2019t available in this browser. Try \u201CPlay a track\u201D instead.";
        };
      (ae.addEventListener("click", async () => {
        if (k.mode === "mic") {
          (k.stop(),
            ae.setAttribute("aria-pressed", !1),
            h("Sound off.", 1800));
          return;
        }
        try {
          (h("Asking for microphone permission\u2026", 8e3),
            await k.startMic(),
            ae.setAttribute("aria-pressed", !0),
            e(".file").removeAttribute("aria-pressed"),
            h("Listening. Clap, talk or play music near your device."),
            !y &&
              this.dataset.mode !== "pulse" &&
              h("Listening. Tip: Pulse mode reacts most to sound."));
        } catch (i) {
          (ae.setAttribute("aria-pressed", !1), h(xe(i), 6e3));
        }
      }),
        $.addEventListener("change", async () => {
          let i = $.files && $.files[0];
          if (i) {
            try {
              (await k.startFile(i),
                ae.setAttribute("aria-pressed", !1),
                h(
                  "Playing \u201C" +
                    i.name.replace(/\.[^.]+$/, "") +
                    "\u201D. The building is listening.",
                ));
            } catch {
              h("That file couldn\u2019t be played. Try an MP3 or WAV.", 5e3);
            }
            $.value = "";
          }
        }));
      let ue = e(".gesture"),
        re = e(".cam"),
        ne = !1,
        O = [0, 0],
        Ce = 0;
      ue.addEventListener("click", async () => {
        if (y) {
          h("Gesture control needs the full WebGL version.");
          return;
        }
        if (g && g.running) {
          (g.stop(),
            re.classList.remove("on"),
            ue.setAttribute("aria-pressed", !1),
            v.pointer(0, 0, "leave"),
            h("Gesture control off.", 1800));
          return;
        }
        g =
          g ||
          st({
            preview: re.querySelector("canvas"),
            onMove: (i, m) => {
              ((O = [i, m]), C(), v.pointer(i, m, "move"));
            },
            onPinch: (i) => {
              i
                ? ((ne = !0),
                  (Ce = performance.now()),
                  v.pointer(O[0], O[1], "down"))
                : ne && ((ne = !1), v.pointer(O[0], O[1], "up"));
            },
            onLost: () => v.pointer(0, 0, "leave"),
          });
        try {
          (h("Asking for camera permission\u2026", 12e3),
            await g.start(),
            re.classList.add("on"),
            ue.setAttribute("aria-pressed", !0),
            h(
              "Hand tracking on. Point to steer the light, pinch to paint, quick pinch for a burst.",
              6e3,
            ));
        } catch (i) {
          ue.setAttribute("aria-pressed", !1);
          let m = i && i.name;
          h(
            i && i.message === "model"
              ? "Hand tracking couldn\u2019t load. Check your connection and try again."
              : m === "NotAllowedError" || m === "SecurityError"
                ? "Camera access is off here, so gesture mode can\u2019t start. Mouse and touch still work."
                : m === "NotFoundError"
                  ? "No camera was found. Mouse and touch still work."
                  : "The camera isn\u2019t available in this browser. Mouse and touch still work.",
            6500,
          );
        }
      });
      let Se = !0;
      new IntersectionObserver(
        (i) => {
          Se = i[0].isIntersecting;
        },
        { threshold: 0.01 },
      ).observe(a);
      let ie = performance.now(),
        be = 0,
        H = 0,
        Te = 0,
        de = (i) => {
          if (!this._alive) return;
          this._raf = requestAnimationFrame(de);
          let m = Math.min(0.1, (i - ie) / 1e3);
          if (((ie = i), !Se || document.hidden)) return;
          let L = k.update(m);
          if (
            (y ||
              (v.setAudio(L.lv, L.beatAge, L.beatAmp, k.active),
              L.beat &&
                k.active &&
                !p &&
                Math.random() < 0.5 &&
                v.burst(
                  0.15 + Math.random() * 0.7,
                  0.25 + Math.random() * 0.5,
                  0.6 * L.beatAmp,
                )),
            v.render(m),
            !y)
          ) {
            let _ = v.cursorUV,
              s = this.dataset.mode === "blueprint" && _;
            if (
              (T.classList.toggle("on", !!s),
              s &&
                (T.textContent = `X ${((_.x - 0.5) * 39.4).toFixed(2)} m   Y ${(7.4 + (_.y - 0.5) * 24.65).toFixed(2)} m`),
              (Te += m),
              Te > 2 && (be++, (H += m), H > 3))
            ) {
              let J = be / H;
              ((be = 0),
                (H = 0),
                (this.dataset.fps = J.toFixed(0)),
                J < 40 &&
                  v.quality !== "low" &&
                  !window.MTC_FIXED_QUALITY &&
                  (v.setQuality(v.quality === "high" ? "medium" : "low"),
                  v.resize(a.clientWidth, a.clientHeight),
                  (Te = 0)));
            }
          }
        };
      ((this._raf = requestAnimationFrame(de)),
        (this.dataset.ready = y ? "fallback" : "webgl"),
        (this.dataset.mode = "bloom"),
        (this._api = {
          setMode: te,
          doReset: I,
          toggleFS: le,
          setReduced: oe,
          eng: () => v,
          audio: k,
          say: h,
        }));
    }
  };
  customElements.get("mtc-fracture") ||
    customElements.define("mtc-fracture", Fe);
})();
