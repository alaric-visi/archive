(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=(e,t,n,r)=>[e[0]*t+n[0]*r,e[1]*t+n[1]*r,e[2]*t+n[2]*r],t=`// Shared by every shader. The order of this block must match writeFrameBlock in renderer.ts.
layout(std140) uniform Frame {
  vec3 uRight;   float uTime;    // which way the camera's sides face; seconds
  vec3 uUp;      float uAspect;  // width over height
  vec3 uForward; float uFocal;   // focal length, in half screen heights
  vec3 uEye;
  vec2 uSceneSize;               // pixels
};

const float TAU = 6.2831853;
const float QUARTER = TAU/4.0;

// ---- wave tables: both numbers must match waves.ts ----
const int TABLE_SIZE = 256;
const int TABLES = 3;
const float PATCH[TABLES] = float[](61.0, 7.3, 1.1); // width of sea covered by each, in units
const vec2 WIND = normalize(vec2(0.45, 1.0));

/** Direction and closeness of the waves kept at one place in a table. The second half holds those that run backwards. */
vec2 waveNumber(ivec2 at, int table){
  return vec2(at - TABLE_SIZE*ivec2(greaterThanEqual(at, ivec2(TABLE_SIZE/2))))*TAU/PATCH[table];
}

// ---- light ----
const vec3 MOON = normalize(vec3(0.20, 0.235, -1.0));

/** Black at the horizon to 1 overhead. The square root spends most of the picture near the horizon. */
vec2 heavensAt(vec3 dir){
  return vec2(atan(dir.x, -dir.z)/(2.0*QUARTER) + 0.5, sqrt(max(asin(clamp(dir.y, 0.0, 1.0)), 0.0)/QUARTER));
}

// ---- camera ----
const float NEAREST = 0.2;
/** A place given relative to the eye, to the screen. Depth reaches 1 only infinitely far away. */
vec4 project(vec3 seen){
  float away = dot(seen, uForward);
  return vec4(dot(seen, uRight)*uFocal/uAspect, dot(seen, uUp)*uFocal, away - 2.0*NEAREST, away);
}

// ---- random numbers ----
float hash(vec2 p){
  vec3 q = fract(vec3(p.xyx)*0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y)*q.z);
}
vec3 hash3(float n){ return vec3(hash(vec2(n, 1.7)), hash(vec2(n, 41.3)), hash(vec2(n, 93.1))); }

/** Smooth, from -1 to 1. */
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f*f*(3.0 - 2.0*f);
  return -1.0 + 2.0*mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`;function n(e,n,r){let i=e.createShader(n);if(!i)throw Error(`Could not create shader`);if(e.shaderSource(i,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
${t}
#line 1
${r}`),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)??``;throw e.deleteShader(i),Error(`Shader compile failed: ${t}`)}return i}function r(e,t,r){let i=[n(e,e.VERTEX_SHADER,t),n(e,e.FRAGMENT_SHADER,r)],a=e.createProgram();for(let t of i)e.attachShader(a,t);e.linkProgram(a);for(let t of i)e.deleteShader(t);if(!e.getProgramParameter(a,e.LINK_STATUS))throw Error(`Program link failed: ${e.getProgramInfoLog(a)}`);let o=e.getUniformBlockIndex(a,`Frame`);o!==e.INVALID_INDEX&&e.uniformBlockBinding(a,o,0);let s={},c=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let t=0;t<c;t++){let n=e.getActiveUniform(a,t)?.name,r=n&&e.getUniformLocation(a,n);n&&r&&(s[n]=r)}return{handle:a,uniforms:s}}function i(e,{channels:t,w:n,h:r,layers:i=0,wrap:a=e.CLAMP_TO_EDGE,mipmaps:o=!1}){let c={1:e.R16F,2:e.RG16F,4:e.RGBA16F}[t],l=o?Math.floor(Math.log2(Math.max(n,r)))+1:1,u=i?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D,d=e.createTexture();e.bindTexture(u,d),i?e.texStorage3D(u,l,c,n,r,i):e.texStorage2D(u,l,c,n,r),e.texParameteri(u,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(u,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(u,e.TEXTURE_WRAP_S,a),e.texParameteri(u,e.TEXTURE_WRAP_T,a);let f=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,f),i){let t=Array.from({length:i},(t,n)=>e.COLOR_ATTACHMENT0+n);t.forEach((t,n)=>e.framebufferTextureLayer(e.FRAMEBUFFER,t,d,0,n)),e.drawBuffers(t)}else e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,d,0);return s(e),{fb:f,tex:d,kind:u,w:n,h:r}}function a(e,t){e.deleteFramebuffer(t.fb),e.deleteTexture(t.tex)}function o(e,{fb:t,buffers:n}){e.deleteFramebuffer(t);for(let t of n)e.deleteRenderbuffer(t)}function s(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Framebuffer incomplete: 0x${t.toString(16)}`)}var c=class{front;back;constructor(e){this.front=e(),this.back=e()}get latest(){return this.front}advance(e){e(this.back,this.front),[this.front,this.back]=[this.back,this.front]}},l=2e6,u=[1,.85,.7,.55,.42],d=21,f=60,p=8,m=.92,h=class{step=0;frames=0;elapsed=0;fullDetailMs=0;settled=!1;smoothWindows=0;retriesLeft=3;sceneScale(e,t){return Math.min(1,Math.sqrt(l/(e*t)))*u[this.step]}get detail(){return u[this.step]}record(e){if(this.settled||e>250||(this.elapsed+=e,++this.frames<f))return;let t=this.elapsed/this.frames;this.frames=this.elapsed=0,this.step===0&&(this.fullDetailMs=t),t<=d?this.recover():(this.smoothWindows=0,this.step<u.length-1?this.step++:(t>this.fullDetailMs*m&&(this.step=0),this.settled=!0))}recover(){this.step===0||this.retriesLeft===0||++this.smoothWindows<p||(this.smoothWindows=0,this.retriesLeft--,this.step--)}},g=`out vec2 vUv;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUv = p*0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,_=class{gl;noVertices;constructor(e){this.gl=e,this.noVertices=e.createVertexArray()}pass(e){return r(this.gl,g,e)}fill(e,t,n,r={}){this.into(t),this.strips(e,3,1,n,r)}into(e){let{gl:t}=this;t.bindFramebuffer(t.FRAMEBUFFER,e?.fb??null),t.viewport(0,0,e?.w??t.canvas.width,e?.h??t.canvas.height)}strips(e,t,n,r,i={}){let{gl:a}=this;a.useProgram(e.handle),a.bindVertexArray(this.noVertices),Object.entries(r).forEach(([t,{tex:n,kind:r}],i)=>{a.activeTexture(a.TEXTURE0+i),a.bindTexture(r,n),a.uniform1i(e.uniforms[t],i)});for(let[t,n]of Object.entries(i))a.uniform1f(e.uniforms[t],n);a.drawArraysInstanced(a.TRIANGLE_STRIP,0,t,n)}adding(e){let{gl:t}=this;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.depthMask(!1),e(),t.depthMask(!0),t.disable(t.BLEND)}inDepth(e){let{gl:t}=this;t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),e(),t.disable(t.DEPTH_TEST)}shrinkCopies({kind:e,tex:t}){this.gl.bindTexture(e,t),this.gl.generateMipmap(e)}},v=`// One step of the bloom pyramid. Going down it blurs and halves; going up it blurs and is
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
`,y=`// The soft part of the sky: glow, aurora and cloud. Drawn once as a picture, so that the view and every
// reflection in the water can share it.
in vec2 vUv;
out vec4 fragColor; // light, and how much of what lies behind shows through

const int CURTAINS = 3;

float layers(vec2 p, int count){
  float sum = 0.0, size = 0.5;
  for (int i = 0; i < count; i++){
    sum += size*noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6)*p + 3.7;
    size *= 0.5;
  }
  return sum;
}

/** A hanging sheet of light: a sharp wavy hem, fine rays, fading upwards. */
float curtain(float turn, float climb, float id){
  float fold = turn + 0.16*noise(vec2(turn*2.1 + id*9.0, uTime*0.045)) + 0.05*noise(vec2(turn*7.0 - id, uTime*0.09));
  float hem = 0.10 + 0.055*id + 0.06*noise(vec2(fold*2.4 + id*5.0, uTime*0.03));
  float rays = 0.55 + 0.30*noise(vec2(fold*26.0 + id*3.0, uTime*0.22)) + 0.30*noise(vec2(fold*80.0, uTime*0.35 + id));
  float tall = 0.10 + 0.05*noise(vec2(fold*5.0, uTime*0.06 + id*2.0));
  float above = climb - hem;
  float shown = smoothstep(-0.25, 0.55, noise(vec2(turn*1.15 + id*4.0, uTime*0.025 + id)));
  return smoothstep(-0.008, 0.012, above)*exp(-max(above, 0.0)/tall)*rays*shown;
}

float cloud(vec2 p){ return layers(p + 0.7*layers(p*0.6 + uTime*0.008, 2), 5); }

void main(){
  float turn = (vUv.x - 0.5)*2.0*QUARTER, climb = vUv.y*vUv.y*QUARTER;
  vec3 dir = vec3(sin(turn)*cos(climb), sin(climb), -cos(turn)*cos(climb));
  float nearMoon = max(dot(dir, MOON), 0.0);

  float light = 0.006 + 0.020*exp(-dir.y*5.0);
  light += smoothstep(0.15, 0.0, dir.y)*(0.13 + 0.10*sin(turn*5.2 + 0.6 + uTime));   // the original's three slow glows
  for (int i = 0; i < CURTAINS; i++) light += 0.55*curtain(turn, climb, float(i));
  light += 0.06*pow(nearMoon, 40.0) + 0.30*pow(nearMoon, 700.0);

  vec2 above = dir.xz/(dir.y + 0.09);   // where this line of sight meets a flat layer of cloud
  vec2 overhead = above*vec2(0.55, 0.9) + vec2(uTime*0.012, -uTime*0.02);
  float thick = smoothstep(0.02, 0.45, cloud(overhead));
  float towards = smoothstep(0.02, 0.45, cloud(overhead + normalize(MOON.xz/MOON.y - above)*0.16));
  float edge = clamp(thick - towards*0.75, 0.0, 1.0);   // lit where it thins out towards the moon
  float lit = 0.012 + edge*(0.05 + 0.7*pow(nearMoon, 20.0)) + 0.40*thick*(1.0 - thick)*pow(nearMoon, 5.0);
  float veil = thick*0.86*smoothstep(0.015, 0.10, dir.y);
  fragColor = vec4(mix(light, lit, veil), 1.0 - veil, 0.0, 1.0);
}
`,b=`// The green tube, at full display resolution.
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uPageHeight; // window height in CSS pixels

const float SHARPEN = 0.25;

/** Black, then phosphor green, then mint and white where there is heat or the tube is overdriven. */
vec3 tube(vec2 signal){
  float level = 1.0 - exp(-1.9*signal.x), hot = 1.0 - exp(-1.1*signal.y);
  vec3 colour = vec3(0.02, 0.96, 0.36)*level + vec3(0.42, 0.04, 0.34)*smoothstep(0.75, 1.0, level);
  return mix(colour, vec3(0.80, 1.0, 0.92), smoothstep(0.05, 0.85, hot)*0.92);
}

/** The scene with its finest detail lifted, which also makes up for stretching it to the display. */
vec2 sharpened(vec2 uv){
  vec2 px = 1.0/uSceneSize;
  vec2 middle = texture(uScene, uv).rg;
  vec2 a = texture(uScene, uv + vec2(px.x, 0.0)).rg, b = texture(uScene, uv - vec2(px.x, 0.0)).rg;
  vec2 c = texture(uScene, uv + vec2(0.0, px.y)).rg, d = texture(uScene, uv - vec2(0.0, px.y)).rg;
  vec2 low = min(middle, min(min(a, b), min(c, d))), high = max(middle, max(max(a, b), max(c, d)));
  return clamp(middle + (middle*4.0 - a - b - c - d)*SHARPEN, low, high); // never beyond its neighbours, so no halos
}

void main(){
  float row = floor((1.0 - vUv.y)*uPageHeight);
  bool torn = hash(vec2(row, floor(uTime*8.0))) > 0.996;   // now and then a row slips
  vec2 uv = vUv + vec2(torn ? 0.0015 : 0.0, 0.0);
  vec2 signal = sharpened(uv) + texture(uBloom, uv).rg*0.22;

  // The beam that sweeps up the tube.
  float beam = smoothstep(0.03, 0.0, abs(vUv.y - fract(uTime*0.12)));
  signal.x += beam*(0.05 + 0.35*signal.x);

  // Scanlines three CSS pixels apart. A bright line spreads and fills the gap.
  float page = (1.0 - vUv.y)*uPageHeight;
  float gap = smoothstep(0.28, 0.55, abs(fract(page/3.0) - 0.5));
  signal *= 1.0 - gap*mix(0.40, 0.14, clamp(signal.x, 0.0, 1.0));

  vec2 at = (vUv*2.0 - 1.0)*vec2(uAspect, 1.0);
  float shade = clamp(1.0 - dot(at, at)*0.11, 0.0, 1.0);
  float flicker = 0.97 + 0.03*sin(uTime*26.0)*hash(vec2(floor(uTime*12.0), 1.0));
  signal *= shade*flicker;
  signal.x *= signal.x/(signal.x + 0.045);   // a tube barely answers a weak beam, which keeps the blacks black

  vec3 colour = tube(signal) + vec3(0.004, 0.020, 0.011)*shade;
  if (torn) colour = mix(colour, colour.bgr, 0.5);
  colour += (hash(gl_FragCoord.xy + fract(uTime)*997.0) - 0.5)*vec3(0.010, 0.026, 0.016);
  fragColor = vec4(colour, 1.0);
}
`,x=`in vec2 vPatch;
in vec3 vSeen;
in vec2 vSwell;
out vec4 fragColor;
uniform sampler2DArray uRipples;
uniform sampler2D uHeavens;

const float CELL = 4.0;            // the original grid
const float CONTOURS = 6.0;        // the original's lines of equal height, to a unit
const float SMOOTHEST = 0.0016;    // slope left over at the finest scale, squared

/** A line of a given half width, never thinner than a pixel but fainter instead. */
float line(float away, float halfWidth, float pixel){
  float drawn = max(halfWidth, pixel*0.75);
  return smoothstep(drawn + pixel*0.75, drawn - pixel*0.75, away)*halfWidth/drawn;
}

/** Distance to the nearest line, for lines one apart. */
vec2 toLine(vec2 p){ return abs(fract(p + 0.5) - 0.5); }
float toLine(float p){ return abs(fract(p + 0.5) - 0.5); }

struct Water {
  vec2 slope;
  float rough;   // spread of the slopes too small to see, squared
  float foam;
};

Water waterHere(){
  Water water = Water(vSwell, SMOOTHEST, 0.0);
  for (int i = 0; i < TABLES; i++){
    vec4 r = texture(uRipples, vec3(vPatch/PATCH[i], i));
    water.slope += r.xy;
    water.rough += max(r.w - dot(r.xy, r.xy), 0.0);   // ripples too small to see from here make the water rougher
    water.foam += r.z;
  }
  return water;
}

/** The moon's image, scattered by the ripples into a path of glints. */
float glitter(vec3 normal, vec3 toEye, float rough){
  vec3 halfway = normalize(MOON + toEye);
  float up = max(dot(normal, halfway), 1e-3), c2 = up*up;
  float spread = max(rough*2.0, 0.003);
  return exp((c2 - 1.0)/(c2*spread))/(spread*c2*c2)*0.13;
}

/** Bright sparks that run along the wires, each wire keeping its own time. */
float sparks(vec2 place, vec2 near, vec2 pixel){
  vec2 wire = floor(place/CELL + 0.5);
  vec2 run = fract(place.yx/vec2(38.0, 47.0) + uTime*vec2(0.16, -0.13) + vec2(hash(vec2(wire.x, 3.0)), hash(vec2(wire.y, 8.0))));
  vec2 lead = exp(-run*26.0)*smoothstep(0.0, 0.006, run);
  return max(lead.x*line(near.x, 0.03, pixel.x), lead.y*line(near.y, 0.03, pixel.y));
}

/** The wire grid: a sharp thread on the surface, and its light spreading through the water beneath. */
vec2 grid(vec2 place, vec2 slope, float away){
  vec2 pixel = max(fwidth(place), 1e-4);
  vec2 near = toLine(place/CELL)*CELL;
  float thread = max(line(near.x, 0.022, pixel.x), line(near.y, 0.022, pixel.y));
  float sheath = exp(-near.x*near.x/(0.0035 + pixel.x*pixel.x)) + exp(-near.y*near.y/(0.0035 + pixel.y*pixel.y));

  vec2 bent = toLine((place + slope*0.55)/CELL)*CELL;   // seen through the moving surface
  float below = min(bent.x, bent.y), under = exp(-below*3.2) + 0.35*exp(-below*0.9);

  vec2 fine = toLine(place);
  float ticks = max(line(fine.x, 0.010, pixel.x), line(fine.y, 0.010, pixel.y))*smoothstep(38.0, 6.0, away);
  float knot = smoothstep(0.20 + pixel.y, 0.05, length(near));

  float pulse = 0.6 + 0.4*sin(uTime*4.0 + place.x*0.5 + place.y*0.3);   // as in the original

  float light = thread*1.15 + sheath*0.30 + under*0.20 + ticks*0.10 + knot*0.7;
  return vec2(light*pulse, thread*pulse*0.35 + sparks(place, near, pixel)*1.8 + knot*pulse*0.35);
}

/** Threads a pixel and a half wide, gone where they would crowd together. */
float contours(float height){
  float level = height*CONTOURS, pixel = max(fwidth(level), 1e-4);
  float every = smoothstep(1.4, 0.3, toLine(level)/pixel);
  float fourth = smoothstep(1.8, 0.4, toLine(level/4.0)*4.0/pixel);
  return (every*0.5 + fourth)*smoothstep(0.30, 0.06, pixel);
}

/** A lacy net that closes up where there is most of it. Gives how much it covers, and its shading. */
vec2 foam(float amount, vec2 slope, float away){
  if (amount < 0.02) return vec2(0.0);
  vec2 p = vPatch + slope*0.12;
  p += 0.22*vec2(noise(p*1.7), noise(p*1.7 + 40.0));
  float net = 1.0 - min(abs(noise(p*2.6)), abs(noise(p*2.6 + 23.0))*1.2);
  float fine = 1.0 - min(abs(noise(p*8.5)), abs(noise(p*8.5 + 51.0)));
  float bubbles = 0.5 + 0.5*noise(p*31.0);
  float lace = mix(net*0.55 + fine*0.33 + bubbles*0.12, 0.72, smoothstep(12.0, 60.0, away));
  float edge = 1.03 - amount*0.45;
  return vec2(smoothstep(edge, edge + 0.14, lace)*0.85, 0.30 + 0.70*fine*fine*(0.5 + 0.5*bubbles));
}

void main(){
  Water water = waterHere();
  vec3 toEye = -normalize(vSeen);
  float away = length(vSeen), height = vSeen.y + uEye.y;
  vec2 place = vSeen.xz + uEye.xz;
  vec3 normal = normalize(vec3(-water.slope.x, 1.0, -water.slope.y));
  float facing = max(dot(normal, toEye), 0.02), sigma = sqrt(water.rough);

  // Sky, blurred by how rough the water is.
  vec3 bounced = reflect(-toEye, normal);
  bounced.y = abs(bounced.y) + sigma*0.15;
  float sky = textureLod(uHeavens, heavensAt(normalize(bounced)), clamp(log2(sigma*260.0), 0.0, 6.0)).r;
  float mirror = 0.02 + 0.98*pow(1.0 - facing, 5.0*exp(-2.69*sigma))/(1.0 + 22.7*pow(sigma, 1.5));

  // The water's own light: the original's soft green fill, brighter through thin crests.
  float fill = clamp(dot(normal, normalize(vec3(0.0, 1.0, 0.8)))*0.5 + 0.5, 0.0, 1.0);
  float crest = smoothstep(0.35, 1.75, height);
  float thin = pow(crest, 1.6)*pow(max(dot(-toEye, normalize(vec3(MOON.x, 0.0, MOON.z))), 0.0), 3.0);
  float lit = smoothstep(0.55, 1.0, fill);
  float body = 0.010 + 0.10*lit*lit*lit + 0.07*crest*lit + 0.30*thin*(0.3 + facing);

  vec2 light = vec2(mix(body, sky, mirror), 0.0);
  float moonlight = glitter(normal, toEye, water.rough)*mirror*smoothstep(0.0, 0.05, dot(normal, MOON));
  light += moonlight*vec2(1.0, 0.7);
  light.r += contours(height)*(0.05 + 0.17*lit);

  vec2 froth = foam(water.foam*(0.35 + 0.75*crest), water.slope, away);
  light = mix(light, vec2(0.30 + 0.90*lit, 0.05 + 0.55*lit)*froth.y, froth.x);

  light += grid(place, water.slope, away);

  float haze = 1.0 - exp(-max(away - 20.0, 0.0)*0.0042);
  float horizon = textureLod(uHeavens, heavensAt(normalize(vec3(vSeen.x, 0.0, vSeen.z))), 2.0).r;
  light = mix(light, vec2(horizon*0.8, 0.0), haze*0.92);
  fragColor = vec4(light, 0.0, 1.0);
}
`,S=`// A fan of ribbons spread over the sea ahead: fine near the eye, wider further off, so that every
// triangle ends up a few pixels across. Nothing is stored; each point is worked out from its number.
uniform sampler2DArray uMovement;
uniform float uRows;
uniform float uColumns;
out vec2 vPatch;     // where this water lies when the sea is still, which is where its ripples are looked up
out vec3 vSeen;      // where it is now, from the eye
out vec2 vSwell;     // slope of the long waves

const float FIRST = 1.1, LAST = 3000.0; // nearest and furthest ribbon

const mat2 TURN = mat2(1.6, 1.2, -1.2, 1.6);

// ---- the original sea formula: its two longest waves. The tables take over from there. ----
float octave(vec2 p){
  p += noise(p);
  vec2 peaks = 1.0 - abs(sin(p));
  peaks = mix(peaks, abs(cos(p)), peaks);
  return 1.0 - pow(peaks.x*peaks.y, 0.65);
}
float swell(vec2 p){
  p.x *= 0.75;
  float first = octave((p + uTime)*0.16) + octave((p - uTime)*0.16);
  p = p*TURN;
  float second = octave((p + uTime)*0.304) + octave((p - uTime)*0.304);
  return first*0.6 + second*0.132;
}

void main(){
  float row = (float(gl_InstanceID) + float(gl_VertexID & 1))/uRows;
  float column = float(gl_VertexID >> 1)/uColumns*2.0 - 1.0;
  float away = FIRST*pow(LAST/FIRST, row);
  float reach = atan(uAspect/uFocal*1.25) + 0.08;
  vec2 ahead = normalize(uForward.xz), side = vec2(-ahead.y, ahead.x);
  float turn = column*reach;
  vec2 fromEye = (ahead*cos(turn) + side*sin(turn))*away;
  vec2 place = uEye.xz + fromEye;

  // Waves fade out where the ribbons get too wide to follow them. Their slopes still show in the shading.
  float gap = max(0.03, away*0.012);
  float height = swell(place);
  vSwell = vec2(swell(place + vec2(gap, 0.0)), swell(place + vec2(0.0, gap))) - height;
  float calm = 1.0 - smoothstep(250.0, 1200.0, away);
  vSwell *= calm/gap;
  vec3 moved = texture(uMovement, vec3(place/PATCH[0], 0)).grb*(1.0 - smoothstep(50.0, 220.0, away))
             + texture(uMovement, vec3(place/PATCH[1], 1)).grb*(1.0 - smoothstep(6.0, 28.0, away));

  vPatch = place;
  vSeen = vec3(fromEye.x, height*calm - uEye.y, fromEye.y) + moved;
  gl_Position = project(vSeen);
}
`,C=`// The sharp part of the sky, stars and moon, over the soft part.
in vec3 vDir;
out vec4 fragColor;
uniform sampler2D uHeavens;

const float MOON_SIZE = 0.040; // radius, in radians

/** At most one star to each square of a grid. */
float stars(vec2 at, float density, float seed){
  vec2 cell = floor(at);
  vec3 r = vec3(hash(cell + seed), hash(cell + seed + 31.0), hash(cell + seed + 57.0));
  float size = pow(r.z, 14.0);
  float away = length(at - cell - 0.2 - 0.6*r.xy);
  float pixel = max(fwidth(at.y), 1e-4);
  float twinkle = 0.75 + 0.25*sin(uTime*(1.5 + 4.0*r.x) + r.y*TAU);
  return step(1.0 - density, fract(r.z*7.31))*(0.22 + 4.0*size)*twinkle*smoothstep(pixel*(1.3 + 1.2*size), 0.0, away);
}

vec2 moon(vec3 dir){
  vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), MOON)), top = cross(MOON, side);
  vec2 at = vec2(dot(dir, side), dot(dir, top))/MOON_SIZE;
  float r = length(at), soft = fwidth(r);
  if (r > 1.0 + soft || dot(dir, MOON) < 0.0) return vec2(0.0);
  vec3 ball = vec3(at, sqrt(max(1.0 - r*r, 0.0)));
  vec2 map = ball.xy/(0.6 + 0.4*ball.z);
  float seas = smoothstep(-0.12, 0.35, noise(map*1.9 + 4.0)*0.65 + noise(map*4.3)*0.25 + noise(map*9.0)*0.12);
  float rough = noise(map*17.0)*0.10 + noise(map*34.0)*0.07;
  float lit = smoothstep(-0.10, 0.55, dot(ball, normalize(vec3(-0.45, 0.35, 0.75))));
  float face = (0.62 + rough)*(1.0 - 0.5*seas)*(0.05 + 0.95*lit);
  return vec2(face*2.0, face*1.5)*face*1.6*smoothstep(1.0 + soft, 1.0 - soft, r);
}

