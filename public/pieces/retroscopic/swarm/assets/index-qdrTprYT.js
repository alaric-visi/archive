(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var P={SIDE:256,GRID:40,GRID_ACROSS:8,ALARMS:4},F=P.SIDE**2,$={BODY:0,SHIELD:1,CASE:2,EYE:3,LIMB:4,WING:5},r=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${Object.entries({...P,...$}).map(([e,t])=>`const int ${e} = ${t};`).join(`
`)}
// Shared by every shader, after the numbers from shared.ts.
// The block's layout must match writeFrameBlock() in renderer.ts.
layout(std140) uniform Frame {
  mat4 uToScreen;
  vec4 uEye;            // xyz, w = seconds
  vec4 uForward;        // xyz, w = pixels that one unit covers, one unit from the eye
  vec4 uRight;          // from the middle of the picture to its right edge, one unit from the eye. w = part of a step since the last one
  vec4 uUp;             // the same, to its top edge
  vec4 uAlarms[ALARMS]; // where a click landed, w = seconds since, or below zero for none
  vec4 uShades;         // the two shades the swarm runs between
};
#define uTime uEye.w

const float TAU = 6.28318531;
const float GRID_HALF = 230.0;       // the light grid covers this far from the middle, each way
const float CELL = 2.0*GRID_HALF/float(GRID);
const float ALARM_PACE = 130.0;      // how fast a ring of alarm spreads, in units a second

float sq(float x){ return x*x; }
// 1 up to \`from\`, easing down to 0 at \`to\`. (smoothstep itself is undefined when its edges run backwards.)
float fall(float from, float to, float x){ return 1.0 - smoothstep(from, to, x); }
float hash(uint n){
  n = (n ^ 61u) ^ (n >> 16);
  n *= 9u; n ^= n >> 4; n *= 0x27d4eb2du; n ^= n >> 15;
  return float(n & 0xffffffu)/16777216.0;
}

// ---- fireflies, one texel each ----

ivec2 seat(int who){ return ivec2(who % SIDE, who / SIDE); }
int whoAt(vec2 pixel){ return int(pixel.y)*SIDE + int(pixel.x); }
float lengthOf(float size){ return 0.5 + size; }   // half a body length, as in the original

// A lantern fires as its clock comes round to 0.
float flashAt(float clock){ return smoothstep(0.0, 0.03, clock)*exp(-clock*11.0); }

vec3 turned(vec3 v, vec4 q){ return v + 2.0*cross(q.xyz, cross(q.xyz, v) + q.w*v); }

// ---- the light grid: a cube cut into slices, laid out side by side ----

// In cells, kept away from the edge so that nothing reaches into the next slice.
vec3 cellsAt(vec3 p){ return clamp((p/GRID_HALF*0.5 + 0.5)*float(GRID), 1.0, float(GRID) - 1.0); }
vec2 sliceCorner(int slice){ return vec2(slice % GRID_ACROSS, slice / GRID_ACROSS)*float(GRID); }

vec4 readGrid(sampler2D grid, vec3 p){
  vec3 cell = cellsAt(p);
  float z = cell.z - 0.5;
  int slice = min(int(z), GRID - 2);
  vec2 size = vec2(textureSize(grid, 0));
  return mix(textureLod(grid, (sliceCorner(slice) + cell.xy)/size, 0.0),
             textureLod(grid, (sliceCorner(slice + 1) + cell.xy)/size, 0.0), z - float(slice));
}

// ---- the lamp in the middle ----

float lampAt(vec3 p){ return 1.0/(1.0 + dot(p, p)/sq(70.0)); }

#line 1
`;function i(e,t,n){let i=e.createShader(t);if(!i)throw Error(`Could not create shader`);if(e.shaderSource(i,r+n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(`Shader compile failed: ${e.getShaderInfoLog(i)}`);return i}function a(e,t,n){let r=[i(e,e.VERTEX_SHADER,t),i(e,e.FRAGMENT_SHADER,n)],a=e.createProgram();for(let t of r)e.attachShader(a,t);e.linkProgram(a);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(a,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(a)}`);let o=e.getUniformBlockIndex(a,`Frame`);o!==e.INVALID_INDEX&&e.uniformBlockBinding(a,o,0);let s={},c=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let t=0;t<c;t++){let n=e.getActiveUniform(a,t)?.name,r=n&&e.getUniformLocation(a,n);n&&r&&(s[n]=r)}return{handle:a,uniforms:s}}function o(e,t,{w:n,h:r},i=[]){let a=e.createFramebuffer(),o=t.map((t,a)=>{let o=e.createTexture(),s=t===`RGBA32F`?e.NEAREST:e.LINEAR;return e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e[t],n,r),i[a]&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,r,e.RGBA,e.FLOAT,i[a]),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o});return e.bindFramebuffer(e.FRAMEBUFFER,a),o.forEach((t,n)=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,t,0)),e.drawBuffers(o.map((t,n)=>e.COLOR_ATTACHMENT0+n)),s(e),{fb:a,images:o,w:n,h:r}}function s(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}function c(e,...t){for(let{fb:n,images:r}of t){e.deleteFramebuffer(n);for(let t of r)e.deleteTexture(t)}}var l=class{front;back;constructor(e){this.front=e(),this.back=e()}get latest(){return this.front}get previous(){return this.back}advance(e){e(this.back,this.front),[this.front,this.back]=[this.back,this.front]}},u=4,d=class{gl;size;fb;buffers;constructor(e,t){this.gl=e,this.size=t,this.fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fb),this.buffers=[this.attach(e.COLOR_ATTACHMENT0,e.RG16F),this.attach(e.DEPTH_ATTACHMENT,e.DEPTH_COMPONENT24)],s(e)}attach(e,t){let{gl:n,size:{w:r,h:i}}=this,a=n.getInternalformatParameter(n.RENDERBUFFER,t,n.SAMPLES),o=Math.min(u,a[0]??0),s=n.createRenderbuffer();return n.bindRenderbuffer(n.RENDERBUFFER,s),n.renderbufferStorageMultisample(n.RENDERBUFFER,o,t,r,i),n.framebufferRenderbuffer(n.FRAMEBUFFER,e,n.RENDERBUFFER,s),s}begin(){let{gl:e,fb:t,size:{w:n,h:r}}=this;e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,n,r),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}resolve(e){let{gl:t,fb:n,size:{w:r,h:i}}=this;t.bindFramebuffer(t.READ_FRAMEBUFFER,n),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,e.fb),t.blitFramebuffer(0,0,r,i,0,0,r,i,t.COLOR_BUFFER_BIT,t.NEAREST),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[t.COLOR_ATTACHMENT0,t.DEPTH_ATTACHMENT])}delete(){this.gl.deleteFramebuffer(this.fb);for(let e of this.buffers)this.gl.deleteRenderbuffer(e)}},f=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],p=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],m=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],h=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],g=(e,t,n)=>f(p(e,1-n),p(t,n)),_=e=>p(e,1/(Math.hypot(...e)||1)),v=Math.tan(25*Math.PI/180),y=.5,b=2e3,x=4,S=900,C=1.5,w=2*Math.PI,ee=6e-4,te=.022,ne=6,re=class{element;onTap;pose={yaw:0,pitch:0,distance:200,target:[0,0,0]};wanted=this.pose;touching=new Map;slipped=0;constructor(e,t){this.element=e,this.onTap=t,e.addEventListener(`pointerdown`,e=>this.press(e)),e.addEventListener(`pointermove`,e=>this.drag(e)),e.addEventListener(`pointerup`,e=>this.release(e)),e.addEventListener(`pointercancel`,e=>{this.touching.delete(e.pointerId)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?e.deltaY*33:e.deltaY;this.zoom(Math.exp(t*ee))},{passive:!1})}advance(e){this.touching.size===0&&(this.wanted={...this.wanted,yaw:this.wanted.yaw+te*e});let{pose:t,wanted:n}=this,r=1-Math.exp(-7*e),i=(e,t)=>e+(t-e)*r;this.pose={yaw:i(t.yaw,n.yaw),pitch:i(t.pitch,n.pitch),distance:i(t.distance,n.distance),target:f(p(t.target,1-r),p(n.target,r))}}view(e){let{yaw:t,pitch:n,distance:r,target:i}=this.pose,a=[Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n)],o=[Math.cos(t),0,-Math.sin(t)];return{eye:f(i,p(a,r)),forward:p(a,-1),right:p(o,v*e),up:p(h(a,o),v)}}press({pointerId:e,clientX:t,clientY:n}){this.element.setPointerCapture(e),this.touching.size===0&&(this.slipped=0),this.touching.set(e,{x:t,y:n}),this.touching.size>1&&(this.slipped=1/0)}drag(e){let t=this.touching.get(e.pointerId);if(!t)return;let n={x:e.clientX,y:e.clientY},[r,i]=[n.x-t.x,n.y-t.y];this.slipped+=Math.hypot(r,i);let a=[...this.touching].find(([t])=>t!==e.pointerId)?.[1];this.touching.set(e.pointerId,n),a?(this.zoom(T(t,a)/Math.max(T(n,a),1)),this.slide(r/2,i/2)):e.buttons&2||e.shiftKey?this.slide(r,i):this.turn(r,i)}release(e){if(!this.touching.delete(e.pointerId)||e.button!==0||this.slipped>=ne)return;let{clientWidth:t,clientHeight:n}=this.element;this.onTap(e.clientX/t*2-1,1-e.clientY/n*2)}turn(e,t){let n=w/this.element.clientHeight,r=this.wanted.pitch+t*n;this.wanted={...this.wanted,yaw:this.wanted.yaw-e*n,pitch:Math.max(-1.5,Math.min(C,r))}}zoom(e){this.wanted={...this.wanted,distance:Math.max(x,Math.min(S,this.wanted.distance*e))}}slide(e,t){let{right:n,up:r}=this.view(1),i=2*this.pose.distance/this.element.clientHeight,a=f(this.wanted.target,f(p(n,-e*i),p(r,t*i)));this.wanted={...this.wanted,target:a}}},T=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function ie({forward:e,right:t,up:n}){let r=p(t,1/m(t,t)),i=p(n,1/m(n,n));return[0,1,2].flatMap(t=>[r[t],i[t],e[t]*1.0005001250312577,e[t]]).concat(0,0,-2*b*y/1999.5,0)}function ae({eye:e,forward:t,right:n,up:r},i,a){let o=f(t,f(p(n,i),p(r,a)));return f(e,p(o,Math.max(-m(e,o)/m(o,o),10)))}var oe=15e5,E=[1,.85,.7,.55,.42],se=21,ce=60,le=8,ue=.92,de=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(oe/(e*t)))*E[this.step]}get detail(){return E[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<ce))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=se?this.recover():(this.smoothWindows=0,this.step<E.length-1?this.step++:(t>this.fullDetailMs*ue&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<le||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},{SIDE:D}=P,et=2.5,tt=4,O=[{pixels:42,most:1e3},{pixels:15,most:9e3}],[nt,rt]=[.8,.9],k=1.03,it=class{gl;roles=[...O.map(({most:e})=>e),F].map(e=>({who:new Uint32Array(e),count:0}));buffer;places;pending=null;strictness=[1,1];constructor(e,t){this.gl=e,this.places=t.slice(),this.buffer=e.createBuffer(),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buffer),e.bufferData(e.PIXEL_PACK_BUFFER,this.places.byteLength,e.STREAM_READ),e.bindBuffer(e.PIXEL_PACK_BUFFER,null)}follow(e){let{gl:t,buffer:n,pending:r}=this;if(r){if(t.getSyncParameter(r,t.SYNC_STATUS)!==t.SIGNALED)return;t.deleteSync(r)}t.bindBuffer(t.PIXEL_PACK_BUFFER,n),r&&t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,this.places),t.bindFramebuffer(t.FRAMEBUFFER,e.fb),t.readPixels(0,0,D,D,t.RGBA,t.FLOAT,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),this.pending=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0)}choose({eye:e,forward:t,right:n,up:r},i,a){let{places:o,roles:[s,c,l]}=this,u=O.map(e=>e.most*a),d=O.map((e,t)=>2*i/(e.pixels*this.strictness[t])),[f,p]=[Math.hypot(...n),Math.hypot(...r)],[h,g]=[_(n),_(r)],[v,y]=[Math.hypot(1,f),Math.hypot(1,p)],[b,x,S]=[m(e,h),m(e,g),m(e,t)];s.count=c.count=l.count=0;for(let e=0,n=0;e<F;e++,n+=4){let r=o[n],i=o[n+1],a=o[n+2],m=.5+o[n+3],_=r*t[0]+i*t[1]+a*t[2]-S,C=m*et+tt;if(_<-C||Math.abs(r*h[0]+i*h[1]+a*h[2]-b)>_*f+C*v||Math.abs(r*g[0]+i*g[1]+a*g[2]-x)>_*p+C*y)continue;let w=_<m*d[0]&&s.count<u[0]?s:_<m*d[1]&&c.count<u[1]?c:l;w.who[w.count++]=e}this.strictness=this.strictness.map((e,t)=>function(e,t){return t>rt?e*k:t<nt?Math.max(1,e/k):e}(e,this.roles[t].count/u[t]))}},at=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,ot=class{gl;noVertices;constructor(e){this.gl=e,this.noVertices=e.createVertexArray()}pass(e){return a(this.gl,at,e)}fill(e,t,n,r={}){let{gl:i}=this;i.bindFramebuffer(i.FRAMEBUFFER,t?.fb??null),i.viewport(0,0,t?.w??i.canvas.width,t?.h??i.canvas.height),this.cover(e,n,r)}cover(e,t,n={}){this.use(e,t,n),this.gl.drawArrays(this.gl.TRIANGLES,0,3)}points(e,t,n,r){this.use(e,r),this.gl.drawArraysInstanced(this.gl.POINTS,0,t,n)}blended(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),e(),t.disable(t.BLEND)}use({handle:e,uniforms:t},n,r={},i=this.noVertices){let{gl:a}=this;a.useProgram(e),a.bindVertexArray(i),Object.entries(n).forEach(([e,n],r)=>{a.activeTexture(a.TEXTURE0+r),a.bindTexture(a.TEXTURE_2D,n),a.uniform1i(t[e]??null,r)});for(let[e,n]of Object.entries(r))a.uniform1f(t[e]??null,n)}},st=[{body:[12,20],shield:[12,6],cases:[6,8],eyes:[8,5],limbs:[3,9],wings:[4,7]},{body:[5,7],shield:[5,2],cases:[1,2],wings:[1,2]},{body:[3,2],wings:[1,1]}],A=e=>[e,(e=>(t,n)=>{let[r,i,a]=e(t,n);return[-r,i,a]})(e)],j=(e,t)=>Math.exp(-((e/t)**2)),ct=(e,t)=>{let n=e*2*Math.PI,r=1-.3*j(t-.34,.05),i=t>.36?1-.05*Math.abs(Math.cos(t*Math.PI*9)):1,a=.25*Math.sin(Math.PI*Math.min(.03+t*.95,1))**.55*r*i;return[Math.cos(n)*a,Math.sin(n)*a*.82-.09*t*t,.92-1.92*t]},lt=(e,t)=>{let n=e*2*Math.PI,r=Math.sin(Math.PI*t)**.7;return[Math.cos(n)*r*.33,.1+Math.sin(n)*r*.13,.96-.56*t]},M=(e,t)=>{let[n,r]=[e*2*Math.PI,t*Math.PI];return[.145+.085*Math.cos(r),-.03+.1*Math.sin(r)*Math.cos(n),.86+.1*Math.sin(r)*Math.sin(n)]},ut=(e,t)=>{let n=_([.62,.5,-.6]),r=_([.62,-.05,.6]),i=_(h(r,n)),a=.4*Math.sin(Math.PI*(.1+.86*t))**.5,o=e-.5,s=.11*(1-4*o*o)*Math.sin(Math.PI*(.08+.9*t));return f([.08,.17,.36],f(p(n,t*1.12),f(p(r,o*a),p(i,-s))))},dt=(e,t)=>[.1+t*1.55,.13,.42-e*.82-.26*t*t];function N(e){return(t,n)=>{let r=n*(e.length-1),i=Math.min(Math.floor(r),e.length-2),[[a,o],[s,c]]=[e[i],e[i+1]],l=_(f(s,p(a,-1))),u=_(h(l,[.3,.2,.93])),d=t*2*Math.PI,m=(o+(c-o)*(r-i))*(1+.25*j(r-i-.02,.1)),v=f(p(u,Math.cos(d)),p(h(l,u),Math.sin(d)));return f(g(a,s,r-i),p(v,m))}}var e=(e,t,n)=>N([[[.14,-.13,e],.034],[[.44,-.1,t],.03],[[.58,-.44,n],.017],[[.68,-.6,n-.08],.008]]),t=N([[[.07,.03,.92],.024],[[.2,.15,1.12],.02],[[.38,.22,1.34],.017],[[.6,.2,1.5],.01]]),en=[e(.52,.74,.78),e(.36,.3,.2),e(.2,-.08,-.36),t],tn=class{corners=[];triangles=[];add(e,t,n){if(n)for(let r of t)this.sheet(e,r,n);return this}get count(){return this.triangles.length}finish(e){return{corners:new Float32Array(this.corners),triangles:new Uint16Array(this.triangles),solidCount:e}}sheet(e,t,[n,r]){let i=this.corners.length/9;for(let i=0;i<=r;i++)for(let a=0;a<=n;a++){let[o,s]=[a/n,i/r];this.corners.push(...t(o,s),...nn(t,o,s),o,s,e)}for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=i+e*(n+1)+t,a=r+n+1;this.triangles.push(r,a,r+1,r+1,a,a+1)}}};function nn(e,t,n){let r=.004,i=Math.max(.02,Math.min(.98,n)),a=(e,t)=>f(e,p(t,-1));return _(h(a(e(t+r,i),e(t-r,i)),a(e(t,i+r),e(t,i-r))))}function rn(e){let t=new tn().add($.BODY,[ct],e.body).add($.SHIELD,[lt],e.shield).add($.CASE,A(ut),e.cases).add($.EYE,A(M),e.eyes).add($.LIMB,en.flatMap(A),e.limbs),n=t.count;return t.add($.WING,A(dt),e.wings).finish(n)}var{BYTES_PER_ELEMENT:I}=Float32Array,L=[3,3,2,1],R=L.length,an=class{gl;vertices;who;solidCount;wingCount;copies=0;constructor(e,{corners:t,triangles:n,solidCount:r},i){this.gl=e,this.solidCount=r,this.wingCount=n.length-r,this.vertices=e.createVertexArray(),e.bindVertexArray(this.vertices),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);let a=0;L.forEach((t,n)=>{e.enableVertexAttribArray(n),e.vertexAttribPointer(n,t,e.FLOAT,!1,9*I,a*I),a+=t}),this.who=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.who),e.bufferData(e.ARRAY_BUFFER,i,e.STREAM_DRAW),e.enableVertexAttribArray(R),e.vertexAttribIPointer(R,1,e.UNSIGNED_INT,0,0),e.vertexAttribDivisor(R,1),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n,e.STATIC_DRAW),e.bindVertexArray(null)}cast({who:e,count:t}){let{gl:n}=this;n.bindBuffer(n.ARRAY_BUFFER,this.who),n.bufferSubData(n.ARRAY_BUFFER,0,e,0,t),this.copies=t}drawSolids(){this.drawTriangles(0,this.solidCount)}drawWings(){this.drawTriangles(this.solidCount,this.wingCount)}drawTriangles(e,t){let{gl:n}=this;n.drawElementsInstanced(n.TRIANGLES,t,n.UNSIGNED_SHORT,e*Uint16Array.BYTES_PER_ELEMENT,this.copies)}},on=`// The tube goes on glowing for a moment where something bright has passed.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uBright;
uniform sampler2D uAfterglow;
uniform float uFade;
void main(){
  vec2 was = max(texture(uAfterglow, vUv).rg*uFade - 0.002, 0.0);
  fragColor = vec4(max(texture(uBright, vUv).rg, was), 0.0, 0.0);
}
`,z=`// Looking through the lit, hazy air.
uniform sampler2D uGlow;

const float HAZE = 0.0010;           // light scattered towards the eye, per unit
const float CROWD_HIDES = 0.00022;

// x = light from the lamp, y = light from lanterns, z = how much of what is behind still shows
vec3 airBetween(vec3 from, vec3 ray, float near, float far, int steps){
  float stride = (far - near)/float(steps);
  vec3 air = vec3(0.0, 0.0, 1.0);
  for (int i = 0; i < steps; i++){
    vec3 p = from + ray*(near + (float(i) + 0.5)*stride);
    vec3 glow = readGrid(uGlow, p).rgb;
    float inside = fall(GRID_HALF*0.72, GRID_HALF*1.02, length(p));
    air.xy += vec2(glow.b*lampAt(p)*1.3, glow.r*0.55)*inside*air.z*HAZE*stride;
    air.z *= exp(-(0.0004 + glow.g*CROWD_HIDES)*inside*stride);
  }
  return air;
}
`,sn=`in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uHaze;
void main(){ fragColor = texture(uHaze, vUv); }
`,cn=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
// added to the level above.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uExtract;    // 1 on the first step: keep only what is bright
uniform float uGain;
void main(){
  vec2 px = 1.0/vec2(textureSize(uSource, 0));
  vec2 sum = texture(uSource, vUv).rg*4.0;
  for (int i = 0; i < 4; i++){
    vec2 diagonal = vec2(float(i & 1), float(i >> 1))*2.0 - 1.0;
    sum += texture(uSource, vUv + diagonal*px).rg*2.0;
    sum += texture(uSource, vUv + (i < 2 ? vec2(diagonal.x, 0.0) : vec2(0.0, diagonal.x))*px*1.5).rg;
  }
  sum /= 16.0;
  float keep = mix(1.0, smoothstep(0.35, 1.5, sum.r), uExtract);
  fragColor = vec4(min(sum, 6.0)*keep*uGain, 0.0, 0.0);
}
`,B=`in vec3 vAt;
in vec3 vNormal;
in vec2 vUv;
flat in int vPart;
flat in vec3 vSkin;
flat in vec4 vLight;
flat in vec4 vAir;
out vec4 fragColor;
void main(){
  fragColor = vec4(solidLook(Look(vPart, vSkin, vLight, vAir), vAt, vNormal, vUv), 0.0, 0.0);
}
`,V=`// SPECK is set for those furthest off, which are lit here rather than pixel by pixel.
layout(location = 0) in vec3 aAt;      // nose towards +z, from -1 to 1
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aUv;
layout(location = 3) in float aPart;
layout(location = 4) in uint aWho;
out vec2 vUv;
flat out int vPart;
#ifdef SPECK
out vec3 vLook;
#else
out vec3 vAt;                          // from the eye
out vec3 vNormal;
flat out vec3 vSkin;
flat out vec4 vLight;
flat out vec4 vAir;
#endif
uniform sampler2D uPlace;
uniform sampler2D uTurn;
uniform sampler2D uLight;
uniform sampler2D uAir;

