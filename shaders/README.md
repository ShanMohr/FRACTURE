# FRACTURE shaders

These are readable reference copies of every GLSL source in FRACTURE. At runtime the element compiles the copies embedded in [`../src/mtc-fracture.js`](../src/mtc-fracture.js). These files are here to make the pipeline easy to read and review.

## Frame pipeline

| # | Pass | Files | Output |
|:-:|---|---|---|
| 1 | **Structure** | `structure/structure.vert` · `structure/structure.frag` | Facade rendered from the projector camera: surface type, seed and local UV per pixel |
| 2 | **Edges** | `structure/edges.frag` → `structure/edge-blur.frag` (horizontal + vertical) | Depth- and id-aware outlines, softened into a glow falloff |
| 3 | **Paint** | `interaction/paint.frag` | Decaying feedback buffer of cursor strokes, hover glow and bursts |
| 4 | **Content** | `content/_header.glsl` + *one style* + `content/_footer.glsl` | The projected image, generated in projector space |
| 5 | **Projection** | `projection/facade.vert` · `projection/facade.frag` | Content projected onto the 3D facade with a shadow test, plus the mirrored ground reflection |
| 6 | **Dust** | `particles/dust.vert` · `particles/dust.frag` | Particles in the beam, coloured by the content |
| 7 | **Bloom** | `post/bright-pass.frag` → `post/gaussian-blur.frag` (up to 3 levels) | Glow |
| 8 | **Composite** | `post/composite.frag` | Bloom mix, ACES tone mapping and film grain |

All 2D passes share `passes/fullscreen.vert`. `common/noise.glsl` is included by the content and projection shaders. The marker `// ── includes common/noise.glsl ──` shows where it's inserted.

## How a projection style is assembled

```
content/_header.glsl   shared uniforms, noise, palette, surface helpers
+ content/<style>.glsl defines  vec3 art(vec2 p, vec2 q, vec4 s, vec4 e)
+ content/_footer.glsl reveal mask, style transition, temporal blend, main()
```

| Style | File |
|---|---|
| 1 · Bloom | `content/bloom.glsl` |
| 2 · Fracture | `content/fracture.glsl` |
| 3 · Fluid | `content/fluid.glsl` |
| 4 · Pulse | `content/pulse.glsl` |
| 5 · Cosmos | `content/cosmos.glsl` |
| 6 · Blueprint | `content/blueprint.glsl` |

Inside `art()`, `p` is the projector-space UV, `q` is the aspect-corrected position, `s` is the structure sample (type, seed, local UV) and `e` is the edge sample. Surface type ids: wall 1 · column 2 · glass 3 · frame 4 · trim 5 · pediment 6 · steps 7 · door 8 · pilaster 9 · ground 10.
