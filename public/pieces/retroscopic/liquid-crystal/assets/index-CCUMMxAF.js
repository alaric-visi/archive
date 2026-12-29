(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=(e,t,n,r)=>({min:e,max:t,cyclesPerSecond:n*.03,phase:r}),t={startDepth:e(.175,.8,1,0),foldX:e(1.1,3.2,.5,1.05),foldY:e(4.85,6,.4,2.09),shrink:e(4,5.75,.5,3.14),toneOffset:e(0,1,.45,4.19),toneScale:e(1.2,4,.15,5.24)},n={x:e(-1.02,-.52,.31,.4),y:e(-.06,.2,.43,0),height:e(1,1.5,.23,5.2)},r=({min:e,max:t,cyclesPerSecond:n,phase:r},i)=>e+(t-e)*(Math.sin(i*n*Math.PI*2+r)+1)/2,i=(e,t)=>Object.fromEntries(Object.entries(e).map(([e,n])=>[e,r(n,t)])),a=e=>i(t,e),o=e=>i(n,e),s=`// Shared by every shader. The order of this block must match writeFrameBlock in renderer.ts.
layout(std140) uniform Frame {
  vec4 uFold;       // how far each fold shifts x and y; how much steps shrink per fold; starting depth
  vec3 uView;       // centre and height of the window, in the crystal's own units
  float uTime;      // seconds
  vec3 uLastView;   // the same, one frame ago
  float uHasHistory; // 0 on the first frame after a change of size
  vec2 uSceneSize;  // pixels
  vec2 uJitter;     // where in its pixel this frame samples, in uv units
  vec2 uCrystalJitter; // the same for the crystal, whose pixels are larger
  vec2 uTone;       // offset and scale of the broad light and dark bands
};

const float TAU = 6.2831853;
const float TILE = 3.2; // the liquid repeats after this many crystal units

vec2 windowSize(vec3 view){ return vec2(uSceneSize.x/uSceneSize.y, 1.0)*view.z; }

/** Screen position (0 to 1) to a place on the crystal, and back. */
vec2 placeAt(vec2 uv, vec3 view){ return view.xy + (uv - 0.5)*windowSize(view); }
vec2 screenAt(vec2 place, vec3 view){ return (place - view.xy)/windowSize(view) + 0.5; }

/** Light is carried between frames squeezed into 0 to 1, so that one very bright sample cannot flicker. */
vec2 squeeze(vec2 light){ return light/(1.0 + light); }
vec2 unsqueeze(vec2 light){ return light/max(1.0 - light, 0.02); }

/** Which way the polariser is turned, as a doubled angle. */
vec2 polariser(){ float a = uTime*0.11; return vec2(cos(a), sin(a)); }

/** How much light molecules lying this way let through crossed polarisers. */
float brush(vec2 lie){
  vec2 p = polariser();
  float across = lie.x*p.y - lie.y*p.x;
  return across*across;
}

/** Turns a doubled angle back into a direction. */
vec2 direction(vec2 doubled){
  float a = 0.5*atan(doubled.y, doubled.x + 1e-6);
  return vec2(cos(a), sin(a));
}

/** The lamp circles slowly, low over the crystal. */
vec3 lamp(){ float a = uTime*0.07 + 2.2; return normalize(vec3(cos(a), sin(a), 0.75)); }

float hash(vec2 p){
  vec3 q = fract(vec3(p.xyx)*0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y)*q.z);
}
vec3 hash3(float n){ return vec3(hash(vec2(n, 1.7)), hash(vec2(n, 41.3)), hash(vec2(n, 93.1))); }
`;function c(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
${s}
#line 1
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??``;throw e.deleteShader(r),Error(`Shader compile failed: ${t}`)}return r}function l(e,t,n){let r=[c(e,e.VERTEX_SHADER,t),c(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(i)}`);let a=e.getUniformBlockIndex(i,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(i,a,0);let o={},s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(o[n]=r)}return{handle:i,uniforms:o}}function u(e,t,n,r,i=!1){let a={1:e.R16F,2:e.RG16F,4:e.RGBA16F},o=i?e.REPEAT:e.CLAMP_TO_EDGE,s=e.createTexture();e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,a[t],n,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,o);let c=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER);if(l!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${l.toString(16)}`);return{fb:c,tex:s,w:n,h:r}}function d(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}var f=class{front;back;constructor(e,t){this.front=e,this.back=t}get latest(){return this.front}advance(e){e(this.back,this.front),[this.front,this.back]=[this.back,this.front]}get both(){return[this.front,this.back]}},p=e=>new f(e(),e()),m=2e6,h=[1,.85,.7,.55,.42],g=21,_=60,v=8,y=.92,b=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(m/(e*t)))*h[this.step]}get detail(){return h[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<_))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=g?this.recover():(this.smoothWindows=0,this.step<h.length-1?this.step++:(t>this.fullDetailMs*y&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<v||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},x=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,S=class{gl;noVertices;constructor(e){this.gl=e,this.noVertices=e.createVertexArray()}pass(e){return l(this.gl,x,e)}fill(e,t,n,r={}){let{gl:i}=this;this.use(e,n,r),i.bindFramebuffer(i.FRAMEBUFFER,t?.fb??null),i.viewport(0,0,t?.w??i.canvas.width,t?.h??i.canvas.height),i.drawArrays(i.TRIANGLES,0,3)}sprites(e,t,n){this.use(e,n,{}),this.gl.drawArraysInstanced(this.gl.TRIANGLE_STRIP,0,4,t)}blended(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),e(),t.disable(t.BLEND)}use({handle:e,uniforms:t},n,r){let{gl:i}=this;i.useProgram(e),i.bindVertexArray(this.noVertices),Object.entries(n).forEach(([e,{tex:n}],r)=>{i.activeTexture(i.TEXTURE0+r),i.bindTexture(i.TEXTURE_2D,n),i.uniform1i(t[e],r)});for(let[e,n]of Object.entries(r))i.uniform1f(t[e],n)}},C=`// The liquid: a sheet of rod-shaped molecules that prefer to lie the way their neighbours lie, are
// turned and carried by the flow, and push the flow in turn. Distances are in texels.
in vec2 vUv;
out vec4 fragColor; // which way they lie (as a doubled angle; its length is how well they agree), flow
uniform sampler2D uMolecules;
uniform float uStep;

const float STEP = 0.9;
const float STIFFNESS = 0.22;  // pull towards the neighbours
const float ORDER = 0.22;      // pull towards agreeing at all
const float PUSH = 0.06;      // how hard bent patches push the flow
const float DRAG = 0.965;
const float ALIGN = 0.35;

vec2 carried; // where the liquid here was one step ago

vec4 at(vec2 texels){ return texture(uMolecules, vUv + (carried + texels)/vec2(textureSize(uMolecules, 0))); }

vec4 start(){
  float angle = TAU*(texture(uMolecules, vUv).x + hash(floor(gl_FragCoord.xy/6.0)));
  return vec4(cos(angle), sin(angle), 0.0, 0.0)*0.6;
}

/** A few broad currents that never settle. Whole numbers of waves, so that the tile still matches up. */
vec2 currents(){
  float t = uStep/60.0;
  vec2 p = vUv*TAU;
  return vec2(sin(p.y + t*0.11) + 0.8*cos(2.0*p.y + p.x - t*0.17), sin(p.x*2.0 - t*0.13) + 0.8*cos(p.x + 2.0*p.y + t*0.09))*0.004;
}

void main(){
  if (uStep < 0.5){ fragColor = start(); return; }
  carried = vec2(0.0);
  carried = -at(vec2(0)).zw*STEP;
  vec4 l = at(vec2(-1, 0)), r = at(vec2(1, 0)), d = at(vec2(0, -1)), u = at(vec2(0, 1));
  vec4 here = at(vec2(0));
  vec4 around = (l + r + d + u)*0.2 + (at(vec2(-1, -1)) + at(vec2(1, -1)) + at(vec2(-1, 1)) + at(vec2(1, 1)))*0.05;
  vec4 dx = (r - l)*0.5, dy = (u - d)*0.5;

  vec2 flow = mix(here.zw, around.zw, 0.8)*DRAG;
  flow -= PUSH*STEP*vec2(dx.x + dy.y, dx.y - dy.x);
  flow += currents();
  flow = clamp(flow, -1.5, 1.5);

  vec2 lie = here.xy;
  float turn = dx.w - dy.z;
  vec2 stretch = vec2(dx.z - dy.w, dx.w + dy.z);
  lie += STEP*(turn*vec2(-lie.y, lie.x) + ALIGN*stretch + STIFFNESS*4.0*(around.xy - here.xy) + ORDER*(1.0 - dot(lie, lie))*lie);
  fragColor = vec4(lie/max(1.0, length(lie)/1.2), flow);
}
`,w=`// Fine stripes that grow along the molecules. Each texel agrees with those ahead and behind, and
// disagrees with those half a stripe to either side, which is all it takes to make a fingerprint.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uMolecules;
uniform sampler2D uFingerprint;
uniform float uStep;

const float HALF_STRIPE = 4.6; // texels
const float RATE = 0.35;

float at(vec2 texels){ return texture(uFingerprint, vUv + texels/vec2(textureSize(uFingerprint, 0))).r; }

void main(){
  vec4 molecules = texture(uMolecules, vUv);
  vec2 along = direction(molecules.xy);
  vec2 across = vec2(-along.y, along.x)*HALF_STRIPE;
  vec2 moved = -molecules.zw*0.9*vec2(textureSize(uFingerprint, 0))/vec2(textureSize(uMolecules, 0));
  float here = at(moved);
  float agree = here + at(moved + along*2.0) + at(moved - along*2.0) + at(moved + along*4.5) + at(moved - along*4.5);
  float disagree = at(moved + across) + at(moved - across) + 0.5*(at(moved + across + along*3.0) + at(moved - across - along*3.0));
  float seed = (hash(gl_FragCoord.xy + uStep*17.0) - 0.5)*0.05;
  float wanted = tanh(1.1*(agree*0.4 - disagree*0.55) + seed);
  fragColor = vec4(mix(here, wanted, RATE), 0.0, 0.0, 1.0);
}
`,T=256,E=1536,D=60,O=2,k=240,A=40,j=class{draw;moleculesPass;fingerprintPass;moleculesPair;fingerprintPair;steps=0;owed=0;constructor(e){this.draw=e,this.moleculesPass=e.pass(C),this.fingerprintPass=e.pass(w),this.moleculesPair=p(()=>u(e.gl,4,T,T,!0)),this.fingerprintPair=p(()=>u(e.gl,1,E,E,!0));for(let e=0;e<k;e++)this.stepMolecules();for(let e=0;e<A;e++)this.stepFingerprint()}get molecules(){return this.moleculesPair.latest}get fingerprint(){return this.fingerprintPair.latest}advance(e){for(this.owed=Math.min(this.owed+e*D,O);this.owed>=.999;this.owed--)this.stepMolecules(),this.stepFingerprint()}stepMolecules(){this.moleculesPair.advance((e,t)=>this.draw.fill(this.moleculesPass,e,{uMolecules:t},{uStep:this.steps++}))}stepFingerprint(){this.fingerprintPair.advance((e,t)=>this.draw.fill(this.fingerprintPass,e,{uMolecules:this.molecules,uFingerprint:t},{uStep:this.steps}))}},M=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
// added to the level above.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uThreshold; // above zero on the first step: keep only what is brighter than this
uniform float uGain;
uniform float uAlpha;     // 0 when adding to the level above
void main(){
  vec2 px = 1.0/vec2(textureSize(uSource, 0));
  vec2 sum = texture(uSource, vUv).rg*4.0;
  for (int i = 0; i < 4; i++){
    vec2 corner = vec2(float(i & 1), float(i >> 1))*2.0 - 1.0;
    sum += texture(uSource, vUv + corner*px).rg*2.0;
    sum += texture(uSource, vUv + (i < 2 ? vec2(corner.x, 0.0) : vec2(0.0, corner.x))*px*1.5).rg;
  }
  sum /= 16.0;
  float keep = smoothstep(uThreshold, uThreshold*3.0 + 1e-4, sum.r + sum.g);
  fragColor = vec4(sum*keep*uGain, 0.0, uAlpha);
}
`,N=`// Lays down the finished crystal at its true brightness, ready for things to float over it.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uPicture;
void main(){ fragColor = vec4(unsqueeze(texture(uPicture, vUv).rg), 0.0, 1.0); }
`,P=`// The original formula: 40 short steps into a folded crystal. What comes out is how deep each
// point is, and, new here, exactly how steeply that depth changes.
in vec2 vUv;
out vec4 fragColor; // depth, slope along x, slope along y, depth after one step (which never jumps)

