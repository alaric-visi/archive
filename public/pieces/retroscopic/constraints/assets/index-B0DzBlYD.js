(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var nt=`// Shared by every shader, after the constants from composition.ts.
// The block's layout must match writeFrameBlock() in renderer.ts.
layout(std140) uniform Frame {
  mat4 uViewProj;
  vec4 uEye;          // xyz, w = seconds
  vec4 uMotion;       // angles: orbit of the sites, spin of inward and outward vortices, breathing
  vec4 uScreen;       // x = pixels per unit, one unit from the eye
};
#define uTime uEye.w

const float GOLDEN_ANGLE = 2.39996323;

float hash11(float n){
  n = fract(n * 0.1031);
  n *= n + 33.33;
  return fract(2.0 * n * n);
}

vec2 direction(float angle){ return vec2(cos(angle), sin(angle)); }

// Moves a unit-ball vertex into place, facing \`normal\`, stretched along it by \`height\`.
vec3 orient(vec3 ball, vec3 normal, float height){
  vec3 side = normalize(cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  return side*ball.x + cross(normal, side)*ball.y + normal*ball.z*height;
}
`,t=(1+Math.sqrt(5))/2,n=Math.PI*2,r=8,i=5,a=12,o=2,s=5,c=13,l={PHI:t,TAU:n,SITES:6,ORBIT:2.25,VORTEX_RADIUS:.8,CORE_RADIUS:.5,RINGS:a,RING_RADIUS:1.5,RING_BREATH:.3,SPIRAL_RADIUS:3.15,SPIRAL_TURNS:3,FLORETS:1040,NEEDLES:9e3,SPARKS:5200,CORONA_HAIRS:420,RIBBON_ROWS:12,DIAL_STEPS:240},u=1.2,d=e=>Array.from({length:e},(e,t)=>t),f=e=>d(e).map(t=>t*n/e);function p(e){return d(l.SITES).flatMap(t=>[-1,1].flatMap(n=>{var r;return((r=e)===0?[[0,0]]:r===1?f(i).map(e=>[e,0]):f(i).flatMap(e=>f(i).map(t=>[e,t]))).map((r,i)=>[t,n,e,(t*7+n*3+i*5)%31,...r])}))}var m=[4,3],h=e=>p(e).flatMap(e=>f(r).map(t=>[...e,t])),g=[1],_=[2],v=Object.entries(l).map(([e,t])=>`const float ${e} = ${t.toFixed(8)};`).join(`
`);function y(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
${v}
${nt}
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`Shader compile failed: ${e.getShaderInfoLog(r)}`);return r}function b(e,t,n){let r=e.createProgram(),i=[y(e,e.VERTEX_SHADER,t),y(e,e.FRAGMENT_SHADER,n)];for(let t of i)e.attachShader(r,t);if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(r)}`);for(let t of i)e.deleteShader(t);let a=e.getUniformBlockIndex(r,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(r,a,0);let o={},s=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(r,t)?.name,i=n&&e.getUniformLocation(r,n);n&&i&&(o[n]=i)}return{handle:r,uniforms:o}}function x(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}function S(e,t,n,r){let i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,t.internal,n,r,0,e.RG,t.type,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let a=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),x(e),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),{fb:a,tex:i,w:n,h:r}}function ee(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}var te=4;function C(e,t,n,r,i){let a=e.createVertexArray();return e.bindVertexArray(a),T(e,n.vertices,n.layout,0,0),T(e,new Float32Array(r.flat()),i,n.layout.length,1),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n.indices,e.STATIC_DRAW),e.bindVertexArray(null),{program:t,vao:a,draw:()=>e.drawElementsInstanced(e.TRIANGLES,n.indices.length,e.UNSIGNED_SHORT,0,r.length)}}function w(e,t,n,r,i=1){return{program:t,vao:e.createVertexArray(),draw:()=>e.drawArraysInstanced(n,0,r,i)}}function T(e,t,n,r,i){e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);let a=n.reduce((e,t)=>e+t,0)*Float32Array.BYTES_PER_ELEMENT,o=0;n.forEach((t,n)=>{e.enableVertexAttribArray(r+n),e.vertexAttribPointer(r+n,t,e.FLOAT,!1,a,o),e.vertexAttribDivisor(r+n,i),o+=t*Float32Array.BYTES_PER_ELEMENT})}var E=2e6,D=[1,.85,.7,.55,.42],O=21,ne=60,re=8,ie=.92,ae=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(E/(e*t)))*D[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<ne))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=O?this.recover():(this.smoothWindows=0,this.step<D.length-1?this.step++:(t>this.fullDetailMs*ie&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<re||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},oe=`// One arm of one vortex: a curved blade with barbs, or a plain filament at the deepest level.
layout(location = 0) in vec3 aBlade;     // along, across, barb reach
layout(location = 1) in vec4 aVortex;    // site, sense, level, seed
layout(location = 2) in vec3 aAngles;    // two nesting angles, then this arm's own

