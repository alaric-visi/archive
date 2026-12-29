(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var N={KNOT_LIGHTS:24,SLABS:16,CLASPS:12},J={RIBBON_HALF_WIDTH:.112,RACE_RADIUS:4.3,NEAR:1,FAR:30},$={STRAND:0,STEEL:1,LAMP:2,PLATE:3,BALL:4,CABLE:5,RAIL:6,CORE:7,GEM:8},r=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
${Object.entries({...N,...$}).map(([e,t])=>`const int ${e} = ${t};`).join(`
`)}
${Object.entries(J).map(([e,t])=>`const float ${e} = float(${t});`).join(`
`)}
// Shared by every shader, after the numbers from shared.ts.
// The block's layout must match writeFrameBlock() in renderer.ts.
layout(std140) uniform Frame {
  mat4 uToScreen;
  mat4 uToShadow;
  vec4 uEye;        // xyz, w = seconds
  vec4 uForward;    // xyz, w = pixels that one unit covers, one unit from the eye
  vec4 uRight;      // from the middle of the picture to its right edge, one unit from the eye
  vec4 uUp;         // the same, to its top edge
  vec4 uKey;        // towards the lamp
  vec4 uFold;       // the original's fold: how far to shift in x, y and z, and the offset
  vec4 uTint;       // the fold's strength, hue, spread of hue, and brightness
  vec4 uLamps[KNOT_LIGHTS];   // points along the knot, w = how bright
};
#define uTime uEye.w

const float TAU = 6.28318531;

float sq(float x){ return x*x; }
// 1 up to \`from\`, easing down to 0 at \`to\`. (smoothstep itself is undefined when its edges run backwards.)
float fall(float from, float to, float x){ return 1.0 - smoothstep(from, to, x); }
float hash(uint n){
  n = (n ^ 61u) ^ (n >> 16);
  n *= 9u; n ^= n >> 4; n *= 0x27d4eb2du; n ^= n >> 15;
  return float(n & 0xffffffu)/16777216.0;
}
// An even scatter over neighbouring pixels, for hiding steps.
float dither(vec2 pixel){ return fract(52.9829189*fract(dot(floor(pixel), vec2(0.06711056, 0.00583715)))); }

// Light is two numbers: how bright, and how much of that is warm.
vec2 light(float bright, float warmth){ return vec2(bright, bright*warmth); }

// How brightly the knot glows at a point along it, from 0 to 1 once round.
float glowAt(float part){
  float place = fract(part)*float(KNOT_LIGHTS);
  int i = int(place);
  return mix(uLamps[i % KNOT_LIGHTS].w, uLamps[(i + 1) % KNOT_LIGHTS].w, smoothstep(0.0, 1.0, place - float(i)));
}

#line 1
`;function i(e,t,n){let i=e.createShader(t);if(!i)throw Error(`Could not create shader`);if(e.shaderSource(i,r+n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(`Shader compile failed: ${e.getShaderInfoLog(i)}`);return i}function a(e,t,n){let r=[i(e,e.VERTEX_SHADER,t),i(e,e.FRAGMENT_SHADER,n)],a=e.createProgram();for(let t of r)e.attachShader(a,t);e.linkProgram(a);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(a,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(a)}`);let o=e.getUniformBlockIndex(a,`Frame`);o!==e.INVALID_INDEX&&e.uniformBlockBinding(a,o,0);let s={},c=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let t=0;t<c;t++){let n=e.getActiveUniform(a,t)?.name,r=n&&e.getUniformLocation(a,n);n&&r&&(s[n]=r)}return{handle:a,uniforms:s}}var o={light:{format:`RG16F`,point:`COLOR_ATTACHMENT0`,filter:`LINEAR`},depth:{format:`DEPTH_COMPONENT24`,point:`DEPTH_ATTACHMENT`,filter:`NEAREST`},shadow:{format:`DEPTH_COMPONENT16`,point:`DEPTH_ATTACHMENT`,filter:`LINEAR`}};function s(e,t,{w:n,h:r}){let{format:i,point:a,filter:s}=o[t],c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.texStorage2D(e.TEXTURE_2D,1,e[i],n,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e[s]),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e[s]),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t===`shadow`&&e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.framebufferTexture2D(e.FRAMEBUFFER,e[a],e.TEXTURE_2D,c,0),c}function c(e,t){let n=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,n);let r=t();return u(e),{fb:n,...r}}var l=(e,t)=>c(e,()=>({...t,light:s(e,`light`,t)}));function u(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}function d(e,...t){for(let{fb:n,light:r,depth:i}of t)e.deleteFramebuffer(n),e.deleteTexture(r??null),e.deleteTexture(i??null)}var f=4,ee=class{gl;size;fb;buffers;constructor(e,t){this.gl=e,this.size=t,this.fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.fb),this.buffers=[this.attach(e.COLOR_ATTACHMENT0,e.RG16F),this.attach(e.DEPTH_ATTACHMENT,e.DEPTH_COMPONENT24)],u(e)}attach(e,t){let{gl:n,size:{w:r,h:i}}=this,a=n.getInternalformatParameter(n.RENDERBUFFER,t,n.SAMPLES),o=Math.min(f,a[0]??0),s=n.createRenderbuffer();return n.bindRenderbuffer(n.RENDERBUFFER,s),n.renderbufferStorageMultisample(n.RENDERBUFFER,o,t,r,i),n.framebufferRenderbuffer(n.FRAMEBUFFER,e,n.RENDERBUFFER,s),s}begin(){let{gl:e,fb:t,size:{w:n,h:r}}=this;e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,n,r),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}resolve(e){let{gl:t,fb:n,size:{w:r,h:i}}=this;t.bindFramebuffer(t.READ_FRAMEBUFFER,n),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,e.fb),t.blitFramebuffer(0,0,r,i,0,0,r,i,t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT,t.NEAREST),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[t.COLOR_ATTACHMENT0,t.DEPTH_ATTACHMENT])}delete(){this.gl.deleteFramebuffer(this.fb);for(let e of this.buffers)this.gl.deleteRenderbuffer(e)}},te=155e4,ne=[1,.85,.7,.55,.42],re=21,ie=60,ae=8,oe=.92,se=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(te/(e*t)))*ne[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<ie))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=re?this.recover():(this.smoothWindows=0,this.step<ne.length-1?this.step++:(t>this.fullDetailMs*oe&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<ae||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},ce=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,le=class{gl;noCorners;constructor(e){this.gl=e,this.noCorners=e.createVertexArray()}pass(e){return a(this.gl,ce,e)}fill(e,t,n,r={}){let{gl:i}=this;i.bindFramebuffer(i.FRAMEBUFFER,t?.fb??null),i.viewport(0,0,t?.w??i.canvas.width,t?.h??i.canvas.height),this.use(e,n,r),i.drawArrays(i.TRIANGLES,0,3)}points(e,t,n){this.use(e,n),this.gl.drawArrays(this.gl.POINTS,0,t)}added(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),e(),t.disable(t.BLEND)}use({handle:e,uniforms:t},n,r={},i=this.noCorners){let{gl:a}=this;a.useProgram(e),a.bindVertexArray(i),Object.entries(n).forEach(([e,n],r)=>{a.activeTexture(a.TEXTURE0+r),a.bindTexture(a.TEXTURE_2D,n),a.uniform1i(t[e]??null,r)});for(let[e,n]of Object.entries(r))a.uniform1f(t[e]??null,n)}},p=Math.PI*2,m=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],h=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],g=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],_=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],v=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],y=(e,t,n)=>m(g(e,1-n),g(t,n)),b=e=>g(e,1/(Math.hypot(...e)||1)),x=([e,t,n],[r,i,a])=>m(m(g(e,r),g(t,i)),g(n,a));function ue([e,t,n]){let[r,i,a]=[Math.cos(e),Math.cos(t),Math.cos(n)],[o,s,c]=[Math.sin(e),Math.sin(t),Math.sin(n)];return[[i*a,r*c+o*s*a,o*c-r*s*a],[-i*c,r*a-o*s*c,o*a+r*s*c],[s,-o*i,r*i]]}var de=(e,t)=>Array.from({length:t+1},(n,r)=>{let i=r/t*p,[a,o]=[Math.cos(i),Math.sin(i)];return[a*e,o*e,a,o,i]}),et={at:[0,0,0],axes:[[1,0,0],[0,1,0],[0,0,1]],length:0},S=36,tt=32767,C=class{corners=[];indices=[];sweep(e,t,n){let r=this.corners.length;for(let{at:r,axes:i,length:a,widen:o=1,open:s}of e)for(let[e,c,l,u,d=e]of t)this.corner(n,{point:m(r,x(i,[e*o,c,0])),normal:x(i,[l,u,0]),axis:i[2],pattern:[a,d],open:s});return this.grid(r,e.length,t.length)}solid(e,{at:t,axes:n,length:r,open:i},a){for(let{normal:o,corners:s}of e){let e=this.corners.length,c=x(n,o);for(let e of s)this.corner(a,{point:m(t,x(n,e)),normal:c,axis:n[2],pattern:[r+e[2],e[0]],open:i});for(let t=2;t<s.length;t++)this.triangle(e,e+t-1,e+t)}return this}ball({at:e,axes:t,length:n},r,i,a=10){let o=this.corners.length,s=a*2;for(let o=0;o<=a;o++)for(let c=0;c<=s;c++){let[l,u]=[o/a*Math.PI,c/s*p],d=x(t,[Math.sin(l)*Math.cos(u),Math.cos(l),Math.sin(l)*Math.sin(u)]);this.corner(i,{point:m(e,g(d,r)),normal:d,axis:t[2],pattern:[n,u]})}return this.grid(o,a+1,s+1)}build(){let e=new ArrayBuffer(this.corners.length*S),t=new Float32Array(e),n=new Int16Array(e);return this.corners.forEach(({part:e,point:r,normal:i,axis:a,pattern:o,open:s=1},c)=>{t.set(r,c*S/4),n.set([...i,s,...a].map(e=>Math.round(e*tt)),c*S/2+6),n[c*S/2+13]=e,t.set(o,c*S/4+7)}),{vertices:e,indices:new Uint32Array(this.indices)}}corner(e,t){this.corners.push({part:e,...t})}grid(e,t,n){for(let r=0;r<t-1;r++)for(let t=0;t<n-1;t++){let i=e+r*n+t;this.triangle(i,i+1,i+n),this.triangle(i+n,i+1,i+n+1)}return this}triangle(e,t,n){let[r,i,a]=[e,t,n].map(e=>this.corners[e]),o=v(h(i.point,r.point),h(a.point,r.point));Math.hypot(...o)<1e-10||(_(o,m(m(r.normal,i.normal),a.normal))>=0?this.indices.push(e,t,n):this.indices.push(e,n,t))}},nt=class{gl;corners;count;constructor(e,{vertices:t,indices:n}){this.gl=e,this.count=n.length,this.corners=e.createVertexArray(),e.bindVertexArray(this.corners),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n,e.STATIC_DRAW),e.vertexAttribPointer(0,3,e.FLOAT,!1,S,0),e.vertexAttribPointer(1,4,e.SHORT,!0,S,12),e.vertexAttribPointer(2,3,e.SHORT,!0,S,20),e.vertexAttribIPointer(3,1,e.SHORT,S,26),e.vertexAttribPointer(4,2,e.FLOAT,!1,S,28);for(let t=0;t<5;t++)e.enableVertexAttribArray(t);e.bindVertexArray(null)}draw(){this.gl.drawElements(this.gl.TRIANGLES,this.count,this.gl.UNSIGNED_INT,0)}},w=100;function T(e){return e.map(t=>({normal:t.normal,corners:e.reduce((e,n)=>n===t?e:it(e,n),rt(t))})).filter(({corners:e})=>e.length>=3)}function rt({normal:e,reach:t}){let n=b(v(e,Math.abs(e[0])<.7?[1,0,0]:[0,1,0])),r=v(e,n),i=g(e,t);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>m(i,m(g(n,e*w),g(r,t*w))))}function it(e,{normal:t,reach:n}){return e.flatMap((r,i)=>{let a=e[(i+1)%e.length],[o,s]=[_(r,t)-n,_(a,t)-n],c=o<=0?[r]:[];return o<0==s<0?c:[...c,m(r,g(h(a,r),o/(o-s)))]})}var E=([e,t,n],r)=>{let i=Math.SQRT1_2;return T([{normal:[1,0,0],reach:e},{normal:[-1,0,0],reach:e},{normal:[0,1,0],reach:t},{normal:[0,0,1],reach:n},{normal:[0,0,-1],reach:n},{normal:[0,-1,0],reach:t},{normal:[i,i,0],reach:(e+t-r)*i},{normal:[-i,i,0],reach:(e+t-r)*i},{normal:[0,i,i],reach:(n+t-r)*i},{normal:[0,i,-i],reach:(n+t-r)*i}])},D=4096,at=class{length;points;axes;constructor(e){let t=Array.from({length:4097},(t,n)=>e(n/D)),n=[0];for(let e=1;e<=D;e++)n.push(n[e-1]+Math.hypot(...h(t[e],t[e-1])));this.length=n[D];let r=0;this.points=t.map((e,i)=>{let a=i/D*this.length;for(;r<4095&&n[r+1]<a;)r++;return y(t[r],t[r+1],(a-n[r])/(n[r+1]-n[r]))}),this.axes=this.points.map((e,t)=>{let n=b(h(this.points[(t+1)%D],this.points[(t+D-1)%D])),r=b(v(e,n));return[r,v(n,r),n]})}at(e){return this.blended(this.points,e)}axesAt(e){let t=O(e)*D,[n,r]=[this.axes[Math.floor(t)],this.axes[Math.floor(t)+1]],i=e=>b(y(n[e],r[e],t%1));return[i(0),i(1),i(2)]}around(e,t,n){let r=this.axesAt(e),i=x(r,[Math.cos(t*p),Math.sin(t*p),0]);return{at:m(this.at(e),g(i,n)),out:i,run:r[2]}}hoop(e,t){return Array.from({length:t+1},(n,r)=>this.onHoop(e,r/t,0))}onHoop(e,t,n){let{at:r,out:i,run:a}=this.around(e,t,n);return{at:r,axes:[a,i,v(a,i)],length:e}}blended(e,t){let n=O(t)*D;return y(e[Math.floor(n)],e[Math.floor(n)+1],n%1)}};function ot(e){let t=e.length-1;return e.map(({out:n},r)=>{let i=b(h(e[(r+1)%t].at,e[(r+t-1)%t].at)),a=b(v(n,i));return[a,v(i,a),i]})}var O=e=>e-Math.floor(e),{CLASPS:k}=N,A=2.2,st=.5,ct=.36,lt=8,ut=11,dt=.05,en=.034,j=10,M=new at(e=>{let t=e*2*p,n=A*(2+Math.cos(1.5*t))/2;return[n*Math.cos(t),n*Math.sin(t),A*Math.sin(1.5*t)/2]}),tn=[[-.9,-.5,0,-1],[-1,-.4,-1,0],[-1,.1,-1,0],[-.93,.38,-.7,.71],[-.8,.5,-.1,.99],[0,.56,0,1],[.8,.5,.1,.99],[.93,.38,.7,.71],[1,.1,1,0],[1,-.4,1,0],[.9,-.5,0,-1],[-.9,-.5,0,-1]].map(([e,t,n,r])=>[e*J.RIBBON_HALF_WIDTH,t*dt,n,r]);function nn(e,t){let n=1056,r=Array.from({length:1057},(e,r)=>t*Math.cos(Math.PI*176*r/n)),i=r.map((r,i)=>M.around(i/n,e/lt+t*ut*i/n,st+en*r)),a=ot(i);return i.map(({at:e},t)=>{let i=t/n*k;return{at:e,axes:a[t],length:i,widen:1-.4*Math.sin(i*Math.PI)**2,open:function(e,t){let n=rn.reduce((n,r)=>{let i=h(r,e),a=Math.hypot(...i);return a<.95?n:n+Math.max(0,_(i,t)/a)*(st/a)**2},0);return Math.max(.15,1-.55*n)}(e,a[t][1])*(.62+.38*r[t])}})}var rn=Array.from({length:80},(e,t)=>M.at(t/80)),an=[[-.2,.44,-1,0],[-.2,.575,-1,0],[-.19,.59,-.5,.87],[-.15,.6,0,1],[-.15,.6,.7,.7],[-.13,.575,.7,.7],[-.13,.575,-.7,.7],[-.1,.62,-.7,.7],[-.1,.62,0,1],[.1,.62,0,1],[.1,.62,.7,.7],[.13,.575,.7,.7],[.13,.575,-.7,.7],[.15,.6,-.7,.7],[.15,.6,0,1],[.19,.59,.5,.87],[.2,.575,1,0],[.2,.44,1,0]],on=[[-.215,.545,-1,0],[-.215,.555,0,1],[.215,.555,0,1],[.215,.545,1,0]];function sn(e,t){let n=M.hoop(t,72);e.sweep(n,an,$.STEEL).sweep(n,on,$.LAMP);for(let n=0;n<j;n++){let r=M.onHoop(t,n/j,.62);e.solid(E([.062,.03,.062],.03),r,$.STEEL),e.ball({...r,at:m(r.at,g(r.axes[1],.024))},.036,$.LAMP,6),e.solid(E([.085,.022,.026],.02),M.onHoop(t,(n+.5)/j,.62),$.STEEL)}}var e=e=>new at(t=>[e*Math.cos(t*p),e*Math.sin(t*p),0]),P=(e,t,n)=>{let r=e.axesAt(t);return{at:m(e.at(t),x(r,[0,n,0])),axes:r,length:t}},F=e(J.RACE_RADIUS),cn=84,ln=.088,un=216,dn=[[.1,-.15,-1,0],[.1,-.06,-1,0],[.085,0,-1,0],[.1,.06,-1,0],[.1,.1,-1,0],[.1,.1,-.7,.7],[.115,.115,-.7,.7],[.115,.115,0,1],[.185,.115,0,1],[.185,.115,.7,.7],[.2,.1,.7,.7],[.2,.1,1,0],[.2,.03,1,0],[.2,.03,0,1],[.185,.03,0,1],[.185,.03,1,0],[.185,-.05,1,0],[.185,-.05,0,-1],[.2,-.05,0,-1],[.2,-.05,1,0],[.2,-.15,1,0],[.2,-.15,0,-1],[.1,-.15,0,-1]],er=[[.11,-.14,0,-1],[-.11,-.14,0,-1],[-.11,-.115,0,1],[.11,-.115,0,1]],tr=[[-.03,-.112,-1,0],[-.03,-.105,0,1],[.03,-.105,0,1],[.03,-.112,1,0]],I=e(6.45),L=4,nr=72,rr=.043,ir=.055,R=36,ar=[[-.17,.09,-1,0],[-.17,.108,-.7,.7],[-.15,.115,0,1],[-.1,.115,0,1],[-.1,.115,-1,0],[-.1,.135,-1,0],[-.1,.135,0,1],[-.04,.135,0,1],[-.04,.135,1,0],[-.04,.118,1,0],[-.04,.118,0,1],[.04,.118,0,1],[.04,.118,-1,0],[.04,.135,-1,0],[.04,.135,0,1],[.1,.135,0,1],[.1,.135,1,0],[.1,.115,1,0],[.1,.115,0,1],[.15,.115,0,1],[.17,.108,.7,.7],[.17,.09,1,0]],or=[[-.028,.115,-1,0],[-.02,.127,0,1],[.02,.127,0,1],[.028,.115,1,0]];function sr(e){let t=Array.from({length:1009},(t,n)=>I.around(n/1008,e+nr*n/1008,ir)),n=ot(t);return t.map(({at:e},t)=>({at:e,axes:n[t],length:t/1008}))}var z=(1+Math.sqrt(5))/2,B=[-1,1].flatMap(e=>[-z,z].flatMap(t=>[[0,e,t],[e,t,0],[t,0,e]])).map(b),V=5,cr=.012,lr=.1,H=.03,ur=(e,t)=>e.filter(e=>e!==t).sort((e,n)=>Math.hypot(...h(e,t))-Math.hypot(...h(n,t)));function dr(e){let t=b(v(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e));return[t,v(e,t),e]}var U=[-1,1],ei=U.flatMap(e=>U.flatMap(t=>U.map(n=>b([e,t,n])))),ti=[[1,0,0],[0,1,0],[0,0,1]],ni=U.flatMap(e=>[[1,e,0],[0,1,e],[1,0,e]]).map(b),ri=[...ei,...U.flatMap(e=>U.flatMap(t=>[[0,e/z,t*z],[e/z,t*z,0],[t*z,0,e/z]])).map(b)],W=(e,t)=>e.filter(([e,t,n])=>(Math.abs(e)>1e-6?e:Math.abs(t)>1e-6?t:n)>0).map(e=>[...e,t]),ii=60,ai=.1,oi=5.42,G=(e,t=[0,0,0],n=[0,0,0])=>r=>({axes:ue(m(n,g(e,r*ii))),at:t}),K=(e,t,n)=>g(b([e,t,n]),oi),q=G([.003,.007,.001]),si=G([.001,.004,.0015],[0,0,0],[Math.PI*.35,0,0]);function ci(e){let{axes:t,at:n}=si(e),[r,i]=[Math.cos(e*ai),Math.sin(e*ai)];return{at:n,axes:[x(t,[r,i,0]),x(t,[-i,r,0]),t[2]]}}function li(e,t){let n=e*.8;return[{model:function(e){let t=new C,n=function(){let e=Math.hypot(...h(B[0],ur(B,B[0])[0])),t=(t,n)=>Math.abs(Math.hypot(...h(t,n))-e)<.01,n=new Map;return B.forEach((e,r)=>B.slice(r+1).forEach((i,a)=>B.slice(r+a+2).forEach(r=>{if(t(e,i)&&t(i,r)&&t(e,r))for(let t=0;t<=V;t++)for(let a=0;a<=V-t;a++){let o=b(m(m(g(e,t),g(i,a)),g(r,V-t-a)));n.set(o.map(e=>Math.round(e*1e3)+0).join(),o)}}))),[...n.values()]}();for(let r of n){let i=ur(n,r).slice(0,6),a=Math.hypot(...h(i[4],r)),o=i.filter(e=>Math.hypot(...h(e,r))<a*1.35),s=dr(r),c=[{normal:[0,0,1],reach:0},{normal:[0,0,-1],reach:lr}];for(let e of o){let t=h(e,r),n=b([_(t,s[0]),_(t,s[1]),0]),i=Math.hypot(...t)/2-cr;c.push({normal:n,reach:i});let a=b(m(n,[0,0,1.2]));c.push({normal:a,reach:a[0]*n[0]*(i-H)+a[1]*n[1]*(i-H)})}let l=T(c).map(({normal:t,corners:n})=>({normal:t,corners:n.map(t=>g(t,e))}));t.solid(l,{at:g(r,e),axes:s,length:0},$.PLATE),t.ball({at:g(r,e),axes:s,length:0},.02*e,$.STEEL,6)}return t.build()}(e),finish:`solid`,size:e,place:t},{model:function(e){return new C().ball(et,e,$.CORE,24).build()}(n),finish:`shell`,size:n,place:t}]}var ui=(e,t)=>({model:function(e){if(e.length>N.SLABS)throw Error(`Too many faces for gem.frag.glsl`);let t=e.flatMap(([e,t,n,r])=>[{normal:[e,t,n],reach:r},{normal:[-e,-t,-n],reach:r}]);return new C().solid(T(t),et,$.GEM).build()}(e),finish:`gem`,cut:e,place:t}),di=Array.from({length:N.KNOT_LIGHTS},(e,t)=>M.at(t/N.KNOT_LIGHTS)),t=(e,t,n,r)=>i=>e+(t-e)*(Math.sin(i*.025*n*p+r)+1)/2,ea={foldX:t(.4,1.8,.5,0),foldY:t(.8,2.4,.4,2.09),offset:t(2.5,3.9,.5,3.14),hue:t(0,1,.45,4.19),hueScale:t(.3,1.8,.15,5.24),strength:t(12,22,.35,1.57),dimness:t(200,600,.2,.8)},ta=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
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
`,na=`// The light inside the knot, or inside a sphere: glowing threads, in depth, behind a clear skin.
in vec3 vPlace;
in vec3 vOwn;
in vec4 vNormal;
in vec3 vAxis;
in vec2 vPattern;
uniform float uSize;
uniform mat4 uPlace;
out vec4 fragColor;

