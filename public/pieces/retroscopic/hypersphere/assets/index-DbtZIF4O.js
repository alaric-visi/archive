(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var $={TRAIL_STEPS:54,TRAIL_SECONDS:1.4,TRAIL_CROWDING:1.25,CHORD_STEPS:64,RAIL_PERIODS:24,RAIL_POINTS:16,RAIL_SIDES:10,SKIN_STEPS:216,SKIN_ROWS:120};function t(e){let{TRAIL_STEPS:t,TRAIL_SECONDS:n,TRAIL_CROWDING:r}=$;return n*(e/t)**r}var n=`// Shared by every shader, after the numbers in constants.ts.
// The order of this block must match writeFrameBlock in renderer.ts.
layout(std140) uniform Frame {
  mat4 uTurn[int(TRAIL_STEPS) + 2]; // the 4D rotation now, then at each earlier point on a trail
  vec2 uSceneSize; // pixels
  float uFocal;    // pixels covered by a length of one, seen from a distance of one
  float uTime;     // seconds
};

const float TAU = 6.2831853;
const float EYE_W = 1.6;    // the 4D eye, along the fourth axis
const float SPREAD = 3.8;   // the size of the 3D picture that the 4D eye sees
const float EYE_Z = 3.2;    // the 3D eye, just outside that picture
const float NEAREST = 0.1;
const float FARTHEST = 7.0;

/** From 4D to 3D: things nearer the 4D eye look bigger, just as in ordinary perspective. */
float nearness(vec4 q){ return SPREAD/(EYE_W - q.w); }
vec3 flatten4(vec4 q){ return q.xyz*nearness(q); }

/** Which way, and how fast, the flattened point moves when \`q\` moves by \`step\`. */
vec3 flattenStep(vec4 q, vec4 step){ return (step.xyz + q.xyz*step.w/(EYE_W - q.w))*nearness(q); }

/** From 3D to the screen. The third axis points at the viewer and the second points down. */
float distanceTo(vec3 p){ return EYE_Z - p.z; }
vec2 toPixels(vec3 p){ return vec2(p.x, -p.y)*uFocal/distanceTo(p); }
vec4 toScreen(vec3 p){
  float d = distanceTo(p);
  float depth = ((FARTHEST + NEAREST)*d - 2.0*FARTHEST*NEAREST)/(FARTHEST - NEAREST);
  return vec4(toPixels(p)/(uSceneSize*0.5)*d, depth, d);
}
/** The same, moved sideways by some pixels. */
vec4 toScreen(vec3 p, vec2 pixels){
  vec4 place = toScreen(p);
  return place + vec4(pixels/(uSceneSize*0.5)*place.w, 0.0, 0.0);
}

/** Far things are dimmer. */
float air(vec3 p){ return mix(0.55, 1.1, smoothstep(6.2, 0.4, distanceTo(p))); }

/** A ring of the Hopf fibration: \`torus\` picks the torus, \`ring\` the ring on it, \`turn\` the place on the ring. */
vec4 onRing(float torus, float ring, float turn){
  return vec4(cos(torus)*vec2(cos(turn + ring), sin(turn + ring)), sin(torus)*vec2(cos(turn - ring), sin(turn - ring)));
}

float hash(vec3 p){
  p = fract(p*0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y)*p.z);
}
`,r=4,i=Object.entries($).map(([e,t])=>`const float ${e} = ${t.toFixed(4)};`).join(`
`);function a(e,t,r){let a=e.createShader(t);if(!a)throw Error(`Could not create shader`);if(e.shaderSource(a,`#version 300 es
precision highp float;
precision highp int;
${i}
${n}
#line 1
${r}`),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(a)??``;throw e.deleteShader(a),Error(`Shader compile failed: ${t}`)}return a}function o(e,t,n){let r=[a(e,e.VERTEX_SHADER,t),a(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(i)}`);let o=e.getUniformBlockIndex(i,`Frame`);o!==e.INVALID_INDEX&&e.uniformBlockBinding(i,o,0);let s={},c=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<c;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(s[n]=r)}return{handle:i,uniforms:s}}function s(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}function c(e,t,n){let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texStorage2D(e.TEXTURE_2D,1,e.RG16F,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),s(e),{fb:i,tex:r,w:t,h:n}}function l(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}function u(e,t,n,r=1){let i=e.createVertexArray();e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);let a=n.reduce((e,t)=>e+t,0),o=0;return n.forEach((t,n)=>{e.enableVertexAttribArray(n),e.vertexAttribPointer(n,t,e.FLOAT,!1,a*4,o*4),e.vertexAttribDivisor(n,r),o+=t}),e.bindVertexArray(null),{vao:i,count:t.length/a*r}}var d=$.TRAIL_STEPS+2,f=16,p=[{axes:[0,1],speed:.6,reach:.35,rate:.9,phase:0},{axes:[2,3],speed:.8,reach:.25,rate:1.2,phase:Math.PI/2},{axes:[0,2],speed:.5,reach:.3,rate:.7,phase:0},{axes:[1,3],speed:.7,reach:.2,rate:.6,phase:1+Math.PI/2},{axes:[0,3],speed:.9,reach:.15,rate:.5,phase:.7},{axes:[1,2],speed:1.1,reach:.1,rate:.4,phase:1.4+Math.PI/2}],ee=[.21,.175],m=class{target=[0,0];tilt=[0,0];turns=new Float32Array(d*f);constructor(e){e.addEventListener(`pointermove`,({clientX:t,clientY:n})=>{this.target[0]=t/e.innerWidth*2-1,this.target[1]=n/e.innerHeight*2-1},{passive:!0})}follow(e){let t=1-Math.exp(-7*e);for(let e of[0,1])this.tilt[e]+=(this.target[e]-this.tilt[e])*t}turnsAt(e){for(let n=0;n<d;n++)this.writeTurn(n*f,e-t(n));return this.turns}writeTurn(e,t){let n=this.turns;for(let t=0;t<f;t++)n[e+t]=+(t%5==0);p.forEach(({axes:[r,i],speed:a,reach:o,rate:s,phase:c},l)=>{let u=l<2?this.tilt[l]*ee[l]:0,d=a*t+o*Math.sin(s*t+c)+u,p=Math.cos(d),m=Math.sin(d);for(let t=e;t<e+f;t+=4){let e=n[t+r],a=n[t+i];n[t+r]=p*e-m*a,n[t+i]=m*e+p*a}})}},te=2e6,h=[1,.85,.7,.55,.42],g=21,_=60,v=8,y=.92,ne=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(te/(e*t)))*h[this.step]}get detail(){return h[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<_))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=g?this.recover():(this.smoothWindows=0,this.step<h.length-1?this.step++:(t>this.fullDetailMs*y&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<v||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},b=`in vec2 vCorner;
flat in vec3 vCentre;
flat in vec3 vAxis;
flat in vec4 vTraits;
out vec4 fragColor;

void main(){
  float r = length(vCorner);
  float cover = 1.0 - smoothstep(1.0 - 0.7/vTraits.z, 1.0 + 0.7/vTraits.z, r);
  if (cover <= 0.0) discard;
  // The softened rim reaches past the ball, where the direction must be kept to a length of one.
  vec2 onBall = vCorner/max(r, 1.0);
  vec3 normal = vec3(onBall.x, -onBall.y, sqrt(max(1.0 - r*r, 0.0)));

  // Turned like a lathe-cut part, with its axis along the way it is flying.
  float latitude = dot(normal, vAxis);
  vec3 across = normalize(cross(vAxis, vec3(0.31, 0.95, 0.05)));
  float longitude = atan(dot(normal, cross(vAxis, across)), dot(normal, across))/TAU + uTime*0.6;
  float fine = smoothstep(3.0, 8.0, vTraits.z);
  float band = 1.0 - smoothstep(0.10, 0.10 + 1.5/vTraits.z, abs(latitude));
  float groove = lines(latitude*7.0 + 0.5, 0.16) + lines(longitude*12.0, 0.08)*step(abs(latitude), 0.78);
  float window = band*step(0.35, fract(longitude*12.0));

  float shell = lit(vCentre, normal)*0.8*(1.0 - 0.7*min(groove, 1.0)*fine);
  float hot = mix(1.0, window, fine);
  vec2 signal = vec2(shell + vTraits.x*mix(0.6, 1.4, vTraits.y)*hot, vTraits.y*1.2*hot);
  fragColor = vec4(signal*air(vCentre), 0.0, 1.0)*cover*vTraits.w;
}
`,x=`// The head of each main strand: a flat square, shaded as a ball.
layout(location = 0) in vec4 aPoint;
layout(location = 1) in vec4 aTraits; // light, heat, width, random
out vec2 vCorner;
flat out vec3 vCentre;
flat out vec3 vAxis;
flat out vec4 vTraits; // light, heat, size in pixels, share of a pixel it really covers

void main(){
  vCentre = flatten4(uTurn[0]*aPoint);
  vAxis = normalize(vCentre - flatten4(uTurn[1]*aPoint) + 1e-5);
  float size = mix(0.0075, 0.018, aTraits.y)*uFocal/distanceTo(vCentre);
  float drawn = max(size, 1.2);
  vTraits = vec4(aTraits.x, aTraits.y, drawn, min(size*size/(drawn*drawn), 1.0));
  vCorner = (vec2(gl_VertexID & 1, gl_VertexID >> 1)*2.0 - 1.0)*(1.0 + 1.0/drawn);
  gl_Position = toScreen(vCentre, vCorner*drawn);
}
`,re=`// One step of the glow. Going down it blurs and halves; going up it blurs and is added to the level above.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uGain;

void main(){
  vec2 px = 1.0/vec2(textureSize(uSource, 0));
  vec2 sum = texture(uSource, vUv).rg*4.0;
  for (int i = 0; i < 4; i++){
    vec2 corner = vec2(float(i & 1), float(i >> 1))*2.0 - 1.0;
    sum += texture(uSource, vUv + corner*px).rg*2.0;
    sum += texture(uSource, vUv + (i < 2 ? vec2(corner.x, 0.0) : vec2(0.0, corner.x))*px*1.5).rg;
  }
  fragColor = vec4(sum/16.0*uGain, 0.0, 1.0);
}
`,ie=`// A hair-thin line with pulses running along it.
in vec2 vAcross;
in vec2 vLight;
in float vWind;
out vec4 fragColor;

void main(){
  float inside = 1.0 - smoothstep(vAcross.y - 0.5, vAcross.y + 0.7, abs(vAcross.x));
  float pulse = exp(-fract(vWind)*22.0);
  fragColor = vec4(vLight.x*(1.0 + 2.5*pulse), vLight.y*0.35*pulse, 0.0, 0.0)*inside;
}
`,ae=`// The shortest way between two points without leaving the hypersphere.
layout(location = 0) in vec4 aFrom;
layout(location = 1) in vec4 aTo;

vec3 at(float share, float angle){
  return flatten4(uTurn[0]*(aFrom*sin((1.0 - share)*angle) + aTo*sin(share*angle))/sin(angle));
}

void main(){
  float share = float(gl_VertexID >> 1)/CHORD_STEPS;
  float angle = clamp(acos(clamp(dot(aFrom, aTo), -1.0, 1.0)), 0.01, 3.1);
  vec3 here = at(share, angle);
  float seed = hash(aFrom.xyz*17.0 + 40.0);
  vWind = share*angle*0.5 - uTime*mix(0.25, 0.7, seed) + seed*9.0;
  ribbon(here, at(share + 0.01, angle), 0.0045, vec2(0.17, 1.0)*air(here));
}
`,S=`// Fine marks for solid things and membranes. They fade to their average before they get too thin to draw.

/** Repeating lines, one per unit of \`x\`, each \`width\` wide. 1 on a line, 0 between. */
float lines(float x, float width){
  float blur = max(fwidth(x), 1e-5);
  float away = abs(fract(x - 0.5) - 0.5);
  float line = 1.0 - smoothstep(width*0.5 - blur*0.5, width*0.5 + blur, away);
  return mix(line, width, smoothstep(0.25, 0.6, blur));
}

/** The light of the white-hot core, and of a lamp beside the eye, falling on a surface. */
float lit(vec3 p, vec3 normal){
  vec3 toCore = -p/max(length(p), 1e-3);
  vec3 toEye = normalize(vec3(0.0, 0.0, EYE_Z) - p);
  float core = max(dot(normal, toCore), 0.0)*1.5/(0.5 + dot(p, p));
  float lamp = max(dot(normal, normalize(toEye + vec3(-0.5, -0.7, 0.0))), 0.0);
  float glint = pow(max(dot(normal, normalize(toCore + toEye)), 0.0), 40.0)/(0.4 + 0.3*dot(p, p));
  float rim = pow(1.0 - abs(dot(normal, toEye)), 3.0);
  return 0.02 + core*0.55 + lamp*0.16 + glint*0.9 + pow(lamp, 24.0)*0.35 + rim*0.14;
}
`,C=`in vec2 vLight;
out vec4 fragColor;
void main(){
  vec2 p = gl_PointCoord*2.0 - 1.0;
  float soft = max(1.0 - dot(p, p), 0.0);
  fragColor = vec4(vLight*soft, 0.0, 0.0);
}
`,w=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,T=`// Dust strung along finer rings than the rails, sliding slowly round them.
out vec2 vLight;

const float TORI = 11.0;
const float RINGS = 44.0;

void main(){
  float id = float(gl_VertexID);
  vec3 seed = vec3(hash(vec3(id, 1.7, 4.1)), hash(vec3(id, 8.3, 2.9)), hash(vec3(id, 5.5, 9.2)));
  float size = hash(vec3(id, 3.3, 6.6));
  float torus = (floor(seed.x*TORI) + 0.5)/TORI*TAU*0.25;
  float ring = floor(seed.y*RINGS)/RINGS*TAU*0.5;
  vec3 p = flatten4(uTurn[0]*onRing(torus, ring, seed.z*TAU + uTime*0.06));

  float pixels = (0.0016 + 0.0030*size*size*size)*uFocal/distanceTo(p);
  float drawn = max(pixels, 0.9);
  float twinkle = 0.7 + 0.3*sin(uTime*(1.0 + 3.0*seed.y) + seed.z*TAU);
  vLight = vec2(0.9, 0.0)*min(pixels*pixels/(drawn*drawn), 1.0)*twinkle*air(p);
  gl_Position = toScreen(p);
  gl_PointSize = drawn*2.0 + 1.0;
}
`,E=`// The green tube, at full display resolution. Replaces a page filter and four animated page layers.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uGlow;     // light spilling a short way
uniform sampler2D uSurround; // how bright this part of the picture is overall
uniform vec2 uPageSize;      // window size in CSS pixels

/** Black, then phosphor green, then white-cyan where it is hot or the tube is overdriven. */
vec3 tube(vec2 signal){
  float level = 1.0 - exp(-2.5*signal.x);
  float hot = 1.0 - exp(-1.6*signal.y);
  vec3 green = vec3(0.0, 1.0, 0.13)*level + vec3(0.40, 0.0, 0.55)*smoothstep(0.86, 1.0, level);
  vec3 white = mix(vec3(0.05, 0.98, 0.55), vec3(0.86, 1.0, 0.97), hot)*max(level, hot);
  return mix(green, white, smoothstep(0.05, 0.75, hot)*smoothstep(0.35, 0.95, max(level, hot)));
}

float flicker(){ return 0.72 + 0.18*sin(uTime*TAU/3.6) + 0.10*hash(vec3(floor(uTime*24.0/3.6))); }

float grain(vec2 pixel){
  return fract(sin(dot(pixel, vec2(12.9898, 78.233)) + fract(uTime)*91.7)*43758.5453) - 0.5;
}

void main(){
  vec2 light = texture(uScene, vUv).rg;
  vec2 glow = texture(uGlow, vUv).rg;
  float surround = texture(uSurround, vUv).r;

  // Like an eye, look past the brightness of a crowded place to see what is in it. It is still hot, though.
  vec2 signal = (light + glow*0.25)/(1.0 + surround*0.5);
  signal.x *= signal.x/(signal.x + 0.10); // keeps the gaps between strands dark
  signal.y += signal.x*smoothstep(0.7, 2.3, surround);

  vec2 page = vec2(vUv.x, 1.0 - vUv.y)*uPageSize;
  float fromCentre = length(page - uPageSize*0.5)/length(uPageSize*0.5);
  float mask = mix(1.0, 0.5, smoothstep(0.54, 0.72, fromCentre))*mix(1.0, 0.12, smoothstep(0.72, 1.0, fromCentre));
  vec2 fromEdge = min(page, uPageSize - page);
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
`,D=`in vec3 vPosition;
in vec3 vOutward;
in vec3 vAlong;
in vec2 vPlace;
flat in float vSlope;
flat in float vKind;
out vec4 fragColor;

void main(){
  vec3 normal = normalize(normalize(vOutward) - normalize(vAlong)*vSlope);
  bool conduit = vKind < 0.5, lamp = vKind > 1.5;

  // Conduit is wrapped in cable; collars are knurled and carry a painted band.
  float winding = vPlace.x*34.0 + vPlace.y*2.0;
  float groove = conduit ? lines(winding, 0.35) : lines(vPlace.y*18.0, 0.25)*0.7;
  if (conduit) normal = normalize(normal + normalize(vAlong)*sin(winding*TAU)*0.5*(1.0 - smoothstep(0.2, 0.5, fwidth(winding))));

  float light = lit(vPosition, normal)*1.7*(1.0 - 0.6*groove);
  float pulse = exp(-fract(vPlace.x/RAIL_PERIODS*2.0 - uTime*0.35)*14.0);
  float glow = lamp ? (0.5 + 1.8*pulse)*(1.0 - 0.8*lines(vPlace.y*12.0, 0.22)) : 0.0;
  vec2 signal = vec2(light + glow + pulse*0.18, lamp ? 0.15 + 0.9*pulse : 0.0);
  fragColor = vec4(signal*air(vPosition), 0.0, 1.0);
}
`,O=`// A jointed rail bent round a whole ring. Each copy is one of the long strips that make up its surface.
layout(location = 0) in vec3 aRing; // torus, ring, thickness
out vec3 vPosition;
out vec3 vOutward;
out vec3 vAlong;
out vec2 vPlace;       // sections along the rail, and turns around it
flat out float vSlope; // how steeply this piece flares
flat out float vKind;

// One section: how far along, how thick, and what the piece ending here is made of.
const float CONDUIT = 0.0, COLLAR = 1.0, LAMP = 2.0;
const vec3 PROFILE[int(RAIL_POINTS)] = vec3[](
  vec3(0.000, 0.50, CONDUIT), vec3(0.110, 0.50, CONDUIT), vec3(0.220, 0.50, CONDUIT), vec3(0.330, 0.50, CONDUIT),
  vec3(0.430, 0.50, CONDUIT), vec3(0.440, 1.00, COLLAR), vec3(0.490, 1.00, COLLAR), vec3(0.493, 0.76, COLLAR),
  vec3(0.527, 0.76, LAMP), vec3(0.530, 1.00, COLLAR), vec3(0.580, 1.00, COLLAR), vec3(0.590, 0.50, COLLAR),
  vec3(0.690, 0.50, CONDUIT), vec3(0.790, 0.50, CONDUIT), vec3(0.890, 0.50, CONDUIT), vec3(1.000, 0.50, CONDUIT)
);

void main(){
  int pieces = int(RAIL_POINTS) - 1;
  int index = gl_VertexID >> 1;
  int item = index % pieces;
  vec3 profile = PROFILE[item];
  vec3 end = item == 0 ? PROFILE[pieces] : profile;
  vec3 start = PROFILE[item == 0 ? pieces - 1 : item - 1];

  float section = TAU/RAIL_PERIODS;
  float sections = float(index/pieces) + profile.x;
  float turn = sections*section;
  float side = float((gl_InstanceID % int(RAIL_SIDES)) + (gl_VertexID & 1))/RAIL_SIDES;

  vec4 q = uTurn[0]*onRing(aRing.x, aRing.y, turn);
  vec4 onward = uTurn[0]*onRing(aRing.x, aRing.y, turn + TAU*0.25);  // a quarter turn on is the way it is heading
  vec4 off = uTurn[0]*onRing(aRing.x + TAU*0.25, aRing.y, turn);     // straight up from the torus
  vec3 along = flattenStep(q, onward);
  float speed = length(along);
  along /= speed;
  vec3 up = flattenStep(q, off);
  up = normalize(up - along*dot(up, along));
  vec3 outward = up*cos(side*TAU) + cross(along, up)*sin(side*TAU);

  vec3 middle = flatten4(q);
  float away = distanceTo(middle);
  float thickness = max(aRing.z*nearness(q)*away/(away + 0.5), 0.6*away/uFocal); // slimmer beside the eye, never lost far off
  vPosition = middle + outward*thickness*profile.y;
  vOutward = outward;
  vAlong = along;
  vPlace = vec2(sections, side);
  vSlope = (end.y - start.y)*thickness/((end.x - start.x)*section*speed);
  vKind = end.z;
  gl_Position = toScreen(vPosition);
}
`,k=`// Draws a curve as a ribbon that always faces the viewer. Vertices alternate from side to side along it.
out vec2 vAcross; // pixels from the middle of the ribbon, and its half thickness
out vec2 vLight;  // ordinary light, and heat
out float vWind;  // distance along the curve, for marks that repeat

void ribbon(vec3 here, vec3 next, float width, vec2 light){
  vec2 along = toPixels(next) - toPixels(here);
  along = dot(along, along) > 1e-8 ? normalize(along) : vec2(1.0, 0.0);
  float halfWidth = min(0.5*width/distanceTo(here), 0.0165)*uFocal;
  float drawn = max(halfWidth, 0.6); // anything thinner is drawn fainter instead
  float reach = (gl_VertexID & 1) == 0 ? -drawn - 1.0 : drawn + 1.0;
  vAcross = vec2(reach, drawn);
  vLight = light*halfWidth/drawn;
  gl_Position = toScreen(here, vec2(-along.y, along.x)*reach);
}
`,A=`in vec3 vPosition;
in vec3 vNormal;
in vec2 vPlace;
out vec4 fragColor;

void main(){
  vec3 toEye = normalize(vec3(0.0, 0.0, EYE_Z) - vPosition);
  float edgeOn = 1.0 - abs(dot(normalize(vNormal), toEye));
  float sheen = 0.002 + 0.09*pow(edgeOn, 7.0);
  float etched = lines(vPlace.x*48.0, 0.05) + 0.7*lines(vPlace.y*48.0, 0.05)
    + 0.35*lines(vPlace.x*192.0, 0.07)*(1.0 - smoothstep(0.05, 0.3, fwidth(vPlace.x*192.0)));
  float wave = 0.5 + 0.5*sin(vPlace.y*TAU*3.0 - uTime*1.6);
  float light = sheen + etched*(0.03 + 0.09*wave*wave)*(0.25 + 1.5*edgeOn*edgeOn);
  fragColor = vec4(light*air(vPosition)*smoothstep(0.15, 0.7, distanceTo(vPosition)), 0.0, 0.0, 0.0);
}
`,j=`// A whole torus as a thin membrane. Each copy is one strip of it.
uniform float uTori[3];
out vec3 vPosition;
out vec3 vNormal;
out vec2 vPlace;

void main(){
  int row = gl_InstanceID % int(SKIN_ROWS);
  float torus = uTori[gl_InstanceID/int(SKIN_ROWS)];
  float a = float(gl_VertexID >> 1)/SKIN_STEPS*TAU;
  float b = float(row + (gl_VertexID & 1))/SKIN_ROWS*TAU;
  float ring = (a - b)*0.5, turn = (a + b)*0.5;

  vec4 q = uTurn[0]*onRing(torus, ring, turn);
  vec4 alongA = uTurn[0]*vec4(-sin(a), cos(a), 0.0, 0.0)*cos(torus);
  vec4 alongB = uTurn[0]*vec4(0.0, 0.0, -sin(b), cos(b))*sin(torus);
  vPosition = flatten4(q);
  vNormal = cross(flattenStep(q, alongA), flattenStep(q, alongB));
  vPlace = vec2(a - b, a + b)/TAU;
  gl_Position = toScreen(vPosition);
}
`,M=`// Stars far behind everything. Most are faint.
out vec2 vLight;

void main(){
  float id = float(gl_VertexID);
  vec2 place = vec2(hash(vec3(id, 2.3, 7.7)), hash(vec3(id, 6.1, 3.9)))*2.0 - 1.0;
  float size = pow(hash(vec3(id, 9.4, 1.3)), 7.0);
  float phase = hash(vec3(id, 4.8, 5.2))*TAU;
  float twinkle = 0.65 + 0.35*sin(uTime*(0.6 + phase*0.3) + phase);
  vLight = vec2(0.10 + 0.75*size, size*0.35)*twinkle;
  gl_Position = vec4(place, 0.999, 1.0);
  gl_PointSize = (0.9 + 2.2*size)*uSceneSize.y/560.0 + 1.0;
}
`,N=`// A strand is a soft glow with a bright thread in it. Close up, the thread turns out to be three, wound together.
in vec2 vAcross;
in vec2 vLight;
in float vWind;
out vec4 fragColor;

void main(){
  float halfWidth = vAcross.y;
  float x = vAcross.x/halfWidth;
  float inside = 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.7, abs(vAcross.x));
  float plain = 0.55 + 0.6*exp(-3.0*x*x);

  float wound = 0.10;
  for (int i = 0; i < 3; i++){
    float turn = vWind + float(i)*TAU/3.0;
    float off = (x - 0.62*sin(turn))/0.30;
    wound += max(1.0 - off*off, 0.0)*(0.75 + 0.65*cos(turn));
  }
  float body = mix(plain, wound, smoothstep(1.8, 4.0, halfWidth));
  fragColor = vec4(max(vLight, 0.0)*inside*body, 0.0, 0.0);
}
`,P=`// The path one point has just taken. Every vertex is the same point under an earlier rotation.
layout(location = 0) in vec4 aPoint;
layout(location = 1) in vec4 aTraits; // light, heat, width, random

void main(){
  int step = gl_VertexID >> 1;
  float along = float(step)/TRAIL_STEPS;
  float age = TRAIL_SECONDS*pow(along, TRAIL_CROWDING);
  float comet = aTraits.y;
  float fade = exp(-age/mix(0.42, 0.65, comet))*(1.0 - along*along);

  vec3 here = flatten4(uTurn[step]*aPoint);
  vec3 before = flatten4(uTurn[step + 1]*aPoint);
  float heat = comet*exp(-age/0.28);
  vWind = (uTime - age)*mix(18.0, 30.0, aTraits.w) + aTraits.w*TAU;
  ribbon(here, before, 0.016*aTraits.z*(0.45 + 0.55*fade), vec2(1.05*aTraits.x, 1.1*heat)*fade*air(here));
}
`,F=24301,I=1800,L=108,R=4,z=.014,B=[4,4],V=[4,4],H=[3],U=[Math.PI/8,Math.PI/4,Math.PI*3/8],W=[8,16,8],G=[.005,.0062,.005];function K([e,t,n,r]){let i=Math.hypot(e,t,n,r)||1;return[e/i,t/i,n/i,r/i]}function q([e,t,n,r]){let i=(Math.atan2(t,e)+Math.atan2(r,n))/(Math.PI*2),a=e=>{let t=Math.abs(((i+e)%1+1)%1-.5)*6;return .2+.8*Math.min(Math.max(t-1,0),1)};return .2126*a(0)+.7152*a(2/3)+.0722*a(1/3)}function J(e){return Math.sqrt(-2*Math.log(1-e()))*Math.cos(e()*Math.PI*2)}var oe=.2375,se=26e3,ce=2600,le=6,ue=.75,de=3,{TRAIL_STEPS:et,CHORD_STEPS:tt,RAIL_PERIODS:nt,RAIL_POINTS:rt,RAIL_SIDES:it,SKIN_STEPS:at,SKIN_ROWS:Y}=$,X=e=>2*(e+1),Z=d*16,ot=Z+4,st=class{gl;programs;strands;chords;rails;emptyVao;frameBlock=new Float32Array(ot);targets=null;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,this.frameBlock.byteLength,e.DYNAMIC_DRAW),this.programs={rail:o(e,O,S+D),star:o(e,M,C),skin:o(e,j,S+A),chord:o(e,k+ae,ie),strand:o(e,k+P,N),mote:o(e,T,C),bead:o(e,x,S+b),bloom:o(e,w,re),present:o(e,w,E)},e.useProgram(this.programs.skin.handle),e.uniform1fv(this.programs.skin.uniforms[`uTori[0]`],U);let{strands:t,chords:n,rails:r}=function(){let e=function(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}(F),t=Array.from({length:I},()=>{var t=e;return K([J(t),J(t),J(t),J(t)])}),n=new Set;for(;n.size<L;)n.add(Math.floor(e()*I));let r=(r,i,a)=>{let o=n.has(i);return[...r,q(t[i])*a*(o?1.7:1),+!!o,a,e()]},i=t.flatMap((e,t)=>r(e,t,1)),a=Array.from({length:R},()=>t.flatMap((t,n)=>r(function(e,t){let[n,r,i,a]=e,o=()=>J(t)*z;return K([n+o(),r+o(),i+o(),a+o()])}(t,e),n,.3+.25*e())));return{strands:new Float32Array([i,...a].flat()),chords:new Float32Array(t.flatMap((e,n)=>n%3==0?[...e,...t[(n*73+97)%I]]:[])),rails:new Float32Array(U.flatMap((e,t)=>Array.from({length:W[t]},(n,r)=>[e,r/W[t]*Math.PI,G[t]]).flat()))}}();this.strands=u(e,t,B),this.chords=u(e,n,V),this.rails=u(e,r,H,it),this.emptyVao=e.createVertexArray()}resize(e,t,n){let i=Math.max(1,Math.round(e*n)),a=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===i&&this.targets.scene.h===a)return;this.freeTargets();let{gl:o}=this;this.targets={smooth:function(e,t,n){let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i);let a=(i,a)=>{let o=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,o),e.renderbufferStorageMultisample(e.RENDERBUFFER,r,i,t,n),e.framebufferRenderbuffer(e.FRAMEBUFFER,a,e.RENDERBUFFER,o),o},o=[a(e.RG16F,e.COLOR_ATTACHMENT0),a(e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT)];return s(e),{fb:i,w:t,h:n,buffers:o}}(o,i,a),scene:c(o,i,a),bloom:Array.from({length:le},(e,t)=>c(o,Math.max(1,i>>t+1),Math.max(1,a>>t+1)))}}render(e,t,n){if(!this.targets)return;let{smooth:r,scene:i,bloom:a}=this.targets;this.writeFrameBlock(e,t,i),this.drawScene(r,n),function(e,t,n){e.bindFramebuffer(e.READ_FRAMEBUFFER,t.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,n.fb),e.blitFramebuffer(0,0,t.w,t.h,0,0,n.w,n.h,e.COLOR_BUFFER_BIT,e.NEAREST),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[e.COLOR_ATTACHMENT0,e.DEPTH_ATTACHMENT])}(this.gl,r,i),this.drawBloom(i,a),this.present(i,a)}writeFrameBlock(e,t,{w:n,h:r}){this.frameBlock.set(t),this.frameBlock.set([n,r,Math.min(n,r)*oe*(1+.12*Math.sin(e*.9)+.05*Math.sin(e*.37+1.4)),e],Z),this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,this.frameBlock)}drawScene(e,t){let{gl:n,programs:r,strands:i,chords:a,rails:o}=this,{TRIANGLE_STRIP:s,POINTS:c}=n;this.drawInto(e),n.clearBufferfv(n.COLOR,0,[0,0,0,1]),n.clearBufferfv(n.DEPTH,0,[1]),n.enable(n.DEPTH_TEST),this.draw(r.rail,s,X(nt*(rt-1)),o.count,o.vao),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),this.draw(r.star,c,ce),this.draw(r.skin,s,X(at),U.length*Y),this.draw(r.chord,s,X(tt),a.count,a.vao);let l=Math.round((i.count-I)*t);this.draw(r.strand,s,X(et),I+l,i.vao),this.draw(r.mote,c,Math.round(se*t)),this.draw(r.bead,s,4,I,i.vao),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.depthMask(!0)}drawBloom(e,t){let{gl:n,programs:{bloom:r}}=this,i=(e,t,i)=>{n.useProgram(r.handle),n.uniform1f(r.uniforms.uGain,i),this.fullscreen(r,t,{uSource:e})};t.forEach((n,r)=>i(r===0?e:t[r-1],n,1)),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE);for(let e=t.length-1;e>0;e--)i(t[e],t[e-1],ue);n.disable(n.BLEND)}present(e,t){let{gl:n,programs:{present:r}}=this;n.useProgram(r.handle),n.uniform2f(r.uniforms.uPageSize,window.innerWidth,window.innerHeight),this.fullscreen(r,null,{uScene:e,uGlow:t[0],uSurround:t[de]})}drawInto(e){let{gl:t}=this;t.bindFramebuffer(t.FRAMEBUFFER,e?.fb??null),t.viewport(0,0,e?.w??t.canvas.width,e?.h??t.canvas.height)}draw(e,t,n,r=1,i=this.emptyVao){let{gl:a}=this;a.useProgram(e.handle),a.bindVertexArray(i),a.drawArraysInstanced(t,0,n,r)}fullscreen(e,t,n){let{gl:r}=this;r.useProgram(e.handle),Object.entries(n).forEach(([t,{tex:n}],i)=>{r.activeTexture(r.TEXTURE0+i),r.bindTexture(r.TEXTURE_2D,n),r.uniform1i(e.uniforms[t],i)}),this.drawInto(t),this.draw(e,r.TRIANGLES,3)}freeTargets(){if(!this.targets)return;let{smooth:e,scene:t,bloom:n}=this.targets;{let t=this.gl,n=e;t.deleteFramebuffer(n.fb);for(let e of n.buffers)t.deleteRenderbuffer(e)}for(let e of[t,...n])l(this.gl,e);this.targets=null}};function ct(e,t,n){let r=new m(window),i=new ne,a=matchMedia(`(prefers-reduced-motion: reduce)`),o=0,s=performance.now(),c=()=>{if(t.isContextLost())return;let l=performance.now(),u=l-s,d=Math.min(u,50)/1e3*(a.matches?.15:1);s=l,o+=d,i.record(u),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),r.follow(d),n.resize(e.width,e.height,i.sceneScale(e.width,e.height)),n.render(o,r.turnsAt(o),i.detail),requestAnimationFrame(c)};c()}function Q(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var e=document.getElementById(`canvas`);if(!(e instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)Q(`This piece needs WebGL2 with half-float textures.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{ct(e,t,new st(t))}catch(e){if(t.isContextLost())return;console.error(e),Q(`This graphics chip could not run the piece.`)}}})(e);