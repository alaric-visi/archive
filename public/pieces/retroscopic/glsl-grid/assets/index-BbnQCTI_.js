(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var h=.005,sn=.92,n=.006,r=.5,i=.13,a=.55,o=.09,s=2.5,c=20,l=.88,u=36e-5,d=.018,f=class{pitch=0;yaw=0;pitchSpeed=0;yawSpeed=0;distance=8;zoomSpeed=0;driftTime=0;rested=r;pointers=new Map;dragged={x:0,y:0};constructor(e){e.addEventListener(`pointerdown`,t=>{t.button!==0||t.ctrlKey||(e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}))}),e.addEventListener(`pointermove`,e=>this.follow(e));for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>this.pointers.delete(e.pointerId));e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoomSpeed+=e.deltaY*u*this.distance},{passive:!1})}move(e,t){this.turn(t),this.zoom(t);let n=Math.sin(e*.07)*.6;return function(e,t,n){let[r,i,a,o]=[Math.sin(e),Math.cos(e),Math.sin(t),Math.cos(t)],s=[-i*a,r,i*o];return{eye:[-s[0]*n,-s[1]*n,-s[2]*n],axes:[[o,0,a],[r*a,i,-r*o],s]}}(this.pitch+Math.sin(this.driftTime*i)*a,this.yaw+this.driftTime*o,this.distance-n)}follow({pointerId:e,clientX:t,clientY:n}){let r=this.pointers.get(e);if(!r)return;let i=this.spread();this.pointers.set(e,{x:t,y:n}),this.pointers.size===1?this.dragged={x:this.dragged.x+t-r.x,y:this.dragged.y+n-r.y}:this.pointers.size===2&&(this.zoomSpeed+=(i-this.spread())*d)}spread(){let[e,t]=[...this.pointers.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}turn(e){let{x:t,y:i}=this.dragged;if(this.pointers.size>0||t!==0||i!==0)this.rested=0,e>0&&(this.pitchSpeed=i*h/e,this.yawSpeed=t*h/e);else{let t=sn**(e*60);this.pitchSpeed*=t,this.yawSpeed*=t,Math.abs(this.pitchSpeed)+Math.abs(this.yawSpeed)<n&&(this.rested+=e),this.rested>=r&&(this.driftTime+=e)}this.dragged={x:0,y:0},this.pitch+=this.pitchSpeed*e,this.yaw+=this.yawSpeed*e}zoom(e){let t=e*60;this.distance=Math.min(Math.max(this.distance+this.zoomSpeed*t,s),c),this.zoomSpeed*=l**+t}},p={TUBE:0,SLEEVE:1,FITTING:2,CABLE:3,HUB:4,SHELL:5,OUTER_RING:6,INNER_RING:7,STAY:8},m=1.2,e={...p,CELL:2,FIELD:m,SIGHT:22,BALL_COPY:3},g=[3,3,3,2],_=.08,ee=.22,v=e=>({fixed:e,scaled:0}),y=(e,t=0)=>({fixed:t,scaled:e}),b=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],x=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],S=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],C=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],w=e=>x(e,1/Math.hypot(...e)),T=e=>[0,Math.cos(e*2*Math.PI),Math.sin(e*2*Math.PI)],E=class{vertices=[];indices=[];count=0;corner(e,t,n,r,i=1){return this.vertices.push(...e,...t,...n,r,i),this.count++}triangle(e,t,n){this.indices.push(e,t,n)}strip(e,t){for(let n=0;n+1<e.length;n++)this.triangle(e[n],t[n+1],t[n]),this.triangle(e[n],e[n+1],t[n+1])}spin(e,t,n,r,i,a=e=>e){let o=t.along.fixed-e.along.fixed+(t.along.scaled-e.along.scaled)*r,s=t.out.fixed-e.out.fixed+(t.out.scaled-e.out.scaled)*r,c=({along:e,out:t,open:r})=>Array.from({length:n+1},(c,l)=>{let u=T(l/n),d=n=>a(b([e[n],0,0],x(u,t[n]))),f=a(w(b([-s,0,0],x(u,o))));return this.corner(d(`fixed`),d(`scaled`),f,i,r)});this.strip(c(e),c(t))}rod(e,t,n,r,i){let a=w(b(e[1],x(e[0],-1))),o=w(C(a,Math.abs(a[1])<.9?[0,1,0]:[1,0,0])),s=C(a,o),c=e.map(e=>Array.from({length:r+1},(a,c)=>{let[,l,u]=T(c/r),d=b(x(o,l),x(s,u));return this.corner(b(e,x(d,n.fixed)),b(t,x(d,n.scaled)),d,i)}));this.strip(c[0],c[1])}polygon(e,t,n){let r=e.map(e=>this.corner(e.fixed,e.scaled,t,n));for(let e=1;e+1<r.length;e++)this.triangle(r[0],r[e],r[e+1])}build(){return{vertices:new Float32Array(this.vertices),indices:new Uint16Array(this.indices)}}},D=.06,O=9;function k(e){let t=(e,t)=>({from:e,to:t,radius:y(.86),part:p.TUBE}),n=(e,t)=>({from:e,to:t,radius:y(1),part:p.SLEEVE}),r=(e,t)=>({from:e,to:t,radius:y(1.28,.004),part:p.FITTING}),i=Array.from({length:e?O:0},(e,t)=>{let r=.54+(t-4)*.05;return[{from:r-.012,to:r+.012,radius:y(1.08,.004),part:p.SLEEVE},n(r+.012,t===8?.793:r+.038)]}).flat();return[t(.02,.243),r(.243,.287),n(.287,e?.328:.793),...i,r(.793,.837),t(.837,.976),{from:.976,to:1,radius:y(1.52,.004),part:p.FITTING}]}var A=({fixed:e,scaled:t},n)=>e+t*n;function te(e,t,n,r,i){let a=(t,r,a)=>i?e.spin(r,t,n,_,a):e.spin(t,r,n,_,a);t.forEach((e,n)=>{let o=A(e.radius,_),s=e=>e?o-A(e.radius,_):0,[c,l]=[t[n-1],t[n+1]],u=e=>e<0?1/(1-e*60):1,d=(e,t,n)=>({along:v(i?1-e:e-1),out:t,open:n}),f={...e.radius,fixed:e.radius.fixed-r*.7},[p,m]=[s(c)>0,s(l)>0],h=d(e.from+(p?r:0),e.radius,u(s(c))),g=d(e.to-(m?r:0),e.radius,u(s(l)));if(e.to-e.from>D){let[t,n]=[e.from+D/3,e.to-D/3].map(t=>d(t,e.radius,1));a(h,t,e.part),a(t,n,e.part),a(n,g,e.part)}else a(h,g,e.part);p&&(a(d(e.from,c.radius,.5),d(e.from,f,.9),e.part),r>0&&a(d(e.from,f,.9),h,e.part)),m&&(r>0&&a(g,d(e.to,f,.9),e.part),a(d(e.to,f,.9),d(e.to,l.radius,.5),e.part))})}function j(e,t){let n=new E;for(let r of[!1,!0])te(n,k(t),e,t?.005:0,r);return t&&(function(e){for(let t=0;t<8;t++){let n=x(T((t+.5)/8),1.24);e.rod([[-.038,0,0],[.038,0,0]],n,y(.12),6,p.FITTING);for(let t of[-1,1]){let r=Array.from({length:6},(e,r)=>({fixed:[.038*t,0,0],scaled:b(n,x(T(r*t/6),.12))}));e.polygon(r,[t,0,0],p.FITTING)}}}(n),function(e){for(let t=0;t<4;t++)e.rod([[-.95,0,0],[.95,0,0]],x(T((t+.5)/4),1.13),v(.006),6,p.CABLE)}(n)),n.build()}var M=[e=>e,([e,t,n])=>[n,e,t],([e,t,n])=>[t,n,e]];function N(e,t){let n=Array.from({length:t/2+1},(e,n)=>n/(t/2)*Math.PI).map(n=>Array.from({length:t+1},(r,i)=>{let a=b([-Math.cos(n),0,0],x(T(i/t),Math.sin(n)));return e.corner([0,0,0],a,a,p.SHELL)}));for(let t=0;t+1<n.length;t++)e.strip(n[t],n[t+1])}function P(e,t,n,r,i){let a=t.map(([e,t])=>({along:e,out:t,open:1}));a.forEach((t,o)=>e.spin(t,a[(o+1)%a.length],n,ee,r,i))}function F(e,t){let n=new E;return N(n,e),function(e,t){let n=e=>[[v(-.018),y(e,-.006)],[v(-.018),y(e,.006)],[v(.018),y(e,.006)],[v(.018),y(e,-.006)]];P(e,n(1.62),t,p.OUTER_RING,M[0]),P(e,n(1.36),t,p.INNER_RING,M[1])}(n,e),t&&function(e,t){for(let n of M)for(let r of[-1,1]){let i=[[.9,.4],[.985,.375],[.985,.315],[.92,.3]].map(([e,t])=>[y(e*r),y(t)]);P(e,r<0?i.reverse():i,t,p.FITTING,n)}}(n,e/2),n.build()}var I=`// Shared by every shader, after the numbers in constants.ts. The order of this block must match writeFrameBlock in renderer.ts.
layout(std140) uniform Frame {
  mat3 uView;       // turns view directions into world directions
  mat3 uLastView;   // the same, one frame ago
  vec3 uEye;
  float uTime;      // seconds
  vec3 uLastEye;
  float uFrame;     // 0 to 255, repeating
  vec2 uSceneSize;  // pixels
  vec2 uJitter;     // where in its cell this frame samples, in uv units
  float uPillar;    // radii of the pillars and the balls
  float uBall;
  float uRimPower;
  float uHasHistory; // 0 on the first frame after a change of size
};

const float TAU = 6.2831853;
const float STAY_WIRE = 0.003;

/** Screen position (0 to 1) to a view ray, and back. */
vec3 viewRay(vec2 uv){ return vec3((uv*2.0 - 1.0)*vec2(uSceneSize.x/uSceneSize.y, 1.0)*FIELD, 1.0); }
vec2 project(vec3 view){ return view.xy/(view.z*FIELD)*vec2(uSceneSize.y/uSceneSize.x, 1.0)*0.5 + 0.5; }

/** How wide one scene pixel is at a distance of one. */
float pixelAngle(){ return 2.0*FIELD/uSceneSize.y; }

/** Light is carried between frames squeezed into 0 to 1, so that one very bright sample cannot flicker. */
vec2 squeeze(vec2 light){ return light/(1.0 + light); }
vec2 unsqueeze(vec2 light){ return light/max(1.0 - light, 0.02); }

/** Half the thickness to draw a stay with: never much less than a pixel. */
float stayWidth(float distance){ return max(STAY_WIRE, pixelAngle()*distance*0.6); }

float hash(vec3 p){
  p = fract(p*0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y)*p.z);
}
`,L=24,R=2.4,ne=2.4,re=5,z=14,ie=11,B=[`closeStruts`,`closeBalls`,`nearStruts`,`nearBalls`,`hubs`,`stays`,`middleStruts`,`middleBalls`,`farStruts`,`farBalls`],V=class{data=new Float32Array(1024);count=0;clear(){this.count=0}add(e,t,n,r){let i=this.count*4;if(i===this.data.length){let e=new Float32Array(this.data.length*2);e.set(this.data),this.data=e}this.data[i]=e,this.data[i+1]=t,this.data[i+2]=n,this.data[i+3]=r,this.count++}get filled(){return this.data.subarray(0,this.count*4)}},H=class{view;wideMargin;highMargin=Math.hypot(1,m);wide;constructor(e,t){this.view=e,this.wide=m*t,this.wideMargin=Math.hypot(1,this.wide)}distance(e,t,n,r){let{eye:i,axes:[a,o,s]}=this.view,c=e-i[0],l=t-i[1],u=n-i[2],d=c*s[0]+l*s[1]+u*s[2];if(d<-r||d-r>22||Math.abs(c*a[0]+l*a[1]+u*a[2])>d*this.wide+r*this.wideMargin||Math.abs(c*o[0]+l*o[1]+u*o[2])>d*1.2+r*this.highMargin)return 1/0;let f=Math.sqrt(c*c+l*l+u*u);return f-r>22?1/0:f}},U=class{groups=Object.fromEntries(B.map(e=>[e,new V]));collect(e,t){for(let e of B)this.groups[e].clear();let n=new H(e,t),[r,i,a]=e.eye.map(e=>Math.floor(e/2)*2+1);for(let e=r-L;e<=r+L;e+=2)for(let t=i-L;t<=i+L;t+=2)for(let r=a-L;r<=a+L;r+=2)n.distance(e,t,r,R)<1/0&&this.addCell(e,t,r,n)}addCell(e,t,n,r){let{groups:i}=this;r.distance(e,t,n,.4)<z&&i.hubs.add(e,t,n,0),r.distance(e,t,n,1.75)<ie&&i.stays.add(e,t,n,0),this.addStrut(e+1,t,n,0,r),this.addStrut(e,t+1,n,1,r),this.addStrut(e,t,n+1,2,r),this.addBall(e+1,t+1,n+1,r)}addStrut(e,t,n,r,i){let{closeStruts:a,nearStruts:o,middleStruts:s,farStruts:c}=this.groups,l=i.distance(e,t,n,1.05);l!==1/0&&W(l,a,o,s,c).add(e,t,n,r)}addBall(e,t,n,r){let{closeBalls:i,nearBalls:a,middleBalls:o,farBalls:s}=this.groups,c=r.distance(e,t,n,.55);c!==1/0&&W(c,i,a,o,s).add(e,t,n,3)}};function W(e,t,n,r,i){return e<ne?t:e<re?n:e<z?r:i}var G=Object.entries(e).map(([e,t])=>`const float ${e} = ${t.toFixed(4)};`).join(`
`);function K(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
${G}
${I}
#line 1
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??``;throw e.deleteShader(r),Error(`Shader compile failed: ${t}`)}return r}function q(e,t,n){let r=[K(e,e.VERTEX_SHADER,t),K(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(i)}`);let a=e.getUniformBlockIndex(i,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(i,a,0);let o={},s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(o[n]=r)}return{handle:i,uniforms:o}}function J(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}function Y(e,{vertices:t,indices:n}){let r=e.createVertexArray();e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);let i=g.reduce((e,t)=>e+t,0)*Float32Array.BYTES_PER_ELEMENT,a=0;g.forEach((t,n)=>{e.enableVertexAttribArray(n),e.vertexAttribPointer(n,t,e.FLOAT,!1,i,a),a+=t*Float32Array.BYTES_PER_ELEMENT}),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,n,e.STATIC_DRAW);let o=e.createBuffer(),s=g.length;return e.bindBuffer(e.ARRAY_BUFFER,o),e.enableVertexAttribArray(s),e.vertexAttribPointer(s,4,e.FLOAT,!1,0,0),e.vertexAttribDivisor(s,1),e.bindVertexArray(null),t=>{t.count!==0&&(e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,t.filled,e.DYNAMIC_DRAW),e.drawElementsInstanced(e.TRIANGLES,n.length,e.UNSIGNED_SHORT,0,t.count))}}var ae=2e6,X=[1,.85,.7,.55,.42],oe=21,se=60,ce=8,le=.92,ue=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(ae/(e*t)))*X[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<se))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=oe?this.recover():(this.smoothWindows=0,this.step<X.length-1?this.step++:(t>this.fullDetailMs*le&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<ce||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},de=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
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
  sum /= 16.0;
  float keep = smoothstep(uThreshold, uThreshold*3.0 + 1e-4, sum.r);
  fragColor = vec4(sum*keep*uGain, 0.0, 1.0);
}
`,et=`// Lays down the finished lattice at its true brightness, ready for the dust to be added on top.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uPicture;
void main(){ fragColor = vec4(unsqueeze(texture(uPicture, vUv).rg), 0.0, 1.0); }
`,tt=`in vec2 vLight;
out vec4 fragColor;
void main(){
  vec2 p = gl_PointCoord*2.0 - 1.0;
  float soft = max(1.0 - dot(p, p), 0.0);
  fragColor = vec4(vLight*soft*soft, 0.0, 1.0);
}
`,nt=`// Motes drifting through the lattice. They fill a box that follows the camera, wrapping round at its sides.
uniform sampler2D uPicture;
out vec2 vLight;

const float BOX = 14.0;

void main(){
  float id = float(gl_VertexID);
  vec3 seed = vec3(hash(vec3(id, 1.7, 4.1)), hash(vec3(id, 8.3, 2.9)), hash(vec3(id, 5.5, 9.2)));
  float size = hash(vec3(id, 3.3, 6.6));
  vec3 wander = vec3(0.05, 0.08, -0.04)*uTime + 0.15*sin(uTime*0.4*(0.5 + seed) + seed.yzx*TAU);
  vec3 fromEye = mod(seed*BOX + wander - uEye, BOX) - BOX*0.5;

  vec3 view = fromEye*uView;
  float away = length(view);
  vec2 uv = project(view);
  float inFront = step(away, textureLod(uPicture, uv, 0.0).z);
  float pixels = (0.006 + 0.010*size*size)/(max(view.z, 0.1)*pixelAngle());
  float drawn = max(pixels, 1.6);
  float faded = smoothstep(BOX*0.5, BOX*0.25, away)*smoothstep(0.4, 1.2, away);
  float light = inFront*faded*min(pixels*pixels/(drawn*drawn), 1.0)*(0.25 + 0.75*hash(vec3(id, 7.0, 1.0)));

  vLight = light*mix(vec2(0.5, 0.05), vec2(0.7, 0.7), step(0.93, size));
  bool visible = view.z > 0.1 && light > 0.002;
  gl_Position = visible ? vec4(uv*2.0 - 1.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = drawn*2.0;
}
`,rt=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,it=`// The lattice as a distance: plain tubes, hubs and balls. The picture itself is drawn from meshes;
// this is what shadows, contact shading and reflections feel their way through.

/** A point measured from the hub of its cell. */
vec3 fromHub(vec3 p){ return mod(p, CELL) - CELL*0.5; }

/** A cell looks the same from 48 directions, so space is folded on to one of them. x runs along the
    nearest pillar, from 0 at the hub to 1 at the next cell; y and z point away from it, y >= z. */
vec3 fold(vec3 p){
  vec3 a = abs(fromHub(p));
  if (a.x < a.y) a.xy = a.yx;
  if (a.x < a.z) a.xz = a.zx;
  if (a.y < a.z) a.yz = a.zy;
  return a;
}

vec3 nearestBall(vec3 p){ return round(p/CELL)*CELL; }

float hubRadius(){ return uPillar*1.45 + 0.035; }

/** A cube with its edges and corners planed off. */
float sdHub(vec3 a, float size){
  return max(a.x, max((a.x + a.y)*0.7071, (a.x + a.y + a.z)*0.5470)) - size;
}

float plainLattice(vec3 p){
  vec3 a = fold(p);
  // Pillars are as slim as their narrowest part, so that no surface starts out inside its own shadow.
  return min(length(a.yz) - uPillar*0.84, min(length(1.0 - a) - uBall*0.99, sdHub(a, hubRadius())));
}
`,at=`// The green CRT, at full display resolution. Replaces a CSS filter and four animated page layers.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uPageSize; // window size in CSS pixels

const float SHARPEN = 0.45;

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
  vec2 signal = sharpened(vUv) + texture(uBloom, vUv).rg*0.30;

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
`,ot=`// Adds this frame's few samples to the picture carried over from earlier frames.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSolid;
uniform sampler2D uHistory;

const float NEW_LIGHT = 0.12;  // share of each frame that is new, where a sample lands exactly
const float TOLERANCE = 1.6;   // how far old light may stray from its new surroundings

/** Where the matter seen here was on screen one frame ago. */
vec2 previousPosition(float depth){
  vec3 world = uEye + uView*normalize(viewRay(vUv))*depth;
  return project((world - uLastEye)*uLastView);
}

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
  ivec2 size = textureSize(uSolid, 0);
  vec2 position = (vUv - uJitter)*vec2(size);
  ivec2 nearest = ivec2(floor(position));

  vec4 sum = vec4(0.0), softSum = vec4(0.0), mean = vec4(0.0), square = vec4(0.0);
  float total = 0.0, softTotal = 0.0, closest = 0.0, front = SIGHT;
  for (int i = 0; i < 9; i++){
    ivec2 cell = nearest + ivec2(i % 3, i / 3) - 1;
    vec4 light = texelFetch(uSolid, clamp(cell, ivec2(0), size - 1), 0);
    vec2 away = vec2(cell) + 0.5 - position;
    float weight = exp(-4.0*dot(away, away));
    sum += light*weight;
    total += weight;
    float softWeight = exp(-1.3*dot(away, away));
    softSum += light*softWeight;
    softTotal += softWeight;
    closest = max(closest, weight);
    front = min(front, light.z); // edges move with whatever is in front
    mean += light;
    square += light*light;
  }
  vec4 current = sum/total;
  vec4 soft = softSum/softTotal; // for places with no past to smooth out their edges
  mean /= 9.0;
  vec4 spread = sqrt(max(square/9.0 - mean*mean, 0.0))*TOLERANCE + 0.004;

  vec2 before = previousPosition(front);
  bool known = uHasHistory > 0.5 && all(greaterThan(before, vec2(0.0))) && all(lessThan(before, vec2(1.0)));
  if (!known){
    fragColor = soft;
    return;
  }
  vec4 history = sharpSample(uHistory, before);
  // Something nearer was here a frame ago, so what lies behind it is only now coming into view.
  bool uncovered = history.z < length(uEye + uView*normalize(viewRay(vUv))*front - uLastEye)*0.9;
  history = clamp(history, mean - spread, mean + spread);
  fragColor = max(uncovered ? mix(history, soft, 0.6) : mix(history, current, NEW_LIGHT*closest), 0.0);
}
`,st=`// Lights the lattice for some of the pixels, at a slightly different spot each frame.
in vec3 vWorld;
in vec3 vNormal;
flat in float vPart;
in float vOpen;
out vec4 fragColor; // light, energy (both squeezed), distance

// Noise whose errors cancel between neighbours, and between frames.
float ditherNoise(){
  float still = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  return fract(still + uFrame*0.61803399);
}

void main(){
  vec3 dir = normalize(vWorld - uEye);
  vec3 normal = normalize(vNormal);
  vec2 light = gl_FrontFacing ? shade(vWorld, dir, normal, vPart, vOpen, ditherNoise()) : inside(vWorld, dir, normal);
  fragColor = vec4(squeeze(max(light, 0.0)), distance(vWorld, uEye), 1.0);
}
`,ct=`// Places one copy of a part. See meshes.ts for how the corners are stored.
layout(location = 0) in vec3 aFixed;
layout(location = 1) in vec3 aScaled;
layout(location = 2) in vec3 aNormal;
layout(location = 3) in vec2 aKind;     // what it is made of, and how open it is
layout(location = 4) in vec4 aInstance; // where its middle is, then the axis it runs along or BALL_COPY
out vec3 vWorld;
out vec3 vNormal;
flat out float vPart;
out float vOpen;

const float NEAR = 0.3; // the lens cuts pillars open here as it passes through them

vec3 along(vec3 v, float axis){ return axis < 0.5 ? v : axis < 1.5 ? v.zxy : v.yzx; }
vec2 turned(vec2 v, float angle){ return mat2(cos(angle), sin(angle), -sin(angle), cos(angle))*v; }

/** The gyroscope rings tumble, each ball's at its own moment. */
vec3 tumbled(vec3 v){
  float angle = uTime*0.45 + hash(aInstance.xyz + 7.3)*TAU;
  if (aKind.x == OUTER_RING) v.xy = turned(v.xy, angle);
  if (aKind.x == INNER_RING) v.yz = turned(v.yz, -1.7*angle);
  return v;
}

/** The radius that a part's scaled half is a multiple of. */
float size(){
  if (aKind.x == STAY) return stayWidth(distance(aInstance.xyz + aFixed, uEye));
  return aInstance.w == BALL_COPY ? uBall : uPillar;
}

void main(){
  vPart = aKind.x;
  vOpen = aKind.y;
  float axis = aInstance.w == BALL_COPY ? 0.0 : aInstance.w;
  vWorld = aInstance.xyz + along(tumbled(aFixed + aScaled*size()), axis);
  vNormal = along(tumbled(aNormal), axis);

  vec3 view = (vWorld - uEye)*uView;
  vec2 screen = view.xy/FIELD*vec2(uSceneSize.y/uSceneSize.x, 1.0);
  float depth = (view.z*(SIGHT + NEAR) - 2.0*SIGHT*NEAR)/(SIGHT - NEAR);
  gl_Position = vec4(screen - uJitter*2.0*view.z, depth, view.z);
}
`,lt=`// What the lattice is made of, and how light falls on it. Everything is a pair of brightnesses:
// x is ordinary light, y is energy, which the tube shows as a hotter colour.

struct Surface {
  float albedo;
  float gloss;
  vec2 glow;
};

vec3 sunDirection(){ return normalize(vec3(sin(uTime*0.3), 0.6, cos(uTime*0.3))); }

/** 1 on a thin line at every whole number. Fades out where it would be finer than a pixel. */
float seam(float x, float width, float pixel){
  float fromLine = abs(fract(x - 0.5) - 0.5);
  float soft = max(pixel, 1e-4);
  return (1.0 - smoothstep(width, width + soft, fromLine))*clamp(1.5 - 3.0*soft, 0.0, 1.0);
}

float ballBeat(vec3 centre){ return 0.65 + 0.35*sin(uTime*1.3 + hash(centre)*TAU); }

/** Which of the three axes the nearest pillar follows. */
vec3 pillarAxis(vec3 p){
  vec3 a = abs(fromHub(p));
  if (a.x >= a.y && a.x >= a.z) return vec3(1.0, 0.0, 0.0);
  return a.y >= a.z ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
}

/** Bursts of energy running along each pillar. */
float pulse(vec3 p, vec3 axis){
  vec3 line = floor(p/CELL)*(1.0 - axis) + axis*37.0;
  float seed = hash(line);
  float heading = seed > 0.5 ? 1.0 : -1.0;
  float behind = fract(dot(p, axis)*heading/14.0 - uTime*(0.10 + 0.10*seed) + seed*17.0);
  return exp(-behind*26.0)*smoothstep(0.0, 0.004, behind);
}

/** \`pixel\` is the width of a pixel where it lands on the surface. */
Surface surfaceAt(vec3 p, float part, float pixel){
  vec3 a = fold(p);
  vec3 cell = floor(p/CELL);
  vec3 side = sign(fromHub(p));

  if (part == SHELL){
    // The shell is cut open along three great circles, and at six round ports, where its lit core shows.
    vec3 b = (1.0 - a)/uBall; // b.x <= b.y <= b.z
    float gap = min(b.x - 0.05, length(b.xy) - 0.30);
    if (gap < 0.0){
      float mesh = max(seam(b.y*9.0, 0.10, pixel*9.0/uBall), seam(b.x*9.0, 0.10, pixel*9.0/uBall));
      float depth = smoothstep(0.0, -0.03, gap);
      return Surface(0.1, 0.0, vec2(1.2, 1.1)*ballBeat(nearestBall(p))*(1.0 - 0.45*mesh)*depth);
    }
    float fromPort = length(b.xy)*5.0; // panels ring each port
    float plate = hash(nearestBall(p)*3.0 + side + floor(fromPort)*5.0);
    float seams = max(seam(fromPort, 0.03, pixel*5.0/uBall), seam((b.y - b.x)*2.5 + 0.5, 0.015, pixel*2.5/uBall));
    return Surface(mix(0.80 + 0.20*plate, 0.25, seams), 0.85 + 0.15*plate, vec2(0.0));
  }
  if (part == OUTER_RING || part == INNER_RING){
    vec3 c = p - nearestBall(p);
    float turn = atan(c.y + c.z*0.5, c.x)*48.0/TAU;
    return Surface(mix(0.95, 0.25, seam(turn, 0.12, pixel*48.0/(TAU*uBall))), 1.0, vec2(0.05, 0.02));
  }
  if (part == STAY){
    float along = dot(a, vec3(0.57735));
    float fromBead = fract(along - uTime*0.12 + hash(cell + side)) - 0.5;
    float bead = exp(-900.0*fromBead*fromBead);
    return Surface(0.5, 0.4, vec2(0.6, 0.8)*bead);
  }

  vec3 axis = pillarAxis(p);
  float energy = pulse(p, axis);
  if (part == CABLE) return Surface(0.45, 0.6, vec2(1.2, 2.0)*energy);

  float round8 = atan(a.z, a.y)*8.0/TAU; // 0 to 1 across one eighth of the way round
  float turnPixel = pixel*8.0/(TAU*uPillar);
  vec3 plateId = cell*7.0 + side*3.0 + axis*11.0;

  if (part == HUB){
    float edge = seam((a.y + a.z)/hubRadius()*2.0, 0.03, pixel*2.0/hubRadius());
    float lamp = smoothstep(0.012, 0.007, a.x - a.y + a.z*0.6)*step(0.35, hash(plateId));
    return Surface(mix(0.75, 0.2, edge), 0.7, vec2(0.7, 0.9)*lamp);
  }
  if (part == FITTING) return Surface(0.95, 0.9, vec2(0.0));

  // Tube and sleeve: plates of differing sheen, divided by seams, with a scatter of small lit windows.
  float row = part == SLEEVE ? (a.x - 0.54)/0.10 + 0.5 : a.x*18.0; // a plate covers two ribs
  float rowPixel = pixel*(part == SLEEVE ? 10.0 : 18.0);
  float plate = hash(plateId + floor(row));
  float seams = max(seam(row, 0.03, rowPixel), seam(part == SLEEVE ? round8 : round8*2.0, 0.02, turnPixel*2.0)*0.5);
  if (part == SLEEVE) return Surface(mix(0.84 + 0.16*plate, 0.35, seams), 0.6 + 0.4*plate, vec2(0.6, 0.5)*energy*0.3);

  vec2 pane = abs(vec2(fract(row), fract(round8*2.0)) - 0.5);
  float lit = step(0.72, hash(plateId + vec3(floor(row), floor(round8*2.0), 9.0)));
  float window = lit*smoothstep(0.24, 0.18, pane.x)*smoothstep(0.30, 0.24, pane.y)*clamp(1.6 - rowPixel*2.5, 0.0, 1.0);
  return Surface(mix(0.6 + 0.3*plate, 0.2, seams), 0.5 + 0.4*plate, vec2(0.7, 0.5)*window + vec2(0.6, 0.6)*energy);
}

/** How open the space above a surface is: corners and crevices come out darker. */
float openness(vec3 p, vec3 normal){
  float closed = (0.03 - plainLattice(p + normal*0.03))*10.0;
  closed += (0.08 - plainLattice(p + normal*0.08))*4.0;
  closed += (0.22 - plainLattice(p + normal*0.22))*1.6;
  return clamp(1.0 - closed, 0.0, 1.0);
}

float shadow(vec3 p, vec3 dir, float dither){
  float light = 1.0;
  float t = 0.03 + 0.03*dither;
  for (int i = 0; i < 14; i++){
    float d = plainLattice(p + dir*t);
    light = min(light, 0.5 + 0.5*d/(0.05*t + 0.002));
    if (light < 0.02 || t > 5.0) break;
    t += clamp(d, 0.02, 0.8);
  }
  light = clamp(light, 0.0, 1.0);
  return light*light*(3.0 - 2.0*light);
}

/** Light from the core of the nearest ball. It has no shadow, but fades fast. */
float coreLight(vec3 p, vec3 normal){
  vec3 centre = nearestBall(p);
  vec3 toBall = centre - p;
  float distance2 = dot(toBall, toBall);
  float facing = 0.35 + 0.65*max(dot(normal, toBall)/sqrt(distance2), 0.0);
  return ballBeat(centre)*facing*uBall*uBall*1.1/(distance2 + 0.02)*smoothstep(uBall*0.9, uBall*1.3, sqrt(distance2));
}

float fog(float t){ return exp(-max(t - 2.5, 0.0)*0.23); }

/** The lattice mirrored in itself, drawn plainly. */
vec2 reflection(vec3 p, vec3 dir, float dither){
  float t = 0.05 + 0.05*dither;
  float d = 1.0;
  for (int i = 0; i < 12 && t < 6.0; i++){
    d = plainLattice(p + dir*t);
    if (d < 0.004*t) break;
    t += d;
  }
  if (d > 0.02*t) return vec2(0.0);
  vec3 q = p + dir*t;
  vec3 a = fold(q);
  vec3 axis = pillarAxis(q);
  bool isBall = length(1.0 - a) < uBall*1.08;
  vec3 normal = normalize(isBall ? q - nearestBall(q) : fromHub(q)*(1.0 - axis));
  float facing = max(dot(normal, sunDirection()), 0.0);
  float rim = pow(max(1.0 - abs(dot(normal, dir)), 0.0), 3.0);
  vec2 light = vec2(0.05 + 0.45*facing + 0.5*rim, 0.0) + coreLight(q, normal);
  if (isBall) light += vec2(0.5, 0.6)*smoothstep(0.10, 0.04, (1.0 - a.x)/uBall)*ballBeat(nearestBall(q));
  else light += vec2(0.8, 1.0)*pulse(q, axis);
  return light*fog(t);
}

vec2 shade(vec3 p, vec3 dir, vec3 normal, float part, float crevice, float dither){
  float t = distance(p, uEye);
  float pixel = pixelAngle()*t;
  float facing = clamp(-dot(normal, dir), 0.0, 1.0); // rounding can push it past 1, and pow() must not see that
  Surface surface = surfaceAt(p, part, pixel/max(facing, 0.25));

  vec3 sun = sunDirection();
  float diffuse = max(dot(normal, sun), 0.0);
  float lit = diffuse > 0.0 ? shadow(p + normal*0.008, sun, dither)*crevice : 0.0;
  float open = openness(p, normal)*crevice;
  float shine = pow(max(dot(reflect(dir, normal), sun), 0.0), mix(18.0, 90.0, surface.gloss));
  float rim = pow(1.0 - facing, uRimPower);

  vec2 light = vec2(surface.albedo*(open*(0.06 + 0.20*facing) + 0.95*diffuse*lit), 0.0);
  light += surface.albedo*coreLight(p, normal)*open*vec2(1.0, 0.35);
  light += vec2(0.95, 0.10)*rim*(0.25 + 0.75*open)*(0.5 + 0.5*surface.albedo);
  light += vec2(1.6, 1.3)*shine*lit*surface.gloss;

  float mirror = surface.gloss*(0.10 + 0.55*pow(1.0 - facing, 3.0))*open;
  if (mirror > 0.05 && part != STAY && part != CABLE && t < 8.0){
    light += mirror*reflection(p + normal*0.008, reflect(dir, normal), dither)*smoothstep(0.05, 0.09, mirror)*smoothstep(8.0, 5.0, t);
  }
  // Wires widened to a pixel are dimmed to match, so they fade with distance and never break up.
  float thinness = part == STAY ? min(STAY_WIRE/stayWidth(t), 1.0) : 1.0;
  return (light + surface.glow)*thinness*fog(t);
}

/** The inside of a pillar or ball that the lens has cut open: a dark bore with energy running down it. */
vec2 inside(vec3 p, vec3 dir, vec3 normal){
  float energy = pulse(p, pillarAxis(p));
  float facing = abs(dot(normal, dir));
  float hoops = seam(fold(p).x*20.0, 0.12, 0.1);
  return vec2(0.03 + 0.10*facing + 0.25*hoops, 0.0) + vec2(0.7, 0.9)*energy;
}
`,ut=1.6,Z=16,dt=7e3,en=6,tn=.75,nn=.45,rn=40,an=class{gl;passes;meshes;emptyVao;visible=new U;targets=null;lastView=null;frame=0;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,rn*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW),this.emptyVao=e.createVertexArray();let t=t=>q(e,rt,t);this.passes={solid:q(e,ct,it+lt+st),resolve:t(ot),copy:t(et),dust:q(e,nt,tt),bloom:t(de),present:t(at)},this.meshes={closeStruts:Y(e,j(36,!0)),nearStruts:Y(e,j(12,!0)),middleStruts:Y(e,j(7,!1)),farStruts:Y(e,function(e){let t=new E,n=e=>({along:v(e),out:y(1),open:1});return t.spin(n(-1),n(1),e,_,p.SLEEVE),t.build()}(6)),closeBalls:Y(e,F(64,!0)),nearBalls:Y(e,F(32,!0)),middleBalls:Y(e,F(16,!1)),farBalls:Y(e,function(e){let t=new E;return N(t,e),t.build()}(8)),hubs:Y(e,function(){let e=new E,t=[-1,1],n=1/(1+Math.SQRT2),r=[[1,n,n],[n,1,n],[n,n,1]].flatMap(([e,n,r])=>t.flatMap(i=>t.flatMap(a=>t.map(t=>[e*i,n*a,r*t])))),i=[-1,0,1],a=i.flatMap(e=>i.flatMap(t=>i.map(n=>[e,t,n]))).filter(e=>S(e,e)>0);for(let t of a){let n=w(t),i=Math.max(...r.map(e=>S(e,n))),a=w(C(n,Math.abs(n[0])<.9?[1,0,0]:[0,1,0])),o=e=>Math.atan2(S(e,C(n,a)),S(e,a)),s=r.filter(e=>S(e,n)>i-1e-6).sort((e,t)=>o(e)-o(t));e.polygon(s.map(e=>({fixed:x(e,.035),scaled:x(e,1.45)})),n,p.HUB)}return e.build()}()),stays:Y(e,function(){let e=new E,[t,n]=[.05,.92];for(let r=0;r<8;r++){let i=[r&1?1:-1,r&2?1:-1,r&4?1:-1];e.rod([x(i,t),x(i,n)],[0,0,0],y(1),4,p.STAY)}return e.build()}())},e.frontFace(e.CW)}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===i)return;this.freeTargets();let a=(e,t)=>function(e,t,n,r){let i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texStorage2D(e.TEXTURE_2D,1,t===2?e.RG16F:e.RGBA16F,n,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let a=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0);let o=e.checkFramebufferStatus(e.FRAMEBUFFER);if(o!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${o.toString(16)}`);return{fb:a,tex:i,w:n,h:r}}(this.gl,e,Math.max(1,Math.ceil(r/t)),Math.max(1,Math.ceil(i/t))),o=a(4,ut);this.targets={solid:o,solidDepth:function(e,t){let n=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,n),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t.w,t.h),e.bindFramebuffer(e.FRAMEBUFFER,t.fb),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,n),n}(this.gl,o),picture:a(4,1),previousPicture:a(4,1),scene:a(2,1),bloom:Array.from({length:en},(e,t)=>a(2,2**(t+1)))},this.lastView=null}render(e,t){this.targets&&(this.writeFrameBlock(e,t,this.targets),this.drawSolids(this.targets,t),this.blendOverTime(this.targets),this.drawDust(this.targets),this.drawBloom(this.targets),this.present(this.targets),this.lastView=t,this.frame++)}writeFrameBlock(e,t,{scene:n,solid:r}){let i=this.lastView??t,a=({axes:e})=>e.flatMap(e=>[...e,0]),o=this.frame%Z+1;this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,new Float32Array([...a(t),...a(i),...t.eye,e,...i.eye,this.frame%256,n.w,n.h,(Q(o,2)-.5)/r.w,(Q(o,3)-.5)/r.h,.08+.04*Math.sin(e*.27+1),.22+.08*Math.sin(e*.17+2),3+2*Math.sin(e*.11),+!!this.lastView]))}drawSolids({solid:e,scene:t},n){let{gl:r}=this;this.visible.collect(n,t.w/t.h),r.bindFramebuffer(r.FRAMEBUFFER,e.fb),r.viewport(0,0,e.w,e.h),r.clearBufferfv(r.COLOR,0,[0,0,22,1]),r.clearBufferfv(r.DEPTH,0,[1]),r.useProgram(this.passes.solid.handle),r.enable(r.DEPTH_TEST);for(let e of B)this.meshes[e](this.visible.groups[e]);r.disable(r.DEPTH_TEST),r.invalidateFramebuffer(r.FRAMEBUFFER,[r.DEPTH_ATTACHMENT])}blendOverTime(e){[e.picture,e.previousPicture]=[e.previousPicture,e.picture],this.fullscreen(this.passes.resolve,e.picture,{uSolid:e.solid,uHistory:e.previousPicture})}drawDust({picture:e,scene:t}){let{copy:n,dust:r}=this.passes;this.fullscreen(n,t,{uPicture:e}),this.adding(()=>{this.use(r,{uPicture:e}),this.gl.drawArrays(this.gl.POINTS,0,dt)})}drawBloom({scene:e,bloom:t}){let{gl:n,passes:{bloom:r}}=this,i=(e,t,i,a)=>{n.useProgram(r.handle),n.uniform1f(r.uniforms.uThreshold,i),n.uniform1f(r.uniforms.uGain,a),this.fullscreen(r,t,{uSource:e})};t.forEach((n,r)=>i(r===0?e:t[r-1],n,r===0?nn:0,1)),this.adding(()=>{for(let e=t.length-1;e>0;e--)i(t[e],t[e-1],0,tn)})}present({scene:e,bloom:t}){let{present:n}=this.passes;this.gl.useProgram(n.handle),this.gl.uniform2f(n.uniforms.uPageSize,window.innerWidth,window.innerHeight),this.fullscreen(n,null,{uScene:e,uBloom:t[0]})}use(e,t){let{gl:n}=this;n.useProgram(e.handle),n.bindVertexArray(this.emptyVao),Object.entries(t).forEach(([t,{tex:r}],i)=>{n.activeTexture(n.TEXTURE0+i),n.bindTexture(n.TEXTURE_2D,r),n.uniform1i(e.uniforms[t],i)})}fullscreen(e,t,n={}){let{gl:r}=this;this.use(e,n),r.bindFramebuffer(r.FRAMEBUFFER,t?.fb??null),r.viewport(0,0,t?.w??r.canvas.width,t?.h??r.canvas.height),r.drawArrays(r.TRIANGLES,0,3)}adding(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),e(),t.disable(t.BLEND)}freeTargets(){if(!this.targets)return;let{solid:e,solidDepth:t,picture:n,previousPicture:r,scene:i,bloom:a}=this.targets;this.gl.deleteRenderbuffer(t);for(let t of[e,n,r,i,...a])J(this.gl,t);this.targets=null}};function Q(e,t){let n=0;for(let r=e,i=1/t;r>0;r=Math.floor(r/t),i/=t)n+=r%t*i;return n}function on(e,t,n){let r=new f(e),i=new ue,a=0,o=performance.now(),s=()=>{if(t.isContextLost())return;let c=performance.now(),l=c-o,u=Math.min(l,50)/1e3;o=c,a+=u,i.record(l),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),n.resize(e.width,e.height,i.sceneScale(e.width,e.height)),n.render(a,r.move(a,u)),requestAnimationFrame(s)};s()}function $(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var t=document.getElementById(`canvas`);if(!(t instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)$(`This piece needs WebGL2 with half-float textures.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{on(e,t,new an(t))}catch(e){if(t.isContextLost())return;console.error(e),$(`This graphics chip could not run the piece.`)}}})(t);