const int STEPS = 40;
const float STRETCH = 2.2;
const float FOLD_Z = 2.0;
const float WRAP = 7.0;

/** x of each row is a coordinate; y and z are how fast it changes across the screen. */
void swapIfLess(inout vec3 a, inout vec3 b){ if (a.x < b.x){ vec3 held = a; a = b; b = held; } }

void main(){
  vec2 place = placeAt(vUv + uCrystalJitter, uView);
  float pace = 1.0/(0.7*uFold.z*uFold.z*uFold.z + 0.001);
  vec3 depth = vec3(0.0);
  float smoothDepth = 0.0;
  for (int i = 0; i < STEPS; i++){
    vec3 x = vec3(place.x, 1.0, 0.0);
    vec3 y = vec3(place.y, 0.0, 1.0);
    vec3 z = vec3(depth.x + uFold.w, depth.yz);
    for (int fold = 0; fold < 3; fold++){
      if (x.x < 0.0) x = -x;
      if (y.x < 0.0) y = -y;
      if (z.x < 0.0) z = -z;
      swapIfLess(x, y);
      swapIfLess(x, z);
      swapIfLess(y, z);
      x = x*STRETCH - vec3(uFold.x, 0.0, 0.0);
      y = y*STRETCH - vec3(uFold.y, 0.0, 0.0);
      z = z*STRETCH - vec3(FOLD_Z, 0.0, 0.0);
    }
    float far = length(vec3(x.x, y.x, z.x));
    vec2 slope = (x.x*x.yz + y.x*y.yz + z.x*z.yz)/max(far, 1e-4);
    depth += vec3(mod(far, WRAP), slope)*pace;
    if (i == 0) smoothDepth = far*pace;
  }
  fragColor = vec4(depth, smoothDepth);
}
`,F=`// A liquid-crystal droplet: a small lens whose molecules point outwards from its middle, which is
// why crossed polarisers show a dark cross and rings in it.
in vec2 vOn;
flat in float vRadius;
flat in vec2 vCentre;
flat in float vTurn;
out vec4 fragColor;
uniform sampler2D uPicture;

void main(){
  float r = length(vOn);
  float soft = 1.5*uView.z/uSceneSize.y/vRadius;
  float cover = smoothstep(1.0 + soft, 1.0 - soft, r);
  float halo = smoothstep(1.25, 0.9, r)*0.45; // the shadow it casts
  if (halo + cover < 0.004) discard;

  float dome = sqrt(max(1.0 - r*r, 0.0));
  vec3 normal = vec3(vOn, dome);
  vec2 seen = vCentre - vOn*vRadius*(0.9 + 1.6*r*r); // a ball lens shows what is behind it upside down
  vec2 behind = unsqueeze(texture(uPicture, screenAt(seen, uView)).rg);

  float angle = atan(vOn.y, vOn.x) + vTurn*(1.0 - r)*0.35;
  float maltese = brush(vec2(cos(2.0*angle), sin(2.0*angle)));
  float rings = 0.5 + 0.5*cos(TAU*dome*vRadius*110.0);
  float rim = pow(1.0 - dome, 3.0);
  vec3 toLamp = lamp();
  float glint = pow(max(dot(normal, normalize(toLamp + vec3(0, 0, 1))), 0.0), 180.0);
  float bounce = pow(max(dot(normal, normalize(vec3(-toLamp.xy, 0.5))), 0.0), 6.0)*0.35;

  float light = behind.r*0.45 + maltese*(0.12 + 0.55*rings)*smoothstep(0.0, 0.25, r) + bounce*0.6;
  light = light*(1.0 - 0.75*smoothstep(0.80, 0.97, r)) + rim*0.35;
  float heat = glint*1.6 + behind.g*0.4;
  fragColor = vec4(vec2(light + heat*0.5, heat)*cover, 0.0, max(cover, halo));
}
`,I=`// A floating droplet.
out vec2 vOn;               // position on the droplet, 1 at its rim
flat out float vRadius;
flat out vec2 vCentre;
flat out float vTurn;

void main(){
  vec3 random = hash3(float(gl_InstanceID) + 500.0), other = hash3(float(gl_InstanceID) + 900.0);
  vRadius = mix(0.010, 0.062, pow(random.z, 3.0));
  vec2 span = windowSize(uView) + 0.16;
  vec2 wander = vec2(sin(uTime*0.05*(0.5 + other.x) + other.y*TAU), cos(uTime*0.04*(0.5 + other.y) + other.z*TAU))*0.10;
  vec2 home = random.xy*span + wander + vec2(0.0, uTime*0.004*(0.5 + other.z));
  vCentre = uView.xy + (fract((home - uView.xy)/span) - 0.5)*span;
  vTurn = other.x*TAU + uTime*0.1*(other.y - 0.5);

  vOn = (vec2(gl_VertexID & 1, gl_VertexID >> 1)*2.0 - 1.0)*1.25;
  gl_Position = vec4(screenAt(vCentre + vOn*vRadius, uView)*2.0 - 1.0, 0.0, 1.0);
}
`,L=`// The green CRT, at full display resolution. Replaces a CSS filter and four animated page layers.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uPageHeight; // window height in CSS pixels

const float SHARPEN = 0.35;

/** Black, then phosphor green, then white-cyan where there is heat or the tube is overdriven. */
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

