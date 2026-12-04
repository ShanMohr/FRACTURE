// FRACTURE · structure/structure.vert
// Structure pass: renders the facade from the projector, carrying each surface type id.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

attribute vec2 aId; attribute vec2 aLocal;
varying vec2 vId; varying vec2 vLocal;
void main(){ vId = aId; vLocal = aLocal; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }
