// FRACTURE · passes/fullscreen.vert
// Full-screen quad vertex shader shared by every 2D pass.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