float flicker(){ return 0.72 + 0.18*sin(uTime*TAU/3.6) + 0.10*hash(vec2(floor(uTime*24.0/3.6), 7.0)); }

void main(){
  vec2 signal = sharpened(vUv) + texture(uBloom, vUv).rg*0.30;

  vec2 pageSize = vec2(uPageHeight*uSceneSize.x/uSceneSize.y, uPageHeight);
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
  colour += (hash(gl_FragCoord.xy + fract(uTime)*997.0) - 0.5)*vec3(0.006, 0.022, 0.012);
  fragColor = vec4(colour, 1.0);
}
`,R=`// Adds this frame's sample of every pixel to the picture carried over from earlier frames.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSurface;
uniform sampler2D uHistory;

const float NEW_LIGHT = 0.09; // share of each frame that is new
const int REACH = 2;          // pixels to its neighbours: as wide as one pixel of the crystal
const float TOLERANCE = 1.25; // how far old light may stray from its new surroundings

void main(){
  ivec2 here = ivec2(gl_FragCoord.xy), last = textureSize(uSurface, 0) - 1;
  vec2 current = texelFetch(uSurface, here, 0).rg;
  vec2 mean = vec2(0.0), square = vec2(0.0);
  for (int i = 0; i < 9; i++){
    vec2 light = texelFetch(uSurface, clamp(here + (ivec2(i % 3, i / 3) - 1)*REACH, ivec2(0), last), 0).rg;
    mean += light;
    square += light*light;
  }
  mean /= 9.0;
  vec2 spread = sqrt(max(square/9.0 - mean*mean, 0.0))*TOLERANCE + 0.004;

  vec2 before = screenAt(placeAt(vUv, uView), uLastView);
  bool known = uHasHistory > 0.5 && all(greaterThan(before, vec2(0.0))) && all(lessThan(before, vec2(1.0)));
  vec2 history = known ? clamp(texture(uHistory, before).rg, mean - spread, mean + spread) : current;
  fragColor = vec4(mix(history, current, NEW_LIGHT), 0.0, 1.0);
}
`,z=`in vec2 vAcross;
flat in float vHalfLength;
flat in vec2 vLie;
flat in float vStrength;
out vec4 fragColor;
void main(){
  vec2 q = vec2(max(abs(vAcross.x) - vHalfLength + 1.0, 0.0), vAcross.y);
  float away = length(q);
  float cover = smoothstep(1.4, 0.6, away)*vStrength;
  float light = (0.08 + 0.95*brush(vLie))*(0.45 + 0.55*smoothstep(0.8, 0.0, abs(vAcross.y - 0.25)));
  fragColor = vec4(light*cover, 0.0, 0.0, cover*0.75);
}
`,B=`// One molecule: a tiny rod that lies the way the liquid lies there, drifts with it, and fades in
// and out so that it can start again from home.
out vec2 vAcross;   // position on the rod, in half-widths
flat out float vHalfLength; // in half-widths
flat out vec2 vLie;
flat out float vStrength;
uniform sampler2D uCrystal;
uniform sampler2D uMolecules;

const float LIFE = 7.0;     // seconds
const float DRIFT = 0.55;

void main(){
  vec3 random = hash3(float(gl_InstanceID));
  float life = uTime/LIFE + random.z, age = fract(life);
  vec2 home = fract(random.xy + hash3(floor(life) + random.z*977.0).xy);
  vec2 span = windowSize(uView)*1.05;
  vec2 place = uView.xy + (fract(home - uView.xy/span) - 0.5)*span; // scattered over the window but fixed to the crystal

  vec4 molecules = textureLod(uMolecules, place/TILE, 0.0);
  place += molecules.zw*(age - 0.5)*DRIFT;
  vec2 along = direction(textureLod(uMolecules, place/TILE, 0.0).xy);
  vLie = molecules.xy;

  vec3 crystal = textureLod(uCrystal, screenAt(place, uView), 0.0).xyz;
  float wet = smoothstep(0.7, 0.25, length(crystal.yz));
  float size = mix(0.6, 1.5, random.x*random.y);
  vStrength = wet*smoothstep(0.0, 0.2, age)*smoothstep(1.0, 0.8, age)*mix(0.35, 1.0, random.y);

  float halfWidth = max(0.00135*size, 0.9*uView.z/uSceneSize.y);
  vHalfLength = 0.011*size/halfWidth;
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2.0 - 1.0;
  vAcross = corner*vec2(vHalfLength + 1.0, 2.0);
  place += (along*vAcross.x + vec2(-along.y, along.x)*vAcross.y)*halfWidth;
  gl_Position = vStrength < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(screenAt(place, uView)*2.0 - 1.0, 0.0, 1.0);
}
`,V=`// The crystal under a polarising microscope: depth becomes engraved fringes on steep ground, and
// smooth ground is covered by the liquid.
in vec2 vUv;
out vec4 fragColor; // light, heat
uniform sampler2D uCrystal;
uniform sampler2D uMolecules;
uniform sampler2D uFingerprint;