const int SKINS = 4;
const float BAY_LENGTH = 8.12;   // from clasp to clasp, in radii of the tube

// Where a point is in the fractal. Along the tube it repeats, mirrored, from clasp to clasp.
vec3 folded(vec3 p){
#ifndef BALL_SHAPED
  p.z = abs(fract(p.z/(2.0*BAY_LENGTH))*2.0 - 1.0)*BAY_LENGTH*0.5 - 2.1;
#endif
  return p*1.35 + vec3(0.0, 0.0, 0.4*sin(uTime*0.06));
}

void main(){
  vec3 n = normalize(vNormal.xyz), toEye = uEye.xyz - vPlace;
  float depth = length(toEye);
  vec3 ray = -toEye/depth;

  // Into units of the light's own radius. In the tube, z runs along it.
#ifdef BALL_SHAPED
  vec3 p = normalize(vOwn), d = ray*mat3(uPlace), round_ = vec3(1.0);
  float glow = 1.0;
#else
  vec3 run = normalize(vAxis), side = cross(run, n);
  float c = cos(vPattern.y), s = sin(vPattern.y);
  float outward = dot(ray, n), sideways = dot(ray, side);
  vec3 p = vec3(c, s, vPattern.x*BAY_LENGTH), round_ = vec3(1.0, 1.0, 0.0);
  vec3 d = vec3(outward*c - sideways*s, outward*s + sideways*c, dot(ray, run));
  float glow = glowAt(vPattern.x/float(CLASPS));
#endif

  // The threads are drawn on skins one inside another, so that they slide past each other as the view turns.
  float a = max(dot(d*round_, d*round_), 1e-4), b = dot(p*round_, d*round_);
  float pixel = depth/(uForward.w*uSize);
  vec2 sum = vec2(0.0);
  for (int i = 0; i < SKINS; i++){
    float radius = 1.0 - float(i)*0.19;
    float hit = b*b - a*(1.0 - sq(radius));
    if (hit < 0.0) break;
    vec3 at = folded(p + d*(-b - sqrt(hit))/a);
    float width = max(0.034, pixel*2.0);
    vec2 near = threads(at, 3);
    float thread = sq(width)/(sq(near.x) + sq(width));
    sum += light(thread*thread*(1.25 - 0.18*float(i))*min(1.0, 0.060/width), tint(near.y));
  }
  float missed = 1.0 - b*b/a;                     // how far the ray passes from the middle, squared
  sum += light(0.05 + 0.30*exp(-missed*3.5), 0.55);
  sum *= pow(glow, 0.7)*mix(1.0, uTint.w, 0.5);

  // The skin.
  float rim = pow(1.0 - max(dot(n, -ray), 0.0), 4.0);
  sum += studio(reflect(ray, n), 0.08)*(0.05 + 0.95*rim)*vNormal.w;
  fragColor = vec4(sum*faded(depth), 0.0, 0.0);
}
`,ra=`// The original's fractal: fold space, stretch it, and do it again. The original coloured a surface with it, too
// darkly to see. Here the lines that space folds down onto are drawn as glowing threads.
// Returns how near the closest thread is, and a number that differs from thread to thread.
vec2 threads(vec3 p, int folds){
  float stretch = 0.7, nearest = 1e3, which = 0.0;
  for (int i = 0; i < folds; i++){
    float e = max(1.2, uTint.x/dot(p, p));
    stretch *= e;
    p = uFold.xyz - abs(abs(p)*e - uFold.w);
    float away = length(p.xz)/stretch;
    if (away < nearest){ nearest = away; which = p.y/stretch + float(i)*0.37; }
  }
  return vec2(nearest, which);
}

