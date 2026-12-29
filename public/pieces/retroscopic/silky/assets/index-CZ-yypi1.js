(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var o=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],w=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],$=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r=e=>w(e,1/(Math.hypot(...e)||1)),i=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],a={NODES:65,PEARLS:13,PULSES:4,STRANDS:288,STRAND_JOINTS:14,LOOM_THREADS:340,LOOM_JOINTS:120,FIBRES:170,FIBRE_JOINTS:16,MOTES:6e3},e={HALF_SPREAD:268,REST:653.92/(a.NODES-1),PULSE_SECONDS_TO_CORNER:.4},s=r([-.5,.62,.6]),c=1500,l=400,u=5e3;function d(e,{halfWidth:t,halfHeight:n}){let a=.13+Math.sin(e*.23)*.04,o=Math.sin(e*.17)*.16,s=w([Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)],c),d=r(w(s,-1)),f=r(i(d,[0,1,0])),p=i(f,d),m=c/t,h=c/n,g=5400/4600,_=-$(d,s),v=e=>[f[e]*m,p[e]*h,d[e]*g,d[e]];return{eye:s,forward:d,right:f,up:p,viewProjection:[...v(0),...v(1),...v(2),-$(f,s)*m,-$(p,s)*h,_*g-2*u*l/4600,_]}}function f({eye:e,forward:t,right:n,up:r},i,a,s){let l=o(w(t,c),o(w(n,a*i.halfWidth),w(r,s*i.halfHeight))),u=o(e,w(l,-e[2]/l[2]));return{x:u[0],y:u[1]}}var p=({halfHeight:e},t)=>c/e*(t/2),m=620,h=900,g=a.NODES,_=g*g,{HALF_SPREAD:v,REST:ee,PULSE_SECONDS_TO_CORNER:y}=e,b=1/120,te=6,ne=4,re=.04,ie=5,ae=95,oe=70,se=210,x=5200,S=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},C=Array.from({length:_},(e,t)=>{let n=t%g/(g-1)*2-1,r=Math.floor(t/g)/(g-1)*2-1,i=Math.hypot(n,r)/Math.SQRT2;return{x:n*v,y:r*v,d:i,follow:1-(1-(re+-.028*i))**(60*b),hold:ie+90*Math.exp(-((i/.24)**2)),lift:ae*Math.exp(-((i/.34)**2))}});function t(e,t,n){let r=[],i=[];for(let n=0;n+t<g;n++)for(let a=Math.max(0,-e);a+Math.max(0,e)<g;a++)r.push((n*g+a)*3),i.push(((n+t)*g+a+e)*3);return{a:Uint16Array.from(r),b:Uint16Array.from(i),rest:ee*Math.hypot(e,t),stiffness:n}}var ce=[t(4,0,.05),t(0,4,.05),t(2,0,.12),t(0,2,.12),t(1,1,.25),t(-1,1,.25),t(1,0,.9),t(0,1,.9)],le=class{picture=new Float32Array(_*2*4);now=new Float64Array(_*3);before=new Float64Array(_*3);lead=new Float64Array(_*2);seconds=0;owed=0;constructor(){C.forEach(({x:e,y:t,lift:n},r)=>{let i=14*Math.sin(e*.021+t*.013)+10*Math.sin(t*.027-e*.008);this.now.set([e,t,n+i],r*3)}),this.before.set(this.now),this.writePicture()}get middle(){let e=(_-1)/2*3;return[this.now[e],this.now[e+1],this.now[e+2]]}advance(e,t,n){for(this.owed=Math.min(this.owed+e,te*b);this.owed>=b;this.owed-=b){this.seconds+=b,this.move(t,n);for(let e=0;e<ne;e++)ce.forEach(e=>this.tighten(e))}this.writePicture()}move(e,t){let{now:n,before:r,lead:i,seconds:a}=this,o=Math.exp(-2.1*b),s=b*b;for(let c=0;c<_;c++){let l=C[c],u=c*2;i[u]+=(e.x-i[u])*l.follow,i[u+1]+=(e.y-i[u+1])*l.follow;let d=c*3,f=n[d],p=n[d+1],m=n[d+2],h=(l.x+i[u]-f)*l.hold,g=(l.y+i[u+1]-p)*l.hold-oe*l.d,_=(l.lift-m)*l.hold*.6+ue(f,p,a)+de(l.d,t);n[d]=f+(f-r[d])*o+h*s,n[d+1]=p+(p-r[d+1])*o+g*s,n[d+2]=m+(m-r[d+2])*o+_*s,r[d]=f,r[d+1]=p,r[d+2]=m}}tighten({a:e,b:t,rest:n,stiffness:r}){let{now:i}=this;for(let a=0;a<e.length;a++){let o=e[a],s=t[a],c=i[s]-i[o],l=i[s+1]-i[o+1],u=i[s+2]-i[o+2],d=Math.sqrt(c*c+l*l+u*u)||1,f=(d-n)/d*.5*r;i[o]+=c*f,i[o+1]+=l*f,i[o+2]+=u*f,i[s]-=c*f,i[s+1]-=l*f,i[s+2]-=u*f}}writePicture(){let{now:e,before:t,picture:n}=this;for(let r=0;r<_;r++)for(let i=0;i<3;i++){let a=e[r*3+i];n[r*4+i]=a,n[(_+r)*4+i]=(a-t[r*3+i])/b}}};function ue(e,t,n){return se*(Math.sin(e*.011+n*1.1)*Math.cos(t*.009-n*.7)+.6*Math.sin(e*.019-t*.023+n*1.9))}function de(e,t){let n=0;for(let r of t){let t=(r-e*y)/.07;t>-3&&t<3&&(n+=Math.exp(-t*t)*S(.02,.3,e))}return n*x}var et=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
${[...Object.entries(a).map(([e,t])=>`const int ${e} = ${t};`),...Object.entries(e).map(([e,t])=>`const float ${e} = ${t.toFixed(6)};`),`const vec3 LAMP = vec3(${s.map(e=>e.toFixed(6)).join(`, `)});`].join(`
`)}
// Shared by every shader, after the numbers from shared.ts.
// The block's layout must match writeFrameBlock() in renderer.ts.
layout(std140) uniform Frame {
  mat4 uViewProj;
  mat4 uLampView;       // to the lamp's picture of depths, 0 to 1 on every axis
  vec4 uEye;            // xyz, w = seconds
  vec4 uMiddle;         // xyz of the middle of the silk
  vec4 uStage;          // half width, half height, scene pixels per unit at a distance of one
  vec4 uPulse;          // age of each pulse, in seconds
};
#define uTime uEye.w

