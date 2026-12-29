(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var J=Math.PI*2,$=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],n=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],r=(e,t)=>$(e,n(t,-1)),i=(e,t,r)=>$(n(e,1-r),n(t,r)),a=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],o=e=>n(e,1/(Math.hypot(...e)||1)),s=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],c=(e,t)=>1-Math.exp(-e/t),l=1500,u=500,d=3600;function f(e,t,{halfWidth:r,halfHeight:i}){let c=-t+Math.sin(e*.23)*.05,f=Math.sin(e*.17)*.13,p=n([Math.sin(f)*Math.cos(c),Math.sin(c),Math.cos(f)*Math.cos(c)],l),m=o(n(p,-1)),h=o(s(m,[0,1,0])),g=s(h,m),_=l/r,v=l/i,y=4100/3100,b=e=>[h[e]*_,g[e]*v,m[e]*y,m[e]],x=-a(m,p);return{eye:p,forward:m,right:h,up:g,viewProjection:[...b(0),...b(1),...b(2),-a(h,p)*_,-a(g,p)*v,x*y-2*d*u/3100,x]}}function p({eye:e,forward:t,right:r,up:i},{halfWidth:a,halfHeight:o},s,c){let u=$(n(t,l),$(n(r,s*a),n(i,c*o)));return $(e,n(u,-e[2]/u[2]))}var m=`// Shared by every shader, after the numbers from counts.ts.
// The block's layout must match writeFrameBlock() in renderer.ts.
layout(std140) uniform Frame {
  mat4 uViewProj;
  vec4 uEye;                        // xyz, w = seconds
  vec4 uStage;                      // half width, half height, pixels per unit at a distance of one, clock
  vec4 uPhase;                      // how strongly each phase is felt: vectorization, embedding, clustering, transformation
  vec4 uEchoAge;                    // x = 0 to 1, how far along the next echo is
  vec4 uWordPlace[WORDS];           // xyz, size
  vec4 uWordRight[WORDS];           // xyz, radius of the rim before scaling by size
  vec4 uWordUp[WORDS];              // xyz, brightness
  vec4 uWordSum[WORDS];             // arrow for the sum of the vector
  vec4 uNode[WORDS*DIMENSIONS];     // tip of each spoke, value
  vec4 uCluster[CLUSTERS];          // xyz, radius
  vec4 uLinkFrom[LINKS];            // xyz, strength
  vec4 uLinkTo[LINKS];              // xyz, how far the middle arches towards the eye
  vec4 uAxis[AXES];                 // xyz, from the middle to the tip
  vec4 uEcho[WORDS*ECHOES];         // xyz, radius
  vec4 uBurst[BURSTS];              // x, y, age in seconds, seed
};
#define uTime uEye.w
#define uClock uStage.w

const float TAU = 6.28318531;
const float SHEET_DEPTH = -190.0;

float hash11(float n){
  n = fract(n * 0.1031);
  n *= n + 33.33;
  return fract(2.0 * n * n);
}

vec3 hash31(float n){ return vec3(hash11(n), hash11(n + 517.3), hash11(n + 1291.7)); }

vec2 direction(float angle){ return vec2(cos(angle), sin(angle)); }

// Columns: right, up and the way it faces.
mat3 wordFrame(int word){
  return mat3(uWordRight[word].xyz, uWordUp[word].xyz, cross(uWordRight[word].xyz, uWordUp[word].xyz));
}

// A frame whose third column is \`axis\`.
mat3 frameAlong(vec3 axis){
  vec3 side = normalize(cross(axis, abs(axis.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0)));
  return mat3(side, cross(axis, side), axis);
}

float viewDepth(vec3 p){ return dot(p - uEye.xyz, normalize(-uEye.xyz)); }

// 0 to 1: how strongly the front of any burst is passing through \`p\`.
float shock(vec2 p){
  float sum = 0.0;
  for (int i = 0; i < BURSTS; i++){
    float from = (distance(p, uBurst[i].xy) - uBurst[i].z*520.0)/46.0;
    sum += exp(-from*from - uBurst[i].z*2.2);
  }
  return sum;
}
`,h={WORDS:4,DIMENSIONS:16,CLUSTERS:3,LINKS:10,ECHOES:26,BURSTS:6,SPARKS:420,AXES:12,STUDS:32,SATELLITES:3,NEEDLES:2600,MOTES:14e3,ECHO_SEGMENTS:96,GLYPH_SLICES:6},g=Object.entries(h).map(([e,t])=>`const int ${e} = ${t};`).join(`
`);function _(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
${g}
${m}
#line 1
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`Shader compile failed: ${e.getShaderInfoLog(r)}`);return r}function v(e,t,n){let r=e.createProgram(),i=[_(e,e.VERTEX_SHADER,t),_(e,e.FRAGMENT_SHADER,n)];for(let t of i)e.attachShader(r,t);if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(r)}`);for(let t of i)e.deleteShader(t);let a=e.getUniformBlockIndex(r,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(r,a,0);let o={},s=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(r,t)?.name,i=n&&e.getUniformLocation(r,n);n&&i&&(o[n]=i)}return{handle:r,uniforms:o}}function y(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}function b(e,t){let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}function x(e,t,n,r){let i=b(e,e.LINEAR);e.texImage2D(e.TEXTURE_2D,0,t.internal,n,r,0,e.RG,t.type,null);let a=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),y(e),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),{fb:a,tex:i,w:n,h:r}}function ee(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}var te=4;function S(e,t,n,r){let i=e.createVertexArray();return e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,n.vertices,e.STATIC_DRAW),ne(e,n.layout,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n.indices,e.STATIC_DRAW),{program:t,draw:()=>{e.bindVertexArray(i),e.drawElementsInstanced(e.TRIANGLES,n.indices.length,e.UNSIGNED_SHORT,0,r)}}}function C(e,t,n,r,i=1){let a=e.createVertexArray();return{program:t,draw:()=>{e.bindVertexArray(a),e.drawArraysInstanced(n,0,r,i)}}}function ne(e,t,n){let r=t.reduce((e,t)=>e+t,0),i=0;return t.forEach((t,a)=>{e.enableVertexAttribArray(a),e.vertexAttribPointer(a,t,e.FLOAT,!1,r*Float32Array.BYTES_PER_ELEMENT,i*Float32Array.BYTES_PER_ELEMENT),e.vertexAttribDivisor(a,n),i+=t}),r}var re=2e6,ie=[1,.85,.7,.55,.42],ae=21,oe=60,se=8,ce=.92,le=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(re/(e*t)))*ie[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<oe))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=ae?this.recover():(this.smoothWindows=0,this.step<ie.length-1?this.step++:(t>this.fullDetailMs*ce&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<se||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},ue=`// First the sum of each word's vector, then the axes of embedding space.
void main(){
  bool sum = gl_InstanceID < WORDS;
  int axis = gl_InstanceID - WORDS;
  float size = sum ? uWordPlace[gl_InstanceID].w : 1.0;
  vec3 way = sum ? uWordSum[gl_InstanceID].xyz : uAxis[axis].xyz;
  vec3 origin = sum ? uWordPlace[gl_InstanceID].xyz + wordFrame(gl_InstanceID)[2]*34.0*size : vec3(0.0);
  float reach = max(length(way), 0.01);
  float girth = size*min(reach/40.0, 1.0)*(sum ? 1.1 : 1.0);
  vec3 along = reach > 0.01 ? way/reach : vec3(0.0, 0.0, 1.0); // an axis has no length outside its phase
  placeTurned(origin, frameAlong(along), 0.0, max(girth, 1e-3), reach/100.0);
  vRibs = vec2(0.0);
  float hue = sum ? 0.0 : 0.5 + 0.5*sin(float(axis)*TAU/float(AXES) + 1.0);
  vLight = sum ? vec2(1.5, 0.35 + aTurn.y) : vec2(0.6 + 0.6*hue, 0.10 + 0.25*hue + aTurn.y*0.8);
}
`,w=`layout(location = 0) in vec3 aBall;