void main(){
  vec3 dir = normalize(vDir);
  vec2 soft = texture(uHeavens, heavensAt(dir)).rg;
  vec2 at = vec2(atan(dir.x, -dir.z)*cos(asin(dir.y)), dir.y)*70.0;
  float points = (stars(at, 0.40, 0.0) + stars(at*2.3 + 11.0, 0.45, 90.0)*0.6)*exp(-soft.r*7.0)*smoothstep(0.02, 0.22, dir.y);
  vec2 far = points*vec2(1.0, 0.5) + moon(dir);
  fragColor = vec4(vec2(soft.r, 0.0) + far*soft.g, 0.0, 1.0);
}
`,w=`// Fills the screen, behind everything.
out vec3 vDir;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vDir = uForward*uFocal + uRight*p.x*uAspect + uUp*p.y;
  gl_Position = vec4(p, 1.0, 1.0);
}
`,T=`in vec2 vOn;
in float vLight;
out vec4 fragColor;
void main(){
  float drop = smoothstep(1.0, 0.2, length(vOn));
  fragColor = vec4(vec2(1.0, 0.45)*drop*vLight, 0.0, 1.0);
}
`,E=`// Drops thrown up wherever the sea is foaming. Each one keeps being thrown from a new place.
uniform sampler2DArray uMovement;
uniform sampler2DArray uRipples;
out vec2 vOn;
out float vLight;