// One moment of the same fractal, held still, for etching into metal. Threads would only prick a surface, so this
// is how near the closest crease in space is. Creases cut a surface in lines.
float crease(vec3 p){
  float stretch = 1.0;
  for (int i = 0; i < 3; i++){
    float e = max(1.2, 9.0/dot(p, p));
    stretch *= e;
    p = vec3(1.1, 1.6, 2.0) - abs(abs(p)*e - 2.8);
  }
  return min(abs(p.x), abs(p.z))/stretch;
}

float tint(float which){ return 0.5 + 0.5*sin(TAU*(uTint.y + which*uTint.z)); }
`,ia=`// Cut glass. Light is followed as it bends going in, bounces off the insides of the faces, and leaves.
in vec3 vPlace;
in vec3 vOwn;
in vec4 vNormal;
uniform mat4 uPlace;
uniform vec4 uSlabs[SLABS];   // pairs of opposite faces: which way they face, and how far out they are
uniform int uSlabCount;
out vec4 fragColor;

const float BEND = 1.62;
const int BOUNCES = 5;

// How much light glass throws back, given how squarely it is met.
float mirrored(float facing){ return 0.056 + 0.944*pow(1.0 - facing, 5.0); }

// What can be seen from the gem in a direction: the studio, and the knot's light.
vec2 around(vec3 place, vec3 way){
  return studio(way, 0.05)*1.2 + light(knotSeen(place, way, 14.0)*0.42, 0.72);
}