const float TAU = 6.28318531;
const vec3 RIM = normalize(vec3(0.85, 0.30, -0.25));    // the way to a second light, behind the silk

float sq(float x){ return x*x; }

float hash11(float n){
  n = fract(n * 0.1031);
  n *= n + 33.33;
  return fract(2.0 * n * n);
}
vec3 hash31(float n){ return vec3(hash11(n), hash11(n + 517.3), hash11(n + 1291.7)); }

float hash21(vec2 p){
  vec3 q = fract(vec3(p.xyx)*0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y)*q.z);
}

float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0 - 2.0*f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
}

// How strongly any pulse is felt at \`d\`, where 0 is the middle of the silk and 1 its corners.
// It swells in 0.15 seconds and settles in 0.6, as the original did.
float pulseAt(float d){
  float sum = 0.0;
  for (int i = 0; i < PULSES; i++){
    float late = uPulse[i] - d*PULSE_SECONDS_TO_CORNER;
    sum += smoothstep(0.0, 0.15, late)*(1.0 - smoothstep(0.16, 0.76, late));
  }
  return min(sum, 1.5);
}

float fromMiddle(vec2 uv){ return length(uv - 0.5)*1.41421356; }

// Where pearl number \`cell\` is sewn. The margin leaves room for the hem.
const float MARGIN = 0.065;
vec2 pearlUv(vec2 cell){ return MARGIN + (1.0 - 2.0*MARGIN)*cell/float(PEARLS - 1); }
vec2 pearlCell(vec2 uv){ return (uv - MARGIN)/(1.0 - 2.0*MARGIN)*float(PEARLS - 1); }

