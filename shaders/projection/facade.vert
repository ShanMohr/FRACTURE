// FRACTURE · projection/facade.vert
// Facade vertex shader (also used, mirrored, for the wet-ground reflection).
// Reference copy extracted from src/mtc-fracture.js. The element compiles the copy embedded there.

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
}
