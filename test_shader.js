const fs = require('fs');
const html = fs.readFileSync('src/data/retroscopic-oneiric-2.html', 'utf8');

// Extract shaders
const vsMatch = html.match(/const vsSrc = `([^`]+)`/);
const fsMatch = html.match(/const fsSrc = `([^`]+)`/);

if (!vsMatch || !fsMatch) {
  console.log("Could not find shaders");
  process.exit(1);
}

const gl = require('gl')(1, 1);
if (!gl) {
  console.log("headless-gl not available");
  process.exit(0); // non-fatal
}

function compile(type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error("SHADER ERROR:", gl.getShaderInfoLog(sh));
    return false;
  }
  return true;
}

console.log("Compiling VS...");
compile(gl.VERTEX_SHADER, vsMatch[1]);
console.log("Compiling FS...");
compile(gl.FRAGMENT_SHADER, fsMatch[1]);
console.log("Done");