const float FIELD = 46.0;                 // drops stay within a square this wide that follows the eye
const float WIND_SPEED = 1.2;

void main(){
  float id = float(gl_InstanceID);
  vec3 r = hash3(id);
  float life = mix(0.7, 1.5, r.z), clock = uTime/life + r.x*17.0;
  float age = fract(clock)*life;
  vec3 s = hash3(id + 0.37*mod(floor(clock), 977.0) + 5000.0);
  vec2 middle = uEye.xz + normalize(uForward.xz)*FIELD*0.5;
  vec2 home = s.xy*FIELD;
  home += FIELD*floor((middle + FIELD*0.5 - home)/FIELD);

  float foam = textureLod(uRipples, vec3(home/PATCH[0], 0), 0.0).b;
  vec3 seen = textureLod(uMovement, vec3(home/PATCH[0], 0), 0.0).grb + vec3(home.x, 0.0, home.y) - uEye;
  seen.y += 1.0;
  seen.xz += (WIND*WIND_SPEED + (r.xy - 0.5)*1.4)*age;
  seen.y += (1.0 + 2.2*s.z*s.z)*age - 0.5*4.5*age*age;

  vOn = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2.0 - 1.0;
  float away = dot(seen, uForward);
  float size = mix(0.006, 0.020, r.y*r.y)*(1.0 + age), pixel = max(away, 0.1)/(uFocal*uSceneSize.y*0.5);
  float drawn = max(size, pixel*0.9);
  vLight = smoothstep(0.45, 0.9, foam)*sin(age/life*QUARTER*2.0)*size/drawn*smoothstep(1.5, 4.0, away)*0.8;
  gl_Position = vLight < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : project(seen + (uRight*vOn.x + uUp*vOn.y)*drawn*1.6);
}
`,D=`// Moves every wave on to the present moment. Deep-water waves travel faster the longer they are.
uniform sampler2DArray uSpectrum;
layout(location = 0) out vec4 table0;
layout(location = 1) out vec4 table1;
layout(location = 2) out vec4 table2;