const vec2 WING_HINGE = vec2(0.10, 0.13);

vec2 spun(vec2 v, float angle){
  float c = cos(angle), s = sin(angle);
  return vec2(c*v.x - s*v.y, s*v.x + c*v.y);
}

void main(){
  ivec2 at = seat(int(aWho));
  float seed = hash(aWho);
  vec4 place = texelFetch(uPlace, at, 0);
  vec4 turn = texelFetch(uTurn, at, 0);
  vPart = int(aPart + 0.5);
  vec3 p = aAt, n = aNormal;
  float side = p.x < 0.0 ? -1.0 : 1.0;

  float beat = uTime*TAU*(5.0 + 2.5*seed) + seed*50.0;
  if (vPart == WING){
    // The tip and the trailing edge lag behind, so the wing bends like a sheet.
    float angle = 0.25 + 0.95*sin(beat - aUv.y*0.7 - aUv.x*0.8);
    vec2 arm = spun(vec2(p.x*side, p.y) - WING_HINGE, angle) + WING_HINGE;
    p.xy = vec2(arm.x*side, arm.y);
    n.xy = spun(vec2(n.x*side, n.y), angle)*vec2(side, 1.0);
  } else if (vPart == CASE){
    p.y += abs(p.x)*0.05*sin(beat*2.0);
  } else if (vPart == LIMB){
    float reach = max(-p.y - 0.12, 0.0) + max(p.z - 1.0, 0.0);
    p += reach*0.16*sin(uTime*vec3(2.1, 1.7, 2.6) + seed*60.0 + aAt.z*5.0);
  } else {
    // The tail curls a little as it flies.
    p.y += sq(max(-p.z, 0.0))*0.07*sin(uTime*1.9 + seed*80.0);
  }

  p = place.xyz + turned(p*place.w, turn) - uEye.xyz;
  n = turned(n, turn);
  float shade = mix(uShades.x, uShades.y, fract(seed*7.0 + float(aWho)/float(SIDE*SIDE)));
  vec3 skin = vec3(shade, seed, 2.0*place.w*uForward.w/max(length(place.xyz - uEye.xyz), 0.1));
  vec4 light = texelFetch(uLight, at, 0), air = texelFetch(uAir, at, 0);
  vUv = aUv;
#ifdef SPECK
  Look look = Look(vPart, skin, light, air);
  vLook = vPart == WING ? wingLook(look, p, n, aUv, 0.3) : vec3(solidLook(look, p, n, aUv), 0.0);
#else
  vAt = p; vNormal = n; vSkin = skin; vLight = light; vAir = air;
#endif
  gl_Position = uToScreen*vec4(p, 1.0);
}
`,ln=`flat in float vStrength;
out vec4 fragColor;
void main(){
  float off = length(gl_PointCoord*2.0 - 1.0);
  float light = vStrength*(exp(-off*off*18.0)*1.6 + exp(-off*4.0)*0.22)*fall(0.6, 1.0, off);
  fragColor = vec4(light, light, 0.0, 0.0);
}
`,un=`// The glow around each lit lantern. From far off, this is all there is to see.
flat out float vStrength;
uniform sampler2D uPlace;
uniform sampler2D uTurn;
uniform sampler2D uAir;
void main(){
  ivec2 at = seat(gl_VertexID);
  vec4 place = texelFetch(uPlace, at, 0), air = texelFetch(uAir, at, 0);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);   // out of sight
  gl_PointSize = 1.0;
  if (air.y < 0.05) return;
  vec3 p = place.xyz + turned(vec3(0.0, -0.12, -0.75)*place.w, texelFetch(uTurn, at, 0)) - uEye.xyz;
  float far = length(p);
  p *= 1.0 - min(0.6*place.w/far, 0.5);     // in front of its own body
  float size = place.w*3.4*uForward.w/far;
  float drawn = clamp(size, 2.5, 150.0);
  vStrength = (air.y - 0.05)*air.z*0.5*sq(min(size/drawn, 1.0));
  gl_Position = uToScreen*vec4(p, 1.0);
  gl_PointSize = drawn;
}
`,dn=`// The air behind everything, at a sixth of the size: it has no sharp edges to lose.
in vec2 vUv;
out vec4 fragColor;
void main(){
  vec2 at = vUv*2.0 - 1.0;
  vec3 ray = normalize(uForward.xyz + uRight.xyz*at.x + uUp.xyz*at.y);
  float nearest = -dot(uEye.xyz, ray);
  float half_ = sqrt(max(sq(GRID_HALF) - (dot(uEye.xyz, uEye.xyz) - sq(nearest)), 0.0));
  vec3 air = airBetween(uEye.xyz, ray, max(nearest - half_, 0.0), max(nearest + half_, 0.0), 40);
  fragColor = vec4(air.x + air.y, air.y, 0.0, 0.0);
}
`,er=`// How a firefly looks: everything here is one number, brightness, since the scope is one colour.
struct Skin {
  float shade;     // how much light it scatters
  float shine;     // how much it mirrors
  float rough;
};

