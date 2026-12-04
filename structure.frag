// FRACTURE · structure/structure.frag
// Writes surface type, seed and local UV into the structure map.
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

varying vec2 vId; varying vec2 vLocal;
void main(){ gl_FragColor = vec4(vId.x, vId.y, vLocal); }