#line 1
`;function T(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,et+n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`Shader compile failed: ${e.getShaderInfoLog(r)}`);return r}function E(e,t,n){let r=e.createProgram(),i=[T(e,e.VERTEX_SHADER,t),T(e,e.FRAGMENT_SHADER,n)];for(let t of i)e.attachShader(r,t);if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(r)}`);for(let t of i)e.deleteShader(t);let a=e.getUniformBlockIndex(r,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(r,a,0);let o={},s=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(r,t)?.name,i=n&&e.getUniformLocation(r,n);n&&i&&(o[n]=i)}return{handle:r,uniforms:o}}function D(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}function O(e,{internal:t,layout:n,type:r},i,a,o){let s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,i,a,0,n,r,null),s}function k(e,t,n){let r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,t,e.TEXTURE_2D,n,0),D(e),r}function A(e,t,n,r){let i=O(e,t,n,r,e.LINEAR),a=k(e,e.COLOR_ATTACHMENT0,i);return e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),{fb:a,tex:i,w:n,h:r}}function tt(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}var nt=4;function j(e,t,{vertices:n,indices:r},i=1){let a=e.createVertexArray();return e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,r,e.STATIC_DRAW),{program:t,draw:()=>{e.bindVertexArray(a),e.drawElementsInstanced(e.TRIANGLES,r.length,e.UNSIGNED_SHORT,0,i)}}}function M(e,t,n,r,i=1){let a=e.createVertexArray();return{program:t,draw:()=>{e.bindVertexArray(a),e.drawArraysInstanced(n,0,r,i)}}}var N=6,P=2,F=1.5,I=class{wandering=0;idle=0;pointer=null;advance(e){if(this.pointer){if(this.idle+=e,this.idle<F)return!1;this.pointer=null,this.wandering=0}let t=this.wandering;return this.wandering+=e,Math.ceil(t/N)<Math.ceil(this.wandering/N)}follow(e){this.pointer=e,this.idle=0}at({halfWidth:e,halfHeight:t}){let n=this.wandering;return this.pointer??{x:e*(.38*L(n/N,R)+.2*Math.sin(n*.7)),y:-t*(.26*L(n/P,z)+.13*Math.cos(n*.12))}}};function L(e,t){let n=Math.floor(e),r=t(e-n)*2-1;return n%2==0?r:-r}function R(e){return e===0||e===1?e:e<.5?.5*2**(20*e-10):1-.5*2**(10-20*e)}var z=e=>e<.5?2*e*e:1-2*(1-e)**2,B=1e3,rt=class{ages=Array(a.PULSES).fill(B);next=0;get all(){return this.ages}start(){this.ages[this.next]=0,this.next=(this.next+1)%this.ages.length}advance(e){this.ages.forEach((t,n)=>{this.ages[n]=Math.min(t+e,B)})}},it=2e6,V=[1,.85,.7,.55,.42],at=21,ot=60,st=8,ct=.92,lt=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(it/(e*t)))*V[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<ot))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=at?this.recover():(this.smoothWindows=0,this.step<V.length-1?this.step++:(t>this.fullDetailMs*ct&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<st||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},ut=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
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
`,dt=`// Loose curls of silk, floating.
vec3 curl(vec3 seed, float s){
  float a = s*(2.0 + 4.0*seed.x) + seed.y*TAU + uTime*0.15;
  return vec3(cos(a)*(8.0 + 14.0*seed.z), sin(a*0.7 + seed.x*TAU)*16.0, sin(a)*10.0)
    + (hash31(seed.x*911.0) - 0.5)*70.0*s;
}
void main(){
  vec3 seed = hash31(float(gl_InstanceID) + 40.0);
  vec3 more = hash31(float(gl_InstanceID) + 4000.0);
  float s = float(gl_VertexID/2)/float(FIBRE_JOINTS - 1);
  vec3 room = vec3(uStage.x*2.4, uStage.y*2.4, 900.0);
  vec3 drift = vec3(5.0*sin(uTime*0.1 + seed.x*TAU), 5.0 + 6.0*seed.y, 0.0)*uTime;
  vec3 home = (fract(seed + drift/room) - 0.5)*room - vec3(0, 0, 60.0);
  vec3 place = home + curl(more, s);
  vec3 way = normalize(curl(more, s + 0.02) - curl(more, s) + 1e-4);

  float side = float(gl_VertexID & 1)*2.0 - 1.0;
  float share = ribbon(place, way, 0.8, side);
  vec3 view = normalize(uEye.xyz - place);
  float away = distance(place, uMiddle.xyz);
  float shine = hairLight(way, view, LAMP) + hairLight(way, view, normalize(uMiddle.xyz - place))*exp(-away/330.0)*2.0;
  float light = (0.05 + 0.5*shine + 0.6*pulseAt(away/420.0)*exp(-away/500.0))*sin(s*TAU*0.5);
  vLight = vec2(light, 0.1*light)*share;
}
`,en=`// Threads hanging from all four edges, gathered into knotted tassels.
const float BUNDLE = 9.0;

void main(){
  int edge = gl_InstanceID/STRANDS;
  float number = float(gl_InstanceID % STRANDS);
  float along = (number + 0.5)/float(STRANDS);
  float knot = (floor(number/BUNDLE) + 0.5)*BUNDLE/float(STRANDS);
  float s = float(gl_VertexID/2)/float(STRAND_JOINTS - 1);
  vec3 seed = hash31(float(gl_InstanceID));

  bool sideEdge = edge < 2;
  float end = float(edge & 1);
  vec2 uv = sideEdge ? vec2(end, along) : vec2(along, end);
  Silk silk = silkAt(uv);
  vec3 outward = normalize(sideEdge ? silk.across : silk.up)*(end*2.0 - 1.0);
  vec3 beside = sideEdge ? silk.up : silk.across;             // one step between cloth points
  vec3 front = normalize(cross(silk.across, silk.up));
  vec3 drift = clothVelocity(uv);

  // Sideways: straight to the knot, then loose. In units of cloth points.
  float gather = smoothstep(0.0, 0.22, s);
  float loose = max(s - 0.22, 0.0);
  float spread = gather*(knot - along)*float(NODES - 1) + (seed.x - 0.5)*1.5*loose;
  float reach = 74.0*(0.8 + 0.35*seed.y);
  float sway = sin(uTime*(1.3 + seed.x) + seed.z*TAU + s*3.0)*4.0*loose;

  #define STRAND(S) (outward*reach*(S) + (vec3(0, -30.0, 0) - drift*0.20)*(S)*(S))
  vec3 place = silk.place + STRAND(s) + beside*spread + front*((seed.z - 0.5)*16.0*loose + sway);
  vec3 way = normalize(STRAND(s + 0.05) - STRAND(s) + beside*(s < 0.22 ? (knot - along)*12.0 : 0.0));

  float side = float(gl_VertexID & 1)*2.0 - 1.0;
  float wrapped = smoothstep(0.045, 0.02, abs(s - 0.24));     // the knot itself
  float share = ribbon(place, way, mix(1.5, 0.7, s) + 2.6*wrapped, side);
  vec3 view = normalize(uEye.xyz - place);
  float d = fromMiddle(uv);
  float shine = hairLight(way, view, LAMP) + 0.6*hairLight(way, view, RIM);
  float light = (0.16 + 0.55*shine*(0.6 + 0.8*seed.y) + 0.35*wrapped)*(1.0 - 0.5*s);
  float pulse = pulseAt(d + 0.35*s);
  vLight = vec2(light + pulse*0.5, pulse*0.25)*mix(0.35, 1.0, share);
}
`,H=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,U=`uniform sampler2DShadow uShadow;

// 1 in full light, 0 in shadow.
float lampLight(vec3 place, vec3 normal){
  vec3 at = (uLampView*vec4(place + normal*5.0, 1.0)).xyz;
  float px = 1.4/float(textureSize(uShadow, 0).x);
  float turn = hash21(gl_FragCoord.xy)*TAU;
  vec2 a = vec2(cos(turn), sin(turn))*px;
  vec2 b = vec2(-a.y, a.x);
  at.z -= 0.003;
  return 0.25*(texture(uShadow, at + vec3(a, 0)) + texture(uShadow, at - vec3(a, 0))
    + texture(uShadow, at + vec3(b, 0)*1.8) + texture(uShadow, at - vec3(b, 0)*1.8));
}

// Soft boxes and a dark room, for polished things to reflect.
float studio(vec3 way){
  float window = smoothstep(0.30, 0.10, length(way.xy - vec2(-0.45, 0.55)))*step(0.0, way.z);
  float strip = smoothstep(0.10, 0.03, abs(way.x - 0.72))*smoothstep(0.75, 0.45, abs(way.y));
  return 0.06 + 0.22*smoothstep(-0.3, 0.9, way.y) + 1.6*window + 0.8*strip;
}
`,tn=`// Warp threads that run in under the silk, sweep up behind it, and shiver as each pulse goes by.
const float FLOOR = -470.0;
const float BACK = -780.0;
const float BEND = 520.0;          // radius of the sweep from floor to wall
const float SPACING = 17.0;

vec3 warpThread(float x, float s){
  float run = 1500.0, quarter = BEND*TAU*0.25;
  float at = s*(run + quarter + 1500.0);
  if (at < run) return vec3(x, FLOOR, BACK + BEND + run - at);
  at -= run;
  if (at < quarter){
    float turn = at/BEND;
    return vec3(x, FLOOR + BEND*(1.0 - cos(turn)), BACK + BEND*(1.0 - sin(turn)));
  }
  return vec3(x, FLOOR + BEND + at - quarter, BACK);
}

void main(){
  float s = float(gl_VertexID/2)/float(LOOM_JOINTS - 1);
  float seed = hash11(float(gl_InstanceID)*3.1);
  float x = (float(gl_InstanceID) - 0.5*float(LOOM_THREADS) + 0.8*seed)*SPACING;
  vec3 place = warpThread(x, s);
  vec3 way = normalize(warpThread(x, s + 0.004) - warpThread(x, s - 0.004));
  vec3 off = vec3(0, way.z, -way.y);                          // away from the surface the threads lie in

  float away = distance(place, uMiddle.xyz);
  float d = away/900.0;
  float pulse = pulseAt(1.0 + d);
  float swell = sin(x*0.006 + uTime*0.5)*sin(s*17.0 - uTime*0.35 + x*0.0021);
  place += off*(12.0*swell + pulse*16.0*sin(uTime*38.0 + float(gl_InstanceID)*2.4));

  float side = float(gl_VertexID & 1)*2.0 - 1.0;
  float share = ribbon(place, way, 1.8, side);
  vec3 view = normalize(uEye.xyz - place);
  vec3 toSilk = normalize(uMiddle.xyz - place);
  float glint = hairLight(way, view, toSilk);
  float bead = pow(0.5 + 0.5*sin(s*(150.0 + 60.0*seed) - uTime*(0.6 + seed) + seed*90.0), 26.0);
  float reach = exp(-sq(away/900.0));
  float light = (0.03 + reach*(0.26 + 1.3*glint + 2.4*bead))*(0.4 + 1.2*hash11(seed*777.0)) + 0.05*(0.5 + 0.5*swell)*glint + 0.55*pulse*exp(-d*0.9);
  float ends = smoothstep(0.02, 0.22, s)*smoothstep(1.0, 0.75, s);
  vLight = vec2(light, 0.25*pulse*exp(-d) + 0.2*reach*bead)*ends*share;
}
`,nn=`in vec2 vLight;
out vec4 fragColor;
void main(){
  float r = length(gl_PointCoord*2.0 - 1.0);
  fragColor = vec4(vLight*smoothstep(1.0, 0.2, r), 0.0, 1.0);
}
`,rn=`// Dust, mostly near the silk, stirred by its passing.
out vec2 vLight;
void main(){
  float id = float(gl_VertexID);
  vec3 seed = hash31(id);
  vec3 room = vec3(uStage.x*2.5, uStage.y*2.5, 1100.0);
  vec3 wander = vec3(sin(uTime*0.21 + seed.y*TAU), sin(uTime*0.17 + seed.z*TAU), cos(uTime*0.19 + seed.x*TAU));
  vec3 place = (fract(seed + vec3(0.0, uTime*(0.002 + 0.006*seed.x), 0.0)) - 0.5)*room + wander*22.0;
  vec3 from = place - uMiddle.xyz;
  float away = length(from);
  float pulse = pulseAt(away/420.0);
  place += from/max(away, 1.0)*pulse*26.0;

  gl_Position = uViewProj*vec4(place, 1.0);
  float grain = 0.9 + 2.4*pow(hash11(id + 77.0), 8.0);
  float size = grain*uStage.z/gl_Position.w;
  gl_PointSize = max(size, 1.5);
  float twinkle = 0.55 + 0.45*sin(uTime*(0.8 + 2.0*seed.z) + seed.x*90.0);
  float light = (0.10 + 1.1*exp(-away/260.0) + 0.9*pulse*exp(-away/600.0))*twinkle*min(1.0, sq(size/1.5));
  vLight = vec2(light, 0.35*light*exp(-away/300.0));
}
`,an=`// A pearl: layers of nacre over a small lamp.
in vec3 vPlace;
in vec3 vNormal;
in vec3 vSeed;
out vec4 fragColor;
void main(){
  vec3 view = normalize(uEye.xyz - vPlace);
  vec3 normal = normalize(vNormal);
  float facing = max(dot(normal, view), 0.0);
  float layers = noise(normal.xy*5.0 + vSeed.z*40.0 + 2.0*noise(normal.yz*4.0));
  float nacre = 0.5 + 0.5*sin(facing*9.0 + layers*4.0 + vSeed.z*TAU);
  float lit = lampLight(vPlace, normal);
  float skin = 0.10 + 0.30*max(dot(normal, LAMP), 0.0)*lit + 0.12*nacre*(1.0 - facing);
  float mirror = studio(reflect(-view, normal))*mix(0.25, 1.0, pow(1.0 - facing, 2.0));
  float shine = pow(max(dot(normal, normalize(LAMP + view)), 0.0), 90.0)*lit;
  float inside = pow(facing, 1.6)*(0.75 + 0.25*layers)*(sq(vSeed.x)*1.15 + 0.55*vSeed.y);
  fragColor = vec4(skin + 0.45*mirror + 1.2*shine + inside, inside*(0.25 + 1.2*sq(vSeed.x)) + 0.6*shine, 0.0, 1.0);
}
`,W=`layout(location=0) in vec2 aUv;
out vec3 vPlace;
out vec3 vNormal;
out vec3 vSeed;       // its brightness, its pulse, a random number
void main(){
  vec2 cell = vec2(gl_InstanceID % PEARLS, gl_InstanceID/PEARLS);
  vec2 uv = pearlUv(cell);
  float d = fromMiddle(uv);
  float pulse = pulseAt(d);
  float radius = mix(11.5, 5.0, d)*(1.0 + 0.55*pulse);
  Silk silk = silkAt(uv);
  vec3 front = normalize(cross(silk.across, silk.up));

  float turn = aUv.x*TAU, lift = (aUv.y - 0.5)*TAU*0.5;
  vNormal = vec3(cos(lift)*cos(turn), sin(lift), cos(lift)*sin(turn));
  vPlace = silk.place + front*radius*0.75 + vNormal*radius;
  vSeed = vec3(0.12 + 0.88*(1.0 - d), pulse, hash21(cell));
  gl_Position = project(vPlace);
}
`,on=`// The green tube, at full display resolution. Replaces a page filter and four animated page layers.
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
`,sn=`void main(){}
`,cn=`// Damask silk: one weave whose figure shows only because its threads lie the other way, with raised
// embroidery and a pearl at each point of the original grid.
in vec3 vPlace;
in vec3 vAcross;
in vec3 vUp;
in vec2 vUv;
in float vHollow;
out vec4 fragColor;

const float THREADS = 420.0;       // across the whole cloth

float band(float distance_, float halfWidth, float px){ return smoothstep(halfWidth + px, halfWidth - px, abs(distance_)); }

// The woven figure: 1 inside a petal, leaf or stripe. \`cell\` counts pearls, \`px\` is a pixel in the same units.
float figure(vec2 cell, float px){
  vec2 q = fract(cell) - 0.5;                 // from the middle of four pearls
  float r = length(q), a = atan(q.y, q.x);
  float petals = r - 0.40*(0.55 + 0.45*abs(cos(a*4.0)));
  float eye = 0.09 - r;
  float flower = max(petals, eye);
  vec2 p = abs(fract(cell + 0.5) - 0.5);      // from the nearest pearl
  float leaf = length(vec2(min(p.x, p.y)*3.2, max(p.x, p.y) - 0.34)) - 0.13;
  float shape = min(flower, leaf);
  float outline = band(r - 0.46, 0.012, px);
  return max(smoothstep(px, -px, shape), outline);
}

// Raised cord: a ring round every pearl, and strands that weave between the rings. x = height, y = along it.
vec2 cord(vec2 cell){
  vec2 p = fract(cell + 0.5) - 0.5;
  float ring = length(p) - 0.27;
  float along = atan(p.y, p.x)*0.27;
  vec2 diagonal = vec2(cell.x + cell.y, cell.x - cell.y);
  vec2 wave = 0.10*sin(diagonal.yx*TAU*0.5 + vec2(0.0, 1.57));
  vec2 vine = abs(fract(diagonal + wave + 0.5) - 0.5)*0.7071;
  float best = abs(ring);
  if (length(p) > 0.27){
    if (vine.x < best){ best = vine.x; along = diagonal.y*0.7071; }
    if (vine.y < best){ best = vine.y; along = diagonal.x*0.7071; }
  }
  return vec2(sqrt(max(0.0, 1.0 - sq(best/0.027))), along);
}

// Tilts a normal by the slope of \`height\` across the screen.
vec3 raised(vec3 normal, float height){
  vec3 dx = dFdx(vPlace), dy = dFdy(vPlace);
  vec3 a = cross(dy, normal), b = cross(normal, dx);
  float area = dot(dx, a);
  return normalize(abs(area)*normal - sign(area)*(dFdx(height)*a + dFdy(height)*b));
}

// Light glancing off threads: tight across them, long and soft along them.
float sheen(vec3 normal, vec3 along, vec3 view, vec3 light, float tight, float loose){
  float facing = dot(normal, light);
  vec3 halfway = normalize(view + light);
  vec3 side = cross(normal, along);
  float n = max(dot(normal, halfway), 0.05);
  float spread = sq(dot(halfway, along)/tight) + sq(dot(halfway, side)/loose);
  return exp(-spread/(n*n))*smoothstep(-0.15, 0.5, facing);
}

void main(){
  vec3 view = normalize(uEye.xyz - vPlace);
  vec3 normal = normalize(cross(vAcross, vUp));
  float side = dot(normal, view) < 0.0 ? -1.0 : 1.0;
  normal *= side;

  float d = fromMiddle(vUv);
  float pulse = pulseAt(d);
  vec2 cell = pearlCell(vUv);
  float px = length(fwidth(cell))*0.6;
  bool border = any(lessThan(cell, vec2(-0.42))) || any(greaterThan(cell, vec2(float(PEARLS) - 0.58)));

  // Relief: creases where the cloth is squeezed, then cord, then hem.
  float squeeze = clamp(1.06 - length(vAcross)/REST, 0.0, 0.5) + clamp(1.06 - length(vUp)/REST, 0.0, 0.5);
  float crease = (noise(vUv*vec2(46.0, 40.0) + 3.0*noise(vUv*14.0)) - 0.5)*(0.8 + 7.0*squeeze);
  vec2 stitched = border ? vec2(0.0) : cord(cell);
  vec2 hem = min(vUv, 1.0 - vUv);
  float fold = min(hem.x, hem.y);
  float hemStitch = band(fold - 0.024, 0.0022, 0.0008)*step(0.35, fract((hem.x < hem.y ? vUv.y : vUv.x)*110.0));
  float relief = crease + 1.8*stitched.x + 2.0*smoothstep(0.0, 0.012, fold)*smoothstep(0.022, 0.014, fold) + 1.2*hemStitch;
  normal = raised(normal, relief*side);

  // Weave. In the figure the threads on top run across, in the ground they run up. The back is the reverse.
  float woven = border ? band(fract(fold*60.0) - 0.5, 0.22, 0.1) : figure(cell, px);
  if (side < 0.0) woven = 1.0 - woven;
  vec3 across = normalize(vAcross - normal*dot(vAcross, normal));
  vec3 up = normalize(vUp - normal*dot(vUp, normal));
  vec2 thread = vUv*THREADS;
  float fine = 1.0 - smoothstep(0.25, 0.6, max(fwidth(thread.x), fwidth(thread.y)));
  float strand = woven > 0.5 ? thread.y + 0.25*floor(thread.x/5.0) : thread.x + 0.25*floor(thread.y/5.0);
  float ply = 1.0 - 0.42*fine*sq(2.0*fract(strand) - 1.0);
  float slub = 0.90 + 0.20*hash11(floor(strand)*1.7 + woven*91.0);     // no two threads are quite alike

  vec3 along = normalize(mix(up, across, woven));
  float lit = lampLight(vPlace, normal);
  float open = clamp(0.80 - 1.6*vHollow*side, 0.25, 1.15);              // folds hold less light at the bottom
  vec3 fill = normalize(vec3(0.35, -0.45, 0.8));
  float gloss = sheen(normal, along, view, LAMP, 0.62, 0.17)*mix(0.12, 1.0, lit)
    + 0.80*sheen(normal, along, view, RIM, 0.65, 0.22)
    + 0.34*sheen(normal, along, view, fill, 0.75, 0.26);
  float edgeOn = pow(1.0 - abs(dot(normal, view)), 3.0);
  float soft = 0.06 + 0.26*max(dot(normal, LAMP), 0.0)*lit + 0.16*edgeOn;
  float silk = (soft*mix(0.7, 1.25, woven) + 1.15*gloss*slub)*ply*open;

  // Light from the pearls soaks into the cloth round them.
  float glow = exp(-sq(d/0.42));
  float near = exp(-sq(length(fract(cell + 0.5) - 0.5)/0.30))*(border ? 0.0 : 1.0);
  float soak = (0.05 + near*0.55)*(0.10 + 1.15*glow + 0.6*pulse);

  // Embroidery: twisted metal thread, which carries each pulse outward.
  float twist = 0.65 + 0.35*sin(stitched.y*170.0 + stitched.x*2.0);
  float metal = stitched.x*twist*(0.18 + 1.5*sheen(normal, across, view, LAMP, 0.5, 0.45)*lit + 0.35*edgeOn);
  float carried = stitched.x*twist*(0.22*glow + 1.0*pulse);
  metal += hemStitch*0.35;

  float light = silk*(1.0 - 0.6*stitched.x) + metal + carried + soak*(0.55 + 0.45*ply)*open;
  float heat = 0.75*carried + soak*(0.85*glow + 0.35*pulse) + 0.16*sq(gloss)*lit*glow;
  fragColor = vec4(light, heat, 0.0, 1.0);
}
`,G=`layout(location=0) in vec2 aUv;
out vec3 vPlace;
out vec3 vAcross;
out vec3 vUp;
out vec2 vUv;
out float vHollow;
void main(){
  Silk silk = silkAt(aUv);
  vPlace = silk.place;
  vAcross = silk.across;
  vUp = silk.up;
  vHollow = silk.hollow;
  vUv = aUv;
  gl_Position = project(silk.place);
}
`,K=`// Reads the cloth: a smooth surface through its 65 x 65 points, with its slopes and its bend.
uniform sampler2D uCloth;     // positions, then velocities above them

struct Silk { vec3 place; vec3 across; vec3 up; float hollow; };

vec4 weights(float t){
  float s = 1.0 - t;
  return vec4(s*s*s, 3.0*t*t*t - 6.0*t*t + 4.0, 3.0*s*s*s - 6.0*s*s + 4.0, t*t*t)/6.0;
}
vec4 slopes(float t){
  float s = 1.0 - t;
  return vec4(-0.5*s*s, 1.5*t*t - 2.0*t, -1.5*s*s + 2.0*s, 0.5*t*t);
}
vec4 bends(float t){ return vec4(1.0 - t, 3.0*t - 2.0, 1.0 - 3.0*t, t); }

vec3 clothPoint(ivec2 node){ return texelFetch(uCloth, clamp(node, ivec2(0), ivec2(NODES - 1)), 0).xyz; }

Silk silkAt(vec2 uv){
  vec2 g = uv*float(NODES - 1);
  ivec2 corner = ivec2(min(floor(g), float(NODES - 2)));
  vec2 t = g - vec2(corner);
  vec4 wx = weights(t.x), wy = weights(t.y);
  vec4 sx = slopes(t.x), sy = slopes(t.y);
  vec4 bx = bends(t.x), by = bends(t.y);
  Silk silk = Silk(vec3(0), vec3(0), vec3(0), 0.0);
  vec3 bend = vec3(0);
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++){
    vec3 p = clothPoint(corner + ivec2(i, j) - 1);
    silk.place += p*wx[i]*wy[j];
    silk.across += p*sx[i]*wy[j];
    silk.up += p*wx[i]*sy[j];
    bend += p*(bx[i]*wy[j] + wx[i]*by[j]);
  }
  // Above 0 at the bottom of a fold, below 0 on its crest, seen from the front.
  silk.hollow = dot(bend, normalize(cross(silk.across, silk.up)))/length(silk.across);
  return silk;
}

