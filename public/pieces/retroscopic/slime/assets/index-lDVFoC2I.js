(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var r=.35,at=2.5,n=class{across=0;upward=0;depth=0;pressed=!1;idle=1/0;move({clientX:e,clientY:t}){this.across=e/window.innerWidth*2-1,this.upward=1-t/window.innerHeight*2,this.idle=0}press(e){this.move(e),this.pressed=!0}release(){this.pressed=!1}leave(){this.pressed=!1,this.idle=1/0}advance(e){this.idle+=e;let t=this.idle<at?r:0,n=this.pressed?1:t;this.depth+=(n-this.depth)*(1-Math.exp(-9*e))}},e={CELLS:400,BUBBLES:384},i=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${Object.entries(e).map(([e,t])=>`const int ${e} = ${t};`).join(`
`)}
// Shared by every shader, after the numbers from shared.ts.
// The block's layout must match writeFrameBlock() in renderer.ts.
layout(std140) uniform Frame {
  vec4 uEye;        // xyz, w = seconds
  vec4 uForward;    // xyz, w = how far the flow has got
  vec4 uRight;      // from the middle of the picture to its right edge, one unit from the eye
  vec4 uUp;         // the same, to its top edge
  vec4 uMap;        // the part of the world on the map: middle, then size
  vec4 uFinger;     // xy, z = how hard it presses
};
#define uTime uEye.w
#define uFlow uForward.w

const float TAU = 6.28318531;
const float WARP = 1.4;              // how far the original formula drags the slime about
const vec3 LAMP = normalize(vec3(-0.50, 0.52, 0.80));

vec2 mapUv(vec2 p){ return (p - uMap.xy)/uMap.zw + 0.5; }
vec2 worldAt(vec2 uv){ return (uv - 0.5)*uMap.zw + uMap.xy; }

float sq(float x){ return x*x; }

float hash11(float n){
  n = fract(n*0.1031);
  n *= n + 33.33;
  return fract(2.0*n*n);
}
vec3 hash32(vec2 p){
  vec3 q = fract(p.xyx*vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yxz + 33.33);
  return fract((q.xxy + q.yzz)*q.zyx);
}

// Smooth reading (B-spline) of an image, or of one of its smaller copies.
vec4 smoothly(sampler2D image, vec2 uv, int copy){
  vec2 size = vec2(textureSize(image, copy));
  float lod = float(copy);
  vec2 at = uv*size - 0.5, f = fract(at);
  at -= f;
  vec2 g = 1.0 - f;
  vec2 w0 = g*g*g/6.0, w3 = f*f*f/6.0;
  vec2 w1 = 2.0/3.0 - 0.5*f*f*(2.0 - f), w2 = 1.0 - w0 - w1 - w3;
  vec2 a = w0 + w1, b = w2 + w3;
  vec2 lo = (at - 0.5 + w1/a)/size, hi = (at + 1.5 + w3/b)/size;
  return a.y*(a.x*textureLod(image, lo, lod) + b.x*textureLod(image, vec2(hi.x, lo.y), lod))
       + b.y*(a.x*textureLod(image, vec2(lo.x, hi.y), lod) + b.x*textureLod(image, hi, lod));
}

// ---- bubbles in the froth. Each is (x, y, age in seconds, seed). ----

float bubbleLife(vec4 b){ return 5.0 + 13.0*hash11(b.w*7919.0); }
float bubblePopping(vec4 b){ return smoothstep(bubbleLife(b) - 0.10, bubbleLife(b), b.z); }
float bubbleRadius(vec4 b){
  float full = 0.010 + 0.062*pow(hash11(b.w*3571.0), 5.0) + 0.012*hash11(b.w*1277.0);
  return full*smoothstep(0.0, 0.4*bubbleLife(b), b.z);
}
// Corners of a unit square, for sprites.
#define CORNER (vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1))*2.0 - 1.0)

#line 1
`;function a(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);if(e.shaderSource(r,i+n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`Shader compile failed: ${e.getShaderInfoLog(r)}`);return r}function o(e,t,n){let r=[a(e,e.VERTEX_SHADER,t),a(e,e.FRAGMENT_SHADER,n)],i=e.createProgram();for(let t of r)e.attachShader(i,t);e.linkProgram(i);for(let t of r)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(i)}`);let o=e.getUniformBlockIndex(i,`Frame`);o!==e.INVALID_INDEX&&e.uniformBlockBinding(i,o,0);let s={},c=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<c;t++){let n=e.getActiveUniform(i,t)?.name,r=n&&e.getUniformLocation(i,n);n&&r&&(s[n]=r)}return{handle:i,uniforms:s}}function s(e,t,{w:n,h:r},i=!1){let a=t.endsWith(`32F`)?e.NEAREST:e.LINEAR,o=i?Math.floor(Math.log2(Math.max(n,r)))+1:1,s=e.createTexture();e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,o,e[t],n,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,i?e.LINEAR_MIPMAP_LINEAR:a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let c=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER);if(l!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${l.toString(16)}`);return{fb:c,tex:s,w:n,h:r}}function c(e,{tex:t}){e.bindTexture(e.TEXTURE_2D,t),e.generateMipmap(e.TEXTURE_2D)}function l(e,...t){for(let{fb:n,tex:r}of t)e.deleteFramebuffer(n),e.deleteTexture(r)}var u=class{front;back;constructor(e){this.front=e(),this.back=e()}get latest(){return this.front}get both(){return[this.front,this.back]}advance(e){e(this.back,this.front),[this.front,this.back]=[this.back,this.front]}},d=17e5,f=[1,.85,.7,.55,.42],ee=21,p=60,m=8,h=.92,g=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(d/(e*t)))*f[this.step]}get detail(){return f[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<p))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=ee?this.recover():(this.smoothWindows=0,this.step<f.length-1?this.step++:(t>this.fullDetailMs*h&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<m||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},te=1.1,ne=4.2,_=.5,v=.05,y=.03,b=2.2,x=1.06,S=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function C(e,t,n){let[r,i,a,o]=[Math.sin(e),Math.cos(e),Math.sin(t),Math.cos(t)],s=[-a*r,o*r,-i],c=[o,a,0],l=[-a*i,o*i,r],u=Math.min(b,Math.max(1,1/n))*te/ne;return{eye:S(s,-4.2),forward:s,right:S(c,u*n),up:S(l,u)}}function w({eye:e,forward:t,right:n,up:r},i,a){let o=t.map((e,t)=>e+n[t]*i+r[t]*a),s=e[2]/Math.max(-o[2],.05);return[e[0]+o[0]*s,e[1]+o[1]*s]}function T(e){let t=[-1,1],n=t.flatMap(n=>t.flatMap(r=>{let i=C(_+r*y,n*v,e);return t.flatMap(e=>t.map(t=>w(i,e,t)))})),r=n.map(([e])=>e),i=n.map(([,e])=>e),[a,o,s,c]=[Math.min(...r),Math.max(...r),Math.min(...i),Math.max(...i)];return{x:(a+o)/2,y:(s+c)/2,width:(o-a)*x,height:(c-s)*x}}var re=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,E=class{gl;noVertices;constructor(e){this.gl=e,this.noVertices=e.createVertexArray()}pass(e){return o(this.gl,re,e)}fill(e,t,n,r={}){let{gl:i}=this;this.use(e,n,r),i.bindFramebuffer(i.FRAMEBUFFER,t?.fb??null),i.viewport(0,0,t?.w??i.canvas.width,t?.h??i.canvas.height),i.drawArrays(i.TRIANGLES,0,3)}sprites(e,t,n){this.use(e,n),this.blended(()=>this.gl.drawArraysInstanced(this.gl.TRIANGLE_STRIP,0,4,t))}points(e,t,n){this.use(e,n),this.blended(()=>this.gl.drawArrays(this.gl.POINTS,0,t))}blended(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),e(),t.disable(t.BLEND)}use({handle:e,uniforms:t},n,r={}){let{gl:i}=this;i.useProgram(e),i.bindVertexArray(this.noVertices),Object.entries(n).forEach(([e,{tex:n}],r)=>{i.activeTexture(i.TEXTURE0+r),i.bindTexture(i.TEXTURE_2D,n),i.uniform1i(t[e]??null,r)});for(let[e,n]of Object.entries(r))i.uniform1f(t[e]??null,n)}},D=`// A thin film: clear in the middle, bright at the rim, with the lamp mirrored on its near and far sides.
in vec3 vWorld;
flat in vec4 vBall;
flat in vec2 vNature;
out vec4 fragColor;
uniform sampler2D uRelief;

void main(){
  vec3 ray = normalize(vWorld - uEye.xyz), toBall = uEye.xyz - vBall.xyz;
  float along = dot(ray, toBall), miss = sqrt(max(dot(toBall, toBall) - along*along, 0.0))/vBall.w;
  float pixel = length(toBall)*uRight.w/vBall.w;
  float edge = smoothstep(1.0 + pixel, 1.0 - pixel, miss);
  if (edge <= 0.0) discard;

  float halfway = sqrt(max(1.0 - miss*miss, 0.0))*vBall.w;
  vec3 near = uEye.xyz + ray*(-along - halfway), far = uEye.xyz + ray*(-along + halfway);
  vec3 normal = (near - vBall.xyz)/vBall.w, back = (vBall.xyz - far)/vBall.w;
  float above = smoothstep(-0.10, 0.12, (near.z - textureLod(uRelief, mapUv(near.xy), 0.0).r)/vBall.w);

  float facing = max(dot(-ray, normal), 0.0);
  float film = 2.0 + 5.0*vNature.y + 4.0*(1.0 - normal.z) + 0.6*sin(normal.x*4.0 + uTime*0.8);
  vec3 tint = mix(vec3(1.0), 0.5 + 0.5*cos(TAU*(film*facing*vec3(0.80, 1.0, 1.24))), 0.40)*vec3(0.92, 1.05, 0.90);
  float blur = clamp(pixel*1.6, 0.03, 0.4);
  float shine = fresnel(facing, 0.055);
  vec3 light = (room(reflect(ray, normal), blur) + 0.45*room(reflect(ray, back), blur*1.6))*shine*tint;
  float rim = pow(1.0 - facing, 3.0);
  light += vec3(0.20, 0.42, 0.10)*rim*0.55*tint;

  float there = edge*above*(1.0 - vNature.x);
  fragColor = vec4(light, 0.10 + 0.42*rim)*there;
}
`,O=`// A square facing the eye around each bubble of the froth.
uniform sampler2D uBubbles;
uniform sampler2D uRelief;
out vec3 vWorld;
flat out vec4 vBall;       // middle and radius
flat out vec2 vNature;     // how far it has popped, and its chance
void main(){
  vec4 bubble = texelFetch(uBubbles, ivec2(gl_InstanceID, 0), 0);
  float popping = bubblePopping(bubble), radius = bubbleRadius(bubble)*(1.0 + 0.35*popping);
  float height = textureLod(uRelief, mapUv(bubble.xy), 2.0).r;
  vBall = vec4(bubble.xy, height + radius*0.12, radius);
  vNature = vec2(popping, bubble.w);
  vWorld = vBall.xyz + (normalize(uRight.xyz)*CORNER.x + normalize(uUp.xyz)*CORNER.y)*radius*1.12;
  vec3 fromEye = vWorld - uEye.xyz;
  float depth = dot(fromEye, uForward.xyz);
  vec2 at = vec2(dot(fromEye, uRight.xyz)/dot(uRight.xyz, uRight.xyz), dot(fromEye, uUp.xyz)/dot(uUp.xyz, uUp.xyz));
  gl_Position = vec4(at/depth, 0.0, 1.0);
}
`,k=`// One step for every bubble in the froth: slide into the creases, and make room for each other.
out vec4 fragColor;
uniform sampler2D uBubbles;
uniform sampler2D uRelief;
uniform float uTick;    // 0 on the first step

void main(){
  int id = int(gl_FragCoord.x);
  vec4 bubble = texelFetch(uBubbles, ivec2(id, 0), 0);
  if (uTick < 0.5 || bubble.z > bubbleLife(bubble)){
    vec3 chance = hash32(vec2(float(id), mod(uTick, 9973.0) + 0.5));
    fragColor = vec4(worldAt(chance.xy), 0.0, chance.z);
    if (uTick < 0.5) fragColor.z = chance.x*bubbleLife(fragColor);
    return;
  }

  vec2 downhill = -textureLod(uRelief, mapUv(bubble.xy), 2.0).yz;
  vec2 push = downhill*0.0011/(1.0 + length(downhill));
  float radius = bubbleRadius(bubble);
  for (int i = 0; i < BUBBLES; i++){
    vec4 other = texelFetch(uBubbles, ivec2(i, 0), 0);
    vec2 apart = bubble.xy - other.xy;
    float distance = length(apart) + 1e-5, overlap = (radius + bubbleRadius(other))*0.93 - distance;
    if (i != id && overlap > 0.0) push += apart/distance*overlap*0.12;
  }
  fragColor = vec4(bubble.xy + push, bubble.z + 1.0/60.0, bubble.w);
}
`,A=`// The room: a window-shaped lamp above and behind the slime, a strip light to one side, and dim walls.

const vec3 LAMP_X = normalize(cross(vec3(0.12, 1.0, 0.0), LAMP)), LAMP_Y = cross(LAMP, LAMP_X);
const vec3 STRIP = normalize(vec3(0.86, 0.22, 0.46));

float bar(float x, float halfWidth, float blur){ return smoothstep(halfWidth + blur, halfWidth - blur, abs(x)); }

// What a mirror facing \`d\` would show. \`blur\` softens the edges.
vec3 room(vec3 d, float blur){
  vec3 light = mix(vec3(0.010, 0.030, 0.018), vec3(0.085, 0.13, 0.115), smoothstep(-0.2, 1.0, d.z));
  float facing = dot(d, LAMP);
  if (facing > 0.2){
    vec2 at = vec2(dot(d, LAMP_X), dot(d, LAMP_Y))/facing;
    float pane = bar(at.x, 0.20, blur)*bar(at.y, 0.15, blur);
    float frame = max(bar(at.x, 0.009, blur), bar(at.y, 0.009, blur))*smoothstep(0.10, 0.01, blur);
    light += vec3(44.0, 47.0, 42.0)*pane*(1.0 - 0.85*frame)*exp(-dot(at - vec2(-0.05, 0.05), at - vec2(-0.05, 0.05))*30.0);
    light += vec3(2.4, 2.9, 2.4)*exp(-dot(at, at)*7.0);
  }
  float side = dot(d, STRIP);
  if (side > 0.2){
    vec2 at = vec2(d.y - STRIP.y, d.z - STRIP.z)/side;
    light += vec3(3.4, 6.2, 5.0)*bar(at.x, 0.55, blur + 0.05)*bar(at.y, 0.045, blur + 0.01);
  }
  return light;
}

float fresnel(float facing, float straight){ return straight + (1.0 - straight)*pow(1.0 - clamp(facing, 0.0, 1.0), 5.0); }
`,j=`// Slime climbs the side of each bubble.
in vec2 vAt;
flat in vec2 vBubble;
out vec4 fragColor;
void main(){
  float d = length(vAt);
  float climb = d < 1.0 ? exp(-sq((d - 1.0)*5.0)) : exp(-(d - 1.0)*4.5);
  fragColor = vec4(0.34*vBubble.x*climb*smoothstep(2.2, 1.7, d), 0.0, 0.0, 0.0);
}
`,M=`// A popping bubble flicks the skin upwards.
in vec2 vAt;
flat in vec2 vBubble;
out vec4 fragColor;
void main(){
  fragColor = vec4(0.0, vBubble.y*vBubble.x*0.11*exp(-dot(vAt, vAt)*1.6), 0.0, 0.0);
}
`,N=`// A square of the map around each bubble.
uniform sampler2D uBubbles;
out vec2 vAt;           // in bubble radii
flat out vec2 vBubble;  // radius, and 1 at the moment it pops
void main(){
  vec4 bubble = texelFetch(uBubbles, ivec2(gl_InstanceID, 0), 0);
  float radius = bubbleRadius(bubble);
  vAt = CORNER*2.2;
  vBubble = vec2(radius, step(0.5, bubblePopping(bubble)));
  gl_Position = vec4(mapUv(bubble.xy + vAt*radius)*2.0 - 1.0, 0.0, 1.0);
}
`,{BUBBLES:P}=e,F=class{draw;bubbles;jostle;film;meniscus;pop;constructor(e){this.draw=e,this.bubbles=new u(()=>s(e.gl,`RGBA32F`,{w:P,h:1})),this.jostle=e.pass(k),this.film=o(e.gl,O,A+D),this.meniscus=o(e.gl,N,j),this.pop=o(e.gl,N,M)}advance(e,t){this.bubbles.advance((n,r)=>this.draw.fill(this.jostle,n,{uBubbles:r,uRelief:t},{uTick:e}))}drawFilms(e){this.draw.sprites(this.film,P,{uBubbles:this.bubbles.latest,uRelief:e})}drawMenisci(){this.draw.sprites(this.meniscus,P,{uBubbles:this.bubbles.latest})}drawPops(){this.draw.sprites(this.pop,P,{uBubbles:this.bubbles.latest})}},I=`flat in vec2 vTrail;
out vec4 fragColor;
void main(){ fragColor = vec4(vTrail, 0.0, 0.0); }
`,L=`// Each cell leaves one point of trail behind it. A few carry a light.
uniform sampler2D uCells;
flat out vec2 vTrail;
void main(){
  vec4 cell = texelFetch(uCells, ivec2(gl_VertexID % CELLS, gl_VertexID / CELLS), 0);
  vTrail = vec2(0.11, gl_VertexID % 640 == 0 ? 1.0 : 0.0);
  gl_PointSize = vTrail.y > 0.0 ? 2.0 : 1.0;
  gl_Position = vec4(cell.xy*2.0 - 1.0, 0.0, 1.0);
}
`,R=`// One step for every slime mould cell: smell ahead, turn towards the strongest trail, and crawl.
// A cell is (x, y on the map from 0 to 1, heading, chance).
out vec4 fragColor;
uniform sampler2D uCells;
uniform sampler2D uTrail;
uniform sampler2D uFolds;
uniform float uTick;    // 0 on the first step, when the cells are scattered

const float REACH = 8.0, SPREAD = 0.42, TURN = 0.36, PACE = 0.85;    // map points and radians

vec2 texel;
float smell(vec2 at, float heading){
  vec2 uv = at + vec2(cos(heading), sin(heading))*REACH*texel;
  if (uv != clamp(uv, 0.0, 1.0)) return -1.0;
  float food = smoothstep(-0.12, 0.45, textureLod(uFolds, uv, 2.0).r);
  vec2 toFinger = worldAt(uv) - uFinger.xy;
  float bait = uFinger.z*exp(-dot(toFinger, toFinger)*14.0);
  return min(textureLod(uTrail, uv, 0.0).r, 3.0)*(0.25 + food) + food*1.1 + bait*1.4;
}

void main(){
  ivec2 id = ivec2(gl_FragCoord.xy);
  vec4 cell = texelFetch(uCells, id, 0);
  texel = 1.0/vec2(textureSize(uTrail, 0));
  vec3 chance = hash32(vec2(id) + fract(cell.w + uTick*0.6180339)*vec2(917.0, 613.0));

  // A few give up at every step and start again elsewhere, so the network keeps rebuilding.
  bool starting = uTick < 0.5 || chance.z < 0.0012;
  if (starting){
    fragColor = vec4(chance.xy, chance.z*TAU*797.0, chance.x);
    return;
  }

  float heading = cell.z;
  float ahead = smell(cell.xy, heading), left = smell(cell.xy, heading + SPREAD), right = smell(cell.xy, heading - SPREAD);
  if (ahead < left && ahead < right) heading += chance.x < 0.5 ? TURN : -TURN;
  else if (left > right && left > ahead) heading += TURN;
  else if (right > ahead) heading -= TURN;
  heading += (chance.y - 0.5)*0.16;

  vec2 at = cell.xy + vec2(cos(heading), sin(heading))*PACE*texel;
  if (at != clamp(at, 0.0, 1.0)) heading += TAU*0.5;
  fragColor = vec4(clamp(at, 0.0, 1.0), mod(heading, TAU), chance.x);
}
`,z=`// Trails spread and fade. r = the veins, g = the lights that run along them.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTrail;
void main(){
  vec2 px = 0.75/vec2(textureSize(uTrail, 0));
  vec2 around = textureLod(uTrail, vUv + px, 0.0).rg + textureLod(uTrail, vUv - px, 0.0).rg
    + textureLod(uTrail, vUv + vec2(px.x, -px.y), 0.0).rg + textureLod(uTrail, vUv + vec2(-px.x, px.y), 0.0).rg;
  vec2 trail = mix(textureLod(uTrail, vUv, 0.0).rg, around*0.25, vec2(0.45, 0.30));
  fragColor = vec4(trail*vec2(0.945, 0.93), 0.0, 1.0);
}
`,{CELLS:B}=e,V=class{draw;cells;crawl;leave;fade;trails=null;constructor(e){this.draw=e,this.cells=new u(()=>s(e.gl,`RGBA32F`,{w:B,h:B})),this.crawl=e.pass(R),this.leave=o(e.gl,L,I),this.fade=e.pass(z)}get trail(){return this.sizedTrails.latest}resize(e){let{gl:t}=this.draw,n=this.trails;this.trails=new u(()=>s(t,`RG16F`,e,!0)),n&&(function(e,t,n){e.bindFramebuffer(e.READ_FRAMEBUFFER,t.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,n.fb),e.blitFramebuffer(0,0,t.w,t.h,0,0,n.w,n.h,e.COLOR_BUFFER_BIT,e.LINEAR)}(t,n.latest,this.trails.latest),l(t,...n.both))}advance(e,t,n){let{draw:r}=this;this.cells.advance((n,i)=>r.fill(this.crawl,n,{uCells:i,uTrail:this.trail,uFolds:t},{uTick:e})),this.sizedTrails.advance((e,t)=>{r.fill(this.fade,e,{uTrail:t}),r.points(this.leave,Math.round(B*B*n),{uCells:this.cells.latest})})}soften(){c(this.draw.gl,this.trail)}get sizedTrails(){if(!this.trails)throw Error(`Mould has no size yet`);return this.trails}},H=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
// added to the level above.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uExtract;    // 1 on the first step: keep only what is bright
uniform float uGain;
void main(){
  vec2 px = 1.0/vec2(textureSize(uSource, 0));
  vec3 sum = texture(uSource, vUv).rgb*4.0;
  for (int i = 0; i < 4; i++){
    vec2 diagonal = vec2(float(i & 1), float(i >> 1))*2.0 - 1.0;
    sum += texture(uSource, vUv + diagonal*px).rgb*2.0;
    sum += texture(uSource, vUv + (i < 2 ? vec2(diagonal.x, 0.0) : vec2(0.0, diagonal.x))*px*1.5).rgb;
  }
  sum /= 16.0;
  float keep = mix(1.0, smoothstep(0.45, 1.6, max(sum.r, max(sum.g, sum.b))), uExtract);
  fragColor = vec4(min(sum, 6.0)*keep*uGain, 0.0);
}
`,U=`// The original's folds: r = the value it coloured in, g = the same without its fine detail, ba = the drag.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uWarp;
void main(){
  vec3 warp = smoothly(uWarp, vUv, 0).xyz;
  vec3 q = vec3(worldAt(vUv), uFlow*1.5) + WARP*warp;
  fragColor = vec4(fbm(q), warp.xy);
}
`,W=`// The original's noise, unchanged. Simplex noise by Ian McEwan and Ashima Arts (MIT licence).
vec3 mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 mod289(vec4 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

// Five layers of noise. x = all of them, y = the three broadest.
vec2 fbm(vec3 p){
  float sum = 0.0, broad = 0.0, amp = 0.5;
  for (int i = 0; i < 5; i++){
    sum += amp*snoise(p);
    if (i == 2) broad = sum;
    p *= 2.02;
    amp *= 0.5;
  }
  return vec2(sum, broad);
}
`,G=`// The finished picture, at display resolution.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;

float brightness(vec3 light){ return sqrt(min(dot(light, vec3(0.3, 0.6, 0.1)), 1.0)); }

// Smooths jagged outlines by blurring along them (after Timothy Lottes' FXAA), and sharpens
// everything else, which makes up for stretching the scene to the display.
vec3 cleaned(vec2 uv){
  vec2 px = 1.0/vec2(textureSize(uScene, 0));
  vec3 middle = texture(uScene, uv).rgb;
  vec3 nw = texture(uScene, uv + vec2(-px.x, px.y)).rgb, ne = texture(uScene, uv + px).rgb;
  vec3 sw = texture(uScene, uv - px).rgb, se = texture(uScene, uv + vec2(px.x, -px.y)).rgb;
  float m = brightness(middle), a = brightness(nw), b = brightness(ne), c = brightness(sw), d = brightness(se);
  float contrast = max(m, max(max(a, b), max(c, d))) - min(m, min(min(a, b), min(c, d)));

  vec3 sharp = max(middle + clamp((middle - (nw + ne + sw + se)*0.25)*0.45, -0.12, 0.12), 0.0);
  if (contrast < 0.10) return sharp;
  vec2 along = vec2((c + d) - (a + b), (a + c) - (b + d));
  along /= min(abs(along.x), abs(along.y)) + 0.04;
  along = clamp(along, -5.0, 5.0)*px;
  vec3 smoothed = 0.25*(texture(uScene, uv - along*0.5).rgb + texture(uScene, uv - along/6.0).rgb
    + texture(uScene, uv + along/6.0).rgb + texture(uScene, uv + along*0.5).rgb);
  return mix(sharp, smoothed, smoothstep(0.10, 0.28, contrast));
}

vec3 toned(vec3 x){ return clamp((x*(2.51*x + 0.03))/(x*(2.43*x + 0.59) + 0.14), 0.0, 1.0); }

void main(){
  vec3 light = cleaned(vUv) + texture(uBloom, vUv).rgb*0.16;
  vec2 size = 1.0/vec2(length(vec2(dFdx(vUv.x), dFdy(vUv.x))), length(vec2(dFdx(vUv.y), dFdy(vUv.y))));
  float fromMiddle = length((vUv - 0.5)*size/min(size.x, size.y));
  light *= mix(0.10, 1.0, smoothstep(1.12, 0.22, fromMiddle));
  vec3 colour = pow(toned(light), vec3(1.0/2.2));
  colour += (hash32(gl_FragCoord.xy + fract(uTime)*91.0) - 0.5)*0.014;
  fragColor = vec4(colour, 1.0);
}
`,ie=`// Smooths the thickness and works out its slope, one direction at a time.
// Across: r = height, g = slope across.  Up: r = height, gb = slopes.
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uUpwards;

const int REACH = 4;
const float WIDTH = 1.7;    // map points

void main(){
  ivec2 at = ivec2(gl_FragCoord.xy), size = textureSize(uSource, 0), along = uUpwards > 0.5 ? ivec2(0, 1) : ivec2(1, 0);
  float point = uUpwards > 0.5 ? uMap.w/float(size.y) : uMap.z/float(size.x);
  vec2 sum = vec2(0.0);
  float slope = 0.0, total = 0.0;
  for (int i = -REACH; i <= REACH; i++){
    vec2 here = texelFetch(uSource, clamp(at + along*i, ivec2(0), size - 1), 0).rg;
    float weight = exp(-0.5*sq(float(i)/WIDTH));
    sum += here*weight;
    slope += here.r*weight*float(i);
    total += weight;
  }
  sum /= total;
  slope /= total*WIDTH*WIDTH*point;
  fragColor = uUpwards > 0.5 ? vec4(sum.r, sum.g, slope, 1.0) : vec4(sum.r, slope, 0.0, 1.0);
}
`,K=`// The surface as a thick, springy sheet: r = how far it is pushed up, g = how fast it is moving.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSkin;
void main(){
  vec2 px = 1.0/vec2(textureSize(uSkin, 0));
  vec2 skin = texture(uSkin, vUv).rg;
  float around = 0.25*(texture(uSkin, vUv + vec2(px.x, 0.0)).r + texture(uSkin, vUv - vec2(px.x, 0.0)).r
    + texture(uSkin, vUv + vec2(0.0, px.y)).r + texture(uSkin, vUv - vec2(0.0, px.y)).r);
  float speed = (skin.g + (around - skin.r)*0.42 - skin.r*0.010)*0.955;
  float height = skin.r + speed;

  // The finger holds the sheet down, and slime wells up around it.
  vec2 toFinger = worldAt(vUv) - uFinger.xy;
  float reach = dot(toFinger, toFinger)/sq(0.20);
  float press = -0.36*uFinger.z*(exp(-reach) - 0.42*exp(-reach*0.40));
  height = mix(height, press, 0.22*uFinger.z*exp(-reach*0.3));
  fragColor = vec4(height, speed, 0.0, 1.0);
}
`,q=`// The slime itself: finds where each ray meets the surface, then what shines off it and through it.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uRelief;    // height, then its slope across and up
uniform sampler2D uFolds;
uniform sampler2D uTrail;

const float HIGHEST = 0.42;
const vec3 SOAKS_UP = vec3(3.0, 1.35, 7.0);    // light lost on the way through the gel, per unit

float heightAt(vec2 p){ return textureLod(uRelief, mapUv(p), 0.0).r; }

// The original's four greens, for a value of its formula.
vec3 pigment(float n){
  vec3 colour = mix(vec3(0.01, 0.08, 0.05), vec3(0.05, 0.35, 0.18), smoothstep(-0.3, 0.2, n));
  colour = mix(colour, vec3(0.55, 0.95, 0.25), smoothstep(0.15, 0.55, n));
  colour = mix(colour, vec3(0.85, 1.0, 0.7), smoothstep(0.55, 0.85, n)*0.6);
  return pow(colour, vec3(1.9));
}

vec3 surfacePoint(vec3 ray){
  float near = (HIGHEST - uEye.z)/ray.z, far = -uEye.z/ray.z;
  const int STEPS = 9;
  float stride = (far - near)/float(STEPS), t = near, gap = HIGHEST, before = HIGHEST;
  for (int i = 0; i < STEPS; i++){
    before = gap;
    t += stride;
    vec3 p = uEye.xyz + ray*t;
    gap = p.z - heightAt(p.xy);
    if (gap < 0.0) break;
  }
  float lo = t - stride, hi = t;
  for (int i = 0; i < 3; i++){    // close in on the crossing
    float mid = mix(lo, hi, clamp(before/(before - gap), 0.05, 0.95));
    vec3 p = uEye.xyz + ray*mid;
    float there = p.z - heightAt(p.xy);
    if (there < 0.0){ hi = mid; gap = there; } else { lo = mid; before = there; }
  }
  return uEye.xyz + ray*mix(lo, hi, clamp(before/(before - gap), 0.0, 1.0));
}

// How much slime lies between a point and the lamp.
float slimeTowardsLamp(vec3 p){
  float through = 0.0;
  for (int i = 1; i <= 5; i++){
    float along = 0.075*float(i);
    vec3 q = p + LAMP*along;
    through += clamp((heightAt(q.xy) - q.z)*7.0, 0.0, 1.0)*0.075;
  }
  return through;
}

// ---- things carried inside the gel ----

// How the slime's own grid is stretched here, so that things fixed to it can be drawn round.
struct Carried { vec2 at; mat2 toWorld; float stretch; };

Carried carriedAt(vec2 p){
  vec2 step = 2.0*uMap.zw/vec2(textureSize(uFolds, 0));
  vec2 here = textureLod(uFolds, mapUv(p), 0.0).ba;
  vec2 across = (textureLod(uFolds, mapUv(p + vec2(step.x, 0.0)), 0.0).ba - here)*WARP/step.x;
  vec2 upward = (textureLod(uFolds, mapUv(p + vec2(0.0, step.y)), 0.0).ba - here)*WARP/step.y;
  mat2 toGrid = mat2(vec2(1.0, 0.0) + across, vec2(0.0, 1.0) + upward);
  float area = determinant(toGrid);
  area = abs(area) < 0.25 ? (area < 0.0 ? -0.25 : 0.25) : area;
  mat2 toWorld = mat2(toGrid[1][1], -toGrid[0][1], -toGrid[1][0], toGrid[0][0])/area;
  return Carried(p + WARP*here, toWorld, sqrt(abs(area)));
}

// The nearest thing in a loose grid. xy = the way to it in radii, z = its radius, w = its chance.
vec4 nearestThing(Carried carried, float cells, float share, float smallest, float largest){
  vec2 grid = carried.at*cells, cell = floor(grid - 0.5);
  vec4 best = vec4(9.0, 9.0, 0.0, 0.0);
  for (int i = 0; i < 4; i++){    // the four cells that are near enough
    vec2 id = cell + vec2(float(i & 1), float(i >> 1));
    vec3 chance = hash32(id + cells*1.7);
    if (chance.z > share) continue;
    float radius = min(mix(smallest, largest, sq(chance.z/share)), 0.6/(cells*carried.stretch));
    vec2 away = carried.toWorld*((id + 0.15 + 0.7*chance.xy - grid)/cells)/radius;
    if (dot(away, away) < dot(best.xy, best.xy)) best = vec4(away, radius, chance.x);
  }
  return best;
}

vec3 grains(Carried carried, float cells, float radius, float pixel){
  vec4 grain = nearestThing(carried, cells, 0.34, radius*0.5, radius*1.3);
  if (grain.z == 0.0) return vec3(0.0);
  float soft = pixel/grain.z;
  float body = smoothstep(1.0 + soft, 1.0 - soft, length(grain.xy))*min(1.0, grain.z/pixel);
  float lit = 0.35 + 0.65*clamp(0.5 - dot(grain.xy, LAMP.xy)*0.9, 0.0, 1.0);
  float twinkle = 0.6 + 0.4*sin(uTime*1.3 + grain.w*TAU*7.0);
  return mix(vec3(0.42, 0.75, 0.10), vec3(0.85, 1.0, 0.45), grain.w)*body*lit*twinkle;
}

// A bubble held in the gel: dark round the rim, with the lamp gathered on its far side.
vec4 heldBubble(Carried carried, float pixel){
  vec4 bubble = nearestThing(carried, 8.0, 0.30, 0.008, 0.034);
  float d = length(bubble.xy);
  if (bubble.z == 0.0 || d > 1.0) return vec4(0.0);
  float soft = pixel/bubble.z*1.5;
  float inside = smoothstep(1.0, 1.0 - soft, d);
  vec3 normal = vec3(-bubble.xy, sqrt(max(1.0 - d*d, 0.0)));
  float rim = smoothstep(0.62, 0.97, d);
  float gathered = pow(max(dot(normal, normalize(vec3(-LAMP.xy, 0.55))), 0.0), 7.0);
  float glint = smoothstep(0.965 - soft*0.1, 0.985 + soft*0.1, dot(normal, normalize(LAMP + vec3(0.0, 0.0, 0.9))));
  vec3 light = vec3(0.30, 0.75, 0.16)*gathered + vec3(0.9, 1.0, 0.8)*glint*1.3 + vec3(0.03, 0.10, 0.04)*(1.0 - rim);
  return vec4(light, 0.25 + 0.60*rim)*inside;
}

// ---- light coming back out of the gel ----

vec3 insideOf(vec3 p, vec3 normal, vec3 ray, float shade, float pixel){
  vec3 bent = refract(ray, normal, 1.0/1.38);
  vec2 slide = bent.xy/max(-bent.z, 0.35);
  float height = p.z;

  // Three depths, each blurrier and greener than the one above.
  vec3 glow = vec3(0.0);
  for (int i = 0; i < 3; i++){
    float depth = height*(0.12 + 0.36*float(i));
    vec2 uv = mapUv(p.xy + slide*depth);
    vec3 lost = exp(-SOAKS_UP*(depth*1.6 + shade*(1.0 + float(i)*0.35)));
    vec2 trail = textureLod(uTrail, uv, 0.3 + float(i)*1.5).rg;
    float vein = 1.0 - exp(-0.50*trail.r*trail.r);
    vec3 colour = pigment(textureLod(uFolds, uv, float(i)*1.7).r);
    colour *= 0.62 + 0.75*vein;
    colour += vec3(0.20, 0.46, 0.035)*vein*(i == 1 ? 0.62 : 0.30);
    colour += vec3(0.75, 1.0, 0.22)*trail.g*(i == 1 ? 1.3 : 0.4);
    glow += colour*lost*(0.60 - 0.14*float(i));
  }

  vec2 middle = p.xy + slide*height*0.45;
  float space = smoothstep(0.05, 0.22, height);    // thin slime has none for anything inside
  if (space == 0.0) return glow;
  Carried carried = carriedAt(middle);
  vec3 lostHere = exp(-SOAKS_UP*(height*0.45 + shade));
  glow += (grains(carried, 34.0, 0.0050, pixel) + 0.7*grains(carried, 71.0, 0.0026, pixel))*lostHere*space*0.55;
  vec4 bubble = heldBubble(carried, pixel)*space;
  return glow*(1.0 - bubble.a*0.75) + bubble.rgb*lostHere*0.9;
}

void main(){
  vec2 at = vUv*2.0 - 1.0;
  vec3 ray = normalize(uForward.xyz + uRight.xyz*at.x + uUp.xyz*at.y);
  vec3 p = surfacePoint(ray);
  float pixel = length(uEye.xyz - p)*uRight.w;

  // The march used a quick reading of the surface. Settle on to the smooth one, which is what gets lit.
  vec3 relief = smoothly(uRelief, mapUv(p.xy), 0).rgb;
  p += ray*clamp((p.z - relief.r)/max(dot(relief.gb, ray.xy) - ray.z, 0.3), -0.01, 0.01);
  vec3 normal = normalize(vec3(-relief.gb, 1.0));
  float ridge = p.z - textureLod(uRelief, mapUv(p.xy), 5.0).r;    // above or below what is around it
  float open = clamp(0.80 + ridge*3.4, 0.22, 1.25);

  float shade = slimeTowardsLamp(p + normal*0.012);
  float facing = max(dot(normal, LAMP), 0.0);
  vec3 light = insideOf(p, normal, ray, shade, pixel)*(0.35 + 1.15*facing)*open*1.75;

  // Thin edges with the lamp behind them light up.
  float through = pow(max(dot(refract(ray, normal, 1.0/1.38), LAMP), 0.0), 2.0);
  light += vec3(0.16, 0.52, 0.05)*through*exp(-shade*9.0);

  vec3 mirrored = reflect(ray, normal);
  float blur = clamp(length(fwidth(mirrored))*0.9, 0.012, 0.35);
  vec3 lampSeen = room(mirrored, blur);
  light += lampSeen*fresnel(dot(-ray, normal), 0.036)*min(open, 1.0)*mix(1.0, 0.25, smoothstep(0.02, 0.16, shade));

  fragColor = vec4(light, 1.0);
}
`,J=`// Everything that makes the slime thicker or thinner, added up.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uFolds;
uniform sampler2D uTrail;
uniform sampler2D uSkin;
void main(){
  // Surface tension: the broad folds are rounded off, and only a trace of the fine ones shows.
  float broad = smoothly(uFolds, vUv, 4).g, fine = textureLod(uFolds, vUv, 1.5).r;
  float swell = smoothstep(-0.36, 0.60, broad);
  float vein = 1.0 - exp(-0.55*textureLod(uTrail, vUv, 0.6).r);
  float thickness = 0.030 + 0.27*swell + 0.022*fine + 0.012*vein + texture(uSkin, vUv).r;
  const float LEAST = 0.008;    // a finger cannot push through the floor
  thickness = LEAST + 0.5*(thickness - LEAST + sqrt(sq(thickness - LEAST) + 0.0004));
  fragColor = vec4(thickness, 0.0, 0.0, 1.0);
}
`,Y=`// How far the original formula drags each point of the slime.
in vec2 vUv;
out vec4 fragColor;
void main(){
  vec3 p = vec3(worldAt(vUv), uFlow);
  fragColor = vec4(fbm(p).x, fbm(p + vec3(5.2, 1.3, 1.7)).x, fbm(p + vec3(3.1, 7.4, 2.1)).x, 0.0);
}
`,ae=8e5,oe=3,se=4,ce=6,le=.75,ue=24,de=.15,X=1800,et=60,tt=1.9,nt=4096,rt=90,Z=class{gl;draw;mould;froth;passes;map=null;view=null;area=T(1);aspect=1;detail=1;tick=0;owed=0;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,ue*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW);let t=this.draw=new E(e);this.mould=new V(t),this.froth=new F(t),this.passes={warp:t.pass(W+Y),folds:t.pass(W+U),skin:t.pass(K),thickness:t.pass(J),relief:t.pass(ie),slime:t.pass(A+q),bloom:t.pass(H),present:t.pass(G)}}resize(e,t,n,r){let i={w:Math.max(1,Math.round(e*n)),h:Math.max(1,Math.round(t*n))};(this.view?.scene.w!==i.w||this.view.scene.h!==i.h)&&this.rebuildView(i);let a=e/t;this.map&&this.aspect===a&&this.detail===r||this.rebuildMap(a,r)}render({seconds:e,step:t,finger:n}){let{map:r,view:i}=this;if(!r||!i)return;let a=function(e,t){return C(_+y*Math.sin(e*.071),v*Math.sin(e*.093),t)}(e,this.aspect);this.writeFrameBlock(a,e,n,i.scene),this.drawFolds(r),this.simulate(r,t),this.drawRelief(r),this.drawScene(r,i),this.drawBloom(i),this.draw.fill(this.passes.present,null,{uScene:i.scene,uBloom:i.bloom[0]})}writeFrameBlock(e,t,n,r){let{eye:i,forward:a,right:o,up:s}=e,{x:c,y:l,width:u,height:d}=this.area,f=2*Math.hypot(...s)/r.h;this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,new Float32Array([...i,t,...a,function(e){let t=e%(2*X);return de*Math.min(t,2*X-t)}(t),...o,f,...s,0,c,l,u,d,...w(e,n.across,n.upward),n.depth,0]))}drawFolds({warp:e,folds:t}){this.draw.fill(this.passes.warp,e,{}),this.draw.fill(this.passes.folds,t,{uWarp:e}),c(this.gl,t)}simulate({folds:e,skin:t,relief:n},r){for(this.owed=this.tick===0?rt:Math.min(this.owed+r*et,tt);this.owed>=.999;this.owed--){let r=this.tick===0?0:1+this.tick%nt;this.mould.advance(r,e,this.detail),this.froth.advance(r,n),t.advance((e,t)=>{this.draw.fill(this.passes.skin,e,{uSkin:t}),this.froth.drawPops()}),this.tick++}this.mould.soften()}drawRelief({folds:e,skin:t,thickness:n,halfway:r,relief:i}){let{draw:a,passes:o}=this;a.fill(o.thickness,n,{uFolds:e,uTrail:this.mould.trail,uSkin:t.latest}),this.froth.drawMenisci(),a.fill(o.relief,r,{uSource:n},{uUpwards:0}),a.fill(o.relief,i,{uSource:r},{uUpwards:1}),c(this.gl,i)}drawScene({relief:e,folds:t},{scene:n}){this.draw.fill(this.passes.slime,n,{uRelief:e,uFolds:t,uTrail:this.mould.trail}),this.froth.drawFilms(e)}drawBloom({scene:e,bloom:t}){let n=(e,t,n,r)=>this.draw.fill(this.passes.bloom,t,{uSource:e},{uExtract:n,uGain:r});t.forEach((r,i)=>n(i===0?e:t[i-1],r,+(i===0),1)),this.draw.blended(()=>{for(let e=t.length-1;e>0;e--)n(t[e],t[e-1],0,le)})}rebuildView(e){let{gl:t}=this;this.view&&l(t,this.view.scene,...this.view.bloom),this.view={scene:s(t,`RGBA16F`,e),bloom:Array.from({length:ce},(n,r)=>s(t,`RGBA16F`,Q(e,2**(r+1))))}}rebuildMap(e,t){let{gl:n}=this;if(this.map){let{warp:e,folds:t,skin:r,thickness:i,halfway:a,relief:o}=this.map;l(n,e,t,...r.both,i,a,o)}this.aspect=e,this.detail=t,this.area=T(e);let r=Math.sqrt(ae*t/(this.area.width*this.area.height)),i={w:Math.round(this.area.width*r),h:Math.round(this.area.height*r)};this.map={warp:s(n,`RGBA16F`,Q(i,oe)),folds:s(n,`RGBA16F`,i,!0),skin:new u(()=>s(n,`RG16F`,Q(i,se))),thickness:s(n,`R16F`,i),halfway:s(n,`RG32F`,i),relief:s(n,`RGBA16F`,i,!0)},this.mould.resize(i)}},Q=({w:e,h:t},n)=>({w:Math.max(1,Math.ceil(e/n)),h:Math.max(1,Math.ceil(t/n))});function it(e,t,r){let i=new g,a=function(e){let t=new n;return e.addEventListener(`pointermove`,e=>t.move(e)),e.addEventListener(`pointerdown`,e=>t.press(e)),e.addEventListener(`pointerup`,e=>e.pointerType===`mouse`?t.release():t.leave()),e.addEventListener(`pointercancel`,()=>t.leave()),e.addEventListener(`pointerleave`,()=>t.leave()),t}(e),o=0,s=performance.now(),c=()=>{if(t.isContextLost())return;let n=performance.now(),l=n-s,u=Math.min(l,50)/1e3;s=n,o+=u,i.record(l),a.advance(u),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),r.resize(e.width,e.height,i.sceneScale(e.width,e.height),i.detail),r.render({seconds:o,step:u,finger:a}),requestAnimationFrame(c)};c()}function $(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var t=document.getElementById(`canvas`);if(!(t instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)$(`This piece needs WebGL2 with floating-point images.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{it(e,t,new Z(t))}catch(e){if(t.isContextLost())return;console.error(e),$(`This graphics chip could not run the piece.`)}}})(t);