const float LINES_PER_HEIGHT = 95.0; // engraved lines that would fit down the window
const float MOST_SPLITS = 10.0;
const float RELIEF = 0.55;
const float CROWDED = 0.02;

struct Groove { float height; float slope; float spark; };

float depthAt(vec2 uv){ return texture(uCrystal, uv - uCrystalJitter).x; }

struct Ground { float depth; vec2 slope; float fault; };

/**
 * The crystal at any point, from the nearest place it was worked out, and whether it jumps nearby.
 * Where jumps crowd closer than pixels they would blur to a flat wash, so there we see the smooth
 * shape they follow instead.
 */
Ground groundAt(vec2 uv){
  ivec2 size = textureSize(uCrystal, 0);
  vec2 position = (uv - uCrystalJitter)*vec2(size);
  ivec2 cell = clamp(ivec2(floor(position)), ivec2(0), size - 1);
  vec2 away = position - (vec2(cell) + 0.5);
  vec2 unit = windowSize(uView)/vec2(size);
  vec4 here = texelFetch(uCrystal, cell, 0);

  float jump = 0.0, crowding = 0.0;
  vec2 smoothSlope;
  for (int axis = 0; axis < 2; axis++){
    ivec2 aside = ivec2(0);
    aside[axis] = away[axis] < 0.0 ? -1 : 1;
    vec4 near = texelFetch(uCrystal, clamp(cell + aside, ivec2(0), size - 1), 0);
    vec4 far = texelFetch(uCrystal, clamp(cell - aside, ivec2(0), size - 1), 0);
    float expected = dot(here.yz, vec2(aside)*unit);
    float nearJump = abs(near.x - here.x - expected), farJump = abs(far.x - here.x + expected);
    jump = max(jump, nearJump);
    crowding = max(crowding, min(nearJump, farJump));
    smoothSlope[axis] = (near.w - far.w)*float(aside[axis])*0.5/unit[axis];
  }
  if (crowding > CROWDED) return Ground(here.w + dot(smoothSlope, away*unit), smoothSlope, 0.0);
  return Ground(here.x + dot(here.yz, away*unit), here.yz, smoothstep(0.02, 0.09, jump));
}

/** One set of lines of equal depth, \`count\` to each unit of depth. A few carry a spark along their length. */
Groove grooves(float depth, float count, float along){
  float line = depth*count, wave = line*TAU;
  float height = cos(wave), chance = hash(vec2(floor(line + 0.5), count));
  float spark = pow(fract(along*0.9 + chance*37.0 - uTime*(chance - 0.75)*0.5), 9.0)*step(0.62, chance)*smoothstep(0.55, 1.0, height);
  return Groove(height, -sin(wave), spark);
}

/** Lines of equal depth that split in two wherever there is room, so they are evenly fine everywhere. */
Groove engraving(float depth, float steepness, float along){
  float splits = clamp(log2(LINES_PER_HEIGHT/(uView.z*max(steepness, 1e-4))), -3.0, MOST_SPLITS);
  float whole = floor(splits), between = smoothstep(0.0, 1.0, splits - whole);
  Groove coarse = grooves(depth, exp2(whole), along), fine = grooves(depth, exp2(whole + 1.0), along);
  return Groove(mix(coarse.height, fine.height, between), mix(coarse.slope, fine.slope, between), mix(coarse.spark, fine.spark, between));
}