// One lamp: soft light, then the highlight (GGX).
float lit(Skin skin, vec3 n, vec3 v, vec3 l){
  float nl = max(dot(n, l), 0.0);
  if (nl <= 0.0) return 0.0;
  vec3 h = normalize(l + v);
  float a2 = sq(sq(skin.rough));
  float nh = max(dot(n, h), 0.0), nv = max(dot(n, v), 0.05), vh = max(dot(v, h), 0.0);
  float spread = a2/(3.14159*sq(sq(nh)*(a2 - 1.0) + 1.0));
  float mirror = skin.shine + (1.0 - skin.shine)*pow(max(1.0 - vh, 0.0), 5.0);
  float shadowing = 0.25/mix(nl*nv, 1.0, sq(skin.rough + 1.0)*0.125);
  return nl*(skin.shade + min(spread*mirror*shadowing, 1.2));   // or grazing edges glitter
}

// The same without the costly highlight, for lamps that only fill in shadows.
float softlyLit(Skin skin, vec3 n, vec3 v, vec3 l){
  return max(dot(n, l), 0.0)*skin.shade + skin.shine*0.5*pow(max(dot(n, normalize(l + v)), 0.0), 20.0);
}

// The scope turns itself down for what is right in front of it, which would otherwise burn out to white.
float turnedDown(vec3 at){ return mix(0.15, 1.0, smoothstep(0.0, sq(26.0), dot(at, at))); }