const float GRAVITY = 9.81;
const float TENSION = 1.0/(370.0*370.0); // what drives the smallest ripples

vec2 times(vec2 a, vec2 b){ return vec2(a.x*b.x - a.y*b.y, a.x*b.y + a.y*b.x); }

vec4 wave(int table){
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec2 k = waveNumber(at, table);
  float n = max(length(k), 1e-4);
  float turn = sqrt(GRAVITY*n*(1.0 + n*n*TENSION))*uTime;
  vec2 phase = vec2(cos(turn), -sin(turn)); // minus, so that waves run with the wind and not into it
  vec4 start = texelFetch(uSpectrum, ivec3(at, table), 0);
  vec2 height = times(start.xy, phase) + times(start.zw, vec2(phase.x, -phase.y));
  // Water also moves sideways, towards the crests, which sharpens them. The transform handles two real
  // pictures at once, so height and x share the first pair of numbers.
  return vec4(height*(1.0 - k.x/n), vec2(-height.y, height.x)*k.y/n);
}

void main(){
  table0 = wave(0);
  table1 = wave(1);
  table2 = wave(2);
}
`,O=`// One step of an inverse fast Fourier transform (Stockham's), along rows or columns.
uniform sampler2DArray uSource;
uniform float uSpan;    // 2, 4, 8 ... up to the width of the table
uniform float uUpright; // 1 for columns
layout(location = 0) out vec4 table0;
layout(location = 1) out vec4 table1;
layout(location = 2) out vec4 table2;

