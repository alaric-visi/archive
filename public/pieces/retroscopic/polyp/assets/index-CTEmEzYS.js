(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var $=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],t=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],n=(e,n)=>$(e,t(n,-1)),r=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],i=e=>t(e,1/Math.hypot(...e)),a=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],o=[0,.4,0];function s({eye:e,axes:[n,a,o],field:s},[c,l],u){let d=i($(o,$(t(n,c*u*s),t(a,l*s)))),f=-r(e,d),p=1.25**2-(r(e,e)-f**2),m=$(e,t(d,f-Math.sqrt(Math.max(p,0))));return p>0?m:t(i(m),1.25)}function c({eye:e,axes:[r]},[a,o]){let s=i(n(e,[0,e[1],0]));return $([0,3.6+o*1.4,0],$(t(r,a*4),t(s,1.3)))}var l=`// Shared by every shader. The order of this block must match writeFrameBlock in renderer.ts.
const int BUBBLES = 18;        // this and ARMS must match pose.ts
const int ARMS = 48;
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
  float uOoze;      // the polyp's own clock, which drives its movements
  float uLastOoze;  // the same, one frame ago
  vec3 uKey;        // where the main light is
  float uLumps;     // depth of the slow lumps in the body
  vec3 uFinger;     // the place on the body under the pointer
  float uRim;       // how tightly light gathers along the edges
  vec4 uBubbles[BUBBLES]; // place, size
  vec4 uArms[ARMS];       // length, lean, bend, phase
  vec4 uLastArms[ARMS];   // the same, one frame ago
  float uClear;     // how well light passes through the body
};

const float TAU = 6.2831853;
const float FAR = 60.0;   // the depth given to open water
const float FLOOR = -1.45;
const vec3 ROOM = vec3(2.8, 1.96, 2.8);  // half the size of the space the two blocks cover,
const vec3 MIDDLE = vec3(0.0, 0.44, 0.0); // and its centre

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

float smin(float a, float b, float k){
  float h = max(k - abs(a - b), 0.0)/k;
  return min(a, b) - h*h*k*0.25;
}
`;function u(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler3D;
${l}
#line 1
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??``;throw e.deleteShader(r),Error(`Shader compile failed: ${t}`)}return r}function d(e,t,n){let r=[u(e,e.VERTEX_SHADER,t),u(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(i)}`);let a=e.getUniformBlockIndex(i,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(i,a,0);let o={},s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(o[n]=r)}return{handle:i,uniforms:o}}function f(e,t,n,r){let i=_(e,e.TEXTURE_2D,e.CLAMP_TO_EDGE);return e.texStorage2D(e.TEXTURE_2D,1,t===2?e.RG16F:e.RGBA16F,n,r),i}function p(e,t,n,r){let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i);let a=t.map((t,n)=>e.COLOR_ATTACHMENT0+n);return t.forEach(({tex:t},n)=>e.framebufferTexture2D(e.FRAMEBUFFER,a[n],e.TEXTURE_2D,t,0)),e.drawBuffers(a),v(e),{fb:i,w:n,h:r}}function m(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}function h(e,{fb:t,first:n,second:r}){e.deleteFramebuffer(t),e.deleteTexture(n.tex),e.deleteTexture(r.tex)}function g(e,t,n,r,i){let a=_(e,e.TEXTURE_3D,e.CLAMP_TO_EDGE);e.texStorage3D(e.TEXTURE_3D,1,t===1?e.R16F:e.RG16F,n,r,i);let o=Array.from({length:8},(t,n)=>e.COLOR_ATTACHMENT0+n),s=Array.from({length:i/8},(t,i)=>{let s=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,s),o.forEach((t,n)=>e.framebufferTextureLayer(e.FRAMEBUFFER,t,a.tex,0,i*8+n)),e.drawBuffers(o),v(e),{fb:s,w:n,h:r}});return{...a,slabs:s}}function _(e,t,n){let r=e.createTexture();return e.bindTexture(t,r),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(t,e.TEXTURE_WRAP_S,n),e.texParameteri(t,e.TEXTURE_WRAP_T,n),e.texParameteri(t,e.TEXTURE_WRAP_R,n),{tex:r,kind:t}}function v(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}var y=18,b=[{count:22,length:1.6,lean:.95},{count:16,length:1.45,lean:.55},{count:10,length:1.1,lean:.2}],x=.06,S=2*Math.PI,C=class{ooze=0;advance(e,t,r){this.ooze+=t*T(e*.17,.25,.55);let i=T(e*.05+4.1,.35,1.1)*y;return{ooze:this.ooze,lumps:T(e*.09+1.3,.1,.26),rim:T(e*.06+2.6,2,4.4),clear:T(e*.11+.4,.6,1.4),bubbles:Array.from({length:y},(e,t)=>function(e,t,n){let r=t*.6+E(e,1)*40,i=Math.abs((E(e,3)+r*.07)%1*2-1),a=E(e,1)*S+r*.5,o=(.42+.42*E(e,2))*(1-.35*i);return{place:[Math.cos(a)*o,-.85+i*1.35,Math.sin(a)*o],size:(.05+.1*E(e,4)**2)*n}}(t,this.ooze,w(i-t))),arms:b.flatMap((e,t)=>Array.from({length:e.count},(i,a)=>function(e,t,r,i,a){let o=E(t,5)*S,s=w(1.3-Math.hypot(...n([Math.cos(r)*1.2,1.1,Math.sin(r)*1.2],a)))**1.5,c=.45+.6*Math.sin(i*1.3+o*1.7)-1.5*s;return{length:e.length*(.78+.34*E(t,6))*(1-.25*s),lean:e.lean+.28*(E(t,7)-.5)+.12*Math.sin(i*1.9+o),bend:Math.abs(c)<x?x*(c<0?-1:1):c,phase:o}}(e,t*100+a,a/e.count*S,this.ooze,r)))}}};function w(e){return Math.min(Math.max(e,0),1)}function T(e,t,n){return t+(n-t)*(.5+.5*Math.sin(e))}function E(e,t){let n=Math.sin((e+1)*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}var ee=17e5,D=[1,.85,.7,.55,.42],O=18.5,k=60,A=8,te=.92,ne=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(ee/(e*t)))*D[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<k))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=O?this.recover():(this.smoothWindows=0,this.step<D.length-1?this.step++:(t>this.fullDetailMs*te&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<A||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},re=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,ie=class{gl;noVertices;constructor(e){this.gl=e,this.noVertices=e.createVertexArray()}pass(e){return d(this.gl,re,e)}fill(e,t,n,r={}){let{gl:i}=this;i.bindFramebuffer(i.FRAMEBUFFER,t?.fb??null),i.viewport(0,0,t?.w??i.canvas.width,t?.h??i.canvas.height),this.use(e,n,r),i.drawArrays(i.TRIANGLES,0,3)}points(e,t,n){this.use(e,n,{}),this.gl.drawArrays(this.gl.POINTS,0,t)}adding(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),e(),t.disable(t.BLEND)}use(e,t,n){let{gl:r}=this;r.useProgram(e.handle),r.bindVertexArray(this.noVertices),Object.entries(t).forEach(([t,{tex:n,kind:i}],a)=>{r.activeTexture(r.TEXTURE0+a),r.bindTexture(i,n),r.uniform1i(e.uniforms[t],a)});for(let[t,i]of Object.entries(n))r.uniform1f(e.uniforms[t],i)}},ae=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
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
`,oe=`// Lays down the finished picture at its true brightness, ready for the specks to be added on top.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uPicture;
void main(){ fragColor = vec4(unsqueeze(texture(uPicture, vUv).rg), 0.0, 1.0); }
`,se=`// The block of distances: how far each place is from the polyp.
vec4 valueAt(vec3 place){ return vec4(bareDistance(place), 0.0, 0.0, 0.0); }
`,ce=`// The sea floor: low dunes, with pebbles and small buds lying on them.
uniform sampler3D uGrain;

const float LITTER = 0.24; // nothing on the floor is taller than this
const float BARE = 2.1;    // nothing lies nearer to the polyp than this
const float CELL = 0.52;   // one thing lies in each square of this size, or nothing

/** Two smooth noises from 0 to 1, with bumps one apart. */
vec2 noises(vec3 p){
  vec3 i = floor(p), f = fract(p);
  return textureLod(uGrain, (i + f*f*(3.0 - 2.0*f) + 0.5)/GRAIN_SIZE, 0.0).rg;
}

float dunes(vec2 p){ return 0.035*sin(p.x*1.3 + sin(p.y*0.9)*1.2)*sin(p.y*1.1 + 0.7); }

/** The thing lying near a place. \`height\` is how far the place is above the sand. */
Shape litter(vec3 p, float height){
  vec2 cell = floor(p.xz/CELL), middle = (cell + 0.5)*CELL;
  Shape s = Shape(FAR, PEBBLE, vec3(0.0), vec2(0.0), 1.0);
  if (length(middle) < BARE + 0.75*CELL) return s; // nothing lies where the polyp melts into the floor
  vec3 seed = vec3(hash(vec3(cell, 1.0)), hash(vec3(cell, 4.0)), hash(vec3(cell, 9.0)));
  if (seed.z < 0.30) return s;
  s.id = seed.zx;
  vec2 off = p.xz - middle - (seed.xy - 0.5)*0.30*CELL;
  vec3 q = vec3(off.x, height, off.y);
  float away = length(q) - 0.21;
  if (away > 0.04){ s.d = away; return s; } // not near enough for its exact shape to matter
  if (seed.z > 0.84){
    s.part = BUD;
    float size = 0.07 + 0.06*seed.x, breath = 1.0 + 0.05*sin(uOoze*5.0 + seed.y*TAU);
    s.local = (q - vec3(0.0, size*0.6, 0.0))/size;
    float mouth = length(s.local - vec3(0.0, 1.05, 0.0)) - 0.55;
    s.d = -smin(-(length(s.local) - breath + 0.06*cos(atan(q.z, q.x)*8.0)), mouth, 0.15)*size;
  } else {
    vec3 wide = vec3(0.13, 0.060, 0.095)*(0.45 + 0.7*seed.x*seed.x);
    float c = cos(seed.y*TAU), sn = sin(seed.y*TAU);
    s.local = vec3(c*q.x + sn*q.z, q.y, c*q.z - sn*q.x)/wide;
    s.d = (length(s.local) - 1.0)*wide.y;
  }
  return s;
}

Shape floorAt(vec3 p){
  Shape s = Shape(p.y - FLOOR - dunes(p.xz), SAND, p, vec2(0.0), 1.0);
  if (p.y > FLOOR + LITTER + 0.05) return s;
  Shape thing = litter(p, s.d);
  float d = smin(s.d, thing.d, 0.03);
  if (thing.d < s.d) s = thing;
  s.d = d;
  return s;
}
`,le=`// The block of light: what reaches each place from the main light, and from the bubbles inside the polyp.
vec4 valueAt(vec3 place){
  float inner = 0.0;
  for (int i = 0; i < BUBBLES; i++){
    vec3 away = place - uBubbles[i].xyz;
    float size = uBubbles[i].w, pulse = 0.6 + 0.4*sin(uTime*1.7 + float(i)*2.1);
    inner += pulse*size*size/(0.02 + dot(away, away));
  }
  return vec4(passage(place, uKey, 0.05, 0.08, 14), inner*4.0*exp(-1.1*max(roughPolyp(place), 0.0)), 0.0, 0.0);
}
`,j=`// Quick answers read from the two blocks: how far the polyp is, and how much light is in the water.
uniform sampler3D uField;
uniform sampler3D uGlow;

const float MELT = 0.50; // how gently the body runs into the floor

/** The blocks are stacked in layers from bottom to top. */
vec3 inRoom(vec3 p){ return ((p - MIDDLE)/ROOM*0.5 + 0.5).xzy; }

/** Outside the block, the least that the distance could be. */
float roughPolyp(vec3 p){
  vec3 nearest = clamp(p, MIDDLE - ROOM, MIDDLE + ROOM);
  float d = textureLod(uField, inRoom(nearest), 0.0).r;
  return p == nearest ? d : length(vec2(max(d, 0.0), distance(p, nearest)));
}

/** The polyp and the floor it has melted into. */
float roughDistance(vec3 p){ return smin(roughPolyp(p), p.y - FLOOR, MELT); }

/** x is the main light, y the light of the bubbles. Beyond the block there is nothing to cast a shadow. */
vec2 airLight(vec3 p){
  vec3 edge = abs(p - MIDDLE)/ROOM;
  float beyond = smoothstep(0.8, 1.0, max(edge.x, max(edge.y, edge.z)));
  return mix(textureLod(uGlow, inRoom(p), 0.0).rg, vec2(1.0, 0.0), beyond);
}

/** Where a ray leaves the block. */
float exitFrom(vec3 from, vec3 dir){
  vec3 far = max((MIDDLE - ROOM - from)/dir, (MIDDLE + ROOM - from)/dir);
  return min(far.x, min(far.y, far.z));
}

/** How much light gets from a place to another: 1 for all of it. Some of it passes through the polyp. \`blur\` is the size of the source. */
float passage(vec3 from, vec3 to, float start, float blur, int steps){
  vec3 dir = to - from;
  float whole = length(dir), light = 1.0, inside = 0.0, t = start;
  dir /= whole;
  float end = min(whole, exitFrom(from, dir));
  for (int i = 0; i < steps && t < end; i++){
    float d = roughPolyp(from + dir*t), stride = clamp(abs(d), 0.06, 0.6);
    light = min(light, 0.5 + 0.5*d/(blur*t + 0.01));
    if (d < 0.0) inside += stride;
    t += stride;
  }
  light = clamp(light, 0.0, 1.0);
  return mix(exp(-inside*2.6/uClear)*0.75, 1.0, light*light*(3.0 - 2.0*light));
}
`,ue=`// Finds what each pixel sees: long strides through the block of distances, then the exact shape for the last few steps.
in vec2 vUv;
layout(location = 0) out vec4 seen;  // light, heat (both squeezed), depth
layout(location = 1) out vec4 moved; // how far what is seen has moved since the last frame

const float DOUBT = WART + 0.03;   // how much nearer the polyp may be than the block says
const float CLOSE = DOUBT + 0.03;  // nearer than this, use the exact shape
const float HORIZON = 17.0;        // beyond this there is only haze
const int STRIDES = 40;
const int STEPS = 34;
const int HAZE_STEPS = 6;

/** How far a ray can safely go: nothing is nearer than this. */
float strideAt(vec3 p){
  float tallest = dot(p.xz, p.xz) < BARE*BARE ? 0.04 : LITTER;
  return min(roughDistance(p) - DOUBT, p.y - FLOOR - tallest);
}

/** Lets the polyp melt into the floor. */
Shape melted(Shape s, Shape ground){
  float d = smin(s.d, ground.d, MELT), melt = clamp(0.5 + 0.5*(s.d - ground.d)/MELT, 0.0, 1.0);
  if (melt > 0.97) s = ground;
  s.melt = melt;
  s.d = d;
  return s;
}

/** Everything there is. */
Shape sceneAt(vec3 p){
  Shape ground = floorAt(p);
  float rough = roughPolyp(p);
  if (rough < MELT + DOUBT) return melted(polyp(p), ground);
  ground.d = min(ground.d, rough - DOUBT); // too far off to melt into the floor here
  return ground;
}

/** The same, close to a place whose shape is known. */
Shape sceneBy(vec3 p, Shape known){
  if (known.part == TENTACLE) return polypBy(p, known);
  Shape ground = floorAt(p);
  if (roughPolyp(p) < MELT + DOUBT) return melted(polypBy(p, known), ground);
  return ground;
}

/** The distance to anything. The exact polyp is only worth its price right next to it. */
float distanceAt(vec3 p){
  float rough = roughPolyp(p);
  if (rough < CLOSE) return sceneAt(p).d;
  return min(smin(rough, floorAt(p).d, MELT), rough - DOUBT);
}

/** Follows a ray to the first thing it meets. Gives the distance, or FAR. */
float find(vec3 dir, float pixel){
  float t = 1.0, d = FAR;
  for (int i = 0; i < STEPS; i++){
    // Neighbouring rays stride together, then close in together, which graphics chips do far faster than a mixture.
    float stride = strideAt(uEye + dir*t);
    for (int k = 0; k < STRIDES && stride > CLOSE - DOUBT && t < HORIZON; k++){
      t += stride;
      stride = strideAt(uEye + dir*t);
    }
    if (t >= HORIZON) return FAR;
    d = distanceAt(uEye + dir*t);
    if (d < pixel*t) return t;
    t += max(d*0.85, pixel*t);
  }
  // Out of steps. Either it was skimming a surface, or it passed one closely on its way down to the sand.
  if (d < 0.05) return t;
  float sand = (FLOOR - uEye.y)/dir.y;
  return sand > t && sand < HORIZON ? sand : FAR;
}

/** The distance to the surface, engraving included. */
float heightBy(vec3 p, Shape known, float pixel){
  Shape s = sceneBy(p, known);
  float d = s.d;
  // Across the edge of a pebble, keep to one kind of engraving: the step between two would look like a cliff.
  if (s.part != known.part) s = known;
  return d + engraving(p, s, pixel);
}

/** The way the surface faces, with its engraving. */
vec3 normalAt(vec3 p, Shape shape, float pixel){
  float e = max(pixel*0.8, 0.0014), here = heightBy(p, shape, pixel);
  vec3 slope;
  for (int i = 0; i < 3; i++){
    vec3 q = p;
    q[i] += e;
    slope[i] = heightBy(q, shape, pixel) - here;
  }
  return normalize(slope);
}

/** Light caught by the water on the way to \`end\`: shafts from above, and the glow of the polyp. */
vec2 haze(vec3 dir, float end, float dither){
  float stride = (min(end, 11.0) - 1.0)/float(HAZE_STEPS);
  vec2 sum = vec2(0.0);
  for (int i = 0; i < HAZE_STEPS; i++){
    vec3 p = uEye + dir*(1.0 + (float(i) + dither)*stride);
    vec2 air = airLight(p);
    float shaft = noises(vec3((p.xz - p.y*0.35)*1.6, uTime*0.12)).x;
    sum += air.x*shaft*shaft*vec2(0.030, 0.0)*smoothstep(-2.5, 2.5, p.y) + air.y*vec2(0.045, 0.010);
  }
  return sum*stride;
}

void main(){
  vec3 dir = uView*normalize(viewRay(vUv + uJitter));
  // Neighbouring pixels start at evenly spread offsets, and again from frame to frame.
  float dither = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uFrame*0.61803399);
  float pixel = pixelAngle();
  float t = find(dir, pixel);
  vec2 light = sky(dir);
  moved = vec4(0.0);
  if (t < FAR){
    vec3 p = uEye + dir*t;
    Shape shape = sceneAt(p);
    light = mix(sky(vec3(dir.x, max(dir.y, 0.0), dir.z)), shade(p, dir, normalAt(p, shape, pixel*t), shape, pixel*t, dither),
      exp(-0.012*t*t*smoothstep(4.0, 12.0, t)));
    moved.xyz = movedSince(shape);
  }
  light += haze(dir, t, dither);
  seen = vec4(squeeze(max(light, 0.0)), t, 1.0);
}
`,M=`// One soft round point of light.
in vec2 vLight;
out vec4 fragColor;
void main(){
  vec2 p = gl_PointCoord*2.0 - 1.0;
  float soft = max(1.0 - dot(p, p), 0.0);
  fragColor = vec4(vLight*soft*soft, 0.0, 1.0);
}
`,N=`// Specks in the water: spawn let go by the crown, and dust that sinks past. Those near the eye are large and soft.
uniform sampler2D uPicture;
out vec2 vLight;

const float SPAWN = 0.18; // share of the specks that come from the polyp

vec3 hash3(float n){ return vec3(hash(vec3(n, 1.7, 4.1)), hash(vec3(n, 8.3, 2.9)), hash(vec3(n, 5.5, 9.2))); }

void main(){
  vec3 seed = hash3(float(gl_VertexID)), more = hash3(float(gl_VertexID) + 7919.0);
  vec3 sway = sin(uTime*(0.25 + 0.4*seed) + more*TAU);
  vec3 p;
  vec2 light;
  if (more.x < SPAWN){
    float life = fract(seed.x + uOoze*(0.10 + 0.10*seed.y)), turn = seed.z*TAU + life*1.5;
    float reach = 0.10 + 1.5*sqrt(more.y)*life;
    p = vec3(cos(turn)*reach, 0.95 + 1.9*life, sin(turn)*reach) + sway*0.12*life;
    light = vec2(0.85, 0.55)*smoothstep(0.0, 0.1, life)*(1.0 - life);
  } else {
    float fall = fract(seed.x - uTime*(0.006 + 0.012*seed.y));
    float turn = seed.z*TAU + uTime*0.02, reach = 6.0*sqrt(more.y);
    p = vec3(cos(turn)*reach, FLOOR + 5.5*fall, sin(turn)*reach) + sway*0.15;
    vec2 air = airLight(p);
    light = (0.05 + 0.30*air.x + 0.6*air.y)*vec2(1.0, 0.15)*smoothstep(0.0, 0.08, fall)*smoothstep(1.0, 0.85, fall);
  }

  vec3 view = (p - uEye)*uView;
  float away = length(view);
  vec2 uv = project(view);
  bool visible = view.z > 0.6 && away < textureLod(uPicture, uv, 0.0).z;
  float perPixel = 1.0/(max(view.z, 0.6)*pixelAngle());
  float size = 0.0035 + 0.006*more.z*more.z;
  float blur = 0.014*max(3.4 - view.z, 0.0); // out of focus close to the eye
  float drawn = min(max((size + blur)*perPixel, 1.4), 40.0);
  vLight = light*min(size*size*perPixel*perPixel*(1.0 + 2.5*blur/size)/(drawn*drawn), 1.0);
  gl_Position = visible ? vec4(uv*2.0 - 1.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = drawn*2.0;
}
`,P=`// The green CRT, at full display resolution. Replaces a CSS filter and four animated page layers.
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
`,F=`// Adds this frame's few samples to the picture carried over from earlier frames.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uMarch;
uniform sampler2D uMoved;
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
  float front = FAR + 1.0; // edges move with whatever is nearest
  ivec2 frontCell = nearest;
  for (int i = 0; i < 9; i++){
    ivec2 cell = nearest + ivec2(i % 3, i / 3) - 1;
    ivec2 inPicture = clamp(cell, ivec2(0), size - 1);
    vec4 light = texelFetch(uMarch, inPicture, 0);
    vec2 away = vec2(cell) + 0.5 - position;
    float weight = exp(-4.0*dot(away, away));
    sum += light*weight;
    total += weight;
    float softWeight = exp(-1.3*dot(away, away));
    softSum += light*softWeight;
    softTotal += softWeight;
    closest = max(closest, weight);
    if (light.z < front){ front = light.z; frontCell = inPicture; }
    mean += light;
    square += light*light;
  }
  vec4 current = sum/total;
  vec4 soft = softSum/softTotal; // for places with no past to smooth out their edges
  mean /= 9.0;
  vec4 spread = sqrt(max(square/9.0 - mean*mean, 0.0))*TOLERANCE + 0.004;

  // Where the matter seen here was one frame ago, in the world and on screen.
  vec3 place = uEye + uView*normalize(viewRay(vUv))*front - texelFetch(uMoved, frontCell, 0).xyz;
  vec2 before = project((place - uLastEye)*uLastView);
  bool known = uHasHistory > 0.5 && all(greaterThan(before, vec2(0.0))) && all(lessThan(before, vec2(1.0)));
  if (!known){
    fragColor = soft;
    return;
  }
  vec4 history = sharpSample(uHistory, before);
  // Something nearer was here a frame ago, so what lies behind it is only now coming into view.
  bool uncovered = history.z < length(place - uLastEye)*0.9;
  history = clamp(history, mean - spread, mean + spread);
  fragColor = max(uncovered ? mix(history, soft, 0.6) : mix(history, current, NEW_LIGHT*closest), 0.0);
}
`,I=`// The polyp as a signed distance function: a soft body with a dished top, and three rings of tentacles round its mouth.
const int BODY = 0;
const int TENTACLE = 1;
const int SAND = 2;
const int PEBBLE = 3;
const int BUD = 4;

struct Shape {
  float d;    // distance to it
  int part;
  vec3 local; // body: angle round, angle up. Tentacle: way along (0 to 1), away from the middle, sideways. Others: from the centre
  vec2 id;    // body: how high a wart stands. Tentacle: ring, place in uArms. Others: a random number
  float melt; // 0 on the polyp, 1 on the floor, and between where they run together
};

const float RADIUS = 1.25;
const float WART = 0.034;
const int RINGS = 3;
const float COUNT[RINGS] = float[](22.0, 16.0, 10.0); // must match pose.ts
const int FIRST[RINGS] = int[](0, 22, 38);            // where each ring starts in uArms
const float ROOT[RINGS] = float[](0.80, 0.61, 0.42);  // distance from the middle, where a tentacle starts
const float RISE[RINGS] = float[](0.93, 0.90, 0.83);  // and height
const float JOIN = 0.07;        // how gently a tentacle runs into the body
const float CROWN_BOTTOM = 0.0; // no tentacle droops below this

/** Slow lumps that wander through the body, from about -0.4 to 0.4. */
float lumps(vec3 p){
  vec3 q = p*1.7 + vec3(0.0, uOoze*0.8, uOoze*0.3);
  vec3 r = q*2.1 + 1.7;
  return 0.22*dot(sin(q), cos(q.yzx)) + 0.08*dot(sin(r), cos(r.yzx));
}

/** The body without its warts. */
float bodyDistance(vec3 p){
  float d = length(p) - RADIUS*(1.0 + 0.015*sin(uOoze*2.6)) + lumps(p)*uLumps;
  d = -smin(-d, length(p - vec3(0.0, 2.2, 0.0)) - 1.4, 0.10); // the dish
  float across = length(p.xz);
  vec2 foot = vec2(across/(1.30 + 0.05*sin(atan(p.z, p.x)*5.0 + uOoze)), (p.y - FLOOR)/0.42);
  d = smin(d, (length(foot) - 1.0)*0.42, 0.75); // it spreads where it holds on to the floor
  d = smin(d, length(vec2(across - 0.15, p.y - 0.84)) - 0.05, 0.09); // the lips
  d = -smin(-d, length((p - vec3(0.0, 0.84, 0.0))*vec3(1.0, 0.45, 1.0)) - 0.085, 0.05); // the mouth
  return d + 0.12*smoothstep(0.85, 0.0, length(p - uFinger)); // a fingertip presses in
}

/** How far a wart lifts the skin. They stand in rows, and none grow on the dish or the foot. */
float warts(vec2 angles){
  vec2 q = angles*vec2(40.0/TAU, 7.5);
  float row = floor(q.y);
  q.x += 0.5*mod(row, 2.0);
  vec2 off = fract(q) - 0.5;
  float size = 0.55 + 0.45*hash(vec3(mod(floor(q.x), 40.0), row, 3.0));
  float dome = max(1.0 - dot(off, off)*9.0/(size*size), 0.0);
  return dome*dome*size*smoothstep(-0.85, -0.55, angles.y)*smoothstep(0.80, 0.55, angles.y);
}

// A tentacle is a vec4 from uArms: length, lean, bend, phase. It is part of a circle, so its distance has a formula.

/** How far a wave pushes the tentacle off its circle, outwards and sideways, at \`s\` along it. */
vec2 swayAt(vec4 arm, float s, float clock){
  return vec2(0.045, 0.060)*s*sin(vec2(s*5.0, s*3.6 + 1.0) - clock*vec2(3.1, 2.4) + arm.w*vec2(1.0, 2.3));
}

/** The middle of a tentacle at \`s\` along it, in the upright plane through it: outwards, upwards. */
vec2 armMiddle(vec4 arm, float s){
  float turn = arm.y + s*arm.z;
  return vec2(cos(arm.y) - cos(turn), sin(turn) - sin(arm.y))/arm.z;
}

/** Where a spot on a tentacle is: outwards, upwards, sideways from its root. */
vec3 armPlace(vec4 arm, vec3 local, float clock){
  float s = local.x*arm.x, angle = arm.y + s*arm.z;
  vec2 sway = swayAt(arm, s, clock);
  return vec3(armMiddle(arm, s) + vec2(cos(angle), -sin(angle))*(sway.x + local.y), sway.y + local.z);
}

float thickness(float along){
  float tip = (along - 0.93)/0.09;
  return mix(0.082, 0.036, along) + 0.034*exp(-tip*tip); // it ends in a bulb
}

/** The distance to one tentacle. \`q\` is outwards, upwards, sideways from its root. \`local\` is as in Shape. */
float armDistance(vec4 arm, vec3 q, out vec3 local){
  vec2 centre = vec2(cos(arm.y), -sin(arm.y))/arm.z;
  vec2 from = (centre - q.xy)*sign(arm.z);
  float whole = arm.x*abs(arm.z);
  float turn = (atan(-from.y, from.x) - arm.y)*sign(arm.z); // angle about the centre, starting from the root
  turn -= TAU*floor((turn - whole*0.5)/TAU + 0.5);
  float s = clamp(turn/abs(arm.z), 0.0, arm.x);
  float angle = arm.y + s*arm.z;
  vec2 along = vec2(sin(angle), cos(angle)), off = q.xy - armMiddle(arm, s), sway = swayAt(arm, s, uOoze);
  local = vec3(s/arm.x, dot(off, vec2(along.y, -along.x)) - sway.x, q.z - sway.y);
  return length(vec3(local.yz, dot(off, along))) - thickness(local.x);
}

/** The distance to a tentacle by its ring and place in uArms. */
float oneTentacle(vec3 p, int ring, int place, out vec3 local){
  float turn = float(place - FIRST[ring])*TAU/COUNT[ring], c = cos(turn), s = sin(turn);
  return armDistance(uArms[place], vec3(c*p.x + s*p.z - ROOT[ring], p.y - RISE[ring], c*p.z - s*p.x), local);
}

/** The nearest tentacle. In each ring this looks at the closest \`looks\` of them, going by angle. */
Shape tentacles(vec3 p, float angle, int looks){
  Shape best = Shape(FAR, TENTACLE, vec3(0.0), vec2(0.0), 0.0);
  if (p.y < CROWN_BOTTOM - 0.3){ best.d = CROWN_BOTTOM - p.y; return best; }
  for (int ring = 0; ring < RINGS; ring++){
    float at = angle*COUNT[ring]/TAU, nearest = floor(at + 0.5), side = at > nearest ? 1.0 : -1.0;
    for (int i = 0; i < looks; i++){
      float number = mod(nearest + (i == 0 ? 0.0 : i == 1 ? side : -side), COUNT[ring]);
      int place = FIRST[ring] + int(number + 0.5);
      vec3 local;
      float d = oneTentacle(p, ring, place, local);
      if (d < best.d){ best.d = d; best.local = local; best.id = vec2(ring, place); }
    }
  }
  return best;
}

/** The polyp, without its warts, for the block of distances. */
float bareDistance(vec3 p){
  float arm = tentacles(p, atan(p.z, p.x), 3).d;
  // A tentacle that was not looked at may hang lower than its neighbours, so claim no more room than there is up to it.
  float unseen = length(p.xz)*sin(1.5*TAU/COUNT[0]) - 0.17;
  return smin(bodyDistance(p), min(arm, max(unseen, 0.12)), JOIN);
}

/** The body, with its warts. */
Shape body(vec3 p, float angle){
  Shape s = Shape(bodyDistance(p), BODY, vec3(angle, asin(clamp(p.y/length(p), -1.0, 1.0)), 0.0), vec2(0.0), 0.0);
  s.id.x = warts(s.local.xy);
  s.d -= WART*s.id.x;
  return s;
}

/** The polyp, in full. */
Shape polyp(vec3 p){
  float angle = atan(p.z, p.x);
  Shape skin = body(p, angle), arm = tentacles(p, angle, 2);
  float d = smin(skin.d, arm.d, JOIN);
  if (arm.d < skin.d) skin = arm;
  skin.d = d;
  return skin;
}

/** The polyp close to a place whose shape is known, which saves looking for the nearest tentacle again. */
Shape polypBy(vec3 p, Shape known){
  Shape skin = body(p, atan(p.z, p.x));
  if (known.part != TENTACLE) return skin;
  float d = oneTentacle(p, int(known.id.x), int(known.id.y), known.local);
  known.d = smin(skin.d, d, JOIN);
  return known;
}

/** How far the matter at a place has moved since the last frame. */
vec3 movedSince(Shape s){
  if (s.part != TENTACLE) return vec3(0.0);
  int ring = int(s.id.x), place = int(s.id.y);
  vec3 way = armPlace(uArms[place], s.local, uOoze) - armPlace(uLastArms[place], s.local, uLastOoze);
  float turn = float(place - FIRST[ring])*TAU/COUNT[ring], c = cos(turn), sn = sin(turn);
  return vec3(c*way.x - sn*way.z, way.y, sn*way.x + c*way.z);
}
`,L=`// Fills eight neighbouring layers of a block at once. The shader that uses this says what goes at each place.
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
  return valueAt(MIDDLE + (vec3(vUv.x, (uFirstLayer + i + 0.5)/uLayers, vUv.y)*2.0 - 1.0)*ROOM);
}
void main(){
  layer0 = inLayer(0.0); layer1 = inLayer(1.0); layer2 = inLayer(2.0); layer3 = inLayer(3.0);
  layer4 = inLayer(4.0); layer5 = inLayer(5.0); layer6 = inLayer(6.0); layer7 = inLayer(7.0);
}
`,R=`// What everything is made of, and how light falls on it. Light is a pair of brightnesses:
// x is ordinary light, y is heat, which the tube shows as a paler colour.

/** Fades out detail that would be finer than a pixel, so that it does not shimmer. \`finest\` is how many fit in a unit. */
float drawable(float finest, float pixel){ return clamp(1.8 - pixel*finest, 0.0, 1.0); }

/** Ridges of sand, pushed up by the swell. */
float sandRidges(vec3 p){
  float bend = noises(p*1.1).x*5.0 + noises(p*2.9).y*1.2;
  float wave = 0.5 + 0.5*sin(p.x*13.0 + p.z*5.0 + bend*1.7);
  return wave*wave;
}

/** How far the surface is pushed in, in world units. \`pixel\` is the width of a pixel there. */
float engraving(vec3 p, Shape s, float pixel){
  if (s.part == TENTACLE) return 0.0022*cos(s.local.x*150.0)*drawable(110.0, pixel) - 0.003*noises(p*26.0).x;
  if (s.part == BODY){
    float pores = noises(p*34.0).x*0.6 + noises(p*15.0).y;
    float side = cos(s.local.y), pleats = cos(s.local.x*(s.local.y > 0.75 ? 48.0 : 24.0));
    return 0.0045*pores*drawable(60.0, pixel) + 0.010*side*pleats*smoothstep(-0.8, -0.45, s.local.y)
      - 0.016*s.melt*sandRidges(p);
  }
  if (s.part == PEBBLE) return 0.008*noises(p*22.0 + s.id.x*30.0).x + 0.005*noises(p*50.0).y*drawable(60.0, pixel);
  if (s.part == BUD) return 0.0035*cos(atan(s.local.z, s.local.x)*12.0)*smoothstep(1.0, 0.5, abs(s.local.y));
  return -0.022*sandRidges(p) - 0.006*noises(p*42.0).x*drawable(70.0, pixel);
}

/** The bright net that light makes below a rippling surface: thin lines where two drifting noises are equal. */
float ripplesOfLight(vec3 p){
  vec2 q = p.xz - uKey.xz/uKey.y*p.y;
  vec2 bend = noises(vec3(q*1.3, uTime*0.20)) - 0.5;
  vec2 large = noises(vec3(q*2.6 + bend*1.6, uTime*0.45)), small = noises(vec3(q.yx*5.2 - bend*1.8, uTime*0.55 + 7.0));
  float net = exp(-abs(large.x - large.y)*14.0) + 0.6*exp(-abs(small.x - small.y)*11.0);
  return net*net;
}

/** Open water: brighter towards the surface, where the light ripples. */
vec2 sky(vec3 dir){
  float up = clamp(dir.y*0.5 + 0.5, 0.0, 1.0);
  vec2 surface = dir.xz/max(dir.y, 0.12);
  float shimmer = noises(vec3(surface*2.2, uTime*0.25)).x*noises(vec3(surface*5.0, uTime*0.4)).y;
  return vec2(0.005 + 0.075*up*up*up + 0.9*shimmer*smoothstep(0.25, 0.9, dir.y), 0.12*shimmer*smoothstep(0.5, 1.0, dir.y));
}

/** How open the space above a surface is: corners and crevices come out darker. */
float openSpace(vec3 p, vec3 normal){
  float closed = 0.0, weight = 1.0;
  for (int i = 1; i <= 4; i++){
    float h = 0.045*float(i*i) + 0.03;
    closed += max(h - roughDistance(p + normal*h), 0.0)/h*weight;
    weight *= 0.75;
  }
  return clamp(1.0 - closed*0.42, 0.0, 1.0);
}

/** The glassy bubbles that a ray meets inside the body. */
vec2 bubblesAlong(vec3 p, vec3 dir, float end){
  vec2 light = vec2(0.0);
  for (int i = 0; i < BUBBLES; i++){
    vec3 from = p - uBubbles[i].xyz;
    float size = uBubbles[i].w, near = -dot(from, dir);
    float missed = dot(from, from) - near*near, room = size*size - missed;
    if (room < 0.0 || near < 0.0 || near > end) continue;
    float t = near - sqrt(room);
    vec3 normal = (from + dir*t)/size;
    float edge = 1.0 + dot(normal, dir), glint = max(dot(reflect(dir, normal), normalize(uKey)), 0.0);
    float pulse = 0.6 + 0.4*sin(uTime*1.7 + float(i)*2.1);
    light += exp(-max(t, 0.0)*1.1/uClear)*(vec2(0.35, 0.12)*pulse + edge*edge*edge*vec2(1.6, 0.9)*pulse + pow(glint, 24.0)*vec2(2.0, 2.0));
  }
  return light;
}

/** Follows light through the body: past thin walls that divide it, and the gut in the middle. */
vec2 within(vec3 p, vec3 dir, float dither){
  const float STRIDE = 0.18;
  float clear = 1.0, t = STRIDE*(0.2 + dither);
  vec2 light = vec2(0.0);
  for (int i = 0; i < 12; i++){
    vec3 q = p + dir*t;
    float deep = -roughPolyp(q);
    if ((deep < 0.0 && t > 0.2) || q.y < FLOOR) break;
    float across = length(q.xz), angle = atan(q.z, q.x) + 0.10*sin(q.y*3.0 + uOoze);
    float wall = pow(abs(cos(angle*12.0)), 18.0)*smoothstep(0.30, 0.55, across)*smoothstep(0.0, 0.10, deep);
    float gut = smoothstep(0.30, 0.20, across + 0.05*sin(q.y*11.0 - uOoze*4.0))*smoothstep(-1.2, -0.7, q.y);
    float stuff = 0.38 + 8.0*wall + 3.0*gut;
    vec2 air = airLight(q);
    light += clear*stuff*STRIDE*(vec2(0.62, 0.04)*air.x + vec2(0.55, 0.22)*air.y);
    clear *= exp(-stuff*STRIDE*0.85/uClear);
    t += STRIDE;
  }
  return light + bubblesAlong(p, dir, t);
}

/** Light on sand and pebbles. */
vec2 dryLight(float albedo, float slant, float reach, float net, float open, vec2 air){
  return vec2(albedo*(max(slant, 0.0)*reach*(0.28 + 0.75*net) + open*0.15 + air.y*0.55*open), albedo*air.y*0.18);
}

vec2 shade(vec3 p, vec3 dir, vec3 normal, Shape s, float pixel, float dither){
  vec3 toKey = normalize(uKey - p);
  float facing = clamp(-dot(normal, dir), 0.0, 1.0), slant = dot(normal, toKey);
  float open = openSpace(p, normal), net = ripplesOfLight(p);
  float reach = passage(p + normal*0.05, uKey, 0.04 + 0.04*dither, 0.07, 14);
  vec2 air = airLight(p + normal*0.08);
  vec3 mirror = reflect(dir, normal);
  float shine = max(dot(mirror, toKey), 0.0);

  if (s.part == SAND || s.part == PEBBLE){
    float grit = noises(p*60.0).x, albedo = s.part == SAND ? 0.30 + 0.28*grit + 0.18*sandRidges(p) : 0.26 + 0.6*s.id.y*grit;
    vec2 light = dryLight(albedo, slant, reach, net, open, air);
    float spark = smoothstep(0.93, 1.0, noises(p*75.0).y)*drawable(75.0, pixel);
    return light + spark*reach*vec2(0.5, 0.2);
  }

  // Wet flesh: light goes in, wanders, and comes out again.
  float fresnel = 0.03 + 0.97*pow(1.0 - facing, 5.0), rim = pow(1.0 - facing, uRim);
  vec2 gloss = reach*(pow(shine, 160.0)*vec2(2.6, 2.2) + pow(shine, 22.0)*vec2(0.22, 0.05)) + fresnel*sky(mirror)*1.6*open;
  float soaked = max(slant*0.6 + 0.4, 0.0)*reach*(0.55 + 0.7*net*max(normal.y, 0.0));
  vec2 light;
  if (s.part == TENTACLE){
    float along = s.local.x, tip = smoothstep(0.80, 0.97, along);
    float beat = pow(0.5 + 0.5*sin(along*7.0 - uOoze*9.0 + s.id.y*2.4), 6.0);
    float bands = 0.35 + 0.65*smoothstep(-0.3, 0.5, sin(along*30.0 + 2.0*noises(p*9.0).x));
    float thin = 1.0 - facing*0.45; // light shows most where little flesh is in the way
    light = vec2(0.34*bands*soaked + (0.05 + 0.07*bands)*reach*thin*uClear + 0.02*open, 0.0);
    light += vec2(0.30, 0.10)*air.y*open + facing*(tip*(0.16 + 0.60*beat)*vec2(1.0, 0.65) + beat*(1.0 - tip)*vec2(0.10, 0.02));
  } else if (s.part == BUD){
    float heart = exp(-3.0*dot(s.local - vec3(0.0, 0.7, 0.0), s.local - vec3(0.0, 0.7, 0.0)));
    float pulse = 0.6 + 0.4*sin(uTime*0.9 + s.id.y*TAU);
    light = vec2(0.35*soaked + 0.12*uClear*reach + 0.05*open, 0.0) + heart*pulse*vec2(0.9, 0.45);
  } else {
    vec3 bent = refract(dir, normalize(mix(normal, normalize(p), 0.75)), 0.80); // small bumps would only blur what lies inside
    light = vec2(0.13*soaked*(1.0 + 0.9*s.id.x) + 0.03*open, 0.0) + s.id.x*vec2(0.05, 0.01);
    // Freckles and pale stripes in the skin let more or less of the inside show.
    float freckles = smoothstep(0.60, 0.42, noises(p*24.0).x*0.55 + noises(p*53.0).y*0.45);
    float stripes = 0.5 + 0.5*cos(s.local.x*24.0);
    light += 0.60*within(p, bent, dither)*(1.0 - fresnel)*(1.0 - s.melt)*(0.52 + 0.26*freckles + 0.45*stripes*stripes);
    // The foot spreads out into a thin film of slime over the sand.
    light = mix(light, dryLight(0.34 + 0.2*sandRidges(p), slant, reach, net, open, air), s.melt*0.85);
  }
  vec3 press = p - uFinger;
  light += exp(-9.0*dot(press, press))*vec2(0.22, 0.10); // a faint glint under the finger
  return light + gloss*(1.0 - 0.9*s.melt) + rim*(0.25 + 0.35*reach)*open*vec2(0.9, 0.16)*(1.0 - s.melt);
}
`,z={w:112,h:112,layers:72},B={w:64,h:64,layers:40},V=4,H=4,U=32,W=2.4,de=16,et=6e3,tt=6,nt=.75,rt=.5,it=class{gl;draw;grain;field;glow;passes;targets=null;lastView=null;lastPose=null;frame=0;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer());let t=this.draw=new ie(e);this.grain=function(e,t){let n=_(e,e.TEXTURE_3D,e.REPEAT),r=new Uint8Array(t**3*2),i=1;for(let e=0;e<r.length;e++)i=Math.imul(i,1664525)+0x3c6ef35f|0,r[e]=(i>>>16^i>>>24)&255;return e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texStorage3D(e.TEXTURE_3D,1,e.RG8,t,t,t),e.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t,t,t,e.RG,e.UNSIGNED_BYTE,r),n}(e,U),this.field=g(e,1,z.w,z.h,z.layers),this.glow=g(e,2,B.w,B.h,B.layers),this.passes={field:t.pass(I+L+se),glow:t.pass(j+L+le),march:t.pass(I+j+ce+R+ue),resolve:t.pass(F),copy:t.pass(oe),motes:d(e,j+N,M),bloom:t.pass(ae),present:t.pass(P)}}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let a=(e,t)=>Math.max(1,Math.ceil(e/t)),o=(e,t)=>function(e,t,n,r){let i=f(e,t,n,r);return{...i,...p(e,[i],n,r)}}(this.gl,e,a(r,t),a(i,t));this.targets={march:function(e,t,n){let r=f(e,4,t,n),i=f(e,4,t,n);return{first:r,second:i,...p(e,[r,i],t,n)}}(this.gl,a(r,W),a(i,W)),picture:o(4,1),previousPicture:o(4,1),scene:o(2,1),bloom:Array.from({length:tt},(e,t)=>o(2,2**(t+1)))},this.lastView=null}render(e){this.targets&&(this.writeFrameBlock(e,this.targets),this.measureShape(),this.drawPolyp(this.targets),this.drawAir(this.targets),this.drawBloom(this.targets),this.present(this.targets),this.lastView=e.view,this.lastPose=e.pose,this.frame++)}writeFrameBlock({seconds:e,view:t,pose:n,finger:r,light:i},{scene:a,march:o}){let s=this.lastView??t,c=this.lastPose??n,l=this.frame%de+1;this.gl.bufferData(this.gl.UNIFORM_BUFFER,new Float32Array([...K(t.axes),...K(s.axes),...t.eye,e,...s.eye,this.frame%256,a.w,a.h,(q(l,2)-.5)/o.w,(q(l,3)-.5)/o.h,t.field,+!!this.lastView,n.ooze,c.ooze,...i,n.lumps,...r,n.rim,...n.bubbles.flatMap(({place:e,size:t})=>[...e,t]),...G(n.arms),...G(c.arms),n.clear,0,0,0]),this.gl.DYNAMIC_DRAW)}measureShape(){let{passes:e,field:t,glow:n}=this;this.refresh(t,V,e.field,{}),this.refresh(n,H,e.glow,{uField:t})}refresh({slabs:e},t,n,r){e.forEach((i,a)=>{this.frame>0&&(a+this.frame)%t!==0||this.draw.fill(n,i,r,{uFirstLayer:a*8,uLayers:e.length*8})})}drawPolyp(e){let{draw:t,passes:n,field:r,glow:i,grain:a}=this;t.fill(n.march,e.march,{uField:r,uGlow:i,uGrain:a}),[e.picture,e.previousPicture]=[e.previousPicture,e.picture],t.fill(n.resolve,e.picture,{uMarch:e.march.first,uMoved:e.march.second,uHistory:e.previousPicture})}drawAir({picture:e,scene:t}){let{draw:n,passes:r,glow:i}=this;n.fill(r.copy,t,{uPicture:e}),n.adding(()=>n.points(r.motes,et,{uPicture:e,uGlow:i}))}drawBloom({scene:e,bloom:t}){let{draw:n,passes:{bloom:r}}=this;t.forEach((i,a)=>n.fill(r,i,{uSource:a===0?e:t[a-1]},{uThreshold:a===0?rt:0,uGain:1})),n.adding(()=>{for(let e=t.length-1;e>0;e--)n.fill(r,t[e-1],{uSource:t[e]},{uThreshold:0,uGain:nt})})}present({scene:e,bloom:t}){this.draw.fill(this.passes.present,null,{uScene:e,uBloom:t[0]},{uPageWidth:window.innerWidth,uPageHeight:window.innerHeight})}freeTargets(){if(!this.targets)return;let{march:e,picture:t,previousPicture:n,scene:r,bloom:i}=this.targets;h(this.gl,e);for(let e of[t,n,r,...i])m(this.gl,e);this.targets=null}};function G(e){return e.flatMap(({length:e,lean:t,bend:n,phase:r})=>[e,t,n,r])}function K(e){return e.flatMap(e=>[...e,0])}function q(e,t){let n=0;for(let r=e,i=1/t;r>0;r=Math.floor(r/t),i/=t)n+=r%t*i;return n}var J=.006,at=.132,ot=-.17,st=1.1,ct=4.8,Y=2.1,lt=class{light=[0,0];finger=[0,0];yaw=.4;pitch=.28;pointer=null;grip=null;constructor(e){e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.pointer=Z(t),this.grip=[t.clientX,t.clientY]}),e.addEventListener(`pointermove`,e=>{this.pointer=Z(e),this.grip&&this.turn(e,this.grip)});for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,()=>{this.grip=null})}advance(e,t){this.grip||(this.yaw+=at*t);let n=this.pointer??[Math.sin(e*.31)*.8,Math.sin(e*.21+1.4)*.7];X(this.light,n,ct,t),X(this.finger,n,Y,t)}turn({clientX:e,clientY:t},[n,r]){this.yaw+=(e-n)*J,this.pitch=Math.min(Math.max(this.pitch+(t-r)*J,ot),st),this.grip=[e,t]}};function X(e,t,n,r){let i=1-Math.exp(-n*r);e[0]+=(t[0]-e[0])*i,e[1]+=(t[1]-e[1])*i}function Z({clientX:e,clientY:t}){return[e/window.innerWidth*2-1,1-t/window.innerHeight*2]}function ut(e,n,r){let l=new ne,u=new lt(e),d=new C,f=matchMedia(`(prefers-reduced-motion: reduce)`),p=0,m=performance.now(),h=()=>{if(n.isContextLost())return;let g=performance.now(),_=g-m,v=Math.min(_,50)/1e3*(f.matches?.15:1);m=g,p+=v,l.record(_),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),r.resize(e.width,e.height,l.sceneScale(e.width,e.height)),u.advance(p,v);let y=e.width/e.height,b=function(e,n,r){let s=[Math.sin(e)*Math.cos(n),Math.sin(n),Math.cos(e)*Math.cos(n)],c=t(s,-1),l=i(a(c,[0,1,0]));return{eye:$(o,t(s,5.6)),axes:[l,a(l,c),c],field:.41*Math.max(1,1.25/r)}}(u.yaw,u.pitch,y),x=s(b,u.finger,y),S=d.advance(p,v,x);r.render({seconds:p,view:b,pose:S,finger:x,light:c(b,u.light)}),requestAnimationFrame(h)};h()}function Q(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var e=document.getElementById(`canvas`);if(!(e instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)Q(`This piece needs WebGL2 with half-float textures.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{ut(e,t,new it(t))}catch(e){if(t.isContextLost())return;console.error(e),Q(`This graphics chip could not run the piece.`)}}})(e);