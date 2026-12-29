(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var O=`// Shared by every shader. Layout must match writeFrame() in renderer.ts.
layout(std140) uniform Frame {
  mat4 uViewProj;
  vec4 uEye;          // xyz, w = time
  vec4 uLight;        // xyz, w = wake
  vec4 uWarp;         // xyz = pointer in the scene, w = pull strength
  vec4 uShape;        // x = strut radius, y = active clicks, z = pixels per unit at distance 1
  vec4 uRayX;         // camera basis, scaled so ray = uRayZ + ndc.x*uRayX + ndc.y*uRayY
  vec4 uRayY;
  vec4 uRayZ;
  vec4 uClicks[8];    // xy = position, z = age, w = energy
  vec4 uVerts[48];    // 24-cell then its dual: xyz, w = nearness in the 4th dimension
};
#define uTime uEye.w
#define uWake uLight.w
#define uRadius uShape.x

const float TAU = 6.28318530718;
const float STRUCT_SCALE = 6.5;   // also in cell24.ts

float hash21(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 clickCentre(int i){ return vec3(uClicks[i].xy * 4.5, 0.0); }

// How far the pointer and click shockwaves push a point of the structure.
vec3 displacement(vec3 p){
  vec3 toPoint = p - uWarp.xyz;
  vec3 push = toPoint * uWarp.w * exp(-length(toPoint) * (0.65 / STRUCT_SCALE));
  vec3 shock = vec3(0.0);
  for (int i = 0; i < int(uShape.y); i++){
    vec3 d = p - clickCentre(i);
    float r = length(d);
    float age = uClicks[i].z;
    float wave = sin(r*3.2 - age*5.5) * exp(-age*0.55 - r*0.32);
    shock -= d / (r + 0.5) * wave * uClicks[i].w * 0.6;
  }
  // Soft limit: stacked clicks would otherwise fold struts through themselves.
  return push + shock / (1.0 + 1.5*length(shock));
}

// Two fixed-point steps solve "where does this point land once displaced".
vec3 deform(vec3 p){ return p + displacement(p + displacement(p)); }

// The same for a point on a line, plus the direction the bent line now runs in.
vec3 deformAlong(vec3 p, vec3 dir, out vec3 bentDir){
  const float STEP = 0.02;
  vec3 near = p + displacement(p);
  vec3 push = displacement(near);
  bentDir = normalize(dir*STEP + displacement(near + dir*STEP) - push);
  return p + push;
}

// The bright ring that expands from each click. Evaluated per vertex: it is
// smooth, and per pixel it would cost a loop for every layer of glass.
float clickGlow(vec3 p){
  float glow = 0.0;
  for (int i = 0; i < int(uShape.y); i++){
    float age = uClicks[i].z;
    float d = (length(p - clickCentre(i)) - age*2.1) * 2.0;
    glow += exp(-d*d - age*0.4) * uClicks[i].w;
  }
  return glow;
}

float fogAt(float dist){ return exp(-dist * 0.10); }

#ifdef FRAGMENT   // screen-space derivatives only exist in fragment shaders
// Repeating line of the given width (0..1 of a period), anti-aliased. Once lines
// get thinner than a pixel it fades to their average instead of shimmering.
float gridLine(float x, float width){
  float w = fwidth(x);
  float d = abs(fract(x - 0.5) - 0.5);
  float line = 1.0 - smoothstep(width*0.5 - w*0.5, width*0.5 + w*0.5, d);
  return mix(line, width, smoothstep(0.3, 0.9, w));
}
#endif
`;function k(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create shader`);let i=t===e.FRAGMENT_SHADER?`#define FRAGMENT`:``;if(e.shaderSource(r,`#version 300 es
precision highp float;
precision highp int;
${i}
${O}
${n}`),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`Shader compile failed: ${e.getShaderInfoLog(r)}`);return r}function A(e,t,n){let r=e.createProgram(),i=[k(e,e.VERTEX_SHADER,t),k(e,e.FRAGMENT_SHADER,n)];for(let t of i)e.attachShader(r,t);if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(r)}`);for(let t of i)e.deleteShader(t);let a=e.getUniformBlockIndex(r,`Frame`);a!==e.INVALID_INDEX&&e.uniformBlockBinding(r,a,0);let o={},s=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(r,t)?.name,i=n&&e.getUniformLocation(r,n);n&&i&&(o[n]=i)}return{handle:r,uniforms:o}}function j(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}function i(e,t,n,r){let i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,t.internal,n,r,0,e.RG,t.type,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let a=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),j(e),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),{fb:a,tex:i,w:n,h:r}}function a(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}var o=4,s=38,c=2*Math.sqrt(s),l=.18,u=class{target=[0,0];velocity=[0,0];score=0;time=0;pointer=[0,0];pointerVelocity=[0,0];clicks=[];wake=.05;constructor(e){e.addEventListener(`pointermove`,e=>{this.target=d(e),this.score+=8e-4},{passive:!0}),e.addEventListener(`pointerdown`,e=>{let[t,n]=d(e);this.clicks=[...this.clicks,{x:t,y:n,bornAt:this.time,energy:1}].slice(-8),this.score+=.06},{passive:!0})}update(e,t){this.time=e;let n=t*60,r=1-.75**n;for(let e of[0,1]){let n=s*(this.target[e]-this.pointer[e]);this.velocity[e]+=(n-c*this.velocity[e])*t,this.pointer[e]+=this.velocity[e]*t,this.pointerVelocity[e]+=(this.velocity[e]*.02-this.pointerVelocity[e])*r}this.clicks=this.clicks.map(e=>({...e,energy:e.energy-t*l})).filter(e=>e.energy>0),this.score*=.999**n;let i=Math.min(.15+this.score*1.4,1);this.wake+=(i-this.wake)*Math.min(t*.5,1)}};function d(e){return[e.clientX/window.innerWidth*2-1,1-e.clientY/window.innerHeight*2]}var f=2e6,p=[1,.85,.7,.55,.42],ee=21,m=60,te=8,ne=.92,h=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(f/(e*t)))*p[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<m))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=ee?this.recover():(this.smoothWindows=0,this.step<p.length-1?this.step++:(t>this.fullDetailMs*ne&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<te||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},g=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,_=`// Bends a detailed part around its link. See meshes.ts for the vertex layout.
layout(location = 0) in vec4 aPlace;    // t, axial, x, y
layout(location = 1) in vec3 aNormal;   // axial, x, y
layout(location = 2) in vec2 aSurface;  // material, angle 0..1
layout(location = 3) in uvec4 aLink;    // a, b, ref, instance

out vec3 vWorld;
out vec3 vNormal;
out vec3 vAxis;
out vec4 vCoord;                        // distance along in radii, angle 0..1, nearness in w, t
out float vFlash;
flat out ivec2 vPart;                   // material, instance

void main(){
  vec4 a = uVerts[aLink.x], b = uVerts[aLink.y];
  vec3 ref = uVerts[aLink.z].xyz - a.xyz;
  vec3 span = b.xyz - a.xyz;
  float len = max(length(span), 1e-4);
  vec3 dir = span / len;

  // End fittings shrink together on struts that 4D rotation has made very short.
  float fit = min(1.0, len / (uRadius * 20.0));
  float along = aPlace.x*len + aPlace.y*uRadius*fit;

  vec3 axis;
  vec3 centre = deformAlong(a.xyz + dir*along, dir, axis);
  vec3 side = ref - axis*dot(ref, axis);
  side = dot(side, side) > 1e-6 ? normalize(side) : normalize(cross(axis, vec3(0.31, 0.95, 0.07)));
  vec3 up = cross(axis, side);

  // Parts slim down as they pass the lens instead of filling the screen.
  float radius = uRadius * smoothstep(0.2, 1.8, length(centre - uEye.xyz));
  vWorld = centre + (side*aPlace.z + up*aPlace.w) * radius;
  vNormal = axis*aNormal.x + side*aNormal.y + up*aNormal.z;
  vAxis = axis;
  vFlash = clickGlow(centre);
  vCoord = vec4(along/uRadius, aSurface.y, mix(a.w, b.w, aPlace.x), aPlace.x);
  vPart = ivec2(int(aSurface.x + 0.5), int(aLink.w));
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,v=`// Struts, hubs and filaments. Writes R = phosphor signal, G = glow.
in vec3 vWorld;
in vec3 vNormal;
in vec3 vAxis;
in vec4 vCoord;
in float vFlash;
flat in ivec2 vPart;
out vec4 fragColor;

const int CORE = 0, STRAND = 1, SLIT = 2, COLLAR = 3, FILAMENT = 4;

// Packets of energy running along a link, each link with its own rhythm.
float pulse(float t, float seed){
  float speed = 0.10 + 0.12*fract(seed*7.31);
  float head = fract(t*(seed > 0.5 ? 1.0 : -1.0) - uTime*speed + seed*11.0);
  return pow(head, 18.0) + 0.35*pow(fract(head*3.0), 26.0);
}

// Circuit-like etching: cells of the surface randomly carry a trace along or across.
float etching(vec2 uv, float seed){
  vec2 cell = floor(uv);
  float pick = hash21(cell + seed*91.0);
  float width = 0.14;
  float along = gridLine(uv.y + 0.5, width);
  float across = gridLine(uv.x + 0.5, width*0.7);
  float trace = pick < 0.55 ? along : (pick < 0.75 ? max(along, across) : 0.0);
  return mix(trace, 0.12, smoothstep(0.35, 0.9, max(fwidth(uv.x), fwidth(uv.y))));
}

// A small studio: soft overhead panel, thin strip light and dark floor, for metal to reflect.
float studio(vec3 r){
  float panel = smoothstep(0.55, 0.95, r.y);
  float strip = smoothstep(0.10, 0.0, abs(r.y - 0.18)) * smoothstep(-0.2, 0.7, sin(atan(r.z, r.x)*2.0 + uTime*0.05));
  return 0.10 + 0.12*r.y + panel*0.75 + strip*0.55;
}

void main(){
  int material = vPart.x;
  float seed = fract(float(vPart.y)*0.61803 + 0.137);
  float dist = length(uEye.xyz - vWorld);
  vec3 v = (uEye.xyz - vWorld) / dist;
  vec3 n = normalize(vNormal);
  vec3 axis = normalize(vAxis);
  vec3 around = cross(axis, n);

  float albedo = 0.42, gloss = 48.0, metal = 0.55, glow = 0.0, cavity = 1.0;
  float energy = pulse(vCoord.w, seed) * (0.35 + 0.9*uWake);

  if (material == CORE){
    float trace = etching(vec2(vCoord.x*0.55, vCoord.y*8.0), seed);
    albedo = 0.34;
    cavity = 0.60;                        // sits in the shade of the strands
    glow = trace * (0.16 + 0.30*uWake + 1.6*energy);
  } else if (material == STRAND){
    float weave = gridLine(vCoord.x*2.2 + vCoord.y*2.0, 0.28);
    albedo = 0.88 - 0.34*weave;
    metal = 0.45;
    glow = energy*0.35;
  } else if (material == SLIT){
    albedo = 0.2;
    float cells = vCoord.y*20.0;            // a ring of separate lamps
    float lamp = mix(1.0 - gridLine(cells, 0.30), 0.7, smoothstep(0.3, 0.8, fwidth(cells)));
    glow = lamp * (0.42 + 0.6*uWake + 1.2*energy);
  } else if (material == COLLAR){
    // Machined in bands: some fluted for grip, some smooth with panel seams.
    float band = floor(vCoord.x*0.9);
    float fluted = step(0.5, hash21(vec2(band, 3.0)));
    float flute = vCoord.y*24.0;
    float filtered = 1.0 - smoothstep(0.25, 0.7, fwidth(flute));
    n = normalize(n + around*sin(flute*TAU)*0.40*filtered*fluted);
    float seam = max(gridLine(vCoord.x*0.9, 0.07), gridLine(vCoord.y*6.0 + band*0.5, 0.025)*(1.0 - fluted));
    float brushed = hash21(floor(vec2(vCoord.x*40.0, 1.0))) * (1.0 - smoothstep(0.3, 0.9, fwidth(vCoord.x*40.0)));
    albedo = 0.86 - 0.60*seam - 0.12*brushed;
    gloss = 90.0;
    metal = 0.8;
  } else {
    albedo = 0.10;
    metal = 0.0;
    glow = 0.07 + 0.16*uWake + 1.3*energy;
  }

  vec3 l = normalize(uLight.xyz - vWorld);
  float diffuse = max(dot(n, l), 0.0);
  float nv = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = pow(1.0 - nv, 4.0);
  float specular = pow(max(dot(n, normalize(l + v)), 0.0), gloss) * (0.4 + gloss*0.012);
  float reflected = studio(reflect(-v, n));

  // Key light, a weak light at the eye so nothing facing us goes black, and sky.
  float lit = albedo * (0.06 + 0.07*n.y + 0.30*nv*nv + diffuse*1.05) * cavity;
  lit += reflected * mix(0.05, 0.42, metal) * (0.55 + 0.9*fresnel) * cavity;
  lit += specular * 0.80 * cavity;
  lit += fresnel * (material == FILAMENT ? 0.0 : 0.35 + 0.25*uWake);

  // Nearer in the fourth dimension reads brighter, so the 4D turn stays legible.
  lit *= 0.62 + 0.62*vCoord.z;
  // Lights the surface as well as glowing, so detail survives inside the flash.
  float flash = vFlash / (1.0 + vFlash);
  lit *= 1.0 + 2.2*flash;
  glow += flash * (0.25 + 0.55*albedo);

  float fog = fogAt(dist);
  fragColor = vec4(min(lit + glow*0.8, 4.0)*fog, min(glow, 4.0)*fog, 0.0, 1.0);
}
`,re=`// One of the 96 triangular faces, subdivided so it bends with the struts around it.
layout(location = 0) in vec2 aCorner;
layout(location = 3) in uvec4 aLink;
out vec3 vWorld;
out vec3 vBary;
out float vFlash;
flat out float vSeed;

void main(){
  vBary = vec3(1.0 - aCorner.x - aCorner.y, aCorner);
  vec3 p = uVerts[aLink.x].xyz*vBary.x + uVerts[aLink.y].xyz*vBary.y + uVerts[aLink.z].xyz*vBary.z;
  vWorld = deform(p);
  vFlash = clickGlow(vWorld);
  vSeed = fract(float(aLink.w)*0.61803);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,ie=`// Etched glass, added over the scene.
in vec3 vWorld;
in vec3 vBary;
in float vFlash;
flat in float vSeed;
out vec4 fragColor;

void main(){
  float dist = length(uEye.xyz - vWorld);
  vec3 v = (uEye.xyz - vWorld) / dist;
  // Guarded: a NaN here would be smeared across the screen by the trail pass.
  vec3 n = cross(dFdx(vWorld), dFdy(vWorld));
  n /= max(length(n), 1e-12);
  float grazing = pow(clamp(1.0 - abs(dot(n, v)), 0.0, 1.0), 3.0);

  float edge = min(vBary.x, min(vBary.y, vBary.z)) * 3.0;   // 0 at the rim, 1 in the middle
  float lattice = max(gridLine(vBary.x*12.0, 0.05), max(gridLine(vBary.y*12.0, 0.05), gridLine(vBary.z*12.0, 0.05)));
  float contour = gridLine(edge*4.0 + 0.5, 0.06);
  float scan = pow(max(1.0 - abs(fract(uTime*0.06 + vSeed) * 1.6 - 0.3 - edge), 0.0), 24.0);

  float rimFade = smoothstep(0.0, 0.25, edge);
  float signal = 0.002 + 0.016*grazing;
  signal += lattice * rimFade * (0.007 + 0.03*uWake + 0.30*scan);
  signal += contour * (0.016 + 0.04*uWake);
  signal += scan * 0.020;
  signal += vFlash * (0.02 + 0.30*lattice);

  signal *= fogAt(dist) * smoothstep(0.3, 2.0, dist);
  fragColor = vec4(signal, signal*0.35, 0.0, 1.0);
}
`,ae=`// Drifting motes, placed entirely from their index so they need no buffer.
out float vBright;

// Integer hash (PCG3D). The usual sin() hash lines neighbours up in visible rows.
vec3 hash3(int n){
  uvec3 v = uvec3(n, n*3 + 1, n*7 + 2) * 1664525u + 1013904223u;
  v += v.yzx * v.zxy;
  v ^= v >> 16u;
  v += v.yzx * v.zxy;
  return vec3(v) / 4294967295.0;
}

void main(){
  vec3 h = hash3(gl_VertexID);
  const float SIZE = 18.0;
  vec3 drift = vec3(0.05, 0.09, 0.03) * uTime * (0.5 + h.y);
  vec3 p = (fract(h + drift/SIZE) - 0.5) * SIZE;
  p += 0.25*sin(uTime*0.2 + h.yzx*TAU);
  p = deform(p);

  float dist = max(length(p - uEye.xyz), 0.1);
  float size = uShape.z * 0.012 * (0.4 + h.x) / dist;
  gl_Position = uViewProj * vec4(p, 1.0);
  gl_PointSize = clamp(size, 1.5, 14.0);
  float twinkle = 0.6 + 0.4*sin(uTime*(0.6 + h.z) + h.x*40.0);
  // Clamped-up points give back the brightness they gained in area; big near ones go soft.
  float area = min(1.0, size*size/2.25) * min(1.0, 5.0/size);
  vBright = (0.35 + clickGlow(p)*2.0) * twinkle * area * fogAt(dist) * smoothstep(0.3, 1.2, dist);
}
`,oe=`in float vBright;
out vec4 fragColor;
void main(){
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float disc = 1.0 - smoothstep(0.2, 1.0, r);
  fragColor = vec4(vBright*disc, vBright*disc*0.3, 0.0, 1.0);
}
`,se=`// The space behind everything: a soft gradient with a barely-there graticule.
in vec2 vUv;
out vec4 fragColor;
void main(){
  vec2 ndc = vUv*2.0 - 1.0;
  vec3 rd = normalize(uRayZ.xyz + uRayX.xyz*ndc.x + uRayY.xyz*ndc.y);
  float latitude = asin(clamp(rd.y, -1.0, 1.0)) / TAU * 36.0;
  // Longitude is taken from two offset angles so its derivative has no visible seam.
  float lonA = atan(rd.z, rd.x) / TAU, lonB = fract(lonA) ;
  float longitude = (fwidth(lonA) < fwidth(lonB) ? lonA : lonB) * 36.0;
  float poles = smoothstep(0.95, 0.6, abs(rd.y));
  float major = max(gridLine(latitude, 0.025), gridLine(longitude, 0.025)*poles);
  float ticks = gridLine(longitude*10.0, 0.12) * gridLine(latitude, 0.10) * poles;
  float haze = 0.004 + 0.012*exp(-6.0*rd.y*rd.y);
  fragColor = vec4(haze + major*0.010 + ticks*0.012, 0.0, 0.0, 1.0);
}
`,ce=`// Phosphor persistence. Taking the max of new and faded-old light can only ever
// lose energy, so it cannot blow up. The small blur is light spreading in the
// phosphor; it also melts the repeated ghost copies of fast-moving edges.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uPrevious;
uniform float uDecay;
void main(){
  vec2 px = 0.75 / vec2(textureSize(uPrevious, 0));
  vec2 previous = 0.25 * (
    texture(uPrevious, vUv + px*vec2( 1.0,  1.0)).rg + texture(uPrevious, vUv + px*vec2(-1.0,  1.0)).rg +
    texture(uPrevious, vUv + px*vec2( 1.0, -1.0)).rg + texture(uPrevious, vUv + px*vec2(-1.0, -1.0)).rg);
  fragColor = vec4(max(texture(uScene, vUv).rg, previous*uDecay), 0.0, 1.0);
}
`,le=`// One step of the bloom pyramid. Going down it blurs and halves; going up it
// blurs and is added to the level above.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform float uExtract;   // 1 on the first step: keep only glow and hot highlights
uniform float uGain;
void main(){
  vec2 px = 1.0 / vec2(textureSize(uSource, 0));
  vec2 sum = texture(uSource, vUv).rg * 4.0;
  for (int i = 0; i < 4; i++){
    vec2 corner = vec2((i & 1) * 2 - 1, (i & 2) - 1);
    sum += texture(uSource, vUv + corner*px).rg * 2.0;
    sum += texture(uSource, vUv + (i < 2 ? vec2(corner.x, 0.0) : vec2(0.0, corner.x))*px*1.5).rg;
  }
  sum /= 16.0;
  float light = mix(sum.r, sum.g + max(sum.r - 0.75, 0.0)*0.6, uExtract);
  fragColor = vec4(light*uGain, 0.0, 0.0, 1.0);
}
`,ue=`// The green CRT: combines the passes and turns signal strength into phosphor light.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uTrail;
uniform sampler2D uBloom;
uniform vec2 uResolution;
uniform float uScanPitch;   // scanline spacing in device pixels

// Deep green in the shadows, pure phosphor in the mids, pale mint when overdriven.
vec3 phosphor(float signal){
  vec3 dim = vec3(0.008, 0.042, 0.019);
  float v = 1.0 - exp(-2.9*pow(signal, 1.25));
  vec3 mid = vec3(0.10, 0.96, 0.40) * v;
  vec3 hot = vec3(0.70, 0.10, 0.46) * smoothstep(0.55, 1.0, v) * v;
  return dim + mid + hot;
}

void main(){
  vec2 scene = texture(uScene, vUv).rg;
  vec2 trail = texture(uTrail, vUv).rg;
  float bloom = texture(uBloom, vUv).r;

  float afterglow = max(trail.r*0.34 + trail.g*0.20 - scene.r*0.5, 0.0);
  float signal = scene.r + afterglow + bloom;

  vec2 centred = vUv*2.0 - 1.0;
  signal *= 1.0 - 0.22*dot(centred, centred);

  // Scanlines: a bright beam spreads and fills the gap, as on a real tube.
  float scan = 0.5 + 0.5*cos(gl_FragCoord.y * TAU / uScanPitch);
  signal *= mix(mix(0.66, 0.92, clamp(signal, 0.0, 1.0)), 1.06, scan);

  float sweep = abs(vUv.y - fract(uTime*0.12));
  signal += smoothstep(0.03, 0.0, sweep) * (0.05 + 0.25*signal);

  vec3 col = phosphor(signal);
  float grain = hash21(gl_FragCoord.xy + fract(uTime)*997.0) - 0.5;
  col += grain * 0.030 * (vec3(0.15, 1.0, 0.45) + 0.4);
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,y=1.22,de=.05,b=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],x=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],S=e=>x(e,1/Math.hypot(...e)),C=.651*6.5,w=2.6,T=.6,E=[1,-1],D=(e,t)=>e.reduce((e,n,r)=>e+(n-t[r])**2,0);function e(e,t,n){let r=(n,r)=>Math.abs(D(e[n],e[r])-t)<1e-6,i=[],a=[];for(let t=0;t<e.length;t++)for(let o=t+1;o<e.length;o++){if(!r(t,o))continue;let s=e.map((e,t)=>t).filter(e=>r(t,e)&&r(o,e)),c=e=>({a:t+n,b:o+n,ref:e+n});i.push(c(s[0])),a.push(...s.filter(e=>e>o).map(c))}return{edges:i,faces:a}}var t=function(){let e=[];for(let t=0;t<4;t++)for(let n=t+1;n<4;n++)for(let r of E)for(let i of E){let a=[0,0,0,0];a[t]=r,a[n]=i,e.push(a)}return e}(),n=function(){let e=[];for(let t=0;t<4;t++)for(let n of E){let r=[0,0,0,0];r[t]=n,e.push(r)}for(let t of E)for(let n of E)for(let r of E)for(let i of E)e.push([t/2,n/2,r/2,i/2]);return e}(),r=e(t,2,0),et=e(n,1,24),M=r.edges,N=r.faces,P=et.edges,F=(e,t)=>Array.from({length:24},(n,r)=>{let i=r+t,a=e.find(e=>e.a===i||e.b===i);if(!a)throw Error(`Vertex ${i} has no edges`);return a.a===i?a:{a:i,b:a.a,ref:a.ref}}),I=F(M,0),L=F(P,24),R=[...t,...n],z=R.length*4,B={core:0,strand:1,slit:2,collar:3,filament:4},V=[4,3,2],tt=[2],H=9,U=Math.PI*2,W=e=>Array.from({length:e},(e,t)=>t);function G(e){let t=[],n=[];for(let{rings:r,sides:i,material:a}of e){let e=t.length/H;for(let{t:e,axial:n,radius:o,normalAxial:s,normalRadial:c,cx:l=0,cy:u=0}of r)for(let r=0;r<=i;r++){let d=Math.cos(r/i*U),f=Math.sin(r/i*U);t.push(e,n,l+o*d,u+o*f),t.push(s,c*d,c*f),t.push(a,r/i)}for(let t=0;t<r.length-1;t++)for(let r=0;r<i;r++){let a=e+t*(i+1)+r,o=a+i+1;n.push(a,a+1,o,o,a+1,o+1)}}if(t.length/H>65535)throw Error(`Mesh too large for 16-bit indices`);return{vertices:new Float32Array(t),indices:new Uint16Array(n)}}function K(e,t,n){return t.slice(0,-1).map(([r,i,a=B.collar],o)=>{let[s,c]=t[o+1],l=Math.hypot(s-r,c-i),u={normalAxial:(i-c)/l,normalRadial:(s-r)/l};return{rings:[{t:e,axial:r,radius:i,...u},{t:e,axial:s,radius:c,...u}],sides:n,material:a}})}function q(e,t,n,r,i){return{rings:W(n+1).map(r=>{let i=-(r/n)*U;return{t:0,axial:-Math.sin(i)*t,radius:e+Math.cos(i)*t,normalAxial:-Math.sin(i),normalRadial:Math.cos(i)}}),sides:r,material:i}}function J(e,t,n,r){return{rings:W(t+1).map(n=>{let r=(n/t-.5)*Math.PI;return{t:0,axial:Math.sin(r)*e,radius:Math.cos(r)*e,normalAxial:Math.sin(r),normalRadial:Math.cos(r)}}),sides:n,material:r}}function Y(e){let{radius:t,inset:n,segments:r,sides:i,material:a,helix:o}=e;return{rings:W(r+1).map(e=>{let i=e/r,a=o?(o.phase+o.turns*i)*U:0;return{t:i,axial:n*(1-2*i),radius:t,normalAxial:0,normalRadial:1,cx:o?Math.cos(a)*o.radius:0,cy:o?Math.sin(a)*o.radius:0}}),sides:i,material:a}}var X=[[1.2,1.2],[2.7,1.2],[2.7,1.5],[3.4,1.5],[3.4,1.05,B.slit],[3.7,1.05],[3.7,1.5],[4.3,1.5],[4.6,1.2],[6.2,1.05],[7.4,.55]],nt=[[-2.6,.55],[-1.9,1.1],[-.4,1.1],[-.4,.92,B.slit],[.4,.92],[.4,1.1],[1.9,1.1],[2.6,.55]],rt=[[-.55,.5],[-.55,1],[.55,1],[.55,.5]],it=12,at=2600,ot=6,st=.9,Z=3,ct=2.73,lt=2.6,Q=44,ut=class{gl;format;solids;faces;emptyVao;programs;frameData=new Float32Array(Q+32+z);targets=null;constructor(e){this.gl=e,this.format=e.getExtension(`EXT_color_buffer_float`)?{internal:e.RG16F,type:e.HALF_FLOAT}:{internal:e.RG8,type:e.UNSIGNED_BYTE},this.programs={backdrop:A(e,g,se),solid:A(e,_,v),face:A(e,re,ie),dust:A(e,ae,oe),trail:A(e,g,ce),bloom:A(e,g,le),present:A(e,g,ue)},this.solids=[this.instanced(G([Y({radius:.55,inset:1,segments:24,sides:14,material:B.core}),...W(3).map(e=>Y({radius:.17,inset:6.4,segments:72,sides:5,material:B.strand,helix:{radius:.7,turns:7,phase:e/3}})),...K(0,X,20),...K(1,(e=>e.map(([t,n],r)=>[-t,n,e[r-1]?.[2]]).reverse())(X),20),...K(.5,nt,20),...[.27,.73].flatMap(e=>K(e,rt,18))]),V,M),this.instanced(G([J(2,14,24,B.collar),...K(0,[[-.35,1.9],[-.35,2.3],[-.12,2.3],[-.12,2.12,B.slit],[.12,2.12],[.12,2.3],[.35,2.3],[.35,1.9]],32),q(3.3,.13,8,56,B.collar),q(3.62,.05,6,56,B.slit)]),V,I),this.instanced(G([Y({radius:.075,inset:0,segments:32,sides:6,material:B.filament})]),V,P),this.instanced(G([J(.3,8,12,B.slit),q(.75,.045,6,32,B.filament)]),V,L)],this.faces=this.instanced(function(){let e=it,t=[],n=[],r=0;for(let i=0;i<=e;i++){let a=e-i;for(let o=0;o<=a;o++,r++){t.push(o/e,i/e);let s=r+a+1;o<a&&n.push(r,r+1,s),o<a-1&&n.push(r+1,s+1,s)}}return{vertices:new Float32Array(t),indices:new Uint16Array(n)}}(),tt,N),this.emptyVao=e.createVertexArray(),e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,this.frameData.byteLength,e.DYNAMIC_DRAW)}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),a=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===a)return;this.freeTargets();let{gl:s,format:c}=this,l=e=>i(s,c,Math.max(1,r>>e),Math.max(1,a>>e));this.targets={multisampled:function(e,t,n,r){let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i);let a=(t,i)=>{let a=e.getInternalformatParameter(e.RENDERBUFFER,t,e.SAMPLES),s=Math.min(o,a?.[0]??0),c=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,c),e.renderbufferStorageMultisample(e.RENDERBUFFER,s,t,n,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,c),c},s=[a(t.internal,e.COLOR_ATTACHMENT0),a(e.DEPTH_COMPONENT24,e.DEPTH_ATTACHMENT)];return j(e),{fb:i,renderbuffers:s}}(s,c,r,a),scene:i(s,c,r,a),trail:l(1),previousTrail:l(1),bloom:Array.from({length:ot},(e,t)=>l(t+1))}}render(e,t,n){this.targets&&(this.writeFrame(e,n,this.targets.scene),this.drawScene(this.targets),this.drawTrail(this.targets,t),this.drawBloom(this.targets),this.present(this.targets))}drawScene({multisampled:e,scene:t}){let{gl:n,programs:r}=this;n.bindFramebuffer(n.FRAMEBUFFER,e.fb),n.viewport(0,0,t.w,t.h),n.clear(n.DEPTH_BUFFER_BIT),this.fullscreen(r.backdrop),n.enable(n.DEPTH_TEST),n.enable(n.CULL_FACE),n.useProgram(r.solid.handle);for(let e of this.solids)this.drawInstanced(e);n.disable(n.CULL_FACE),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.useProgram(r.face.handle),this.drawInstanced(this.faces),n.useProgram(r.dust.handle),n.bindVertexArray(this.emptyVao),n.drawArrays(n.POINTS,0,at),n.disable(n.BLEND),n.depthMask(!0),n.disable(n.DEPTH_TEST),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t.fb),n.blitFramebuffer(0,0,t.w,t.h,0,0,t.w,t.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[n.COLOR_ATTACHMENT0,n.DEPTH_ATTACHMENT])}drawTrail(e,t){let{gl:n,programs:{trail:r}}=this;[e.trail,e.previousTrail]=[e.previousTrail,e.trail],n.useProgram(r.handle),n.uniform1f(r.uniforms.uDecay,st**(t*60)),this.bindTextures(r,{uScene:e.scene,uPrevious:e.previousTrail}),this.drawInto(e.trail,r)}drawBloom({scene:e,bloom:t}){let{gl:n,programs:{bloom:r}}=this,i=(e,t,i,a)=>{n.useProgram(r.handle),n.uniform1f(r.uniforms.uExtract,i),n.uniform1f(r.uniforms.uGain,a),this.bindTextures(r,{uSource:e}),this.drawInto(t,r)};t.forEach((n,r)=>i(r===0?e:t[r-1],n,+(r===0),1)),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE);for(let e=t.length-1;e>0;e--)i(t[e],t[e-1],0,.72);n.disable(n.BLEND)}present({scene:e,trail:t,bloom:n}){let{gl:r,programs:{present:i}}=this,{width:a,height:o}=r.canvas;r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,a,o),r.useProgram(i.handle),r.uniform1f(i.uniforms.uScanPitch,Math.max(2,Math.round(2*a/window.innerWidth))),this.bindTextures(i,{uScene:e,uTrail:t,uBloom:n[0]}),this.fullscreen(i)}bindTextures(e,t){let{gl:n}=this;Object.entries(t).forEach(([t,r],i)=>{n.activeTexture(n.TEXTURE0+i),n.bindTexture(n.TEXTURE_2D,r.tex),n.uniform1i(e.uniforms[t],i)})}drawInto(e,t){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,e.fb),this.gl.viewport(0,0,e.w,e.h),this.fullscreen(t)}fullscreen(e){this.gl.useProgram(e.handle),this.gl.bindVertexArray(this.emptyVao),this.gl.drawArrays(this.gl.TRIANGLES,0,3)}drawInstanced({vao:e,indexCount:t,instances:n}){this.gl.bindVertexArray(e),this.gl.drawElementsInstanced(this.gl.TRIANGLES,t,this.gl.UNSIGNED_SHORT,0,n)}writeFrame(e,{pointer:t,pointerVelocity:n,wake:r,clicks:i},{w:a,h:o}){let s=function(e,t,n,r){let i=n/r,a=e*.065+t[0]*.45,o=6+Math.sin(e*.03)*.6,s=[Math.cos(a)*o,Math.sin(e*.045)*.55+t[1]*.7+.8,Math.sin(a)*o],c=[Math.sin(e*.02)*.5,.15*Math.sin(e*.05),Math.cos(e*.018)*.35],l=S([c[0]-s[0],c[1]-s[1],c[2]-s[2]]),u=S(b(l,[0,1,0])),d=b(u,l),f=[[...x(u,y/i),0],[...x(d,y),0],[...x(l,90.05/89.95),-180*de/89.95],[...l,0]].map(([e,t,n,r])=>[e,t,n,r-((e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2])([e,t,n],s)]);return{eye:s,viewProjection:[0,1,2,3].flatMap(e=>f.map(t=>t[e])),rayX:x(u,i),rayY:d,rayZ:x(l,y),pixelsPerUnit:r*.5*y}}(e,t,a,o),c=[Math.sin(e*.19)*3,Math.cos(e*.16)*2+1,Math.cos(e*.12)*3],l=[t[0]*2.4,t[1]*2.4,.5*Math.sin(e*.11)].map(e=>e*lt),u=.14*(1+Math.hypot(...n)*5),d=1+.04*Math.sin(e*.12)+.02*Math.sin(e*.07+1.7),f=(.035+.012*r)*ct*d,p=this.frameData;p.set([...s.viewProjection,...s.eye,e,...c,r,...l,u,f,i.length,s.pixelsPerUnit,0,...s.rayX,0,...s.rayY,0,...s.rayZ,0]),p.set(i.flatMap(t=>[t.x,t.y,e-t.bornAt,t.energy]),Q),function(e,t,n,r){let i=[[0,3,t*.22],[1,3,t*.15+n*.5],[2,3,t*.11],[0,1,t*.06]].map(([e,t,n])=>({i:e,j:t,cos:Math.cos(n),sin:Math.sin(n)})),a=[0,0,0,0];R.forEach((t,n)=>{for(let e=0;e<4;e++)a[e]=t[e]*C;for(let{i:e,j:t,cos:n,sin:r}of i){let i=a[e],o=a[t];a[e]=i*n-o*r,a[t]=i*r+o*n}let o=w/Math.max(w-a[3],T)*r,s=n*4;e[s]=a[0]*o,e[s+1]=a[1]*o,e[s+2]=a[2]*o,e[s+3]=.5+a[3]/(2*C*Math.SQRT2)})}(p.subarray(Q+32),e,r,d),this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,p)}instanced({vertices:e,indices:t},n,r){let{gl:i}=this,a=i.createVertexArray();i.bindVertexArray(a),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,e,i.STATIC_DRAW);let o=n.reduce((e,t)=>e+t,0)*4,s=0;return n.forEach((e,t)=>{i.enableVertexAttribArray(t),i.vertexAttribPointer(t,e,i.FLOAT,!1,o,s),s+=e*4}),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,new Uint8Array(r.flatMap(({a:e,b:t,ref:n},r)=>[e,t,n,r])),i.STATIC_DRAW),i.enableVertexAttribArray(Z),i.vertexAttribIPointer(Z,4,i.UNSIGNED_BYTE,0,0),i.vertexAttribDivisor(Z,1),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,t,i.STATIC_DRAW),i.bindVertexArray(null),{vao:a,indexCount:t.length,instances:r.length}}freeTargets(){if(!this.targets)return;let{multisampled:e,scene:t,trail:n,previousTrail:r,bloom:i}=this.targets;{let t=this.gl,n=e;t.deleteFramebuffer(n.fb);for(let e of n.renderbuffers)t.deleteRenderbuffer(e)}for(let e of[t,n,r,...i])a(this.gl,e);this.targets=null}},$=document.getElementById(`c`);if(!($ instanceof HTMLCanvasElement))throw Error(`Canvas #c is missing`);(function(e){let t=e.getContext(`webgl2`,{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:`high-performance`});if(!t){document.body.innerHTML=`<div style="color:#fff;font-family:sans-serif;padding:40px;">WebGL2 is required for this piece.</div>`;return}let n=new ut(t),r=new u(e),i=new h,a=performance.now(),o=a,s=()=>{if(t.isContextLost())return;let c=performance.now(),l=c-o,u=Math.min(l/1e3,.05),d=(c-a)/1e3;o=c,i.record(l),r.update(d,u),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(e),n.resize(e.width,e.height,i.sceneScale(e.width,e.height)),n.render(d,u,r),requestAnimationFrame(s)};e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload()),requestAnimationFrame(s)})($);