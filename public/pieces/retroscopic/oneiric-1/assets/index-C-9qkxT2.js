(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var $=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],t=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],n=(e,n)=>$(e,t(n,-1)),r=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],i=e=>t(e,1/Math.hypot(...e)),a=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],o=2.5;function s({eye:e,axes:[n,a,s],field:c},[l,u],d){let f=i($(s,$(t(n,l*d*c),t(a,u*c)))),p=-r(e,f),m=r(e,e)-p*p;return $(e,t(f,p-Math.sqrt(Math.max(o*o-m,0))))}var c=`// Shared by every shader. The order of this block must match writeFrameBlock in renderer.ts.
const int FOLDS = 6;          // these three must match pose.ts
const int MOONS = 3;
const int TRAIL_POINTS = 16;
const int MAX_RIPPLES = 8;    // this and RIPPLE_LIFE must match visitor.ts
const float RIPPLE_LIFE = 5.5; // seconds that a click gives light
const float SHAKING = 3.0;     // seconds that it shakes the shape
const float GRAIN_SIZE = 32.0; // must match renderer.ts

layout(std140) uniform Frame {
  mat3 uView;       // turns view directions into world directions
  mat3 uLastView;   // the same, one frame ago
  vec3 uEye;
  float uTime;      // seconds
  vec3 uLastEye;
  float uFrame;     // 0 to 255, repeating
  vec2 uSceneSize;  // pixels
  vec2 uJitter;     // where in its cell this frame samples, in uv units
  float uLens;      // half the height of the picture, at a distance of one
  float uHasHistory; // 0 on the first frame after a change of size
  float uWake;      // 0 to 1: how awake the sculpture is
  float uRippleCount;
  vec3 uKey;        // where the main light is
  float uBeat;      // brightness of the heart
  vec3 uCursor;     // the place in the world under the pointer
  float uStir;      // how fast the pointer is moving
  vec4 uRipples[MAX_RIPPLES];     // place, age
  mat3 uFoldTurn[FOLDS];          // turns and enlarges
  vec4 uFoldSize[FOLDS];          // offset, octahedron, ring, scale so far
  mat3 uMoonTurn[MOONS];
  vec4 uMoon[MOONS];              // place, size
  vec4 uMoonStep[MOONS];          // how far each has moved since the last frame
  vec4 uTrail[MOONS*TRAIL_POINTS]; // where each moon has been, newest first
};

const float TAU = 6.2831853;
const float FAR = 60.0; // the depth given to the sky
const vec3 ROOM = vec3(4.4, 3.0, 4.4); // half the size of the space the two blocks cover

/** Screen position (0 to 1) to a view ray, and back. */
vec3 viewRay(vec2 uv){ return vec3((uv*2.0 - 1.0)*vec2(uSceneSize.x/uSceneSize.y, 1.0)*uLens, 1.0); }
vec2 project(vec3 view){ return view.xy/(view.z*uLens)*vec2(uSceneSize.y/uSceneSize.x, 1.0)*0.5 + 0.5; }

/** How wide one scene pixel is at a distance of one. */
float pixelAngle(){ return 2.0*uLens/uSceneSize.y; }

/** Light is carried between frames squeezed into 0 to 1, so that one very bright sample cannot flicker. */
vec2 squeeze(vec2 light){ return light/(1.0 + light); }
vec2 unsqueeze(vec2 light){ return light/max(1.0 - light, 0.02); }

float hash(vec3 p){
  p = fract(p*0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y)*p.z);
}
vec3 hash3(float n){ return vec3(hash(vec3(n, 1.7, 4.1)), hash(vec3(n, 8.3, 2.9)), hash(vec3(n, 5.5, 9.2))); }

/** Whether any click is still shaking the shape. The newest is last. */
bool shaken(){ return uRippleCount > 0.0 && uRipples[int(uRippleCount) - 1].w < SHAKING; }

/** How brightly a click still shows. */
float strength(float age){ return max(1.0 - age/RIPPLE_LIFE, 0.0); }
`;function l(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler3D;
${c}
#line 1
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??``;throw e.deleteShader(r),Error(`Shader compile failed: ${t}`)}return r}function u(e,t,n){let r=[l(e,e.VERTEX_SHADER,t),l(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(i)}`);let a=e.getUniformBlockIndex(i,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(i,a,0);let o={},s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(o[n]=r)}return{handle:i,uniforms:o}}function d(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}function f(e,t,n,r,i){let a=p(e,e.TEXTURE_3D,e.CLAMP_TO_EDGE);e.texStorage3D(e.TEXTURE_3D,1,t===1?e.R16F:e.RG16F,n,r,i);let o=Array.from({length:8},(t,n)=>e.COLOR_ATTACHMENT0+n),s=Array.from({length:i/8},(t,i)=>{let s=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,s),o.forEach((t,n)=>e.framebufferTextureLayer(e.FRAMEBUFFER,t,a.tex,0,i*8+n)),e.drawBuffers(o),m(e),{fb:s,w:n,h:r}});return{...a,slabs:s}}function p(e,t,n){let r=e.createTexture();return e.bindTexture(t,r),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(t,e.TEXTURE_WRAP_S,n),e.texParameteri(t,e.TEXTURE_WRAP_T,n),e.texParameteri(t,e.TEXTURE_WRAP_R,n),{tex:r,kind:t}}function m(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}var h=[1,1,.95,.85,.72,.62],g=[.2822,.9407,.1881];function _(e,t,n){let r=Math.cos(e)*n,i=Math.sin(e)*n,a=Math.cos(t),o=Math.sin(t);return[[r,i*a,i*o],[-i,r*a,r*o],[0,-o*n,a*n]]}function v(e,t){let n=t*.18+e*2*Math.PI/3;return[Math.cos(n)*3.55,Math.sin(n*1.3)*1.6+Math.sin(t*.1+e)*.6,Math.sin(n)*3.55]}function y([e,t,n],r){let i=Math.sin(r),a=Math.cos(r),o=1-a;return[[o*e*e+a,o*e*t-n*i,o*n*e+t*i],[o*e*t+n*i,o*t*t+a,o*t*n-e*i],[o*n*e-t*i,o*t*n+e*i,o*n*n+a]]}var b=2e6,x=[1,.85,.7,.55,.42],S=18.5,C=60,w=8,T=.92,E=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(b/(e*t)))*x[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<C))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=S?this.recover():(this.smoothWindows=0,this.step<x.length-1?this.step++:(t>this.fullDetailMs*T&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<w||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},ee=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,te=class{gl;noVertices;constructor(e){this.gl=e,this.noVertices=e.createVertexArray()}pass(e){return u(this.gl,ee,e)}fill(e,t,n,r={}){let{gl:i}=this;i.bindFramebuffer(i.FRAMEBUFFER,t?.fb??null),i.viewport(0,0,t?.w??i.canvas.width,t?.h??i.canvas.height),this.use(e,n,r),i.drawArrays(i.TRIANGLES,0,3)}points(e,t,n){this.use(e,n,{}),this.gl.drawArrays(this.gl.POINTS,0,t)}adding(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),e(),t.disable(t.BLEND)}use(e,t,n){let{gl:r}=this;r.useProgram(e.handle),r.bindVertexArray(this.noVertices),Object.entries(t).forEach(([t,{tex:n,kind:i}],a)=>{r.activeTexture(r.TEXTURE0+a),r.bindTexture(i,n),r.uniform1i(e.uniforms[t],a)});for(let[t,i]of Object.entries(n))r.uniform1f(e.uniforms[t],i)}},ne=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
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
`,re=`// Lays down the finished sculpture at its true brightness, ready for the stars and specks to be added on top.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uPicture;
void main(){ fragColor = vec4(unsqueeze(texture(uPicture, vUv).rg), 0.0, 1.0); }
`,D=`// The block of distances: how far each place is from the sculpture.
vec4 valueAt(vec3 place){ return vec4(sculpture(place).d); }
`,O=`// The block of light: what reaches each place from the main light and from the heart.
const float CHAMBER = 1.75;

vec4 valueAt(vec3 place){
  if (roughDistance(place) < -0.12) return vec4(0.0);
  // The heart lights the chamber around it, so outside, its light seems to come from just within the walls.
  float away = length(place);
  float heart = away > CHAMBER ? passage(place, place*CHAMBER/away, 0.06, 0.07, 14) : 1.0;
  heart *= uBeat/(0.3 + away*away*0.6);
  vec3 toEdge = 1.0 - abs(place)/ROOM;
  heart *= smoothstep(0.0, 0.3, min(toEdge.x, min(toEdge.y, toEdge.z))); // so that the glow has no visible box around it
  return vec4(passage(place, uKey, 0.06, 0.08, 14), heart, 0.0, 0.0);
}
`,k=`// Quick answers read from the two blocks: how far the sculpture is, and how much light is in the air.
uniform sampler3D uField;
uniform sampler3D uGlow;

/** The blocks are stacked in layers from bottom to top. */
vec3 inRoom(vec3 p){ return (p/ROOM*0.5 + 0.5).xzy; }

float roughDistance(vec3 p){ return textureLod(uField, inRoom(p), 0.0).r; }

/** x is the main light, y the light of the heart. */
vec2 airLight(vec3 p){ return textureLod(uGlow, inRoom(p), 0.0).rg; }

/** Where a ray enters and leaves the room. */
vec2 crossing(vec3 from, vec3 dir){
  vec3 inverse = 1.0/dir;
  vec3 a = (-ROOM - from)*inverse, b = (ROOM - from)*inverse;
  vec3 near = min(a, b), far = max(a, b);
  return vec2(max(max(near.x, near.y), max(near.z, 0.0)), min(far.x, min(far.y, far.z)));
}

/** How much light gets from a place to another: 1 for all of it. \`blur\` is the size of the source. */
float passage(vec3 from, vec3 to, float start, float blur, int steps){
  vec3 dir = to - from;
  float whole = length(dir), light = 1.0, t = start;
  dir /= whole;
  float end = min(whole, crossing(from, dir).y);
  for (int i = 0; i < steps && t < end; i++){
    float d = roughDistance(from + dir*t);
    light = min(light, 0.5 + 0.5*d/(blur*t + 0.01));
    if (light < 0.02) break;
    t += clamp(d, 0.05, 0.8);
  }
  light = clamp(light, 0.0, 1.0);
  return light*light*(3.0 - 2.0*light);
}
`,A=`// Finds what each pixel sees: long strides through the block of distances, then the exact shape for the last few steps.
in vec2 vUv;
out vec4 fragColor; // light, heat (both squeezed), depth, and which moon this is (from 1) if any

const float DOUBT = 0.05;   // how far a looked-up distance may be wrong
const float CLOSE = 0.11;   // nearer than this, use the exact shape
const int STEPS = 72;
const int HAZE_STEPS = 10;

/** The distance along the ray to the sculpture, or FAR. */
float find(vec3 dir, vec2 range, float pixel){
  float t = range.x, caution = shaken() ? 0.65 : 0.88;
  for (int i = 0; i < STEPS && t < range.y; i++){
    vec3 p = uEye + dir*t;
    float d = roughDistance(p);
    if (d > CLOSE){ t += (d - DOUBT)*caution; continue; }
    d = sculpture(p).d;
    if (d < pixel*t*0.6) return t;
    t += d*caution;
  }
  return FAR;
}

/** The way the surface faces, with its engraving. */
vec3 normalAt(vec3 p, float pixel){
  vec2 e = vec2(1.0, -1.0)*max(pixel*0.7, 0.0012);
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 4; i++){
    vec3 corner = i == 0 ? e.xyy : i == 1 ? e.yyx : i == 2 ? e.yxy : e.xxx;
    Shape s = sculpture(p + corner);
    sum += corner*(s.d + engraving(s, pixel)*min(0.03/s.scale, 0.008));
  }
  return normalize(sum);
}

/** Light of the heart caught by the air on the way to \`end\`. */
vec2 haze(vec3 dir, float start, float end, float dither){
  float stride = (end - start)/float(HAZE_STEPS);
  float sum = 0.0;
  for (int i = 0; i < HAZE_STEPS; i++) sum += airLight(uEye + dir*(start + (float(i) + dither)*stride)).y;
  return sum*stride*vec2(0.075, 0.03);
}

void main(){
  vec3 dir = uView*normalize(viewRay(vUv + uJitter));
  // Neighbouring pixels start at evenly spread offsets, and again from frame to frame.
  float dither = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uFrame*0.61803399);
  float pixel = pixelAngle();
  vec2 range = crossing(uEye, dir);
  bool inside = range.x < range.y;
  float t = inside ? find(dir, range, pixel) : FAR;

  vec2 light;
  float moon = 0.0;
  if (t < FAR){
    vec3 p = uEye + dir*t;
    Shape s = sculpture(p);
    light = shade(p, dir, normalAt(p, pixel*t), s, pixel*t, dither);
    if (s.part == MOON) moon = s.level + 1.0;
  } else light = sky(dir);
  if (inside) light += haze(dir, range.x, min(t, range.y), dither);

  // The heart itself: a small bright ball of light, hidden by whatever is in front.
  float along = -dot(uEye, dir), aside = dot(uEye, uEye) - along*along;
  if (along < t) light += uBeat*vec2(1.0, 0.9)*0.02/(0.006 + max(aside, 0.0))*smoothstep(0.36, 0.04, aside);
  fragColor = vec4(squeeze(max(light, 0.0)), t, moon);
}
`,j=`// One soft round point of light: a star or a speck.
in vec2 vLight;
out vec4 fragColor;
void main(){
  vec2 p = gl_PointCoord*2.0 - 1.0;
  float soft = max(1.0 - dot(p, p), 0.0);
  fragColor = vec4(vLight*soft*soft, 0.0, 1.0);
}
`,M=`// Specks in the air: spores rising out of the sculpture, and sparks shed by the bodies in orbit.
uniform sampler2D uPicture;
out vec2 vLight;

const float SPARKS = 0.34; // share of the specks that follow a moon

/** Where a moon was, from 0 (now) to 1 (as long ago as is remembered). */
vec3 trail(int moon, float ago){
  float at = ago*float(TRAIL_POINTS - 1);
  int k = min(int(at), TRAIL_POINTS - 2);
  return mix(uTrail[moon*TRAIL_POINTS + k].xyz, uTrail[moon*TRAIL_POINTS + k + 1].xyz, at - float(k));
}

void main(){
  float id = float(gl_VertexID);
  vec3 seed = hash3(id), more = hash3(id + 7919.0);
  vec3 sway = sin(uTime*(0.3 + 0.5*seed) + more*TAU);
  vec3 p;
  vec2 light;
  if (more.x < SPARKS){
    float ago = seed.x*seed.x;
    p = trail(int(seed.y*float(MOONS)), ago) + (more - 0.5 + sway*0.25)*(0.04 + 0.55*ago);
    light = vec2(0.8, 0.8)*(1.0 - ago)*(0.4 + 0.6*uWake);
  } else {
    float rise = fract(seed.x + uTime*(0.008 + 0.014*seed.y));
    float turn = seed.z*TAU + uTime*0.05 + rise*2.5;
    float reach = 3.9*sqrt(more.y);
    p = vec3(cos(turn)*reach, (rise*2.0 - 1.0)*2.9, sin(turn)*reach) + sway*0.12;
    vec2 air = airLight(p);
    light = (0.05 + 0.20*air.x + 1.8*air.y)*vec2(1.0, 0.25)*smoothstep(0.0, 0.12, rise)*smoothstep(1.0, 0.85, rise);
    light *= smoothstep(0.0, 0.06, roughDistance(p));
  }
  for (int i = 0; i < int(uRippleCount); i++){ // a click lights the air as it passes
    float age = uRipples[i].w, off = (length(p - uRipples[i].xyz) - age*2.2)*3.0;
    light += exp(-off*off)*strength(age)*vec2(0.9, 0.7);
  }

  vec3 view = (p - uEye)*uView;
  float away = length(view);
  vec2 uv = project(view);
  bool visible = view.z > 0.3 && away < textureLod(uPicture, uv, 0.0).z;
  float pixels = (0.006 + 0.012*more.z*more.z)/(max(view.z, 0.3)*pixelAngle());
  float drawn = max(pixels, 1.4);
  vLight = light*min(pixels*pixels/(drawn*drawn), 1.0)*(0.3 + 0.7*more.y);
  gl_Position = visible ? vec4(uv*2.0 - 1.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = drawn*2.0;
}
`,N=`// The green CRT, at full display resolution. Replaces a CSS filter and four animated page layers.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uPageWidth;  // window size in CSS pixels
uniform float uPageHeight;

const float SHARPEN = 0.45;
const float EXPOSURE = 1.25;

/** Black, then phosphor green, then white-cyan where there is energy or the tube is overdriven. */
vec3 tube(vec2 signal){
  float level = 1.0 - exp(-2.1*signal.x);
  float hot = 1.0 - exp(-1.5*signal.y);
  vec3 green = vec3(0.01, 0.98, 0.16)*level;
  vec3 colour = green + vec3(0.55, 0.0, 0.70)*smoothstep(0.82, 0.99, level);
  return mix(colour, mix(vec3(0.02, 0.98, 0.50), vec3(0.80, 0.99, 0.96), hot), smoothstep(0.0, 0.7, hot)*0.95);
}

/** The scene with its finest detail lifted, which also makes up for stretching it to the display. */
vec2 sharpened(vec2 uv){
  vec2 px = 1.0/uSceneSize;
  vec2 centre = texture(uScene, uv).rg;
  vec2 around = texture(uScene, uv + vec2(px.x, 0.0)).rg + texture(uScene, uv - vec2(px.x, 0.0)).rg
    + texture(uScene, uv + vec2(0.0, px.y)).rg + texture(uScene, uv - vec2(0.0, px.y)).rg;
  return max(centre + (centre - around*0.25)*SHARPEN, 0.0);
}

float flicker(){ return 0.72 + 0.18*sin(uTime*TAU/3.6) + 0.10*hash(vec3(floor(uTime*24.0/3.6))); }

float grain(vec2 pixel){
  return fract(sin(dot(pixel, vec2(12.9898, 78.233)) + fract(uTime)*91.7)*43758.5453) - 0.5;
}

void main(){
  vec2 pageSize = vec2(uPageWidth, uPageHeight);
  vec2 signal = sharpened(vUv)*EXPOSURE + texture(uBloom, vUv).rg*0.30;

  vec2 page = vec2(vUv.x, 1.0 - vUv.y)*pageSize;
  float fromCentre = length(page - pageSize*0.5)/length(pageSize*0.5);
  float mask = mix(1.0, 0.6, smoothstep(0.54, 0.80, fromCentre))*mix(1.0, 0.25, smoothstep(0.72, 1.0, fromCentre));
  vec2 fromEdge = min(page, pageSize - page);
  mask *= smoothstep(-60.0, 130.0, min(fromEdge.x, fromEdge.y));

  // Scanlines three CSS pixels apart, rolling slowly. A bright beam spreads and fills the gap.
  float row = (page.y - uTime*240.0/7.0)/3.0;
  float gap = smoothstep(0.30, 0.55, abs(fract(row) - 0.5));
  signal *= mask*(1.0 - gap*mix(0.42, 0.18, clamp(signal.x, 0.0, 1.0)));

  vec3 colour = tube(signal);
  colour += vec3(0.006, 0.050, 0.026)*flicker()*mask*smoothstep(0.62, 0.0, fromCentre)*(1.0 - 0.5*gap);
  colour += grain(gl_FragCoord.xy)*vec3(0.006, 0.022, 0.012);
  fragColor = vec4(colour, 1.0);
}
`,P=`// Adds this frame's few samples to the picture carried over from earlier frames.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uMarch;
uniform sampler2D uHistory;

const float NEW_LIGHT = 0.12;  // share of each frame that is new, where a sample lands exactly
const float TOLERANCE = 1.6;   // how far old light may stray from its new surroundings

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

  vec4 sum = vec4(0.0), softSum = vec4(0.0), mean = vec4(0.0), square = vec4(0.0);
  float total = 0.0, softTotal = 0.0, closest = 0.0;
  vec4 front = vec4(FAR); // edges move with whatever is nearest
  for (int i = 0; i < 9; i++){
    ivec2 cell = nearest + ivec2(i % 3, i / 3) - 1;
    vec4 light = texelFetch(uMarch, clamp(cell, ivec2(0), size - 1), 0);
    vec2 away = vec2(cell) + 0.5 - position;
    float weight = exp(-4.0*dot(away, away));
    sum += light*weight;
    total += weight;
    float softWeight = exp(-1.3*dot(away, away));
    softSum += light*softWeight;
    softTotal += softWeight;
    closest = max(closest, weight);
    if (light.z < front.z) front = light;
    mean += light;
    square += light*light;
  }
  vec4 current = sum/total;
  vec4 soft = softSum/softTotal; // for places with no past to smooth out their edges
  mean /= 9.0;
  vec4 spread = sqrt(max(square/9.0 - mean*mean, 0.0))*TOLERANCE + 0.004;

  // Where the matter seen here was one frame ago, in the world and on screen.
  vec3 place = uEye + uView*normalize(viewRay(vUv))*front.z;
  int moon = front.z < FAR ? int(front.w + 0.5) : 0;
  if (moon > 0) place -= uMoonStep[moon - 1].xyz;
  vec2 before = project((place - uLastEye)*uLastView);
  bool known = uHasHistory > 0.5 && all(greaterThan(before, vec2(0.0))) && all(lessThan(before, vec2(1.0)));
  if (!known){
    fragColor = soft;
    return;
  }
  vec4 history = sharpSample(uHistory, before);
  // Something nearer was here a frame ago, so what lies behind it is only now coming into view.
  bool uncovered = history.z < length(place - uLastEye)*0.9;
  float fresh = shaken() ? 2.0*NEW_LIGHT : NEW_LIGHT; // clicks shake the shape too fast for old light to be trusted
  history = clamp(history, mean - spread, mean + spread);
  fragColor = max(uncovered ? mix(history, soft, 0.6) : mix(history, current, fresh*closest), 0.0);
}
`,F=`// The sculpture as a distance: a folded lattice, the block it is set in, and the bodies in orbit.
uniform sampler3D uGrain;

const float LATTICE = 0.0; // the parts of a shape
const float BLOCK = 1.0;
const float MOON = 2.0;

struct Shape {
  float d;      // distance to the surface
  float part;
  float level;  // which fold, or which moon
  float scale;  // how much larger than life the local place is
  vec3 local;   // the place as the ornament sees it
};

/** Two smooth noises from 0 to 1, with bumps one apart. */
vec2 noises(vec3 p){
  vec3 i = floor(p), f = fract(p);
  return textureLod(uGrain, (i + f*f*(3.0 - 2.0*f) + 0.5)/GRAIN_SIZE, 0.0).rg;
}

float sdBox(vec3 p, vec3 b){
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
float smin(float a, float b, float k){
  float h = clamp(0.5 + 0.5*(b - a)/k, 0.0, 1.0);
  return mix(b, a, h) - k*h*(1.0 - h);
}
float smax(float a, float b, float k){ return -smin(-a, -b, k); }

/** An eight-sided stone with a ring through it. */
float jewel(vec3 q, float stone, float ring){
  vec3 a = abs(q);
  float octahedron = (a.x + a.y + a.z - stone)*0.57735;
  float torus = length(vec2(length(q.xy) - 0.65, q.z)) - ring;
  return smin(octahedron, torus, 0.10);
}

/** Space bulges under the pointer, sways as the piece wakes, and is shaken by clicks. */
vec3 warped(vec3 p){
  vec3 fromCursor = p - uCursor;
  p -= fromCursor*0.16*exp(-length(fromCursor)*0.7)*(1.0 + min(uStir, 0.3)*6.0);
  for (int i = 0; i < int(uRippleCount); i++){
    float age = uRipples[i].w;
    if (age > SHAKING) continue; // its light lasts longer, but it no longer moves anything
    vec3 away = p - uRipples[i].xyz;
    float d = length(away);
    p += away/(d + 1e-3)*sin(d*3.0 - age*5.0)*exp(-age*0.6 - d*0.35)*0.35*smoothstep(0.0, 0.25, age)*smoothstep(SHAKING, 1.0, age);
  }
  float bend = sin(length(p)*0.35 + uTime*0.05)*0.35*uWake;
  float s = sin(bend), c = cos(bend);
  return vec3(c*p.x + s*p.z, p.y, c*p.z - s*p.x);
}

const float WINDOW = 0.84; // width of one window and its frame

/** A place on the walls as the nearest window sees it: across, up, and how far it is from the middle of the block. */
vec3 inWindow(vec3 p){
  vec2 wall = abs(p.x) > abs(p.z) ? vec2(p.z, abs(p.x)) : vec2(p.x, abs(p.z));
  vec2 pane = vec2(wall.x, p.y);
  return vec3(pane - WINDOW*clamp(round(pane/WINDOW), vec2(-2.0, -1.0), vec2(2.0, 1.0)), wall.y);
}

/** The openings of a rose window: petals around an eye. They open as the piece wakes. */
float petals(vec2 q){
  float r = length(q), sector = TAU/8.0;
  float turn = atan(q.y, q.x);
  turn -= sector*round(turn/sector);
  vec2 petal = vec2(cos(turn), abs(sin(turn)))*r - vec2(0.215, 0.0);
  float open = mix(0.050, 0.068, uWake);
  float leaf = length(petal*vec2(0.62, 1.0)) - open;
  float outer = length(abs(q) - 0.335) - open*0.55; // a small hole in each corner
  return min(min(leaf, r - open*1.25), outer);
}

/** The walls: a hollow box, open above and below in a cross, pierced by windows. */
float block(vec3 p){
  float d = sdBox(p, vec3(2.55, 1.25, 2.55)) - 0.05;
  d = smax(d, -sdBox(p, vec3(2.32, 1.02, 2.32)), 0.08);
  d = smax(d, -sdBox(p, vec3(2.2, 2.6, 1.0)), 0.12);
  d = smax(d, -sdBox(p, vec3(1.0, 2.6, 2.2)), 0.12);
  float worn = noises(p*1.7 + uTime*0.02).x;
  d += worn*0.05*(0.5 + 0.5*uWake);
  if (d > 0.3) return d;
  vec3 window = inWindow(p);
  float r = length(window.xy);
  float dish = smoothstep(0.36, 0.30, r)*0.07;                                      // each window is set back,
  float mouldings = 0.012*cos(r*95.0)*smoothstep(0.27, 0.31, r)*smoothstep(0.42, 0.38, r); // inside a turned frame
  return smax(d + dish - mouldings, -petals(window.xy), 0.015);
}

Shape sculpture(vec3 world){
  vec3 p = warped(world), q = p;
  Shape s = Shape(1e5, LATTICE, 0.0, 1.0, p);
  for (int i = 0; i < FOLDS; i++){
    vec4 size = uFoldSize[i];
    q = uFoldTurn[i]*(abs(q) - size.x);
    float d = jewel(q, size.y, size.z)/size.w;
    if (d < s.d) s = Shape(d, LATTICE, float(i), size.w, q);
  }

  // The stone is cut back around every jewel, and further back the more awake the piece is.
  float gap = mix(0.045, 0.12, uWake);
  float walls = smax(block(p), gap - s.d, 0.03);
  if (walls < s.d) s = Shape(walls, BLOCK, 0.0, 1.0, p);

  // A hollow in the middle for the heart.
  float hollow = 0.62 - length(p);
  s.d = smax(s.d, hollow, 0.08);

  for (int i = 0; i < MOONS; i++){
    vec3 m = world - uMoon[i].xyz;
    float size = uMoon[i].w, reach = length(m) - size*1.9;
    if (reach > s.d) continue;
    m = uMoonTurn[i]*m/size;
    float stone = (abs(m.x) + abs(m.y) + abs(m.z) - 1.0)*0.57735;
    vec3 tip = abs(m);
    tip = tip.x > tip.y ? tip : tip.yxz;
    tip = tip.x > tip.z ? tip : tip.zyx;
    tip.x -= 1.12;
    float rings = min(length(vec2(length(m.xy) - 1.45, m.z)), length(vec2(length(m.yz) - 1.62, m.x))) - 0.055;
    float d = min(min(stone, (abs(tip.x) + tip.y + tip.z - 0.26)*0.57735), rings)*size;
    if (d < s.d) s = Shape(d, MOON, float(i), 1.0/size, m);
  }
  return s;
}
`,I=`// Fills eight neighbouring layers of a block at once. The shader that uses this says what goes at each place.
in vec2 vUv;
uniform float uFirstLayer;
uniform float uLayers; // in the whole block
layout(location = 0) out vec4 layer0;
layout(location = 1) out vec4 layer1;
layout(location = 2) out vec4 layer2;
layout(location = 3) out vec4 layer3;
layout(location = 4) out vec4 layer4;
layout(location = 5) out vec4 layer5;
layout(location = 6) out vec4 layer6;
layout(location = 7) out vec4 layer7;

vec4 valueAt(vec3 place);

vec4 inLayer(float i){
  return valueAt((vec3(vUv.x, (uFirstLayer + i + 0.5)/uLayers, vUv.y)*2.0 - 1.0)*ROOM);
}
void main(){
  layer0 = inLayer(0.0); layer1 = inLayer(1.0); layer2 = inLayer(2.0); layer3 = inLayer(3.0);
  layer4 = inLayer(4.0); layer5 = inLayer(5.0); layer6 = inLayer(6.0); layer7 = inLayer(7.0);
}
`,L=`// Stars, too far away to move. They are hidden by the sculpture.
uniform sampler2D uPicture;
out vec2 vLight;

void main(){
  float id = float(gl_VertexID);
  vec3 seed = hash3(id);
  float up = seed.x*2.0 - 1.0, turn = seed.y*TAU;
  vec3 dir = vec3(vec2(cos(turn), sin(turn))*sqrt(1.0 - up*up), up);
  vec3 view = dir*uView;
  vec2 uv = project(view);
  bool visible = view.z > 0.05 && textureLod(uPicture, uv, 0.0).z > FAR*0.9;

  float size = pow(seed.z, 9.0); // many faint, few bright
  float twinkle = 0.75 + 0.25*sin(uTime*(1.0 + 3.0*seed.x) + seed.y*40.0);
  vLight = (0.16 + 1.8*size)*twinkle*vec2(1.0, 0.15 + 0.6*size);
  gl_Position = visible ? vec4(uv*2.0 - 1.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = (2.6 + 3.5*size)*max(uSceneSize.y/1100.0, 0.6);
}
`,R=`// What the sculpture is made of, and how light falls on it. Light is a pair of brightnesses:
// x is ordinary light, y is heat, which the tube shows as a paler colour.

struct Surface {
  float albedo;
  float gloss;
  vec2 glow;
};

/** 1 on a thin line at every whole number. Fades out where it would be finer than a pixel. */
float seam(float x, float width, float pixel){
  float fromLine = abs(fract(x - 0.5) - 0.5);
  float soft = max(pixel, 1e-4);
  return (1.0 - smoothstep(width, width + soft, fromLine))*clamp(1.5 - 3.0*soft, 0.0, 1.0);
}

/** Lines that cut the faces of an eight-sided stone into triangles. */
float triangles(vec3 local, float count, float width, float pixel){
  vec3 a = abs(local)*count;
  return max(seam(a.x, width, pixel*count), max(seam(a.y, width, pixel*count), seam(a.z, width, pixel*count)));
}

float engravingCount(Shape s){ return s.part == MOON ? 5.0 : 6.0; }

/** How deep the surface is cut, from 0 to 1. \`pixel\` is the width of a pixel there. */
float engraving(Shape s, float pixel){
  float local = pixel*s.scale;
  if (s.part == BLOCK){
    // Fine rays and rings around each window, on stone that is slightly pitted.
    vec3 window = inWindow(s.local);
    float r = length(window.xy), turn = atan(window.y, window.x)/TAU;
    float border = seam(max(abs(window.x), abs(window.y))/WINDOW*2.0, 0.025, local*2.0/WINDOW);
    float rays = seam(turn*48.0, 0.10, local*48.0/(TAU*r))*step(0.42, r);
    return max(border, rays*0.6) + noises(s.local*19.0).x*0.35;
  }
  return triangles(s.local, engravingCount(s), 0.05, local);
}

/** Bright threads that wander over the stone, with pulses running along them. */
vec2 veins(vec3 p, float pixel){
  vec3 q = p*1.5 + vec3(0.0, uTime*0.02, 0.0);
  vec2 here = noises(q);
  const vec2 e = vec2(0.06, 0.0);
  vec3 slope = (vec3(noises(q + e.xyy).x, noises(q + e.yxy).x, noises(q + e.yyx).x) - here.x)/e.x*1.5;
  float away = abs(here.x - 0.5)/max(length(slope), 0.35); // in the world, so that threads keep one width
  float width = max(0.0035, pixel*0.7);
  float thread = smoothstep(width*2.0, width*0.5, away)*0.0035/width;
  float halo = exp(-away*70.0)*0.10;
  float pulse = pow(0.5 + 0.5*sin(here.y*30.0 - uTime*1.6), 8.0);
  float clear = smoothstep(0.25, 0.75, length(slope)); // no pools of light where the noise is level
  return (thread + halo)*clear*(0.4 + 0.6*uWake)*(vec2(0.7, 0.3) + vec2(2.2, 2.4)*pulse);
}

/** The ring of light a click sends out. */
vec2 clickLight(vec3 p){
  float light = 0.0;
  for (int i = 0; i < int(uRippleCount); i++){
    float age = uRipples[i].w, off = (length(p - uRipples[i].xyz) - age*2.2)*7.0;
    light += exp(-off*off - age*0.4)*strength(age);
  }
  return min(light, 1.0)*vec2(0.55, 0.50);
}

Surface surfaceAt(vec3 p, Shape s, float pixel){
  float cut = engraving(s, pixel);
  if (s.part == BLOCK){
    float grain = noises(s.local*5.0).x;
    vec3 window = inWindow(s.local);
    // The heart shines on the sides of the openings.
    float within = smoothstep(2.0, 2.3, window.z)*smoothstep(2.56, 2.42, window.z);
    float spill = exp(-max(petals(window.xy), 0.0)*90.0)*within*uBeat;
    return Surface(0.62*(0.65 + 0.6*grain)*(1.0 - 0.6*cut), 0.12, veins(s.local, pixel) + spill*vec2(0.30, 0.24));
  }
  // A scatter of the triangles is lit from within, more of them the more awake the piece is.
  float count = engravingCount(s);
  float seed = hash(floor(abs(s.local)*count) + sign(s.local)*3.0 + s.level*17.0 + floor(p*0.7)*5.0);
  float lit = smoothstep(0.90 - 0.22*uWake, 0.93 - 0.22*uWake, seed)*(1.0 - cut)*clamp(2.0 - pixel*s.scale*count*4.0, 0.0, 1.0);
  float blink = 0.55 + 0.45*sin(uTime*(0.6 + seed*1.5) + seed*90.0);
  vec2 glow = lit*blink*vec2(0.55, 0.45);
  // The bodies in orbit are lit along their engraving and barely mirror, or they would vanish against the lattice.
  if (s.part == MOON) return Surface(0.55 + 0.15*seed, 0.3, glow + cut*(0.45 + 0.4*uWake)*vec2(0.65, 0.45));
  return Surface(mix(0.75 + 0.2*seed, 0.22, cut), 0.9, glow);
}

/** How open the space above a surface is: corners and crevices come out darker. */
float openness(vec3 p, vec3 normal){
  float closed = 0.0, weight = 1.0;
  for (int i = 1; i <= 4; i++){
    float h = 0.055*float(i*i) + 0.03;
    closed += max(h - roughDistance(p + normal*h), 0.0)/h*weight;
    weight *= 0.75;
  }
  return clamp(1.0 - closed*0.42, 0.0, 1.0);
}

/** The faint clouds behind everything. */
vec2 sky(vec3 dir){
  vec3 p = dir*2.2 + vec3(0.0, uTime*0.004, 0.0);
  vec2 warp = noises(p*1.3) - 0.5;
  p += vec3(warp, warp.x - warp.y)*1.4;
  float strands = 0.0, weight = 0.5;
  for (int i = 0; i < 4; i++){ // folded noise makes wisps instead of blobs
    strands += (1.0 - abs(noises(p).x*2.0 - 1.0))*weight;
    p = p.zxy*2.13 + 3.7;
    weight *= 0.5;
  }
  float patches = smoothstep(0.35, 0.8, noises(dir*1.5 + 4.0).y);
  float light = pow(strands, 5.0)*patches;
  return vec2(0.003 + 0.16*light, 0.02*light);
}

/** What a polished face mirrors, felt out roughly. */
vec2 reflection(vec3 p, vec3 dir, float dither){
  float t = 0.10 + 0.06*dither, d = 1.0, end = crossing(p, dir).y;
  for (int i = 0; i < 14 && t < end; i++){
    d = roughDistance(p + dir*t);
    if (d < 0.02) break;
    t += max(d, 0.04);
  }
  if (d > 0.05) return sky(dir)*2.0;
  vec2 light = airLight(p + dir*(t - 0.10));
  return vec2(0.02 + 0.30*light.x + 0.9*light.y, 0.45*light.y);
}

vec2 shade(vec3 p, vec3 dir, vec3 normal, Shape s, float pixel, float dither){
  float facing = clamp(-dot(normal, dir), 0.0, 1.0);
  Surface surface = surfaceAt(p, s, pixel/max(facing, 0.3));
  float open = openness(p, normal);
  vec2 air = airLight(p + normal*0.14); // light that has found its way here through the gaps

  vec3 toKey = normalize(uKey - p);
  float diffuse = max(dot(normal, toKey), 0.0);
  float lit = diffuse > 0.0 ? passage(p + normal*0.04, uKey, 0.04 + 0.03*dither, 0.05, 18) : 0.0;
  vec3 mirror = reflect(dir, normal);
  float shine = pow(max(dot(mirror, toKey), 0.0), mix(12.0, 70.0, surface.gloss))*lit*surface.gloss;

  vec3 toCursor = uCursor*1.25 - p;
  float lamp = max(dot(normal, normalize(toCursor)), 0.0)/(0.6 + dot(toCursor, toCursor))*0.45;

  float fromHeart = 0.35 + 0.65*max(dot(normal, -normalize(p)), 0.0);
  float film = 0.5 + 0.5*cos(TAU*(facing*1.6 + length(p)*0.4 + s.level*0.37)); // bands of colour, as on a bubble
  float rim = pow(1.0 - facing, 4.0);

  vec2 light = vec2(surface.albedo*(open*(0.09 + 0.10*air.x) + 0.85*diffuse*lit + lamp*open), 0.0);
  light += surface.albedo*air.y*fromHeart*vec2(2.4, 1.5);
  light += shine*vec2(1.6, 1.0) + rim*open*(0.10 + 0.25*surface.gloss)*vec2(1.0, 0.15);

  float polish = surface.gloss*(0.12 + 0.65*pow(1.0 - facing, 3.0))*open*(0.55 + 0.9*film);
  if (polish > 0.04) light += polish*reflection(p + normal*0.05, mirror, dither);
  return light + surface.glow + clickLight(p)*(0.35 + 0.65*surface.albedo);
}
`,z=5.5,B=8e-4,V=.06,H=.06,ie=class{pointer=[0,0];ripples=[];stir=0;wakefulness=.05;target=[0,0];clicks=[];interest=0;constructor(e,t){e.addEventListener(`pointermove`,e=>{this.target=W(e),this.interest+=B}),e.addEventListener(`pointerdown`,e=>{this.target=W(e),this.clicks.push(this.target),this.interest+=V}),e.addEventListener(`pointerdown`,t,{once:!0})}advance(e){let[t,n]=this.pointer,r=Math.min(e*4,1);this.pointer[0]+=(this.target[0]-t)*r,this.pointer[1]+=(this.target[1]-n)*r;let i=Math.hypot(this.pointer[0]-t,this.pointer[1]-n)/Math.max(e,1e-4);this.stir+=(i*.02-this.stir)*U(13,e),this.interest*=1-U(H,e);let a=Math.min(.15+this.interest*1.4,1);this.wakefulness+=(a-this.wakefulness)*U(.5,e);for(let t of this.ripples)t.age+=e;for(;this.ripples.length>0&&this.ripples[0].age>z;)this.ripples.shift()}land(e,t){for(let n of this.clicks)this.ripples.push({place:s(e,n,t),age:0});this.clicks.length=0,this.ripples.length>8&&this.ripples.splice(0,this.ripples.length-8)}};function U(e,t){return 1-Math.exp(-e*t)}function W({clientX:e,clientY:t}){return[e/window.innerWidth*2-1,1-t/window.innerHeight*2]}var G={w:128,h:128,layers:96},K={w:64,h:64,layers:48},q=2,J=3,Y=32,ae=2,oe=16,se=5e3,ce=7e3,le=6,X=.75,ue=.5,de=class{gl;draw;grain;field;glow;passes;targets=null;lastView=null;lastMoons=null;frame=0;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer());let t=this.draw=new te(e);this.grain=function(e,t){let n=p(e,e.TEXTURE_3D,e.REPEAT),r=new Uint8Array(t**3*2),i=1;for(let e=0;e<r.length;e++)i=Math.imul(i,1664525)+0x3c6ef35f|0,r[e]=(i>>>16^i>>>24)&255;return e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texStorage3D(e.TEXTURE_3D,1,e.RG8,t,t,t),e.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t,t,t,e.RG,e.UNSIGNED_BYTE,r),n}(e,Y),this.field=f(e,1,G.w,G.h,G.layers),this.glow=f(e,2,K.w,K.h,K.layers),this.passes={field:t.pass(F+I+D),glow:t.pass(k+I+O),march:t.pass(F+k+R+A),resolve:t.pass(P),copy:t.pass(re),stars:u(e,L,j),motes:u(e,k+M,j),bloom:t.pass(ne),present:t.pass(N)}}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let a=(e,t)=>function(e,t,n,r){let i=p(e,e.TEXTURE_2D,e.CLAMP_TO_EDGE);e.texStorage2D(e.TEXTURE_2D,1,t===2?e.RG16F:e.RGBA16F,n,r);let a=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i.tex,0),m(e),{...i,fb:a,w:n,h:r}}(this.gl,e,Math.max(1,Math.ceil(r/t)),Math.max(1,Math.ceil(i/t)));this.targets={march:a(4,ae),picture:a(4,1),previousPicture:a(4,1),scene:a(2,1),bloom:Array.from({length:le},(e,t)=>a(2,2**(t+1)))},this.lastView=null}render(e,t,n,r){this.targets&&(this.writeFrameBlock(e,t,n,r,this.targets),this.measureShape(),this.drawSculpture(this.targets),this.drawAir(this.targets),this.drawBloom(this.targets),this.present(this.targets),this.lastView=t,this.lastMoons=n.moons,this.frame++)}writeFrameBlock(e,t,r,i,{scene:a,march:o}){let c=this.lastView??t,l=this.frame%oe+1,u=e=>e.flatMap(e=>[...e,0]),d=Array.from({length:8},(e,t)=>i.ripples[t]).flatMap(e=>e?[...e.place,e.age]:[0,0,0,0]);this.gl.bufferData(this.gl.UNIFORM_BUFFER,new Float32Array([...u(t.axes),...u(c.axes),...t.eye,e,...c.eye,this.frame%256,a.w,a.h,(Z(l,2)-.5)/o.w,(Z(l,3)-.5)/o.h,t.field,+!!this.lastView,i.wakefulness,i.ripples.length,...et(e,t),function(e,t){let n=e*.7%1,r=Math.exp(-n*9)+.6*Math.exp(-(((n-.24)*14)**2));return .7+.8*t+(.25+.6*t)*r}(e,i.wakefulness),...s(t,i.pointer,a.w/a.h),i.stir,...d,...r.folds.flatMap(({turn:e})=>u(e)),...r.folds.flatMap(({offset:e,octahedron:t,ring:n,scale:r})=>[e,t,n,r]),...r.moons.flatMap(({turn:e})=>u(e)),...r.moons.flatMap(({place:e,size:t})=>[...e,t]),...r.moons.flatMap(({place:e},t)=>[...n(e,this.lastMoons?.[t].place??e),0]),...r.trails.flatMap(e=>[...e,0])]),this.gl.DYNAMIC_DRAW)}measureShape(){let{passes:e,field:t,glow:n,grain:r}=this;this.refresh(t,q,e.field,{uGrain:r}),this.refresh(n,J,e.glow,{uField:t})}refresh({slabs:e},t,n,r){e.forEach((i,a)=>{this.frame>0&&(a+this.frame)%t!==0||this.draw.fill(n,i,r,{uFirstLayer:a*8,uLayers:e.length*8})})}drawSculpture(e){let{draw:t,passes:n,field:r,glow:i,grain:a}=this;t.fill(n.march,e.march,{uField:r,uGlow:i,uGrain:a}),[e.picture,e.previousPicture]=[e.previousPicture,e.picture],t.fill(n.resolve,e.picture,{uMarch:e.march,uHistory:e.previousPicture})}drawAir({picture:e,scene:t}){let{draw:n,passes:r,field:i,glow:a}=this;n.fill(r.copy,t,{uPicture:e}),n.adding(()=>{n.points(r.stars,se,{uPicture:e}),n.points(r.motes,ce,{uPicture:e,uField:i,uGlow:a})})}drawBloom({scene:e,bloom:t}){let{draw:n,passes:{bloom:r}}=this;t.forEach((i,a)=>n.fill(r,i,{uSource:a===0?e:t[a-1]},{uThreshold:a===0?ue:0,uGain:1})),n.adding(()=>{for(let e=t.length-1;e>0;e--)n.fill(r,t[e-1],{uSource:t[e]},{uThreshold:0,uGain:X})})}present({scene:e,bloom:t}){this.draw.fill(this.passes.present,null,{uScene:e,uBloom:t[0]},{uPageWidth:window.innerWidth,uPageHeight:window.innerHeight})}freeTargets(){if(!this.targets)return;let{march:e,picture:t,previousPicture:n,scene:r,bloom:i}=this.targets;for(let a of[e,t,n,r,...i])d(this.gl,a);this.targets=null}};function et(e,{eye:n}){let r=Math.atan2(n[2],n[0])-.95+.25*Math.sin(e*.21)+.15*Math.cos(e*.13);return t(i([Math.cos(r),.75+.4*Math.cos(e*.17),Math.sin(r)]),7)}function Z(e,t){let n=0;for(let r=e,i=1/t;r>0;r=Math.floor(r/t),i/=t)n+=r%t*i;return n}function tt(e,t,r){let o=new E,s=()=>document.getElementById(`hint`)?.classList.add(`fade`),c=new ie(e,s),l=matchMedia(`(prefers-reduced-motion: reduce)`),u=0,d=performance.now();setTimeout(s,9e3);let f=()=>{if(t.isContextLost())return;let s=performance.now(),p=s-d,m=Math.min(p,50)/1e3;d=s,u+=m*(l.matches?.15:1),o.record(p),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),r.resize(e.width,e.height,o.sceneScale(e.width,e.height));let b=e.width/e.height;c.advance(m);let x=function(e,t,r){let o=e*.07+t[0]*.5,s=6.6+Math.sin(e*.035)*.8,c=1+Math.sin(e*.05)*.6+t[1]*.8,l=[Math.cos(o)*s,c,Math.sin(o)*s],u=i(n([Math.sin(e*.025)*.6,Math.sin(e*.06)*.2,Math.cos(e*.02)*.4],l)),d=i(a(u,[0,1,0]));return{eye:l,axes:[d,a(d,u),u],field:.8*Math.max(1,1.25/r)}}(u,c.pointer,b);c.land(x,b),r.render(u,x,function(e,t){let n=e=>Array.from({length:e},(e,t)=>t);return{folds:function(e,t){let n=[],r=1;for(let i=0;i<6;i++){let a=1.55+.25*Math.sin(i*1.3+e*.04);r*=a,n.push({turn:_(.35+.12*Math.sin(e*.11+i*1.7)+.25*t,.21*Math.cos(e*.05+i*2.3),a),offset:.85+.15*Math.sin(e*.07+i),octahedron:(.92+.18*Math.sin(e*.2+i))*h[i],ring:(.18+.06*Math.sin(e*.3+i))*h[i],scale:r})}return n}(e,t),moons:n(3).map(n=>({turn:y(g,e*.3+n),place:v(n,e),size:(.32+.12*t)*(.7+.3*Math.sin(e*.6+n*2))})),trails:n(3).flatMap(t=>n(16).map(n=>v(t,e-n/15*9)))}}(u,c.wakefulness),c),requestAnimationFrame(f)};f()}function Q(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var e=document.getElementById(`canvas`);if(!(e instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)Q(`This piece needs WebGL2 with half-float textures.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{tt(e,t,new de(t))}catch(e){if(t.isContextLost())return;console.error(e),Q(`This graphics chip could not run the piece.`)}}})(e);