void placeBall(vec3 centre, float radius){
  vNormal = aBall;
  vPosition = centre + aBall*radius;
  vRibs = vec2(0.0);
  gl_Position = uViewProj*vec4(vPosition, 1.0);
}
`,de=`// The transformation's trail: a string of beads through the places each word has been.
void main(){
  int step = gl_InstanceID % ECHOES;
  float fade = 1.0 - (float(step) + uEchoAge.x)/float(ECHOES);
  float ripple = 0.75 + 0.25*sin(float(step)*0.9 - uTime*5.0);
  placeBall(uEcho[gl_InstanceID].xyz, 5.5*fade*ripple*uPhase.w);
  vLight = vec2(0.6, 1.1*fade*ripple);
}
`,et=`// The rim of each word, and a slimmer ring outside it that tilts like a gyroscope's.
void main(){
  int word = gl_InstanceID % WORDS;
  bool outer = gl_InstanceID >= WORDS;
  float size = uWordPlace[word].w, bright = uWordUp[word].w;
  mat3 frame = wordFrame(word);
  float bore = uWordRight[word].w*size, thickness = size;
  if (outer){
    float turn = uTime*0.21 + float(word)*1.3, tip = 0.42*sin(uTime*0.33 + float(word)*2.1);
    vec3 hinge = frame*vec3(direction(turn), 0.0);
    vec3 across = frame*vec3(direction(turn + TAU*0.25), 0.0);
    vec3 face = frame[2]*cos(tip) + across*sin(tip);
    frame = mat3(hinge, cross(face, hinge), face);
    bore *= 1.13;
    thickness *= 0.42;
  }
  placeTurned(uWordPlace[word].xyz, frame, bore, thickness, thickness);
  bool edge = abs(aProfile.z) > 0.9;
  vRibs = vec2(edge ? aTurn.x*180.0 : (outer ? aTurn.x*72.0 : 0.0), 0.0);
  float chase = pow(0.5 + 0.5*cos((aTurn.x + (outer ? 0.13 : -0.09)*uTime)*TAU), 12.0);
  vLight = vec2(0.45 + 0.55*bright, aTurn.y*(bright*(outer ? 0.35 : 0.75) + 0.9*chase));
}
`,tt=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
// added to the level above.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uExtract;    // 1 on the first step: keep only what is bright or hot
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
  float keep = mix(1.0, smoothstep(0.35, 1.3, sum.r + sum.g), uExtract);
  fragColor = vec4(sum*keep*uGain, 0.0, 1.0);
}
`,nt=`// Glass with a caged filament inside: the far wall and the core are found by bending the view through the ball.
in vec3 vPosition;
in vec3 vNormal;
flat in vec3 vBulb;
out vec4 fragColor;

void main(){
  vec3 view = normalize(uEye.xyz - vPosition);
  vec3 normal = normalize(vNormal);
  float facing = max(dot(normal, view), 0.0);
  vec3 inward = refract(-view, normal, 0.72);
  vec3 farWall = normal - 2.0*dot(normal, inward)*inward;
  float fromCore = length(cross(normal, inward));

  float spin = uTime*0.6 + vBulb.z*TAU;
  vec3 cage = vec3(farWall.x*cos(spin) - farWall.z*sin(spin), farWall.y, farWall.x*sin(spin) + farWall.z*cos(spin));
  float bars = max(rule(atan(cage.z, cage.x)/TAU*8.0, 1.3), rule(cage.y*2.5 + 0.5, 1.3));

  float power = 0.45 + 0.55*min(abs(vBulb.x), 1.4);
  float core = exp(-fromCore*fromCore*16.0)*(0.85 + 0.15*sin(uTime*7.0 + vBulb.z*40.0));
  float haze = exp(-fromCore*fromCore*3.0);
  float rim = pow(1.0 - facing, 2.5);
  float shine = pow(max(dot(normal, normalize(vec3(-0.4, 0.6, 0.65) + view)), 0.0), 90.0);
  float window = smoothstep(0.10, 0.03, abs(reflect(-view, normal).y - 0.45))*0.25;

  float hot = vBulb.y;
  float light = power*(1.5*core + (0.34 + 0.22*hot)*haze + 0.20*bars) + 0.55*rim + shine + window;
  float heat = hot*power*(1.3*core + 0.40*haze + 0.15*bars + 0.22*rim) + 0.45*core*power + shine*0.8;
  float flash = shock(vPosition.xy);
  float depth = mix(0.35, 1.0, smoothstep(-220.0, 10.0, vPosition.z));
  fragColor = vec4(light*(1.0 + flash)*depth, (heat + flash*0.4)*depth, 0.0, 1.0);
}
`,rt=`layout(location = 0) in vec3 aBall;
out vec3 vPosition;
out vec3 vNormal;
flat out vec3 vBulb;       // value, heat, seed

void main(){
  Spoke spoke = spokeOf(gl_InstanceID);
  vNormal = aBall;
  vPosition = spoke.to + aBall*spoke.bulb;
  vBulb = vec3(spoke.value, heatOf(spoke.value), hash11(float(gl_InstanceID) + 3.0));
  gl_Position = uViewProj*vec4(vPosition, 1.0);
}
`,it=`// A core wire with strands wound round it, bowed towards the eye, carrying packets of light.
layout(location = 0) in vec3 aStrand;    // along, angle around the strand, which strand (0 is the core)

const float WIND_LENGTH = 44.0;          // units for one full turn of a strand
const float PACKET_LENGTH = 34.0;

void main(){
  vec3 from = uLinkFrom[gl_InstanceID].xyz, to = uLinkTo[gl_InstanceID].xyz;
  float strength = uLinkFrom[gl_InstanceID].w, along = aStrand.x;
  float reach = max(length(to - from), 1.0);
  mat3 frame = frameAlong((to - from)/reach);
  float bow = sin(along*TAU*0.5);
  vec3 centre = mix(from, to, along) + vec3(0.0, sin(along*TAU + uTime)*0.02*reach, uLinkTo[gl_InstanceID].w)*bow;

  float girth = 3.6*strength*smoothstep(0.0, 0.05, strength);
  bool wound = aStrand.z > 0.5;
  if (wound){
    vec2 wind = direction((along*reach/WIND_LENGTH + aStrand.z*0.25 - uTime*0.15)*TAU);
    centre += (frame[0]*wind.x + frame[1]*wind.y)*(girth*1.7 + 2.5*strength*(1.0 - bow));
  }
  vec2 facing = direction(aStrand.y);
  vNormal = frame[0]*facing.x + frame[1]*facing.y;
  vPosition = centre + vNormal*girth*(wound ? 0.42 : 0.8);
  vRibs = vec2(0.0);
  float packet = fract(along*reach/PACKET_LENGTH - uTime*1.3 + (wound ? aStrand.z*0.25 : 0.0));
  float glow = smoothstep(0.55, 0.75, packet)*smoothstep(1.0, 0.8, packet);
  vLight = vec2(1.0, (wound ? 0.35 : 1.3)*glow + 0.08);
  gl_Position = uViewProj*vec4(vPosition, 1.0);
}
`,at=`// Graduations, and the word's 16 values joined into one closed shape.
in vec2 vAt;
flat in vec4 vReach[4];
flat in vec3 vWord;
flat in int vIndex;
out vec4 fragColor;

float reachOf(int dimension){
  int i = dimension % DIMENSIONS;
  return vReach[i/4][i % 4];
}

void main(){
  float away = length(vAt), angle = atan(vAt.y, vAt.x);
  float unit = fwidth(away);
  if (away > vWord.y - 4.0) discard;
  float inside = smoothstep(vWord.y - 8.0, vWord.y - 9.0, away);

  // Circles every tenth of a value, and a ruler of 128 ticks just inside the rim.
  float light = 0.10*rule(away/7.0, 1.0)*inside + 0.16*rule(away/35.0, 1.4)*inside;
  float turn = angle/TAU, arc = unit/max(away, 1.0)/TAU; // one pixel, as a share of a turn
  float tick = turn*128.0, near = abs(fract(tick + 0.5) - 0.5)/(arc*128.0);
  bool long8 = mod(floor(tick + 0.5), 8.0) == 0.0;
  float band = step(vWord.y - (long8 ? 24.0 : 15.0), away)*inside;
  light += 0.40*smoothstep(1.2, 0.3, near)*band;

  // The original's 16 faint spokes stay still while the values turn over them.
  float fixedSpoke = abs(fract(turn*16.0 + 0.5) - 0.5)/(arc*16.0);
  light += 0.13*smoothstep(1.1, 0.3, fixedSpoke)*inside*step(24.0, away);

  float dimension = mod((vWord.x - angle)/TAU*float(DIMENSIONS) + float(DIMENSIONS), float(DIMENSIONS));
  int first = int(dimension);
  float outline = mix(reachOf(first), reachOf(first + 1), smoothstep(0.0, 1.0, fract(dimension)));
  float within = away/outline;
  float membrane = step(within, 1.0);
  light += (0.05 + 0.20*within*within*within)*membrane;
  light += 0.55*smoothstep(1.9, 0.6, abs(away - outline)/unit);
  light += 0.22*membrane*smoothstep(1.2, 0.3, abs(fract(within*4.0 + 0.5) - 0.5)/max(unit/outline*4.0, 1e-4));

  // A radar beam that goes round with a fading tail.
  float beam = fract(turn + uTime*0.16);
  light *= 0.75 + 0.9*exp(-(1.0 - beam)*7.0);
  light = 0.012 + light*(0.55 + 0.45*vWord.z) + 0.5*shock(uWordPlace[vIndex].xy);
  fragColor = vec4(light, light*0.10, 0.0, 1.0);
}
`,ot=`// The face of each dial, behind the spokes.
out vec2 vAt;              // on the face, in the word's own units
flat out vec4 vReach[4];   // length of each of the 16 spokes
flat out int vIndex;
flat out vec3 vWord;       // angle of the first spoke, radius of the rim, brightness

const float HALF = 170.0;

void main(){
  int word = gl_InstanceID;
  vIndex = word;
  float size = uWordPlace[word].w;
  mat3 frame = wordFrame(word);
  for (int i = 0; i < DIMENSIONS; i++){
    vec2 tip = ((uNode[word*DIMENSIONS + i].xyz - uWordPlace[word].xyz)*frame).xy;
    if (i == 0) vWord = vec3(atan(tip.y, tip.x), uWordRight[word].w, uWordUp[word].w);
    vReach[i/4][i % 4] = length(tip)/size;
  }
  vAt = (vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1))*2.0 - 1.0)*HALF;
  gl_Position = uViewProj*vec4(uWordPlace[word].xyz + frame*vec3(vAt, -12.0)*size, 1.0);
}
`,st=`// A spring wound round each rod. It stretches as the value pulses.
layout(location = 0) in vec3 aStrand;    // along, angle around the wire

const float TURNS = 9.0;

void main(){
  Spoke spoke = spokeOf(gl_InstanceID);
  mat3 frame = frameAlong(spoke.axis);
  vec2 wind = direction(aStrand.x*TURNS*TAU);
  vec3 outward = frame[0]*wind.x + frame[1]*wind.y;
  vec2 facing = direction(aStrand.y);
  vNormal = outward*facing.x + spoke.axis*facing.y;
  float wire = 1.05*spoke.size;
  vec3 centre = mix(spoke.from, spoke.to - spoke.axis*spoke.bulb, mix(0.1, 0.94, aStrand.x));
  vPosition = centre + outward*(spoke.rod + 2.2*spoke.size) + vNormal*wire;
  vRibs = vec2(0.0);
  float pulse = fract(aStrand.x - uTime*0.45 + hash11(float(gl_InstanceID)));
  vLight = vec2(1.25, 1.1*exp(-pulse*9.0)*(0.35 + 0.65*heatOf(spoke.value)));
  gl_Position = uViewProj*vec4(vPosition, 1.0);
}
`,ct=`void main(){
  Spoke spoke = spokeOf(gl_InstanceID);
  placeTurned(spoke.to, frameAlong(spoke.axis), 0.0, spoke.bulb, spoke.bulb);
  vRibs = vec2(aTurn.x*14.0, 0.0);
  vLight = vec2(1.0, 0.0);
}
`,lt=`// The boundary of a cluster: a thin glass ball with a slowly turning graticule.
in vec3 vPosition;
in vec3 vBall;
flat in int vCluster;
out vec4 fragColor;

void main(){
  vec3 ball = normalize(vBall), view = normalize(uEye.xyz - vPosition);
  float edge = 1.0 - abs(dot(ball, view));
  float spin = uTime*0.12*(vCluster == 1 ? -1.0 : 1.0);
  float turn = atan(ball.z, ball.x) + spin;
  // Two sets of helices cross into diamonds, and a few parallels hold them.
  float height = asin(clamp(ball.y, -1.0, 1.0));
  float lattice = max(rule(turn/TAU*20.0 + height*2.2, 1.1), rule(turn/TAU*20.0 - height*2.2, 1.1));
  float bands = rule(height*3.0/1.5708, 1.8);
  float scan = exp(-abs(fract(ball.y*0.5 + 0.5 - uTime*0.2) - 0.5)*30.0);
  float strength = uPhase.z*(vCluster == 0 ? 0.6 : vCluster == 1 ? 0.8 : 0.35);
  float light = strength*(0.75*pow(edge, 5.0) + (0.10 + 0.35*edge*edge)*lattice + 0.22*bands + 0.35*scan*(0.3 + lattice));
  fragColor = vec4(light, light*0.18*(1.0 + 2.0*scan), 0.0, 1.0);
}
`,ut=`layout(location = 0) in vec3 aBall;
out vec3 vPosition;
out vec3 vBall;
flat out int vCluster;

void main(){
  vCluster = gl_InstanceID;
  vBall = aBall;
  float grown = uPhase.z*(1.0 + 0.4*(1.0 - uPhase.z));
  vPosition = uCluster[vCluster].xyz + aBall*uCluster[vCluster].w*grown;
  gl_Position = uViewProj*vec4(vPosition, 1.0);
}
`,dt=`// Rings left behind by each word, sinking back as they age: the original's smear, made crisp.
out vec2 vLight;

void main(){
  int word = gl_InstanceID/ECHOES;
  float age = float(gl_InstanceID % ECHOES) + uEchoAge.x;
  float fade = 1.0 - age/float(ECHOES);
  vec4 echo = uEcho[gl_InstanceID];
  float angle = float(gl_VertexID >> 1)/float(ECHO_SEGMENTS)*TAU;
  float width = (gl_VertexID & 1) == 0 ? -0.9 : 0.9;
  mat3 frame = wordFrame(word);
  vec3 p = echo.xyz + frame*vec3(direction(angle)*(echo.w + width), -15.0) - vec3(0.0, 0.0, age*7.0);
  float shimmer = 0.6 + 0.4*sin(angle*3.0 + age*0.5 - uTime*2.0);
  float light = 0.30*fade*fade*shimmer*(0.4 + 0.6*uWordUp[word].w)*smoothstep(0.5, 2.0, age);
  vLight = vec2(light, light*0.15);
  gl_Position = uViewProj*vec4(p, 1.0);
}
`,T=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,en=`in vec2 vUv;
in vec3 vInk;
out vec4 fragColor;
uniform sampler2D uLetters;

void main(){
  float ink = texture(uLetters, vUv).r;
  if (vInk.z > 0.0){
    fragColor = vec4(vInk.x*ink*0.16*(1.0 - 0.6*vInk.z), 0.0, 0.0, 1.0);
    return;
  }
  // A blurred copy stands in for the distance to the edge: bright bevel, darker face.
  float inside = textureLod(uLetters, vUv, 2.2).r;
  float bevel = 1.0 - smoothstep(0.55, 0.95, inside);
  fragColor = vec4(vInk.xy*ink*(0.75 + 0.45*bevel), 0.0, 1.0);
}
`,tn=`// Letters that always face the eye, drawn as a stack of slices so that they have depth.
layout(location = 0) in vec3 aAnchor;
layout(location = 1) in vec4 aPlace;     // offset across and up from the anchor, size, character
layout(location = 2) in vec3 aInk;       // light, heat, relief
out vec2 vUv;
out vec3 vInk;                           // light, heat, 0 on the front slice to 1 on the last
flat out vec4 vCell;
uniform vec2 uAtlas;                     // columns, rows

const vec2 CORNERS[6] = vec2[6](vec2(0, 0), vec2(1, 0), vec2(0, 1), vec2(0, 1), vec2(1, 0), vec2(1, 1));

void main(){
  float slice = float(GLYPH_SLICES - 1 - gl_VertexID/6); // furthest first
  vec2 corner = CORNERS[gl_VertexID % 6];
  vec3 back = normalize(uEye.xyz);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), back));
  vec3 up = cross(back, right);
  vec2 cell = vec2(mod(aPlace.w, uAtlas.x), floor(aPlace.w/uAtlas.x));

  float deep = slice/float(GLYPH_SLICES - 1);
  bool hidden = aInk.z == 0.0 && slice > 0.5;
  // The stack leans away down and to the right, or it would be invisible from straight ahead.
  vec2 lean = vec2(0.45, -0.6)*deep*aInk.z;
  vec2 offset = aPlace.xy + (corner - 0.5)*vec2(0.842, 1.263)*aPlace.z + lean;
  vec3 p = aAnchor + right*offset.x + up*offset.y - back*deep*aInk.z;
  vUv = (cell + vec2(corner.x, 1.0 - corner.y))/uAtlas;
  vInk = vec3(aInk.xy, deep);
  gl_Position = hidden ? vec4(2.0, 2.0, 2.0, 1.0) : uViewProj*vec4(p, 1.0);
}
`,nn=`void main(){
  float size = uWordPlace[gl_InstanceID].w;
  placeTurned(uWordPlace[gl_InstanceID].xyz, wordFrame(gl_InstanceID), 0.0, size, size);
  vRibs = vec2(aProfile.z > 0.9 ? aTurn.x*48.0 : 0.0, 0.0);
  float beat = 0.75 + 0.25*sin(uTime*2.4 + float(gl_InstanceID));
  vLight = vec2(1.0, aTurn.y*beat*(0.5 + 0.7*uWordUp[gl_InstanceID].w));
}
`,E=`// Thin marks made of light alone.
in vec2 vLight;        // light, heat
out vec4 fragColor;
void main(){ fragColor = vec4(vLight, 0.0, 1.0); }
`,rn=`in vec2 vLight;
out vec4 fragColor;
void main(){
  vec2 p = gl_PointCoord*2.0 - 1.0;
  float soft = max(1.0 - dot(p, p), 0.0);
  fragColor = vec4(vLight*soft, 0.0, 1.0);
}
`,an=`// The neighbours of the words. Each has a place in every phase, and drifts from one to the next.
out vec2 vLight;

float bell(float a, float b){ return sqrt(-2.0*log(max(a, 1e-4)))*cos(b*TAU); }

// Two thin rings around the word, like Saturn's. One in three is dust between the words.
vec3 ringed(int word, vec3 seed, vec3 more){
  float angle = seed.x*TAU + uTime*(0.10 + 0.22*(1.0 - seed.y));
  if (more.x < 0.33) return vec3((seed.yz*2.0 - 1.0)*uStage.xy*1.1, -150.0 + 260.0*more.y) + 8.0*sin(uTime*0.4*more + seed*TAU);
  float band = more.x < 0.72 ? 1.21 : 1.31;
  float reach = uWordRight[word].w*(band + 0.05*(seed.y - 0.5) + 0.012*bell(more.y, more.z));
  return uWordPlace[word].xyz + wordFrame(word)*vec3(direction(angle)*reach, bell(more.y, more.z)*3.0)*uWordPlace[word].w;
}

// All of space, thicker near the word.
vec3 scattered(int word, vec3 seed, vec3 more){
  vec3 wide = vec3((seed.xy*2.0 - 1.0)*uStage.xy*1.2, mix(-170.0, 160.0, seed.z));
  vec3 near = uWordPlace[word].xyz + vec3(bell(seed.x, seed.y), bell(seed.y, seed.z), -0.6 - abs(bell(seed.z, seed.x)))*95.0; // behind the dial
  return mix(wide, near, step(0.45, more.x)) + 9.0*sin(uTime*(0.3 + 0.5*more) + seed*TAU);
}

vec3 clustered(int cluster, vec3 seed, vec3 more){
  float turn = uTime*0.10*(seed.z - 0.3);
  vec3 p = vec3(bell(seed.x, seed.y), bell(seed.y, seed.z), bell(seed.z, more.x))*0.40;
  p.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn))*p.xz;
  return uCluster[cluster].xyz + p*min(1.0, 0.97/length(p))*uCluster[cluster].w;
}

// Two winding arms that follow the turning words.
vec3 swirled(vec3 seed, vec3 more){
  float reach = 0.10 + 1.05*sqrt(seed.x);
  float angle = floor(more.x*2.0)*TAU*0.5 - reach*4.2 + uClock*0.006 + bell(seed.y, seed.z)*0.20/reach;
  return vec3(direction(angle)*reach*uStage.xy, bell(seed.z, more.y)*26.0 - 40.0 + 60.0*(1.0 - reach));
}

void main(){
  float id = float(gl_VertexID);
  vec3 seed = hash31(id*0.731 + 1.0), more = hash31(id*1.373 + 77.0);
  int word = gl_VertexID % WORDS;
  int cluster = more.z < 0.06 ? 2 : word/2;
  vec3 p = ringed(word, seed, more)*uPhase.x + scattered(word, seed, more)*uPhase.y
    + clustered(cluster, seed, more)*uPhase.z + swirled(seed, more)*uPhase.w;
  float flash = shock(p.xy);
  p.z += 90.0*flash*seed.x;

  float twinkle = 0.55 + 0.45*sin(uTime*(1.0 + 3.0*more.y) + id);
  float bright = pow(more.y, 6.0);
  float size = 1.3 + (2.6 - 1.6*uPhase.x)*bright;
  float pixels = size*uStage.z/max(viewDepth(p), 1.0);
  gl_Position = uViewProj*vec4(p, 1.0);
  gl_PointSize = max(pixels*2.0, 1.5);
  float crowded = 1.0 - 0.3*uPhase.x; // the rings are dense enough
  float light = (0.22 + 0.9*bright)*twinkle*crowded*min(pixels*pixels, 1.0) + flash;
  vLight = vec2(light, light*(0.15 + 0.5*bright));
}
`,on=`// Compass needles. Around the vectors they show the pull between words; in the transformation, where it sends each point.
out vec2 vLight;

const float LAYER = -70.0;

vec2 pull(vec2 p){
  vec2 sum = vec2(0.0);
  for (int i = 0; i < WORDS; i++){
    vec2 d = p - uWordPlace[i].xy;
    float charge = i % 2 == 0 ? 1.0 : -1.0;
    sum += charge*uWordRight[i].w*d/(dot(d, d) + 2500.0);
  }
  return sum;
}

vec2 wave(vec2 p){
  return vec2(sin(uClock*0.012 + p.x*0.01 + p.y*0.005), cos(uClock*0.012 + p.y*0.01 + p.x*0.005));
}

void main(){
  vec2 half2 = uStage.xy*1.15;
  int columns = int(ceil(sqrt(float(NEEDLES)*half2.x/half2.y)));
  int rows = NEEDLES/columns;
  vec2 cell = vec2(float(gl_InstanceID % columns) + 0.5, float(gl_InstanceID/columns) + 0.5);
  vec2 p = (cell/vec2(float(columns), float(rows))*2.0 - 1.0)*half2;

  vec2 field = pull(p), swirl = wave(p);
  vec2 way = normalize(field/(length(field) + 1e-4)*uPhase.x + swirl*uPhase.w + vec2(1e-4, 0.0));
  float strength = uPhase.x*smoothstep(0.02, 0.9, length(field)) + uPhase.w*(0.25 + 0.4*length(swirl));
  float flash = shock(p);
  float reach = (5.0 + 8.0*strength + 8.0*flash)*step(gl_InstanceID < columns*rows ? 0.0 : 1.0, 0.5);

  // Tail, two shoulders and head, as a strip.
  int corner = gl_VertexID;
  float along = corner == 0 ? -1.0 : corner == 3 ? 1.0 : 0.25;
  float across = corner == 1 ? 1.0 : corner == 2 ? -1.0 : 0.0;
  p += way*along*reach + vec2(-way.y, way.x)*across*1.7;
  float run = 0.7 + 0.5*sin(dot(cell, vec2(0.21, 0.13)) - uTime*2.2);
  float light = strength*run*(0.14 + 0.75*(along*0.5 + 0.5)) + flash*0.6;
  vLight = vec2(light, 0.25*light*step(0.5, along) + flash*0.3);
  gl_Position = uViewProj*vec4(p, LAYER + 60.0*flash, 1.0);
}
`,sn=`// The green tube, at full display resolution. Replaces a page filter and four animated page layers.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uTrail;
uniform sampler2D uBloom;
uniform vec2 uPageSize;    // window size in CSS pixels

// Black, then phosphor green, then white-cyan where there is heat or the tube is overdriven.
vec3 tube(vec2 signal){
  float level = 1.0 - exp(-1.9*signal.x);
  float hot = 1.0 - exp(-1.6*signal.y);
  vec3 colour = vec3(0.01, 0.98, 0.16)*level + vec3(0.45, 0.0, 0.60)*smoothstep(0.86, 0.995, level);
  return mix(colour, mix(vec3(0.02, 0.95, 0.52), vec3(0.72, 1.0, 0.97), hot)*max(level, hot), smoothstep(0.05, 0.75, hot));
}

// Makes up for stretching the scene to the display.
vec2 sharpened(vec2 uv){
  vec2 px = 1.0/vec2(textureSize(uScene, 0));
  vec2 centre = texture(uScene, uv).rg;
  vec2 around = texture(uScene, uv + vec2(px.x, 0.0)).rg + texture(uScene, uv - vec2(px.x, 0.0)).rg
    + texture(uScene, uv + vec2(0.0, px.y)).rg + texture(uScene, uv - vec2(0.0, px.y)).rg;
  return max(centre + (centre - around*0.25)*0.5, 0.0);
}

float flicker(){ return 0.72 + 0.18*sin(uTime*TAU/3.6) + 0.10*hash11(floor(uTime*24.0/3.6)); }

float grain(vec2 pixel){
  return fract(sin(dot(pixel, vec2(12.9898, 78.233)) + fract(uTime)*91.7)*43758.5453) - 0.5;
}

void main(){
  vec2 scene = sharpened(vUv);
  vec2 afterglow = max(texture(uTrail, vUv).rg - scene, 0.0)*vec2(0.16, 0.05);
  vec2 signal = scene + afterglow + texture(uBloom, vUv).rg*vec2(0.34, 0.22);

  vec2 page = vec2(vUv.x, 1.0 - vUv.y)*uPageSize;
  float fromCentre = length(page - uPageSize*0.5)/length(uPageSize*0.5);
  float mask = mix(1.0, 0.6, smoothstep(0.54, 0.80, fromCentre))*mix(1.0, 0.25, smoothstep(0.72, 1.0, fromCentre));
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
`,cn=`void main(){
  Spoke spoke = spokeOf(gl_InstanceID);
  float reach = max(length(spoke.to - spoke.from), 0.5);
  placeTurned(spoke.from, frameAlong(spoke.axis), 0.0, spoke.rod, reach);
  vRibs = vec2(0.0);
  vLight = vec2(0.9, 0.0);
}
`,D=`// A line at every whole number, \`pixels\` wide. Fades out where lines crowd together.
float rule(float x, float pixels){
  float across = max(fwidth(x), 1e-5);
  float near = abs(fract(x + 0.5) - 0.5)/across;
  return smoothstep(pixels*0.5 + 0.7, pixels*0.5 - 0.3, near)*smoothstep(0.5, 0.2, across);
}
`,ln=`// Beads in orbit around each bulb: more of a stir around the larger values.
void main(){
  int node = gl_InstanceID/SATELLITES;
  Spoke spoke = spokeOf(node);
  vec3 seed = hash31(float(gl_InstanceID)*1.7 + 11.0);
  mat3 frame = frameAlong(normalize(seed - 0.5));
  float angle = seed.x*TAU + uTime*(0.8 + 1.4*seed.y)*sign(seed.z - 0.5);
  vec3 offset = frame*vec3(direction(angle), 0.0)*spoke.bulb*(1.45 + 0.35*seed.z);
  placeBall(spoke.to + offset, (0.8 + 0.9*abs(spoke.value))*spoke.size);
  vLight = vec2(0.6, 0.55 + 0.5*heatOf(spoke.value));
}
`,un=`in vec2 vSheet;
in float vHeight;
out vec4 fragColor;

void main(){
  vec2 major = vSheet/50.0, minor = vSheet/10.0;
  float lines = max(rule(major.x, 1.6), rule(major.y, 1.6));
  float fine = max(rule(minor.x, 1.0), rule(minor.y, 1.0));
  vec2 fromCrossing = abs(fract(major + 0.5) - 0.5)*50.0;
  float crossing = smoothstep(4.2, 2.2, length(fromCrossing));

  float grid = dot(uPhase, vec4(0.10, 0.60, 0.16, 0.42));
  float light = grid*(0.62*lines + 0.13*fine + 0.8*crossing);
  // Lines of equal height, every fifth one heavier.
  float hill = hillAt(vSheet), level = hill/9.0;
  light += uPhase.z*step(4.0, hill)*(0.45*rule(level, 1.2) + 0.40*rule(level/5.0, 1.8));
  // A read-out bar that sweeps the space.
  float sweep = exp(-fract((vSheet.x/uStage.x*0.5 + 0.5) - uTime*0.11)*9.0);
  light *= 0.75 + 0.7*sweep;

  float deep = smoothstep(-30.0, -170.0, vHeight);
  float edge = smoothstep(1.65, 0.7, length(vSheet/uStage.xy));
  float flash = shock(vSheet);
  light = (light*(1.0 + 0.9*deep) + flash*(0.10 + 0.8*lines + 0.4*fine))*edge;
  fragColor = vec4(light, light*(0.45*deep + 0.5*flash), 0.0, 1.0);
}
`,dn=`layout(location = 0) in vec2 aSheet;     // -1 to 1
out vec2 vSheet;                         // where on the sheet, before it was bent
out float vHeight;

void main(){
  vSheet = aSheet*uStage.xy*1.7;
  vec3 p = onSheet(vSheet);
  vHeight = p.z - SHEET_DEPTH;
  gl_Position = uViewProj*vec4(p, 1.0);
}
`,er=`// Turned metal, lit by one lamp, a studio of soft lights that it reflects, and the glowing hubs.
in vec3 vPosition;
in vec3 vNormal;
in vec2 vRibs;
in vec2 vLight;
out vec4 fragColor;

const vec3 LAMP = normalize(vec3(-0.45, 0.65, 0.62));

// 1 on the ribs, less in the grooves between them. Fades to its average before it gets too fine to draw.
float engraved(float count){
  if (count == 0.0) return 1.0;
  float groove = smoothstep(0.18, 0.40, abs(fract(count) - 0.5));
  return 1.0 - 0.55*mix(groove, 0.42, smoothstep(0.35, 0.8, fwidth(count)));
}

float studio(vec3 way){
  float window = smoothstep(0.09, 0.03, abs(way.y - 0.42)) + 0.7*smoothstep(0.07, 0.02, abs(way.x + 0.55));
  return 0.10 + 0.30*smoothstep(-0.2, 0.9, way.y) + window;
}

float hubLight(vec3 normal){
  float sum = 0.0;
  for (int i = 0; i < WORDS; i++){
    vec3 to = uWordPlace[i].xyz + vec3(0.0, 0.0, 22.0) - vPosition;
    float away = length(to)/(uWordPlace[i].w*60.0);
    sum += uWordUp[i].w*max(dot(normal, normalize(to)), 0.0)/(1.0 + away*away);
  }
  return sum;
}

void main(){
  vec3 view = normalize(uEye.xyz - vPosition);
  vec3 normal = normalize(vNormal);
  if (dot(normal, view) < 0.0) normal = -normal;

  float facing = dot(normal, view);
  float lamp = max(dot(normal, LAMP), 0.0);
  float shine = pow(max(dot(normal, normalize(LAMP + view)), 0.0), 60.0);
  float mirror = studio(reflect(-view, normal))*mix(0.35, 1.0, pow(1.0 - facing, 3.0));
  float metal = (0.05 + 0.42*lamp + 0.75*mirror + 0.85*hubLight(normal))*engraved(vRibs.x)*engraved(vRibs.y) + 0.7*shine;

  float depth = mix(0.25, 1.0, smoothstep(-220.0, 30.0, vPosition.z));
  float flash = shock(vPosition.xy);
  float glow = vLight.y + 0.5*flash;
  fragColor = vec4((metal*vLight.x*(1.0 + flash) + glow)*depth, glow*0.55*depth, 0.0, 1.0);
}
`,tr=`// What every solid part's vertex shader hands to solid.frag.glsl.
out vec3 vPosition;
out vec3 vNormal;
out vec2 vRibs;        // counts engraved ribs in two directions; 0 for none
out vec2 vLight;       // brightness of the surface, own glow
`,nr=`// A click throws out sparks. Where each one is follows from its age alone, so nothing is stored.
out vec2 vLight;

const float DRAG = 1.1;                  // per second

vec3 flight(vec3 way, float speed, float age){
  return way*speed*(1.0 - exp(-DRAG*age))/DRAG + vec3(0.0, -60.0*age*age, 0.0);
}

// Sparks bounce off the edges of the stage, as the original's did.
vec2 bounced(vec2 p, vec2 wall){ return wall - abs(mod(p + wall, 4.0*wall) - 2.0*wall); }

void main(){
  int burst = gl_InstanceID/SPARKS;
  vec4 start = uBurst[burst];
  vec3 seed = hash31(float(gl_InstanceID % SPARKS)*1.13 + start.w), more = hash31(float(gl_InstanceID)*2.7 + 5.0);
  float life = 1.0 + 2.2*more.x*more.x;
  float left = 1.0 - start.z/life;
  vec3 way = normalize(vec3(direction(seed.x*TAU), 1.2*(seed.y - 0.35)));
  float speed = 180.0 + 720.0*seed.z*seed.z;

  bool head = gl_VertexID >= 2;
  float age = max(start.z - (head ? 0.0 : 0.075), 0.0);
  vec3 now = flight(way, speed, start.z), before = flight(way, speed, max(start.z - 0.075, 0.0));
  vec3 p = vec3(start.xy, 0.0) + flight(way, speed, age);
  vec2 along = normalize(now.xy - before.xy + vec2(1e-3, 0.0));
  float width = (head ? 1.0 : 0.25)*(1.0 + 1.6*more.y)*step(0.0, left);
  p.xy = bounced(p.xy, uStage.xy*1.05) + vec2(-along.y, along.x)*((gl_VertexID & 1) == 0 ? -width : width);
  float light = left <= 0.0 ? 0.0 : (head ? 1.9 : 0.0)*sqrt(left)*(0.7 + 0.3*sin(uTime*30.0 + more.z*TAU));
  vLight = vec2(light, light*0.75*left);
  gl_Position = left <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : uViewProj*vec4(p, 1.0);
}
`,O=`// The rod between a hub and a bulb. Thickness and the size of the bulb both follow the value.
struct Spoke {
  vec3 from;
  vec3 to;
  vec3 axis;       // unit length
  float value;
  float size;      // of the word it belongs to
  float bulb;      // radius
  float rod;       // radius
};

const float HUB_RADIUS = 17.0;

Spoke spokeOf(int node){
  int word = node/DIMENSIONS;
  Spoke spoke;
  spoke.size = uWordPlace[word].w;
  spoke.value = uNode[node].w;
  spoke.to = uNode[node].xyz;
  vec3 whole = spoke.to - uWordPlace[word].xyz;
  spoke.axis = normalize(whole);
  spoke.from = spoke.to - spoke.axis*max(length(whole) - HUB_RADIUS*spoke.size, 0.0);
  spoke.bulb = (abs(spoke.value)*10.0 + 4.5)*spoke.size;
  spoke.rod = (abs(spoke.value)*1.5 + 0.8)*spoke.size;
  return spoke;
}

// Negative values are the hot ones, as cyan was against the original's magenta.
float heatOf(float value){ return smoothstep(0.15, -0.35, value); }
`,rr=`// Rivets around the face of each bezel. Every fourth is a lamp, for the four sixteenths between spokes.
void main(){
  int word = gl_InstanceID/STUDS, stud = gl_InstanceID % STUDS;
  float size = uWordPlace[word].w;
  vec3 local = vec3(direction(float(stud)/float(STUDS)*TAU)*(uWordRight[word].w - 5.4), 3.0);
  bool lamp = stud % 4 == 0;
  placeBall(uWordPlace[word].xyz + wordFrame(word)*local*size, (lamp ? 2.6 : 1.7)*size);
  float blink = step(0.5, fract(uTime*0.7 + float(stud)/float(STUDS)*2.0));
  vLight = vec2(1.0, lamp ? 0.35 + 0.75*blink : 0.0);
}
`,ir=`// Phosphor persistence. Taking the max of new and faded-old light can only lose energy.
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
`,k=`// Places a mesh made by turnedMesh(). \`bore\` is added to every radius.
layout(location = 0) in vec4 aProfile;   // radius, distance along the axis, and their normal
layout(location = 1) in vec2 aTurn;      // 0 to 1 around, 1 where the face is lit from within

void placeTurned(vec3 origin, mat3 frame, float bore, float radial, float lengthwise){
  vec2 around = direction(aTurn.x*TAU);
  vec3 outward = frame[0]*around.x + frame[1]*around.y;
  vPosition = origin + outward*(bore + aProfile.x*radial) + frame[2]*aProfile.y*lengthwise;
  vNormal = normalize(outward*aProfile.z/radial + frame[2]*aProfile.w/lengthwise);
  gl_Position = uViewProj*vec4(vPosition, 1.0);
}
`,ar=`// The sheet that embedding space is drawn on. Each phase gives it a different shape.

// The hills of the clustering phase: how crowded a place is with neighbours.
float hillAt(vec2 p){
  float sum = 0.0;
  for (int i = 0; i < CLUSTERS; i++){
    vec2 d = (p - uCluster[i].xy)/(uCluster[i].w*1.25);
    sum += exp(-dot(d, d))*(i == 2 ? 0.4 : 1.0);
  }
  return 150.0*sum;
}

vec3 onSheet(vec2 p){
  // Embedding space: the original's bent lines, and a well under each word.
  vec2 bend = vec2(sin(uClock*0.002 + p.x*0.01), cos(uClock*0.002 + p.y*0.01))*40.0*(p.yx/uStage.yx*0.75 + 0.5);
  float wells = 0.0;
  for (int i = 0; i < WORDS; i++){
    vec2 d = (p - uWordPlace[i].xy)/120.0;
    wells += 1.0/(1.0 + dot(d, d));
  }
  // Transformation: a matrix that turns, stretches and shears.
  float turn = 0.35*sin(uClock*0.006), stretch = 1.0 + 0.22*sin(uClock*0.008);
  mat2 matrix = mat2(cos(turn)*stretch, sin(turn), -sin(turn) + 0.3*sin(uClock*0.005), cos(turn)/stretch);

  vec2 flat2 = p + bend*uPhase.y + (matrix*p - p)*uPhase.w;
  float height = -130.0*wells*uPhase.y + hillAt(p)*uPhase.z
    + 34.0*uPhase.w*sin(p.x*0.012 + uClock*0.02)*cos(p.y*0.014 - uClock*0.016) + 46.0*shock(p);
  return vec3(flat2, SHEET_DEPTH + height);
}
`,A=` ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-+◊[]`,or=`'Courier New', Courier, monospace`,j=8,sr=64,cr=96,lr=76;Math.ceil(43/j);var ur=.62,dr=[3,4,3],ei=dr.reduce((e,t)=>e+t,0),ti=class{capacity;data;count=0;constructor(e){this.capacity=e,this.data=new Float32Array(e*ei)}clear(){this.count=0}write({text:e,at:t,size:n,light:r,heat:i,drop:a=0,relief:o=0}){r<.01||[...e].forEach((s,c)=>{let l=A.indexOf(s);if(l<=0||this.count===this.capacity)return;let u=(c-(e.length-1)/2)*n*ur;this.data.set([...t,u,-a,n,l,r,i,o],this.count++*ei)})}},M=[{across:-.5,up:.12,radius:205,label:`PSYCHO KILLER CLUSTER`},{across:.5,up:-.16,radius:205,label:`CHICKEN DINNER CLUSTER`},{across:.02,up:.42,radius:95,label:`OTHER CLUSTER`}],N=e=>Math.floor(e/2),P=(e,{halfWidth:t,halfHeight:n})=>[M[e].across*t,M[e].up*n,0];function ni(e,t){return M.map(({radius:n,label:r},i)=>({centre:P(i,t),radius:n*(1+Math.sin(e*.005+i)*.07),label:r}))}function ri(e){return Array.from({length:h.AXES},(t,n)=>{let r=-(n/h.AXES*J+e*.002),i=.32*Math.sin(n*2.4);return[Math.cos(r)*Math.cos(i),Math.sin(r)*Math.cos(i),Math.sin(i)]})}var ii=[-1,0,2,1],ai=(e,t,n,r)=>{let i=ii[e]*J/4+t;return[Math.sin(i)*n,Math.cos(i)*r]},F=[{title:`VECTORIZATION`,tilt:.06,wordSize:.98,place:(e,t,{halfWidth:n,halfHeight:r})=>{let i=(e+.5)/h.WORDS*2-1;return n>=r?[i*n*.96,0,0]:[0,(-i*.85-.05)*r,0]}},{title:`EMBEDDING SPACE`,tilt:.42,wordSize:.84,place:(e,t,{halfWidth:n,halfHeight:r})=>{let[i,a]=ai(e,t*.16,n*.58,r*.46);return[i,a-r*.06,Math.sin(t*.5+e*1.7)*60]}},{title:`SEMANTIC CLUSTERING`,tilt:.3,wordSize:.62,place:(e,t,n)=>{let[r,i]=P(N(e),n),a=t*.24+e%2*Math.PI+.6;return[r-Math.cos(a)*108,i+Math.sin(a)*90,110+Math.sin(a)*30]}},{title:`VECTOR TRANSFORMATION`,tilt:.36,wordSize:.8,place:(e,t,{halfWidth:n,halfHeight:r})=>{let i=.5+Math.sin(t*.5+e)*.1,[a,o]=ai(e,t*.32,n*i*1.1,r*i*.86);return[a,o-r*.09,Math.sin(t*.7+e*1.7)*90]}}],{DIMENSIONS:I}=h,L=40,oi=5,R=e=>Array.from({length:I},(t,n)=>e(n)),z=e=>Math.hypot(...e),si=class{text;index;brightness;values;centre;size;radius;right=[1,0,0];up=[0,1,0];tips;embedding;goal;rotation=0;matrix=R(()=>Math.random()*.5+.5);pulses=R(()=>Math.random()*J);constructor(e,t,n){this.text=e,this.index=t,this.brightness=N(t)===0?.55:1,this.values=this.embedding=this.goal=ci(e),this.centre=n.centre,this.size=n.size,this.radius=z(this.values)*L,this.tips=this.placeTips()}reembed(){this.goal=ci(this.text)}advance({clock:e,frames:t,step:n,target:r,transformed:a}){let o=c(n,.5);this.centre=i(this.centre,r.centre,o);let s=Math.sin(e*.01+this.radius/L)*.04;this.size+=(r.size*(1+s)-this.size)*o,this.rotation+=.008*t,this.embedding=this.embedding.map((e,t)=>e+(this.goal[t]-e)*o),this.radius=z(this.embedding)*L,this.values=this.embedding.map((t,n)=>t*(1+(this.matrix[n]*(1+.5*Math.sin(e*.02+this.index+n))-1)*a)+Math.sin(e*.003+n)*.02),this.pulses.forEach((e,n)=>{this.pulses[n]=(e+.04*t)%J}),this.lean(e),this.tips=this.placeTips()}resultant(){let e=this.values.reduce(([e,t],n,r)=>[e+Math.cos(this.angle(r))*n,t+Math.sin(this.angle(r))*n],[0,0]),t=Math.min(Math.hypot(...e)/I*oi,.7)*this.radius;return n(this.offset(Math.atan2(e[1],e[0]),t,0),this.size)}point(e,t,r){return $(this.centre,n(this.offset(e,t,r),this.size))}placeTips(){return this.values.map((e,t)=>{let n=Math.abs(e)*70+15+Math.sin(this.pulses[t])*5;return this.point(this.angle(t),n,22+e*9)})}offset(e,t,r){return $($(n(this.right,Math.cos(e)*t),n(this.up,Math.sin(e)*t)),n(s(this.right,this.up),r))}angle(e){return-(e/I*J+this.rotation)}lean(e){let t=Math.sin(e*.009+this.index*1.9)*.2,n=Math.sin(e*.007+this.index*2.7)*.24,r=o([Math.sin(n),Math.sin(t),1]);this.right=o(s([0,1,0],r)),this.up=s(r,this.right)}};function ci(e){return R(t=>Math.sin(e.charCodeAt(0)+t)*.8+Math.cos(e.length+t*.7)*.6+(Math.random()-.5)*.4)}var li=`PSYCHO KILLER CHICKEN DINNER`,ui=30,di=2,ea=6,ta=.09,na=.22,ra=1e3,ia=Array.from({length:h.WORDS},(e,t)=>t).flatMap(e=>Array.from({length:h.WORDS-e-1},(t,n)=>[e,e+n+1])),aa=class{stage;words;echoes;bursts=Array.from({length:h.BURSTS},()=>({at:[0,0],age:ra,seed:0}));seconds=0;weights=F.map((e,t)=>+(t===0));phaseAge=0;echoAge=0;clusters;links;current=0;constructor(e){this.stage=e,this.words=li.split(` `).map((e,t)=>new si(e,t,this.target(t))),this.echoes=this.words.map(e=>Array.from({length:h.ECHOES},()=>oa(e))),this.clusters=ni(this.clock,e),this.links=this.joinWords()}get phase(){return F[this.current]}get clock(){return this.seconds*ui*di}get tilt(){return F.reduce((e,{tilt:t},n)=>e+t*this.weights[n],0)}burst(e,t){this.bursts=[{at:[e,t],age:0,seed:Math.random()*100},...this.bursts.slice(0,-1)]}advance(e,t){this.stage=t,this.seconds+=e,this.phaseAge+=e,this.phaseAge>=ea&&this.nextPhase();let n=c(e,.4);this.weights=this.weights.map((e,t)=>e+(+(t===this.current)-e)*n),this.bursts=this.bursts.map(t=>({...t,age:Math.min(t.age+e,ra)}));let{clock:r,weights:i}=this;this.words.forEach((t,n)=>t.advance({clock:r,step:e,frames:e*ui,target:this.target(n),transformed:i[3]})),this.clusters=ni(r,t),this.links=this.joinWords(),this.leaveEchoes(e)}nextPhase(){this.phaseAge=0,this.current=(this.current+1)%F.length,this.current===0&&this.words.forEach(e=>e.reembed())}target(e){let{place:t,wordSize:n}=this.phase;return{centre:t(e,this.phaseAge-ea/2,this.stage),size:n}}joinWords(){let[e,t,i]=this.weights,a=ia.map(([i,a])=>{let[s,c]=[this.words[i],this.words[a]],l=function(e,t){return e.values.reduce((e,n,r)=>e+n*t.values[r],0)/(z(e.values)*z(t.values))}(s,c),u=a===i+1?e*(.35+.65*Math.abs(l)):0,d=t*function(e,t,n){let r=Math.min(Math.max((n-e)/.19999999999999996,0),1);return r*r*(3-2*r)}(.30000000000000004,.5,Math.abs(l))*Math.abs(l),f=o(r(c.centre,s.centre));return{from:$(s.centre,n(f,B(s))),to:r(c.centre,n(f,B(c))),strength:u+d,similarity:l}}),s=this.words.map((e,t)=>{let{centre:a}=this.clusters[N(t)],s=o(r(e.centre,a));return{from:$(a,n(s,16)),to:r(e.centre,n(s,B(e))),strength:i*.55,similarity:1}});return[...a,...s]}leaveEchoes(e){this.echoAge+=e/ta,this.echoAge<1||(this.echoAge%=1,this.words.forEach((e,t)=>{this.echoes[t].unshift(oa(e)),this.echoes[t].pop()}))}},B=e=>e.radius*e.size*1.12,oa=e=>({centre:e.centre,radius:e.radius*e.size}),V=({from:e,to:t})=>Math.hypot(...r(t,e))*na;function sa(e,t){let[a,s]=o(r(e.to,e.from)),c=Math.abs(a)>.3?[-s*Math.sign(a),Math.abs(a),0]:[Math.abs(s),-a*Math.sign(s),0];return $($(i(e.from,e.to,.5),[0,0,V(e)]),n(c,t))}var H=.7,ca=.3,U=4;function la(e,{phase:t,phaseAge:r},{eye:i,forward:a,up:o},s){let c=$(i,n(a,l*H));e.write({text:function(e,t){let n=t*28;return[...e].map((e,r)=>r<n||e===` `?e:r>n+9?` `:A[1+(Math.floor(t*24)*7+r*13)%36]).join(``)}(`◊ ${t.title} ◊`,r),at:$(c,n(o,s.halfHeight*.845*H)),size:36*H,light:1,heat:.25,relief:8})}var ua=e=>`${e<0?`-`:`+`}${Math.abs(e).toFixed(2)}`;function da(e,{links:t,weights:n}){for(let r of t.slice(0,-h.WORDS)){if(r.strength<.05)continue;let t=n[0]+n[1]*.8;e.write({text:r.similarity.toFixed(2),at:sa(r,34),size:17,light:t,heat:.4*t})}}function eo(e,{clock:t,weights:r}){ri(t).forEach((t,i)=>{let a=n(t,226*r[1]);e.write({text:`D${i+1}`,at:a,size:17,light:r[1],heat:.2*r[1]})})}var W=class{layout;vertices=[];indices=[];stride;constructor(e){this.layout=e,this.stride=e.reduce((e,t)=>e+t,0)}grid(e,t,n){let r=this.vertices.length/this.stride;for(let r=0;r<=e;r++)for(let i=0;i<=t;i++)this.vertices.push(...n(r/e,i/t));for(let n=0;n<e;n++)for(let e=0;e<t;e++){let i=r+n*(t+1)+e,a=i+t+1;this.indices.push(i,i+1,a,i+1,a+1,a)}}build(){return{vertices:new Float32Array(this.vertices),indices:new Uint16Array(this.indices),layout:this.layout}}};function G(e,t){let n=new W([4,2]);return t.slice(1).forEach((r,i)=>{let a=t[i],[o,s]=[r[0]-a[0],r[1]-a[1]],c=Math.hypot(o,s);n.grid(1,e,(e,t)=>[a[0]+o*e,a[1]+s*e,s/c,-o/c,t,a[2]??0])}),n.build()}function to(e,t,n){let r=new W([3]);for(let i=0;i<n;i++)r.grid(e,t,(e,t)=>[e,t*J,i]);return r.build()}function K(e,t){let n=new W([3]);return n.grid(e,t,(e,t)=>{let n=Math.sin(e*Math.PI);return[n*Math.cos(t*J),n*Math.sin(t*J),Math.cos(e*Math.PI)]}),n.build()}var no=[[-8,-7],[8,-7],[8,1],[6,4],[2.6,4],[1.8,1.5,1],[-1.8,1.5],[-2.6,4],[-5,4],[-8,0],[-8,-7]],ro=[[21,-9],[21,1],[18,4],[14,4],[14,1.5,1],[11.5,1.5],[11.5,7],[9,10],[6,10],[6,8,1],[0,8]],io=[[1,0],[1,.2],[2,.2],[2,.24],[1,.24],[1,.84],[2.4,.84],[2.4,.88],[1.4,.9],[1.4,1]],ao=[[.25,-1.7],[.4,-1.65],[.4,-1.4],[.55,-1.35],[.55,-1.15],[.7,-1.05],[.78,-.72],[.68,-.68]],oo=[[3.2,0],[3.2,6],[1.7,9],[1.7,78],[2.8,79],[2.8,82,1],[6,82],[6,83.5,1],[0,100]],so=5,co=.72,lo=.9,{WORDS:q,DIMENSIONS:e,CLUSTERS:uo,LINKS:es,ECHOES:Y,BURSTS:X,SPARKS:ts,AXES:ns,STUDS:rs,SATELLITES:is,NEEDLES:as,MOTES:os,ECHO_SEGMENTS:ss,GLYPH_SLICES:cs}=h,Z=q*e,ls=16+4*(4+4*q+Z+uo+2*es+ns+q*Y+X),us=class{gl;format;letters=new ti(1200);letterTexture;glyphs;solids;lights;passes;fullscreenVao;frameBlock=new Float32Array(ls);targets=null;constructor(e){var t;this.gl=e,this.format=e.getExtension(`EXT_color_buffer_float`)?{internal:e.RG16F,type:e.HALF_FLOAT}:{internal:e.RG8,type:e.UNSIGNED_BYTE},this.letterTexture=function(e,t){let n=b(e,e.LINEAR_MIPMAP_LINEAR);return e.texImage2D(e.TEXTURE_2D,0,e.R8,e.RED,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),{tex:n}}(e,function(){let e=document.createElement(`canvas`);e.width=512,e.height=576;let t=e.getContext(`2d`);if(!t)throw Error(`Could not draw the letters`);return t.font=`bold ${lr}px ${or}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#fff`,[...A].forEach((e,n)=>{let r=n%j,i=Math.floor(n/j);t.fillText(e,(r+.5)*sr,(i+.5)*cr)}),e}()),this.glyphs=v(e,tn,en),this.solids=function(e){let t=t=>v(e,tr+t,er);return[S(e,t(k+et),G(192,no),q*2),S(e,t(k+nn),G(48,ro),q),S(e,t(k+O+cn),G(10,io),Z),S(e,t(k+O+ct),G(20,ao),Z),S(e,t(k+ue),G(16,oo),q+ns),S(e,t(O+st),to(150,5,1),Z),S(e,t(it),to(160,6,5),es),S(e,t(w+rr),K(6,10),q*rs),S(e,t(w+O+ln),K(5,8),Z*is),S(e,t(w+de),K(8,12),q*Y),S(e,v(e,O+rt,D+nt),K(20,28),Z),C(e,v(e,ot,D+at),e.TRIANGLE_STRIP,4,q)]}(e),this.lights=[...(t=e.TRIANGLE_STRIP,[S(e,v(e,ar+dn,D+ar+un),function(e,t){let n=new W([2]);return n.grid(e,t,(e,t)=>[t*2-1,e*2-1]),n.build()}(120,180),1),C(e,v(e,on,E),t,4,as),C(e,v(e,dt,E),t,(ss+1)*2,q*Y),C(e,v(e,an,rn),e.POINTS,os),S(e,v(e,ut,D+lt),K(40,64),uo),C(e,v(e,nr,E),t,4,X*ts)]),function(e,t,n,r,i){let a=e.createVertexArray(),o=e.createBuffer();e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,r.data.byteLength,e.DYNAMIC_DRAW);let s=ne(e,i,1);return{program:t,draw:()=>{e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferSubData(e.ARRAY_BUFFER,0,r.data,0,r.count*s),e.bindVertexArray(a),e.drawArraysInstanced(e.TRIANGLES,0,n,r.count)}}}(e,this.glyphs,cs*6,this.letters,dr)],this.passes={trail:v(e,T,ir),bloom:v(e,T,tt),present:v(e,T,sn)},this.fullscreenVao=e.createVertexArray(),e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,this.frameBlock.byteLength,e.DYNAMIC_DRAW)}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let{gl:a,format:o}=this,s=e=>x(a,o,Math.max(1,r>>e),Math.max(1,i>>e));this.targets={multisampled:function(e,t,n,r){let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i);let a=(t,i)=>{let a=e.getInternalformatParameter(e.RENDERBUFFER,t,e.SAMPLES),o=Math.min(te,a?.[0]??0),s=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,s),e.renderbufferStorageMultisample(e.RENDERBUFFER,o,t,n,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,s),s},o=[a(t.internal,e.COLOR_ATTACHMENT0),a(e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT)];return y(e),{fb:i,renderbuffers:o}}(a,o,r,i),scene:x(a,o,r,i),trail:s(1),previousTrail:s(1),bloom:Array.from({length:so},(e,t)=>s(t+1))}}render(e,t,i){if(!this.targets)return;let a=f(e.seconds,e.tilt,t);this.writeFrameBlock(e,a,t,this.targets.scene),function(e,t,i,a){e.clear(),la(e,t,i,a);let s=a.halfWidth>a.halfHeight?t.weights[0]*.75:0;t.words.forEach(t=>function(e,t,i){let{text:a,centre:s,size:c,radius:l,brightness:u,values:d}=t,f=l*c;e.write({text:a,at:s,size:20+12*c,light:.5+u*.5,heat:u*.4,drop:-f-34*c,relief:7}),t.tips.forEach((t,i)=>{if(Math.abs(d[i])<ca)return;let a=$($(t,n(o(r(t,s)),(18+Math.abs(d[i])*8)*c)),[0,0,26*c]);e.write({text:d[i].toFixed(1),at:a,size:14*c,light:.9,heat:.5})});for(let t=0;t<d.length/U;t++){let n=d.slice(t*U,(t+1)*U);e.write({text:`[${n.map(ua).join(` `)}]`,at:s,size:13,light:i,heat:0,drop:f+44+t*17})}}(e,t,s)),da(e,t),eo(e,t);for(let{centre:n,radius:r,label:i}of t.clusters){let a=t.weights[2];e.write({text:i,at:n,size:19,light:a,heat:a*.3,drop:-r-24,relief:4})}}(this.letters,e,a,t),this.drawScene(this.targets),this.drawTrail(this.targets,i),this.drawBloom(this.targets),this.present(this.targets)}writeFrameBlock(e,t,r,{h:i}){let{words:a,links:o}=e,s=l/r.halfHeight*(i/2);this.frameBlock.set([...t.viewProjection,...t.eye,e.seconds,r.halfWidth,r.halfHeight,s,e.clock,...e.weights,e.echoAge,0,0,0,...a.flatMap(e=>[...e.centre,e.size]),...a.flatMap(e=>[...e.right,e.radius]),...a.flatMap(e=>[...e.up,e.brightness]),...a.flatMap(e=>[...e.resultant(),0]),...a.flatMap(e=>e.tips.flatMap((t,n)=>[...t,e.values[n]])),...e.clusters.flatMap(({centre:e,radius:t})=>[...e,t]),...o.flatMap(({from:e,strength:t})=>[...e,t]),...o.flatMap(e=>[...e.to,V(e)]),...ri(e.clock).flatMap(t=>[...n(t,200*e.weights[1]),0]),...e.echoes.flat().flatMap(({centre:e,radius:t})=>[...e,t]),...e.bursts.flatMap(({at:e,age:t,seed:n})=>[...e,t,n])]),this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,this.frameBlock)}drawScene({multisampled:e,scene:t}){let{gl:n}=this;n.bindFramebuffer(n.FRAMEBUFFER,e.fb),n.viewport(0,0,t.w,t.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.enable(n.DEPTH_TEST),this.drawParts(this.solids),this.bindPictures(this.glyphs,{uLetters:this.letterTexture}),n.uniform2f(this.glyphs.uniforms.uAtlas,8,6),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),this.drawParts(this.lights),n.disable(n.BLEND),n.depthMask(!0),n.disable(n.DEPTH_TEST),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t.fb),n.blitFramebuffer(0,0,t.w,t.h,0,0,t.w,t.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[n.COLOR_ATTACHMENT0,n.DEPTH_ATTACHMENT])}drawTrail(e,t){let{trail:n}=this.passes;[e.trail,e.previousTrail]=[e.previousTrail,e.trail],this.gl.useProgram(n.handle),this.gl.uniform1f(n.uniforms.uDecay,lo**(t*60)),this.fullscreen(n,e.trail,{uScene:e.scene,uPrevious:e.previousTrail})}drawBloom({scene:e,bloom:t}){let{gl:n,passes:{bloom:r}}=this,i=(e,t,i,a)=>{n.useProgram(r.handle),n.uniform1f(r.uniforms.uExtract,i),n.uniform1f(r.uniforms.uGain,a),this.fullscreen(r,t,{uSource:e})};t.forEach((n,r)=>i(r===0?e:t[r-1],n,+(r===0),1)),n.enable(n.BLEND);for(let e=t.length-1;e>0;e--)i(t[e],t[e-1],0,co);n.disable(n.BLEND)}present({scene:e,trail:t,bloom:n}){let{present:r}=this.passes;this.gl.useProgram(r.handle),this.gl.uniform2f(r.uniforms.uPageSize,window.innerWidth,window.innerHeight),this.fullscreen(r,null,{uScene:e,uTrail:t,uBloom:n[0]})}drawParts(e){for(let{program:t,draw:n}of e)this.gl.useProgram(t.handle),n()}bindPictures(e,t){let{gl:n}=this;n.useProgram(e.handle),Object.entries(t).forEach(([t,{tex:r}],i)=>{n.activeTexture(n.TEXTURE0+i),n.bindTexture(n.TEXTURE_2D,r),n.uniform1i(e.uniforms[t],i)})}fullscreen(e,t,n){let{gl:r}=this;this.bindPictures(e,n),r.bindFramebuffer(r.FRAMEBUFFER,t?.fb??null),r.viewport(0,0,t?.w??r.canvas.width,t?.h??r.canvas.height),r.bindVertexArray(this.fullscreenVao),r.drawArrays(r.TRIANGLES,0,3)}freeTargets(){if(!this.targets)return;let{multisampled:e,scene:t,trail:n,previousTrail:r,bloom:i}=this.targets;{let t=this.gl,n=e;t.deleteFramebuffer(n.fb);for(let e of n.renderbuffers)t.deleteRenderbuffer(e)}for(let e of[t,n,r,...i])ee(this.gl,e);this.targets=null}},ds=1440,ec=900,Q=()=>function(e,t){let[n,r]=e>=t?[ds,ec]:[ec,ds],i=Math.max(n/e,r/t);return{halfWidth:e*i/2,halfHeight:t*i/2}}(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight)),t=document.getElementById(`canvas`);if(!(t instanceof HTMLCanvasElement))throw Error(`Canvas #canvas is missing`);(function(e){let t=e.getContext(`webgl2`,{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:`high-performance`});if(!t){document.body.innerHTML=`<p class="notice">WebGL2 is required for this piece.</p>`;return}let n=new us(t),r=new le,i=new aa(Q()),a=performance.now(),o=()=>{if(t.isContextLost())return;let s=performance.now(),c=s-a,l=Math.min(c,50)/1e3;a=s,r.record(c),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e);let u=Q();i.advance(l,u),n.resize(e.width,e.height,r.sceneScale(e.width,e.height)),n.render(i,u,l),requestAnimationFrame(o)};e.addEventListener(`pointerdown`,({clientX:e,clientY:t})=>{let n=Q(),[r,a]=p(f(i.seconds,i.tilt,n),n,e/window.innerWidth*2-1,1-t/window.innerHeight*2);i.burst(r,a)}),e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload()),requestAnimationFrame(o)})(t);