void main(){
  mat3 turn = mat3(uPlace);
  vec3 toEye = uEye.xyz - vPlace;
  float depth = length(toEye);
  vec3 ray = -toEye/depth, n = normalize(vNormal.xyz);
  float facing = max(-dot(ray, n), 0.0);
  float thrown = mirrored(facing);
  vec2 sum = around(vPlace, reflect(ray, n))*thrown;
  float key = litAt(vPlace + n*0.02);
  sum += light(key*min(highlight(n, -ray, uKey.xyz, 0.12), 5.0)*0.10, 0.2);

  vec3 p = vOwn, d = refract(ray, n, 1.0/BEND)*turn;
  float left = 1.0 - thrown;
  for (int i = 0; i < BOUNCES; i++){
    float reach = 1e3;
    vec3 face = vec3(0.0);
    for (int k = 0; k < uSlabCount; k++){
      float pace = dot(d, uSlabs[k].xyz), away = (uSlabs[k].w - sign(pace)*dot(p, uSlabs[k].xyz))/max(abs(pace), 1e-5);
      if (away < reach){ reach = away; face = uSlabs[k].xyz*sign(pace); }
    }
    // A thread of the knot's light hangs in the middle of the glass.
    vec3 closest = p + d*clamp(-dot(p, d), 0.0, reach);
    vec2 near = threads(closest*3.6, 2);
    float thread = sq(0.0009/(sq(near.x) + 0.0009))*1.3 + 0.25;
    sum += light(left*thread*exp(-dot(closest, closest)*11.0), 0.3 + 0.7*tint(near.y));

    p += d*max(reach, 0.0);
    left *= exp(-reach*0.28);
    vec3 leaving = refract(d, -face, BEND);
    float kept = 1.0;
    if (dot(leaving, leaving) > 0.0){
      kept = mirrored(dot(leaving, face));
      vec2 seen = around(vPlace, turn*leaving);
      sum += (seen + light(0.35*seen.x*float(i)*0.3, 0.9))*left*(1.0 - kept);
    }
    left *= kept;
    if (left < 0.02) break;
    d = reflect(d, -face);
  }
  sum += light(left*0.04, 0.4);
  fragColor = vec4(sum*faded(depth), 0.0, 0.0);
}
`,aa=`// The air. Follows each line of sight, adding up lamplight that is not in shadow and the glow around the knot.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uDepth;

