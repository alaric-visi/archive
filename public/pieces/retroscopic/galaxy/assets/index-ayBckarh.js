(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=-.05,t=.025,n=6.3,r=class{pitch=0;yaw=0;constructor(e){e.addEventListener(`pointermove`,({buttons:e,movementX:t,movementY:r})=>{if(!e)return;let i=n/Math.min(window.innerWidth,window.innerHeight);this.pitch+=r*i,this.yaw-=t*i})}orientationAt(n){return function(e,t){let[n,r,i,a]=[Math.sin(e),Math.cos(e),Math.sin(t),Math.cos(t)];return[[a,0,i],[-n*i,r,n*a],[-r*i,-n,r*a]]}(this.pitch+n*e,this.yaw+n*t)}},i=`// Shared by every shader. The order of this block must match writeFrameBlock in renderer.ts.
layout(std140) uniform Frame {
  mat3 uView;       // turns view directions into world directions
  mat3 uLastView;   // the same, one frame ago
  vec2 uSceneSize;  // pixels
  vec2 uJitter;     // where in its cell this frame samples, in uv units
  float uTime;      // seconds
  float uFrame;     // 0 to 255, repeating
  float uFade;      // 0 to 1 at start-up
};

const float TAU = 6.2831853;
const float CAMERA_DISTANCE = 16.0; // from the centre of the galaxy
const float SIGHT = 25.0;           // how far the camera sees into the gas

uniform sampler3D uGuide;
const float GUIDE_REACH = 16.0; // the guide covers this far from the centre, each way

vec3 fromGuide(vec3 uvw){ return (uvw*2.0 - 1.0)*GUIDE_REACH; }

/** Roughly how much light the space around a point gives off. */
float richness(vec3 p){ return texture(uGuide, p/GUIDE_REACH*0.5 + 0.5).r; }

float shortEdge(){ return min(uSceneSize.x, uSceneSize.y); }

/** Screen position (0 to 1) to a view ray, and back. */
vec3 viewRay(vec2 uv){ return vec3((uv - 0.5)*uSceneSize/shortEdge(), 1.0); }
vec2 project(vec3 view){ return view.xy/view.z*shortEdge()/uSceneSize + 0.5; }

/** Four independent random numbers from 0 to 1 (PCG4D). */
vec4 random4(uvec4 v){
  v = v*1664525u + 1013904223u;
  v.x += v.y*v.w; v.y += v.z*v.x; v.z += v.x*v.y; v.w += v.y*v.z;
  v ^= v >> 16u;
  v.x += v.y*v.w; v.y += v.z*v.x; v.z += v.x*v.y; v.w += v.y*v.z;
  return vec4(v)/4294967295.0;
}

vec3 onSphere(vec2 random){
  float z = random.x*2.0 - 1.0;
  float turn = random.y*TAU;
  return vec3(sqrt(1.0 - z*z)*vec2(cos(turn), sin(turn)), z);
}
`;function a(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler3D;
${i}
#line 1
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??``;throw e.deleteShader(r),Error(t)}return r}function o(e,t,n){let r=[a(e,e.VERTEX_SHADER,t),a(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i)??``);let o=e.getUniformBlockIndex(i,`Frame`);o!==e.INVALID_INDEX&&e.uniformBlockBinding(i,o,0);let s={},c=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<c;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(s[n]=r)}return{handle:i,uniforms:s}}function s(e,t,n,r){let i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,t===2?e.RG16F:e.RGBA16F,n,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let a=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0);let o=e.checkFramebufferStatus(e.FRAMEBUFFER);if(o!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${o.toString(16)}`);return{fb:a,tex:i,shape:e.TEXTURE_2D,w:n,h:r}}function c(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}var l=2e6,u=[1,.85,.7,.55,.42],d=21,f=60,p=8,m=.92,h=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(l/(e*t)))*u[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<f))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=d?this.recover():(this.smoothWindows=0,this.step<u.length-1?this.step++:(t>this.fullDetailMs*m&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<p||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},g=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
// added to the level above.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uThreshold; // above zero on the first step: keep only what is brighter than this
uniform float uGain;
void main(){
  vec2 px = 1.0/vec2(textureSize(uSource, 0));
  vec2 sum = texture(uSource, vUv).rg*4.0;
  for (int i = 0; i < 4; i++){
    vec2 corner = vec2(float(i & 1), float(i >> 1))*2.0 - 1.0;
    sum += texture(uSource, vUv + corner*px).rg*2.0;
    sum += texture(uSource, vUv + (i < 2 ? vec2(corner.x, 0.0) : vec2(0.0, corner.x))*px*1.5).rg;
  }
  sum /= 16.0;
  float keep = smoothstep(uThreshold, uThreshold*3.0 + 1e-4, sum.r);
  fragColor = vec4(sum*keep*uGain, 0.0, 1.0);
}
`,_=`// Lays down the finished gas, ready for the stars to be added on top.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uGas;
void main(){ fragColor = vec4(texture(uGas, vUv).rg, 0.0, 1.0); }
`,v=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,y=`// Runs once per layer. Maps how much light each block of space gives off, so that rays can
// take small steps where there is something to see and long ones where there is not.
in vec2 vUv;
out vec4 fragColor;
uniform float uLayer; // 0 to 1
uniform float uBlock; // how far to look around, a little over one block

const uint SAMPLES = 24u;

void main(){
  float sum = 0.0;
  for (uint i = 0u; i < SAMPLES; i++){
    vec3 offset = random4(uvec4(gl_FragCoord.xy, uint(uLayer*4096.0), i)).xyz - 0.5;
    float light = brightness(swirls(fromGuide(vec3(vUv, uLayer) + offset*uBlock)));
    sum += light*light;
  }
  fragColor = vec4(sqrt(sum/float(SAMPLES)), 0.0, 0.0, 1.0);
}
`,b=`in vec2 vLight;
in vec2 vTilt;
in float vSpin;
out vec4 fragColor;
void main(){
  vec2 p = mat2(vTilt.x, vTilt.y, -vTilt.y, vTilt.x)*(gl_PointCoord*2.0 - 1.0);
  p.y *= mix(1.2, 4.5, vSpin);
  float r = length(p);
  float arms = 0.5 + 0.5*cos(2.0*atan(p.y, p.x) - 7.0*log(r + 0.08)*(vSpin > 0.5 ? 1.0 : -1.0));
  float light = exp(-4.0*r)*mix(1.0, arms, smoothstep(0.08, 0.35, r)) + exp(-60.0*r*r);
  fragColor = vec4(vLight*light*smoothstep(1.0, 0.6, r), 0.0, 1.0);
}
`,x=`// Tiny far-off galaxies.
out float vSpin;
out vec2 vTilt;
void main(){
  vec4 a = random4(uvec4(gl_VertexID, 21u, 13u, 17u));
  vec4 b = random4(uvec4(gl_VertexID, 19u, 23u, 29u));
  vec3 view = onSphere(a.xy)*uView*1000.0;
  float size = 12.0 + 40.0*pow(b.x, 5.0);
  place(view, size);
  float turn = b.y*TAU;
  vTilt = vec2(cos(turn), sin(turn));
  vSpin = b.z;
  vLight = vec2(0.75, 0.25 + 0.4*b.w)*visibility(view)*(0.5 + 0.5*a.w);
}
`,S=`// Works out the gas for a quarter of the pixels, at a slightly different spot each frame.
in vec2 vUv;
out vec4 fragColor;

// Noise whose errors cancel between neighbours, and between frames.
float dither(){
  float still = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  return fract(still + uFrame*0.61803399);
}

void main(){
  vec3 eye = uView*vec3(0.0, 0.0, -CAMERA_DISTANCE);
  vec3 dir = uView*normalize(viewRay(vUv + uJitter));
  fragColor = march(eye, dir, dither());
}
`,C=`// The green CRT, at full display resolution.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uPageSize; // window size in CSS pixels

const vec3 PHOSPHOR = vec3(0.10, 1.0, 0.34);
const vec3 AMBER = vec3(1.0, 0.45, 0.08);
const vec3 GOLD = vec3(1.0, 0.78, 0.28);
// Not 1.0: with exactly 1.0 here, the shader compiler on an M1 Mac loses the red channel altogether.
const vec3 WHITE_HOT = vec3(0.99, 0.97, 0.84);
const float SHARPEN = 0.6;

/** x: phosphor signal, y: heat. Green, then amber where hot, then white where overdriven. */
vec3 tube(vec2 signal){
  float level = 1.0 - exp(-3.6*signal.x*signal.x/(signal.x + 0.2)); // faint haze sinks, threads stand out
  float heat = smoothstep(0.02, 0.7, signal.y/(signal.x + 0.05));
  vec3 colour = mix(PHOSPHOR, mix(AMBER, GOLD, level), heat)*level;
  return mix(colour, WHITE_HOT, smoothstep(0.35, 1.5, signal.y*0.9 + signal.x*0.3)*0.92);
}

/** The scene with its finest detail lifted, which also makes up for stretching it to the display. */
vec2 sharpened(vec2 uv){
  vec2 px = 1.0/uSceneSize;
  vec2 centre = texture(uScene, uv).rg;
  vec2 around = texture(uScene, uv + vec2(px.x, 0.0)).rg + texture(uScene, uv - vec2(px.x, 0.0)).rg
    + texture(uScene, uv + vec2(0.0, px.y)).rg + texture(uScene, uv - vec2(0.0, px.y)).rg;
  return max(centre + (centre - around*0.25)*SHARPEN, 0.0);
}

float grain(vec2 pixel){
  return fract(sin(dot(pixel, vec2(41.3, 289.1)) + fract(uTime)*13.7)*43758.5453) - 0.5;
}

void main(){
  vec2 signal = sharpened(vUv) + texture(uBloom, vUv).rg*0.35;
  signal *= uFade;

  vec2 page = vec2(vUv.x, 1.0 - vUv.y)*uPageSize;
  vec2 fromCentre = vUv*2.0 - 1.0;
  float vignette = 1.0 - 0.38*smoothstep(0.5, 1.9, dot(fromCentre, fromCentre));

  // Scanlines three CSS pixels apart. A bright beam spreads and fills the gap.
  float gap = 0.5 + 0.5*cos(page.y*TAU/3.0);
  signal *= vignette*(1.0 - gap*mix(0.26, 0.10, clamp(signal.x, 0.0, 1.0)));

  vec3 colour = tube(signal);
  colour += PHOSPHOR*0.018*vignette;
  float sweep = 1.0 - smoothstep(0.0, 0.02, abs(fract(viewRay(vUv).y*0.5 + uTime*0.06) - 0.5));
  colour += sweep*0.03*PHOSPHOR;
  colour += grain(gl_FragCoord.xy)*0.022;
  colour *= 0.98 + 0.02*sin(uTime*47.0);
  fragColor = vec4(colour, 1.0);
}
`,w=`// Adds this frame's few samples to the picture carried over from earlier frames.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uMarch;
uniform sampler2D uHistory;

const float NEW_LIGHT = 0.09;  // share of each frame that is new, where a sample lands exactly
const float TOLERANCE = 3.0;   // how far old light may stray from its new surroundings

/** Where the matter seen here was on screen one frame ago. */
vec2 previousPosition(float depth){
  vec3 fromCamera = normalize(viewRay(vUv))*depth;
  vec3 world = uView*(fromCamera - vec3(0.0, 0.0, CAMERA_DISTANCE));
  return project(world*uLastView + vec3(0.0, 0.0, CAMERA_DISTANCE));
}

/** Catmull-Rom filter in five reads. Plain blending would blur a little more every frame. */
vec4 sharpSample(sampler2D image, vec2 uv){
  vec2 size = vec2(textureSize(image, 0));
  vec2 position = uv*size;
  vec2 centre = floor(position - 0.5) + 0.5;
  vec2 f = position - centre;
  vec2 w0 = f*(-0.5 + f*(1.0 - 0.5*f));
  vec2 w1 = 1.0 + f*f*(-2.5 + 1.5*f);
  vec2 w3 = f*f*(-0.5 + 0.5*f);
  vec2 w12 = 1.0 - w0 - w3;
  vec2 middle = (centre + (w12 - w1)/w12)/size;
  vec2 before = (centre - 1.0)/size;
  vec2 after = (centre + 2.0)/size;
  vec4 sum = texture(image, middle)*w12.x*w12.y
    + texture(image, vec2(before.x, middle.y))*w0.x*w12.y
    + texture(image, vec2(after.x, middle.y))*w3.x*w12.y
    + texture(image, vec2(middle.x, before.y))*w12.x*w0.y
    + texture(image, vec2(middle.x, after.y))*w12.x*w3.y;
  return sum/(w12.x*w12.y + (w0.x + w3.x)*w12.y + w12.x*(w0.y + w3.y));
}

void main(){
  ivec2 size = textureSize(uMarch, 0);
  vec2 position = (vUv - uJitter)*vec2(size);
  ivec2 nearest = ivec2(floor(position));

  vec4 sum = vec4(0.0), mean = vec4(0.0), square = vec4(0.0);
  float total = 0.0, closest = 0.0;
  for (int i = 0; i < 9; i++){
    ivec2 cell = nearest + ivec2(i % 3, i / 3) - 1;
    vec4 light = texelFetch(uMarch, clamp(cell, ivec2(0), size - 1), 0);
    vec2 away = vec2(cell) + 0.5 - position;
    float weight = exp(-4.5*dot(away, away));
    sum += light*weight;
    total += weight;
    closest = max(closest, weight);
    mean += light;
    square += light*light;
  }
  vec4 current = sum/total;
  mean /= 9.0;
  vec4 spread = sqrt(max(square/9.0 - mean*mean, 0.0))*TOLERANCE + 0.004;

  vec4 history = clamp(sharpSample(uHistory, previousPosition(current.z)), mean - spread, mean + spread);
  fragColor = mix(history, current, NEW_LIGHT*closest);
}
`,T=`// Runs once. Each pixel becomes one star: at a chosen distance it tries many places, keeps
// the one with the most matter, then climbs to the middle of the thread it found.
out vec4 fragColor;

void main(){
  uvec2 pixel = uvec2(gl_FragCoord.xy);
  float distance = mix(1.0, 13.0, pow(random4(uvec4(pixel, 0u, 3u)).x, 0.8));
  vec3 best = vec3(1.0);
  float most = -1.0;
  for (uint i = 0u; i < 40u; i++){
    vec4 random = random4(uvec4(pixel, i, 7u));
    vec3 place = i < 20u
      ? onSphere(random.xy)*distance
      : best + (random.xyz - 0.5)*0.4*exp2(-float(i - 20u)*0.25);
    float matter = swirls(place);
    if (matter > most){ most = matter; best = place; }
  }
  fragColor = vec4(best, most);
}
`,E=`// Stars born inside the gas, at the places chosen by the seed pass.
uniform sampler2D uSeeds;
void main(){
  int width = textureSize(uSeeds, 0).x;
  vec4 seed = texelFetch(uSeeds, ivec2(gl_VertexID % width, gl_VertexID / width), 0);
  vec4 random = random4(uvec4(gl_VertexID, 3u, 5u, 1u));

  vec3 view = seed.xyz*uView + vec3(0.0, 0.0, CAMERA_DISTANCE);
  float magnitude = pow(random.x, 70.0);
  float near = clamp(12.0/view.z, 0.7, 2.0);
  place(view, (2.4 + 7.0*magnitude)*near);

  float twinkle = 0.85 + 0.15*sin(uTime*(1.0 + 3.0*random.y) + random.z*TAU);
  float light = (0.05 + 0.30*random.y*random.y*random.y + 1.8*magnitude)*twinkle*visibility(view)*smoothstep(0.5, 3.0, view.z);
  vLight = light*vec2(1.0, 0.75*random.w*random.w);
}
`,D=`// The distant sky: stars spread everywhere, and more of them gathered in a band.
void main(){
  vec4 a = random4(uvec4(gl_VertexID, 11u, 2u, 9u));
  vec4 b = random4(uvec4(gl_VertexID, 4u, 8u, 6u));
  vec3 dir = onSphere(a.xy);
  bool inBand = a.z < 0.55;
  if (inBand) dir = normalize(vec3(dir.xy, dir.z*0.16*(0.3 + b.z)));
  dir = normalize(vec3(dir.x, dir.yz*mat2(0.62, -0.78, 0.78, 0.62)));

  vec3 view = dir*uView*1000.0;
  float magnitude = pow(b.x, inBand ? 40.0 : 16.0);
  bool flares = magnitude > 0.72;
  place(view, 2.4 + 5.0*magnitude + (flares ? 26.0 : 0.0));
  float twinkle = 0.8 + 0.2*sin(uTime*(0.6 + 2.0*b.y) + a.w*TAU);
  float light = (0.10 + 0.22*b.z*b.z*b.z + 1.2*magnitude)*twinkle*visibility(view);
  vLight = light*vec2(1.0, b.w > 0.7 ? 0.8 : 0.1);
  vSpikes = flares ? 1.0 : 0.0; // after place, which clears it
}
`,O=`in vec2 vLight;
in float vSpikes;
out vec4 fragColor;
void main(){
  vec2 p = gl_PointCoord*2.0 - 1.0;
  float r2 = dot(p, p);
  float soft = max(1.0 - r2, 0.0);
  float disc = (exp(-7.0*r2) + 0.15*soft)*soft;
  float core = exp(-90.0*r2);
  float cross = (exp(-44.0*abs(p.x)) + exp(-44.0*abs(p.y)))*soft*soft*soft*0.5;
  fragColor = vec4(vLight*mix(disc, core*1.6 + cross, vSpikes), 0.0, 1.0);
}
`,k=`// What the star shaders share: placing a point, and hiding it behind gas.
uniform sampler2D uGas;
out vec2 vLight;   // x: phosphor, y: heat
out float vSpikes; // 1 for the few stars bright enough to flare

void place(vec3 view, float pixels){
  vSpikes = 0.0;
  vec2 uv = project(view);
  gl_Position = view.z > 0.3 ? vec4(uv*2.0 - 1.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = max(pixels*shortEdge()/1100.0, 2.0);
}

float visibility(vec3 view){
  vec4 gas = textureLod(uGas, project(view), 0.0);
  return mix(1.0, gas.a, smoothstep(-1.0, 1.0, length(view) - gas.z));
}
`,A=256,j=128,M=14e3,N=260,P=2,F=16,I=6,L=.8,R=.25,z=.5,B=.3,V=32,H=class{gl;passes;points;galaxy;targets=null;lastView=null;frame=0;constructor(e,t){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,V*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW),e.bindVertexArray(e.createVertexArray());let n=t=>o(e,v,t);this.passes={resolve:n(w),copy:n(_),bloom:n(g),present:n(C)},this.points=[{program:o(e,k+x,b),count:N},{program:o(e,k+D,O),count:M},{program:o(e,k+E,O),count:A*A}],this.galaxy=this.createGalaxy(t)}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let a=(e,t)=>s(this.gl,e,Math.max(1,Math.ceil(r/t)),Math.max(1,Math.ceil(i/t)));this.targets={march:a(4,P),gas:a(4,1),previousGas:a(4,1),scene:a(2,1),bloom:Array.from({length:I},(e,t)=>a(2,2**(t+1)))}}render(e,t){this.targets&&(this.writeFrameBlock(e,t,this.targets),this.drawGas(this.targets),this.drawStars(this.targets),this.drawBloom(this.targets),this.present(this.targets),this.lastView=t,this.frame++)}writeFrameBlock(e,t,{scene:n,march:r}){let i=this.frame%F+1,a=e=>e.flatMap(e=>[...e,0]);this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,new Float32Array([...a(t),...a(this.lastView??t),n.w,n.h,(U(i,2)-.5)/r.w,(U(i,3)-.5)/r.h,e,this.frame%256,Math.min(Math.max((e-z)*B,0),1),0]))}drawGas(e){[e.gas,e.previousGas]=[e.previousGas,e.gas],this.fullscreen(this.galaxy.march,e.march,{uGuide:this.galaxy.guide}),this.fullscreen(this.passes.resolve,e.gas,{uMarch:e.march,uHistory:e.previousGas})}drawStars({gas:e,scene:t}){let{gl:n}=this;this.fullscreen(this.passes.copy,t,{uGas:e}),this.adding(()=>{for(let{program:t,count:r}of this.points)this.use(t,{uGas:e,uSeeds:this.galaxy.seeds}),n.drawArrays(n.POINTS,0,r)})}drawBloom({scene:e,bloom:t}){let{gl:n,passes:{bloom:r}}=this,i=(e,t,i,a)=>{n.useProgram(r.handle),n.uniform1f(r.uniforms.uThreshold,i),n.uniform1f(r.uniforms.uGain,a),this.fullscreen(r,t,{uSource:e})};t.forEach((n,r)=>i(r===0?e:t[r-1],n,r===0?R:0,1)),this.adding(()=>{for(let e=t.length-1;e>0;e--)i(t[e],t[e-1],0,L)})}present({scene:e,bloom:t}){let{present:n}=this.passes;this.gl.useProgram(n.handle),this.gl.uniform2f(n.uniforms.uPageSize,window.innerWidth,window.innerHeight),this.fullscreen(n,null,{uScene:e,uBloom:t[0]})}use(e,t){let{gl:n}=this;n.useProgram(e.handle),Object.entries(t).forEach(([t,{tex:r,shape:i}],a)=>{n.activeTexture(n.TEXTURE0+a),n.bindTexture(i,r),n.uniform1i(e.uniforms[t]??null,a)})}fullscreen(e,t,n={}){let{gl:r}=this;this.use(e,n),r.bindFramebuffer(r.FRAMEBUFFER,t?.fb??null),r.viewport(0,0,t?.w??r.canvas.width,t?.h??r.canvas.height),r.drawArrays(r.TRIANGLES,0,3)}adding(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),e(),t.disable(t.BLEND)}createGalaxy(e){let{gl:t}=this,[n,r,i]=[S,y,T].map(n=>o(t,v,`${e}
${n}`));t.useProgram(r.handle),t.uniform1f(r.uniforms.uBlock,1.5/j);let a=function(e,t,n){let r=e.createTexture();e.bindTexture(e.TEXTURE_3D,r),e.texStorage3D(e.TEXTURE_3D,1,e.R16F,t,t,t),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R])e.texParameteri(e.TEXTURE_3D,t,e.CLAMP_TO_EDGE);let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i),e.viewport(0,0,t,t);for(let i=0;i<t;i++)e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,r,0,i),n((i+.5)/t);return e.deleteFramebuffer(i),{tex:r,shape:e.TEXTURE_3D}}(t,j,e=>{t.uniform1f(r.uniforms.uLayer,e),t.drawArrays(t.TRIANGLES,0,3)}),c=s(t,4,A,A);this.fullscreen(i,c);for(let{handle:e}of[r,i])t.deleteProgram(e);return{march:n,guide:a,seeds:c}}freeTargets(){if(!this.targets)return;let{march:e,gas:t,previousGas:n,scene:r,bloom:i}=this.targets;for(let a of[e,t,n,r,...i])c(this.gl,a);this.targets=null}};function U(e,t){let n=0;for(let r=e,i=1/t;r>0;r=Math.floor(r/t),i/=t)n+=r%t*i;return n}var W=K(`canvas`,HTMLCanvasElement),G=K(`webgl-status`,HTMLElement);function K(e,t){let n=document.getElementById(e);if(!(n instanceof t))throw Error(`#${e} is missing`);return n}function q(e){G.textContent=e,G.className=`error`}function J(e,t){let n=new r(W),i=new h,a=0,o=performance.now(),s=()=>{if(e.isContextLost())return;let r=performance.now(),c=r-o;o=r,a+=Math.min(c,50)/1e3,i.record(c),function(){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),n=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(e,t,window.devicePixelRatio||1),r=Math.max(1,Math.floor(e*n)),i=Math.max(1,Math.floor(t*n));W.width!==r&&(W.width=r),W.height!==i&&(W.height=i)}(),t.resize(W.width,W.height,i.sceneScale(W.width,W.height)),t.render(a,n.orientationAt(a)),requestAnimationFrame(s)};W.addEventListener(`webglcontextlost`,e=>e.preventDefault()),W.addEventListener(`webglcontextrestored`,()=>location.reload()),requestAnimationFrame(s)}{let e=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(W);if(!e)q(`❌ WebGL2 with half-float textures is required`);else try{J(e,new H(e,`// The galaxy. Edits here show up live.
// From outside: SIGHT is how far the camera sees, richness(p) is a rough map of where the
// light is, uTime is in seconds.

#define STEPS 90
#define csqr(a) vec2(a.x*a.x - a.y*a.y, 2.0*a.x*a.y)

// How much glowing matter is at a point.
float swirls(vec3 p){
  vec3 centre = p;
  float matter = 0.0;
  for (int i = 0; i < 12; i++){
    p = 0.7*abs(p)/dot(p, p) - 0.7;
    p.yz = csqr(p.yz);
    p = p.zxy;
    matter += exp(-(i < 9 ? 19.0 : 32.0)*abs(dot(p, centre))); // the last levels are the finest threads
  }
  return matter;
}

// How strongly matter blocks the view, per unit of distance. Knots are far denser than haze.
float opacity(float matter){ return (exp(2.0*matter) - 1.0)/11.0; }

float brightness(float matter){ return opacity(min(matter, 3.0))*matter; }

// Dims the haze right in front of the camera, and the far half of the galaxy, so that what is
// between them stands out.
float spotlight(float distance){
  return mix(0.3, 1.0, smoothstep(1.0, 8.0, distance))*mix(1.0, 0.45, smoothstep(14.0, 20.0, distance));
}

// Follows one line of sight. Returns x: gas light, y: hot light, z: depth, w: how clear the view is.
vec4 march(vec3 eye, vec3 dir, float dither){
  float gas = 0.0, hot = 0.0, clear = 1.0, depth = 0.0, weight = 1e-5;
  float t = 0.0;
  for (int i = 0; i < STEPS && t < SIGHT && clear > 0.02; i++){
    float stride = clamp(0.16/sqrt(richness(eye + dir*t) + 1e-4), 0.03, 0.9);
    float at = t + stride*dither;
    float matter = swirls(eye + dir*at);
    float blocked = 1.0 - exp(-opacity(matter)*stride);
    float light = clear*blocked*0.4*matter*spotlight(at);
    gas += light;
    hot += light*smoothstep(1.1, 3.2, matter);
    depth += light*matter*at;
    weight += light*matter;
    clear *= 1.0 - blocked;
    t += stride;
  }
  return vec4(gas, hot, depth/weight, clear);
}
`)),G.remove()}catch(e){console.error(e),q(`⚠️ The shaders did not compile on this graphics chip`)}}