// The original's four lamps: one in the middle, one below, one above, and a little from all round.
float lamps(Skin skin, vec3 p, vec3 n, vec3 v, float reach){
  return lit(skin, n, v, normalize(-p))*reach*9.0
       + softlyLit(skin, n, v, normalize(vec3(0.0, -100.0, -100.0) - p))*0.30
       + softlyLit(skin, n, v, normalize(vec3(0.0, 100.0, 100.0) - p))*0.45
       + skin.shade*0.02*(1.2 + n.y);
}

// A night scope carries a faint lamp of its own, just above the eye. It only reaches what is close.
float scopeLamp(Skin skin, vec3 at, vec3 n, vec3 v){
  float reach = 2.2/(1.0 + dot(at, at)/sq(24.0))*turnedDown(at);
  if (reach < 0.04) return 0.0;
  vec3 to = uUp.xyz/length(uUp.xyz)*4.0 + uRight.xyz/length(uRight.xyz)*3.0 - at;
  return lit(skin, n, v, normalize(to))*reach;
}

// Light from every lantern nearby, which mostly comes from one side.
float neighbours(Skin skin, vec3 n, vec3 v, vec4 light){
  float focus = length(light.xyz);
  vec3 from = light.xyz/max(focus, 1e-3);
  float soft = mix(1.0, max(dot(n, from)*0.75 + 0.25, 0.0)*2.0, focus);
  float glint = pow(max(dot(reflect(-v, n), from), 0.0), 12.0)*focus*skin.shine*2.5;
  return light.w*(soft*skin.shade + glint)*1.6;
}
`,tr=`// Everything about a firefly that is the same for its whole body, worked out once a frame.
layout(location = 0) out vec4 oPlace;   // xyz, w = half its length
layout(location = 1) out vec4 oTurn;    // which way it faces, as a quaternion
layout(location = 2) out vec4 oLight;   // which way the light of other lanterns comes from, w = how bright
layout(location = 3) out vec4 oAir;     // how much lamp gets here, its own lantern, and the air in front: clearness, light
uniform sampler2D uPlaces;
uniform sampler2D uPlacesBefore;
uniform sampler2D uPaces;
uniform sampler2D uPacesBefore;
uniform sampler2D uMoods;

vec4 quaternion(mat3 m){
  vec4 q = vec4(m[1][2] - m[2][1], m[2][0] - m[0][2], m[0][1] - m[1][0], 0.0);
  float trace = m[0][0] + m[1][1] + m[2][2];
  if (trace > 0.0) return normalize(vec4(q.xyz, trace + 1.0));
  if (m[0][0] > m[1][1] && m[0][0] > m[2][2])
    return normalize(vec4(1.0 + m[0][0] - m[1][1] - m[2][2], m[1][0] + m[0][1], m[2][0] + m[0][2], q.x));
  if (m[1][1] > m[2][2])
    return normalize(vec4(m[1][0] + m[0][1], 1.0 + m[1][1] - m[0][0] - m[2][2], m[2][1] + m[1][2], q.y));
  return normalize(vec4(m[2][0] + m[0][2], m[2][1] + m[1][2], 1.0 + m[2][2] - m[0][0] - m[1][1], q.z));
}