const int STEPS = 20;
const float ROOM = 7.2;   // how far from the middle the haze reaches

void main(){
  vec2 screen = vUv*2.0 - 1.0;
  vec3 ray = uForward.xyz + uRight.xyz*screen.x + uUp.xyz*screen.y;
  float squareness = length(ray);
  ray /= squareness;

  // Undoes screenMatrix() in view.ts, which squashes depth.
  float solid = 2.0*NEAR*FAR/(FAR + NEAR - (texture(uDepth, vUv).r*2.0 - 1.0)*(FAR - NEAR))*squareness;
  float middle = -dot(uEye.xyz, ray), reach = sq(ROOM) - dot(uEye.xyz, uEye.xyz) + sq(middle);
  float from = max(middle - sqrt(max(reach, 0.0)), 0.5), to = min(middle + sqrt(max(reach, 0.0)), solid);
  if (reach <= 0.0 || to <= from){ fragColor = vec4(0.0); return; }

  float pace = (to - from)/float(STEPS), key = 0.0, knot = 0.0;
  vec3 p = uEye.xyz + ray*(from + pace*dither(gl_FragCoord.xy));
  for (int i = 0; i < STEPS; i++){
    float thick = 1.0 - sq(length(p)/ROOM);
    thick *= 0.75 + 0.5*sin(p.x*0.9 + uTime*0.11)*sin(p.y*1.1 - uTime*0.07)*sin(p.z*0.8 + 1.0);
    key += litAt(p)*thick;
    // Every other point along the knot is near enough.
    float near = 0.0;
    for (int k = 0; k < KNOT_LIGHTS; k += 2){ vec3 to_ = uLamps[k].xyz - p; near += uLamps[k].w/(dot(to_, to_) + 0.25); }
    knot += near*thick;
    p += ray*pace;
  }
  float ahead = max(dot(ray, uKey.xyz), 0.0);   // haze is brightest looking towards the lamp
  key *= pace*(0.014 + 0.09*sq(sq(ahead)));
  knot *= pace*0.0030;
  fragColor = vec4(light(key, 0.05) + light(knot, 0.65), 0.0, 0.0);
}
`,Y=`// Lamps, shadows, and the dim studio that metal and glass reflect.
uniform sampler2DShadow uShadow;

float litAt(vec3 place){
  vec3 at = (uToShadow*vec4(place, 1.0)).xyz*0.5 + 0.5;
  return texture(uShadow, at);
}

// Four looks around the point, for a softer edge.
float softlyLitAt(vec3 place, float turn){
  vec3 at = (uToShadow*vec4(place, 1.0)).xyz*0.5 + 0.5;
  vec2 arm = vec2(cos(turn*TAU), sin(turn*TAU))*1.6/vec2(textureSize(uShadow, 0));
  float sum = texture(uShadow, at + vec3(arm, 0.0)) + texture(uShadow, at - vec3(arm, 0.0));
  arm = vec2(-arm.y, arm.x)*0.6;
  return (sum + texture(uShadow, at + vec3(arm, 0.0)) + texture(uShadow, at - vec3(arm, 0.0)))*0.25;
}

// Long soft lights that stay put around the camera, so that shapes are always edged with light.
vec2 studio(vec3 way, float rough){
  vec3 v = vec3(dot(way, normalize(uRight.xyz)), dot(way, normalize(uUp.xyz)), dot(way, uForward.xyz));
  float soft = 0.04 + rough*0.5;
  float behind = smoothstep(-0.25 - soft, 0.35 + soft, v.z);
  float left = fall(0.10, 0.10 + soft, abs(v.x + 0.62 + v.y*0.18))*smoothstep(-0.7, 0.2, v.y);
  float right = fall(0.03, 0.03 + soft, abs(v.x - 0.80 + v.y*0.1))*smoothstep(-0.9, 0.0, v.y);
  float top = fall(0.05, 0.05 + soft, abs(v.y - 0.78))*fall(0.2, 0.9, abs(v.x));
  float front = fall(0.12, 0.12 + soft*1.5, length(v.xy - vec2(-0.45, 0.62)))*step(v.z, 0.0);
  float strips = (left*1.5 + right*0.9)*(0.25 + 0.75*behind) + top*0.55 + front*0.35;
  return light(strips/(1.0 + rough*1.5) + 0.035 + 0.06*behind, 0.10);
}

// Light from the whole knot falling on a point. xyz = the way most of it comes from, w = how much.
vec4 knotLight(vec3 place, vec3 normal){
  vec3 way = vec3(0.0);
  float sum = 0.0;
  for (int i = 0; i < KNOT_LIGHTS; i++){
    vec3 to = uLamps[i].xyz - place;
    float near = dot(to, to) + 0.12;
    float share = uLamps[i].w/near*max(dot(to, normal)/sqrt(near) + 0.15, 0.0);
    sum += share;
    way += to*share/sqrt(near);
  }
  return vec4(way, sum);
}

// A highlight from a light in direction \`l\`, on a surface seen from direction \`v\`.
float highlight(vec3 n, vec3 v, vec3 l, float rough){
  vec3 h = normalize(l + v);
  float a = sq(rough);
  float spread = sq(dot(n, h))*(a*a - 1.0) + 1.0;
  float seen = max(dot(n, l), 0.0);
  return a*a/(12.566*spread*spread)*seen/max(sq(dot(l, h))*(rough + 0.5), 0.05);
}

// Things fade with distance, as in the original.
float faded(float depth){ return mix(1.0, 0.3, smoothstep(9.0, 20.0, depth)); }

// The knot as a mirror sees it from \`place\`, looking along \`way\`.
float knotSeen(vec3 place, vec3 way, float blur){
  float sum = 0.0;
  for (int i = 0; i < KNOT_LIGHTS; i++){
    vec3 to = uLamps[i].xyz - place;
    float beside = max(dot(way, to), 0.0);
    sum += uLamps[i].w*step(0.01, beside)/(1.0 + (dot(to, to) - sq(beside))*blur);
  }
  return sum;
}
`,oa=`in float vBright;
in float vWarmth;
out vec4 fragColor;
void main(){
  float away = length(gl_PointCoord - 0.5)*2.0;
  fragColor = vec4(light(vBright*exp(-away*away*4.0)*fall(0.7, 1.0, away), vWarmth), 0.0, 0.0);
}
`,sa=`// Dust in the air, lit by the lamp and by the knot.
out float vBright;
out float vWarmth;

void main(){
  uint id = uint(gl_VertexID)*7u;
  vec3 start = vec3(hash(id), hash(id + 1u), hash(id + 2u));
  vec3 drift = (vec3(hash(id + 3u), hash(id + 4u), hash(id + 5u)) - 0.5)*0.024;
  vec3 place = (fract(start + drift*uTime) - 0.5)*14.0;
  place += 0.15*sin(uTime*0.3 + start.yzx*40.0);
  float depth = dot(place - uEye.xyz, uForward.xyz);
  float size = mix(0.006, 0.016, sq(hash(id + 6u)))*uForward.w/max(depth, 0.5);
  float edge = fall(5.5, 7.0, max(abs(place.x), max(abs(place.y), abs(place.z))));

  vec4 near = knotLight(place, vec3(0.0));
  float key = litAt(place)*0.40, knot = near.w*0.14;
  vBright = (key + knot)*edge*min(1.0, sq(size/1.5))*smoothstep(2.0, 5.0, depth);
  vWarmth = knot/max(key + knot, 1e-4)*0.8;
  gl_PointSize = max(size, 1.5)*2.0;
  gl_Position = uToScreen*vec4(place, 1.0);
}
`,ca=`// The green scope, at full display resolution. Replaces the original's page filter and overlays.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform sampler2D uHaze;
uniform float uDot;        // display pixels in one page pixel