vec3 clothVelocity(vec2 uv){
  ivec2 node = clamp(ivec2(uv*float(NODES - 1) + 0.5), ivec2(0), ivec2(NODES - 1));
  return texelFetch(uCloth, node + ivec2(0, NODES), 0).xyz;
}

vec4 project(vec3 place){
#ifdef FROM_LAMP
  return vec4((uLampView*vec4(place, 1.0)).xyz*2.0 - 1.0, 1.0);
#else
  return uViewProj*vec4(place, 1.0);
#endif
}
`,ln=`// Turns a curve into a ribbon that faces the eye and is never thinner than a pixel. What is lost in
// width is returned as faintness.
out vec2 vLight;
out float vAcross;

float ribbon(vec3 place, vec3 along, float width, float side){
  vec3 toEye = uEye.xyz - place;
  float pixel = length(toEye)/uStage.z;
  float drawn = max(width, pixel*1.3);
  vec3 out_ = normalize(cross(along, toEye));
  vAcross = side;
  gl_Position = uViewProj*vec4(place + out_*drawn*0.5*side, 1.0);
  return min(1.0, width/drawn);
}

// Light on a hair lies in a cone round it.
float hairLight(vec3 along, vec3 view, vec3 light){
  float t = dot(along, normalize(view + light));
  return pow(max(1.0 - t*t, 0.0), 24.0);
}
`,un=`in vec2 vLight;
in float vAcross;
out vec4 fragColor;
void main(){ fragColor = vec4(vLight*(1.0 - 0.55*vAcross*vAcross), 0.0, 1.0); }
`,dn=`// Phosphor persistence. Taking the max of new and faded-old light can only lose energy.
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
`;function q(e,t){let n=e+1,r=Float32Array.from({length:n*(t+1)*2},(r,i)=>{let a=i>>1;return i%2==0?a%n/e:Math.floor(a/n)/t}),i=Array.from({length:e*t},(t,r)=>{let i=r+Math.floor(r/e);return[i,i+1,i+n,i+n,i+1,i+n+1]}).flat();return{vertices:r,indices:Uint16Array.from(i)}}var er=1024,tr=5,nr=.72,rr=.92,{NODES:J,PEARLS:Y,STRANDS:ir,STRAND_JOINTS:ar,LOOM_THREADS:or,LOOM_JOINTS:sr,FIBRES:cr,FIBRE_JOINTS:lr,MOTES:X}=a,ur=44+a.PULSES,dr=class{gl;format;clothPicture;shadow;casters;solids;lights;passes;fullscreenVao;frameBlock=new Float32Array(ur);targets=null;constructor(e){this.gl=e,this.format=e.getExtension(`EXT_color_buffer_float`)?{internal:e.RG16F,layout:e.RG,type:e.HALF_FLOAT}:{internal:e.RG8,layout:e.RG,type:e.UNSIGNED_BYTE},this.clothPicture=function(e,t,n){let r=O(e,{internal:e.RGBA32F,layout:e.RGBA,type:e.FLOAT},t,n,e.NEAREST);return{tex:r,upload:i=>{e.bindTexture(e.TEXTURE_2D,r),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,n,e.RGBA,e.FLOAT,i)}}}(e,J,J*2),this.shadow=function(e,t){let n=O(e,{internal:e.DEPTH_COMPONENT16,layout:e.DEPTH_COMPONENT,type:e.UNSIGNED_SHORT},t,t,e.LINEAR);return e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),{fb:k(e,e.DEPTH_ATTACHMENT,n),tex:n,w:t,h:t}}(e,er),this.casters=function(e){let t=t=>E(e,ei+K+t,sn);return[j(e,t(G),q(128,128)),j(e,t(W),q(12,8),Y*Y)]}(e),this.solids=[j(e,E(e,K+G,U+cn),q(240,240)),j(e,E(e,K+W,U+an),q(24,14),Y*Y),Z(e,K+en,ar,ir*4)],this.lights=[Z(e,tn,sr,or),Z(e,dt,lr,cr),M(e,E(e,rn,nn),e.POINTS,X)],this.passes={trail:E(e,H,dn),bloom:E(e,H,ut),present:E(e,H,on)},this.fullscreenVao=e.createVertexArray(),e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,this.frameBlock.byteLength,e.DYNAMIC_DRAW)}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let{gl:a,format:o}=this,s=e=>A(a,o,Math.max(1,r>>e),Math.max(1,i>>e));this.targets={multisampled:function(e,t,n,r){let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i);let a=(t,i)=>{let a=e.getInternalformatParameter(e.RENDERBUFFER,t,e.SAMPLES),o=Math.min(nt,a?.[0]??0),s=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,s),e.renderbufferStorageMultisample(e.RENDERBUFFER,o,t,n,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,s),s},o=[a(t.internal,e.COLOR_ATTACHMENT0),a(e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT)];return D(e),{fb:i,renderbuffers:o}}(a,o,r,i),scene:A(a,o,r,i),trail:s(1),previousTrail:s(1),bloom:Array.from({length:tr},(e,t)=>s(t+1))}}render(e,t){this.targets&&(this.writeFrameBlock(e,t,this.targets.scene.h),this.clothPicture.upload(e.cloth.picture),this.drawShadow(),this.drawScene(this.targets),this.drawTrail(this.targets,e.step),this.drawBloom(this.targets),this.present(this.targets))}writeFrameBlock({cloth:e,pulses:t,seconds:n},a,o){let c=d(n,a);this.frameBlock.set([...c.viewProjection,...function(e){let t=r(i([0,1,0],s)),n=i(s,t),a=e=>[t[e]/(2*m),n[e]/(2*m),-s[e]/(2*h),0];return[...a(0),...a(1),...a(2),.5-$(t,e)/(2*m),.5-$(n,e)/(2*m),.5+$(s,e)/(2*h),1]}(e.middle),...c.eye,n,...e.middle,0,a.halfWidth,a.halfHeight,p(a,o),0,...t.all]),this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,this.frameBlock)}drawShadow(){let{gl:e,shadow:t}=this;e.bindFramebuffer(e.FRAMEBUFFER,t.fb),e.viewport(0,0,t.w,t.h),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),this.drawParts(this.casters,{uCloth:this.clothPicture}),e.disable(e.DEPTH_TEST)}drawScene({multisampled:e,scene:t}){let{gl:n}=this,r={uCloth:this.clothPicture,uShadow:this.shadow};n.bindFramebuffer(n.FRAMEBUFFER,e.fb),n.viewport(0,0,t.w,t.h),n.clearColor(0,0,0,1),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.enable(n.DEPTH_TEST),this.drawParts(this.solids,r),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),this.drawParts(this.lights,r),n.disable(n.BLEND),n.depthMask(!0),n.disable(n.DEPTH_TEST),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t.fb),n.blitFramebuffer(0,0,t.w,t.h,0,0,t.w,t.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[n.COLOR_ATTACHMENT0,n.DEPTH_ATTACHMENT])}drawTrail(e,t){let{trail:n}=this.passes;[e.trail,e.previousTrail]=[e.previousTrail,e.trail],this.gl.useProgram(n.handle),this.gl.uniform1f(n.uniforms.uDecay,rr**(t*60)),this.fullscreen(n,e.trail,{uScene:e.scene,uPrevious:e.previousTrail})}drawBloom({scene:e,bloom:t}){let{gl:n,passes:{bloom:r}}=this,i=(e,t,i,a)=>{n.useProgram(r.handle),n.uniform1f(r.uniforms.uExtract,i),n.uniform1f(r.uniforms.uGain,a),this.fullscreen(r,t,{uSource:e})};t.forEach((n,r)=>i(r===0?e:t[r-1],n,+(r===0),1)),n.enable(n.BLEND);for(let e=t.length-1;e>0;e--)i(t[e],t[e-1],0,nr);n.disable(n.BLEND)}present({scene:e,trail:t,bloom:n}){let{present:r}=this.passes;this.gl.useProgram(r.handle),this.gl.uniform2f(r.uniforms.uPageSize,window.innerWidth,window.innerHeight),this.fullscreen(r,null,{uScene:e,uTrail:t,uBloom:n[0]})}drawParts(e,t){for(let{program:n,draw:r}of e)this.bindPictures(n,t),r()}bindPictures(e,t){let{gl:n}=this;n.useProgram(e.handle),Object.entries(t).forEach(([t,{tex:r}],i)=>{n.activeTexture(n.TEXTURE0+i),n.bindTexture(n.TEXTURE_2D,r),n.uniform1i(e.uniforms[t]??null,i)})}fullscreen(e,t,n){let{gl:r}=this;this.bindPictures(e,n),r.bindFramebuffer(r.FRAMEBUFFER,t?.fb??null),r.viewport(0,0,t?.w??r.canvas.width,t?.h??r.canvas.height),r.bindVertexArray(this.fullscreenVao),r.drawArrays(r.TRIANGLES,0,3)}freeTargets(){if(!this.targets)return;let{multisampled:e,scene:t,trail:n,previousTrail:r,bloom:i}=this.targets;{let t=this.gl,n=e;t.deleteFramebuffer(n.fb);for(let e of n.renderbuffers)t.deleteRenderbuffer(e)}for(let e of[t,n,r,...i])tt(this.gl,e);this.targets=null}},ei=`#define FROM_LAMP
`;function Z(e,t,n,r){return M(e,E(e,ln+t,un),e.TRIANGLE_STRIP,n*2,r)}var ti=450,ni=480,Q=()=>function(e,t){let n=Math.max(ti,t/e*ni);return{halfWidth:e/t*n,halfHeight:n}}(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight)),n=document.getElementById(`canvas`);if(!(n instanceof HTMLCanvasElement))throw Error(`Canvas #canvas is missing`);(function(e){let t=e.getContext(`webgl2`,{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:`high-performance`});if(!t){document.body.innerHTML=`<p class="notice">WebGL2 is required for this piece.</p>`;return}let n=new dr(t),r=new lt,i=new le,a=new I,o=new rt,s=0,c=performance.now(),l=()=>{if(t.isContextLost())return;let u=performance.now(),d=u-c,f=Math.min(d,50)/1e3;c=u,s+=f,r.record(d),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e);let p=Q();o.advance(f),a.advance(f)&&o.start(),i.advance(f,a.at(p),o.all),n.resize(e.width,e.height,r.sceneScale(e.width,e.height)),n.render({cloth:i,pulses:o,seconds:s,step:f},p),requestAnimationFrame(l)},u=({clientX:e,clientY:t})=>{let n=Q(),r=e/window.innerWidth*2-1,i=1-t/window.innerHeight*2;a.follow(f(d(s,n),n,r,i))};e.addEventListener(`pointermove`,u),e.addEventListener(`pointerdown`,e=>{u(e),o.start()}),e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload()),requestAnimationFrame(l)})(n);