vec4 heading(vec3 pace, vec3 before, float seed){
  vec3 wander = sin(uTime*vec3(1.1, 1.3, 0.9)*(0.7 + 0.6*seed) + seed*vec3(91.0, 57.0, 73.0));
  vec3 forward = normalize(pace + wander*0.035 + vec3(0.0, 0.0, 1e-5));
  vec3 side = cross(vec3(0.0, 1.0, 0.0), forward);
  side = normalize(side + vec3(1e-4, 0.0, 0.0));
  // Leans into turns, as anything that flies must.
  float turning = dot(pace - before, side)/max(length(pace), 0.05);
  float lean = clamp(-turning*45.0, -1.0, 1.0) + wander.x*0.18;
  vec3 up = cross(forward, side);
  vec3 leaning = side*cos(lean) + up*sin(lean);
  return quaternion(mat3(leaning, cross(forward, leaning), forward));
}

void main(){
  ivec2 at = ivec2(gl_FragCoord.xy);
  float seed = hash(uint(whoAt(gl_FragCoord.xy)));
  vec4 place = texelFetch(uPlaces, at, 0);
  vec3 p = mix(texelFetch(uPlacesBefore, at, 0).xyz, place.xyz, uRight.w);
  p.y += 0.35*sin(uTime*(2.0 + 1.5*seed) + seed*400.0);
  oPlace = vec4(p, lengthOf(place.w));
  oTurn = heading(texelFetch(uPaces, at, 0).xyz, texelFetch(uPacesBefore, at, 0).xyz, seed);

  vec2 e = vec2(CELL*0.75, 0.0);
  vec4 here = readGrid(uGlow, p);
  vec3 slope = vec3(readGrid(uGlow, p + e.xyy).r - readGrid(uGlow, p - e.xyy).r,
                    readGrid(uGlow, p + e.yxy).r - readGrid(uGlow, p - e.yxy).r,
                    readGrid(uGlow, p + e.yyx).r - readGrid(uGlow, p - e.yyx).r);
  oLight = vec4(slope/(length(slope) + here.r*0.25 + 1e-4), here.r);

  vec3 ray = p - uEye.xyz;
  float far = length(ray);
  vec3 air = airBetween(uEye.xyz, ray/far, 0.0, far, 12);
  vec2 mood = texelFetch(uMoods, at, 0).xy;
  oAir = vec4(here.b*lampAt(p), flashAt(mood.x) + 0.35*mood.y, air.z, air.x + air.y);
}
`,nr=`// The green scope, at full display resolution. Replaces the original's page filter and overlays.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform sampler2D uAfterglow;
uniform float uDot;        // display pixels in one page pixel

// A little sharpening makes up for stretching the scene to the display.
vec2 sharpened(vec2 uv){
  vec2 px = 1.0/vec2(textureSize(uScene, 0));
  vec2 middle = texture(uScene, uv).rg;
  vec2 around = texture(uScene, uv + vec2(px.x, 0.0)).rg + texture(uScene, uv - vec2(px.x, 0.0)).rg
              + texture(uScene, uv + vec2(0.0, px.y)).rg + texture(uScene, uv - vec2(0.0, px.y)).rg;
  return max(middle + clamp((middle - around*0.25)*0.55, -0.15, 0.15), 0.0);
}

// The original's filter gave black, green, then white with a touch of cyan. Lantern light leans
// to lime on the way, and lamp light to jade.
vec3 phosphor(float x, float warmth){
  vec3 green = vec3(0.0, smoothstep(0.0, 0.62, x), 0.10*x);
  green += mix(vec3(0.0, -0.04, 0.42), vec3(0.62, 0.0, 0.0), smoothstep(0.15, 0.75, warmth))*x*x;
  return mix(green, vec3(0.86, 1.0, 0.92), smoothstep(0.66, 1.0, x));
}

// The dark round edge of the tube. Dimming the light, not the finished colour, keeps whites from going grey.
float edges(vec2 page, vec2 size){
  float round_ = length((vUv - 0.5)*2.0)/1.41421;
  vec2 toEdge = min(page, size - page);
  return (1.0 - 0.3*smoothstep(0.54, 0.76, round_) - 0.55*smoothstep(0.76, 1.0, round_))
       * mix(0.5, 1.0, smoothstep(-40.0, 130.0, min(toEdge.x, toEdge.y)));
}

void main(){
  vec2 size = 1.0/vec2(dFdx(vUv.x), dFdy(vUv.y))/uDot;   // of the page
  vec2 page = vec2(vUv.x, 1.0 - vUv.y)*size;

  vec2 light = sharpened(vUv) + texture(uBloom, vUv).rg*0.30 + texture(uAfterglow, vUv).rg*0.12;
  float flicker = 0.675 + 0.225*sin(uTime*TAU/3.6 + 1.2) + 0.05*sin(uTime*TAU/0.9);
  light.r += 0.012*flicker*fall(0.0, 0.62, length((vUv - vec2(0.5, 0.54))*vec2(1.0, size.y/size.x)));

  float x = 1.0 - exp(-light.r*1.25);
  x = mix(x, smoothstep(0.0, 1.0, x), 0.65);   // deeper shadows, brighter lights
  x *= edges(page, size);
  vec3 colour = phosphor(x, clamp(light.g/max(light.r, 1e-4), 0.0, 1.0));

  // One dark line in every three, sliding down as before.
  float line = fract((page.y - uTime*240.0/7.0)/3.0)*3.0;
  float soft = 0.6/uDot;
  float dark = smoothstep(2.0 - soft, 2.0 + soft, line)*fall(3.0 - soft, 3.0 + soft, line);
  colour = mix(colour, vec3(0.0, 0.10, 0.03)*x, dark*0.34);

  colour += (hash(uint(gl_FragCoord.x) + uint(gl_FragCoord.y)*8192u + uint(uTime*60.0)*77777u) - 0.5)*0.016*(0.3 + x);
  fragColor = vec4(colour, 1.0);
}
`,rr=`// Parts too small on screen to need more than the light at their corners.
in vec3 vLook;
in vec2 vUv;
flat in int vPart;
out vec4 fragColor;
uniform sampler2D uWing;
void main(){
  vec2 wing = vPart == WING ? texture(uWing, vUv.yx).rg : vec2(0.3, 1.0);
  fragColor = vec4(vLook.xy, 0.0, vLook.z)*wing.g*(0.7 + wing.r);
}
`,ir=`// What a firefly is made of. FINE is set for the full model, which is seen close up.
struct Look {       // the same for a whole part of one firefly
  int part;
  vec3 skin;        // shade, seed, length on screen in pixels
  vec4 light;       // from pose.frag.glsl, as is the next
  vec4 air;
};

const float LANTERN_STARTS = 0.66;   // along the body