// A little sharpening makes up for stretching the scene to the display.
vec2 sharpened(vec2 uv){
  vec2 px = 1.0/vec2(textureSize(uScene, 0));
  vec2 middle = texture(uScene, uv).rg;
  vec2 around = texture(uScene, uv + vec2(px.x, 0.0)).rg + texture(uScene, uv - vec2(px.x, 0.0)).rg
              + texture(uScene, uv + vec2(0.0, px.y)).rg + texture(uScene, uv - vec2(0.0, px.y)).rg;
  return max(middle + clamp((middle - around*0.25)*0.55, -0.15, 0.15), 0.0);
}

// The original's filter gave black, green, then white with a touch of cyan. The knot's light
// leans to lime on the way, and lamplight to jade.
vec3 phosphor(float x, float warmth){
  vec3 green = vec3(0.0, mix(min(x/0.62, 1.0), smoothstep(0.0, 0.62, x), 0.6), 0.10*x);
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

  vec2 sum = sharpened(vUv) + texture(uHaze, vUv).rg + texture(uBloom, vUv).rg*0.34;
  float flicker = 0.675 + 0.225*sin(uTime*TAU/3.6 + 1.2) + 0.05*sin(uTime*TAU/0.9);
  sum.r += 0.012*flicker*fall(0.0, 0.62, length((vUv - vec2(0.5, 0.54))*vec2(1.0, size.y/size.x)));

  float x = 1.0 - exp(-sum.r*1.5);
  x = mix(x, smoothstep(0.0, 1.0, x), 0.35);   // deeper shadows, brighter lights
  x *= edges(page, size);
  vec3 colour = phosphor(x, clamp(sum.g/max(sum.r, 1e-4), 0.0, 1.0));

  // One dark line in every three, sliding down as before.
  float line = fract((page.y - uTime*240.0/7.0)/3.0)*3.0;
  float soft = 0.6/uDot;
  float dark = smoothstep(2.0 - soft, 2.0 + soft, line)*fall(3.0 - soft, 3.0 + soft, line);
  colour = mix(colour, vec3(0.0, 0.10, 0.03)*x, dark*0.34);

  colour += (hash(uint(gl_FragCoord.x) + uint(gl_FragCoord.y)*8192u + uint(uTime*60.0)*77777u) - 0.5)*0.016*(0.3 + x);
  fragColor = vec4(colour, 1.0);
}
`,la=`void main(){}
`,ua=`// Metal, plates and lamps.
in vec3 vPlace;
in vec3 vOwn;
in vec4 vNormal;
in vec3 vAxis;
in vec2 vPattern;
in vec4 vKnotLight;
flat in int vPart;
in float vLift;
uniform float uSize;
uniform mat4 uPlace;
out vec4 fragColor;

// How a part is finished.
struct Finish {
  float shine;    // how much light it reflects, face on
  float rough;
  float warmth;
  vec2 slope;     // relief, along and across
  float glow;     // light of its own
  float open;     // how much relief lets light in
};
Finish finish(float shine, float rough, float warmth){ return Finish(shine, rough, warmth, vec2(0.0), 0.0, 1.0); }

// A line of the given width about 0, that fades instead of flickering when it is finer than a pixel.
float line(float x, float width){
  float pixel = fwidth(x);
  return fall(width - pixel, width + pixel, abs(x))*min(1.0, width*2.5/pixel);
}
// How well a pattern that repeats every 1 can be seen.
float seen(float x){ return fall(0.25, 0.6, fwidth(x)); }

Finish strand(){
  float along = vPattern.x, across = vPattern.y/RIBBON_HALF_WIDTH;
  Finish f = finish(0.50, 0.34, 0.16);
  // Five wires laid side by side, each twisted.
  float wires = across*2.8;
  float wire = fract(wires + 0.5) - 0.5;
  float inside = fall(0.86, 0.90, abs(across));
  f.slope.y = -wire*1.5*inside*seen(wires);
  f.open = 1.0 - 0.75*inside*seen(wires)*smoothstep(0.30, 0.5, abs(wire));
  float twist = along*95.0 + wire*1.6;
  f.slope.x = sin(twist*TAU)*0.30*inside*seen(twist);
  f.open *= 1.0 - 0.25*inside*seen(twist)*(0.5 + 0.5*cos(twist*TAU));
  return f;
}

Finish steel(){
  Finish f = finish(0.55, 0.26, 0.10);
  float turning = vPattern.y*150.0;     // marks left by the lathe
  f.slope.y = sin(turning*TAU)*0.05*seen(turning);
  return f;
}

// The fractal, etched into the plate and lit from behind.
Finish plate(){
  vec3 axis = normalize(vAxis)*mat3(uPlace);   // as modelled
  vec3 from = vOwn/uSize - axis;
  float out_ = length(from);
  Finish f = finish(0.42, 0.30, 0.20);
  float face = smoothstep(0.80, 0.97, dot(normalize(vNormal.xyz), vAxis))*step(-0.02, dot(from, axis));
  float etched = line(crease(vOwn/uSize*2.4), 0.007)*face*fall(0.095, 0.105, out_);
  float rim = line(out_ - 0.118, 0.004)*face;
  f.open = 1.0 - 0.8*max(etched, rim);
  f.glow = etched*(0.32 + 0.84*vLift);
  f.warmth += 0.45*etched;
  f.rough += 0.12*etched;
  return f;
}

// 1 close to every nth whole number.
float everyNth(float x, float n){ return step(abs(fract(x/n + 0.5) - 0.5)*n, 0.6); }

// The rails of the ball race: marked off in degrees at the sides, and etched with the fractal round the inside.
Finish rail(){
  Finish f = steel();
  float up = length(vOwn.xy) - RACE_RADIUS, degrees_ = vPattern.x*360.0;
  float aside = smoothstep(0.9, 0.99, abs(dot(normalize(vNormal.xyz), vec3(uPlace[2]))));
  float every5 = everyNth(degrees_, 5.0), every10 = everyNth(degrees_, 10.0);
  float reach = 0.028 + 0.016*every5 + 0.024*every10;
  float brushed = up*70.0;                // round and round, which breaks up the glare
  f.slope.y += sin(brushed*TAU)*0.10*seen(brushed)*aside;
  f.rough = mix(f.rough, 0.42, aside);
  float mark = line(fract(degrees_ + 0.5) - 0.5, 0.10)*seen(degrees_)*fall(reach, reach + 0.004, up + 0.142)*step(-0.142, up);
  f.open -= 0.85*mark*aside;
  f.shine = mix(f.shine, 0.30, aside);
  f.glow = mark*aside*(0.20 + 0.25*every10);
  float inside = step(up, -0.145)*(1.0 - aside);
  float repeat = abs(fract(vPattern.x*18.0) - 0.5)*2.0;
  float etched = line(crease(vec3(vOwn.z*9.0, 1.3, repeat*4.0 - 1.0)), 0.02)*inside;
  f.open -= 0.8*etched;
  f.glow += etched*0.35;
  f.warmth += 0.5*(etched + mark*aside);
  return f;
}

Finish finishOf(int part){
  if (part == STRAND) return strand();
  if (part == PLATE) return plate();
  if (part == RAIL) return rail();
  if (part == BALL) return finish(0.80, 0.12, 0.08);
  if (part == CABLE) return finish(0.45, 0.38, 0.14);
  return steel();
}