void main(){
  ivec2 at = ivec2(gl_FragCoord.xy);
  bool upright = uUpright > 0.5;
  int index = upright ? at.y : at.x, span = int(uSpan), reach = span/2;
  int first = index/span*reach + index % reach, second = first + TABLE_SIZE/2;
  ivec2 a = upright ? ivec2(at.x, first) : ivec2(first, at.y);
  ivec2 b = upright ? ivec2(at.x, second) : ivec2(second, at.y);
  float turn = TAU*float(index % span)/uSpan;
  vec2 t = vec2(cos(turn), sin(turn));

  vec4 sums[TABLES];
  for (int i = 0; i < TABLES; i++){
    vec4 v = texelFetch(uSource, ivec3(b, i), 0);
    sums[i] = texelFetch(uSource, ivec3(a, i), 0) + t.x*v + t.y*vec4(-v.y, v.x, -v.w, v.z);
  }
  table0 = sums[0];
  table1 = sums[1];
  table2 = sums[2];
}
`,k=`// Run once: how strong each wave is, and where in its cycle it starts.
layout(location = 0) out vec4 table0;
layout(location = 1) out vec4 table1;
layout(location = 2) out vec4 table2;

const float LONGEST = 11.0;       // the wind raises little beyond this; the swell formula covers longer waves
const float STRENGTH = 0.0085;
const float FIRST_WAVE = 6.0;     // each table starts here, where the one before it stops
const float LAST_WAVE = 64.0;