#ifdef FINE
// Tilts the surface by a height drawn on it, without needing to know which way its uv runs.
vec3 embossed(vec3 at, vec3 n, float height){
  vec3 across = dFdx(at), down = dFdy(at);
  vec3 r1 = cross(down, n), r2 = cross(n, across);
  float area = dot(across, r1);
  vec3 slope = sign(area)*(dFdx(height)*r1 + dFdy(height)*r2);
  return normalize(max(abs(area), 1e-9)*n - slope);
}
float pits(vec2 p){
  vec2 cell = floor(p), f = fract(p) - 0.5;
  float r = hash(uint(cell.x*57.0 + cell.y*131.0 + 9000.0));
  return fall(0.12, 0.32, length(f + (r - 0.5)*0.35));
}
#endif
// x = how bright a point of the solid parts looks from the eye, y = how much of that is from lanterns
vec2 solidLook(Look look, vec3 at, vec3 n, vec2 uv){
  vec3 v = -normalize(at);
  n = normalize(n);
  if (dot(n, v) < 0.0) n = -n;
  float tone = look.skin.x, height = 0.0, glow = 0.0;
  Skin skin = Skin(0.10 + 0.16*tone, 0.30 + 0.35*tone, 0.34);

  if (look.part == BODY){
    float bands = 0.5 + 0.5*cos(uv.y*TAU*9.0);
    float tail = smoothstep(LANTERN_STARTS - 0.02, LANTERN_STARTS + 0.03, uv.y);
    skin.shade *= mix(0.55, 1.5, bands*0.5 + tail*0.5);
    skin.shine *= 0.7;
    glow = tail*(0.35 + 0.65*bands)*fall(0.9, 1.0, uv.y);
    height = bands*0.022;
#ifdef FINE
    // Short hairs on the chest, and pores in the lantern.
    height += 0.010*pits(uv*vec2(46.0, 60.0));
    glow *= 0.8 + 0.4*pits(uv*vec2(34.0, 48.0));
#endif
  } else if (look.part == SHIELD){
    float rim = smoothstep(0.80, 0.97, abs(cos(uv.x*TAU)));
    float mark = fall(0.35, 0.55, length(vec2(cos(uv.x*TAU)*1.2, (uv.y - 0.5)*2.4)));
    skin.shade *= mix(1.5, 0.35, mark) + rim*1.6;
    skin.rough = 0.28;
  } else if (look.part == CASE){
    float edge = smoothstep(0.42, 0.49, abs(uv.x - 0.5));
    skin.shade = mix(skin.shade*0.7, 0.42, edge);
    skin.shine += 0.22;
#ifdef FINE
    height = 0.020*sq(sin(uv.x*TAU*3.0)) - 0.012*pits(uv*vec2(18.0, 38.0));
#endif
  } else if (look.part == EYE){
    skin = Skin(0.02, 0.75, 0.22);
#ifdef FINE
    vec2 lens = uv*vec2(26.0, 17.0);
    lens.x += 0.5*mod(floor(lens.y), 2.0);
    height = 0.007*fall(0.1, 0.5, length(fract(lens) - 0.5));
#endif
  }
#ifdef FINE
  // Too small to see from here, detail would only sparkle.
  n = embossed(at, n, height*smoothstep(40.0, 140.0, look.skin.z));
  if (dot(n, v) < 0.02) n = normalize(n + v*(0.04 - dot(n, v)));
#endif

  float cool = lamps(skin, at + uEye.xyz, n, v, look.air.x*turnedDown(at)) + scopeLamp(skin, at, n, v);
  float own = glow*(0.05 + look.air.y*7.0)*(0.55 + 0.45*max(dot(n, v), 0.0));
  // Its own lantern also lights its legs, its wing cases and the back of its neck.
  float spill = look.part == BODY ? 0.0 : look.air.y*0.35*skin.shade;
  float warm = neighbours(skin, n, v, look.light) + own + spill;
  return vec2(cool + warm, warm)*look.air.z + look.air.w*vec2(1.0, 0.4);
}

// A see-through wing: the same two numbers, then how much it hides of what is behind it.
vec3 wingLook(Look look, vec3 at, vec3 n, vec2 uv, float veins){
  vec3 v = -normalize(at);
  n = normalize(n);
  if (dot(n, v) < 0.0) n = -n;
  // A film this thin mirrors some shades and not others, depending on the angle.
  float facing = dot(n, v);
  float film = 0.5 + 0.5*cos(TAU*(1.2 + uv.x*1.4 + uv.y*0.9 + look.skin.y)*(0.6 + facing));
  Skin skin = Skin(mix(0.05, 0.22, veins), mix(0.10 + 0.25*film, 0.3, veins), 0.38);
  vec3 p = at + uEye.xyz;
  float cool = lamps(skin, p, n, v, look.air.x*turnedDown(at)) + scopeLamp(skin, at, n, v);
  // Lamp light shining through from behind.
  cool += max(dot(-n, normalize(-p)), 0.0)*look.air.x*turnedDown(at)*(0.35 - 0.2*veins);
  float warm = neighbours(skin, n, v, look.light) + look.air.y*0.30*fall(0.0, 0.9, uv.y)*(0.3 + veins);
  float cover = mix(0.10 + 0.20*pow(max(1.0 - facing, 0.0), 3.0), 0.75, veins);
  return vec3(vec2(cool + warm, warm)*look.air.z + look.air.w*cover*vec2(1.0, 0.4), cover);
}
`,ar=`in vec3 vAt;
in vec3 vNormal;
in vec2 vUv;
flat in int vPart;
flat in vec3 vSkin;
flat in vec4 vLight;
flat in vec4 vAir;
out vec4 fragColor;
uniform sampler2D uWing;     // r = veins, g = where there is any wing
void main(){
  vec2 wing = texture(uWing, vUv.yx).rg;
  vec3 look = wingLook(Look(vPart, vSkin, vLight, vAir), vAt, vNormal, vUv, wing.r)*wing.g;
  fragColor = vec4(look.xy, 0.0, look.z);
}
`,or=`flat in vec2 vMiddle;
flat in vec2 vAmount;
out vec4 fragColor;
void main(){
  vec2 off = abs(gl_FragCoord.xy - vMiddle);
  vec2 share = mix(0.5*max(1.5 - off, 0.0)*max(1.5 - off, 0.0), 0.75 - off*off, lessThan(off, vec2(0.5)));
  fragColor = vec4(vAmount*share.x*share.y, 0.0, 0.0);
}
`,sr=`// Drops every firefly into the light grid, spread smoothly over 3 x 3 x 3 cells. Each is drawn
// three times, once for each slice it reaches.
uniform sampler2D uPlaces;
uniform sampler2D uMoods;
flat out vec2 vMiddle;
flat out vec2 vAmount;   // light, then how much of a firefly
void main(){
  ivec2 at = seat(gl_VertexID);
  vec4 place = texelFetch(uPlaces, at, 0);
  float flash = flashAt(texelFetch(uMoods, at, 0).x);
  vec3 cell = cellsAt(place.xyz);
  int slice = int(cell.z) + gl_InstanceID - 1;
  float off = abs(cell.z - float(slice) - 0.5);
  float share = off < 0.5 ? 0.75 - off*off : 0.5*sq(max(1.5 - off, 0.0));
  vMiddle = sliceCorner(slice) + cell.xy;
  vAmount = vec2(flash, 1.0)*share*sq(lengthOf(place.w));
  vec2 size = vec2(GRID*GRID_ACROSS, GRID*(GRID/GRID_ACROSS));
  gl_Position = vec4((floor(vMiddle) + 0.5)/size*2.0 - 1.0, 0.0, 1.0);
  gl_PointSize = 3.0;
}
`,cr=`// One step of flight, for every firefly. The first half is the original's formula, number for number.
layout(location = 0) out vec4 oPlace;   // xyz, w = size
layout(location = 1) out vec4 oPace;    // xyz, in units a step
layout(location = 2) out vec4 oMood;    // x = the lantern's clock, y = alarm
uniform sampler2D uPlaces;
uniform sampler2D uPaces;
uniform sampler2D uMoods;
uniform sampler2D uGlow;
uniform float uSwirl;

const float TOP_PACE = 0.25;
const float FLASH_STEPS = 230.0;     // between one flash and the next, for a firefly on its own

void main(){
  ivec2 at = ivec2(gl_FragCoord.xy);
  uint who = uint(whoAt(gl_FragCoord.xy));
  vec4 place = texelFetch(uPlaces, at, 0);
  vec3 p = place.xyz, pace = texelFetch(uPaces, at, 0).xyz;
  vec2 mood = texelFetch(uMoods, at, 0).xy;
  float size = place.w;

  pace += size*0.75*noiseGradient(p*0.01, uSwirl)*0.0025;
  float far = length(p);
  pace -= size*smoothstep(150.0, 250.0, far)*p/max(far, 0.001);

  // Flight from a click, just as its ring of alarm passes.
  float startled = 0.0;
  for (int i = 0; i < ALARMS; i++){
    if (uAlarms[i].w < 0.0) continue;
    vec3 away = p - uAlarms[i].xyz;
    float off = length(away), ring = uAlarms[i].w*ALARM_PACE;
    float hit = fall(0.0, 9.0, abs(off - ring))*exp(-off/110.0);
    startled = max(startled, hit);
    pace += away/max(off, 0.001)*hit*0.35;
  }
  float alarm = max(mood.y*0.975, startled);
  float top = TOP_PACE*(1.0 + 5.0*alarm);
  pace = clamp(pace, -top, top);

  // A flash nearby hurries the clock along, so neighbours fall into step. One that has just
  // fired does not see it, or a flash would go round and round.
  float clock = mood.x;
  float seen = readGrid(uGlow, p).r;
  float rate = (0.75 + 0.5*hash(who*3u + 1u))/FLASH_STEPS;
  clock += rate*(1.0 + 7.0*smoothstep(0.35, 0.6, clock)*seen/(seen + 1.2));
  if (startled > 0.25 && clock > 0.12) clock = 1.0;
  if (clock >= 1.0) clock = 0.0;

  oPlace = vec4(p + pace, size);
  oPace = vec4(pace, 0.0);
  oMood = vec4(clock, alarm, 0.0, 0.0);
}
`,lr=`// Lets light seep one cell further through the swarm. Repeated every step, this settles into
// how light really spreads through a cloud: far in the open, hardly at all in a crowd.
out vec4 fragColor;      // r = light from lanterns, g = how crowded, b = how much of the lamp gets here
uniform sampler2D uCrowd;
uniform sampler2D uGlow;