/** How much of the lamp reaches here past taller ground, and how much of the sky is in view. */
vec2 shelter(vec2 uv, float depth, vec2 slope){
  vec2 toLamp = lamp().xy, page = vec2(1.0)/windowSize(uView);
  float shade = 0.0, closed = 0.0;
  float start = hash(gl_FragCoord.xy + uJitter*9e5);
  for (int i = 0; i < 8; i++){
    float reach = 0.09*(float(i) + start + 0.1)/8.0;
    shade = max(shade, (depth - depthAt(uv + toLamp*reach*page))/reach - 1.1);
    float a = TAU*(float(i) + start)/8.0;
    vec2 aside = vec2(cos(a), sin(a))*0.035;
    closed += clamp((depth + dot(slope, aside) - depthAt(uv + aside*page))*9.0, 0.0, 1.0);
  }
  return vec2(1.0 - 0.8*clamp(shade, 0.0, 1.0), 1.0 - 0.75*closed/8.0);
}

/** Twinning: fine sheets that cross the grooves at a slant, in bands, as crystals grow them. */
float twins(vec2 place, vec2 downhill, float along){
  float slant = dot(place, vec2(0.5*downhill.x - 0.866*downhill.y, 0.866*downhill.x + 0.5*downhill.y));
  float band = smoothstep(0.1, 0.7, sin(along*23.0 + 3.0*sin(slant*7.0)));
  return band*(0.5 + 0.5*cos(slant*TAU*150.0/uView.z));
}

/** Solid terraces, engraved. \`tone\` is the broad light and dark banding, \`open\` is how much lamplight arrives. */
vec2 stone(Ground ground, vec2 place, float tone, float open){
  float steepness = length(ground.slope);
  vec2 downhill = ground.slope/max(steepness, 1e-4);
  float along = dot(place, vec2(-downhill.y, downhill.x));
  Groove groove = engraving(ground.depth, steepness, along);
  float twin = twins(place, downhill, along);

  vec3 toLamp = lamp(), halfway = normalize(toLamp + vec3(0.0, 0.0, 1.0));
  vec3 normal = normalize(vec3(ground.slope/(1.0 + steepness)*RELIEF - downhill*groove.slope*0.5, 1.0));
  float lit = max(dot(normal, toLamp), 0.0)*open;
  float glint = pow(max(dot(normal, halfway), 0.0), 40.0);
  float across = halfway.x*downhill.y - halfway.y*downhill.x;
  float sheen = pow(max(1.0 - across*across, 0.0), 14.0); // light caught along the grooves, as on a record

  float body = (0.12 + 0.75*tone)*(0.25 + 0.75*smoothstep(-0.7, 0.6, groove.height))*(0.12 + 1.15*lit)*(1.0 - 0.35*twin);
  float polish = (0.8*sheen*(0.35 + 0.65*groove.height*groove.height) + 0.5*glint)*open*(0.35 + 0.65*tone);
  return vec2(body + polish + 0.10*twin*(1.0 - tone), 0.9*groove.spark);
}

/** The liquid, between crossed polarisers. Its molecules lose their way at a few points, which glow. */
vec2 liquid(Ground ground, vec2 place, float tone, float open){
  vec2 tile = place/TILE, texel = 1.0/vec2(textureSize(uFingerprint, 0));
  vec2 lie = texture(uMolecules, tile).xy;
  float print = texture(uFingerprint, tile).r;
  vec2 printSlope = vec2(
    texture(uFingerprint, tile + vec2(texel.x, 0.0)).r - texture(uFingerprint, tile - vec2(texel.x, 0.0)).r,
    texture(uFingerprint, tile + vec2(0.0, texel.y)).r - texture(uFingerprint, tile - vec2(0.0, texel.y)).r);

  vec3 toLamp = lamp(), halfway = normalize(toLamp + vec3(0.0, 0.0, 1.0));
  vec3 normal = normalize(vec3(ground.slope*RELIEF - printSlope*0.75, 1.0));
  float lit = max(dot(normal, toLamp), 0.0)*open;
  float glint = pow(max(dot(normal, halfway), 0.0), 60.0)*open;

  float through = brush(lie);
  float body = through*(0.04 + 0.22*tone + 0.42*smoothstep(-0.3, 0.9, print))*(0.25 + 1.1*lit);
  float defect = smoothstep(0.42, 0.08, length(lie));
  return vec2(body + 0.5*glint*(0.15 + through), 1.3*defect);
}

