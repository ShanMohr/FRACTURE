<div align="center">

<img src="docs/media/hero.jpg" alt="FRACTURE: a neoclassical facade lit by generative projection-mapped flowers, under the large FRACTURE wordmark" width="100%">

# FRACTURE

### Architecture becomes a canvas.

An interactive projection-mapping installation that runs in the browser.<br>
A virtual projector throws generative light onto a 3D facade, and your cursor, your hand or a song decides what the building becomes.

[**▶ Live demo**](https://shanmohr.github.io/FRACTURE/) &nbsp;·&nbsp; [**Case study**](https://www.mohrthancreative.com/fracture) &nbsp;·&nbsp; [**Portfolio**](https://www.mohrthancreative.com)

![Three.js](https://img.shields.io/badge/Three.js-r186-000000?style=flat-square&logo=threedotjs&logoColor=white)
![WebGL2](https://img.shields.io/badge/WebGL2-GLSL-990000?style=flat-square&logo=webgl&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-Hands-0097A7?style=flat-square&logo=google&logoColor=white)
![Web Audio](https://img.shields.io/badge/Web%20Audio-API-ff4fd8?style=flat-square)
![Web Components](https://img.shields.io/badge/Web%20Component-Custom%20Element-29ABE2?style=flat-square&logo=webcomponentsdotorg&logoColor=white)
![No build step](https://img.shields.io/badge/build-none%20needed-00ffc8?style=flat-square)

</div>

<br>

<p align="center">
  <img src="docs/media/fracture-demo.gif" alt="Screen recording: the cursor sweeps across the facade while the projection switches between Bloom, Fracture, Cosmos, Blueprint and Pulse" width="100%">
</p>

---

## The experiment

> **What happens when a building becomes a screen that listens?**

Projection mapping turns real architecture into a display surface. Every column, arch and window becomes something you can light, animate and respond to on its own. FRACTURE brings that idea into a browser tab and makes it interactive.

- A **procedural 3D facade** is modelled in code, and every surface is tagged with what it is: wall, column, glass, frame, trim, pediment, steps, door, pilaster or ground.
- A **virtual projector** sees the building from a fixed throw position, just as a real one would on site.
- **Six generative GLSL styles** use those tags to decide what each part of the building does. Flowers grow on walls, vines climb columns, light pours down flutes and stars appear behind the glass.
- **People direct it** with a cursor or touch, a webcam hand gesture, a microphone or a music track.

It is designed as a working prototype of a real festival piece, not just a web effect (see [Beyond the screen](#beyond-the-screen)).

## Six projection styles

| | | |
|:-:|:-:|:-:|
| <img src="docs/media/mode-1-bloom.jpg" alt="Bloom style" width="100%"> | <img src="docs/media/mode-2-fracture.jpg" alt="Fracture style" width="100%"> | <img src="docs/media/mode-3-fluid.jpg" alt="Fluid style" width="100%"> |
| **1 · Bloom**<br><sub>Oversized flowers unfurl across the facade while vines climb the columns.</sub> | **2 · Fracture**<br><sub>The building splinters into shards, then pieces itself back together.</sub> | **3 · Fluid**<br><sub>Liquid light pours down the columns and runs along the cornices.</sub> |
| <img src="docs/media/mode-4-pulse.jpg" alt="Pulse style" width="100%"> | <img src="docs/media/mode-5-cosmos.jpg" alt="Cosmos style" width="100%"> | <img src="docs/media/mode-6-blueprint.jpg" alt="Blueprint style" width="100%"> |
| **4 · Pulse**<br><sub>Waves ripple through the architecture and the columns become level meters.</sub> | **5 · Cosmos**<br><sub>Nebulae, stars and a drifting galaxy. The windows open onto deep space.</sub> | **6 · Blueprint**<br><sub>A drafting pen traces every edge of the structure, with a live metric readout.</sub> |

Every style can be recoloured with five palettes (Aurora, Ember, Lagoon, Prism and Moonlight) or a custom three-colour palette, and tuned with **Speed** and **Intensity** sliders.

## Ways to play

| Input | What it does |
|---|---|
| 🖱️ **Mouse / touch** | Hover to reveal light around the cursor, drag to paint it onto the facade, click or tap for a burst. |
| ✋ **Gesture** | Webcam hand tracking with MediaPipe Hands. Point to steer the light, pinch to paint, quick-pinch for a burst. |
| 🎙️ **Sound** | Microphone input becomes light. Bass onsets fire bursts, and Pulse turns the columns into level meters. |
| 🎵 **Play a track** | Load any local audio file to drive the projection. |
| ⌨️ **Keyboard** | <kbd>1</kbd>–<kbd>6</kbd> switch styles · arrow keys steer · <kbd>Enter</kbd> / <kbd>Space</kbd> burst · <kbd>R</kbd> reset · <kbd>F</kbd> fullscreen · <kbd>Esc</kbd> exit |

<p align="center"><img src="docs/media/installation-ui.jpg" alt="The installation with its control panel: style switcher, palettes, speed and intensity sliders, and input options" width="100%"></p>

## Design approach

FRACTURE is a creative-coding piece, and it was approached with the same product-design thinking as my case studies.

- **The building is the interface.** There are no on-canvas buttons. The architecture responds to you, and the controls stay in a quiet panel below the stage. A single hint ("Move, click or touch to bring the architecture to life") fades once you start interacting.
- **Inputs build on each other.** Mouse and touch work immediately. Gesture and sound are opt-in, they explain what they need, and they fail gracefully with a plain-language status message if a camera or microphone isn't available.
- **Accessible by default.** The stage is a focusable `role="application"` with full keyboard control. The style switcher is an ARIA radio group with roving focus, style descriptions are announced through `aria-live`, and the primary controls use 44 px touch targets. **Reduce motion** follows `prefers-reduced-motion` and can be toggled in the piece itself.
- **It adapts to the device instead of failing.** Quality tiers are chosen from screen size, pointer type and device memory, and step down automatically if the frame rate drops below 40 fps. If a browser can't run WebGL2 with float render targets, a lightweight Canvas 2D version of the facade takes over.
- **Respectful of attention and battery.** Rendering pauses when the piece scrolls out of view or the tab is hidden.
- **Private by design.** Camera and microphone data are processed entirely in the browser. No video, audio or images are uploaded anywhere.

## How it works

FRACTURE simulates a physical projection-mapping rig: model the building, render what the projector sees, generate content in projector space, then throw that content back onto the geometry.

```mermaid
flowchart LR
    A["Procedural facade<br/><sub>Three.js geometry,<br/>every surface tagged by type</sub>"] --> B["Structure pass<br/><sub>render from the projector:<br/>type · seed · local UV</sub>"]
    B --> C["Edge detection + blur<br/><sub>depth- and id-aware outlines</sub>"]
    I["Input<br/><sub>pointer · MediaPipe Hands ·<br/>Web Audio bands + beats</sub>"] --> P["Paint buffer<br/><sub>feedback trails · bursts</sub>"]
    B --> S["Style shader ×6<br/><sub>generative GLSL<br/>in projector space</sub>"]
    C --> S
    P --> S
    S --> R["Projective texturing<br/><sub>content thrown onto 3D facade ·<br/>projector shadows · wet-ground reflection</sub>"]
    R --> D["Dust in the beam<br/><sub>particles lit by the content</sub>"]
    D --> F["Post<br/><sub>3-level bloom ·<br/>ACES tone map · grain</sub>"]
```

1. **Procedural architecture.** The neoclassical facade is generated with Three.js primitives and custom shapes: fluted columns, arched and square windows with mullions, a pediment, steps, pilasters and cornice trim. Each piece carries two extra vertex attributes. `aId` holds the surface type and a random seed, and `aLocal` holds a normalised local UV. All parts are merged into a single geometry.
2. **Structure map.** The facade is rendered from a dedicated *projector camera* into a half-float target. This gives every style shader a per-pixel answer to "what part of the building am I on, and where on it?" A second pass detects depth and id discontinuities to build an edge map, which is softened with a separable blur.
3. **Interaction as a texture.** Pointer strokes, hover glow and timed click or beat bursts are written into a decaying feedback buffer. Every style reads this, so each input method works in all six styles without extra code.
4. **Six content shaders.** Each style is a GLSL function sitting between a shared header (uniforms, noise, palette) and a shared footer (reveal mask, transitions, temporal blending). Switching styles dissolves from one to the next, surface by surface, using each piece's random seed.
5. **Projective texture mapping.** The finished content texture is projected back onto the 3D geometry from the projector's position, with a depth-based shadow test so recessed surfaces are occluded realistically. The facade is also drawn mirrored for a wet-ground reflection.
6. **Atmosphere and post.** Dust particles drift through the beam and pick up colour from the content. A threshold, up-to-three-level gaussian bloom chain, ACES filmic tone mapping and film grain finish the frame.
7. **Sound and gesture.** The Web Audio API's `AnalyserNode` splits sound into four bands (full, bass, mids, highs) with auto-gain, and flags a beat when bass rises above its running average. MediaPipe Hands (single hand, lite model) turns fingertip position and pinch distance into the same pointer and burst events the mouse uses.

All 22 GLSL sources are extracted into [`shaders/`](shaders/) so they're easy to read. See [`shaders/README.md`](shaders/README.md) for a map of the pipeline.

## Tech stack

| Layer | Technology |
|---|---|
| Rendering | [Three.js](https://threejs.org) r186 · WebGL2 · half-float render targets |
| Shading | Custom GLSL: structure, edge, feedback, six content styles, projection, particles, bloom and composite |
| Graphics technique | Projective texture mapping · projector shadow mapping · multi-pass post-processing |
| Computer vision | [MediaPipe Hands](https://developers.google.com/mediapipe) running in the browser |
| Audio | Web Audio API: `AnalyserNode` band analysis and onset detection |
| UI | Native Web Component (Custom Element + Shadow DOM), vanilla JavaScript, CSS |
| Fallback | Canvas 2D renderer for browsers without WebGL2 |
| Hosting | Wix Studio custom element on [mohrthancreative.com](https://www.mohrthancreative.com/fracture) · GitHub Pages demo |

## Repository structure

```
FRACTURE/
├── index.html               # Standalone demo page (served by GitHub Pages)
├── src/
│   └── mtc-fracture.js      # The <mtc-fracture> custom element: the complete installation
├── shaders/                 # Readable reference copies of every GLSL program
│   ├── common/              #   noise and hash helpers
│   ├── structure/           #   projector-view structure map and edge detection
│   ├── interaction/         #   paint / feedback buffer
│   ├── content/             #   the six projection styles + shared header and footer
│   ├── projection/          #   projective texturing onto the facade
│   ├── particles/           #   dust in the beam
│   ├── post/                #   bloom and final composite
│   └── README.md
├── docs/media/              # Screenshots and demo GIF
├── package.json             # Convenience scripts only (no dependencies)
└── LICENSE
```

## Getting started

FRACTURE has **no build step and no installed dependencies**. Three.js and MediaPipe load from the jsDelivr CDN at runtime.

```bash
git clone https://github.com/ShanMohr/FRACTURE.git
cd FRACTURE

# serve the folder with any static server, for example:
python3 -m http.server 8080
# or
npx serve .
```

Then open **http://localhost:8080**.

> [!NOTE]
> Serve the files over `http://localhost` or HTTPS rather than opening `index.html` directly. Browsers only allow camera and microphone access, which the Gesture and Sound modes use, in a secure context.

### Use it in your own page

```html
<mtc-fracture></mtc-fracture>
<script src="src/mtc-fracture.js" defer></script>
```

The element is self-contained. Its markup, styles and controls live in its Shadow DOM. Optional globals, set before the script loads, let you change the defaults:

| Global | Purpose |
|---|---|
| `window.MTC_THREE_URL` | Load Three.js from your own URL (ES module) instead of jsDelivr |
| `window.MTC_MP_BASE` | Base URL for the MediaPipe Hands files |
| `window.MTC_FIXED_QUALITY` | Lock the quality tier: `"high"`, `"medium"` or `"low"` (turns off auto-downgrade) |
| `window.MTC_PRESERVE` | Keep the drawing buffer, for example for canvas capture |

The element exposes its state as data attributes for styling or testing: `data-ready` (`webgl` or `fallback`), `data-mode` and `data-fps`.

### In Wix Studio (how the portfolio uses it)

On [mohrthancreative.com/fracture](https://www.mohrthancreative.com/fracture), the same file is added in the Wix Studio **Code** panel as `public/custom-elements/mtc-fracture.js` and placed on the page as a **Custom Element** with the tag name `mtc-fracture`.

## Browser support

| | |
|---|---|
| **Full installation** | Current Chrome, Edge, Firefox and Safari with WebGL2 and float render targets (`EXT_color_buffer_float` / `half_float`) |
| **Gesture** | Needs a webcam and a secure context. Runs best on Chromium-based browsers. |
| **Sound** | Needs microphone permission, or use **Play a track** with a local file |
| **Everything else** | Falls back to the Canvas 2D version automatically |

## Beyond the screen

The same pipeline drives real projection mapping. Swap the virtual projector for a calibrated one and the procedural model for a survey of a real building, and the browser prototype becomes a festival piece. The cursor becomes a crowd seen by depth cameras, and the microphone becomes a live band.

## About this source

`src/mtc-fracture.js` is the exact production code that runs on the live portfolio page. It was recovered from the deployed build and formatted with Prettier for readability; an esbuild minify of this file and of the deployed file produce identical output. The original project was bundled into this single file with esbuild for Wix Studio, which shortened local variable names. Everything else, including the logic, shaders, markup and styles, is unchanged.

## Author

**Shannon Mohr**, Product Designer & Creative Technologist

[Portfolio](https://www.mohrthancreative.com) · [FRACTURE case study](https://www.mohrthancreative.com/fracture) · [LinkedIn](https://www.linkedin.com/in/shannon-mohr/)

## License

Released under the [MIT License](LICENSE). Three.js (MIT) and MediaPipe (Apache 2.0) are loaded from their official packages at runtime and are not redistributed here.