const float KEPT = 0.965;       // of the light, from one cell to the next
const float CROWD_DIMS = 0.004;
const float CROWD_SHADES = 0.022;

float lightIn(ivec3 cell){
  if (any(lessThan(cell, ivec3(0))) || any(greaterThanEqual(cell, ivec3(GRID)))) return 0.0;
  return texelFetch(uGlow, ivec2(sliceCorner(cell.z)) + cell.xy, 0).r;
}

void main(){
  ivec2 pixel = ivec2(gl_FragCoord.xy);
  ivec3 cell = ivec3(pixel % GRID, pixel.x/GRID + pixel.y/GRID*GRID_ACROSS);
  vec2 crowd = texelFetch(uCrowd, pixel, 0).rg;

  float around = lightIn(cell + ivec3(1, 0, 0)) + lightIn(cell - ivec3(1, 0, 0))
               + lightIn(cell + ivec3(0, 1, 0)) + lightIn(cell - ivec3(0, 1, 0))
               + lightIn(cell + ivec3(0, 0, 1)) + lightIn(cell - ivec3(0, 0, 1));
  float light = crowd.r*0.05 + around/6.0*KEPT/(1.0 + crowd.g*CROWD_DIMS);

  // The lamp's light comes from one cell nearer the middle, less what the crowd here takes.
  vec3 p = ((vec3(cell) + 0.5)/float(GRID) - 0.5)*2.0*GRID_HALF;
  float out_ = length(p);
  float lamp = out_ < CELL*1.5 ? 1.0 : readGrid(uGlow, p - p/out_*CELL).b*exp(-crowd.g*CROWD_SHADES);

  fragColor = vec4(light, crowd.g, lamp, 0.0);
}
`,ur=`// The noise that steers the swarm: psrdnoise3, version 2021-12-02, as used by threejs-toys.
// Cut down to the parts this piece needs: no tiling, and only the gradient is returned.
//
// Copyright (c) 2021 Stefan Gustavson and Ian McEwan.
//
// Permission is hereby granted, free of charge, to any person obtaining a\r
// copy of this software and associated documentation files (the "Software"),\r
// to deal in the Software without restriction, including without limitation\r
// the rights to use, copy, modify, merge, publish, distribute, sublicense,\r
// and/or sell copies of the Software, and to permit persons to whom the\r
// Software is furnished to do so, subject to the following conditions:\r
//\r
// The above copyright notice and this permission notice shall be included\r
// in all copies or substantial portions of the Software.\r
//\r
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\r
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\r
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL\r
// THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\r
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\r
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER\r
// DEALINGS IN THE SOFTWARE.\r
vec4 permute(vec4 x){
  vec4 xm = mod(x, 289.0);
  return mod((xm*34.0 + 10.0)*xm, 289.0);
}

