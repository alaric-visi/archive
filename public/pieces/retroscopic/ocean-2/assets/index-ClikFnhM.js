(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var $=110,t=10,n=.1,r=Math.PI*.48,i=.005,a=.25,o=class{around=.3;tilt=1.33;speed={around:0,tilt:0};dragged={around:0,tilt:0};held=null;constructor(e){e.addEventListener(`pointerdown`,({pointerId:t,isPrimary:n})=>{n&&(this.held=t,e.setPointerCapture(t),e.classList.add(`turned`))}),e.addEventListener(`pointermove`,({pointerId:e,movementX:t,movementY:n})=>{e===this.held&&(this.dragged.around-=t*i,this.dragged.tilt+=n*i)}),e.addEventListener(`lostpointercapture`,()=>{this.held=null})}advance(e,n){let{speed:r,dragged:i}=this;if(this.held!==null&&e>0){let t=1-Math.exp(-e/.05);r.around+=(i.around/e-r.around)*t,r.tilt+=(i.tilt/e-r.tilt)*t,this.turn(i.around,i.tilt)}else{this.turn(i.around+r.around*e,i.tilt+r.tilt*e);let t=Math.exp(-e/a);r.around*=t,r.tilt*=t}return i.around=i.tilt=0,function(e,n){let[r,i]=[Math.sin(e),Math.cos(e)],a=$*Math.sin(n),o=$*Math.cos(n),s=Math.atan2(t-o,a),[c,l]=[Math.sin(s),Math.cos(s)];return{eye:[a*r,o,a*i],right:[i,0,-r],up:[r*c,l,i*c],forward:[-r*l,c,-i*l]}}(this.around+.05*Math.sin(n*.09),this.tilt+.008*Math.sin(n*.23))}turn(e,t){this.around+=e,this.tilt=Math.min(r,Math.max(n,this.tilt+t))}},s=`// Shared by every shader. Distances are in metres. The order of this block must match writeFrameBlock in renderer.ts.
layout(std140) uniform Frame {
  vec3 uRight;   float uTime;    // which way the camera's sides face; seconds
  vec3 uUp;      float uAspect;  // width over height
  vec3 uForward; float uFocal;   // focal length, in half screen heights
  vec3 uEye;
  vec2 uSceneSize;               // pixels
};

const float TAU = 6.2831853;
const float QUARTER = TAU/4.0;

// ---- wave tables: both numbers must match waves.ts ----
const int TABLE_SIZE = 256;
const int TABLES = 3;
const float PATCH[TABLES] = float[](211.0, 29.0, 4.1); // width of sea covered by each
const vec2 WIND = normalize(vec2(-0.85, -0.5));

/** Turns a place so that x runs down the wind. */
vec2 downWind(vec2 p){ return vec2(dot(p, WIND), dot(p, vec2(-WIND.y, WIND.x))); }

/** Direction and closeness of the waves kept at one place in a table. The second half holds those that run backwards. */
vec2 waveNumber(ivec2 at, int table){
  return vec2(at - TABLE_SIZE*ivec2(greaterThanEqual(at, ivec2(TABLE_SIZE/2))))*TAU/PATCH[table];
}

// ---- light ----
const vec3 SUN = normalize(vec3(-0.279, 0.0302, -0.960));  // the middle of the disc, just above the horizon
const vec3 SUNLIGHT = normalize(SUN + vec3(0.0, 0.035, 0.0)); // the middle of the part that shows

/** Where a direction lies in the picture of the sky. The square root spends most of it near the horizon. */
vec2 heavensAt(vec3 dir){
  return vec2(atan(dir.x, -dir.z)/TAU + 0.5, sqrt(max(asin(clamp(dir.y, 0.0, 1.0)), 0.0)/QUARTER));
}

// ---- camera ----
const float NEAREST = 0.5;
/** A place given relative to the eye, to the screen. Depth reaches 1 only infinitely far away. */
vec4 project(vec3 seen){
  float away = dot(seen, uForward);
  return vec4(dot(seen, uRight)*uFocal/uAspect, dot(seen, uUp)*uFocal, away - 2.0*NEAREST, away);
}

// ---- random numbers ----
float hash(vec2 p){
  vec3 q = fract(vec3(p.xyx)*0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y)*q.z);
}
vec3 hash3(float n){ return vec3(hash(vec2(n, 1.7)), hash(vec2(n, 41.3)), hash(vec2(n, 93.1))); }

/** Smooth, from -1 to 1. */
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f*f*(3.0 - 2.0*f);
  return -1.0 + 2.0*mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// ---- noise looked up instead of worked out: see billows.frag.glsl ----
uniform sampler3D uBillows;
const float NOISE_CELLS = 16.0; // bumps across the block

/** Two smooth noises from -1 to 1, with bumps one apart. */
vec2 noises(vec2 p, float layer){
  return textureLod(uBillows, vec3(p/NOISE_CELLS, layer), 0.0).ba*2.0 - 1.0;
}
`;function c(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
precision highp sampler3D;
${s}
#line 1
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??``;throw e.deleteShader(r),Error(`Shader compile failed: ${t}`)}return r}function l(e,t,n){let r=[c(e,e.VERTEX_SHADER,t),c(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(i)}`);let a=e.getUniformBlockIndex(i,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(i,a,0);let o={},s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(o[n]=r)}return{handle:i,uniforms:o}}function u(e,{channels:t,w:n,h:r,layers:i=0,wrap:a=e.CLAMP_TO_EDGE,wrapUp:o=a,mipmaps:s=!1}){let c={1:e.R16F,2:e.RG16F,4:e.RGBA16F}[t],l=s?Math.floor(Math.log2(Math.max(n,r)))+1:1,u=i?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D,d=e.createTexture();e.bindTexture(u,d),i?e.texStorage3D(u,l,c,n,r,i):e.texStorage2D(u,l,c,n,r),e.texParameteri(u,e.TEXTURE_MIN_FILTER,s?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(u,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(u,e.TEXTURE_WRAP_S,a),e.texParameteri(u,e.TEXTURE_WRAP_T,o);let f=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,f),i){let t=Array.from({length:i},(t,n)=>e.COLOR_ATTACHMENT0+n);t.forEach((t,n)=>e.framebufferTextureLayer(e.FRAMEBUFFER,t,d,0,n)),e.drawBuffers(t)}else e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,d,0);return p(e),{fb:f,tex:d,kind:u,w:n,h:r}}function d(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}function f(e,{fb:t,buffers:n}){e.deleteFramebuffer(t);for(let t of n)e.deleteRenderbuffer(t)}function p(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}var m=class{front;back;constructor(e){this.front=e(),this.back=e()}get latest(){return this.front}advance(e){e(this.back,this.front),[this.front,this.back]=[this.back,this.front]}},h=2e6,g=[1,.85,.7,.55,.42],_=21,v=60,y=8,b=.92,ee=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(h/(e*t)))*g[this.step]}get detail(){return g[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<v))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=_?this.recover():(this.smoothWindows=0,this.step<g.length-1?this.step++:(t>this.fullDetailMs*b&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<y||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},te=`// Run once for each layer of a block of noise: heaped shapes, the finer curls that
// nibble at their edges, and two plain noises with NOISE_CELLS bumps across the block.
in vec2 vUv;
out vec4 fragColor;
uniform float uDepth; // of this layer, from 0 to 1

vec3 randomIn(vec3 cell, float period){
  cell = mod(cell, period);
  return hash3(dot(cell, vec3(1.0, 57.0, 113.0)) + period*7.0);
}

vec3 smoothNoise(vec3 p, float period){
  vec3 i = floor(p), f = fract(p), u = f*f*(3.0 - 2.0*f);
  vec3 sum = vec3(0.0);
  for (int corner = 0; corner < 8; corner++){
    vec3 c = vec3(corner & 1, corner >> 1 & 1, corner >> 2);
    vec3 share = mix(1.0 - u, u, c);
    sum += randomIn(i + c, period)*share.x*share.y*share.z;
  }
  return sum;
}

/** Round heaps: 1 at scattered points, falling away from each. */
float heaps(vec3 p, float period){
  vec3 i = floor(p), f = fract(p);
  float nearest = 1.0;
  for (int n = 0; n < 27; n++){
    vec3 c = vec3(n % 3, n/3 % 3, n/9) - 1.0;
    vec3 to = c + randomIn(i + c, period) - f;
    nearest = min(nearest, dot(to, to));
  }
  return 1.0 - sqrt(nearest);
}

float heapsOnHeaps(vec3 at, float period){
  return heaps(at*period, period)*0.60 + heaps(at*period*2.0, period*2.0)*0.27 + heaps(at*period*4.0, period*4.0)*0.13;
}

void main(){
  vec3 at = vec3(vUv, uDepth);
  vec3 plain = smoothNoise(at*NOISE_CELLS, NOISE_CELLS);
  float soft = smoothNoise(at*4.0, 4.0).x*0.55 + smoothNoise(at*8.0, 8.0).x*0.29 + plain.x*0.16;
  fragColor = vec4(mix(soft, heapsOnHeaps(at, 4.0), 0.5), heapsOnHeaps(at, 8.0), plain.yz);
}
`,x=128,S=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,C=class{gl;noVertices;constructor(e){this.gl=e,this.noVertices=e.createVertexArray()}pass(e){return l(this.gl,S,e)}fill(e,t,n,r={}){this.into(t),this.strips(e,3,1,n,r)}into(e){let{gl:t}=this;t.bindFramebuffer(t.FRAMEBUFFER,e?.fb??null),t.viewport(0,0,e?.w??t.canvas.width,e?.h??t.canvas.height)}strips(e,t,n,r,i={}){let{gl:a}=this;a.useProgram(e.handle),a.bindVertexArray(this.noVertices),Object.entries(r).forEach(([t,{tex:n,kind:r}],i)=>{a.activeTexture(a.TEXTURE0+i),a.bindTexture(r,n),a.uniform1i(e.uniforms[t],i)});for(let[t,n]of Object.entries(i))a.uniform1f(e.uniforms[t],n);a.drawArraysInstanced(a.TRIANGLE_STRIP,0,t,n)}adding(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.depthMask(!1),e(),t.depthMask(!0),t.disable(t.BLEND)}inDepth(e){let{gl:t}=this;t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),e(),t.disable(t.DEPTH_TEST)}shrinkCopies({kind:e,tex:t}){this.gl.bindTexture(e,t),this.gl.generateMipmap(e)}},w=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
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
  sum = min(sum/16.0, 24.0);
  float keep = smoothstep(uThreshold*0.5, uThreshold*2.0 + 1e-4, sum.r + sum.g);
  fragColor = vec4(sum*keep*uGain, 0.0, 1.0);
}
`,T=`// The soft part of the sky: glow, high wisps and deep cloud, all round. Painted as a picture, a slice at a
// time, so that the view and every reflection in the water can share it. Distances here are in kilometres.
in vec2 vUv;
out vec4 fragColor; // light, and how much of what lies behind shows through

const float EARTH = 6371.0;
const float BASE = 0.9, TOP = 3.6;    // height of the cloud layer
const float REACH = 15.0;             // how much of the layer to look through
const int STRIDES = 22;               // to cross the layer where it is clear
const int SLOWER = 5;                 // how much shorter the steps are inside a cloud
const int MOST_STEPS = 90;
const float DRIFT = 0.012;            // a second
const float THICKNESS = 7.0;

/** How far along a line of sight a given height is reached, over the curve of the Earth. */
float reaches(float climb, float height){
  float b = EARTH*climb;
  return sqrt(b*b + 2.0*EARTH*height + height*height) - b;
}

/** How deep inside a cloud a place is, below 0 outside. \`parted\` thins the cloud, so the sun is never quite shut out. */
float insideAt(vec3 p, float height, float parted){
  p.xz -= WIND*uTime*DRIFT;
  float up = (height - BASE)/(TOP - BASE);
  float bank = dot(noises(p.xz*0.085 + 3.0, 0.45), vec2(0.5, 0.25));    // where the sky is crowded
  float tall = 0.30 + 0.70*smoothstep(-0.1, 0.5, bank);
  float edge = 0.475 + 0.45*smoothstep(tall*0.3, tall, up) + 0.30*smoothstep(0.10, 0.0, up);
  return textureLod(uBillows, p*vec3(0.13, 0.17, 0.13), 0.0).r + bank*0.34 - parted - edge;
}

/** Curls eaten out of the edges. */
float curled(float inside, vec3 p){
  p.xz -= WIND*uTime*DRIFT*1.3;
  float curls = textureLod(uBillows, p.zxy*0.71, 0.0).g;
  return clamp((inside - (1.0 - curls)*0.17)*9.0, 0.0, 1.0);
}

/** Light that heads on roughly the way it was going, as it does in cloud. */
float forwards(float c, float g){ return (1.0 - g*g)/pow(1.0 + g*g - 2.0*g*c, 1.5); }

/** Light from the cloud, and how much gets past it. Strides through clear air, and slows down inside a cloud. */
vec2 clouds(vec3 dir, float towardsSun, float angle, float backdrop){
  float from = reaches(dir.y, BASE), to = min(reaches(dir.y, TOP), from + REACH);
  float far = (to - from)/float(STRIDES), near = far/float(SLOWER), stride = far;
  float glow = 0.12*forwards(towardsSun, 0.72) + 0.50 + 0.45*max(-towardsSun, 0.0);
  float parted = 0.10*exp(-angle*angle*12.0);

  float light = 0.0, clear = 1.0, t = from + near*hash(gl_FragCoord.xy);
  int empty = 0;
  for (int i = 0; i < MOST_STEPS && t < to && clear > 0.02; i++, t += stride){
    vec3 p = dir*t;
    float height = p.y + dot(p.xz, p.xz)/(2.0*EARTH);
    float inside = insideAt(p, height, parted);
    if (stride == far && inside > -0.10){      // nearly at a cloud: go back and take it slowly
      t -= far;
      stride = near;
      empty = 0;
      continue;
    }
    if (inside <= 0.0){
      if (++empty > 2*SLOWER) stride = far;
      continue;
    }
    empty = 0;
    float dense = curled(inside, p);
    if (dense <= 0.0) continue;
    float shade = 0.0;
    for (float s = 0.12; s < 1.2; s *= 2.6) shade += clamp(insideAt(p + SUNLIGHT*s, height + SUNLIGHT.y*s, parted)*7.0, 0.0, 1.0)*s;
    float sun = 0.88*exp(-shade*3.4) + 0.12*exp(-shade*0.7);
    float lit = sun*glow*0.90 + 0.026 + 0.07*(height - BASE)/(TOP - BASE);
    float kept = exp(-dense*stride*THICKNESS), air = 1.0 - exp(-t*0.020);
    light += clear*(1.0 - kept)*mix(lit, backdrop, air);
    clear *= mix(kept, 1.0, air*0.3);
  }
  return vec2(light, clear);
}

/** Ice, very high up, combed out by the wind. */
float wisps(vec3 dir){
  vec2 p = dir.xz*reaches(dir.y, 9.0)*0.045 - WIND*uTime*DRIFT*0.03;
  p = vec2(dot(p, vec2(0.92, 0.39)), dot(p, vec2(-0.39, 0.92))*3.4);
  p += 0.5*vec2(noise(p*0.8), noise(p*0.8 + 9.0));
  float sum = noise(p*1.1)*0.5 + noise(p*vec2(2.1, 3.7) + 5.0)*0.28 + noise(p*vec2(4.0, 9.0) + 2.0)*0.16;
  return smoothstep(0.05, 0.75, sum)*smoothstep(0.01, 0.14, dir.y);
}

void main(){
  float turn = (vUv.x - 0.5)*TAU, climb = vUv.y*vUv.y*QUARTER;
  vec3 dir = vec3(sin(turn)*cos(climb), sin(climb), -cos(turn)*cos(climb));
  float towardsSun = dot(dir, SUNLIGHT), angle = acos(clamp(towardsSun, -1.0, 1.0));

  float light = 0.045 + 0.180*exp(-dir.y*6.0);                         // dusk, palest low down
  light += (0.16*exp(-angle*2.3) + 0.22*exp(-angle*9.0))*exp(-dir.y*1.8);
  float ice = wisps(dir);
  light += ice*(0.05 + 0.15*exp(-angle*2.6));

  vec2 cloud = clouds(dir, towardsSun, angle, light);
  fragColor = vec4(light*cloud.y + cloud.x, cloud.y*(1.0 - 0.4*ice), 0.0, 1.0);
}
`,E=`// The green tube, at full display resolution.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uPageHeight; // window height in CSS pixels

const float SHARPEN = 0.25;
const float EXPOSURE = 1.4;
const float SCAN_SPEED = 34.0; // CSS pixels a second

/** Black, then phosphor green, then mint and white where there is heat or the tube is overdriven. */
vec3 tube(vec2 signal){
  float level = 1.0 - exp(-1.9*signal.x), hot = 1.0 - exp(-1.1*signal.y);
  vec3 colour = vec3(0.02, 0.96, 0.36)*level + vec3(0.42, 0.04, 0.34)*smoothstep(0.75, 1.0, level);
  return mix(colour, vec3(0.80, 1.0, 0.92), smoothstep(0.05, 0.85, hot)*0.92);
}

/** The scene with its finest detail lifted, which also makes up for stretching it to the display. */
vec2 sharpened(vec2 uv){
  vec2 px = 1.0/uSceneSize;
  vec2 middle = texture(uScene, uv).rg;
  vec2 a = texture(uScene, uv + vec2(px.x, 0.0)).rg, b = texture(uScene, uv - vec2(px.x, 0.0)).rg;
  vec2 c = texture(uScene, uv + vec2(0.0, px.y)).rg, d = texture(uScene, uv - vec2(0.0, px.y)).rg;
  vec2 low = min(middle, min(min(a, b), min(c, d))), high = max(middle, max(max(a, b), max(c, d)));
  return clamp(middle + (middle*4.0 - a - b - c - d)*SHARPEN, low, high); // never beyond its neighbours, so no halos
}

void main(){
  vec2 signal = sharpened(vUv)*EXPOSURE + texture(uBloom, vUv).rg*0.22;

  // Scanlines three CSS pixels apart, creeping down. A bright line spreads and fills the gap.
  float page = (1.0 - vUv.y)*uPageHeight - uTime*SCAN_SPEED;
  float gap = smoothstep(0.28, 0.55, abs(fract(page/3.0) - 0.5));
  signal *= 1.0 - gap*mix(0.40, 0.14, clamp(signal.x, 0.0, 1.0));

  vec2 at = (vUv*2.0 - 1.0)*vec2(uAspect, 1.0);
  float corner = length(at)/length(vec2(uAspect, 1.0));       // 1 in the corners
  float shade = 1.0 - 0.80*smoothstep(0.50, 1.0, corner);     // the original's round mask
  float flicker = 0.97 + 0.03*sin(uTime*26.0)*hash(vec2(floor(uTime*12.0), 1.0));
  signal *= shade*flicker;
  signal.x *= signal.x/(signal.x + 0.035);   // a tube barely answers a weak beam, which keeps the blacks black

  vec3 colour = tube(signal) + vec3(0.004, 0.020, 0.011)*shade;
  colour += (hash(gl_FragCoord.xy + fract(uTime)*997.0) - 0.5)*vec3(0.010, 0.026, 0.016);
  fragColor = vec4(colour, 1.0);
}
`,D=`in vec2 vPatch;
in vec2 vBent;
in vec3 vSeen;
in float vHeight;
flat in float vSunlit;
out vec4 fragColor;            // brightness and heat
uniform sampler2DArray uRipples;
uniform sampler2D uHeavens;

const float SMOOTHEST = 0.0012;    // slope left over at the finest scale, squared
const vec2 TO_SUN = normalize(SUNLIGHT.xz);
const float HEAVENS_TEXEL = TAU/3072.0; // radians; the width is set in renderer.ts
const float SUN_SPREAD = 0.0012;   // the sun is a disc and not a point, which widens each glint

/** A net of thin threads, 1 along each. Where they are too fine for a pixel to follow, their average. */
float net(vec2 p, float layer, float pixel){
  vec2 n = abs(noises(p, layer));
  return mix(1.0 - min(n.x, n.y), 0.76, smoothstep(0.15, 0.7, pixel));
}

struct Water {
  vec2 slope;
  float rough;   // spread of the slopes too small to see, squared
  float foam;
};

/** Patches of wind that ruffle the water as they cross it. Around 1. */
float gust(vec2 place){
  vec2 p = downWind(place - WIND*uTime*7.0)*vec2(0.6, 1.0);
  return clamp(1.0 + 0.55*noises(p*0.011, 0.1).x + 0.45*noises(p*0.029, 0.3).y, 0.35, 1.7);
}

Water waterHere(){
  Swell swell = swellAt(vBent, dFdx(vBent), dFdy(vBent));
  Water water = Water(swell.slope, SMOOTHEST + swell.lost, 0.0);
  float ruffled = gust(vPatch);
  for (int i = 0; i < TABLES; i++){
    vec4 r = texture(uRipples, vec3(vPatch/PATCH[i], i));
    float strength = i == 0 ? 1.0 : ruffled;
    water.slope += r.xy*strength;
    water.rough += max(r.w - dot(r.xy, r.xy), 0.0)*strength*strength;   // ripples too small to see from here
    water.foam += r.z*strength;
  }
  return water;
}

/** The sun's image, broken into glints by the ripples. */
float glitter(vec3 normal, vec3 toEye, float rough){
  vec3 halfway = normalize(SUNLIGHT + toEye);
  float up = max(dot(normal, halfway), 1e-3), c2 = up*up;
  float spread = 2.0*rough + SUN_SPREAD;
  float fresnel = 0.02 + 0.98*pow(1.0 - max(dot(toEye, halfway), 0.0), 5.0);
  return exp((c2 - 1.0)/(c2*spread))/(spread*c2*c2)*fresnel;
}

/** A lacy net that closes up where there is most of it. Gives how much it covers, and its shading. */
vec2 foam(float amount, vec2 slope, float pixel){
  if (amount < 0.02) return vec2(0.0);
  vec2 p = vPatch + slope*0.4;
  p += 0.6*noises(p*0.8, 0.2);
  float wide = net(p*0.7, 0.4, pixel*0.7), fine = net(p*2.3, 0.6, pixel*2.3);
  float bubbles = 0.5 + 0.5*noises(p*11.0, 0.8).x*smoothstep(0.09, 0.02, pixel);
  float lace = wide*0.55 + fine*0.33 + bubbles*0.12;
  float edge = 1.03 - 0.42*min(amount, 1.0);
  return vec2(smoothstep(edge, edge + 0.20, lace)*0.95, 0.20 + 0.95*fine*fine*fine*(0.45 + 0.55*bubbles));
}

/** Old foam and bubbles, drawn out by the wind into long streaks. */
float streaks(vec2 place){
  vec2 p = downWind(place);
  p.y += 3.0*noises(place*0.03, 0.7).x;
  float lines = noises(p*vec2(0.014, 0.10), 0.5).x + 0.6*noises(p*vec2(0.04, 0.27), 0.9).y;
  return smoothstep(0.10, 1.1, lines);
}

/** The sky seen in the water, blurred by how rough it is. */
float reflected(vec3 toEye, vec3 normal, float sigma){
  vec3 bounced = reflect(-toEye, normal);
  bounced.y = abs(bounced.y) + sigma*0.35;
  return textureLod(uHeavens, heavensAt(normalize(bounced)), clamp(log2(sigma/HEAVENS_TEXEL), 0.0, 8.0)).r*1.45;
}

/** How much of what is seen is reflection. Rough water shows less of it at a glancing angle. */
float mirror(float facing, float sigma){
  return 0.02 + 0.98*pow(1.0 - facing, 5.0*exp(-2.69*sigma))/(1.0 + 22.7*pow(sigma, 1.5));
}

/** The water's own light: darker in the troughs, and glowing where the sun shines through a crest. */
float body(vec2 slope, float raised, float into, float facing){
  float leaning = -dot(slope, TO_SUN);   // above 0 on slopes that face the sun
  float through = raised*raised*into*into*clamp(0.5 + leaning*1.6, 0.0, 1.0)*(0.25 + 0.75*facing)*vSunlit;
  return (0.036 + 0.085*raised)*clamp(1.0 + leaning*1.5, 0.35, 2.2) + 0.42*through;
}

/** Sea mist, thicker further off and in drifting banks, taking its light from the sky behind it. */
vec2 misted(vec2 seen, float away){
  float banks = 1.0 + 0.6*noises((vPatch - WIND*uTime*3.0)*0.0035, 0.15).x;
  float haze = 1.0 - exp(-max(away - 60.0, 0.0)*0.00034*banks);
  float behind = textureLod(uHeavens, heavensAt(normalize(vec3(vSeen.x, 0.0, vSeen.z))), 6.0).r;
  return mix(seen, vec2(behind*0.85, 0.0), haze);
}

void main(){
  Water water = waterHere();
  float away = length(vSeen);
  float pixel = sqrt(length(dFdx(vPatch))*length(dFdy(vPatch)));   // metres of water across a pixel, typically
  vec3 toEye = -vSeen/away;
  vec3 normal = normalize(vec3(-water.slope.x, 1.0, -water.slope.y));
  float facing = max(dot(normal, toEye), 0.02), sigma = sqrt(water.rough), sunward = dot(normal, SUNLIGHT);
  float raised = smoothstep(-2.6, 3.2, vHeight);
  float into = max(-dot(toEye.xz, TO_SUN), 0.0);    // looking towards the sun

  float light = mix(body(water.slope, raised, into, facing), reflected(toEye, normal, sigma), mirror(facing, sigma));
  float shine = glitter(normal, toEye, water.rough)*0.24*vSunlit*smoothstep(-0.02, 0.10, sunward);
  vec2 seen = vec2(light, 0.0) + shine*vec2(1.0, 0.55);

  // Foam catches the sun side-on, and the sky from above.
  float lit = 0.38 + 0.26*raised + 0.55*vSunlit*clamp(sunward*2.2 + 0.25*into, 0.0, 1.0);
  float fresh = water.foam*(0.5 + 0.9*raised), old = 0.45*streaks(vPatch + water.slope)*smoothstep(1.5, 0.4, pixel);
  vec2 froth = foam(fresh + old, water.slope, pixel);
  seen = mix(seen, vec2(1.0, 0.12)*lit*froth.y, froth.x);

  fragColor = vec4(misted(seen, away), 0.0, 1.0);
}
`,O=`// Ribbons across the view, each a little further off than the last, so that triangles are a few pixels
// wide wherever the camera is. Nothing is stored; each point is worked out from its number.
uniform sampler2DArray uMovement;
uniform sampler2D uHeavens;
uniform float uRows;
uniform float uColumns;
out vec2 vPatch;     // where this water lies when the sea is still, which is where its ripples are looked up
out vec2 vBent;      // the same for the long waves
out vec3 vSeen;      // where it is now, from the eye
out float vHeight;
flat out float vSunlit; // how much of the sun the clouds let through

const float FURTHEST = 20000.0;
const float CREST = 5.0;       // no wave stands higher

void main(){
  float row = (float(gl_InstanceID) + float(gl_VertexID & 1))/uRows;
  float column = float(gl_VertexID >> 1)/uColumns*2.0 - 1.0;

  // Depths at which the sea meets the bottom and the top of the picture.
  float down = -uForward.y, level = length(uForward.xz);
  float nearest = max(uEye.y - CREST, 1.0)/(down + level/uFocal);
  float topDown = down - level/uFocal;   // zero or less when the horizon is in view
  float furthest = min(FURTHEST, (uEye.y + CREST)/max(topDown, 1e-4));
  float ratio = furthest/nearest;
  float depth = nearest*pow(ratio, row);

  vec2 ahead = uForward.xz/level, side = uRight.xz;
  float halfWidth = depth*uAspect/uFocal*1.06 + CREST;
  vec2 fromEye = ahead*(depth - uEye.y*down)/level + side*column*halfWidth;
  vec2 along = ahead*depth*log(ratio)/uRows/level, across = side*halfWidth*2.0/uColumns;
  vec2 place = uEye.xz + fromEye;

  float gap = length(along);
  vBent = bend(place);
  vec3 moved = texture(uMovement, vec3(place/PATCH[0], 0)).grb*(1.0 - smoothstep(3.0, 14.0, gap))
             + texture(uMovement, vec3(place/PATCH[1], 1)).grb*(1.0 - smoothstep(0.25, 1.0, gap));
  moved.y += swellAt(vBent, across, along).height;

  vPatch = place;
  vHeight = moved.y;
  vSeen = vec3(fromEye.x, -uEye.y, fromEye.y) + moved;
  vSunlit = 0.35 + 0.65*smoothstep(0.05, 0.6, textureLod(uHeavens, heavensAt(SUNLIGHT), 5.0).g);
  gl_Position = project(vSeen);
}
`,k=`// The sharp part of the sky, sun, shafts and stars, over the soft part.
in vec3 vDir;
out vec4 fragColor;
uniform sampler2D uHeavens;

const float SUN_SIZE = 0.085; // radius, in radians
const int SHAFT_STEPS = 12;

/** A disc with a darker edge, mottled and spotted, shivering where it is seen through the air low down. */
vec2 sun(vec3 dir){
  vec3 side = normalize(cross(SUN, vec3(0.0, 1.0, 0.0))), top = cross(side, SUN);
  vec2 at = vec2(dot(dir, side), dot(dir, top))/SUN_SIZE;
  float low = exp(-dir.y*22.0);
  at.x += 0.030*low*noise(vec2(dir.y*260.0, uTime*0.7));
  float r = length(at), soft = fwidth(r);
  if (r > 1.0 + soft || dot(dir, SUN) < 0.0) return vec2(0.0);
  float edge = sqrt(max(1.0 - r*r, 0.0));
  vec2 map = at/(0.55 + 0.45*edge);
  float mottle = noise(map*9.0 + uTime*0.02)*0.09 + noise(map*24.0 - uTime*0.03)*0.07 + noise(map*52.0)*0.035;
  float spot = smoothstep(0.62, 0.78, noise(map*4.6 + 5.1)*0.8 + noise(map*13.0)*0.25);
  float bright = (0.42 + 0.58*edge + mottle)*(1.0 - 0.55*spot)*(1.0 - 0.35*low);
  return vec2(1.5, 0.95)*bright*bright*smoothstep(1.0 + soft, 1.0 - soft, r);
}

/** Light let through between the clouds on the way from the sun to here. */
float shafts(vec3 dir){
  float angle = acos(clamp(dot(dir, SUNLIGHT), -1.0, 1.0));
  float strength = 0.30*exp(-angle*3.0);
  if (strength < 0.01) return 0.0;
  float sum = 0.0, start = hash(gl_FragCoord.xy + fract(uTime)*61.0);
  for (int i = 0; i < SHAFT_STEPS; i++){
    float part = (float(i) + start)/float(SHAFT_STEPS);
    sum += textureLod(uHeavens, heavensAt(normalize(mix(SUNLIGHT, dir, part*0.85))), 2.0).g;
  }
  float open = sum/float(SHAFT_STEPS);
  return strength*open*open;
}

/** At most one star to each square of a grid. */
float stars(vec2 at){
  vec2 cell = floor(at);
  vec3 r = vec3(hash(cell), hash(cell + 31.0), hash(cell + 57.0));
  float away = length(at - cell - 0.2 - 0.6*r.xy), pixel = max(fwidth(at.y), 1e-4);
  float twinkle = 0.75 + 0.25*sin(uTime*(1.5 + 4.0*r.x) + r.y*TAU);
  return step(0.62, fract(r.z*7.31))*(0.15 + 2.5*pow(r.z, 12.0))*twinkle*smoothstep(pixel*1.7, 0.0, away);
}

void main(){
  vec3 dir = normalize(vDir);
  vec2 soft = textureLod(uHeavens, heavensAt(dir), 0.0).rg;
  vec2 at = vec2(atan(dir.x, -dir.z)*cos(asin(dir.y)), dir.y)*60.0;
  float night = smoothstep(0.10, 0.45, dir.y)*smoothstep(0.75, -0.2, dot(dir, SUN));
  vec2 far = sun(dir) + stars(at)*night*vec2(1.0, 0.4);
  fragColor = vec4(vec2(soft.r + shafts(dir), 0.0) + far*soft.g, 0.0, 1.0);
}
`,A=`// Fills the screen, behind everything.
out vec3 vDir;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vDir = uForward*uFocal + uRight*p.x*uAspect + uUp*p.y;
  gl_Position = vec4(p, 1.0, 1.0);
}
`,j=`in vec2 vOn;
in float vLight;
flat in float vSeed;
out vec4 fragColor;
void main(){
  float wisp = 0.65 + 0.5*noises(vOn*vec2(1.8, 3.0) + vSeed*3.7, 0.25).x + 0.25*noises(vOn*vec2(6.0, 9.0) + vSeed, 0.75).y;
  float puff = smoothstep(1.0, 0.0, length(vOn))*clamp(wisp, 0.0, 1.0);
  fragColor = vec4(vec2(1.0, 0.15)*puff*vLight, 0.0, 1.0);
}
`,M=`// Puffs of spray torn off crests that are foaming, and carried down the wind. Each keeps starting from a new place.
uniform sampler2DArray uMovement;
uniform sampler2DArray uRipples;
out vec2 vOn;
out float vLight;
flat out float vSeed;

const float FIELD = 340.0;         // the square of sea they come from, around the middle of the orbit
const float WIND_SPEED = 9.0;
const float CALM = 0.35;           // less foam than this throws up nothing

void main(){
  float id = float(gl_InstanceID);
  vec3 r = hash3(id);
  float life = mix(0.6, 1.5, r.z), clock = uTime/life + r.x*17.0;
  float age = fract(clock)*life;
  vec3 s = hash3(id + 0.37*mod(floor(clock), 977.0) + 5000.0);
  vec2 home = (s.xy - 0.5)*FIELD;

  float foam = textureLod(uRipples, vec3(home/PATCH[0], 0), 1.0).b;
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);   // off the screen, where most of them stay
  if (foam < CALM) return;
  float height = swellAt(bend(home), vec2(0.0), vec2(0.0)).height;
  vec3 place = vec3(home.x, height, home.y) + textureLod(uMovement, vec3(home/PATCH[0], 0), 0.0).grb;
  float torn = smoothstep(CALM, 0.8, foam)*smoothstep(-0.5, 1.5, place.y);

  place.xz += WIND*WIND_SPEED*(0.5 + 0.7*r.y)*age;
  place.y += 0.2 + (1.4*s.z + 0.3)*age - 0.9*age*age;
  vec3 seen = place - uEye;

  vOn = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2.0 - 1.0;
  vSeed = r.x*NOISE_CELLS;
  float size = mix(0.25, 1.0, r.y*r.y)*(0.5 + 1.3*age/life);
  float into = max(dot(normalize(seen), SUNLIGHT), 0.0);    // spray glows with the sun behind it
  vLight = torn*sin(age/life*QUARTER*2.0)*(0.10 + 0.65*pow(into, 6.0));
  if (vLight > 0.003) gl_Position = project(seen + (uRight*vOn.x*1.7 + uUp*vOn.y*0.8)*size);
}
`,N=`// What the sea and its spray share. Joined to the front of their shaders in renderer.ts.

// The eight long waves of the original piece: closeness in x and z, speed, and place in the cycle.
const int SWELLS = 8;
const vec4 SWELL[SWELLS] = vec4[](
  vec4( 0.08, 0.00,  0.90, 0.00), vec4(0.00, 0.13,  1.30, 0.50), vec4(0.10, 0.08, 1.70, 1.20), vec4( 0.20, -0.14, 2.30, 2.10),
  vec4( 0.00, 0.40,  3.10, 0.30), vec4(0.30, 0.15, -2.50, 1.80), vec4(0.60, 0.50, 4.00, 0.70), vec4(-0.40,  0.90, 3.50, 2.40));
const float SWELL_HEIGHT[SWELLS] = float[](1.20, 0.70, 0.50, 0.30, 0.15, 0.20, 0.08, 0.05);

/** Bends the long waves a little, so that their crests are not ruler-straight. */
vec2 bend(vec2 place){
  return place + 12.0*noises(place*0.013, 0.35) + 55.0*noises(place*0.003, 0.65);
}

struct Swell {
  float height;
  vec2 slope;
  float lost;   // squared slope of the waves left out
};

/** \`across\` and \`along\` are the steps to the next point drawn. Waves too short to be followed at that spacing are left out. */
Swell swellAt(vec2 bent, vec2 across, vec2 along){
  Swell sum = Swell(0.0, vec2(0.0), 0.0);
  for (int i = 0; i < SWELLS; i++){
    vec2 k = SWELL[i].xy;
    float shown = smoothstep(1.4, 0.35, length(vec2(dot(k, across), dot(k, along))));
    float phase = dot(k, bent) + SWELL[i].z*uTime + SWELL[i].w;
    sum.height += shown*SWELL_HEIGHT[i]*sin(phase);
    vec2 steepest = k*SWELL_HEIGHT[i];
    sum.slope += shown*steepest*cos(phase);
    sum.lost += (1.0 - shown*shown)*dot(steepest, steepest)*0.5;
  }
  return sum;
}
`,P=`// Moves every wave on to the present moment. Deep-water waves travel faster the longer they are.
uniform sampler2DArray uSpectrum;
layout(location = 0) out vec4 table0;
layout(location = 1) out vec4 table1;
layout(location = 2) out vec4 table2;

const float GRAVITY = 9.81;
const float TENSION = 1.0/(370.0*370.0); // what drives the smallest ripples

vec2 times(vec2 a, vec2 b){ return vec2(a.x*b.x - a.y*b.y, a.x*b.y + a.y*b.x); }

vec4 wave(int table){
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec2 k = waveNumber(at, table);
  float n = max(length(k), 1e-4);
  float turn = sqrt(GRAVITY*n*(1.0 + n*n*TENSION))*uTime;
  vec2 phase = vec2(cos(turn), -sin(turn)); // minus, so that waves run with the wind and not into it
  vec4 start = texelFetch(uSpectrum, ivec3(at, table), 0);
  vec2 height = times(start.xy, phase) + times(start.zw, vec2(phase.x, -phase.y));
  // Water also moves sideways, towards the crests, which sharpens them. The transform handles two real
  // pictures at once, so height and x share the first pair of numbers.
  return vec4(height*(1.0 - k.x/n), vec2(-height.y, height.x)*k.y/n);
}

void main(){
  table0 = wave(0);
  table1 = wave(1);
  table2 = wave(2);
}
`,F=`// One step of an inverse fast Fourier transform (Stockham's), along rows or columns.
uniform sampler2DArray uSource;
uniform float uSpan;    // 2, 4, 8 ... up to the width of the table
uniform float uUpright; // 1 for columns
layout(location = 0) out vec4 table0;
layout(location = 1) out vec4 table1;
layout(location = 2) out vec4 table2;

void main(){
  ivec2 at = ivec2(gl_FragCoord.xy);
  bool upright = uUpright > 0.5;
  int index = upright ? at.y : at.x, span = int(uSpan), reach = span/2;
  int first = index/span*reach + index % reach, second = first + TABLE_SIZE/2;
  ivec2 a = upright ? ivec2(at.x, first) : ivec2(first, at.y);
  ivec2 b = upright ? ivec2(at.x, second) : ivec2(second, at.y);
  float turn = TAU*float(index % span)/uSpan;
  vec2 t = vec2(cos(turn), sin(turn));

  vec4 sums[TABLES];
  for (int i = 0; i < TABLES; i++){
    vec4 v = texelFetch(uSource, ivec3(b, i), 0);
    sums[i] = texelFetch(uSource, ivec3(a, i), 0) + t.x*v + t.y*vec4(-v.y, v.x, -v.w, v.z);
  }
  table0 = sums[0];
  table1 = sums[1];
  table2 = sums[2];
}
`,I=`// Run once: how strong each wave is, and where in its cycle it starts.
layout(location = 0) out vec4 table0;
layout(location = 1) out vec4 table1;
layout(location = 2) out vec4 table2;

const float LONGEST = 34.0;       // metres; the wind raises little beyond this, where the swells take over
const float STRENGTH = 0.0105;
const float FIRST_WAVE = 6.0;     // each table starts here, where the one before it stops
const float LAST_WAVE = 64.0;

vec2 gaussian(vec2 seed){
  float size = sqrt(-2.0*log(max(hash(seed), 1e-5))), turn = TAU*hash(seed + 71.7);
  return size*vec2(cos(turn), sin(turn));
}

float strength(vec2 k, int table){
  float n = length(k);
  float perWave = TAU/PATCH[table];
  float from = table == 0 ? 0.5*perWave : FIRST_WAVE*perWave;
  float to = table == TABLES - 1 ? LAST_WAVE*perWave : FIRST_WAVE*TAU/PATCH[table + 1];
  if (n < from || n >= to) return 0.0;
  float along = dot(k/n, WIND);
  float spread = mix(0.12, 1.0, along*along)*(along < 0.0 ? 0.35 : 1.0); // some waves run back against the wind
  float peak = TAU/LONGEST;
  return sqrt(STRENGTH*spread*exp(-peak*peak/(n*n))/(n*n*n*n)*0.25)*perWave;
}

vec4 wave(int table){
  ivec2 at = ivec2(gl_FragCoord.xy), opposite = (TABLE_SIZE - at) % TABLE_SIZE;
  vec2 k = waveNumber(at, table);
  float seed = float(table)*311.0 + 17.0;
  vec2 mine = gaussian(vec2(at) + seed)*strength(k, table);
  vec2 other = gaussian(vec2(opposite) + seed)*strength(-k, table);
  return vec4(mine, other.x, -other.y);
}

void main(){
  table0 = wave(0);
  table1 = wave(1);
  table2 = wave(2);
}
`,ne=`// Slopes and foam, from how the water has moved.
uniform sampler2DArray uMovement;
uniform sampler2DArray uBefore;
uniform float uStep;
layout(location = 0) out vec4 table0;
layout(location = 1) out vec4 table1;
layout(location = 2) out vec4 table2;

const float FOAM_LIFE = 1.6;                    // seconds for foam to thin to a third
const float BREAKS_AT[TABLES] = float[](0.81, 0.58, 0.0); // how far water must be squeezed before it breaks

vec3 moved(ivec2 at, int table){ return texelFetch(uMovement, ivec3((at + TABLE_SIZE) % TABLE_SIZE, table), 0).grb; }

vec4 ripple(int table){
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec3 acrossX = moved(at + ivec2(1, 0), table) - moved(at - ivec2(1, 0), table);
  vec3 acrossZ = moved(at + ivec2(0, 1), table) - moved(at - ivec2(0, 1), table);
  float gap = 2.0*PATCH[table]/float(TABLE_SIZE);
  vec2 stretch = max(1.0 + vec2(acrossX.x, acrossZ.z)/gap, 0.25);
  vec2 slope = vec2(acrossX.y, acrossZ.y)/gap/stretch;
  float room = stretch.x*stretch.y - acrossX.z*acrossZ.x/(gap*gap);   // below 1 where water is squeezed together
  float fresh = smoothstep(BREAKS_AT[table], BREAKS_AT[table] - 0.35, room);
  float old = texelFetch(uBefore, ivec3(at, table), 0).b*exp(-uStep/FOAM_LIFE);
  return vec4(slope, max(fresh, old), dot(slope, slope));
}

void main(){
  table0 = ripple(0);
  table1 = ripple(1);
  table2 = ripple(2);
}
`,L=256,R=3,z=4,B=class{draw;passes;spectrum;moved;ripples;constructor(e){this.draw=e;let{gl:t}=e,n=(e,n=!1)=>u(t,{channels:4,w:L,h:L,layers:R,wrap:e,mipmaps:n});this.passes={evolve:e.pass(P),fourier:e.pass(F),ripple:e.pass(ne)},this.spectrum=n(t.CLAMP_TO_EDGE),this.moved=new m(()=>n(t.REPEAT)),this.ripples=new m(()=>this.sharpAtAnAngle(n(t.REPEAT,!0)));let r=e.pass(I);e.fill(r,this.spectrum,{}),t.deleteProgram(r.handle)}get movement(){return this.moved.latest}get detail(){return this.ripples.latest}advance(e){let{draw:t,moved:n,ripples:r,passes:i}=this;n.advance(e=>t.fill(i.evolve,e,{uSpectrum:this.spectrum}));for(let e of[0,1])for(let r=2;r<=L;r*=2)n.advance((n,a)=>t.fill(i.fourier,n,{uSource:a},{uSpan:r,uUpright:e}));r.advance((r,a)=>{t.fill(i.ripple,r,{uMovement:n.latest,uBefore:a},{uStep:e}),t.shrinkCopies(r)})}sharpAtAnAngle(e){let{gl:t}=this.draw,n=t.getExtension(`EXT_texture_filter_anisotropic`);return n&&(t.bindTexture(e.kind,e.tex),t.texParameterf(e.kind,n.TEXTURE_MAX_ANISOTROPY_EXT,z)),e}},V=1/Math.tan(27.5*Math.PI/180),H=4,U={w:3072,h:768},W=64,G=340,K=200,q=12e3,J=6,Y=.72,X=.8,Z=20,re=class{gl;draw;waves;billows;heavens;passes;targets=null;frame=0;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,Z*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW);let t=this.draw=new C(e);this.waves=new B(t),this.billows=function(e){let{gl:t}=e,n=t.TEXTURE_3D,r=t.createTexture();t.bindTexture(n,r),t.texStorage3D(n,Math.log2(x)+1,t.RGBA8,x,x,x),t.texParameteri(n,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR);let i=e.pass(te),a=t.createFramebuffer();for(let n=0;n<x;n++)t.bindFramebuffer(t.FRAMEBUFFER,a),t.framebufferTextureLayer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,r,0,n),e.fill(i,{fb:a,w:x,h:x},{},{uDepth:(n+.5)/x});t.deleteFramebuffer(a),t.deleteProgram(i.handle);let o={tex:r,kind:n};return e.shrinkCopies(o),o}(t),this.heavens=u(e,{channels:2,...U,wrap:e.REPEAT,wrapUp:e.CLAMP_TO_EDGE,mipmaps:!0}),this.passes={heavens:t.pass(T),sea:l(e,N+O,N+D),sky:l(e,A,k),spindrift:l(e,N+M,j),bloom:t.pass(w),present:t.pass(E)}}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let a=e=>u(this.gl,{channels:2,w:Math.max(1,r>>e),h:Math.max(1,i>>e)});this.targets={canvas:function(e,t,n,r){let i=e.getInternalformatParameter(e.RENDERBUFFER,e.RG16F,e.SAMPLES),a=Math.min(r,i?.[0]??0),o=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,o);let s=(r,i)=>{let o=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,o),e.renderbufferStorageMultisample(e.RENDERBUFFER,a,i,t,n),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,o),o},c=[s(e.COLOR_ATTACHMENT0,e.RG16F),s(e.DEPTH_ATTACHMENT,e.DEPTH_COMPONENT24)];return p(e),{fb:o,w:t,h:n,buffers:c}}(this.gl,r,i,H),scene:a(0),bloom:Array.from({length:J},(e,t)=>a(t+1))}}render(e,t,n,r){this.targets&&(this.writeFrameBlock(e,n,this.targets.scene),this.waves.advance(t),this.drawHeavens(),this.drawScene(this.targets,r),this.drawBloom(this.targets),this.present(this.targets),this.frame++)}writeFrameBlock(e,{eye:t,right:n,up:r,forward:i},{w:a,h:o}){this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,new Float32Array([...n,e,...r,a/o,...i,V,...t,0,a,o,0,0]))}drawHeavens(){let{gl:e,draw:t,billows:n,heavens:r,passes:i,frame:a}=this,o=a%W;if(a>0){let t=r.w/W;e.enable(e.SCISSOR_TEST),e.scissor(o*t,0,t,r.h)}t.fill(i.heavens,r,{uBillows:n}),e.disable(e.SCISSOR_TEST),o===0&&t.shrinkCopies(r)}drawScene({canvas:e,scene:t},n){let{gl:r,draw:i,billows:a,heavens:o,passes:s,waves:c}=this,l={uMovement:c.movement,uRipples:c.detail,uBillows:a},u=Math.round(G*n);i.into(e),r.clear(r.DEPTH_BUFFER_BIT),i.inDepth(()=>{i.strips(s.sea,402,u,{...l,uHeavens:o},{uRows:u,uColumns:K}),i.strips(s.sky,3,1,{uHeavens:o}),i.adding(()=>i.strips(s.spindrift,4,Math.round(q*n),l))}),this.resolve(e,t)}resolve({fb:e,w:t,h:n},r){let{gl:i}=this;i.bindFramebuffer(i.READ_FRAMEBUFFER,e),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,r.fb),i.blitFramebuffer(0,0,t,n,0,0,t,n,i.COLOR_BUFFER_BIT,i.NEAREST),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[i.COLOR_ATTACHMENT0,i.DEPTH_ATTACHMENT])}drawBloom({scene:e,bloom:t}){let{draw:n,passes:{bloom:r}}=this;t.forEach((i,a)=>n.fill(r,i,{uSource:a===0?e:t[a-1]},{uThreshold:a===0?X:0,uGain:1})),n.adding(()=>{for(let e=t.length-1;e>0;e--)n.fill(r,t[e-1],{uSource:t[e]},{uThreshold:0,uGain:Y})})}present({scene:e,bloom:t}){this.draw.fill(this.passes.present,null,{uScene:e,uBloom:t[0]},{uPageHeight:window.innerHeight})}freeTargets(){if(!this.targets)return;let{canvas:e,scene:t,bloom:n}=this.targets;f(this.gl,e);for(let e of[t,...n])d(this.gl,e);this.targets=null}};function ie(e,t,n){let r=new ee,i=new o(e),a=matchMedia(`(prefers-reduced-motion: reduce)`),s=0,c=performance.now(),l=()=>{if(t.isContextLost())return;let o=performance.now(),u=o-c,d=Math.min(u,50)/1e3,f=d*(a.matches?.15:1);c=o,s+=f,r.record(u),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),n.resize(e.width,e.height,r.sceneScale(e.width,e.height)),n.render(s,f,i.advance(d,s),r.detail),requestAnimationFrame(l)};l()}function Q(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var e=document.getElementById(`canvas`);if(!(e instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)Q(`This piece needs WebGL2 with half-float textures.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{ie(e,t,new re(t))}catch(e){if(t.isContextLost())return;console.error(e),Q(`This graphics chip could not run the piece.`)}}})(e);