void main(){
  vec2 uv = vUv + uJitter, place = placeAt(uv, uView);
  Ground ground = groundAt(uv);
  vec2 open = shelter(uv, ground.depth, ground.slope);
  float tone = 0.5 + 0.5*cos(TAU*(uTone.x + ground.depth*uTone.y));

  float wet = smoothstep(0.75, 0.30, length(ground.slope));
  vec2 glow = mix(stone(ground, place, tone, open.x), liquid(ground, place, tone, open.x), wet);
  float light = glow.x*open.y;

  float pulse = pow(0.5 + 0.5*sin(place.x*9.0 + place.y*7.0 - uTime*0.9), 3.0);
  float heat = glow.y + ground.fault*(0.26 + 0.49*pulse);
  fragColor = vec4(squeeze(vec2(light + heat*0.4, heat)), 0.0, 1.0);
}
`,H=2,U=16,W=26e3,G=44,K=6,q=.75,J=.55,Y=20,X=class{gl;draw;liquid;passes;targets=null;last=null;frame=0;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,Y*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW);let t=this.draw=new S(e);this.liquid=new j(t),this.passes={crystal:t.pass(P),surface:t.pass(V),resolve:t.pass(R),copy:t.pass(N),rod:l(e,B,z),droplet:l(e,I,F),bloom:t.pass(M),present:t.pass(L)}}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let a=(e,t=1)=>u(this.gl,e,Math.max(1,Math.ceil(r/t)),Math.max(1,Math.ceil(i/t)));this.targets={crystal:a(4,H),surface:a(2),picture:p(()=>a(2)),scene:a(2),bloom:Array.from({length:K},(e,t)=>a(2,2**(t+1)))},this.last=null}render(e,t,n){this.targets&&(this.writeFrameBlock(e,this.targets),this.liquid.advance(t),this.drawCrystal(this.targets),this.drawFloating(this.targets,n),this.drawBloom(this.targets),this.present(this.targets),this.last=e,this.frame++)}writeFrameBlock(e,{scene:t,crystal:n}){let{seconds:r,shape:i,view:a}=e,o=(this.last??e).view,s=this.frame%U+1,c=e=>function(e,t){let n=0;for(let r=1/t,i=e;i>0;r/=t,i=Math.floor(i/t))n+=i%t*r;return n}(s,e)-.5;this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,new Float32Array([i.foldX,i.foldY,i.shrink,i.startDepth,a.x,a.y,a.height,r,o.x,o.y,o.height,+!!this.last,t.w,t.h,c(5)/t.w,c(7)/t.h,c(2)/n.w,c(3)/n.h,i.toneOffset,i.toneScale]))}drawCrystal({crystal:e,surface:t,picture:n}){let{draw:r,liquid:{molecules:i,fingerprint:a},passes:o}=this;r.fill(o.crystal,e,{}),r.fill(o.surface,t,{uCrystal:e,uMolecules:i,uFingerprint:a}),n.advance((e,n)=>r.fill(o.resolve,e,{uSurface:t,uHistory:n}))}drawFloating({crystal:e,picture:{latest:t},scene:n},r){let{draw:i,liquid:{molecules:a},passes:o}=this;i.fill(o.copy,n,{uPicture:t}),i.blended(()=>{i.sprites(o.rod,Math.round(W*r),{uCrystal:e,uMolecules:a}),i.sprites(o.droplet,G,{uPicture:t})})}drawBloom({scene:e,bloom:t}){let{draw:n,passes:{bloom:r}}=this;t.forEach((i,a)=>n.fill(r,i,{uSource:a===0?e:t[a-1]},{uThreshold:a===0?J:0,uGain:1,uAlpha:1})),n.blended(()=>{for(let e=t.length-1;e>0;e--)n.fill(r,t[e-1],{uSource:t[e]},{uThreshold:0,uGain:q,uAlpha:0})})}present({scene:e,bloom:t}){this.draw.fill(this.passes.present,null,{uScene:e,uBloom:t[0]},{uPageHeight:window.innerHeight})}freeTargets(){if(!this.targets)return;let{crystal:e,surface:t,picture:n,scene:r,bloom:i}=this.targets;for(let a of[e,t,...n.both,r,...i])d(this.gl,a);this.targets=null}};function Z(e,t,n){let r=new b,i=matchMedia(`(prefers-reduced-motion: reduce)`),s=0,c=performance.now(),l=()=>{if(t.isContextLost())return;let u=performance.now(),d=u-c,f=Math.min(d,50)/1e3*(i.matches?.15:1);c=u,s+=f,r.record(d),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),n.resize(e.width,e.height,r.sceneScale(e.width,e.height)),n.render({seconds:s,shape:a(s),view:o(s)},f,r.detail),requestAnimationFrame(l)};l()}function Q(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var $=document.getElementById(`canvas`);if(!($ instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)Q(`This piece needs WebGL2 with half-float textures.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{Z(e,t,new X(t))}catch(e){if(t.isContextLost())return;console.error(e),Q(`This graphics chip could not run the piece.`)}}})($);