// \`swirl\` turns the pattern's gradients, which makes it churn in place.
vec3 noiseGradient(vec3 x, float swirl){
  const mat3 M = mat3(0.0, 1.0, 1.0, 1.0, 0.0, 1.0, 1.0, 1.0, 0.0);
  const mat3 Mi = mat3(-0.5, 0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5, -0.5);

  // The four corners of the tetrahedron that x is in.
  vec3 uvw = M*x;
  vec3 i0 = floor(uvw), f0 = fract(uvw);
  vec3 g_ = step(f0.xyx, f0.yzz), l_ = 1.0 - g_;
  vec3 g = vec3(l_.z, g_.xy), l = vec3(l_.xy, g_.z);
  vec3 i1 = i0 + min(g, l), i2 = i0 + max(g, l), i3 = i0 + 1.0;
  vec3 x0 = x - Mi*i0, x1 = x - Mi*i1, x2 = x - Mi*i2, x3 = x - Mi*i3;

  vec4 hash = permute(permute(permute(
      vec4(i0.z, i1.z, i2.z, i3.z)) + vec4(i0.y, i1.y, i2.y, i3.y)) + vec4(i0.x, i1.x, i2.x, i3.x));

  // A direction for each corner, turned about an axis of its own.
  vec4 theta = hash*3.883222077, sz = hash*-0.006920415 + 0.996539792, psi = hash*0.108705628;
  vec4 Ct = cos(theta), St = sin(theta), Cp = cos(psi), Sp = sin(psi);
  vec4 across = sqrt(1.0 - sz*sz);
  vec4 px = Ct*across, py = St*across;
  vec4 Ctp = St*Sp - Ct*Cp;
  vec4 qx = mix(Ctp*St, Sp, sz), qy = mix(-Ctp*Ct, Cp, sz), qz = -(py*Cp + px*Sp);
  float Ca = cos(swirl), Sa = sin(swirl);
  vec4 gx = Ca*px + Sa*qx, gy = Ca*py + Sa*qy, gz = Ca*sz + Sa*qz;
  vec3 g0 = vec3(gx.x, gy.x, gz.x), g1 = vec3(gx.y, gy.y, gz.y);
  vec3 g2 = vec3(gx.z, gy.z, gz.z), g3 = vec3(gx.w, gy.w, gz.w);

  vec4 w = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  vec4 w2 = w*w, w3 = w2*w;
  vec4 dw = -6.0*w2*vec4(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));
  return 39.5*(w3.x*g0 + dw.x*x0 + w3.y*g1 + dw.y*x1 + w3.z*g2 + dw.z*x2 + w3.w*g3 + dw.w*x3);
}
`,{SIDE:H,GRID:U,GRID_ACROSS:W}=P,dr=.4/60,ei=class{draw;startingPlaces=function(){let e=new Float32Array(F*4),t=()=>Math.random()-.5;for(let n=0;n<e.length;n+=4){let[r,i,a]=[t(),t(),t()],o=t()*2*150/(Math.hypot(r,i,a)||1);e.set([r*o,i*o,a*o,.1+Math.random()*.9],n)}return e}();flight;glow;crowd;programs;swirl=0;constructor(e){this.draw=e;let{gl:t}=e,n=new Float32Array(F*4),r=Float32Array.from({length:F*4},(e,t)=>t%4==0?Math.random():0),i={w:U*W,h:U*U/W};this.flight=new l(()=>o(t,[`RGBA32F`,`RGBA32F`,`RGBA16F`],{w:H,h:H},[this.startingPlaces,n,r])),this.glow=new l(()=>o(t,[`RGBA16F`],i)),this.crowd=o(t,[`RG16F`],i),this.programs={fly:e.pass(ur+cr),crowd:a(t,sr,or),glow:e.pass(lr)}}get images(){let[e,t,n]=this.flight.latest.images,[r,i]=this.flight.previous.images;return{uPlaces:e,uPaces:t,uMoods:n,uPlacesBefore:r,uPacesBefore:i,uGlow:this.glow.latest.images[0]}}get latest(){return this.flight.latest}step(){let{draw:e,programs:t,flight:n,glow:r,crowd:i}=this;this.swirl=(this.swirl+dr)%(2*Math.PI);let{uGlow:a}=this.images;n.advance((n,{images:[r,i,o]})=>e.fill(t.fly,n,{uPlaces:r,uPaces:i,uMoods:o,uGlow:a},{uSwirl:this.swirl})),this.gather(i),r.advance((n,{images:r})=>e.fill(t.glow,n,{uCrowd:i.images[0],uGlow:r[0]}))}gather(e){let{draw:t,draw:{gl:n},programs:r}=this,{uPlaces:i,uMoods:a}=this.images;n.bindFramebuffer(n.FRAMEBUFFER,e.fb),n.viewport(0,0,e.w,e.h),n.clear(n.COLOR_BUFFER_BIT),t.blended(()=>t.points(r.crowd,F,3,{uPlaces:i,uMoods:a}))}},G=512,K=256,q=[{leaves:.22,reaches:.1,end:.97},{leaves:.25,reaches:.24,end:.97},{leaves:.28,reaches:.42,end:.95},{leaves:.32,reaches:.63,end:.88},{leaves:.36,reaches:.84,end:.72},{leaves:.4,reaches:.96,end:.46}];function J(e){e.beginPath(),e.moveTo(0,K*.2),e.bezierCurveTo(G*.3,K*.02,G*.75,K*.01,G*.93,K*.16),e.bezierCurveTo(G*1.02,K*.3,G*.98,K*.62,G*.8,K*.8),e.bezierCurveTo(G*.58,K*1.02,G*.2,K*1.04,G*.1,K*.74),e.bezierCurveTo(G*.05,K*.58,G*.03,K*.46,0,K*.4),e.closePath()}function Y({leaves:e,reaches:t,end:n},r){return[r*n*G,(e+(t-e)*r**1.35+.02*Math.sin(r*7+t*9))*K]}var ti=6,ni=6,ri=.8,ii=.16,X=52,ai=60,oi=2.9,si=class{gl;draw;swarm;casting;poses;meshes;wing;passes;canvases=null;owed=1;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,X*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW);let t=this.draw=new ot(e);this.swarm=new ei(t),this.casting=new it(e,this.swarm.startingPlaces),this.poses=o(e,[`RGBA32F`,`RGBA16F`,`RGBA16F`,`RGBA16F`],{w:P.SIDE,h:P.SIDE}),this.meshes=st.map(rn).map((t,n)=>new an(e,t,this.casting.roles[n].who.byteLength)),this.wing=function(e){let t=document.createElement(`canvas`);t.width=G,t.height=K;let n=t.getContext(`2d`);if(!n)throw Error(`Could not draw the wing`);n.fillStyle=`#000`,n.fillRect(0,0,G,K),J(n),n.fillStyle=`#0f0`,n.fill(),n.clip(),n.globalCompositeOperation=`lighter`,function(e){e.strokeStyle=`#f00`,e.lineCap=`round`;let t=(t,n)=>{e.lineWidth=n,e.beginPath();for(let[n,r]of t)e.lineTo(n,r);e.stroke()},n=Array.from({length:25},(e,t)=>t/24);for(let e of q)t(n.map(t=>Y(e,t)),4.5);q.slice(1).forEach((e,n)=>{for(let r=1;r<=9;r++){let i=(r+n%2*.45)/10.2;t([Y(q[n],i),Y(e,Math.min(i+.03,1))],2.2)}}),J(e),e.lineWidth=8,e.stroke()}(n);let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RG8,e.RG,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r}(e);let n=er+ir;this.passes={pose:t.pass(z+tr),haze:t.pass(z+dn),backdrop:t.pass(sn),closeUp:a(e,V,`#define FINE
${n}${B}`),plain:a(e,V,n+B),wing:a(e,V,n+ar),speck:a(e,`#define SPECK
${n}${V}`,rr),halo:a(e,un,ln),bloom:t.pass(cn),afterglow:t.pass(on),present:t.pass(nr)}}resize(e,t,n){let r={w:Math.max(1,Math.round(e*n)),h:Math.max(1,Math.round(t*n))},i=this.canvases?.scene;(i?.w!==r.w||i.h!==r.h)&&(this.canvases&&li(this.gl,this.canvases),this.canvases=function(e,t){let n=n=>o(e,[`RG16F`],ci(t,n));return{smooth:new d(e,t),scene:n(1),haze:n(ti),bright:n(2),bloom:Array.from({length:ni},(e,t)=>n(2**(t+2))),afterglow:new l(()=>n(2))}}(this.gl,r))}render(e,t,n){let{canvases:r,swarm:i,casting:a}=this;if(!r)return;this.owed=Math.min(this.owed+e.elapsed*ai,oi);let o=Math.floor(this.owed);this.owed-=o;let s=r.scene.h/2/Math.hypot(...e.view.up);this.writeFrameBlock(e,s);for(let e=0;e<o;e++)i.step();a.follow(i.latest),a.choose(e.view,s,t),this.draw.fill(this.passes.pose,this.poses,i.images),this.drawScene(r),this.drawLight(r,e.elapsed),this.draw.fill(this.passes.present,null,{uScene:r.scene.images[0],uBloom:r.bloom[0].images[0],uAfterglow:r.afterglow.latest.images[0]},{uDot:n})}writeFrameBlock({view:e,seconds:t,alarms:n,shades:r},i){let{eye:a,forward:o,right:s,up:c}=e;this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,new Float32Array([...ie(e),...a,t,...o,i,...s,this.owed,...c,0,...Array.from({length:P.ALARMS},(e,t)=>n[t]?[...n[t].place,n[t].age]:[0,0,0,-1]).flat(),...r,0,0]))}drawScene({smooth:e,scene:t,haze:n}){let{gl:r,draw:i,passes:a,meshes:o,casting:{roles:s}}=this,[c,l,u,d]=this.poses.images,f={uPlace:c,uTurn:l,uLight:u,uAir:d,uWing:this.wing},p=[a.closeUp,a.plain,a.speck],m=[a.wing,a.speck,a.speck];i.fill(a.haze,n,{uGlow:this.swarm.images.uGlow}),o.forEach((e,t)=>e.cast(s[t])),e.begin(),i.cover(a.backdrop,{uHaze:n.images[0]}),r.enable(r.DEPTH_TEST),o.forEach((e,t)=>{i.use(p[t],f,{},e.vertices),e.drawSolids()}),r.depthMask(!1),i.blended(()=>{o.forEach((e,t)=>{i.use(m[t],f,{},e.vertices),e.drawWings()}),i.points(a.halo,F,1,f)}),r.depthMask(!0),r.disable(r.DEPTH_TEST),e.resolve(t)}drawLight({scene:e,bright:t,bloom:n,afterglow:r},i){let{draw:a,passes:o}=this,s=(e,t,n,r)=>a.fill(o.bloom,t,{uSource:e.images[0]},{uExtract:n,uGain:r});s(e,t,1,1),r.advance((e,n)=>a.fill(o.afterglow,e,{uBright:t.images[0],uAfterglow:n.images[0]},{uFade:Math.exp(-i/ii)})),n.forEach((e,r)=>s(r===0?t:n[r-1],e,0,1)),a.blended(()=>{for(let e=n.length-1;e>0;e--)s(n[e],n[e-1],0,ri)})}},ci=({w:e,h:t},n)=>({w:Math.max(1,Math.ceil(e/n)),h:Math.max(1,Math.ceil(t/n))});function li(e,{smooth:t,scene:n,haze:r,bright:i,bloom:a,afterglow:o}){t.delete(),c(e,n,r,i,...a,o.latest,o.previous)}function ui(e,t,n){let r=new de,i=[],a=Z(),o=a,s=0,c=performance.now(),l=new re(e,(t,n)=>{i=[{place:ae(l.view(e.width/e.height),t,n),age:0},...i].slice(0,P.ALARMS),o=Z()}),u=()=>{if(t.isContextLost())return;let d=performance.now(),f=d-c,p=Math.min(f,50)/1e3;c=d,s=(s+p)%3600,r.record(f),l.advance(p),i=i.map(({place:e,age:t})=>({place:e,age:t+p})).filter(({age:e})=>e<5);let m=1-Math.exp(-4*p);a=[a[0]+(o[0]-a[0])*m,a[1]+(o[1]-a[1])*m];let h=function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));return e.width!==i&&(e.width=i),e.height!==a&&(e.height=a),r}(e);n.resize(e.width,e.height,r.sceneScale(e.width,e.height));let g=l.view(e.width/e.height);n.render({seconds:s,elapsed:p,view:g,alarms:i,shades:a},r.detail,h),requestAnimationFrame(u)};u()}var Z=()=>[Math.random(),Math.random()];function Q(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var n=document.getElementById(`canvas`);if(!(n instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)Q(`This piece needs WebGL2 with floating-point images.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{ui(e,t,new si(t))}catch(e){if(t.isContextLost())return;console.error(e),Q(`This graphics chip could not run the piece.`)}}})(n);