vec3 armPoint(Vortex v, float along){
  float reach = along * (v.sense < 0.0 ? 1.0 - 0.3*along : 1.0);
  float angle = v.spin + aAngles.z + v.sense*along*PHI*3.0;
  return v.centre + vec3(v.radius*reach*direction(angle), funnelHeight(v, along));
}

void main(){
  Vortex v = findVortex(aVortex.x, aVortex.y, aVortex.z, aAngles.xy);
  float along = aBlade.x, across = aBlade.y;
  vec3 p = armPoint(v, along);
  vec3 forward = normalize(armPoint(v, along + 0.01) - p);
  vec3 outward = normalize(vec3(p.xy - v.centre.xy, 0.0) + vec3(1e-5));
  vec3 up = normalize(outward*2.0*FUNNEL*v.sense*(1.0 - along) + vec3(0.0, 0.0, 1.0));
  vec3 side = normalize(cross(up, forward));
  up = cross(forward, side);

  // Pitched like a turbine blade, so neighbours catch the light differently.
  float pitch = 0.45 * v.sense;
  vec3 flatSide = side*cos(pitch) + up*sin(pitch);
  vec3 flatUp = up*cos(pitch) - side*sin(pitch);

  float level = aVortex.z;
  bool filament = level > 1.5;
  float width = (filament ? 0.0038 : 0.027 * pow(PHI, -1.6*level))
              * smoothstep(-0.04, 0.42, along) * (1.0 - 0.75*along*along*along);
  float barb = (level < 0.5 ? 0.052 : 0.0) * aBlade.z * smoothstep(0.05, 0.4, along);
  p += flatSide*(across*width + barb) + flatUp*width*0.5*(1.0 - across*across);

  vPosition = p;
  vNormal = flatUp*cos(across) + flatSide*sin(across);
  vSurface = vec2(filament ? 0.0 : along*64.0, across);
  // The outermost arms carry the shape; each level inside is quieter.
  vLight = vec2(mix(2.0, 1.5, along) * pow(0.5, level) * (1.0 - 0.6*abs(aBlade.z)), 0.0);
  vPulse = filament ? 0.0 : along*1.3 - v.sense*uTime*0.45 + aVortex.w*0.37 + aAngles.z*0.31;
  gl_Position = uViewProj * vec4(p, 1.0);
}
`,se=`// Beads: riders that travel round the rings, and markers at each quarter turn of the spirals.
layout(location = 0) in vec3 aBall;
layout(location = 1) in vec2 aCable;     // which cable, and how far along it
void main(){
  float along = aCable.y;
  if (isRing(aCable.x)) along += uTime*0.006*(mod(aCable.x, 2.0)*2.0 - 1.0);
  float size = 3.6 * cableThickness(aCable.x, along);
  vPosition = cablePoint(aCable.x, along) + aBall*size;
  vNormal = aBall;
  vSurface = vec2(aBall.z*3.0, 0.0);
  vLight = vec2(1.0, 0.28);
  vPulse = 0.0;
  gl_Position = uViewProj * vec4(vPosition, 1.0);
}
`,ce=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
// added to the level above.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uExtract;   // 1 on the first step: keep only glow and hot highlights
uniform float uGain;
void main(){
  vec2 px = 1.0 / vec2(textureSize(uSource, 0));
  vec2 sum = texture(uSource, vUv).rg * 4.0;
  for (int i = 0; i < 4; i++){
    vec2 corner = vec2(float(i & 1), float(i >> 1))*2.0 - 1.0;
    sum += texture(uSource, vUv + corner*px).rg * 2.0;
    sum += texture(uSource, vUv + (i < 2 ? vec2(corner.x, 0.0) : vec2(0.0, corner.x))*px*1.5).rg;
  }
  sum /= 16.0;
  float light = mix(sum.r, sum.g + max(sum.r - 0.9, 0.0)*0.5, uExtract);
  fragColor = vec4(light*uGain, 0.0, 0.0, 1.0);
}
`,k=`// The twelve breathing rings and, after them, the two golden spirals.
bool isRing(float cable){ return cable < RINGS; }

float ringRadius(float ring){
  return (RING_RADIUS + RING_BREATH*sin(uMotion.w + ring)) * pow(PHI, mod(ring, 3.0) - 1.0);
}

vec3 cablePoint(float cable, float along){
  if (isRing(cable)){
    float lift = 0.12*sin(uMotion.w + cable) - 0.05*mod(cable, 3.0);   // a widening ring rises
    return vec3(ringRadius(cable)*direction(along*TAU), lift);
  }
  float handed = cable > RINGS + 0.5 ? -1.0 : 1.0;
  float turns = along*SPIRAL_TURNS;
  float radius = SPIRAL_RADIUS * pow(PHI, turns - SPIRAL_TURNS);
  return vec3(radius*vec2(1.0, handed)*direction(turns*TAU), -0.22 - 0.05*handed);
}

// Thickness follows size, so a spiral looks the same at every scale.
float cableThickness(float cable, float along){
  return isRing(cable) ? 0.0052*pow(PHI, 0.5*(mod(cable, 3.0) - 1.0))
                       : 0.0085*pow(PHI, 0.6*(along - 1.0)*SPIRAL_TURNS);
}
`,A=`// A core wire with thinner strands wound round it.
layout(location = 0) in vec3 aStrand;    // along, angle around the strand, which strand
layout(location = 1) in vec2 aCable;     // which cable

const float WINDS = 60.0;

void main(){
  float cable = aCable.x, along = aStrand.x;
  vec3 p = cablePoint(cable, along);
  vec3 forward = normalize(cablePoint(cable, along + 0.0005) - p);
  vec3 up = vec3(0.0, 0.0, 1.0);
  vec3 side = cross(up, forward);

  float thickness = cableThickness(cable, along);
  bool wound = aStrand.z > 0.5;
  if (wound){
    vec2 wind = direction(along*WINDS*TAU + aStrand.z*TAU*0.5) * thickness * 2.3;
    p += side*wind.x + up*wind.y;
  }
  vec2 facing = direction(aStrand.y);
  vNormal = side*facing.x + up*facing.y;
  vPosition = p + vNormal*thickness*(wound ? 0.55 : 1.0);
  vSurface = vec2(0.0);
  vLight = vec2(wound ? 0.8 : 1.1, isRing(cable) ? 0.10 : 0.05);
  vPulse = along*3.0 - uTime*0.11*(mod(cable, 2.0)*2.0 - 1.0) + cable*0.31;
  gl_Position = uViewProj * vec4(vPosition, 1.0);
}
`,j=`// Fine hairs of light streaming off the rim of the core.
out vec2 vLight;
void main(){
  float hair = float(gl_InstanceID);
  float along = float(gl_VertexID >> 1) / (RIBBON_ROWS - 1.0);
  float side = float(gl_VertexID & 1)*2.0 - 1.0;
  float seed = hash11(hair + 3.0);
  float flare = 0.5 + 0.5*sin(uTime*0.7 + seed*40.0);
  float angle = hair*GOLDEN_ANGLE + uTime*0.06
              + along*(0.35*(mod(hair, 2.0)*2.0 - 1.0) + 0.10*sin(uTime*0.9 + along*5.0 + seed*TAU));
  float radius = CORE_RADIUS*0.9 + along*mix(0.10, 0.34, seed*flare);
  vec2 out2 = direction(angle);
  vec2 p = radius*out2 + vec2(-out2.y, out2.x)*side*0.0018*(1.0 - along);
  float fade = (1.0 - along)*(1.0 - along);
  vLight = vec2(0.55, 0.28) * fade * (0.4 + 0.6*flare);
  gl_Position = uViewProj * vec4(p, 0.05*(seed - 0.5), 1.0);
}
`,M=`in vec2 vBand;
flat in float vRing;
out vec4 fragColor;

const float MARKERS = 8.0;

// Graduation lines \`width\` wide (0..1 of their spacing), anti-aliased, fading out when too fine.
float ticks(float x, float width){
  float pixel = fwidth(x);
  float fromLine = abs(fract(x + 0.5) - 0.5);
  float line = 1.0 - smoothstep(width - pixel, width + pixel, fromLine*2.0);
  return mix(line, width, smoothstep(0.3, 0.9, pixel));
}

void main(){
  float way = mod(vRing, 2.0)*2.0 - 1.0;
  float turn = vBand.x + way*uTime*0.004;
  float light = ticks(turn*360.0, 0.16) * step(0.30, vBand.y) * step(vBand.y, 0.52) * 0.45
              + ticks(turn*72.0, 0.05) * step(0.30, vBand.y) * step(vBand.y, 0.70) * 0.7
              + ticks(turn*12.0, 0.012) * step(0.30, vBand.y) * step(vBand.y, 0.95);

  // Short arcs, each one golden angle on from the last, shrinking as they go.
  float glow = 0.0;
  for (float i = 0.0; i < MARKERS; i++){
    float ahead = fract(turn - i*GOLDEN_ANGLE/TAU + way*uTime*0.009);
    glow += step(ahead, 0.022*(1.0 - i/MARKERS));
  }
  glow *= step(0.78, vBand.y) * step(vBand.y, 0.90);
  fragColor = vec4(light*0.42 + glow*0.55, glow*0.12, 0.0, 1.0);
}
`,N=`// A flat graduated band just inside each ring.
out vec2 vBand;                          // turns around the ring, and 0 (outer) to 1 (inner) across
flat out float vRing;
void main(){
  float ring = float(gl_InstanceID);
  float along = float(gl_VertexID >> 1) / DIAL_STEPS;
  float across = float(gl_VertexID & 1);
  vec3 p = cablePoint(ring, along);
  p.xy *= 1.0 - across*0.055;
  vBand = vec2(along, across);
  vRing = ring;
  gl_Position = uViewProj * vec4(p, 1.0);
}
`,P=`// The core: florets on a dome, each turned by the golden angle from the last, like a sunflower.
layout(location = 0) in vec3 aBall;
layout(location = 1) in float aIndex;
void main(){
  float share = (aIndex + 0.5) / FLORETS;
  float height = 1.0 - share*1.16;                       // equal steps in height give equal areas
  float ringed = sqrt(max(1.0 - height*height, 0.0));
  vec3 normal = normalize(vec3(ringed*direction(aIndex*GOLDEN_ANGLE + uTime*0.06), height));

  float wave = sin(ringed*15.0 - uTime*1.6) * 0.5 + 0.5; // ripples run from the middle to the rim
  float size = CORE_RADIUS * sqrt(2.32/FLORETS) * 1.02;
  float tall = mix(1.4, 2.6, wave) * mix(0.8, 1.2, ringed);
  vec3 teardrop = vec3(aBall.xy * (1.0 - 0.42*aBall.z), aBall.z);
  vPosition = normal*(CORE_RADIUS*0.93) + orient(teardrop, normal, tall)*size;
  vNormal = normalize(orient(aBall, normal, 1.0/tall));

  // White-hot in the middle, green by the rim, as the original's glow was.
  float heat = exp(-ringed*ringed*7.0);
  float tip = smoothstep(-0.2, 1.0, aBall.z);
  vSurface = vec2(0.0);
  vLight = vec2(1.0 - 0.15*ringed, mix(0.0, 1.0, tip*tip) * (1.5*heat + 0.42*(1.0 - ringed*0.6)*(0.35 + 1.1*wave)));
  vPulse = 0.0;
  gl_Position = uViewProj * vec4(vPosition, 1.0);
}
`,F=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,I=`// The boss at the middle of a vortex, where its arms meet.
layout(location = 0) in vec3 aBall;
layout(location = 1) in vec4 aVortex;
layout(location = 2) in vec3 aAngles;
void main(){
  Vortex v = findVortex(aVortex.x, aVortex.y, aVortex.z, aAngles.xy);
  float size = 0.055 * v.radius;
  float beat = 0.5 + 0.5*sin(uTime*1.7 + aVortex.w);
  vPosition = v.centre + vec3(0.0, 0.0, funnelHeight(v, 0.0)) + aBall*size;
  vNormal = aBall;
  vSurface = vec2(aBall.z*7.0, 0.0);
  vLight = vec2(1.0, 0.25 + 0.5*beat);
  vPulse = 0.0;
  gl_Position = uViewProj * vec4(vPosition, 1.0);
}
`,L=`// Thin marks made of light alone.
in vec2 vLight;        // signal, glow
out vec4 fragColor;
void main(){ fragColor = vec4(vLight, 0.0, 1.0); }
`,R=`// Thousands of needles behind the machine, each lying along the flow around it.
out vec2 vLight;

const float FIELD_RADIUS = 5.2;
const float FIELD_DEPTH = -0.85;

// Neighbouring sites turn opposite ways, so the flow meshes between them like gears.
vec2 flowAt(vec2 p){
  vec2 flow = vec2(-p.y, p.x) / (0.4 + dot(p, p));
  for (float site = 0.0; site < SITES; site++){
    vec2 d = p - siteCentre(site);
    float turning = mod(site, 2.0)*2.0 - 1.0;
    flow += (vec2(-d.y, d.x)*turning - d*0.35) / (0.12 + dot(d, d));
  }
  return flow;
}

void main(){
  float index = float(gl_InstanceID);
  float radius = FIELD_RADIUS * sqrt((index + 0.5)/NEEDLES);
  vec2 centre = radius * direction(index*GOLDEN_ANGLE);
  vec2 flow = flowAt(centre);
  float strength = length(flow);
  vec2 along = flow / max(strength, 1e-4);

  float ripple = pow(0.5 + 0.5*sin(radius*3.2 - uTime*1.1), 6.0);
  float end = float(gl_VertexID >> 1) - 0.5;
  float side = float(gl_VertexID & 1)*2.0 - 1.0;
  vec2 size = vec2(0.052 + 0.03*min(strength*0.4, 1.0), 0.0022);
  vec2 p = centre + along*end*size.x + vec2(-along.y, along.x)*side*size.y*(0.6 - end);

  vLight = vec2((0.09 + 0.08*min(strength, 2.0) + 0.22*ripple) * (0.55 + 0.9*(end + 0.5)), 0.0);
  gl_Position = uViewProj * vec4(p, FIELD_DEPTH + 0.05*ripple, 1.0);
}
`,z=`// The green CRT. Replaces a CSS filter and four animated page layers with one pass.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uTrail;
uniform sampler2D uBloom;
uniform vec2 uPageSize;      // window size in CSS pixels

// Black, then pure phosphor green, then white-cyan where the tube is overdriven.
vec3 phosphor(float signal){
  float level = 1.0 - exp(-1.7*signal);
  vec3 green = vec3(0.01, 1.0, 0.14) * level;
  return green + vec3(0.62, 0.0, 0.84) * smoothstep(0.86, 0.995, level);
}

float flicker(){
  float stepped = floor(uTime*24.0/3.6);
  return 0.72 + 0.18*sin(uTime*TAU/3.6) + 0.10*hash11(stepped);
}

float grain(vec2 pixel){
  return fract(sin(dot(pixel, vec2(12.9898, 78.233)) + fract(uTime)*91.7) * 43758.5453) - 0.5;
}

void main(){
  float scene = texture(uScene, vUv).r;
  float afterglow = max(texture(uTrail, vUv).r - scene, 0.0) * 0.14;
  float signal = scene + afterglow + texture(uBloom, vUv).r*0.5;

  vec2 page = vec2(vUv.x, 1.0 - vUv.y) * uPageSize;
  float fromCentre = length(page - uPageSize*0.5) / length(uPageSize*0.5);
  float mask = mix(1.0, 0.6, smoothstep(0.54, 0.72, fromCentre)) * mix(1.0, 0.2, smoothstep(0.72, 1.0, fromCentre));
  vec2 fromEdge = min(page, uPageSize - page);
  mask *= smoothstep(-40.0, 150.0, min(fromEdge.x, fromEdge.y));

  // Scanlines three CSS pixels apart, rolling slowly. A bright beam spreads and fills the gap.
  float row = (page.y - uTime*240.0/7.0) / 3.0;
  float gap = smoothstep(0.30, 0.55, abs(fract(row) - 0.5));
  signal *= mask * (1.0 - gap*mix(0.55, 0.25, clamp(signal, 0.0, 1.0)));

  vec3 colour = phosphor(signal);
  colour += vec3(0.008, 0.070, 0.035) * flicker() * mask * smoothstep(0.62, 0.0, fromCentre) * (1.0 - 0.5*gap);
  colour += grain(gl_FragCoord.xy)*vec3(0.006, 0.026, 0.012);
  fragColor = vec4(clamp(colour, 0.0, 1.0), 1.0);
}
`,B=`// Every solid part: lit by the glowing core and one lamp, darker the deeper it sits.
in vec3 vPosition;
in vec3 vNormal;
in vec2 vSurface;      // these three are described in solid.glsl
in vec2 vLight;
in float vPulse;
out vec4 fragColor;

const vec3 LAMP = normalize(vec3(-0.45, -0.65, 0.75));

// 1 in the grooves between ribs. Fades to its average before it gets too fine to draw.
float groove(float x){
  float width = fwidth(x);
  float line = smoothstep(0.22, 0.42, abs(fract(x) - 0.5));
  return mix(line, 0.4, smoothstep(0.35, 0.8, width));
}

void main(){
  vec3 view = normalize(uEye.xyz - vPosition);
  vec3 normal = normalize(vNormal);
  if (dot(normal, view) < 0.0) normal = -normal;

  float fromCore = length(vPosition);
  float core = max(dot(normal, -vPosition/max(fromCore, 1e-3)), 0.0) * 1.5 / (1.0 + 0.45*fromCore*fromCore);
  float lamp = max(dot(normal, LAMP), 0.0);
  float shine = pow(max(dot(normal, normalize(LAMP + view)), 0.0), 48.0);
  float edge = pow(1.0 - max(dot(normal, view), 0.0), 3.0);
  float depth = mix(0.16, 1.0, smoothstep(-0.55, 0.38, vPosition.z));

  float ribbed = vSurface.x == 0.0 ? 1.0 : 1.0 - 0.45*groove(vSurface.x + abs(vSurface.y)*0.9);
  float fromPulse = (fract(vPulse) - 0.5) * 13.0;
  float glow = vLight.y + (vPulse == 0.0 ? 0.0 : 0.85*exp(-fromPulse*fromPulse));

  float signal = vLight.x*(0.06 + 0.42*lamp + 0.42*core + 0.22*edge)*ribbed + 0.55*shine;
  fragColor = vec4((signal + glow*0.8)*depth, glow*depth, 0.0, 1.0);
}
`,V=`// What every solid part's vertex shader hands to solid.frag.glsl.
out vec3 vPosition;
out vec3 vNormal;
out vec2 vSurface;     // x counts engraved ribs (0 for smooth), y = position across a blade
out vec2 vLight;       // surface brightness, own glow
out float vPulse;      // a pulse of light sits halfway between whole numbers; 0 for none
`,H=`in float vBright;
out vec4 fragColor;
void main(){
  float soft = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5));
  fragColor = vec4(vBright*soft, vBright*soft*0.35, 0.0, 1.0);
}
`,U=`// Sparks: spiralling down into the inward vortices, flung out of the outward ones.
out float vBright;
void main(){
  float id = float(gl_VertexID);
  float site = mod(id, SITES);
  float sense = hash11(id + 0.7) < 0.5 ? -1.0 : 1.0;
  float life = fract(hash11(id + 11.3) + uTime*mix(0.05, 0.13, hash11(id + 5.1)));
  float reach = mix(0.9, 1.9, hash11(id + 23.9));
  float along = reach * (sense < 0.0 ? 1.0 - life : life);

  Vortex v = findVortex(site, sense, 0.0, vec2(0.0));
  float angle = hash11(id + 31.7)*TAU + sense*(uTime*0.25 + along*PHI*2.0);
  float height = funnelHeight(v, min(along, 1.0)) + 0.10*(hash11(id + 41.1) - 0.3);
  vec4 clip = uViewProj * vec4(v.centre + vec3(v.radius*along*direction(angle), height), 1.0);

  float size = mix(0.0035, 0.0085, pow(hash11(id + 53.3), 3.0));
  vBright = sin(life*TAU*0.5) * mix(0.35, 1.0, hash11(id + 61.9));
  gl_Position = clip;
  gl_PointSize = max(2.0*size*uScreen.x/clip.w, 1.5);
}
`,W=`// Phosphor persistence. Taking the max of new and faded-old light can only lose energy.
// The small blur is light spreading in the phosphor; it also hides stepped ghosts of fast edges.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uPrevious;
uniform float uDecay;
void main(){
  vec2 px = 0.75 / vec2(textureSize(uPrevious, 0));
  vec2 previous = vec2(0.0);
  for (int i = 0; i < 4; i++) previous += texture(uPrevious, vUv + px*(vec2(float(i & 1), float(i >> 1))*2.0 - 1.0)).rg;
  fragColor = vec4(max(texture(uScene, vUv).rg, previous*0.25*uDecay), 0.0, 1.0);
}
`,G=`// The six sites and the vortices nested in them. Inward ones sink, outward ones rise.
const float FUNNEL = 0.62;         // height of a vortex, as a share of its radius
const float NEST_DISTANCE = 1.0 / (PHI * 1.5);

struct Vortex {
  vec3 centre;
  float radius;
  float spin;
  float sense;                     // -1 inward, 1 outward
};

vec2 siteCentre(float site){ return ORBIT * direction(uMotion.x + site*TAU/SITES); }

float siteSpin(float site, float sense){
  return (sense < 0.0 ? uMotion.y : uMotion.z) + sense*site*TAU/SITES;
}

float funnelHeight(Vortex v, float along){
  float inner = 1.0 - along;
  return v.sense * FUNNEL * v.radius * inner*inner;
}

// Each level sits just behind the one around it. It turns inside that one, so the spin adds
// up, and it runs the other way.
Vortex findVortex(float site, float sense, float level, vec2 nesting){
  float turn = siteSpin(site, sense);
  Vortex v = Vortex(vec3(siteCentre(site), 0.0), VORTEX_RADIUS, turn, sense);
  for (int i = 0; i < int(level); i++){
    turn += nesting[i];
    vec2 offset = v.radius * NEST_DISTANCE * direction(v.spin + nesting[i]);
    v.centre += vec3(offset, funnelHeight(v, NEST_DISTANCE) - 0.16*v.radius);
    v.spin += turn;
    v.radius /= PHI;
    v.sense = -v.sense;
  }
  return v;
}
`,K=6.5,q=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],J=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Y=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]},X=class{layout;vertices=[];indices=[];constructor(e){this.layout=e}grid(e,t,n){let r=this.vertexCount();for(let r=0;r<=e;r++)for(let i=0;i<=t;i++)this.vertices.push(...n(r/e,i/t));for(let n=0;n<e;n++)for(let e=0;e<t;e++){let i=r+n*(t+1)+e,a=i+t+1;this.indices.push(i,i+1,a,i+1,a+1,a)}}triangle(...e){let t=this.vertexCount();e.forEach((e,n)=>{this.vertices.push(...e),this.indices.push(t+n)})}build(){return{vertices:new Float32Array(this.vertices),indices:new Uint16Array(this.indices),layout:this.layout}}vertexCount(){return this.vertices.length/this.layout.reduce((e,t)=>e+t,0)}};function Z(e,t,n){let r=new X([3]);r.grid(e,t,(e,t)=>[e,t*2-1,0]);for(let e of[-1,1])for(let t=0;t<n;t++){let i=.1+.86*t/n,a=.7+.3*Math.sin(t*2.4);r.triangle([i,e,0],[i+.009,e,0],[i+.05,e,a*e])}return r.build()}function Q(e,t){let n=new X([3]);return n.grid(e,t,(e,t)=>{let n=e*Math.PI,r=t*Math.PI*2;return[Math.sin(n)*Math.cos(r),Math.sin(n)*Math.sin(r),Math.cos(n)]}),n.build()}var le=5,ue=.72,de=.85,et=28,tt=class{gl;format;solids;lights;passes;fullscreenVao;targets=null;constructor(e){this.gl=e,this.format=e.getExtension(`EXT_color_buffer_float`)?{internal:e.RG16F,type:e.HALF_FLOAT}:{internal:e.RG8,type:e.UNSIGNED_BYTE};let n=$(e,G+oe);this.solids=[C(e,n,Z(48,4,44),[0,1].flatMap(h),m),C(e,$(e,G+I),Q(10,16),[0,1].flatMap(p).map(e=>[...e,0]),m),C(e,$(e,k+A),function(e,t,n){let r=new X([3]);for(let i=0;i<n;i++)r.grid(e,t,(e,t)=>[e,t*Math.PI*2,i]);return r.build()}(480,5,3),d(14).map(e=>[e,0]),_),C(e,$(e,k+se),Q(8,12),[...d(a).flatMap(e=>d(s).map(n=>[e,n*(t-1)%1])),...d(o).flatMap(e=>d(c).map(t=>[a+e,t/12]))],_),C(e,$(e,P),Q(6,8),d(l.FLORETS).map(e=>[e]),g)],this.lights=function(e,t){let{NEEDLES:n,SPARKS:r,RINGS:i,DIAL_STEPS:a,CORONA_HAIRS:o,RIBBON_ROWS:s}=l,c=e.TRIANGLE_STRIP;return[C(e,t,Z(22,1,0),h(2),m),w(e,b(e,G+R,L),c,4,n),w(e,b(e,k+N,M),c,(a+1)*2,i),w(e,b(e,j,L),c,s*2,o),w(e,b(e,G+U,H),e.POINTS,r)]}(e,n),this.passes={trail:b(e,F,W),bloom:b(e,F,ce),present:b(e,F,z)},this.fullscreenVao=e.createVertexArray(),e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,et*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW)}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let{gl:a,format:o}=this,s=e=>S(a,o,Math.max(1,r>>e),Math.max(1,i>>e));this.targets={multisampled:function(e,t,n,r){let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i);let a=(t,i)=>{let a=e.getInternalformatParameter(e.RENDERBUFFER,t,e.SAMPLES),o=Math.min(te,a?.[0]??0),s=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,s),e.renderbufferStorageMultisample(e.RENDERBUFFER,o,t,n,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,s),s},o=[a(t.internal,e.COLOR_ATTACHMENT0),a(e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT)];return x(e),{fb:i,renderbuffers:o}}(a,o,r,i),scene:S(a,o,r,i),trail:s(1),previousTrail:s(1),bloom:Array.from({length:le},(e,t)=>s(t+2))}}render(e,t){this.targets&&(this.writeFrameBlock(e,this.targets.scene),this.drawScene(this.targets),this.drawTrail(this.targets,t),this.drawBloom(this.targets),this.present(this.targets))}writeFrameBlock(e,{w:r,h:i}){let a=function(e,t,n){let r=[Math.sin(e*.13)*.9,Math.sin(e*.17+1)*.7,K],i=Y([-r[0],-r[1],-r[2]]),a=Y(J(i,[0,1,0])),o=J(a,i),s=2*K/3,c=Math.min(t,n),l=s*c/t,u=-s*c/n,d=e=>[a[e]*l,o[e]*u,i[e]*1.4,i[e]],f=-q(i,r);return{eye:r,viewProjection:[...d(0),...d(1),...d(2),-q(a,r)*l,-q(o,r)*u,f*1.4-4.8,f],pixelsPerUnit:s*c/2}}(e,r,i);this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,new Float32Array([...a.viewProjection,...a.eye,e,...function(e){let r=e*u,i=r*.2,a=e=>e%n;return[a(i),a(r/t-i),a(r*t+i),a(r)]}(e),a.pixelsPerUnit,0,0,0]))}drawScene({multisampled:e,scene:t}){let{gl:n}=this;n.bindFramebuffer(n.FRAMEBUFFER,e.fb),n.viewport(0,0,t.w,t.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.enable(n.DEPTH_TEST),this.drawParts(this.solids),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),this.drawParts(this.lights),n.disable(n.BLEND),n.depthMask(!0),n.disable(n.DEPTH_TEST),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t.fb),n.blitFramebuffer(0,0,t.w,t.h,0,0,t.w,t.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[n.COLOR_ATTACHMENT0,n.DEPTH_ATTACHMENT])}drawTrail(e,t){let{trail:n}=this.passes;[e.trail,e.previousTrail]=[e.previousTrail,e.trail],this.gl.useProgram(n.handle),this.gl.uniform1f(n.uniforms.uDecay,de**(t*60)),this.fullscreen(n,e.trail,{uScene:e.scene,uPrevious:e.previousTrail})}drawBloom({trail:e,bloom:t}){let{gl:n,passes:{bloom:r}}=this,i=(e,t,i,a)=>{n.useProgram(r.handle),n.uniform1f(r.uniforms.uExtract,i),n.uniform1f(r.uniforms.uGain,a),this.fullscreen(r,t,{uSource:e})};t.forEach((n,r)=>i(r===0?e:t[r-1],n,+(r===0),1)),n.enable(n.BLEND);for(let e=t.length-1;e>0;e--)i(t[e],t[e-1],0,ue);n.disable(n.BLEND)}present({scene:e,trail:t,bloom:n}){let{present:r}=this.passes;this.gl.useProgram(r.handle),this.gl.uniform2f(r.uniforms.uPageSize,window.innerWidth,window.innerHeight),this.fullscreen(r,null,{uScene:e,uTrail:t,uBloom:n[0]})}drawParts(e){for(let{program:t,vao:n,draw:r}of e)this.gl.useProgram(t.handle),this.gl.bindVertexArray(n),r()}fullscreen(e,t,n){let{gl:r}=this;r.useProgram(e.handle),Object.entries(n).forEach(([t,{tex:n}],i)=>{r.activeTexture(r.TEXTURE0+i),r.bindTexture(r.TEXTURE_2D,n),r.uniform1i(e.uniforms[t],i)}),r.bindFramebuffer(r.FRAMEBUFFER,t?.fb??null),r.viewport(0,0,t?.w??r.canvas.width,t?.h??r.canvas.height),r.bindVertexArray(this.fullscreenVao),r.drawArrays(r.TRIANGLES,0,3)}freeTargets(){if(!this.targets)return;let{multisampled:e,scene:t,trail:n,previousTrail:r,bloom:i}=this.targets;{let t=this.gl,n=e;t.deleteFramebuffer(n.fb);for(let e of n.renderbuffers)t.deleteRenderbuffer(e)}for(let e of[t,n,r,...i])ee(this.gl,e);this.targets=null}},$=(e,t)=>b(e,V+t,B),e=document.getElementById(`phiCanvas`);if(!(e instanceof HTMLCanvasElement))throw Error(`Canvas #phiCanvas is missing`);(function(e){let t=e.getContext(`webgl2`,{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:`high-performance`});if(!t){document.body.innerHTML=`<p class="notice">WebGL2 is required for this piece.</p>`;return}let n=new tt(t),r=new ae,i=0,a=performance.now(),o=()=>{if(t.isContextLost())return;let s=performance.now(),c=s-a,l=Math.min(c,50)/1e3;a=s,i+=l,r.record(c),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),n.resize(e.width,e.height,r.sceneScale(e.width,e.height)),n.render(i,l),requestAnimationFrame(o)};e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload()),requestAnimationFrame(o)})(e);