vec2 gaussian(vec2 seed){
  float size = sqrt(-2.0*log(max(hash(seed), 1e-5))), turn = TAU*hash(seed + 71.7);
  return size*vec2(cos(turn), sin(turn));
}

float strength(vec2 k, int table){
  float n = length(k);
  float perWave = TAU/PATCH[table];
  float from = table == 0 ? 0.5*perWave : FIRST_WAVE*perWave;
  float to = table == TABLES - 1 ? LAST_WAVE*perWave : FIRST_WAVE*TAU/PATCH[table + 1];
  if (n < from || n >= to) return 0.0;
  float along = dot(k/n, WIND);
  float spread = mix(0.12, 1.0, along*along)*(along < 0.0 ? 0.35 : 1.0); // some waves run back against the wind
  float peak = TAU/LONGEST;
  return sqrt(STRENGTH*spread*exp(-peak*peak/(n*n))/(n*n*n*n)*0.25)*perWave;
}

vec4 wave(int table){
  ivec2 at = ivec2(gl_FragCoord.xy), opposite = (TABLE_SIZE - at) % TABLE_SIZE;
  vec2 k = waveNumber(at, table);
  float seed = float(table)*311.0 + 17.0;
  vec2 mine = gaussian(vec2(at) + seed)*strength(k, table);
  vec2 other = gaussian(vec2(opposite) + seed)*strength(-k, table);
  return vec4(mine, other.x, -other.y);
}