void main(){
  vec3 n = normalize(vNormal.xyz), toEye = uEye.xyz - vPlace;
  float depth = length(toEye);
  vec3 v = toEye/depth;
  if (vPart == LAMP){
    float bright = glowAt(vPattern.x)*(0.55 + 0.9*sq(max(dot(n, v), 0.0)));
    fragColor = vec4(light(bright*0.95*faded(depth), 0.8), 0.0, 0.0);
    return;
  }

  Finish f = finishOf(vPart);
  vec3 run = normalize(vAxis);
  n = normalize(n + run*f.slope.x + cross(n, run)*f.slope.y);
  float open = vNormal.w*f.open;
  float rim = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  float shine = mix(f.shine, 1.0, rim);

  // The lamp, with shadows.
  float key = max(dot(n, uKey.xyz), 0.0);
  float lit = key > 0.0 ? softlyLitAt(vPlace + vNormal.xyz*0.012, dither(gl_FragCoord.xy)) : 0.0;
  vec2 sum = light(lit*(key*0.16 + min(highlight(n, v, uKey.xyz, f.rough), 3.5)*shine*0.8)*f.open, f.warmth*0.5);

  // The studio.
  sum += studio(reflect(-v, n), f.rough)*shine*open*0.85;

  // The knot's own light.
  vec3 toKnot = normalize(vKnotLight.xyz + n*1e-3);
  float bounce = 0.5 + 0.5*dot(n, toKnot);
  float glint = min(highlight(n, v, toKnot, max(f.rough, 0.3)), 4.0);
  sum += light(vKnotLight.w*f.open*mix(1.0, vNormal.w, 0.5)*(bounce*0.060 + glint*shine*0.17), 0.72);

  // The balls are mirrors, and run over a strip of light on the side nearest the middle.
  if (vPart == BALL){
    vec3 back = reflect(-v, n);
    float strip = smoothstep(0.55, 0.95, -dot(back, normalize(vPlace)));
    sum += light((knotSeen(vPlace, back, 5.0)*0.25 + strip*0.8)*shine, 0.72) + studio(back, 0.3)*0.6;
  }

  sum += light(f.glow, 0.75);
  fragColor = vec4(sum*faded(depth), 0.0, 0.0);
}
`,da=`// Every solid shape. The locations match Mesh in mesh.ts.
layout(location = 0) in vec3 aPoint;
layout(location = 1) in vec4 aNormal;   // w = how open it is to the light around it
layout(location = 2) in vec3 aAxis;     // the way the part runs, or for a plate, the way it lifts
layout(location = 3) in int aPart;
layout(location = 4) in vec2 aPattern;  // along and across
uniform mat4 uPlace;
uniform float uSize;   // of a sphere, or of the light inside something; otherwise 0

out vec3 vPlace;
out vec3 vOwn;       // the point as modelled
out vec4 vNormal;
out vec3 vAxis;
out vec2 vPattern;
out vec4 vKnotLight;
flat out int vPart;
out float vLift;

// Plates lift in slow waves.
float lift(vec3 way){
  float wave = sin(dot(way, vec3(2.1, 3.3, 1.2)) - uTime*0.7) + 0.6*sin(dot(way, vec3(-3.9, 1.7, 2.8)) + uTime*0.43);
  return smoothstep(0.1, 1.5, wave);
}

