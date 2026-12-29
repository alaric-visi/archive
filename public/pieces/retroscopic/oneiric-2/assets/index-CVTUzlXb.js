(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var $=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],t=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],n=(e,n)=>$(e,t(n,-1)),r=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],i=e=>t(e,1/Math.hypot(...e)),a=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],o=2.1;function s({eye:e,axes:[n,a,s],field:c},[l,u],d){let f=i($(s,$(t(n,l*d*c),t(a,u*c)))),p=-r(e,f),m=r(e,e)-p*p;return $(e,t(f,p-Math.sqrt(Math.max(o*o-m,0))))}var c=`// Shared by every shader. The order of this block must match writeFrameBlock in renderer.ts.
const int FLOWERS = 3;        // must match pose.ts
const int MAX_RIPPLES = 8;    // this and RIPPLE_LIFE must match visitor.ts
const float RIPPLE_LIFE = 5.5; // seconds that a click gives light
const float SHAKING = 3.5;     // seconds that it shakes the shape
const float RIPPLE_SPEED = 2.1;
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
  float uNerve;     // brightness of the nerve inside the knot
  vec3 uCursor;     // the place in the world under the pointer
  float uStir;      // how fast the pointer is moving
  vec4 uRipples[MAX_RIPPLES];  // place, age
  vec4 uKnot;                  // slide, lift, swell, spin
  vec4 uLastKnot;              // the same, one frame ago
  mat3 uFlowerAxes[FLOWERS];    // the way each flower faces is the middle column
  vec4 uFlower[FLOWERS];        // place, size
  mat3 uLastFlowerAxes[FLOWERS];
  vec4 uLastFlower[FLOWERS];
  vec3 uOpen;                  // how far each of the three flowers has opened
  float uBreath;               // how swollen everything is
};

const float TAU = 6.2831853;
const float FAR = 60.0; // the depth given to the sky
const vec3 ROOM = vec3(3.9, 2.4, 3.9); // half the size of the space the two blocks cover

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

/** How much of the ring of a click is at a place. \`sharpness\` is how thin the ring is. */
float ringAt(vec3 p, vec4 ripple, float sharpness){
  float off = (length(p - ripple.xyz) - ripple.w*RIPPLE_SPEED)*sharpness;
  return exp(-off*off);
}
`;function l(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler3D;
${c}
#line 1
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??``;throw e.deleteShader(r),Error(`Shader compile failed: ${t}`)}return r}function u(e,t,n){let r=[l(e,e.VERTEX_SHADER,t),l(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(i)}`);let a=e.getUniformBlockIndex(i,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(i,a,0);let o={},s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(o[n]=r)}return{handle:i,uniforms:o}}function d(e,t,n,r){let i=g(e,e.TEXTURE_2D,e.CLAMP_TO_EDGE);return e.texStorage2D(e.TEXTURE_2D,1,t===2?e.RG16F:e.RGBA16F,n,r),i}function f(e,t,n,r){let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i);let a=t.map((t,n)=>e.COLOR_ATTACHMENT0+n);return t.forEach(({tex:t},n)=>e.framebufferTexture2D(e.FRAMEBUFFER,a[n],e.TEXTURE_2D,t,0)),e.drawBuffers(a),_(e),{fb:i,w:n,h:r}}function p(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}function m(e,{fb:t,first:n,second:r}){e.deleteFramebuffer(t),e.deleteTexture(n.tex),e.deleteTexture(r.tex)}function h(e,t,n,r){let i=g(e,e.TEXTURE_3D,e.CLAMP_TO_EDGE);e.texStorage3D(e.TEXTURE_3D,1,e.RG16F,t,n,r);let a=Array.from({length:8},(t,n)=>e.COLOR_ATTACHMENT0+n),o=Array.from({length:r/8},(r,o)=>{let s=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,s),a.forEach((t,n)=>e.framebufferTextureLayer(e.FRAMEBUFFER,t,i.tex,0,o*8+n)),e.drawBuffers(a),_(e),{fb:s,w:t,h:n}});return{...i,slabs:o}}function g(e,t,n){let r=e.createTexture();return e.bindTexture(t,r),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(t,e.TEXTURE_WRAP_S,n),e.texParameteri(t,e.TEXTURE_WRAP_T,n),e.texParameteri(t,e.TEXTURE_WRAP_R,n),{tex:r,kind:t}}function _(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}var ee=2*Math.PI,te=17e5,v=[1,.85,.7,.55,.42],y=18.5,b=60,x=8,S=.92,ne=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(te/(e*t)))*v[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<b))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=y?this.recover():(this.smoothWindows=0,this.step<v.length-1?this.step++:(t>this.fullDetailMs*S&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<x||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},re=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,C=class{gl;noVertices;constructor(e){this.gl=e,this.noVertices=e.createVertexArray()}pass(e){return u(this.gl,re,e)}fill(e,t,n,r={}){let{gl:i}=this;i.bindFramebuffer(i.FRAMEBUFFER,t?.fb??null),i.viewport(0,0,t?.w??i.canvas.width,t?.h??i.canvas.height),this.use(e,n,r),i.drawArrays(i.TRIANGLES,0,3)}points(e,t,n){this.use(e,n,{}),this.gl.drawArrays(this.gl.POINTS,0,t)}adding(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),e(),t.disable(t.BLEND)}use(e,t,n){let{gl:r}=this;r.useProgram(e.handle),r.bindVertexArray(this.noVertices),Object.entries(t).forEach(([t,{tex:n,kind:i}],a)=>{r.activeTexture(r.TEXTURE0+a),r.bindTexture(i,n),r.uniform1i(e.uniforms[t],a)});for(let[t,i]of Object.entries(n))r.uniform1f(e.uniforms[t],i)}},w=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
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
`,T=`// Lays down the finished sculpture at its true brightness, ready for the stars and specks to be added on top.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uPicture;
void main(){ fragColor = vec4(unsqueeze(texture(uPicture, vUv).rg), 0.0, 1.0); }
`,E=`// The block of distances: how far each place is from the sculpture, and which place on the knot it is nearest to.
vec4 valueAt(vec3 place){ return vec4(bareDistance(place), 0.0, 0.0); }
`,D=`// The block of light: what reaches each place from the main light, and from the nerve and the hearts of the flowers.
vec4 valueAt(vec3 place){
  if (roughDistance(place) < -0.15) return vec4(0.0);
  vec2 us, aways;
  nearestTwo(place/uBreath, us, aways);
  float inner = (0.25 + pulse(us.x))/(1.0 + 14.0*aways.x*aways.x) + (0.25 + pulse(us.y))/(1.0 + 14.0*aways.y*aways.y);
  for (int i = 0; i < FLOWERS; i++){
    vec3 away = place/uBreath - uFlower[i].xyz;
    inner += 0.55*uOpen[i]/(1.0 + 16.0*dot(away, away));
  }
  vec3 toEdge = 1.0 - abs(place)/ROOM;
  inner *= smoothstep(0.0, 0.3, min(toEdge.x, min(toEdge.y, toEdge.z))); // so that the glow has no visible box around it
  return vec4(passage(place, uKey, 0.08, 0.08, 14), inner*uNerve, 0.0, 0.0);
}
`,O=`// The curve that the coral grows along: a trefoil that winds twice around the middle and three times around itself.
// \`u\` runs from 0 to TAU along it. \`phase\` is uKnot or uLastKnot.
const float RING = 1.7;
const float LOBE = 0.55;

vec3 knotPoint(float u, vec4 phase, out vec3 slope){
  float a = 3.0*u + phase.x, b = 2.0*u + phase.x*0.5, c = 5.0*u - phase.y;
  float ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b);
  float r = RING + LOBE*ca, dr = -3.0*LOBE*sa;
  slope = vec3(dr*cb - 2.0*r*sb, 3.0*LOBE*ca + 1.25*cos(c), dr*sb + 2.0*r*cb);
  return vec3(r*cb, LOBE*sa + 0.25*sin(c), r*sb);
}

/** The directions across the curve: away from the middle of its lobe, sideways, and along. */
mat3 knotFrame(float u, vec4 phase, vec3 slope){
  float a = 3.0*u + phase.x, b = 2.0*u + phase.x*0.5;
  vec3 along = normalize(slope);
  vec3 outwards = vec3(cos(a)*cos(b), sin(a), cos(a)*sin(b));
  outwards = normalize(outwards - along*dot(outwards, along));
  return mat3(outwards, cross(along, outwards), along);
}

/** A short piece of the knot around one point, treated as if it were straight. */
struct Piece {
  float u;
  vec3 middle;
  mat3 across;  // sideways twice, then along
  float speed;  // how far the curve goes for each step of u
  float girth;  // half the thickness of the braid
};

Piece pieceAt(float u){
  vec3 slope;
  vec3 middle = knotPoint(u, uKnot, slope);
  return Piece(u, middle, knotFrame(u, uKnot, slope), length(slope), 0.42 + 0.09*sin(4.0*u + uKnot.z));
}

/** Moves a guess along the curve towards the place nearest to p. */
float settle(vec3 p, float u){
  vec3 slope;
  vec3 off = p - knotPoint(u, uKnot, slope);
  return u + clamp(dot(off, slope)/dot(slope, slope), -0.25, 0.25);
}

/** The two passes of the curve on this side of the middle: where each is nearest to p, and how far away that is. The nearest is first. */
void nearestTwo(vec3 p, out vec2 us, out vec2 aways){
  float guess = 0.5*atan(p.z, p.x) - 0.25*uKnot.x;
  vec3 unused;
  us = vec2(settle(p, settle(p, guess)), settle(p, settle(p, guess + 0.5*TAU)));
  aways = vec2(distance(p, knotPoint(us.x, uKnot, unused)), distance(p, knotPoint(us.y, uKnot, unused)));
  if (aways.y < aways.x){ us = us.yx; aways = aways.yx; }
}

/** Waves of light that run along the coral. */
float pulse(float u){ return pow(0.5 + 0.5*sin(3.0*u - uTime*1.1), 6.0); }
`,k=`// Quick answers read from the two blocks: how far the sculpture is, and how much light is in the air.
uniform sampler3D uField;
uniform sampler3D uGlow;

/** The blocks are stacked in layers from bottom to top. */
vec3 inRoom(vec3 p){ return (p/ROOM*0.5 + 0.5).xzy; }

float roughDistance(vec3 p){ return textureLod(uField, inRoom(p), 0.0).r; }

/** The nearest place on the knot. Never blended, since neighbours may be near different parts of it. */
float roughPlace(vec3 p){
  ivec3 size = textureSize(uField, 0);
  return texelFetch(uField, clamp(ivec3(inRoom(p)*vec3(size)), ivec3(0), size - 1), 0).g;
}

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
`,ie=`// Finds what each pixel sees: long strides through the block of distances, then the exact shape for the last few steps.
in vec2 vUv;
layout(location = 0) out vec4 seen;  // light, heat (both squeezed), depth
layout(location = 1) out vec4 moved; // how far what is seen has moved since the last frame

const float DOUBT = POLYP_HEIGHT + 0.03; // how much nearer the surface may be than the block says
const float CLOSE = DOUBT + 0.03;        // nearer than this, use the exact shape
const int STRIDES = 40;
const int STEPS = 28;
const int HAZE_STEPS = 10;

struct Hit {
  float t;     // distance along the ray, or FAR
  Shape shape;
  Piece piece; // the part of the knot that it is on, or near
};

/** Follows a ray to the sculpture. */
Hit find(vec3 dir, vec2 range, float pixel){
  Hit hit;
  float t = range.x, caution = shaken() ? 0.8 : 1.0, d = FAR;
  for (int i = 0; i < STEPS; i++){
    // Neighbouring rays stride together, then close in together, which graphics chips do far faster than a mixture.
    float rough = roughDistance(uEye + dir*t);
    for (int k = 0; k < STRIDES && rough > CLOSE && t < range.y; k++){
      t += (rough - DOUBT)*caution;
      rough = roughDistance(uEye + dir*t);
    }
    if (t >= range.y) break;
    vec3 p = uEye + dir*t;
    vec4 warp = warped(p);
    hit.piece = pieceAt(settle(warp.xyz, roughPlace(p)));
    hit.shape = sculpture(p, warp, hit.piece);
    d = hit.shape.d;
    if (d < pixel*t*1.4) break;
    t += max(d*caution, pixel*t*2.0);
  }
  hit.t = t < range.y && d < pixel*t*4.0 ? t : FAR; // a ray that ran out of steps while skimming the surface counts as well
  return hit;
}

/** The way the surface faces, with its engraving. */
vec3 normalAt(vec3 p, Hit hit, float pixel){
  float e = max(pixel*0.8, 0.0012), here = hit.shape.d + engraving(hit.shape, pixel);
  vec3 slope;
  for (int i = 0; i < 3; i++){
    vec3 q = p;
    q[i] += e;
    Shape s = sculpture(q, warped(q), hit.piece);
    slope[i] = s.d + engraving(s, pixel) - here;
  }
  return normalize(slope);
}

/** Light caught by the air on the way to \`end\`. */
vec2 haze(vec3 dir, float start, float end, float dither){
  float stride = (end - start)/float(HAZE_STEPS);
  vec2 sum = vec2(0.0);
  for (int i = 0; i < HAZE_STEPS; i++) sum += airLight(uEye + dir*(start + (float(i) + dither)*stride));
  return sum.y*stride*vec2(0.045, 0.009) + sum.x*stride*vec2(0.004, 0.0);
}

void main(){
  vec3 dir = uView*normalize(viewRay(vUv + uJitter));
  // Neighbouring pixels start at evenly spread offsets, and again from frame to frame.
  float dither = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uFrame*0.61803399);
  float pixel = pixelAngle();
  vec2 range = crossing(uEye, dir);
  bool inside = range.x < range.y;
  float t = FAR;
  vec2 light;
  moved = vec4(0.0);
  Hit hit;
  if (inside){ hit = find(dir, range, pixel); t = hit.t; }
  if (t < FAR){
    vec3 p = uEye + dir*t;
    light = shade(p, dir, normalAt(p, hit, pixel*t), hit.shape, pixel*t, dither);
    moved.xyz = movedSince(p, hit.shape);
  } else light = sky(dir);
  if (inside) light += haze(dir, range.x, min(t, range.y), dither);
  seen = vec4(squeeze(max(light, 0.0)), t, 1.0);
}
`,ae=`// One soft round point of light: a star or a speck.
in vec2 vLight;
out vec4 fragColor;
void main(){
  vec2 p = gl_PointCoord*2.0 - 1.0;
  float soft = max(1.0 - dot(p, p), 0.0);
  fragColor = vec4(vLight*soft*soft, 0.0, 1.0);
}
`,oe=`// Specks in the air: spores let go by the coral, and dust that drifts past. Those near the eye are large and soft.
uniform sampler2D uPicture;
out vec2 vLight;

const float SPORES = 0.45; // share of the specks that come from the coral

void main(){
  float id = float(gl_VertexID);
  vec3 seed = hash3(id), more = hash3(id + 7919.0);
  vec3 sway = sin(uTime*(0.25 + 0.4*seed) + more*TAU);
  vec3 p;
  vec2 light;
  if (more.x < SPORES){
    float life = fract(seed.x + uTime*(0.05 + 0.05*seed.y));
    float u = seed.z*TAU, turn = more.y*TAU;
    vec3 slope;
    vec3 middle = knotPoint(u, uKnot, slope);
    mat3 across = knotFrame(u, uKnot, slope);
    vec3 away = across*vec3(cos(turn), sin(turn), 0.0);
    p = (middle + away*(0.45 + 0.9*life) + vec3(0.0, 0.5*life*life, 0.0))*uBreath + sway*0.10*life;
    light = (0.10 + 0.35*uWake + 0.7*pulse(u))*vec2(1.0, 0.7)*smoothstep(0.0, 0.1, life)*(1.0 - life);
  } else {
    float rise = fract(seed.x + uTime*(0.006 + 0.010*seed.y));
    float turn = seed.z*TAU + uTime*0.03 + rise*1.5, reach = 5.4*sqrt(more.y);
    p = vec3(cos(turn)*reach, (rise*2.0 - 1.0)*2.6, sin(turn)*reach) + sway*0.15;
    vec2 air = airLight(p);
    light = (0.06 + 0.12*air.x + 0.5*air.y)*vec2(1.0, 0.2)*smoothstep(0.0, 0.12, rise)*smoothstep(1.0, 0.85, rise);
  }
  for (int i = 0; i < int(uRippleCount); i++) // a click lights the air as it passes
    light += ringAt(p, uRipples[i], 3.0)*strength(uRipples[i].w)*vec2(0.5, 0.35);

  vec3 view = (p - uEye)*uView;
  float away = length(view);
  vec2 uv = project(view);
  bool visible = view.z > 0.6 && away < textureLod(uPicture, uv, 0.0).z;
  float perPixel = 1.0/(max(view.z, 0.6)*pixelAngle());
  float size = 0.0035 + 0.006*more.z*more.z;
  float blur = 0.014*max(4.2 - view.z, 0.0); // out of focus close to the eye
  float drawn = min(max((size + blur)*perPixel, 1.4), 40.0);
  vLight = light*min(size*size*perPixel*perPixel*(1.0 + 2.5*blur/size)/(drawn*drawn), 1.0);
  gl_Position = visible ? vec4(uv*2.0 - 1.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = drawn*2.0;
}
`,A=`// The green CRT, at full display resolution. Replaces a CSS filter and four animated page layers.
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
`,j=`// Adds this frame's few samples to the picture carried over from earlier frames.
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
  float fresh = shaken() ? 2.0*NEW_LIGHT : NEW_LIGHT; // clicks shake the shape too fast for old light to be trusted
  history = clamp(history, mean - spread, mean + spread);
  fragColor = max(uncovered ? mix(history, soft, 0.6) : mix(history, current, fresh*closest), 0.0);
}
`,M=`// The sculpture as a distance: a braid of three strands that follows the knot, dressed in polyps, and three flowers in orbit.
uniform sampler3D uGrain;

const float CORAL = 0.0; // the parts of a shape: skin between the polyps,
const float POLYP = 1.0;
const float VESSEL = 2.0; // the smooth strand,
const float NERVE = 3.0; // the bright thread inside the braid,
const float PETAL = 4.0;
const float HEART = 5.0; // and the middle of a flower

struct Shape {
  float d;     // distance to the surface
  float part;
  float u;     // where along the knot, or which flower
  float seed;  // a random number for this polyp or strand of coral
  float glow;  // how much of a glowing tip or mouth is here
  float depth; // 0 at the middle of the braid or flower, 1 at the outside
  vec3 local;  // the place as the ornament sees it
};

const float SMOOTH_STRAND = 2.0; // the last of the three has no polyps
const float STRAND_OUT = 0.62;   // how far the strands are from the middle of the braid, and how thick,
const float STRAND_THICK = 0.41; // as shares of its girth
const float TWISTS = 9.0;     // turns that the strands make about each other
const float PLACES = 130.0;   // polyps along a strand
const float ROWS = 6.0;       // and around it. Even, because every other row is shifted
const float ARMS = 10.0;
const float POLYP_HEIGHT = 0.09;
const float FLOWER_REACH = 1.12; // the furthest that petals get from the middle, in units of its size
const float MELT = 0.07;      // how far apart the coral and a flower begin to fuse

/** Two smooth noises from 0 to 1, with bumps one apart. */
vec2 noises(vec3 p){
  vec3 i = floor(p), f = fract(p);
  return textureLod(uGrain, (i + f*f*(3.0 - 2.0*f) + 0.5)/GRAIN_SIZE, 0.0).rg;
}

float smin(float a, float b, float k){
  float h = max(k - abs(a - b), 0.0)/k;
  return min(a, b) - h*h*k*0.25;
}
/** A rod that is thinner at one end. */
float rod(vec3 p, vec3 a, vec3 b, float thickA, float thickB){
  vec3 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba)/dot(ba, ba), 0.0, 1.0);
  return length(pa - ba*h) - mix(thickA, thickB, h);
}
/** Folds the plane into one of \`count\` equal slices, so that what is drawn once along x appears all the way round. */
vec2 slice(vec2 p, float count, float shift){
  float each = TAU/count, turn = atan(p.y, p.x) + shift;
  turn -= each*round(turn/each);
  return length(p)*vec2(cos(turn), sin(turn));
}
/** Lays the plane out like bricks. Gives the place in the nearest one, from -0.5 to 0.5, and its column and row. */
vec4 bricks(vec2 p){
  float row = round(p.y);
  p.x += 0.5*mod(row, 2.0);
  vec2 brick = vec2(round(p.x), row);
  return vec4(p - brick, brick);
}

/** Space bulges under the pointer, bends as the piece wakes, breathes, and is shaken by clicks. w is how startled the coral is. */
vec4 warped(vec3 p){
  vec3 fromCursor = p - uCursor;
  p -= fromCursor*0.15*exp(-length(fromCursor)*0.65)*(1.0 + min(uStir, 0.3)*5.0);
  float startled = 0.0;
  for (int i = 0; i < int(uRippleCount); i++){
    float age = uRipples[i].w;
    if (age > SHAKING) continue; // its light lasts longer, but it no longer moves anything
    vec3 away = p - uRipples[i].xyz;
    float d = length(away);
    float calm = smoothstep(0.0, 0.2, age)*smoothstep(SHAKING, 1.5, age);
    p += away/(d + 1e-3)*sin(d*3.2 - age*5.5)*exp(-age*0.55 - d*0.32)*0.13*calm;
    startled += smoothstep(0.1, -0.1, d - age*RIPPLE_SPEED)*smoothstep(-2.6, -0.3, d - age*RIPPLE_SPEED)*exp(-d*0.25)*calm;
  }
  float bend = sin(length(p)*0.22 + uTime*0.028)*0.32*uWake;
  float s = sin(bend), c = cos(bend);
  return vec4(vec3(c*p.x + s*p.z, p.y, c*p.z - s*p.x)/uBreath, min(startled, 1.0));
}

struct Strand {
  float d;
  float index;
  float radius;
  float depth;
  float u;
  float turn;  // around the strand
};

/** The nearest of the three strands of the braid. */
Strand strandAt(vec3 p, Piece piece){
  vec3 q = (p - piece.middle)*piece.across;
  float u = piece.u + q.z/piece.speed, each = TAU/3.0;
  float turn = atan(q.y, q.x) - TWISTS*u - uKnot.w;
  float k = round(turn/each), away = length(q.xy);
  turn -= k*each;
  vec2 inStrand = away*vec2(cos(turn), sin(turn)) - vec2(piece.girth*STRAND_OUT, 0.0);
  float radius = piece.girth*STRAND_THICK;
  return Strand((length(inStrand) - radius)*0.93, mod(k, 3.0), radius, away/piece.girth, u, atan(inStrand.y, inStrand.x));
}

/**
 * One polyp: a cup and a ring of arms, which gather into a bud when it closes. Measured in its own radii.
 * x is the distance and y how much of a glowing tip or mouth is here.
 */
vec2 polyp(vec3 q, float open){
  float r = length(q.xy);
  float cup = length(vec2(r - 0.52, q.z - 0.20)) - 0.17;
  vec3 arm = vec3(slice(q.xy, ARMS, 0.0), q.z);
  vec3 root = vec3(0.46, 0.0, 0.28);
  vec3 elbow = mix(vec3(0.40, 0.0, 0.62), vec3(0.74, 0.0, 0.72), open);
  vec3 tip = mix(vec3(0.17, 0.0, 0.88), vec3(1.10, 0.0, 0.84), open);
  float arms = min(rod(arm, root, elbow, 0.09, 0.075), rod(arm, elbow, tip, 0.075, 0.045));
  float bead = length(arm - tip) - 0.095;
  float mouth = smoothstep(0.42, 0.05, r)*smoothstep(0.55, 0.15, q.z);
  return vec2(smin(cup, min(arms, bead), 0.08), max(smoothstep(0.07, 0.0, bead), mouth*0.7));
}

/** How far a polyp has opened: with the mood of the piece, near the pointer, and not while startled. */
float openness(float seed, vec3 world, float startled){
  vec3 fromCursor = world - uCursor;
  float open = 0.30 + 0.55*uWake + 0.22*sin(uTime*(0.35 + 0.4*seed) + seed*40.0) + 0.55*exp(-dot(fromCursor, fromCursor)*1.6);
  return clamp(open, 0.0, 1.0)*(1.0 - 0.9*startled);
}

/** Where a polyp stands. */
struct Place {
  vec2 inBrick; // from its middle, from -0.5 to 0.5
  vec2 size;    // of the brick
  vec2 seeds;   // two random numbers that belong to it
};

Place placeAt(Strand strand, float speed){
  vec4 brick = bricks(vec2(strand.u*PLACES, strand.turn*ROWS)/TAU);
  vec3 name = vec3(mod(brick.zw, vec2(PLACES, ROWS)), strand.index);
  return Place(brick.xy, vec2(speed*TAU/PLACES, strand.radius*TAU/ROWS),
    vec2(hash(name*7.31 + 3.7), hash(name*3.17 + 11.0)));
}

/** A strand with its polyps. */
Shape withPolyps(vec3 world, float startled, Strand strand, float speed){
  Place place = placeAt(strand, speed);
  float seed = place.seeds.x, radius = min(place.size.x, place.size.y)*mix(0.36, 0.50, sqrt(seed));
  vec3 q = vec3((place.inBrick - (place.seeds - 0.5)*vec2(0.20, 0.10))*place.size, strand.d)/radius;
  vec2 p = polyp(q, openness(seed, world, startled));
  p.x *= radius;
  Shape s = Shape(p.x, POLYP, strand.u, seed, p.y, strand.depth, q);
  if (strand.d < p.x) s = Shape(strand.d, CORAL, strand.u, strand.index*0.37 + 0.1, 0.0, strand.depth, vec3(strand.u, strand.turn, length(q.xy)));
  vec2 toEdge = (0.5 - abs(place.inBrick))*place.size;
  // Another polyp may stand in the next brick, so step no further than a little way in, or down to where polyps reach.
  s.d = min(smin(p.x, strand.d, radius*0.25), max(min(toEdge.x, toEdge.y) + 0.045, strand.d - POLYP_HEIGHT*0.95));
  return s;
}

/** The braid with everything that grows on it. */
Shape coral(vec3 world, vec4 warp, Piece piece){
  Strand strand = strandAt(warp.xyz, piece);
  Shape s = Shape(strand.d, VESSEL, strand.u, 0.0, 0.0, strand.depth, vec3(strand.u, strand.turn, 0.0));
  if (strand.index == SMOOTH_STRAND) s.d += 0.006*cos(strand.u*PLACES*2.0 + strand.turn); // hoops, like those of a windpipe
  else if (strand.d < POLYP_HEIGHT*1.4) s = withPolyps(world, warp.w, strand, piece.speed);
  else s.d -= POLYP_HEIGHT; // too far away to draw polyps, but not to step past them
  float nerve = strand.depth*piece.girth - 0.028 - 0.010*sin(strand.u*60.0 - uTime*3.0);
  if (nerve < s.d) s = Shape(nerve, NERVE, strand.u, 0.0, 0.0, 0.0, vec3(0.0));
  return s;
}

/** A ring of petals around the y axis. \`lean\` is how far they have fallen outwards. y and z are the place on the petal. */
vec3 petals(vec3 m, float count, float shift, float lean, float reach){
  vec2 fold = slice(m.xz, count, shift);
  float across = fold.y, s = sin(lean), c = cos(lean);
  float along = fold.x*s + m.y*c, height = m.y*s - fold.x*c;
  float t = clamp(along/reach, 0.0, 1.0);
  height += 0.16*reach*sin(t*3.6) - 1.1*across*across/reach + 0.012*sin(across*70.0/reach)*t; // hollow, with a pleated edge
  float width = reach*0.40*pow(max(sin(3.1416*pow(t, 0.72)), 0.0), 0.75);
  vec3 outside = max(vec3(abs(across) - width, abs(along - reach*0.5) - reach*0.5, abs(height) - 0.007), 0.0);
  return vec3((length(outside) - 0.008)*0.72, t, clamp(across/max(width, 0.06), -1.0, 1.0));
}

/** One flower, in units of its own size. */
Shape flower(vec3 m, int index){
  float away = length(m), open = uOpen[index], id = float(index);
  Shape s = Shape(away - FLOWER_REACH, PETAL, id, 0.0, 0.0, away, vec3(0.0));
  if (s.d > 0.12) return s;
  s.d = FAR;
  for (int i = 0; i < 3; i++){
    float ring = float(i), count = 9.0 - 2.0*ring;
    vec3 petal = petals(m, count, ring*0.35 + id, mix(0.12, 1.50, open) - ring*0.36*open, 1.0 - 0.17*ring);
    if (petal.x < s.d) s = Shape(petal.x, PETAL, id, 0.0, 0.0, away, vec3(petal.yz, 0.0));
  }
  // Threads around a bead, each with a bright tip.
  vec3 bead = m - vec3(0.0, 0.10, 0.0);
  vec3 thread = vec3(slice(m.xz, 11.0, 0.0), m.y).xzy;
  vec3 tip = vec3(0.10 + 0.26*open, 0.50 - 0.08*open, 0.0);
  float tipAway = length(thread - tip) - 0.032;
  float heart = min(length(bead) - 0.13, min(rod(thread, vec3(0.05, 0.1, 0.0), tip, 0.016, 0.010), tipAway));
  if (heart < s.d) s = Shape(heart, HEART, id, 0.0, smoothstep(0.03, 0.0, tipAway)*0.9 + smoothstep(0.20, 0.10, length(bead))*0.5, 0.0, bead);
  return s;
}

/** The flowers, as far as they come nearer than \`limit\`. */
Shape flowers(vec3 p, float limit){
  Shape s = Shape(limit, PETAL, 0.0, 0.0, 0.0, 1.0, vec3(0.0));
  for (int i = 0; i < FLOWERS; i++){
    vec3 m = p - uFlower[i].xyz;
    float size = uFlower[i].w;
    if (length(m) - size*FLOWER_REACH > s.d) continue;
    Shape f = flower(m*uFlowerAxes[i]/size, i);
    f.d *= size;
    if (f.d < s.d) s = f;
  }
  return s;
}

/** Everything near one piece of the knot, in full detail. */
Shape sculpture(vec3 world, vec4 warp, Piece piece){
  Shape s = coral(world, warp, piece), f = flowers(warp.xyz, s.d + MELT);
  float melted = smin(s.d, f.d, MELT); // flowers fuse with the coral as they pass
  if (f.d < s.d) s = f;
  s.d = melted;
  return s;
}

/** Everything without polyps, for the block of distances. y is the nearest place on the knot. */
vec2 bareDistance(vec3 world){
  vec3 p = warped(world).xyz;
  vec2 us, aways;
  nearestTwo(p, us, aways);
  float knot = aways.x - 0.55; // plenty for places that are far away
  if (knot < 0.6) knot = strandAt(p, pieceAt(us.x)).d;
  if (aways.y < 1.1) knot = min(knot, strandAt(p, pieceAt(us.y)).d);
  return vec2(smin(knot, flowers(p, knot + MELT).d, MELT), us.x);
}

/** How far the matter at a place has moved since the last frame. */
vec3 movedSince(vec3 world, Shape s){
  vec3 p = warped(world).xyz;
  if (s.part >= PETAL){
    int i = int(s.u);
    return p - uLastFlower[i].xyz - uLastFlowerAxes[i]*((p - uFlower[i].xyz)*uFlowerAxes[i]);
  }
  Piece piece = pieceAt(s.u);
  vec3 q = (p - piece.middle)*piece.across, lastSlope;
  float turn = uKnot.w - uLastKnot.w, sn = sin(turn), cs = cos(turn);
  vec3 last = knotPoint(s.u, uLastKnot, lastSlope);
  return p - last - knotFrame(s.u, uLastKnot, lastSlope)*vec3(cs*q.x + sn*q.y, cs*q.y - sn*q.x, q.z);
}
`,N=`// Fills eight neighbouring layers of a block at once. The shader that uses this says what goes at each place.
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
`,P=`// What the sculpture is made of, and how light falls on it. Light is a pair of brightnesses:
// x is ordinary light, y is heat, which the tube shows as a paler colour.

struct Surface {
  float albedo;
  float gloss;
  float thin;  // how much light comes through from behind
  vec2 glow;
};

/** Noise on the skin of a strand. \`n\` sets how fine it is, and must be whole: only then does the skin join up where the knot closes. */
vec2 skinNoise(Shape s, float n){ return noises(vec3(s.local.x*GRAIN_SIZE*n/TAU, s.local.y*n*0.22, s.seed*40.0)); }

/** Fades out detail that would be finer than a pixel, so that it does not shimmer. \`finest\` is how many fit in a unit. */
float drawable(float finest, float pixel){ return clamp(1.8 - pixel*finest, 0.0, 1.0); }

/** Small round grains packed over the skin, no two rows alike. */
float granules(Shape s){
  vec2 around = vec2(PLACES, ROWS)*7.0;
  vec4 brick = bricks(s.local.xy*around/TAU + skinNoise(s, 5.0)*2.5);
  float size = 0.30 + 0.20*hash(vec3(mod(brick.zw, around), s.seed*50.0));
  return sqrt(max(1.0 - dot(brick.xy, brick.xy)/(size*size), 0.0));
}

/** The net of fibres in the wall of the vessel. */
float web(Shape s, float pixel){
  vec2 bend = skinNoise(s, 6.0) - 0.5;
  vec2 q = vec2(s.local.x*70.0 + s.local.y*2.0, s.local.x*70.0 - s.local.y*2.0) + bend*1.6;
  vec2 line = abs(fract(q) - 0.5);
  return max(smoothstep(0.38, 0.48, line.x), smoothstep(0.38, 0.48, line.y))*drawable(110.0, pixel);
}

/** The veins of a petal: a rib up the middle, and finer ones fanning out from it. */
float ribs(vec3 local){
  float side = abs(local.y);
  float fan = abs(fract(side*3.0 - local.x*4.0) - 0.5)*2.0;
  return max(smoothstep(0.10, 0.02, side), smoothstep(0.30, 0.0, fan)*0.6)*smoothstep(0.0, 0.15, local.x);
}

/** How far the surface is pushed in, in world units. \`pixel\` is the width of a pixel there. */
float engraving(Shape s, float pixel){
  if (s.part == CORAL) return 0.014*skinNoise(s, 9.0).x - 0.010*granules(s)*drawable(150.0, pixel);
  if (s.part == POLYP) return 0.0015*cos(s.local.z*46.0)*smoothstep(0.25, 0.5, s.local.z)*drawable(220.0, pixel); // rings along the arms
  if (s.part == VESSEL) return 0.010*web(s, pixel);
  if (s.part == PETAL) return -0.004*ribs(s.local);
  if (s.part == HEART) return 0.006*cos(s.local.x*90.0)*cos(s.local.y*90.0)*cos(s.local.z*90.0);
  return 0.0;
}

/** The ring of light a click sends out. */
vec2 clickLight(vec3 p){
  float light = 0.0;
  for (int i = 0; i < int(uRippleCount); i++) light += ringAt(p, uRipples[i], 5.0)*exp(-uRipples[i].w*0.4)*strength(uRipples[i].w);
  return min(light, 1.0)*vec2(0.55, 0.35);
}

Surface surfaceAt(Shape s, float facing, float pixel){
  float wave = pulse(s.u);
  if (s.part == NERVE) return Surface(0.2, 0.0, 0.0, uNerve*(0.30 + 0.9*wave)*(0.3 + facing)*vec2(1.0, 0.6));
  if (s.part == HEART) return Surface(0.5, 0.4, 0.2, s.glow*uNerve*vec2(1.1, 0.8));
  if (s.part == PETAL){
    float rib = ribs(s.local), edge = smoothstep(0.86, 1.0, abs(s.local.y))*smoothstep(0.15, 0.6, s.local.x);
    vec2 glow = (rib*0.16*(1.2 - s.local.x) + edge*0.10 + 1.3*s.local.x*exp(-s.local.x*4.0))*(0.7 + 0.6*uWake)*vec2(1.0, 0.45);
    return Surface(0.45 + 0.30*rib, 0.35, 0.8, glow);
  }
  if (s.part == VESSEL){
    // Light runs through the vessel, seen best where the wall is looked straight through.
    float beads = pow(0.5 + 0.5*sin(s.u*24.0 - uTime*2.2), 10.0);
    vec2 within = (0.02 + 0.12*wave + (0.35 + 0.65*uWake)*beads)*facing*facing*vec2(0.9, 0.55);
    float net = web(s, pixel);
    return Surface(0.10 + 0.20*net, 0.9 - 0.5*net, 0.4, within*(1.0 - 0.6*net) + net*(0.02 + 0.30*wave)*vec2(1.0, 0.4));
  }
  if (s.part == POLYP){
    float lit = s.glow*(0.16 + 0.35*uWake + 1.3*wave + 0.35*step(0.86, s.seed));
    return Surface((0.36 + 0.45*s.seed)*(0.40 + 0.85*smoothstep(0.1, 0.8, s.local.z)), 0.30, 0.40, lit*vec2(1.0, 0.65));
  }
  float patches = skinNoise(s, 4.0).x, speck = granules(s);
  float ring = smoothstep(0.35, 0.0, abs(s.local.z - 1.05)); // paler around the foot of each polyp
  return Surface((0.05 + 0.24*patches + 0.26*speck)*(1.0 + 0.5*ring), 0.15, 0.12, wave*speck*speck*vec2(0.16, 0.08));
}

/** How open the space above a surface is: corners and crevices come out darker. */
float openSpace(vec3 p, vec3 normal){
  float closed = 0.0, weight = 1.0;
  for (int i = 1; i <= 4; i++){
    float h = 0.05*float(i*i) + 0.03;
    closed += max(h - roughDistance(p + normal*h), 0.0)/h*weight;
    weight *= 0.75;
  }
  return clamp(1.0 - closed*0.40, 0.0, 1.0);
}

/** Slow layers of haze behind everything. Soft, and never sharp. */
vec2 sky(vec3 dir){
  vec3 p = dir*2.2 + vec3(0.0, 0.0, uTime*0.025);
  vec2 warp = noises(p*1.2) - 0.5;
  p += vec3(warp, warp.x - warp.y)*1.5;
  float cloud = noises(p).x*0.55 + noises(p.zxy*2.1 + 3.7).x*0.30 + noises(p.yzx*4.3 - uTime*0.018).y*0.15;
  return vec2(0.004 + 0.075*smoothstep(0.35, 0.85, cloud)*(0.6 + 0.4*dir.y), 0.0);
}

/** What a glossy surface mirrors, felt out roughly. */
vec2 reflection(vec3 p, vec3 dir, float dither){
  float t = 0.12 + 0.06*dither, d = 1.0, end = crossing(p, dir).y;
  for (int i = 0; i < 12 && t < end; i++){
    d = roughDistance(p + dir*t);
    if (d < 0.02) break;
    t += max(d, 0.05);
  }
  if (d > 0.05) return sky(dir)*2.0 + vec2(0.05*smoothstep(-0.2, 0.9, dir.y), 0.0);
  vec2 light = airLight(p + dir*(t - 0.10));
  return vec2(0.02 + 0.25*light.x + 0.5*light.y, 0.2*light.y);
}

vec2 shade(vec3 p, vec3 dir, vec3 normal, Shape s, float pixel, float dither){
  float facing = clamp(-dot(normal, dir), 0.0, 1.0);
  Surface surface = surfaceAt(s, facing, pixel);
  float open = openSpace(p, normal);
  vec2 air = airLight(p + normal*0.10);

  vec3 toKey = normalize(uKey - p);
  float slant = dot(normal, toKey);
  float reach = passage(p + normal*0.05, uKey, 0.05 + 0.04*dither, 0.06, 18);
  float diffuse = max(slant, 0.0)*reach;
  float through = surface.thin*(max(-slant, 0.0)*0.7 + 0.15)*reach;
  vec3 mirror = reflect(dir, normal);
  float shine = pow(max(dot(mirror, toKey), 0.0), mix(14.0, 90.0, surface.gloss))*reach*surface.gloss;

  vec3 toCursor = uCursor*1.25 - p;
  float lamp = max(dot(normal, normalize(toCursor)), 0.0)/(0.6 + dot(toCursor, toCursor))*0.40;

  float within = smoothstep(1.05, 0.25, s.depth); // the nerve and the hearts light what faces the middle
  float film = 0.5 + 0.5*cos(TAU*(facing*1.4 + s.u*0.8)); // bands of colour, as on a bubble
  float rim = pow(1.0 - facing, 4.0);

  vec2 light = vec2(surface.albedo*(open*(0.045 + 0.07*air.x) + 0.95*diffuse + 0.8*through + lamp*open), 0.0);
  light += surface.albedo*air.y*(open*(0.06 + 0.9*within) + 0.45*surface.thin*surface.thin)*vec2(1.0, 0.35);
  light += shine*vec2(1.3, 0.7) + rim*open*(0.10 + 0.22*surface.gloss)*vec2(1.0, 0.12);

  float polish = surface.gloss*(0.10 + 0.65*pow(1.0 - facing, 3.0))*open*(0.6 + 0.8*film);
  if (polish > 0.05) light += polish*reflection(p + normal*0.05, mirror, dither);
  return light + surface.glow + clickLight(p)*(0.05 + 1.3*surface.albedo)*(0.3 + 0.7*facing);
}
`,F=5.5,I=Math.sqrt(38),L=8e-4,R=.06,z=.06,B=class{pointer=[0,0];ripples=[];stir=0;wakefulness=.05;target=[0,0];speed=[0,0];clicks=[];interest=0;constructor(e){e.addEventListener(`pointermove`,e=>{this.target=H(e),this.interest+=L}),e.addEventListener(`pointerdown`,e=>{this.target=H(e),this.clicks.push(this.target),this.interest+=R})}advance(e){this.follow(0,e),this.follow(1,e),this.stir+=(Math.hypot(...this.speed)*.02-this.stir)*V(17,e),this.interest*=1-V(z,e);let t=Math.min(.15+this.interest*1.4,1);this.wakefulness+=(t-this.wakefulness)*V(.5,e);for(let t of this.ripples)t.age+=e;for(;this.ripples.length>0&&this.ripples[0].age>F;)this.ripples.shift()}land(e,t){for(let n of this.clicks)this.ripples.push({place:s(e,n,t),age:0});this.clicks.length=0,this.ripples.length>8&&this.ripples.splice(0,this.ripples.length-8)}follow(e,t){let n=this.pointer[e]-this.target[e],r=(this.speed[e]+I*n)*t,i=Math.exp(-I*t);this.pointer[e]=this.target[e]+(n+r)*i,this.speed[e]=(this.speed[e]-I*r)*i}};function V(e,t){return 1-Math.exp(-e*t)}function H({clientX:e,clientY:t}){return[e/window.innerWidth*2-1,1-t/window.innerHeight*2]}var U={w:128,h:128,layers:80},W={w:64,h:64,layers:40},se=3,G=3,K=32,q=2.2,ce=16,le=7e3,ue=6,de=.75,et=.5,tt=class{gl;draw;grain;field;glow;passes;targets=null;lastView=null;lastPose=null;frame=0;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer());let t=this.draw=new C(e);this.grain=function(e,t){let n=g(e,e.TEXTURE_3D,e.REPEAT),r=new Uint8Array(t**3*2),i=1;for(let e=0;e<r.length;e++)i=Math.imul(i,1664525)+0x3c6ef35f|0,r[e]=(i>>>16^i>>>24)&255;return e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texStorage3D(e.TEXTURE_3D,1,e.RG8,t,t,t),e.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t,t,t,e.RG,e.UNSIGNED_BYTE,r),n}(e,K),this.field=h(e,U.w,U.h,U.layers),this.glow=h(e,W.w,W.h,W.layers),this.passes={field:t.pass(O+M+N+E),glow:t.pass(O+k+N+D),march:t.pass(O+M+k+P+ie),resolve:t.pass(j),copy:t.pass(T),motes:u(e,O+k+oe,ae),bloom:t.pass(w),present:t.pass(A)}}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let a=(e,t)=>Math.max(1,Math.ceil(e/t)),o=(e,t)=>function(e,t,n,r){let i=d(e,t,n,r);return{...i,...f(e,[i],n,r)}}(this.gl,e,a(r,t),a(i,t));this.targets={march:function(e,t,n){let r=d(e,4,t,n),i=d(e,4,t,n);return{first:r,second:i,...f(e,[r,i],t,n)}}(this.gl,a(r,q),a(i,q)),picture:o(4,1),previousPicture:o(4,1),scene:o(2,1),bloom:Array.from({length:ue},(e,t)=>o(2,2**(t+1)))},this.lastView=null}render(e,t,n,r){this.targets&&(this.writeFrameBlock(e,t,n,r,this.targets),this.measureShape(),this.drawSculpture(this.targets),this.drawAir(this.targets),this.drawBloom(this.targets),this.present(this.targets),this.lastView=t,this.lastPose=n,this.frame++)}writeFrameBlock(e,t,n,r,{scene:i,march:a}){let o=this.lastView??t,c=this.lastPose??n,l=this.frame%ce+1,u=Array.from({length:8},(e,t)=>r.ripples[t]).flatMap(e=>e?[...e.place,e.age]:[0,0,0,0]);this.gl.bufferData(this.gl.UNIFORM_BUFFER,new Float32Array([...J(t.axes),...J(o.axes),...t.eye,e,...o.eye,this.frame%256,i.w,i.h,(Z(l,2)-.5)/a.w,(Z(l,3)-.5)/a.h,t.field,+!!this.lastView,r.wakefulness,r.ripples.length,...nt(e,t),function(e,t){return .8+.7*t+.2*Math.sin(e*.9)}(e,r.wakefulness),...s(t,r.pointer,i.w/i.h),r.stir,...u,...Y(n.knot),...Y(c.knot),...X(n.flowers),...X(c.flowers),...n.flowers.map(({open:e})=>e),n.breath]),this.gl.DYNAMIC_DRAW)}measureShape(){let{passes:e,field:t,glow:n,grain:r}=this;this.refresh(t,se,e.field,{uGrain:r}),this.refresh(n,G,e.glow,{uField:t})}refresh({slabs:e},t,n,r){e.forEach((i,a)=>{this.frame>0&&(a+this.frame)%t!==0||this.draw.fill(n,i,r,{uFirstLayer:a*8,uLayers:e.length*8})})}drawSculpture(e){let{draw:t,passes:n,field:r,glow:i,grain:a}=this;t.fill(n.march,e.march,{uField:r,uGlow:i,uGrain:a}),[e.picture,e.previousPicture]=[e.previousPicture,e.picture],t.fill(n.resolve,e.picture,{uMarch:e.march.first,uMoved:e.march.second,uHistory:e.previousPicture})}drawAir({picture:e,scene:t}){let{draw:n,passes:r,field:i,glow:a}=this;n.fill(r.copy,t,{uPicture:e}),n.adding(()=>n.points(r.motes,le,{uPicture:e,uField:i,uGlow:a}))}drawBloom({scene:e,bloom:t}){let{draw:n,passes:{bloom:r}}=this;t.forEach((i,a)=>n.fill(r,i,{uSource:a===0?e:t[a-1]},{uThreshold:a===0?et:0,uGain:1})),n.adding(()=>{for(let e=t.length-1;e>0;e--)n.fill(r,t[e-1],{uSource:t[e]},{uThreshold:0,uGain:de})})}present({scene:e,bloom:t}){this.draw.fill(this.passes.present,null,{uScene:e,uBloom:t[0]},{uPageWidth:window.innerWidth,uPageHeight:window.innerHeight})}freeTargets(){if(!this.targets)return;let{march:e,picture:t,previousPicture:n,scene:r,bloom:i}=this.targets;m(this.gl,e);for(let e of[t,n,r,...i])p(this.gl,e);this.targets=null}};function nt(e,{eye:n}){let r=Math.atan2(n[2],n[0])-.95+.25*Math.sin(e*.21)+.15*Math.cos(e*.13);return t(i([Math.cos(r),.75+.4*Math.cos(e*.17),Math.sin(r)]),7)}function J(e){return e.flatMap(e=>[...e,0])}function Y({slide:e,lift:t,swell:n,spin:r}){return[e,t,n,r]}function X(e){return[...e.flatMap(({axes:e})=>J(e)),...e.flatMap(({place:e,size:t})=>[...e,t])]}function Z(e,t){let n=0;for(let r=e,i=1/t;r>0;r=Math.floor(r/t),i/=t)n+=r%t*i;return n}function rt(e,r,o){let s=new ne,c=new B(e),l=matchMedia(`(prefers-reduced-motion: reduce)`),u=0,d=performance.now(),f=()=>{if(r.isContextLost())return;let p=performance.now(),m=p-d,h=Math.min(m,50)/1e3;d=p,u+=h*(l.matches?.15:1),s.record(m),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),o.resize(e.width,e.height,s.sceneScale(e.width,e.height));let g=e.width/e.height;c.advance(h);let _=function(e,t,r){let o=e*.065+t[0]*.45,s=6.2+Math.sin(e*.03)*.7,c=.8+Math.sin(e*.045)*.55+t[1]*.7,l=[Math.cos(o)*s,c,Math.sin(o)*s],u=i(n([Math.sin(e*.02)*.5,Math.sin(e*.05)*.15,Math.cos(e*.018)*.35],l)),d=i(a(u,[0,1,0]));return{eye:l,axes:[d,a(d,u),u],field:.27322404371584696*Math.max(1,1.3/r)}}(u,c.pointer,g);c.land(_,g),o.render(u,_,function(e,n){return{knot:{slide:e*.18+n*.6,lift:e*.3,swell:e*.4,spin:e*.12},flowers:Array.from({length:3},(r,o)=>function(e,n,r){let o=n*.22+e*ee/3,s=2.6+.5*Math.sin(n*.15+e*1.3),c=[Math.cos(o),0,Math.sin(o)];return{axes:function(e,n){let r=i(e),o=i(a(r,[0,0,1])),s=a(o,r),c=Math.cos(n),l=Math.sin(n);return[$(t(o,c),t(s,l)),r,$(t(s,c),t(o,-l))]}($(c,[.35*Math.sin(n*.17+e*2.1),.75,.35*Math.cos(n*.13+e)]),n*.25+e),place:$(t(c,s),[0,Math.sin(o*1.4+e)*1.4,0]),size:(.62+.24*r)*(.85+.15*Math.sin(n*.5+e*1.7)),open:Math.min(.45+.4*r+.15*Math.sin(n*.31+e*2.4),1)}}(o,e,n)),breath:1+.045*Math.sin(e*.12)+.025*Math.sin(e*.07+1.7)}}(u,c.wakefulness),c),requestAnimationFrame(f)};f()}function Q(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var e=document.getElementById(`canvas`);if(!(e instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)Q(`This piece needs WebGL2 with half-float textures.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{rt(e,t,new tt(t))}catch(e){if(t.isContextLost())return;console.error(e),Q(`This graphics chip could not run the piece.`)}}})(e);