void main(){
  table0 = wave(0);
  table1 = wave(1);
  table2 = wave(2);
}
`,A=`// Slopes and foam, from how the water has moved.
uniform sampler2DArray uMovement;
uniform sampler2DArray uBefore;
uniform float uStep;
layout(location = 0) out vec4 table0;
layout(location = 1) out vec4 table1;
layout(location = 2) out vec4 table2;

const float FOAM_LIFE = 1.6;                    // seconds for foam to thin to a third
const float BREAKS_AT[TABLES] = float[](0.80, 0.66, 0.0); // how far water must be squeezed before it breaks

vec3 moved(ivec2 at, int table){ return texelFetch(uMovement, ivec3((at + TABLE_SIZE) % TABLE_SIZE, table), 0).grb; }

vec4 ripple(int table){
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec3 acrossX = moved(at + ivec2(1, 0), table) - moved(at - ivec2(1, 0), table);
  vec3 acrossZ = moved(at + ivec2(0, 1), table) - moved(at - ivec2(0, 1), table);
  float gap = 2.0*PATCH[table]/float(TABLE_SIZE);
  vec2 stretch = max(1.0 + vec2(acrossX.x, acrossZ.z)/gap, 0.25);
  vec2 slope = vec2(acrossX.y, acrossZ.y)/gap/stretch;
  float room = stretch.x*stretch.y - acrossX.z*acrossZ.x/(gap*gap);   // below 1 where water is squeezed together
  float fresh = smoothstep(BREAKS_AT[table], BREAKS_AT[table] - 0.35, room);
  float old = texelFetch(uBefore, ivec3(at, table), 0).b*exp(-uStep/FOAM_LIFE);
  return vec4(slope, max(fresh, old), dot(slope, slope));
}