void main(){
  vec3 own = aPoint;
  vLift = 0.0;
  if (uSize > 0.0 && aPart != CORE){
    vLift = lift(aAxis);
    own += aAxis*vLift*0.09*uSize;
  }
  vec4 place = uPlace*vec4(own, 1.0);
#ifdef SHADOW
  gl_Position = uToShadow*place;
#else
  vPlace = place.xyz;
  vOwn = aPoint;
  vNormal = vec4(mat3(uPlace)*aNormal.xyz, aNormal.w);
  vAxis = mat3(uPlace)*aAxis;
  vPattern = aPattern;
  vPart = aPart;
  vKnotLight = knotLight(place.xyz, vNormal.xyz);
  gl_Position = uToScreen*place;
#endif
}
`,eo=13,to=.08,X=Math.tan(Math.PI/6)/3,no=X*1.95,ro=64,io=.2,ao=1.35,oo=Math.PI,so=8e-4,co=[.3,1.8],Z=e=>e*to,lo=class{element;nudge={yaw:0,pitch:0,zoom:1};wanted=this.nudge;touching=new Map;constructor(e){this.element=e,e.addEventListener(`pointerdown`,({pointerId:t,clientX:n,clientY:r})=>{e.setPointerCapture(t),this.touching.set(t,[n,r])}),e.addEventListener(`pointermove`,e=>this.drag(e));for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,({pointerId:e})=>{this.touching.delete(e)});e.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?e.deltaY*33:e.deltaY;this.zoom(Math.exp(t*so))},{passive:!1})}advance(e){let t=1-Math.exp(-7*e),n=e=>this.nudge[e]+(this.wanted[e]-this.nudge[e])*t;this.nudge={yaw:n(`yaw`),pitch:n(`pitch`),zoom:n(`zoom`)}}view(e,t){let{yaw:n,pitch:r,zoom:i}=this.nudge,a=Z(e),o=a+n,s=Math.sin(a*.4)*3+3,c=Q(Math.atan2(s,eo)+r,-1.35,ao),l=[Math.sin(o)*Math.cos(c),Math.sin(c),Math.cos(o)*Math.cos(c)],u=[Math.cos(o),0,-Math.sin(o)],d=.5-.5*Math.cos((e/ro+io)*2*Math.PI),f=(X+(no-X)*d)*i;return{eye:g(l,Math.hypot(eo,s)),forward:g(l,-1),right:g(u,f*t),up:g(v(l,u),f)}}drag({pointerId:e,clientX:t,clientY:n}){let r=this.touching.get(e);if(!r)return;let i=[t,n];this.touching.set(e,i);let a=[...this.touching].find(([t])=>t!==e)?.[1];if(a){this.zoom(uo(r,a)/Math.max(uo(i,a),1));return}let o=oo/this.element.clientHeight;this.wanted={...this.wanted,yaw:this.wanted.yaw-(i[0]-r[0])*o,pitch:Q(this.wanted.pitch+(i[1]-r[1])*o,-1.35,ao)}}zoom(e){this.wanted={...this.wanted,zoom:Q(this.wanted.zoom*e,...co)}}},Q=(e,t,n)=>Math.max(t,Math.min(n,e)),uo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),es=e=>[0,1,2].flatMap(t=>e.map(([e])=>e[t])).concat(e.map(([,e])=>e));function ts({eye:e,forward:t,right:n,up:r}){let i=(t,n=0)=>[t,n-_(t,e)],{NEAR:a,FAR:o}=J,s=(o+a)/(o-a);return es([i(g(n,1/_(n,n))),i(g(r,1/_(r,r))),i(g(t,s),-2*o*a/(o-a)),i(t)])}var ns=2048,rs=6.8,is=4,as=6,os=.8,ss=1400,cs=60+N.KNOT_LIGHTS*4,ls=class{gl;draw;props;passes;shadow;canvases=null;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,cs*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW),e.enable(e.CULL_FACE);let t=this.draw=new le(e);this.props=[{model:function(){let e=new C;for(let t=0;t<lt;t++)e.sweep(nn(t,1),tn,$.STRAND),e.sweep(nn(t,-1),tn,$.STRAND);for(let t=0;t<k;t++)sn(e,t/k);return e.build()}(),finish:`solid`,place:q},{model:function(){let e=((e,t)=>Array.from({length:361},(n,r)=>P(e,r/t,0)))(F,360),t=new C().sweep(e,dn,$.RAIL).sweep(e,dn.map(([e,t,n,r])=>[-e,t,-n,r]),$.RAIL).sweep(e,er,$.STEEL).sweep(e,tr,$.LAMP),n=E([.032,.03,.028],.018),r=E([.008,.012,.02],.004);for(let e=0;e<un;e++){let{at:i,axes:a,length:o}=P(F,e/un,0);for(let s of[-1,1])t.solid(n,{at:m(i,x(a,[s*.15,.14,0])),axes:a,length:o},$.STEEL),e%3==0&&t.solid(r,{at:m(i,x(a,[s*.19,-.01,0])),axes:a,length:o},$.LAMP)}return t.build()}(),finish:`solid`,place:si},{model:function(){let e=new C;for(let t=0;t<cn;t++)e.ball(P(F,t/cn,0),ln,$.BALL,12);return e.build()}(),finish:`solid`,place:ci},{model:function(){let e=new C,t=de(rr,8);for(let n=0;n<L;n++)e.sweep(sr(n/L),t,$.CABLE);for(let t=0;t<R;t++){let n=I.hoop(t/R,28);e.sweep(n,ar,$.STEEL).sweep(n,or,$.LAMP)}return e.build()}(),finish:`solid`,place:G([-8e-4,.002,.001],[0,0,0],[Math.PI*.55,0,Math.PI*.2])},...li(.8,G([.005,.003,.006],K(-5.5,1.5,-2))),...li(.66,G([-.004,.006,.002],K(5.5,-1.2,-1))),ui((e=>[...W(ei,e*.6),...W(ti,e*.86),...W(ni,e*.69)])(.84),G([.007,-.003,.005],K(2.5,3.2,1))),ui((e=>[...W(B,e*.83),...W(ri,e*.94)])(.74),G([-.005,.004,-.003],K(-2.8,-3,.5))),{model:function(){let e=Array.from({length:421},(e,t)=>({at:M.at(t/420),axes:M.axesAt(t/420),length:t/420*k}));return new C().sweep(e,de(ct,20),$.CORE).build()}(),finish:`core`,size:ct,place:q}].map(({model:t,...n})=>({...n,mesh:new nt(e,t)})),this.shadow=((e,t)=>c(e,()=>({w:t,h:t,depth:s(e,`shadow`,{w:t,h:t})})))(e,ns);let n=Y+ra,r=Y+da;this.passes={shadow:a(e,`#define SHADOW
${da}`,la),solid:a(e,r,n+ua),core:a(e,r,n+na),shell:a(e,r,`#define BALL_SHAPED
${n}${na}`),gem:a(e,r,n+ia),mote:a(e,Y+sa,oa),haze:t.pass(Y+aa),bloom:t.pass(ta),present:t.pass(ca)}}resize(e,t,n){let r={w:Math.max(1,Math.round(e*n)),h:Math.max(1,Math.round(t*n))},i=this.canvases?.scene;(i?.w!==r.w||i.h!==r.h)&&(this.canvases&&ds(this.gl,this.canvases),this.canvases=function(e,t){return{smooth:new ee(e,t),scene:((e,t)=>c(e,()=>({...t,light:s(e,`light`,t),depth:s(e,`depth`,t)})))(e,t),haze:l(e,us(t,is)),bloom:Array.from({length:as},(n,r)=>l(e,us(t,2**(r+1))))}}(this.gl,r))}render(e,t,n){let{canvases:r,draw:i,passes:a,shadow:o}=this;if(!r)return;let{smooth:s,scene:c,haze:l,bloom:u}=r;this.writeFrameBlock(e,t,c.h),this.drawShadow(e),s.begin(),this.drawScene(e),s.resolve(c),i.fill(a.haze,l,{uShadow:o.depth,uDepth:c.depth}),this.drawBloom(c,u),i.fill(a.present,null,{uScene:c.light,uHaze:l.light,uBloom:u[0].light},{uDot:n})}writeFrameBlock(e,t,n){let{gl:r}=this,i=function(e){let t=Z(e)+3.95;return b([Math.sin(t),.95,Math.cos(t)])}(e);r.bufferSubData(r.UNIFORM_BUFFER,0,new Float32Array([...ts(t),...function(e,t){let n=b(v([0,1,0],e)),r=v(e,n);return es([[g(n,1/t),0],[g(r,1/t),0],[g(e,-1/t),0],[[0,0,0],1]])}(i,rs),...t.eye,e,...t.forward,n/2/Math.hypot(...t.up),...t.right,0,...t.up,0,...i,0,...function(e){let{foldX:t,foldY:n,offset:r,hue:i,hueScale:a,strength:o,dimness:s}=ea;return[t(e),n(e),2,r(e),o(e),i(e),a(e),440/s(e)]}(e),...function(e){let{axes:t}=q(e),n=(t,n,r)=>Math.exp((Math.cos((t-e*n)*p)-1)/r);return di.map((e,r)=>{let i=r/di.length;return{at:x(t,e),glow:.5+1.5*n(i,.055,.05)+.8*n(i,-.034,.03)}})}(e).flatMap(({at:e,glow:t})=>[...e,t])]))}drawShadow(e){let{gl:t,shadow:n,passes:r,props:i}=this;t.bindFramebuffer(t.FRAMEBUFFER,n.fb),t.viewport(0,0,n.w,n.h),t.enable(t.DEPTH_TEST),t.clear(t.DEPTH_BUFFER_BIT),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(2,4);for(let t of i)t.finish===`solid`&&this.drawProp(t,r.shadow,e);t.disable(t.POLYGON_OFFSET_FILL)}drawScene(e){let{gl:t,draw:n,passes:r,shadow:i,props:a}=this;for(let t of a)this.drawProp(t,r[t.finish],e);t.depthMask(!1),n.added(()=>n.points(r.mote,ss,{uShadow:i.depth})),t.depthMask(!0),t.disable(t.DEPTH_TEST)}drawProp({mesh:e,size:t=0,cut:n,place:r},i,a){let{gl:o,draw:s,shadow:c,passes:l}=this,{axes:u,at:d}=r(a);s.use(i,i===l.shadow?{}:{uShadow:c.depth},{uSize:t},e.corners),o.uniformMatrix4fv(i.uniforms.uPlace,!1,((e,t)=>[...e,t].flatMap((e,t)=>[...e,+(t===3)]))(u,d)),n&&(o.uniform4fv(i.uniforms[`uSlabs[0]`],n.flat()),o.uniform1i(i.uniforms.uSlabCount,n.length)),e.draw()}drawBloom(e,t){let{draw:n,passes:r}=this,i=({light:e},t,i,a)=>n.fill(r.bloom,t,{uSource:e},{uExtract:i,uGain:a});t.forEach((n,r)=>i(r===0?e:t[r-1],n,+(r===0),1)),n.added(()=>{for(let e=t.length-1;e>0;e--)i(t[e],t[e-1],0,os)})}},us=({w:e,h:t},n)=>({w:Math.max(1,Math.ceil(e/n)),h:Math.max(1,Math.ceil(t/n))});function ds(e,{smooth:t,scene:n,haze:r,bloom:i}){t.delete(),d(e,n,r,...i)}function ec(e,t,n){let r=new se,i=new lo(e),a=matchMedia(`(prefers-reduced-motion: reduce)`),o=0,s=performance.now(),c=()=>{if(t.isContextLost())return;let l=performance.now(),u=l-s,d=Math.min(u,50)/1e3;s=l,o+=d*(a.matches?.35:1),r.record(u),i.advance(d);let f=function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));return e.width!==i&&(e.width=i),e.height!==a&&(e.height=a),r}(e);n.resize(e.width,e.height,r.sceneScale(e.width,e.height)),n.render(o,i.view(o,e.width/e.height),f),requestAnimationFrame(c)};c()}function tc(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var n=document.getElementById(`canvas`);if(!(n instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)tc(`This piece needs WebGL2 with floating-point images.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{ec(e,t,new ls(t))}catch(e){if(t.isContextLost())return;console.error(e),tc(`This graphics chip could not run the piece.`)}}})(n);