void main(){
  table0 = ripple(0);
  table1 = ripple(1);
  table2 = ripple(2);
}
`,j=256,M=3,N=4,P=class{draw;passes;spectrum;moved;ripples;constructor(e){this.draw=e;let{gl:t}=e,n=(e,n=!1)=>i(t,{channels:4,w:j,h:j,layers:M,wrap:e,mipmaps:n});this.passes={evolve:e.pass(D),fourier:e.pass(O),ripple:e.pass(A)},this.spectrum=n(t.CLAMP_TO_EDGE),this.moved=new c(()=>n(t.REPEAT)),this.ripples=new c(()=>this.sharpAtAnAngle(n(t.REPEAT,!0)));let r=e.pass(k);e.fill(r,this.spectrum,{}),t.deleteProgram(r.handle)}get movement(){return this.moved.latest}get detail(){return this.ripples.latest}advance(e){let{draw:t,moved:n,ripples:r,passes:i}=this;n.advance(e=>t.fill(i.evolve,e,{uSpectrum:this.spectrum}));for(let e of[0,1])for(let r=2;r<=j;r*=2)n.advance((n,a)=>t.fill(i.fourier,n,{uSource:a},{uSpan:r,uUpright:e}));r.advance((r,a)=>{t.fill(i.ripple,r,{uMovement:n.latest,uBefore:a},{uStep:e}),t.shrinkCopies(r)})}sharpAtAnAngle(e){let{gl:t}=this.draw,n=t.getExtension(`EXT_texture_filter_anisotropic`);return n&&(t.bindTexture(e.kind,e.tex),t.texParameterf(e.kind,n.TEXTURE_MAX_ANISOTROPY_EXT,N)),e}},F=1.75,I=4,L={w:1024,h:384},R=4,z=420,B=300,V=14e3,H=6,U=.72,W=.8,G=20,K=class{gl;draw;waves;heavens;passes;targets=null;frame=0;constructor(e){this.gl=e,e.bindBufferBase(e.UNIFORM_BUFFER,0,e.createBuffer()),e.bufferData(e.UNIFORM_BUFFER,G*Float32Array.BYTES_PER_ELEMENT,e.DYNAMIC_DRAW);let t=this.draw=new _(e);this.waves=new P(t),this.heavens=i(e,{channels:2,...L,wrap:e.MIRRORED_REPEAT,mipmaps:!0}),this.passes={heavens:t.pass(y),sea:r(e,S,x),sky:r(e,w,C),spray:r(e,E,T),bloom:t.pass(v),present:t.pass(b)}}resize(e,t,n){let r=Math.max(1,Math.round(e*n)),a=Math.max(1,Math.round(t*n));if(this.targets?.scene.w===r&&this.targets.scene.h===a)return;this.freeTargets();let o=e=>i(this.gl,{channels:2,w:Math.max(1,r>>e),h:Math.max(1,a>>e)});this.targets={canvas:function(e,t,n,r){let i=e.getInternalformatParameter(e.RENDERBUFFER,e.RG16F,e.SAMPLES),a=Math.min(r,i?.[0]??0),o=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,o);let c=(r,i)=>{let o=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,o),e.renderbufferStorageMultisample(e.RENDERBUFFER,a,i,t,n),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,o),o},l=[c(e.COLOR_ATTACHMENT0,e.RG16F),c(e.DEPTH_ATTACHMENT,e.DEPTH_COMPONENT24)];return s(e),{fb:o,w:t,h:n,buffers:l}}(this.gl,r,a,I),scene:o(0),bloom:Array.from({length:H},(e,t)=>o(t+1))}}render(e,t,n,r){this.targets&&(this.writeFrameBlock(e,n,this.targets.scene),this.waves.advance(t),this.drawHeavens(),this.drawScene(this.targets,r),this.drawBloom(this.targets),this.present(this.targets),this.frame++)}writeFrameBlock(e,{eye:t,right:n,up:r,forward:i},{w:a,h:o}){this.gl.bufferSubData(this.gl.UNIFORM_BUFFER,0,new Float32Array([...n,e,...r,a/o,...i,F,...t,0,a,o,0,0]))}drawHeavens(){let{gl:e,draw:t,heavens:n,passes:r,frame:i}=this,a=n.w/R;i>0&&(e.enable(e.SCISSOR_TEST),e.scissor(i%R*a,0,a,n.h)),t.fill(r.heavens,n,{}),e.disable(e.SCISSOR_TEST),t.shrinkCopies(n)}drawScene({canvas:e,scene:t},n){let{gl:r,draw:i,heavens:a,passes:o,waves:{movement:s,detail:c}}=this,l=Math.round(z*n);i.into(e),r.clear(r.DEPTH_BUFFER_BIT),i.inDepth(()=>{i.strips(o.sea,602,l,{uMovement:s,uRipples:c,uHeavens:a},{uRows:l,uColumns:B}),i.strips(o.sky,3,1,{uHeavens:a}),i.adding(()=>i.strips(o.spray,4,Math.round(V*n),{uMovement:s,uRipples:c}))}),this.resolve(e,t)}resolve({fb:e,w:t,h:n},r){let{gl:i}=this;i.bindFramebuffer(i.READ_FRAMEBUFFER,e),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,r.fb),i.blitFramebuffer(0,0,t,n,0,0,t,n,i.COLOR_BUFFER_BIT,i.NEAREST),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[i.COLOR_ATTACHMENT0,i.DEPTH_ATTACHMENT])}drawBloom({scene:e,bloom:t}){let{draw:n,passes:{bloom:r}}=this;t.forEach((i,a)=>n.fill(r,i,{uSource:a===0?e:t[a-1]},{uThreshold:a===0?W:0,uGain:1})),n.adding(()=>{for(let e=t.length-1;e>0;e--)n.fill(r,t[e-1],{uSource:t[e]},{uThreshold:0,uGain:U})})}present({scene:e,bloom:t}){this.draw.fill(this.passes.present,null,{uScene:e,uBloom:t[0]},{uPageHeight:window.innerHeight})}freeTargets(){if(!this.targets)return;let{canvas:e,scene:t,bloom:n}=this.targets;o(this.gl,e);for(let e of[t,...n])a(this.gl,e);this.targets=null}};function q(t,n,r){let i=new h,a=matchMedia(`(prefers-reduced-motion: reduce)`),o=0,s=performance.now(),c=()=>{if(n.isContextLost())return;let l=performance.now(),u=l-s,d=Math.min(u,50)/1e3*(a.matches?.15:1);s=l,o+=d,i.record(u),function(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=function(e,t,n){return Math.min(n,2,Math.sqrt(6e6/(e*t)))}(t,n,window.devicePixelRatio||1),i=Math.max(1,Math.floor(t*r)),a=Math.max(1,Math.floor(n*r));e.width!==i&&(e.width=i),e.height!==a&&(e.height=a)}(t),r.resize(t.width,t.height,i.sceneScale(t.width,t.height)),r.render(o,d,function(t){let n=.13*Math.sin(t*.11),r=-.1+.022*Math.sin(t*.37),i=.035*Math.sin(t*.45),[a,o]=[Math.sin(n),Math.cos(n)],[s,c]=[Math.sin(r),Math.cos(r)],l=[a*c,s,-o*c],u=[o,0,a],d=[-a*s,c,o*s];return{eye:[1.4*Math.sin(t*.083),3.5+.18*Math.sin(t*.52),-1.5*t],right:e(u,Math.cos(i),d,Math.sin(i)),up:e(d,Math.cos(i),u,-Math.sin(i)),forward:l}}(o),i.detail),requestAnimationFrame(c)};c()}function J(e){let t=document.createElement(`p`);t.className=`notice`,t.textContent=e,document.body.replaceChildren(t)}var Y=document.getElementById(`canvas`);if(!(Y instanceof HTMLCanvasElement))throw Error(`#canvas is missing`);(function(e){let t=function(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});return t?.getExtension(`EXT_color_buffer_float`)?t:null}(e);if(!t)J(`This piece needs WebGL2 with half-float textures.`);else{e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>location.reload());try{q(e,t,new K(t))}catch(e){if(t.isContextLost())return;console.error(e),J(`This graphics chip could not run the piece.`)}}})(Y);