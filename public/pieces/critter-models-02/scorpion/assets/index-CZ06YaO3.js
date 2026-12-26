var kp=Object.defineProperty;var Gp=(i,e,t)=>e in i?kp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var pi=(i,e,t)=>Gp(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad="128",Hp=0,oh=1,Vp=2,rc=1,Wp=2,is=3,Ps=0,ut=1,Bi=2,Ld=1,ei=0,cs=1,Cl=2,ah=3,lh=4,qp=5,lr=100,Xp=101,Yp=102,ch=103,hh=104,jp=200,Zp=201,Jp=202,$p=203,Cd=204,Rd=205,Qp=206,Kp=207,em=208,tm=209,nm=210,im=0,rm=1,sm=2,Rl=3,om=4,am=5,lm=6,cm=7,Ko=0,hm=1,um=2,gr=0,dm=1,fm=2,pm=3,Pd=4,mm=5,Id=300,sc=301,oc=302,uh=303,dh=304,ea=306,ac=307,wr=1e3,ln=1001,Pl=1002,wt=1003,fh=1004,ph=1005,Xt=1006,gm=1007,Is=1008,Ds=1009,vm=1010,xm=1011,No=1012,ym=1013,Co=1014,Fn=1015,Bo=1016,_m=1017,wm=1018,Mm=1019,hs=1020,bm=1021,Ci=1022,Ot=1023,Sm=1024,Tm=1025,Em=Ot,vr=1026,gs=1027,Am=1028,Lm=1029,Cm=1030,Rm=1031,Pm=1032,Im=1033,mh=33776,gh=33777,vh=33778,xh=33779,yh=35840,_h=35841,wh=35842,Mh=35843,Dm=36196,bh=37492,Sh=37496,Fm=37808,zm=37809,Nm=37810,Bm=37811,Om=37812,Um=37813,km=37814,Gm=37815,Hm=37816,Vm=37817,Wm=37818,qm=37819,Xm=37820,Ym=37821,jm=36492,Zm=37840,Jm=37841,$m=37842,Qm=37843,Km=37844,e0=37845,t0=37846,n0=37847,i0=37848,r0=37849,s0=37850,o0=37851,a0=37852,l0=37853,c0=2200,h0=2201,u0=2202,Oo=2300,Uo=2301,ba=2302,hr=2400,ur=2401,ko=2402,lc=2500,Dd=2501,Fd=0,d0=1,Th=2,Ut=3e3,Cr=3001,cc=3007,hc=3002,f0=3003,zd=3004,Nd=3005,Bd=3006,p0=3200,m0=3201,Rr=0,g0=1,Sa=7680,v0=519,vs=35044,Mr=35048,Eh="300 es";class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _t=[];for(let i=0;i<256;i++)_t[i]=(i<16?"0":"")+i.toString(16);let Gs=1234567;const us=Math.PI/180,xs=180/Math.PI;function $t(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[i&255]+_t[i>>8&255]+_t[i>>16&255]+_t[i>>24&255]+"-"+_t[e&255]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[t&63|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toUpperCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function uc(i,e){return(i%e+e)%e}function x0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function y0(i,e,t){return i!==e?(t-i)/(e-i):0}function ds(i,e,t){return(1-t)*i+t*e}function _0(i,e,t,n){return ds(i,e,1-Math.exp(-t*n))}function w0(i,e=1){return e-Math.abs(uc(i,e*2)-e)}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function S0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function T0(i,e){return i+Math.random()*(e-i)}function E0(i){return i*(.5-Math.random())}function A0(i){return i!==void 0&&(Gs=i%2147483647),Gs=Gs*16807%2147483647,(Gs-1)/2147483646}function L0(i){return i*us}function C0(i){return i*xs}function Il(i){return(i&i-1)===0&&i!==0}function Od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function R0(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}var P0=Object.freeze({__proto__:null,DEG2RAD:us,RAD2DEG:xs,generateUUID:$t,clamp:Nt,euclideanModulo:uc,mapLinear:x0,inverseLerp:y0,lerp:ds,damp:_0,pingpong:w0,smoothstep:M0,smootherstep:b0,randInt:S0,randFloat:T0,randFloatSpread:E0,seededRandom:A0,degToRad:L0,radToDeg:C0,isPowerOfTwo:Il,ceilPowerOfTwo:Od,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:R0});class ${constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}$.prototype.isVector2=!0;class Mt{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=r[0],x=r[3],g=r[6],m=r[1],S=r[4],E=r[7],A=r[2],y=r[5],P=r[8];return s[0]=o*v+a*m+l*A,s[3]=o*x+a*S+l*y,s[6]=o*g+a*E+l*P,s[1]=c*v+h*m+d*A,s[4]=c*x+h*S+d*y,s[7]=c*g+h*E+d*P,s[2]=u*v+f*m+p*A,s[5]=u*x+f*S+p*y,s[8]=u*g+f*E+p*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,p=t*d+n*u+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(r*c-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=u*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){const t=Math.cos(e),n=Math.sin(e),r=this.elements,s=r[0],o=r[3],a=r[6],l=r[1],c=r[4],h=r[7];return r[0]=t*s+n*l,r[3]=t*o+n*c,r[6]=t*a+n*h,r[1]=-n*s+t*l,r[4]=-n*o+t*c,r[7]=-n*a+t*h,this}translate(e,t){const n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}Mt.prototype.isMatrix3=!0;let Ui;class Pr{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),Ui.width=e.width,Ui.height=e.height;const n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}}let I0=0;class bt extends Oi{constructor(e=bt.DEFAULT_IMAGE,t=bt.DEFAULT_MAPPING,n=ln,r=ln,s=Xt,o=Is,a=Ot,l=Ds,c=1,h=Ut){super(),Object.defineProperty(this,"id",{value:I0++}),this.uuid=$t(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){const r=this.image;if(r.uuid===void 0&&(r.uuid=$t()),!t&&e.images[r.uuid]===void 0){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ta(r[o].image)):s.push(Ta(r[o]))}else s=Ta(r);e.images[r.uuid]={uuid:r.uuid,url:s}}n.image=r.uuid}return t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case Pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case Pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}}bt.DEFAULT_IMAGE=void 0;bt.DEFAULT_MAPPING=Id;bt.prototype.isTexture=!0;function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pr.getDataURL(i):i.data?{data:Array.prototype.slice.call(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class Ve{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,E=(f+1)/2,A=(g+1)/2,y=(h+u)/4,P=(d+v)/4,I=(p+x)/4;return S>E&&S>A?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=y/n,s=P/n):E>A?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=y/r,s=I/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=P/s,r=I/s),this.set(n,r,s,t),this}let m=Math.sqrt((x-p)*(x-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(m)<.001&&(m=1),this.x=(x-p)/m,this.y=(d-v)/m,this.z=(u-h)/m,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}Ve.prototype.isVector4=!0;class hn extends Oi{constructor(e,t,n){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t),n=n||{},this.texture=new bt(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Xt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}hn.prototype.isWebGLRenderTarget=!0;class kd extends hn{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}}kd.prototype.isWebGLMultisampleRenderTarget=!0;class Xe{constructor(e=0,t=0,n=0,r=1){this._x=e,this._y=t,this._z=n,this._w=r}static slerp(e,t,n,r){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,r)}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3];const u=s[o+0],f=s[o+1],p=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(d!==v||l!==u||c!==f||h!==p){let x=1-a;const g=l*u+c*f+h*p+d*v,m=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){const A=Math.sqrt(S),y=Math.atan2(A,g*m);x=Math.sin(x*y)/A,a=Math.sin(a*y)/A}const E=a*m;if(l=l*x+u*E,c=c*x+f*E,h=h*x+p*E,d=d*x+v*E,x===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[o],u=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),d=a(s/2),u=l(n/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}Xe.prototype.isQuaternion=!0;class M{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*r-a*n,h=l*n+a*t-s*r,d=l*r+s*n-o*t,u=-s*t-o*n-a*r;return this.x=c*l+u*-s+h*-a-d*-o,this.y=h*l+u*-o+d*-s-c*-a,this.z=d*l+u*-a+c*-o-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}M.prototype.isVector3=!0;const Ea=new M,Ah=new Xe;class tn{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const h=e[l],d=e[l+1],u=e[l+2];h<t&&(t=h),d<n&&(n=d),u<r&&(r=u),h>s&&(s=h),d>o&&(o=d),u>a&&(a=u)}return this.min.set(t,n,r),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const h=e.getX(l),d=e.getY(l),u=e.getZ(l);h<t&&(t=h),d<n&&(n=d),u<r&&(r=u),h>s&&(s=h),d>o&&(o=d),u>a&&(a=u)}return this.min.set(t,n,r),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new M),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new M),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);const t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox),Aa.applyMatrix4(e.matrixWorld),this.union(Aa));const n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new M),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Gr),Gr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Hs.subVectors(this.max,Hr),ki.subVectors(e.a,Hr),Gi.subVectors(e.b,Hr),Hi.subVectors(e.c,Hr),kn.subVectors(Gi,ki),Gn.subVectors(Hi,Gi),mi.subVectors(ki,Hi);let t=[0,-kn.z,kn.y,0,-Gn.z,Gn.y,0,-mi.z,mi.y,kn.z,0,-kn.x,Gn.z,0,-Gn.x,mi.z,0,-mi.x,-kn.y,kn.x,0,-Gn.y,Gn.x,0,-mi.y,mi.x,0];return!La(t,ki,Gi,Hi,Hs)||(t=[1,0,0,0,1,0,0,0,1],!La(t,ki,Gi,Hi,Hs))?!1:(Vs.crossVectors(kn,Gn),t=[Vs.x,Vs.y,Vs.z],La(t,ki,Gi,Hi,Hs))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new M),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Gr.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(Gr).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}tn.prototype.isBox3=!0;const Ln=[new M,new M,new M,new M,new M,new M,new M,new M],Gr=new M,Aa=new tn,ki=new M,Gi=new M,Hi=new M,kn=new M,Gn=new M,mi=new M,Hr=new M,Hs=new M,Vs=new M,gi=new M;function La(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){gi.fromArray(i,s);const a=r.x*Math.abs(gi.x)+r.y*Math.abs(gi.y)+r.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const D0=new tn,Lh=new M,Ca=new M,Ra=new M;class Ir{constructor(e=new M,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):D0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new M),t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new tn),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){Ra.subVectors(e,this.center);const t=Ra.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.add(Ra.multiplyScalar(r/n)),this.radius+=r}return this}union(e){return Ca.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(Lh.copy(e.center).add(Ca)),this.expandByPoint(Lh.copy(e.center).sub(Ca)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new M,Pa=new M,Ws=new M,Hn=new M,Ia=new M,qs=new M,Da=new M;class Dr{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new M),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new M),t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.direction).multiplyScalar(t).add(this.origin),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Pa.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),Hn.copy(this.origin).sub(Pa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ws),a=Hn.dot(this.direction),l=-Hn.dot(Ws),c=Hn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=s*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),r&&r.copy(Ws).multiplyScalar(u).add(Pa),f}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const n=Cn.dot(this.direction),r=Cn.dot(Cn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>r||((s>n||n!==n)&&(n=s),(o<r||r!==r)&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,r,s){Ia.subVectors(t,e),qs.subVectors(n,e),Da.crossVectors(Ia,qs);let o=this.direction.dot(Da),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hn.subVectors(this.origin,e);const l=a*this.direction.dot(qs.crossVectors(Hn,qs));if(l<0)return null;const c=a*this.direction.dot(Ia.cross(Hn));if(c<0||l+c>o)return null;const h=-a*Hn.dot(Da);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,r,s,o,a,l,c,h,d,u,f,p,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Vi.setFromMatrixColumn(e,0).length(),s=1/Vi.setFromMatrixColumn(e,1).length(),o=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*h,f=o*d,p=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,f=o*d,p=a*h,v=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,z0)}lookAt(e,t,n){const r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Vn.crossVectors(n,Ht),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Vn.crossVectors(n,Ht)),Vn.normalize(),Xs.crossVectors(Ht,Vn),r[0]=Vn.x,r[4]=Xs.x,r[8]=Ht.x,r[1]=Vn.y,r[5]=Xs.y,r[9]=Ht.y,r[2]=Vn.z,r[6]=Xs.z,r[10]=Ht.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],x=n[10],g=n[14],m=n[3],S=n[7],E=n[11],A=n[15],y=r[0],P=r[4],I=r[8],z=r[12],O=r[1],H=r[5],U=r[9],L=r[13],D=r[2],F=r[6],R=r[10],q=r[14],K=r[3],Z=r[7],le=r[11],re=r[15];return s[0]=o*y+a*O+l*D+c*K,s[4]=o*P+a*H+l*F+c*Z,s[8]=o*I+a*U+l*R+c*le,s[12]=o*z+a*L+l*q+c*re,s[1]=h*y+d*O+u*D+f*K,s[5]=h*P+d*H+u*F+f*Z,s[9]=h*I+d*U+u*R+f*le,s[13]=h*z+d*L+u*q+f*re,s[2]=p*y+v*O+x*D+g*K,s[6]=p*P+v*H+x*F+g*Z,s[10]=p*I+v*U+x*R+g*le,s[14]=p*z+v*L+x*q+g*re,s[3]=m*y+S*O+E*D+A*K,s[7]=m*P+S*H+E*F+A*Z,s[11]=m*I+S*U+E*R+A*le,s[15]=m*z+S*L+E*q+A*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],x=e[11],g=e[15];return p*(+s*l*d-r*c*d-s*a*u+n*c*u+r*a*f-n*l*f)+v*(+t*l*f-t*c*u+s*o*u-r*o*f+r*c*h-s*l*h)+x*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+g*(-r*a*h-t*l*d+t*a*u+r*o*d-n*o*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],x=e[14],g=e[15],m=d*x*c-v*u*c+v*l*f-a*x*f-d*l*g+a*u*g,S=p*u*c-h*x*c-p*l*f+o*x*f+h*l*g-o*u*g,E=h*v*c-p*d*c+p*a*f-o*v*f-h*a*g+o*d*g,A=p*d*l-h*v*l-p*a*u+o*v*u+h*a*x-o*d*x,y=t*m+n*S+r*E+s*A;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/y;return e[0]=m*P,e[1]=(v*u*s-d*x*s-v*r*f+n*x*f+d*r*g-n*u*g)*P,e[2]=(a*x*s-v*l*s+v*r*c-n*x*c-a*r*g+n*l*g)*P,e[3]=(d*l*s-a*u*s-d*r*c+n*u*c+a*r*f-n*l*f)*P,e[4]=S*P,e[5]=(h*x*s-p*u*s+p*r*f-t*x*f-h*r*g+t*u*g)*P,e[6]=(p*l*s-o*x*s-p*r*c+t*x*c+o*r*g-t*l*g)*P,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*f+t*l*f)*P,e[8]=E*P,e[9]=(p*d*s-h*v*s-p*n*f+t*v*f+h*n*g-t*d*g)*P,e[10]=(o*v*s-p*a*s+p*n*c-t*v*c-o*n*g+t*a*g)*P,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*f-t*a*f)*P,e[12]=A*P,e[13]=(h*v*r-p*d*r+p*n*u-t*v*u-h*n*x+t*d*x)*P,e[14]=(p*a*r-o*v*r-p*n*l+t*v*l+o*n*x-t*a*x)*P,e[15]=(o*d*r-h*a*r+h*n*l-t*d*l-o*n*u+t*a*u)*P,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,p=s*d,v=o*h,x=o*d,g=a*d,m=l*c,S=l*h,E=l*d,A=n.x,y=n.y,P=n.z;return r[0]=(1-(v+g))*A,r[1]=(f+E)*A,r[2]=(p-S)*A,r[3]=0,r[4]=(f-E)*y,r[5]=(1-(u+g))*y,r[6]=(x+m)*y,r[7]=0,r[8]=(p+S)*P,r[9]=(x-m)*P,r[10]=(1-(u+v))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Vi.set(r[0],r[1],r[2]).length();const o=Vi.set(r[4],r[5],r[6]).length(),a=Vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],rn.copy(this);const c=1/s,h=1/o,d=1/a;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=d,rn.elements[9]*=d,rn.elements[10]*=d,t.setFromRotationMatrix(rn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o){o===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,l=2*s/(t-e),c=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),u=-(o+s)/(o-s),f=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=c,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,r,s,o){const a=this.elements,l=1/(t-e),c=1/(n-r),h=1/(o-s),d=(t+e)*l,u=(n+r)*c,f=(o+s)*h;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=-2*h,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}he.prototype.isMatrix4=!0;const Vi=new M,rn=new he,F0=new M(0,0,0),z0=new M(1,1,1),Vn=new M,Xs=new M,Ht=new M,Ch=new he,Rh=new Xe;class On{constructor(e=0,t=0,n=0,r=On.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._order=r||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,n){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,n)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new M(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}On.prototype.isEuler=!0;On.DefaultOrder="XYZ";On.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class N0{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}}let B0=0;const Ph=new M,Wi=new Xe,Rn=new he,Ys=new M,Vr=new M,O0=new M,U0=new Xe,Ih=new M(1,0,0),Dh=new M(0,1,0),Fh=new M(0,0,1),k0={type:"added"},zh={type:"removed"};class Oe extends Oi{constructor(){super(),Object.defineProperty(this,"id",{value:B0++}),this.uuid=$t(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DefaultUp.clone();const e=new M,t=new On,n=new Xe,r=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new he},normalMatrix:{value:new Mt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Oe.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new N0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ys.copy(e):Ys.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Vr,Ys,this.up):Rn.lookAt(Ys,Vr,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(k0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zh)),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(zh)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new M),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new Xe),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,O0),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new M),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,U0,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new M),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f)}return n.object=r,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Oe.DefaultUp=new M(0,1,0);Oe.DefaultMatrixAutoUpdate=!0;Oe.prototype.isObject3D=!0;const Fa=new M,G0=new M,H0=new Mt;class vn{constructor(e=new M(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Fa.subVectors(n,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new M),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new M);const n=e.delta(Fa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(n).multiplyScalar(s).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new M),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||H0.getNormalMatrix(e),r=this.coplanarPoint(Fa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}vn.prototype.isPlane=!0;const sn=new M,Pn=new M,za=new M,In=new M,qi=new M,Xi=new M,Nh=new M,Na=new M,Ba=new M,Oa=new M;class ct{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),r=new M),r.subVectors(n,t),sn.subVectors(e,t),r.cross(sn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){sn.subVectors(r,t),Pn.subVectors(n,t),za.subVectors(e,t);const o=sn.dot(sn),a=sn.dot(Pn),l=sn.dot(za),c=Pn.dot(Pn),h=Pn.dot(za),d=o*c-a*a;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new M),d===0)return s.set(-2,-1,-1);const u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,In),In.x>=0&&In.y>=0&&In.x+In.y<=1}static getUV(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,In),l.set(0,0),l.addScaledVector(s,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l}static isFrontFacing(e,t,n,r){return sn.subVectors(n,t),Pn.subVectors(e,t),sn.cross(Pn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),sn.cross(Pn).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new M),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ct.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new vn),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ct.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return ct.getUV(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return ct.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ct.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new M);const n=this.a,r=this.b,s=this.c;let o,a;qi.subVectors(r,n),Xi.subVectors(s,n),Na.subVectors(e,n);const l=qi.dot(Na),c=Xi.dot(Na);if(l<=0&&c<=0)return t.copy(n);Ba.subVectors(e,r);const h=qi.dot(Ba),d=Xi.dot(Ba);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(qi,o);Oa.subVectors(e,s);const f=qi.dot(Oa),p=Xi.dot(Oa);if(p>=0&&f<=p)return t.copy(s);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Xi,a);const x=h*p-f*d;if(x<=0&&d-h>=0&&f-p>=0)return Nh.subVectors(s,r),a=(d-h)/(d-h+(f-p)),t.copy(r).addScaledVector(Nh,a);const g=1/(x+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(qi,o).addScaledVector(Xi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let V0=0;function xt(){Object.defineProperty(this,"id",{value:V0++}),this.uuid=$t(),this.name="",this.type="Material",this.fog=!0,this.blending=cs,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Cd,this.blendDst=Rd,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}xt.prototype=Object.assign(Object.create(Oi.prototype),{constructor:xt,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(i){if(i!==void 0)for(const e in i){const t=i[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===Ld;continue}const n=this[e];if(n===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}n&&n.isColor?n.set(t):n&&n.isVector3&&t&&t.isVector3?n.copy(t):this[e]=t}},toJSON:function(i){const e=i===void 0||typeof i=="string";e&&(i={textures:{},images:{}});const t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(i).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(i).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(i).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(i).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(i).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(i).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(i).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(i).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(i).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(i).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(i).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(i).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(i).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(i).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(i).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(i).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(i).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(t.blending=this.blending),this.side!==Ps&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function n(r){const s=[];for(const o in r){const a=r[o];delete a.metadata,s.push(a)}return s}if(e){const r=n(i.textures),s=n(i.images);r.length>0&&(t.textures=r),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(i){this.name=i.name,this.fog=i.fog,this.blending=i.blending,this.side=i.side,this.vertexColors=i.vertexColors,this.opacity=i.opacity,this.transparent=i.transparent,this.blendSrc=i.blendSrc,this.blendDst=i.blendDst,this.blendEquation=i.blendEquation,this.blendSrcAlpha=i.blendSrcAlpha,this.blendDstAlpha=i.blendDstAlpha,this.blendEquationAlpha=i.blendEquationAlpha,this.depthFunc=i.depthFunc,this.depthTest=i.depthTest,this.depthWrite=i.depthWrite,this.stencilWriteMask=i.stencilWriteMask,this.stencilFunc=i.stencilFunc,this.stencilRef=i.stencilRef,this.stencilFuncMask=i.stencilFuncMask,this.stencilFail=i.stencilFail,this.stencilZFail=i.stencilZFail,this.stencilZPass=i.stencilZPass,this.stencilWrite=i.stencilWrite;const e=i.clippingPlanes;let t=null;if(e!==null){const n=e.length;t=new Array(n);for(let r=0;r!==n;++r)t[r]=e[r].clone()}return this.clippingPlanes=t,this.clipIntersection=i.clipIntersection,this.clipShadows=i.clipShadows,this.shadowSide=i.shadowSide,this.colorWrite=i.colorWrite,this.precision=i.precision,this.polygonOffset=i.polygonOffset,this.polygonOffsetFactor=i.polygonOffsetFactor,this.polygonOffsetUnits=i.polygonOffsetUnits,this.dithering=i.dithering,this.alphaTest=i.alphaTest,this.alphaToCoverage=i.alphaToCoverage,this.premultipliedAlpha=i.premultipliedAlpha,this.visible=i.visible,this.toneMapped=i.toneMapped,this.userData=JSON.parse(JSON.stringify(i.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(xt.prototype,"needsUpdate",{set:function(i){i===!0&&this.version++}});const Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},js={h:0,s:0,l:0};function Ua(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function ka(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}class ce{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=uc(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Ua(s,r,e+1/3),this.g=Ua(s,r,e),this.b=Ua(s,r,e-1/3)}return this}setStyle(e){function t(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,t(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,t(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const a=parseFloat(r[1])/360,l=parseInt(r[2],10)/100,c=parseInt(r[3],10)/100;return t(r[4]),this.setHSL(a,l,c)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],s=r.length;if(s===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){const t=Gd[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){const n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}copyLinearToSRGB(e){return this.r=Ga(e.r),this.g=Ga(e.g),this.b=Ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});const t=this.r,n=this.g,r=this.b,s=Math.max(t,n,r),o=Math.min(t,n,r);let a,l;const c=(o+s)/2;if(o===s)a=0,l=0;else{const h=s-o;switch(l=c<=.5?h/(s+o):h/(2-s-o),s){case t:a=(n-r)/h+(n<r?6:0);break;case n:a=(r-t)/h+2;break;case r:a=(t-n)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(on),on.h+=e,on.s+=t,on.l+=n,this.setHSL(on.h,on.s,on.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(on),e.getHSL(js);const n=ds(on.h,js.h,t),r=ds(on.s,js.s,t),s=ds(on.l,js.l,t);return this.setHSL(n,r,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}ce.NAMES=Gd;ce.prototype.isColor=!0;ce.prototype.r=1;ce.prototype.g=1;ce.prototype.b=1;class dc extends xt{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}}dc.prototype.isMeshBasicMaterial=!0;const je=new M,Zs=new $;class De{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=vs,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",r),o=new ce),t[n++]=o.r,t[n++]=o.g,t[n++]=o.b}return this}copyVector2sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",r),o=new $),t[n++]=o.x,t[n++]=o.y}return this}copyVector3sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",r),o=new M),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z}return this}copyVector4sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",r),o=new Ve),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z,t[n++]=o.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyMatrix3(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.applyMatrix4(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.applyNormalMatrix(e),this.setXYZ(t,je.x,je.y,je.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.transformDirection(e),this.setXYZ(t,je.x,je.y,je.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vs&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}De.prototype.isBufferAttribute=!0;class Hd extends De{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vd extends De{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class W0 extends De{constructor(e,t,n){super(new Uint16Array(e),t,n)}}W0.prototype.isFloat16BufferAttribute=!0;class Ye extends De{constructor(e,t,n){super(new Float32Array(e),t,n)}}function Wd(i){if(i.length===0)return-1/0;let e=i[0];for(let t=1,n=i.length;t<n;++t)i[t]>e&&(e=i[t]);return e}let q0=0;const fn=new he,Ha=new Oe,Yi=new M,Vt=new tn,Wr=new tn,mt=new M;class Be extends Oi{constructor(){super(),Object.defineProperty(this,"id",{value:q0++}),this.uuid=$t(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)>65535?Vd:Hd)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ye(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new M,1/0);return}if(e){const n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(mt.addVectors(Vt.min,Wr.min),Vt.expandByPoint(mt),mt.addVectors(Vt.max,Wr.max),Vt.expandByPoint(mt)):(Vt.expandByPoint(Wr.min),Vt.expandByPoint(Wr.max))}Vt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)mt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(mt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mt.fromBufferAttribute(a,c),l&&(Yi.fromBufferAttribute(e,c),mt.add(Yi)),r=Math.max(r,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;t.tangent===void 0&&this.setAttribute("tangent",new De(new Float32Array(4*a),4));const l=t.tangent.array,c=[],h=[];for(let O=0;O<a;O++)c[O]=new M,h[O]=new M;const d=new M,u=new M,f=new M,p=new $,v=new $,x=new $,g=new M,m=new M;function S(O,H,U){d.fromArray(r,O*3),u.fromArray(r,H*3),f.fromArray(r,U*3),p.fromArray(o,O*2),v.fromArray(o,H*2),x.fromArray(o,U*2),u.sub(d),f.sub(d),v.sub(p),x.sub(p);const L=1/(v.x*x.y-x.x*v.y);isFinite(L)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(L),m.copy(f).multiplyScalar(v.x).addScaledVector(u,-x.x).multiplyScalar(L),c[O].add(g),c[H].add(g),c[U].add(g),h[O].add(m),h[H].add(m),h[U].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let O=0,H=E.length;O<H;++O){const U=E[O],L=U.start,D=U.count;for(let F=L,R=L+D;F<R;F+=3)S(n[F+0],n[F+1],n[F+2])}const A=new M,y=new M,P=new M,I=new M;function z(O){P.fromArray(s,O*3),I.copy(P);const H=c[O];A.copy(H),A.sub(P.multiplyScalar(P.dot(H))).normalize(),y.crossVectors(I,H);const L=y.dot(h[O])<0?-1:1;l[O*4]=A.x,l[O*4+1]=A.y,l[O*4+2]=A.z,l[O*4+3]=L}for(let O=0,H=E.length;O<H;++O){const U=E[O],L=U.start,D=U.count;for(let F=L,R=L+D;F<R;F+=3)z(n[F+0]),z(n[F+1]),z(n[F+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new M,s=new M,o=new M,a=new M,l=new M,c=new M,h=new M,d=new M;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const r in n){if(e.attributes[r]===void 0)continue;const o=n[r].array,a=e.attributes[r],l=a.array,c=a.itemSize*t,h=Math.min(l.length,o.length-c);for(let d=0,u=c;d<h;d++,u++)o[u]=l[d]}return this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,x=l.length;v<x;v++){f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new De(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Be,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new Be().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}Be.prototype.isBufferGeometry=!0;const Bh=new he,ji=new Dr,Va=new Ir,Wn=new M,qn=new M,Xn=new M,Wa=new M,qa=new M,Xa=new M,Js=new M,$s=new M,Qs=new M,Ks=new $,eo=new $,to=new $,Ya=new M,no=new M;class tt extends Oe{constructor(e=new Be,t=new dc){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;if(r===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),e.ray.intersectsSphere(Va)===!1)||(Bh.copy(s).invert(),ji.copy(e.ray).applyMatrix4(Bh),n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1))return;let o;if(n.isBufferGeometry){const a=n.index,l=n.attributes.position,c=n.morphAttributes.position,h=n.morphTargetsRelative,d=n.attributes.uv,u=n.attributes.uv2,f=n.groups,p=n.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){const g=f[v],m=r[g.materialIndex],S=Math.max(g.start,p.start),E=Math.min(g.start+g.count,p.start+p.count);for(let A=S,y=E;A<y;A+=3){const P=a.getX(A),I=a.getX(A+1),z=a.getX(A+2);o=io(this,m,e,ji,l,c,h,d,u,P,I,z),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){const S=a.getX(g),E=a.getX(g+1),A=a.getX(g+2);o=io(this,r,e,ji,l,c,h,d,u,S,E,A),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){const g=f[v],m=r[g.materialIndex],S=Math.max(g.start,p.start),E=Math.min(g.start+g.count,p.start+p.count);for(let A=S,y=E;A<y;A+=3){const P=A,I=A+1,z=A+2;o=io(this,m,e,ji,l,c,h,d,u,P,I,z),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){const S=g,E=g+1,A=g+2;o=io(this,r,e,ji,l,c,h,d,u,S,E,A),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}tt.prototype.isMesh=!0;function X0(i,e,t,n,r,s,o,a){let l;if(e.side===ut?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side!==Bi,a),l===null)return null;no.copy(a),no.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(no);return c<t.near||c>t.far?null:{distance:c,point:no.clone(),object:i}}function io(i,e,t,n,r,s,o,a,l,c,h,d){Wn.fromBufferAttribute(r,c),qn.fromBufferAttribute(r,h),Xn.fromBufferAttribute(r,d);const u=i.morphTargetInfluences;if(e.morphTargets&&s&&u){Js.set(0,0,0),$s.set(0,0,0),Qs.set(0,0,0);for(let p=0,v=s.length;p<v;p++){const x=u[p],g=s[p];x!==0&&(Wa.fromBufferAttribute(g,c),qa.fromBufferAttribute(g,h),Xa.fromBufferAttribute(g,d),o?(Js.addScaledVector(Wa,x),$s.addScaledVector(qa,x),Qs.addScaledVector(Xa,x)):(Js.addScaledVector(Wa.sub(Wn),x),$s.addScaledVector(qa.sub(qn),x),Qs.addScaledVector(Xa.sub(Xn),x)))}Wn.add(Js),qn.add($s),Xn.add(Qs)}i.isSkinnedMesh&&e.skinning&&(i.boneTransform(c,Wn),i.boneTransform(h,qn),i.boneTransform(d,Xn));const f=X0(i,e,t,n,Wn,qn,Xn,Ya);if(f){a&&(Ks.fromBufferAttribute(a,c),eo.fromBufferAttribute(a,h),to.fromBufferAttribute(a,d),f.uv=ct.getUV(Ya,Wn,qn,Xn,Ks,eo,to,new $)),l&&(Ks.fromBufferAttribute(l,c),eo.fromBufferAttribute(l,h),to.fromBufferAttribute(l,d),f.uv2=ct.getUV(Ya,Wn,qn,Xn,Ks,eo,to,new $));const p={a:c,b:h,c:d,normal:new M,materialIndex:0};ct.getNormal(Wn,qn,Xn,p.normal),f.face=p}return f}class fc extends Be{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function p(v,x,g,m,S,E,A,y,P,I,z){const O=E/P,H=A/I,U=E/2,L=A/2,D=y/2,F=P+1,R=I+1;let q=0,K=0;const Z=new M;for(let le=0;le<R;le++){const re=le*H-L;for(let xe=0;xe<F;xe++){const ye=xe*O-U;Z[v]=ye*m,Z[x]=re*S,Z[g]=D,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[x]=0,Z[g]=y>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(xe/P),d.push(1-le/I),q+=1}}for(let le=0;le<I;le++)for(let re=0;re<P;re++){const xe=u+re+F*le,ye=u+re+F*(le+1),G=u+(re+1)+F*(le+1),Ue=u+(re+1)+F*le;l.push(xe,ye,Ue),l.push(ye,G,Ue),K+=6}a.addGroup(f,K,z),f+=K,u+=q}}}function br(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Tt(i){const e={};for(let t=0;t<i.length;t++){const n=br(i[t]);for(const r in n)e[r]=n[r]}return e}const Y0={clone:br,merge:Tt};var j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends xt{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=j0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}Qt.prototype.isShaderMaterial=!0;class pc extends Oe{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new M),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}pc.prototype.isCamera=!0;class Ct extends pc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(us*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}Ct.prototype.isPerspectiveCamera=!0;const Zi=90,Ji=1;class mc extends Oe{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;const r=new Ct(Zi,Ji,e,t);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new M(1,0,0)),this.add(r);const s=new Ct(Zi,Ji,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new M(-1,0,0)),this.add(s);const o=new Ct(Zi,Ji,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(new M(0,1,0)),this.add(o);const a=new Ct(Zi,Ji,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new M(0,-1,0)),this.add(a);const l=new Ct(Zi,Ji,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new M(0,0,1)),this.add(l);const c=new Ct(Zi,Ji,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new M(0,0,-1)),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[r,s,o,a,l,c]=this.children,h=e.xr.enabled,d=e.getRenderTarget();e.xr.enabled=!1;const u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,r),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=u,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(d),e.xr.enabled=h}}class ta extends bt{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:sc,a=a!==void 0?a:Ci,super(e,t,n,r,s,o,a,l,c,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}ta.prototype.isCubeTexture=!0;class qd extends hn{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new ta(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Ot,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new fc(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ut,blending:ei});s.uniforms.tEquirect.value=t;const o=new tt(r,s),a=t.minFilter;return t.minFilter===Is&&(t.minFilter=Xt),new mc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}qd.prototype.isWebGLCubeRenderTarget=!0;class na extends bt{constructor(e,t,n,r,s,o,a,l,c,h,d,u){super(null,o,a,l,c,h,r,s,d,u),this.image={data:e||null,width:t||1,height:n||1},this.magFilter=c!==void 0?c:wt,this.minFilter=h!==void 0?h:wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}na.prototype.isDataTexture=!0;const $i=new Ir,ro=new M;class ia{constructor(e=new vn,t=new vn,n=new vn,r=new vn,s=new vn,o=new vn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,r=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7],u=n[8],f=n[9],p=n[10],v=n[11],x=n[12],g=n[13],m=n[14],S=n[15];return t[0].setComponents(a-r,d-l,v-u,S-x).normalize(),t[1].setComponents(a+r,d+l,v+u,S+x).normalize(),t[2].setComponents(a+s,d+c,v+f,S+g).normalize(),t[3].setComponents(a-s,d-c,v-f,S-g).normalize(),t[4].setComponents(a-o,d-h,v-p,S-m).normalize(),t[5].setComponents(a+o,d+h,v+p,S+m).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSprite(e){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ro.x=r.normal.x>0?e.max.x:e.min.x,ro.y=r.normal.y>0?e.max.y:e.min.y,ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function J0(i,e){const t=e.isWebGL2,n=new WeakMap;function r(c,h){const d=c.array,u=c.usage,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,d,u),c.onUploadCallback();let p=5126;return d instanceof Float32Array?p=5126:d instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):d instanceof Uint16Array?c.isFloat16BufferAttribute?t?p=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):p=5123:d instanceof Int16Array?p=5122:d instanceof Uint32Array?p=5125:d instanceof Int32Array?p=5124:d instanceof Int8Array?p=5120:d instanceof Uint8Array&&(p=5121),{buffer:f,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function s(c,h,d){const u=h.array,f=h.updateRange;i.bindBuffer(d,c),f.count===-1?i.bufferSubData(d,0,u):(t?i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1)}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d===void 0?n.set(c,r(c,h)):d.version<c.version&&(s(d.buffer,c,h),d.version=c.version)}return{get:o,remove:a,update:l}}class gc extends Be{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],v=[],x=[];for(let g=0;g<h;g++){const m=g*u-o;for(let S=0;S<c;S++){const E=S*d-s;p.push(E,-m,0),v.push(0,0,1),x.push(S/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let m=0;m<a;m++){const S=m+c*g,E=m+c*(g+1),A=m+1+c*(g+1),y=m+1+c*g;f.push(S,E,y),f.push(E,A,y)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(x,2))}}var $0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,eg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng="vec3 transformed = vec3( position );",ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif`,sg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,pg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gg=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}`,bg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lg=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}`,Dg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif`,Ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif`,Bg=`#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)`,Hg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif`,Vg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wg=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,$g=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,rv=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];
	#endif
#endif`,ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,av=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,cv=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ), 
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ), 
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,_v=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wv=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
		vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
#endif`,Mv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rv=`#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pv=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,Iv=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,Dv=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Fv=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,zv=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Nv=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Bv=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Ov=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kv=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hv=`#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,qv=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Xv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Yv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$v=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kv=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ox=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}`,ux=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,mx=`#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,vx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;const Ie={alphamap_fragment:$0,alphamap_pars_fragment:Q0,alphatest_fragment:K0,aomap_fragment:eg,aomap_pars_fragment:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:rg,bumpmap_pars_fragment:sg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:dg,color_vertex:fg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:vg,displacementmap_vertex:xg,emissivemap_fragment:yg,emissivemap_pars_fragment:_g,encodings_fragment:wg,encodings_pars_fragment:Mg,envmap_fragment:bg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:Tg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Bg,envmap_vertex:Ag,fog_vertex:Lg,fog_pars_vertex:Cg,fog_fragment:Rg,fog_pars_fragment:Pg,gradientmap_pars_fragment:Ig,lightmap_fragment:Dg,lightmap_pars_fragment:Fg,lights_lambert_vertex:zg,lights_pars_begin:Ng,lights_toon_fragment:Og,lights_toon_pars_fragment:Ug,lights_phong_fragment:kg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Wg,lights_fragment_maps:qg,lights_fragment_end:Xg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:Jg,map_fragment:$g,map_pars_fragment:Qg,map_particle_fragment:Kg,map_particle_pars_fragment:ev,metalnessmap_fragment:tv,metalnessmap_pars_fragment:nv,morphnormal_vertex:iv,morphtarget_pars_vertex:rv,morphtarget_vertex:sv,normal_fragment_begin:ov,normal_fragment_maps:av,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:uv,packing:dv,premultiplied_alpha_fragment:fv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:vv,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:_v,shadowmap_vertex:wv,shadowmask_pars_fragment:Mv,skinbase_vertex:bv,skinning_pars_vertex:Sv,skinning_vertex:Tv,skinnormal_vertex:Ev,specularmap_fragment:Av,specularmap_pars_fragment:Lv,tonemapping_fragment:Cv,tonemapping_pars_fragment:Rv,transmissionmap_fragment:Pv,transmissionmap_pars_fragment:Iv,uv_pars_fragment:Dv,uv_pars_vertex:Fv,uv_vertex:zv,uv2_pars_fragment:Nv,uv2_pars_vertex:Bv,uv2_vertex:Ov,worldpos_vertex:Uv,background_frag:kv,background_vert:Gv,cube_frag:Hv,cube_vert:Vv,depth_frag:Wv,depth_vert:qv,distanceRGBA_frag:Xv,distanceRGBA_vert:Yv,equirect_frag:jv,equirect_vert:Zv,linedashed_frag:Jv,linedashed_vert:$v,meshbasic_frag:Qv,meshbasic_vert:Kv,meshlambert_frag:ex,meshlambert_vert:tx,meshmatcap_frag:nx,meshmatcap_vert:ix,meshtoon_frag:rx,meshtoon_vert:sx,meshphong_frag:ox,meshphong_vert:ax,meshphysical_frag:lx,meshphysical_vert:cx,normal_frag:hx,normal_vert:ux,points_frag:dx,points_vert:fx,shadow_frag:px,shadow_vert:mx,sprite_frag:gx,sprite_vert:vx},ie={common:{diffuse:{value:new ce(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new Mt},uv2Transform:{value:new Mt},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new ce(15658734)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new Mt}}},xn={basic:{uniforms:Tt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Tt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.fog,ie.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Tt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Tt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Tt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Tt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Tt([ie.points,ie.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Tt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Tt([ie.common,ie.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Tt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.normal_vert,fragmentShader:Ie.normal_frag},sprite:{uniforms:Tt([ie.sprite,ie.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},cube:{uniforms:Tt([ie.envmap,{opacity:{value:1}}]),vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Tt([ie.common,ie.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Tt([ie.lights,ie.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};xn.physical={uniforms:Tt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new $(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new ce(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};function xx(i,e,t,n,r){const s=new ce(0);let o=0,a,l,c=null,h=0,d=null;function u(p,v,x,g){let m=v.isScene===!0?v.background:null;m&&m.isTexture&&(m=e.get(m));const S=i.xr,E=S.getSession&&S.getSession();E&&E.environmentBlendMode==="additive"&&(m=null),m===null?f(s,o):m&&m.isColor&&(f(m,1),g=!0),(i.autoClear||g)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),m&&(m.isCubeTexture||m.mapping===ea)?(l===void 0&&(l=new tt(new fc(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:br(xn.cube.uniforms),vertexShader:xn.cube.vertexShader,fragmentShader:xn.cube.fragmentShader,side:ut,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,y,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m._needsFlipEnvMap?-1:1,(c!==m||h!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=m,h=m.version,d=i.toneMapping),p.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new tt(new gc(2,2),new Qt({name:"BackgroundMaterial",uniforms:br(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=m,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||h!==m.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,c=m,h=m.version,d=i.toneMapping),p.unshift(a,a.geometry,a.material,0,0,null))}function f(p,v){t.buffers.color.setClear(p.r,p.g,p.b,v,r)}return{getClearColor:function(){return s},setClearColor:function(p,v=1){s.set(p),o=v,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,f(s,o)},render:u}}function yx(i,e,t,n){const r=i.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=v(null);let c=l;function h(L,D,F,R,q){let K=!1;if(o){const Z=p(R,F,D);c!==Z&&(c=Z,u(c.object)),K=x(R,q),K&&g(R,q)}else{const Z=D.wireframe===!0;(c.geometry!==R.id||c.program!==F.id||c.wireframe!==Z)&&(c.geometry=R.id,c.program=F.id,c.wireframe=Z,K=!0)}L.isInstancedMesh===!0&&(K=!0),q!==null&&t.update(q,34963),K&&(P(L,D,F,R),q!==null&&i.bindBuffer(34963,t.get(q).buffer))}function d(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function u(L){return n.isWebGL2?i.bindVertexArray(L):s.bindVertexArrayOES(L)}function f(L){return n.isWebGL2?i.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function p(L,D,F){const R=F.wireframe===!0;let q=a[L.id];q===void 0&&(q={},a[L.id]=q);let K=q[D.id];K===void 0&&(K={},q[D.id]=K);let Z=K[R];return Z===void 0&&(Z=v(d()),K[R]=Z),Z}function v(L){const D=[],F=[],R=[];for(let q=0;q<r;q++)D[q]=0,F[q]=0,R[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:R,object:L,attributes:{},index:null}}function x(L,D){const F=c.attributes,R=L.attributes;let q=0;for(const K in R){const Z=F[K],le=R[K];if(Z===void 0||Z.attribute!==le||Z.data!==le.data)return!0;q++}return c.attributesNum!==q||c.index!==D}function g(L,D){const F={},R=L.attributes;let q=0;for(const K in R){const Z=R[K],le={};le.attribute=Z,Z.data&&(le.data=Z.data),F[K]=le,q++}c.attributes=F,c.attributesNum=q,c.index=D}function m(){const L=c.newAttributes;for(let D=0,F=L.length;D<F;D++)L[D]=0}function S(L){E(L,0)}function E(L,D){const F=c.newAttributes,R=c.enabledAttributes,q=c.attributeDivisors;F[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),q[L]!==D&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,D),q[L]=D)}function A(){const L=c.newAttributes,D=c.enabledAttributes;for(let F=0,R=D.length;F<R;F++)D[F]!==L[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function y(L,D,F,R,q,K){n.isWebGL2===!0&&(F===5124||F===5125)?i.vertexAttribIPointer(L,D,F,q,K):i.vertexAttribPointer(L,D,F,R,q,K)}function P(L,D,F,R){if(n.isWebGL2===!1&&(L.isInstancedMesh||R.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();const q=R.attributes,K=F.getAttributes(),Z=D.defaultAttributeValues;for(const le in K){const re=K[le];if(re>=0){const xe=q[le];if(xe!==void 0){const ye=xe.normalized,G=xe.itemSize,Ue=t.get(xe);if(Ue===void 0)continue;const Pe=Ue.buffer,ve=Ue.type,me=Ue.bytesPerElement;if(xe.isInterleavedBufferAttribute){const Ee=xe.data,Ce=Ee.stride,Re=xe.offset;Ee&&Ee.isInstancedInterleavedBuffer?(E(re,Ee.meshPerAttribute),R._maxInstanceCount===void 0&&(R._maxInstanceCount=Ee.meshPerAttribute*Ee.count)):S(re),i.bindBuffer(34962,Pe),y(re,G,ve,ye,Ce*me,Re*me)}else xe.isInstancedBufferAttribute?(E(re,xe.meshPerAttribute),R._maxInstanceCount===void 0&&(R._maxInstanceCount=xe.meshPerAttribute*xe.count)):S(re),i.bindBuffer(34962,Pe),y(re,G,ve,ye,0,0)}else if(le==="instanceMatrix"){const ye=t.get(L.instanceMatrix);if(ye===void 0)continue;const G=ye.buffer,Ue=ye.type;E(re+0,1),E(re+1,1),E(re+2,1),E(re+3,1),i.bindBuffer(34962,G),i.vertexAttribPointer(re+0,4,Ue,!1,64,0),i.vertexAttribPointer(re+1,4,Ue,!1,64,16),i.vertexAttribPointer(re+2,4,Ue,!1,64,32),i.vertexAttribPointer(re+3,4,Ue,!1,64,48)}else if(le==="instanceColor"){const ye=t.get(L.instanceColor);if(ye===void 0)continue;const G=ye.buffer,Ue=ye.type;E(re,1),i.bindBuffer(34962,G),i.vertexAttribPointer(re,3,Ue,!1,12,0)}else if(Z!==void 0){const ye=Z[le];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(re,ye);break;case 3:i.vertexAttrib3fv(re,ye);break;case 4:i.vertexAttrib4fv(re,ye);break;default:i.vertexAttrib1fv(re,ye)}}}}A()}function I(){H();for(const L in a){const D=a[L];for(const F in D){const R=D[F];for(const q in R)f(R[q].object),delete R[q];delete D[F]}delete a[L]}}function z(L){if(a[L.id]===void 0)return;const D=a[L.id];for(const F in D){const R=D[F];for(const q in R)f(R[q].object),delete R[q];delete D[F]}delete a[L.id]}function O(L){for(const D in a){const F=a[D];if(F[L.id]===void 0)continue;const R=F[L.id];for(const q in R)f(R[q].object),delete R[q];delete F[L.id]}}function H(){U(),c!==l&&(c=l,u(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:z,releaseStatesOfProgram:O,initAttributes:m,enableAttribute:S,disableUnusedAttributes:A}}function _x(i,e,t,n){const r=n.isWebGL2;let s;function o(c){s=c}function a(c,h){i.drawArrays(s,c,h),t.update(h,s,1)}function l(c,h,d){if(d===0)return;let u,f;if(r)u=i,f="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](s,c,h,d),t.update(h,s,d)}this.setMode=o,this.render=a,this.renderInstances=l}function wx(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(y){if(y==="highp"){if(i.getShaderPrecisionFormat(35633,36338).precision>0&&i.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(35633,36337).precision>0&&i.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&i instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=t.logarithmicDepthBuffer===!0,h=i.getParameter(34930),d=i.getParameter(35660),u=i.getParameter(3379),f=i.getParameter(34076),p=i.getParameter(34921),v=i.getParameter(36347),x=i.getParameter(36348),g=i.getParameter(36349),m=d>0,S=o||e.has("OES_texture_float"),E=m&&S,A=o?i.getParameter(36183):0;return{isWebGL2:o,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:m,floatFragmentTextures:S,floatVertexTextures:E,maxSamples:A}}function Mx(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new vn,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u,f){const p=d.length!==0||u||n!==0||r;return r=u,t=h(d,f,0),n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,c()},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,g=i.get(d);if(!r||p===null||p.length===0||s&&!x)s?h(null):c();else{const m=s?0:n,S=m*4;let E=g.clippingState||null;l.value=E,E=h(p,u,S,f);for(let A=0;A!==S;++A)E[A]=t[A];g.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let x=null;if(v!==0){if(x=l.value,p!==!0||x===null){const g=f+v*4,m=u.matrixWorldInverse;a.getNormalMatrix(m),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,E=f;S!==v;++S,E+=4)o.copy(d[S]).applyMatrix4(m,a),o.normal.toArray(x,E),x[E+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function bx(i){let e=new WeakMap;function t(o,a){return a===uh?o.mapping=sc:a===dh&&(o.mapping=oc),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===uh||a===dh)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=i.getRenderTarget(),h=new qd(l.height/2);return h.fromEquirectangularTexture(i,o),e.set(o,h),i.setRenderTarget(c),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Sx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){const r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Tx(i,e,t,n){const r={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)e.update(u[p],34962);const f=d.morphAttributes;for(const p in f){const v=f[p];for(let x=0,g=v.length;x<g;x++)e.update(v[x],34962)}}function c(d){const u=[],f=d.index,p=d.attributes.position;let v=0;if(f!==null){const m=f.array;v=f.version;for(let S=0,E=m.length;S<E;S+=3){const A=m[S+0],y=m[S+1],P=m[S+2];u.push(A,y,y,P,P,A)}}else{const m=p.array;v=p.version;for(let S=0,E=m.length/3-1;S<E;S+=3){const A=S+0,y=S+1,P=S+2;u.push(A,y,y,P,P,A)}}const x=new(Wd(u)>65535?Vd:Hd)(u,1);x.version=v;const g=s.get(d);g&&e.remove(g),s.set(d,x)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Ex(i,e,t,n){const r=n.isWebGL2;let s;function o(u){s=u}let a,l;function c(u){a=u.type,l=u.bytesPerElement}function h(u,f){i.drawElements(s,f,a,u*l),t.update(f,s,1)}function d(u,f,p){if(p===0)return;let v,x;if(r)v=i,x="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](s,f,a,u*l,p),t.update(f,s,p)}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d}function Ax(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Lx(i,e){return i[0]-e[0]}function Cx(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Rx(i){const e={},t=new Float32Array(8),n=[];for(let s=0;s<8;s++)n[s]=[s,0];function r(s,o,a,l){const c=s.morphTargetInfluences,h=c===void 0?0:c.length;let d=e[o.id];if(d===void 0){d=[];for(let x=0;x<h;x++)d[x]=[x,0];e[o.id]=d}for(let x=0;x<h;x++){const g=d[x];g[0]=x,g[1]=c[x]}d.sort(Cx);for(let x=0;x<8;x++)x<h&&d[x][1]?(n[x][0]=d[x][0],n[x][1]=d[x][1]):(n[x][0]=Number.MAX_SAFE_INTEGER,n[x][1]=0);n.sort(Lx);const u=a.morphTargets&&o.morphAttributes.position,f=a.morphNormals&&o.morphAttributes.normal;let p=0;for(let x=0;x<8;x++){const g=n[x],m=g[0],S=g[1];m!==Number.MAX_SAFE_INTEGER&&S?(u&&o.getAttribute("morphTarget"+x)!==u[m]&&o.setAttribute("morphTarget"+x,u[m]),f&&o.getAttribute("morphNormal"+x)!==f[m]&&o.setAttribute("morphNormal"+x,f[m]),t[x]=S,p+=S):(u&&o.hasAttribute("morphTarget"+x)===!0&&o.deleteAttribute("morphTarget"+x),f&&o.hasAttribute("morphNormal"+x)===!0&&o.deleteAttribute("morphNormal"+x),t[x]=0)}const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",t)}return{update:r}}function Px(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);return r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Yd extends bt{constructor(e=null,t=1,n=1,r=1){super(null),this.image={data:e,width:t,height:n,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Yd.prototype.isDataTexture2DArray=!0;class jd extends bt{constructor(e=null,t=1,n=1,r=1){super(null),this.image={data:e,width:t,height:n,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}jd.prototype.isDataTexture3D=!0;const Zd=new bt,Ix=new Yd,Dx=new jd,Jd=new ta,Oh=[],Uh=[],kh=new Float32Array(16),Gh=new Float32Array(9),Hh=new Float32Array(4);function Fr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Oh[r];if(s===void 0&&(s=new Float32Array(r),Oh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $d(i,e){let t=Uh[e];t===void 0&&(t=new Int32Array(e),Uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function Nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function Bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function Ox(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Pt(t,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),At(t,n)}}function Ux(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Pt(t,n))return;Gh.set(n),i.uniformMatrix3fv(this.addr,!1,Gh),At(t,n)}}function kx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Pt(t,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),At(t,n)}}function Gx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hx(i,e){const t=this.cache;Pt(t,e)||(i.uniform2iv(this.addr,e),At(t,e))}function Vx(i,e){const t=this.cache;Pt(t,e)||(i.uniform3iv(this.addr,e),At(t,e))}function Wx(i,e){const t=this.cache;Pt(t,e)||(i.uniform4iv(this.addr,e),At(t,e))}function qx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xx(i,e){const t=this.cache;Pt(t,e)||(i.uniform2uiv(this.addr,e),At(t,e))}function Yx(i,e){const t=this.cache;Pt(t,e)||(i.uniform3uiv(this.addr,e),At(t,e))}function jx(i,e){const t=this.cache;Pt(t,e)||(i.uniform4uiv(this.addr,e),At(t,e))}function Zx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.safeSetTexture2D(e||Zd,r)}function Jx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Dx,r)}function $x(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.safeSetTextureCube(e||Jd,r)}function Qx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ix,r)}function Kx(i){switch(i){case 5126:return Fx;case 35664:return zx;case 35665:return Nx;case 35666:return Bx;case 35674:return Ox;case 35675:return Ux;case 35676:return kx;case 5124:case 35670:return Gx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return qx;case 36294:return Xx;case 36295:return Yx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Qx}}function ey(i,e){i.uniform1fv(this.addr,e)}function ty(i,e){const t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function ny(i,e){const t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function iy(i,e){const t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function ry(i,e){const t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sy(i,e){const t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oy(i,e){const t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ay(i,e){i.uniform1iv(this.addr,e)}function ly(i,e){i.uniform2iv(this.addr,e)}function cy(i,e){i.uniform3iv(this.addr,e)}function hy(i,e){i.uniform4iv(this.addr,e)}function uy(i,e){i.uniform1uiv(this.addr,e)}function dy(i,e){i.uniform2uiv(this.addr,e)}function fy(i,e){i.uniform3uiv(this.addr,e)}function py(i,e){i.uniform4uiv(this.addr,e)}function my(i,e,t){const n=e.length,r=$d(t,n);i.uniform1iv(this.addr,r);for(let s=0;s!==n;++s)t.safeSetTexture2D(e[s]||Zd,r[s])}function gy(i,e,t){const n=e.length,r=$d(t,n);i.uniform1iv(this.addr,r);for(let s=0;s!==n;++s)t.safeSetTextureCube(e[s]||Jd,r[s])}function vy(i){switch(i){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return ry;case 35675:return sy;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35680:case 36300:case 36308:case 36293:return gy}}function xy(i,e,t){this.id=i,this.addr=t,this.cache=[],this.setValue=Kx(e.type)}function Qd(i,e,t){this.id=i,this.addr=t,this.cache=[],this.size=e.size,this.setValue=vy(e.type)}Qd.prototype.updateCache=function(i){const e=this.cache;i instanceof Float32Array&&e.length!==i.length&&(this.cache=new Float32Array(i.length)),At(e,i)};function Kd(i){this.id=i,this.seq=[],this.map={}}Kd.prototype.setValue=function(i,e,t){const n=this.seq;for(let r=0,s=n.length;r!==s;++r){const o=n[r];o.setValue(i,e[o.id],t)}};const ja=/(\w+)(\])?(\[|\.)?/g;function Vh(i,e){i.seq.push(e),i.map[e.id]=e}function yy(i,e,t){const n=i.name,r=n.length;for(ja.lastIndex=0;;){const s=ja.exec(n),o=ja.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Vh(t,c===void 0?new xy(a,i,e):new Qd(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Kd(a),Vh(t,d)),t=d}}}function ti(i,e){this.seq=[],this.map={};const t=i.getProgramParameter(e,35718);for(let n=0;n<t;++n){const r=i.getActiveUniform(e,n),s=i.getUniformLocation(e,r.name);yy(r,s,this)}}ti.prototype.setValue=function(i,e,t,n){const r=this.map[e];r!==void 0&&r.setValue(i,t,n)};ti.prototype.setOptional=function(i,e,t){const n=e[t];n!==void 0&&this.setValue(i,t,n)};ti.upload=function(i,e,t,n){for(let r=0,s=e.length;r!==s;++r){const o=e[r],a=t[o.id];a.needsUpdate!==!1&&o.setValue(i,a.value,n)}};ti.seqWithValue=function(i,e){const t=[];for(let n=0,r=i.length;n!==r;++n){const s=i[n];s.id in e&&t.push(s)}return t};function Wh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}let _y=0;function wy(i){const e=i.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function ef(i){switch(i){case Ut:return["Linear","( value )"];case Cr:return["sRGB","( value )"];case hc:return["RGBE","( value )"];case zd:return["RGBM","( value, 7.0 )"];case Nd:return["RGBM","( value, 16.0 )"];case Bd:return["RGBD","( value, 256.0 )"];case cc:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case f0:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",i),["Linear","( value )"]}}function qh(i,e,t){const n=i.getShaderParameter(e,35713),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=i.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+r+wy(s)}function qr(i,e){const t=ef(e);return"vec4 "+i+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function My(i,e){const t=ef(e);return"vec4 "+i+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function by(i,e){let t;switch(e){case dm:t="Linear";break;case fm:t="Reinhard";break;case pm:t="OptimizedCineon";break;case Pd:t="ACESFilmic";break;case mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Sy(i){return[i.extensionDerivatives||i.envMapCubeUV||i.bumpMap||i.tangentSpaceNormalMap||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(rs).join(`
`)}function Ty(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ey(i,e){const t={},n=i.getProgramParameter(e,35721);for(let r=0;r<n;r++){const o=i.getActiveAttrib(e,r).name;t[o]=i.getAttribLocation(e,o)}return t}function rs(i){return i!==""}function Xh(i,e){return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(Ay,Ly)}function Ly(i,e){const t=Ie[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Dl(t)}const Cy=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(Ry,tf).replace(Cy,Py)}function Py(i,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),tf(i,e,t,n)}function tf(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zh(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Iy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===is&&(e="SHADOWMAP_TYPE_VSM"),e}function Dy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sc:case oc:e="ENVMAP_TYPE_CUBE";break;case ea:case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case oc:case ac:e="ENVMAP_MODE_REFRACTION";break}return e}function zy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ko:e="ENVMAP_BLENDING_MULTIPLY";break;case hm:e="ENVMAP_BLENDING_MIX";break;case um:e="ENVMAP_BLENDING_ADD";break}return e}function Ny(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Iy(t),c=Dy(t),h=Fy(t),d=zy(t),u=i.gammaFactor>0?i.gammaFactor:1,f=t.isWebGL2?"":Sy(t),p=Ty(s),v=r.createProgram();let x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=[p].filter(rs).join(`
`),x.length>0&&(x+=`
`),g=[f,p].filter(rs).join(`
`),g.length>0&&(g+=`
`)):(x=[Zh(t),"#define SHADER_NAME "+t.shaderName,p,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+u,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),g=[f,Zh(t),"#define SHADER_NAME "+t.shaderName,p,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?Ie.tonemapping_pars_fragment:"",t.toneMapping!==gr?by("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",Ie.encodings_pars_fragment,t.map?qr("mapTexelToLinear",t.mapEncoding):"",t.matcap?qr("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?qr("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?qr("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?qr("lightMapTexelToLinear",t.lightMapEncoding):"",My("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rs).join(`
`)),o=Dl(o),o=Xh(o,t),o=Yh(o,t),a=Dl(a),a=Xh(a,t),a=Yh(a,t),o=jh(o),a=jh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Eh?"":"out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+x+o,E=m+g+a,A=Wh(r,35633,S),y=Wh(r,35632,E);if(r.attachShader(v,A),r.attachShader(v,y),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),i.debug.checkShaderErrors){const z=r.getProgramInfoLog(v).trim(),O=r.getShaderInfoLog(A).trim(),H=r.getShaderInfoLog(y).trim();let U=!0,L=!0;if(r.getProgramParameter(v,35714)===!1){U=!1;const D=qh(r,A,"vertex"),F=qh(r,y,"fragment");console.error("THREE.WebGLProgram: shader error: ",r.getError(),"35715",r.getProgramParameter(v,35715),"gl.getProgramInfoLog",z,D,F)}else z!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",z):(O===""||H==="")&&(L=!1);L&&(this.diagnostics={runnable:U,programLog:z,vertexShader:{log:O,prefix:x},fragmentShader:{log:H,prefix:g}})}r.deleteShader(A),r.deleteShader(y);let P;this.getUniforms=function(){return P===void 0&&(P=new ti(r,v)),P};let I;return this.getAttributes=function(){return I===void 0&&(I=Ey(r,v)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=y,this}function By(i,e,t,n,r,s){const o=[],a=n.isWebGL2,l=n.logarithmicDepthBuffer,c=n.floatVertexTextures,h=n.maxVertexUniforms,d=n.vertexTextures;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},p=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function v(y){const I=y.skeleton.bones;if(c)return 1024;{const O=Math.floor((h-20)/4),H=Math.min(O,I.length);return H<I.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+I.length+" bones. This GPU supports "+H+"."),0):H}}function x(y){let P;return y&&y.isTexture?P=y.encoding:y&&y.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),P=y.texture.encoding):P=Ut,P}function g(y,P,I,z,O){const H=z.fog,U=y.isMeshStandardMaterial?z.environment:null,L=e.get(y.envMap||U),D=f[y.type],F=O.isSkinnedMesh?v(O):0;y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let R,q;if(D){const le=xn[D];R=le.vertexShader,q=le.fragmentShader}else R=y.vertexShader,q=y.fragmentShader;const K=i.getRenderTarget();return{isWebGL2:a,shaderID:D,shaderName:y.type,vertexShader:R,fragmentShader:q,defines:y.defines,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,instancing:O.isInstancedMesh===!0,instancingColor:O.isInstancedMesh===!0&&O.instanceColor!==null,supportsVertexTextures:d,outputEncoding:K!==null?x(K.texture):i.outputEncoding,map:!!y.map,mapEncoding:x(y.map),matcap:!!y.matcap,matcapEncoding:x(y.matcap),envMap:!!L,envMapMode:L&&L.mapping,envMapEncoding:x(L),envMapCubeUV:!!L&&(L.mapping===ea||L.mapping===ac),lightMap:!!y.lightMap,lightMapEncoding:x(y.lightMap),aoMap:!!y.aoMap,emissiveMap:!!y.emissiveMap,emissiveMapEncoding:x(y.emissiveMap),bumpMap:!!y.bumpMap,normalMap:!!y.normalMap,objectSpaceNormalMap:y.normalMapType===g0,tangentSpaceNormalMap:y.normalMapType===Rr,clearcoatMap:!!y.clearcoatMap,clearcoatRoughnessMap:!!y.clearcoatRoughnessMap,clearcoatNormalMap:!!y.clearcoatNormalMap,displacementMap:!!y.displacementMap,roughnessMap:!!y.roughnessMap,metalnessMap:!!y.metalnessMap,specularMap:!!y.specularMap,alphaMap:!!y.alphaMap,gradientMap:!!y.gradientMap,sheen:!!y.sheen,transmissionMap:!!y.transmissionMap,combine:y.combine,vertexTangents:y.normalMap&&y.vertexTangents,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&O.geometry&&O.geometry.attributes.color&&O.geometry.attributes.color.itemSize===4,vertexUvs:!!y.map||!!y.bumpMap||!!y.normalMap||!!y.specularMap||!!y.alphaMap||!!y.emissiveMap||!!y.roughnessMap||!!y.metalnessMap||!!y.clearcoatMap||!!y.clearcoatRoughnessMap||!!y.clearcoatNormalMap||!!y.displacementMap||!!y.transmissionMap,uvsVertexOnly:!(y.map||y.bumpMap||y.normalMap||y.specularMap||y.alphaMap||y.emissiveMap||y.roughnessMap||y.metalnessMap||y.clearcoatNormalMap||y.transmissionMap)&&!!y.displacementMap,fog:!!H,useFog:y.fog,fogExp2:H&&H.isFogExp2,flatShading:!!y.flatShading,sizeAttenuation:y.sizeAttenuation,logarithmicDepthBuffer:l,skinning:y.skinning&&F>0,maxBones:F,useVertexTexture:c,morphTargets:y.morphTargets,morphNormals:y.morphNormals,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:y.toneMapped?i.toneMapping:gr,physicallyCorrectLights:i.physicallyCorrectLights,premultipliedAlpha:y.premultipliedAlpha,alphaTest:y.alphaTest,doubleSided:y.side===Bi,flipSided:y.side===ut,depthPacking:y.depthPacking!==void 0?y.depthPacking:!1,index0AttributeName:y.index0AttributeName,extensionDerivatives:y.extensions&&y.extensions.derivatives,extensionFragDepth:y.extensions&&y.extensions.fragDepth,extensionDrawBuffers:y.extensions&&y.extensions.drawBuffers,extensionShaderTextureLOD:y.extensions&&y.extensions.shaderTextureLOD,rendererExtensionFragDepth:a||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:a||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:a||t.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){const P=[];if(y.shaderID?P.push(y.shaderID):(P.push(y.fragmentShader),P.push(y.vertexShader)),y.defines!==void 0)for(const I in y.defines)P.push(I),P.push(y.defines[I]);if(y.isRawShaderMaterial===!1){for(let I=0;I<p.length;I++)P.push(y[p[I]]);P.push(i.outputEncoding),P.push(i.gammaFactor)}return P.push(y.customProgramCacheKey),P.join()}function S(y){const P=f[y.type];let I;if(P){const z=xn[P];I=Y0.clone(z.uniforms)}else I=y.uniforms;return I}function E(y,P){let I;for(let z=0,O=o.length;z<O;z++){const H=o[z];if(H.cacheKey===P){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Ny(i,P,y,r),o.push(I)),I}function A(y){if(--y.usedTimes===0){const P=o.indexOf(y);o[P]=o[o.length-1],o.pop(),y.destroy()}}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:E,releaseProgram:A,programs:o}}function Oy(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function Uy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.program!==e.program?i.program.id-e.program.id:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ky(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jh(i){const e=[];let t=0;const n=[],r=[],s={id:-1};function o(){t=0,n.length=0,r.length=0}function a(u,f,p,v,x,g){let m=e[t];const S=i.get(p);return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,program:S.program||s,groupOrder:v,renderOrder:u.renderOrder,z:x,group:g},e[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.program=S.program||s,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function l(u,f,p,v,x,g){const m=a(u,f,p,v,x,g);(p.transparent===!0?r:n).push(m)}function c(u,f,p,v,x,g){const m=a(u,f,p,v,x,g);(p.transparent===!0?r:n).unshift(m)}function h(u,f){n.length>1&&n.sort(u||Uy),r.length>1&&r.sort(f||ky)}function d(){for(let u=t,f=e.length;u<f;u++){const p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.program=null,p.group=null}}return{opaque:n,transparent:r,init:o,push:l,unshift:c,finish:d,sort:h}}function Gy(i){let e=new WeakMap;function t(r,s){let o;return e.has(r)===!1?(o=new Jh(i),e.set(r,[o])):s>=e.get(r).length?(o=new Jh(i),e.get(r).push(o)):o=e.get(r)[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new ce};break;case"SpotLight":t={position:new M,direction:new M,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new M,halfWidth:new M,halfHeight:new M};break}return i[e.id]=t,t}}}function Vy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Wy=0;function qy(i,e){return(e.castShadow?1:0)-(i.castShadow?1:0)}function Xy(i,e){const t=new Hy,n=Vy(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let h=0;h<9;h++)r.probe.push(new M);const s=new M,o=new he,a=new he;function l(h){let d=0,u=0,f=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let p=0,v=0,x=0,g=0,m=0,S=0,E=0,A=0;h.sort(qy);for(let P=0,I=h.length;P<I;P++){const z=h[P],O=z.color,H=z.intensity,U=z.distance,L=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=O.r*H,u+=O.g*H,f+=O.b*H;else if(z.isLightProbe)for(let D=0;D<9;D++)r.probe[D].addScaledVector(z.sh.coefficients[D],H);else if(z.isDirectionalLight){const D=t.get(z);if(D.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const F=z.shadow,R=n.get(z);R.shadowBias=F.bias,R.shadowNormalBias=F.normalBias,R.shadowRadius=F.radius,R.shadowMapSize=F.mapSize,r.directionalShadow[p]=R,r.directionalShadowMap[p]=L,r.directionalShadowMatrix[p]=z.shadow.matrix,S++}r.directional[p]=D,p++}else if(z.isSpotLight){const D=t.get(z);if(D.position.setFromMatrixPosition(z.matrixWorld),D.color.copy(O).multiplyScalar(H),D.distance=U,D.coneCos=Math.cos(z.angle),D.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),D.decay=z.decay,z.castShadow){const F=z.shadow,R=n.get(z);R.shadowBias=F.bias,R.shadowNormalBias=F.normalBias,R.shadowRadius=F.radius,R.shadowMapSize=F.mapSize,r.spotShadow[x]=R,r.spotShadowMap[x]=L,r.spotShadowMatrix[x]=z.shadow.matrix,A++}r.spot[x]=D,x++}else if(z.isRectAreaLight){const D=t.get(z);D.color.copy(O).multiplyScalar(H),D.halfWidth.set(z.width*.5,0,0),D.halfHeight.set(0,z.height*.5,0),r.rectArea[g]=D,g++}else if(z.isPointLight){const D=t.get(z);if(D.color.copy(z.color).multiplyScalar(z.intensity),D.distance=z.distance,D.decay=z.decay,z.castShadow){const F=z.shadow,R=n.get(z);R.shadowBias=F.bias,R.shadowNormalBias=F.normalBias,R.shadowRadius=F.radius,R.shadowMapSize=F.mapSize,R.shadowCameraNear=F.camera.near,R.shadowCameraFar=F.camera.far,r.pointShadow[v]=R,r.pointShadowMap[v]=L,r.pointShadowMatrix[v]=z.shadow.matrix,E++}r.point[v]=D,v++}else if(z.isHemisphereLight){const D=t.get(z);D.skyColor.copy(z.color).multiplyScalar(H),D.groundColor.copy(z.groundColor).multiplyScalar(H),r.hemi[m]=D,m++}}g>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ie.LTC_FLOAT_1,r.rectAreaLTC2=ie.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ie.LTC_HALF_1,r.rectAreaLTC2=ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=u,r.ambient[2]=f;const y=r.hash;(y.directionalLength!==p||y.pointLength!==v||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==S||y.numPointShadows!==E||y.numSpotShadows!==A)&&(r.directional.length=p,r.spot.length=x,r.rectArea.length=g,r.point.length=v,r.hemi.length=m,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=E,r.pointShadowMap.length=E,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=E,r.spotShadowMatrix.length=A,y.directionalLength=p,y.pointLength=v,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=S,y.numPointShadows=E,y.numSpotShadows=A,r.version=Wy++)}function c(h,d){let u=0,f=0,p=0,v=0,x=0;const g=d.matrixWorldInverse;for(let m=0,S=h.length;m<S;m++){const E=h[m];if(E.isDirectionalLight){const A=r.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(E.isSpotLight){const A=r.spot[p];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(E.isRectAreaLight){const A=r.rectArea[v];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),a.identity(),o.copy(E.matrixWorld),o.premultiply(g),a.extractRotation(o),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){const A=r.point[f];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){const A=r.hemi[x];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(g),A.direction.normalize(),x++}}}return{setup:l,setupView:c,state:r}}function $h(i,e){const t=new Xy(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function l(){t.setup(n)}function c(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yy(i,e){let t=new WeakMap;function n(s,o=0){let a;return t.has(s)===!1?(a=new $h(i,e),t.set(s,[a])):o>=t.get(s).length?(a=new $h(i,e),t.get(s).push(a)):a=t.get(s)[o],a}function r(){t=new WeakMap}return{get:n,dispose:r}}class nf extends xt{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=p0,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}nf.prototype.isMeshDepthMaterial=!0;class rf extends xt{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new M,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}rf.prototype.isMeshDistanceMaterial=!0;var jy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`,Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function sf(i,e,t){let n=new ia;const r=new $,s=new $,o=new Ve,a=[],l=[],c={},h=t.maxTextureSize,d={0:ut,1:Ps,2:Bi},u=new Qt({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:Zy,fragmentShader:jy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Be;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new tt(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc,this.render=function(y,P,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;const z=i.getRenderTarget(),O=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ei),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);for(let L=0,D=y.length;L<D;L++){const F=y[L],R=F.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);const q=R.getFrameExtents();if(r.multiply(q),s.copy(R.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/q.x),r.x=s.x*q.x,R.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/q.y),r.y=s.y*q.y,R.mapSize.y=s.y)),R.map===null&&!R.isPointLightShadow&&this.type===is){const Z={minFilter:Xt,magFilter:Xt,format:Ot};R.map=new hn(r.x,r.y,Z),R.map.texture.name=F.name+".shadowMap",R.mapPass=new hn(r.x,r.y,Z),R.camera.updateProjectionMatrix()}if(R.map===null){const Z={minFilter:wt,magFilter:wt,format:Ot};R.map=new hn(r.x,r.y,Z),R.map.texture.name=F.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();const K=R.getViewportCount();for(let Z=0;Z<K;Z++){const le=R.getViewport(Z);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),U.viewport(o),R.updateMatrices(F,Z),n=R.getFrustum(),A(P,I,R.camera,F,this.type)}!R.isPointLightShadow&&this.type===is&&g(R,I),R.needsUpdate=!1}x.needsUpdate=!1,i.setRenderTarget(z,O,H)};function g(y,P){const I=e.update(v);u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(P,null,I,u,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(P,null,I,f,v,null)}function m(y,P,I){const z=y<<0|P<<1|I<<2;let O=a[z];return O===void 0&&(O=new nf({depthPacking:m0,morphTargets:y,skinning:P}),a[z]=O),O}function S(y,P,I){const z=y<<0|P<<1|I<<2;let O=l[z];return O===void 0&&(O=new rf({morphTargets:y,skinning:P}),l[z]=O),O}function E(y,P,I,z,O,H,U){let L=null,D=m,F=y.customDepthMaterial;if(z.isPointLight===!0&&(D=S,F=y.customDistanceMaterial),F===void 0){let R=!1;I.morphTargets===!0&&(R=P.morphAttributes&&P.morphAttributes.position&&P.morphAttributes.position.length>0);let q=!1;y.isSkinnedMesh===!0&&(I.skinning===!0?q=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",y));const K=y.isInstancedMesh===!0;L=D(R,q,K)}else L=F;if(i.localClippingEnabled&&I.clipShadows===!0&&I.clippingPlanes.length!==0){const R=L.uuid,q=I.uuid;let K=c[R];K===void 0&&(K={},c[R]=K);let Z=K[q];Z===void 0&&(Z=L.clone(),K[q]=Z),L=Z}return L.visible=I.visible,L.wireframe=I.wireframe,U===is?L.side=I.shadowSide!==null?I.shadowSide:I.side:L.side=I.shadowSide!==null?I.shadowSide:d[I.side],L.clipShadows=I.clipShadows,L.clippingPlanes=I.clippingPlanes,L.clipIntersection=I.clipIntersection,L.wireframeLinewidth=I.wireframeLinewidth,L.linewidth=I.linewidth,z.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(L.referencePosition.setFromMatrixPosition(z.matrixWorld),L.nearDistance=O,L.farDistance=H),L}function A(y,P,I,z,O){if(y.visible===!1)return;if(y.layers.test(P.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&O===is)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);const L=e.update(y),D=y.material;if(Array.isArray(D)){const F=L.groups;for(let R=0,q=F.length;R<q;R++){const K=F[R],Z=D[K.materialIndex];if(Z&&Z.visible){const le=E(y,L,Z,z,I.near,I.far,O);i.renderBufferDirect(I,null,L,le,y,K)}}}else if(D.visible){const F=E(y,L,D,z,I.near,I.far,O);i.renderBufferDirect(I,null,L,F,y,null)}}const U=y.children;for(let L=0,D=U.length;L<D;L++)A(U[L],P,I,z,O)}}function Jy(i,e,t){const n=t.isWebGL2;function r(){let C=!1;const ee=new Ve;let ne=null;const ge=new Ve(0,0,0,0);return{setMask:function(X){ne!==X&&!C&&(i.colorMask(X,X,X,X),ne=X)},setLocked:function(X){C=X},setClear:function(X,_e,ke,at,hi){hi===!0&&(X*=at,_e*=at,ke*=at),ee.set(X,_e,ke,at),ge.equals(ee)===!1&&(i.clearColor(X,_e,ke,at),ge.copy(ee))},reset:function(){C=!1,ne=null,ge.set(-1,0,0,0)}}}function s(){let C=!1,ee=null,ne=null,ge=null;return{setTest:function(X){X?xe(2929):ye(2929)},setMask:function(X){ee!==X&&!C&&(i.depthMask(X),ee=X)},setFunc:function(X){if(ne!==X){if(X)switch(X){case im:i.depthFunc(512);break;case rm:i.depthFunc(519);break;case sm:i.depthFunc(513);break;case Rl:i.depthFunc(515);break;case om:i.depthFunc(514);break;case am:i.depthFunc(518);break;case lm:i.depthFunc(516);break;case cm:i.depthFunc(517);break;default:i.depthFunc(515)}else i.depthFunc(515);ne=X}},setLocked:function(X){C=X},setClear:function(X){ge!==X&&(i.clearDepth(X),ge=X)},reset:function(){C=!1,ee=null,ne=null,ge=null}}}function o(){let C=!1,ee=null,ne=null,ge=null,X=null,_e=null,ke=null,at=null,hi=null;return{setTest:function(rt){C||(rt?xe(2960):ye(2960))},setMask:function(rt){ee!==rt&&!C&&(i.stencilMask(rt),ee=rt)},setFunc:function(rt,En,nn){(ne!==rt||ge!==En||X!==nn)&&(i.stencilFunc(rt,En,nn),ne=rt,ge=En,X=nn)},setOp:function(rt,En,nn){(_e!==rt||ke!==En||at!==nn)&&(i.stencilOp(rt,En,nn),_e=rt,ke=En,at=nn)},setLocked:function(rt){C=rt},setClear:function(rt){hi!==rt&&(i.clearStencil(rt),hi=rt)},reset:function(){C=!1,ee=null,ne=null,ge=null,X=null,_e=null,ke=null,at=null,hi=null}}}const a=new r,l=new s,c=new o;let h={},d=null,u={},f=null,p=!1,v=null,x=null,g=null,m=null,S=null,E=null,A=null,y=!1,P=null,I=null,z=null,O=null,H=null;const U=i.getParameter(35661);let L=!1,D=0;const F=i.getParameter(7938);F.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=D>=1):F.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=D>=2);let R=null,q={};const K=new Ve(0,0,i.canvas.width,i.canvas.height),Z=new Ve(0,0,i.canvas.width,i.canvas.height);function le(C,ee,ne){const ge=new Uint8Array(4),X=i.createTexture();i.bindTexture(C,X),i.texParameteri(C,10241,9728),i.texParameteri(C,10240,9728);for(let _e=0;_e<ne;_e++)i.texImage2D(ee+_e,0,6408,1,1,0,6408,5121,ge);return X}const re={};re[3553]=le(3553,3553,1),re[34067]=le(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),xe(2929),l.setFunc(Rl),Re(!1),j(oh),xe(2884),Ee(ei);function xe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function ye(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function G(C){C!==d&&(i.bindFramebuffer(36160,C),d=C)}function Ue(C,ee){ee===null&&d!==null&&(ee=d),u[C]!==ee&&(i.bindFramebuffer(C,ee),u[C]=ee,n&&(C===36009&&(u[36160]=ee),C===36160&&(u[36009]=ee)))}function Pe(C){return f!==C?(i.useProgram(C),f=C,!0):!1}const ve={[lr]:32774,[Xp]:32778,[Yp]:32779};if(n)ve[ch]=32775,ve[hh]=32776;else{const C=e.get("EXT_blend_minmax");C!==null&&(ve[ch]=C.MIN_EXT,ve[hh]=C.MAX_EXT)}const me={[jp]:0,[Zp]:1,[Jp]:768,[Cd]:770,[nm]:776,[em]:774,[Qp]:772,[$p]:769,[Rd]:771,[tm]:775,[Kp]:773};function Ee(C,ee,ne,ge,X,_e,ke,at){if(C===ei){p===!0&&(ye(3042),p=!1);return}if(p===!1&&(xe(3042),p=!0),C!==qp){if(C!==v||at!==y){if((x!==lr||S!==lr)&&(i.blendEquation(32774),x=lr,S=lr),at)switch(C){case cs:i.blendFuncSeparate(1,771,1,771);break;case Cl:i.blendFunc(1,1);break;case ah:i.blendFuncSeparate(0,0,769,771);break;case lh:i.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case cs:i.blendFuncSeparate(770,771,1,771);break;case Cl:i.blendFunc(770,1);break;case ah:i.blendFunc(0,769);break;case lh:i.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}g=null,m=null,E=null,A=null,v=C,y=at}return}X=X||ee,_e=_e||ne,ke=ke||ge,(ee!==x||X!==S)&&(i.blendEquationSeparate(ve[ee],ve[X]),x=ee,S=X),(ne!==g||ge!==m||_e!==E||ke!==A)&&(i.blendFuncSeparate(me[ne],me[ge],me[_e],me[ke]),g=ne,m=ge,E=_e,A=ke),v=C,y=null}function Ce(C,ee){C.side===Bi?ye(2884):xe(2884);let ne=C.side===ut;ee&&(ne=!ne),Re(ne),C.blending===cs&&C.transparent===!1?Ee(ei):Ee(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.premultipliedAlpha),l.setFunc(C.depthFunc),l.setTest(C.depthTest),l.setMask(C.depthWrite),a.setMask(C.colorWrite);const ge=C.stencilWrite;c.setTest(ge),ge&&(c.setMask(C.stencilWriteMask),c.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),c.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),te(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xe(32926):ye(32926)}function Re(C){P!==C&&(C?i.frontFace(2304):i.frontFace(2305),P=C)}function j(C){C!==Hp?(xe(2884),C!==I&&(C===oh?i.cullFace(1029):C===Vp?i.cullFace(1028):i.cullFace(1032))):ye(2884),I=C}function J(C){C!==z&&(L&&i.lineWidth(C),z=C)}function te(C,ee,ne){C?(xe(32823),(O!==ee||H!==ne)&&(i.polygonOffset(ee,ne),O=ee,H=ne)):ye(32823)}function pe(C){C?xe(3089):ye(3089)}function oe(C){C===void 0&&(C=33984+U-1),R!==C&&(i.activeTexture(C),R=C)}function b(C,ee){R===null&&oe();let ne=q[R];ne===void 0&&(ne={type:void 0,texture:void 0},q[R]=ne),(ne.type!==C||ne.texture!==ee)&&(i.bindTexture(C,ee||re[C]),ne.type=C,ne.texture=ee)}function w(){const C=q[R];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function W(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ae(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function fe(C){K.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function ze(C){Z.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Z.copy(C))}function we(){i.disable(3042),i.disable(2884),i.disable(2929),i.disable(32823),i.disable(3089),i.disable(2960),i.disable(32926),i.blendEquation(32774),i.blendFunc(1,0),i.blendFuncSeparate(1,0,1,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(513),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(519,0,4294967295),i.stencilOp(7680,7680,7680),i.clearStencil(0),i.cullFace(1029),i.frontFace(2305),i.polygonOffset(0,0),i.activeTexture(33984),i.bindFramebuffer(36160,null),n===!0&&(i.bindFramebuffer(36009,null),i.bindFramebuffer(36008,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},R=null,q={},d=null,u={},f=null,p=!1,v=null,x=null,g=null,m=null,S=null,E=null,A=null,y=!1,P=null,I=null,z=null,O=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:xe,disable:ye,bindFramebuffer:Ue,bindXRFramebuffer:G,useProgram:Pe,setBlending:Ee,setMaterial:Ce,setFlipSided:Re,setCullFace:j,setLineWidth:J,setPolygonOffset:te,setScissorTest:pe,activeTexture:oe,bindTexture:b,unbindTexture:w,compressedTexImage2D:V,texImage2D:W,texImage3D:ae,scissor:fe,viewport:ze,reset:we}}function $y(i,e,t,n,r,s,o){const a=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,h=r.maxTextureSize,d=r.maxSamples,u=new WeakMap;let f,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,w){return p?new OffscreenCanvas(b,w):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function x(b,w,V,W){let ae=1;if((b.width>W||b.height>W)&&(ae=W/Math.max(b.width,b.height)),ae<1||w===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){const fe=w?Ud:Math.floor,ze=fe(ae*b.width),we=fe(ae*b.height);f===void 0&&(f=v(ze,we));const C=V?v(ze,we):f;return C.width=ze,C.height=we,C.getContext("2d").drawImage(b,0,0,ze,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+ze+"x"+we+")."),C}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function g(b){return Il(b.width)&&Il(b.height)}function m(b){return a?!1:b.wrapS!==ln||b.wrapT!==ln||b.minFilter!==wt&&b.minFilter!==Xt}function S(b,w){return b.generateMipmaps&&w&&b.minFilter!==wt&&b.minFilter!==Xt}function E(b,w,V,W){i.generateMipmap(b);const ae=n.get(w);ae.__maxMipLevel=Math.log2(Math.max(V,W))}function A(b,w,V){if(a===!1)return w;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let W=w;return w===6403&&(V===5126&&(W=33326),V===5131&&(W=33325),V===5121&&(W=33321)),w===6407&&(V===5126&&(W=34837),V===5131&&(W=34843),V===5121&&(W=32849)),w===6408&&(V===5126&&(W=34836),V===5131&&(W=34842),V===5121&&(W=32856)),(W===33325||W===33326||W===34842||W===34836)&&e.get("EXT_color_buffer_float"),W}function y(b){return b===wt||b===fh||b===ph?9728:9729}function P(b){const w=b.target;w.removeEventListener("dispose",P),z(w),w.isVideoTexture&&u.delete(w),o.memory.textures--}function I(b){const w=b.target;w.removeEventListener("dispose",I),O(w),o.memory.textures--}function z(b){const w=n.get(b);w.__webglInit!==void 0&&(i.deleteTexture(w.__webglTexture),n.remove(b))}function O(b){const w=b.texture,V=n.get(b),W=n.get(w);if(b){if(W.__webglTexture!==void 0&&i.deleteTexture(W.__webglTexture),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++)i.deleteFramebuffer(V.__webglFramebuffer[ae]),V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer[ae]);else i.deleteFramebuffer(V.__webglFramebuffer),V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&i.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer&&i.deleteRenderbuffer(V.__webglColorRenderbuffer),V.__webglDepthRenderbuffer&&i.deleteRenderbuffer(V.__webglDepthRenderbuffer);n.remove(w),n.remove(b)}}let H=0;function U(){H=0}function L(){const b=H;return b>=l&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+l),H+=1,b}function D(b,w){const V=n.get(b);if(b.isVideoTexture&&j(b),b.version>0&&V.__version!==b.version){const W=b.image;if(W===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(V,b,w);return}}t.activeTexture(33984+w),t.bindTexture(3553,V.__webglTexture)}function F(b,w){const V=n.get(b);if(b.version>0&&V.__version!==b.version){xe(V,b,w);return}t.activeTexture(33984+w),t.bindTexture(35866,V.__webglTexture)}function R(b,w){const V=n.get(b);if(b.version>0&&V.__version!==b.version){xe(V,b,w);return}t.activeTexture(33984+w),t.bindTexture(32879,V.__webglTexture)}function q(b,w){const V=n.get(b);if(b.version>0&&V.__version!==b.version){ye(V,b,w);return}t.activeTexture(33984+w),t.bindTexture(34067,V.__webglTexture)}const K={[wr]:10497,[ln]:33071,[Pl]:33648},Z={[wt]:9728,[fh]:9984,[ph]:9986,[Xt]:9729,[gm]:9985,[Is]:9987};function le(b,w,V){if(V?(i.texParameteri(b,10242,K[w.wrapS]),i.texParameteri(b,10243,K[w.wrapT]),(b===32879||b===35866)&&i.texParameteri(b,32882,K[w.wrapR]),i.texParameteri(b,10240,Z[w.magFilter]),i.texParameteri(b,10241,Z[w.minFilter])):(i.texParameteri(b,10242,33071),i.texParameteri(b,10243,33071),(b===32879||b===35866)&&i.texParameteri(b,32882,33071),(w.wrapS!==ln||w.wrapT!==ln)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,10240,y(w.magFilter)),i.texParameteri(b,10241,y(w.minFilter)),w.minFilter!==wt&&w.minFilter!==Xt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const W=e.get("EXT_texture_filter_anisotropic");if(w.type===Fn&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===Bo&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(b,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function re(b,w){b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",P),b.__webglTexture=i.createTexture(),o.memory.textures++)}function xe(b,w,V){let W=3553;w.isDataTexture2DArray&&(W=35866),w.isDataTexture3D&&(W=32879),re(b,w),t.activeTexture(33984+V),t.bindTexture(W,b.__webglTexture),i.pixelStorei(37440,w.flipY),i.pixelStorei(37441,w.premultiplyAlpha),i.pixelStorei(3317,w.unpackAlignment),i.pixelStorei(37443,0);const ae=m(w)&&g(w.image)===!1,fe=x(w.image,ae,!1,h),ze=g(fe)||a,we=s.convert(w.format);let C=s.convert(w.type),ee=A(w.internalFormat,we,C);le(W,w,ze);let ne;const ge=w.mipmaps;if(w.isDepthTexture)ee=6402,a?w.type===Fn?ee=36012:w.type===Co?ee=33190:w.type===hs?ee=35056:ee=33189:w.type===Fn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===vr&&ee===6402&&w.type!==No&&w.type!==Co&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=No,C=s.convert(w.type)),w.format===gs&&ee===6402&&(ee=34041,w.type!==hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=hs,C=s.convert(w.type))),t.texImage2D(3553,0,ee,fe.width,fe.height,0,we,C,null);else if(w.isDataTexture)if(ge.length>0&&ze){for(let X=0,_e=ge.length;X<_e;X++)ne=ge[X],t.texImage2D(3553,X,ee,ne.width,ne.height,0,we,C,ne.data);w.generateMipmaps=!1,b.__maxMipLevel=ge.length-1}else t.texImage2D(3553,0,ee,fe.width,fe.height,0,we,C,fe.data),b.__maxMipLevel=0;else if(w.isCompressedTexture){for(let X=0,_e=ge.length;X<_e;X++)ne=ge[X],w.format!==Ot&&w.format!==Ci?we!==null?t.compressedTexImage2D(3553,X,ee,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,X,ee,ne.width,ne.height,0,we,C,ne.data);b.__maxMipLevel=ge.length-1}else if(w.isDataTexture2DArray)t.texImage3D(35866,0,ee,fe.width,fe.height,fe.depth,0,we,C,fe.data),b.__maxMipLevel=0;else if(w.isDataTexture3D)t.texImage3D(32879,0,ee,fe.width,fe.height,fe.depth,0,we,C,fe.data),b.__maxMipLevel=0;else if(ge.length>0&&ze){for(let X=0,_e=ge.length;X<_e;X++)ne=ge[X],t.texImage2D(3553,X,ee,we,C,ne);w.generateMipmaps=!1,b.__maxMipLevel=ge.length-1}else t.texImage2D(3553,0,ee,we,C,fe),b.__maxMipLevel=0;S(w,ze)&&E(W,w,fe.width,fe.height),b.__version=w.version,w.onUpdate&&w.onUpdate(w)}function ye(b,w,V){if(w.image.length!==6)return;re(b,w),t.activeTexture(33984+V),t.bindTexture(34067,b.__webglTexture),i.pixelStorei(37440,w.flipY),i.pixelStorei(37441,w.premultiplyAlpha),i.pixelStorei(3317,w.unpackAlignment),i.pixelStorei(37443,0);const W=w&&(w.isCompressedTexture||w.image[0].isCompressedTexture),ae=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let X=0;X<6;X++)!W&&!ae?fe[X]=x(w.image[X],!1,!0,c):fe[X]=ae?w.image[X].image:w.image[X];const ze=fe[0],we=g(ze)||a,C=s.convert(w.format),ee=s.convert(w.type),ne=A(w.internalFormat,C,ee);le(34067,w,we);let ge;if(W){for(let X=0;X<6;X++){ge=fe[X].mipmaps;for(let _e=0;_e<ge.length;_e++){const ke=ge[_e];w.format!==Ot&&w.format!==Ci?C!==null?t.compressedTexImage2D(34069+X,_e,ne,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+X,_e,ne,ke.width,ke.height,0,C,ee,ke.data)}}b.__maxMipLevel=ge.length-1}else{ge=w.mipmaps;for(let X=0;X<6;X++)if(ae){t.texImage2D(34069+X,0,ne,fe[X].width,fe[X].height,0,C,ee,fe[X].data);for(let _e=0;_e<ge.length;_e++){const at=ge[_e].image[X].image;t.texImage2D(34069+X,_e+1,ne,at.width,at.height,0,C,ee,at.data)}}else{t.texImage2D(34069+X,0,ne,C,ee,fe[X]);for(let _e=0;_e<ge.length;_e++){const ke=ge[_e];t.texImage2D(34069+X,_e+1,ne,C,ee,ke.image[X])}}b.__maxMipLevel=ge.length}S(w,we)&&E(34067,w,ze.width,ze.height),b.__version=w.version,w.onUpdate&&w.onUpdate(w)}function G(b,w,V,W){const ae=w.texture,fe=s.convert(ae.format),ze=s.convert(ae.type),we=A(ae.internalFormat,fe,ze);W===32879||W===35866?t.texImage3D(W,0,we,w.width,w.height,w.depth,0,fe,ze,null):t.texImage2D(W,0,we,w.width,w.height,0,fe,ze,null),t.bindFramebuffer(36160,b),i.framebufferTexture2D(36160,V,W,n.get(ae).__webglTexture,0),t.bindFramebuffer(36160,null)}function Ue(b,w,V){if(i.bindRenderbuffer(36161,b),w.depthBuffer&&!w.stencilBuffer){let W=33189;if(V){const ae=w.depthTexture;ae&&ae.isDepthTexture&&(ae.type===Fn?W=36012:ae.type===Co&&(W=33190));const fe=Re(w);i.renderbufferStorageMultisample(36161,fe,W,w.width,w.height)}else i.renderbufferStorage(36161,W,w.width,w.height);i.framebufferRenderbuffer(36160,36096,36161,b)}else if(w.depthBuffer&&w.stencilBuffer){if(V){const W=Re(w);i.renderbufferStorageMultisample(36161,W,35056,w.width,w.height)}else i.renderbufferStorage(36161,34041,w.width,w.height);i.framebufferRenderbuffer(36160,33306,36161,b)}else{const W=w.texture,ae=s.convert(W.format),fe=s.convert(W.type),ze=A(W.internalFormat,ae,fe);if(V){const we=Re(w);i.renderbufferStorageMultisample(36161,we,ze,w.width,w.height)}else i.renderbufferStorage(36161,ze,w.width,w.height)}i.bindRenderbuffer(36161,null)}function Pe(b,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const W=n.get(w.depthTexture).__webglTexture;if(w.depthTexture.format===vr)i.framebufferTexture2D(36160,36096,3553,W,0);else if(w.depthTexture.format===gs)i.framebufferTexture2D(36160,33306,3553,W,0);else throw new Error("Unknown depthTexture format")}function ve(b){const w=n.get(b),V=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Pe(w.__webglFramebuffer,b)}else if(V){w.__webglDepthbuffer=[];for(let W=0;W<6;W++)t.bindFramebuffer(36160,w.__webglFramebuffer[W]),w.__webglDepthbuffer[W]=i.createRenderbuffer(),Ue(w.__webglDepthbuffer[W],b,!1)}else t.bindFramebuffer(36160,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),Ue(w.__webglDepthbuffer,b,!1);t.bindFramebuffer(36160,null)}function me(b){const w=b.texture,V=n.get(b),W=n.get(w);b.addEventListener("dispose",I),W.__webglTexture=i.createTexture(),W.__version=w.version,o.memory.textures++;const ae=b.isWebGLCubeRenderTarget===!0,fe=b.isWebGLMultisampleRenderTarget===!0,ze=w.isDataTexture3D||w.isDataTexture2DArray,we=g(b)||a;if(a&&w.format===Ci&&(w.type===Fn||w.type===Bo)&&(w.format=Ot,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),ae){V.__webglFramebuffer=[];for(let C=0;C<6;C++)V.__webglFramebuffer[C]=i.createFramebuffer()}else if(V.__webglFramebuffer=i.createFramebuffer(),fe)if(a){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=i.createRenderbuffer(),i.bindRenderbuffer(36161,V.__webglColorRenderbuffer);const C=s.convert(w.format),ee=s.convert(w.type),ne=A(w.internalFormat,C,ee),ge=Re(b);i.renderbufferStorageMultisample(36161,ge,ne,b.width,b.height),t.bindFramebuffer(36160,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064,36161,V.__webglColorRenderbuffer),i.bindRenderbuffer(36161,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(V.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(ae){t.bindTexture(34067,W.__webglTexture),le(34067,w,we);for(let C=0;C<6;C++)G(V.__webglFramebuffer[C],b,36064,34069+C);S(w,we)&&E(34067,w,b.width,b.height),t.bindTexture(34067,null)}else{let C=3553;ze&&(a?C=w.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(C,W.__webglTexture),le(C,w,we),G(V.__webglFramebuffer,b,36064,C),S(w,we)&&E(3553,w,b.width,b.height),t.bindTexture(3553,null)}b.depthBuffer&&ve(b)}function Ee(b){const w=b.texture,V=g(b)||a;if(S(w,V)){const W=b.isWebGLCubeRenderTarget?34067:3553,ae=n.get(w).__webglTexture;t.bindTexture(W,ae),E(W,w,b.width,b.height),t.bindTexture(W,null)}}function Ce(b){if(b.isWebGLMultisampleRenderTarget)if(a){const w=b.width,V=b.height;let W=16384;b.depthBuffer&&(W|=256),b.stencilBuffer&&(W|=1024);const ae=n.get(b);t.bindFramebuffer(36008,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,ae.__webglFramebuffer),i.blitFramebuffer(0,0,w,V,0,0,w,V,W,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,ae.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Re(b){return a&&b.isWebGLMultisampleRenderTarget?Math.min(d,b.samples):0}function j(b){const w=o.render.frame;u.get(b)!==w&&(u.set(b,w),b.update())}let J=!1,te=!1;function pe(b,w){b&&b.isWebGLRenderTarget&&(J===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),J=!0),b=b.texture),D(b,w)}function oe(b,w){b&&b.isWebGLCubeRenderTarget&&(te===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),te=!0),b=b.texture),q(b,w)}this.allocateTextureUnit=L,this.resetTextureUnits=U,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=R,this.setTextureCube=q,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Ce,this.safeSetTexture2D=pe,this.safeSetTextureCube=oe}function Qy(i,e,t){const n=t.isWebGL2;function r(s){let o;if(s===Ds)return 5121;if(s===_m)return 32819;if(s===wm)return 32820;if(s===Mm)return 33635;if(s===vm)return 5120;if(s===xm)return 5122;if(s===No)return 5123;if(s===ym)return 5124;if(s===Co)return 5125;if(s===Fn)return 5126;if(s===Bo)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===bm)return 6406;if(s===Ci)return 6407;if(s===Ot)return 6408;if(s===Sm)return 6409;if(s===Tm)return 6410;if(s===vr)return 6402;if(s===gs)return 34041;if(s===Am)return 6403;if(s===Lm)return 36244;if(s===Cm)return 33319;if(s===Rm)return 33320;if(s===Pm)return 36248;if(s===Im)return 36249;if(s===mh||s===gh||s===vh||s===xh)if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===mh)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===gh)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===vh)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===xh)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===yh||s===_h||s===wh||s===Mh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===yh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===_h)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===wh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Mh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Dm)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===bh||s===Sh)&&(o=e.get("WEBGL_compressed_texture_etc"),o!==null)){if(s===bh)return o.COMPRESSED_RGB8_ETC2;if(s===Sh)return o.COMPRESSED_RGBA8_ETC2_EAC}if(s===Fm||s===zm||s===Nm||s===Bm||s===Om||s===Um||s===km||s===Gm||s===Hm||s===Vm||s===Wm||s===qm||s===Xm||s===Ym||s===Zm||s===Jm||s===$m||s===Qm||s===Km||s===e0||s===t0||s===n0||s===i0||s===r0||s===s0||s===o0||s===a0||s===l0)return o=e.get("WEBGL_compressed_texture_astc"),o!==null?s:null;if(s===jm)return o=e.get("EXT_texture_compression_bptc"),o!==null?s:null;if(s===hs)return n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:r}}class of extends Ct{constructor(e=[]){super(),this.cameras=e}}of.prototype.isArrayCamera=!0;class dr extends Oe{constructor(){super(),this.type="Group"}}dr.prototype.isGroup=!0;const Ky={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(a!==null&&(r=t.getPose(e.targetRaySpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ky))),c&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n);if(c.joints[v.jointName]===void 0){const m=new dr;m.matrixAutoUpdate=!1,m.visible=!1,c.joints[v.jointName]=m,c.add(m)}const g=c.joints[v.jointName];x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=x.radius),g.visible=x!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}}class e_ extends Oi{constructor(e,t){super();const n=this,r=e.state;let s=null,o=1,a=null,l="local-floor",c=null;const h=[],d=new Map,u=new Ct;u.layers.enable(1),u.viewport=new Ve;const f=new Ct;f.layers.enable(2),f.viewport=new Ve;const p=[u,f],v=new of;v.layers.enable(1),v.layers.enable(2);let x=null,g=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let L=h[U];return L===void 0&&(L=new Za,h[U]=L),L.getTargetRaySpace()},this.getControllerGrip=function(U){let L=h[U];return L===void 0&&(L=new Za,h[U]=L),L.getGripSpace()},this.getHand=function(U){let L=h[U];return L===void 0&&(L=new Za,h[U]=L),L.getHandSpace()};function m(U){const L=d.get(U.inputSource);L&&L.dispatchEvent({type:U.type,data:U.inputSource})}function S(){d.forEach(function(U,L){U.disconnect(L)}),d.clear(),x=null,g=null,r.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),H.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){l=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){s.addEventListener("select",m),s.addEventListener("selectstart",m),s.addEventListener("selectend",m),s.addEventListener("squeeze",m),s.addEventListener("squeezestart",m),s.addEventListener("squeezeend",m),s.addEventListener("end",S),s.addEventListener("inputsourceschange",E);const L=t.getContextAttributes();L.xrCompatible!==!0&&await t.makeXRCompatible();const D={antialias:L.antialias,alpha:L.alpha,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:o},F=new XRWebGLLayer(s,t,D);s.updateRenderState({baseLayer:F}),a=await s.requestReferenceSpace(l),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function E(U){const L=s.inputSources;for(let D=0;D<h.length;D++)d.set(L[D],h[D]);for(let D=0;D<U.removed.length;D++){const F=U.removed[D],R=d.get(F);R&&(R.dispatchEvent({type:"disconnected",data:F}),d.delete(F))}for(let D=0;D<U.added.length;D++){const F=U.added[D],R=d.get(F);R&&R.dispatchEvent({type:"connected",data:F})}}const A=new M,y=new M;function P(U,L,D){A.setFromMatrixPosition(L.matrixWorld),y.setFromMatrixPosition(D.matrixWorld);const F=A.distanceTo(y),R=L.projectionMatrix.elements,q=D.projectionMatrix.elements,K=R[14]/(R[10]-1),Z=R[14]/(R[10]+1),le=(R[9]+1)/R[5],re=(R[9]-1)/R[5],xe=(R[8]-1)/R[0],ye=(q[8]+1)/q[0],G=K*xe,Ue=K*ye,Pe=F/(-xe+ye),ve=Pe*-xe;L.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ve),U.translateZ(Pe),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();const me=K+Pe,Ee=Z+Pe,Ce=G-ve,Re=Ue+(F-ve),j=le*Z/Ee*me,J=re*Z/Ee*me;U.projectionMatrix.makePerspective(Ce,Re,j,J,me,Ee)}function I(U,L){L===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(L.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.getCamera=function(U){v.near=f.near=u.near=U.near,v.far=f.far=u.far=U.far,(x!==v.near||g!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),x=v.near,g=v.far);const L=U.parent,D=v.cameras;I(v,L);for(let R=0;R<D.length;R++)I(D[R],L);U.matrixWorld.copy(v.matrixWorld),U.matrix.copy(v.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);const F=U.children;for(let R=0,q=F.length;R<q;R++)F[R].updateMatrixWorld(!0);return D.length===2?P(v,u,f):v.projectionMatrix.copy(u.projectionMatrix),v};let z=null;function O(U,L){if(c=L.getViewerPose(a),c!==null){const F=c.views,R=s.renderState.baseLayer;r.bindXRFramebuffer(R.framebuffer);let q=!1;F.length!==v.cameras.length&&(v.cameras.length=0,q=!0);for(let K=0;K<F.length;K++){const Z=F[K],le=R.getViewport(Z),re=p[K];re.matrix.fromArray(Z.transform.matrix),re.projectionMatrix.fromArray(Z.projectionMatrix),re.viewport.set(le.x,le.y,le.width,le.height),K===0&&v.matrix.copy(re.matrix),q===!0&&v.cameras.push(re)}}const D=s.inputSources;for(let F=0;F<h.length;F++){const R=h[F],q=D[F];R.update(q,L,a)}z&&z(U,L)}const H=new Xd;H.setAnimationLoop(O),this.setAnimationLoop=function(U){z=U},this.dispose=function(){}}}function t_(i){function e(g,m){g.fogColor.value.copy(m.color),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function t(g,m,S,E){m.isMeshBasicMaterial?n(g,m):m.isMeshLambertMaterial?(n(g,m),l(g,m)):m.isMeshToonMaterial?(n(g,m),h(g,m)):m.isMeshPhongMaterial?(n(g,m),c(g,m)):m.isMeshStandardMaterial?(n(g,m),m.isMeshPhysicalMaterial?u(g,m):d(g,m)):m.isMeshMatcapMaterial?(n(g,m),f(g,m)):m.isMeshDepthMaterial?(n(g,m),p(g,m)):m.isMeshDistanceMaterial?(n(g,m),v(g,m)):m.isMeshNormalMaterial?(n(g,m),x(g,m)):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?o(g,m,S,E):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.specularMap&&(g.specularMap.value=m.specularMap);const S=i.get(m).envMap;if(S){g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S._needsFlipEnvMap?-1:1,g.reflectivity.value=m.reflectivity,g.refractionRatio.value=m.refractionRatio;const y=i.get(S).__maxMipLevel;y!==void 0&&(g.maxMipLevel.value=y)}m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity);let E;m.map?E=m.map:m.specularMap?E=m.specularMap:m.displacementMap?E=m.displacementMap:m.normalMap?E=m.normalMap:m.bumpMap?E=m.bumpMap:m.roughnessMap?E=m.roughnessMap:m.metalnessMap?E=m.metalnessMap:m.alphaMap?E=m.alphaMap:m.emissiveMap?E=m.emissiveMap:m.clearcoatMap?E=m.clearcoatMap:m.clearcoatNormalMap?E=m.clearcoatNormalMap:m.clearcoatRoughnessMap&&(E=m.clearcoatRoughnessMap),E!==void 0&&(E.isWebGLRenderTarget&&(E=E.texture),E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uvTransform.value.copy(E.matrix));let A;m.aoMap?A=m.aoMap:m.lightMap&&(A=m.lightMap),A!==void 0&&(A.isWebGLRenderTarget&&(A=A.texture),A.matrixAutoUpdate===!0&&A.updateMatrix(),g.uv2Transform.value.copy(A.matrix))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,S,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=E*.5,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap);let A;m.map?A=m.map:m.alphaMap&&(A=m.alphaMap),A!==void 0&&(A.matrixAutoUpdate===!0&&A.updateMatrix(),g.uvTransform.value.copy(A.matrix))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap);let S;m.map?S=m.map:m.alphaMap&&(S=m.alphaMap),S!==void 0&&(S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uvTransform.value.copy(S.matrix))}function l(g,m){m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ut&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ut&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ut&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ut&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function d(g,m){g.roughness.value=m.roughness,g.metalness.value=m.metalness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ut&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ut&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),i.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m){d(g,m),g.reflectivity.value=m.reflectivity,g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.sheen&&g.sheen.value.copy(m.sheen),m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),g.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===ut&&g.clearcoatNormalScale.value.negate()),g.transmission.value=m.transmission,m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap)}function f(g,m){m.matcap&&(g.matcap.value=m.matcap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ut&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ut&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function p(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function v(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),g.referencePosition.value.copy(m.referencePosition),g.nearDistance.value=m.nearDistance,g.farDistance.value=m.farDistance}function x(g,m){m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ut&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ut&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function n_(){const i=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return i.style.display="block",i}function We(i){i=i||{};const e=i.canvas!==void 0?i.canvas:n_(),t=i.context!==void 0?i.context:null,n=i.alpha!==void 0?i.alpha:!1,r=i.depth!==void 0?i.depth:!0,s=i.stencil!==void 0?i.stencil:!0,o=i.antialias!==void 0?i.antialias:!1,a=i.premultipliedAlpha!==void 0?i.premultipliedAlpha:!0,l=i.preserveDrawingBuffer!==void 0?i.preserveDrawingBuffer:!1,c=i.powerPreference!==void 0?i.powerPreference:"default",h=i.failIfMajorPerformanceCaveat!==void 0?i.failIfMajorPerformanceCaveat:!1;let d=null,u=null;const f=[],p=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=Ut,this.physicallyCorrectLights=!1,this.toneMapping=gr,this.toneMappingExposure=1;const v=this;let x=!1,g=0,m=0,S=null,E=-1,A=null;const y=new Ve,P=new Ve;let I=null,z=e.width,O=e.height,H=1,U=null,L=null;const D=new Ve(0,0,z,O),F=new Ve(0,0,z,O);let R=!1;const q=new ia;let K=!1,Z=!1;const le=new he,re=new M,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ye(){return S===null?H:1}let G=t;function Ue(_,B){for(let N=0;N<_.length;N++){const k=_[N],se=e.getContext(k,B);if(se!==null)return se}return null}try{const _={alpha:n,depth:r,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",ke,!1),G===null){const B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),G=Ue(B,_),G===null)throw Ue(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Pe,ve,me,Ee,Ce,Re,j,J,te,pe,oe,b,w,V,W,ae,fe,ze,we,C,ee,ne;function ge(){Pe=new Sx(G),ve=new wx(G,Pe,i),Pe.init(ve),ee=new Qy(G,Pe,ve),me=new Jy(G,Pe,ve),Ee=new Ax,Ce=new Oy,Re=new $y(G,Pe,me,Ce,ve,ee,Ee),j=new bx(v),J=new J0(G,ve),ne=new yx(G,Pe,J,ve),te=new Tx(G,J,Ee,ne),pe=new Px(G,te,J,Ee),ze=new Rx(G),W=new Mx(Ce),oe=new By(v,j,Pe,ve,ne,W),b=new t_(Ce),w=new Gy(Ce),V=new Yy(Pe,ve),fe=new xx(v,j,me,pe,a),ae=new sf(v,pe,ve),we=new _x(G,Pe,Ee,ve),C=new Ex(G,Pe,Ee,ve),Ee.programs=oe.programs,v.capabilities=ve,v.extensions=Pe,v.properties=Ce,v.renderLists=w,v.shadowMap=ae,v.state=me,v.info=Ee}ge();const X=new e_(v,G);this.xr=X,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const _=Pe.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Pe.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(_){_!==void 0&&(H=_,this.setSize(z,O,!1))},this.getSize=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),_=new $),_.set(z,O)},this.setSize=function(_,B,N){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=_,O=B,e.width=Math.floor(_*H),e.height=Math.floor(B*H),N!==!1&&(e.style.width=_+"px",e.style.height=B+"px"),this.setViewport(0,0,_,B)},this.getDrawingBufferSize=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),_=new $),_.set(z*H,O*H).floor()},this.setDrawingBufferSize=function(_,B,N){z=_,O=B,H=N,e.width=Math.floor(_*N),e.height=Math.floor(B*N),this.setViewport(0,0,_,B)},this.getCurrentViewport=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),_=new Ve),_.copy(y)},this.getViewport=function(_){return _.copy(D)},this.setViewport=function(_,B,N,k){_.isVector4?D.set(_.x,_.y,_.z,_.w):D.set(_,B,N,k),me.viewport(y.copy(D).multiplyScalar(H).floor())},this.getScissor=function(_){return _.copy(F)},this.setScissor=function(_,B,N,k){_.isVector4?F.set(_.x,_.y,_.z,_.w):F.set(_,B,N,k),me.scissor(P.copy(F).multiplyScalar(H).floor())},this.getScissorTest=function(){return R},this.setScissorTest=function(_){me.setScissorTest(R=_)},this.setOpaqueSort=function(_){U=_},this.setTransparentSort=function(_){L=_},this.getClearColor=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),_=new ce),_.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(_,B,N){let k=0;(_===void 0||_)&&(k|=16384),(B===void 0||B)&&(k|=256),(N===void 0||N)&&(k|=1024),G.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",ke,!1),w.dispose(),V.dispose(),Ce.dispose(),j.dispose(),pe.dispose(),ne.dispose(),X.dispose(),X.removeEventListener("sessionstart",Kc),X.removeEventListener("sessionend",eh),ui.stop()};function _e(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const _=Ee.autoReset,B=ae.enabled,N=ae.autoUpdate,k=ae.needsUpdate,se=ae.type;ge(),Ee.autoReset=_,ae.enabled=B,ae.autoUpdate=N,ae.needsUpdate=k,ae.type=se}function at(_){const B=_.target;B.removeEventListener("dispose",at),hi(B)}function hi(_){rt(_),Ce.remove(_)}function rt(_){const B=Ce.get(_).programs;B!==void 0&&B.forEach(function(N){oe.releaseProgram(N)})}function En(_,B){_.render(function(N){v.renderBufferImmediate(N,B)})}this.renderBufferImmediate=function(_,B){ne.initAttributes();const N=Ce.get(_);_.hasPositions&&!N.position&&(N.position=G.createBuffer()),_.hasNormals&&!N.normal&&(N.normal=G.createBuffer()),_.hasUvs&&!N.uv&&(N.uv=G.createBuffer()),_.hasColors&&!N.color&&(N.color=G.createBuffer());const k=B.getAttributes();_.hasPositions&&(G.bindBuffer(34962,N.position),G.bufferData(34962,_.positionArray,35048),ne.enableAttribute(k.position),G.vertexAttribPointer(k.position,3,5126,!1,0,0)),_.hasNormals&&(G.bindBuffer(34962,N.normal),G.bufferData(34962,_.normalArray,35048),ne.enableAttribute(k.normal),G.vertexAttribPointer(k.normal,3,5126,!1,0,0)),_.hasUvs&&(G.bindBuffer(34962,N.uv),G.bufferData(34962,_.uvArray,35048),ne.enableAttribute(k.uv),G.vertexAttribPointer(k.uv,2,5126,!1,0,0)),_.hasColors&&(G.bindBuffer(34962,N.color),G.bufferData(34962,_.colorArray,35048),ne.enableAttribute(k.color),G.vertexAttribPointer(k.color,3,5126,!1,0,0)),ne.disableUnusedAttributes(),G.drawArrays(4,0,_.count),_.count=0},this.renderBufferDirect=function(_,B,N,k,se,Fe){B===null&&(B=xe);const Me=se.isMesh&&se.matrixWorld.determinant()<0,Ae=sh(_,B,k,se);me.setMaterial(k,Me);let qe=N.index;const Se=N.attributes.position;if(qe===null){if(Se===void 0||Se.count===0)return}else if(qe.count===0)return;let Ne=1;k.wireframe===!0&&(qe=te.getWireframeAttribute(N),Ne=2),(k.morphTargets||k.morphNormals)&&ze.update(se,N,k,Ae),ne.setup(se,k,Ae,N,qe);let be,Ge=we;qe!==null&&(be=J.get(qe),Ge=C,Ge.setIndex(be));const dn=qe!==null?qe.count:Se.count,Lt=N.drawRange.start*Ne,di=N.drawRange.count*Ne,ht=Fe!==null?Fe.start*Ne:0,fi=Fe!==null?Fe.count*Ne:1/0,lt=Math.max(Lt,ht),Ma=Math.min(dn,Lt+di,ht+fi)-1,Dt=Math.max(0,Ma-lt+1);if(Dt!==0){if(se.isMesh)k.wireframe===!0?(me.setLineWidth(k.wireframeLinewidth*ye()),Ge.setMode(1)):Ge.setMode(4);else if(se.isLine){let An=k.linewidth;An===void 0&&(An=1),me.setLineWidth(An*ye()),se.isLineSegments?Ge.setMode(1):se.isLineLoop?Ge.setMode(2):Ge.setMode(3)}else se.isPoints?Ge.setMode(0):se.isSprite&&Ge.setMode(4);if(se.isInstancedMesh)Ge.renderInstances(lt,Dt,se.count);else if(N.isInstancedBufferGeometry){const An=Math.min(N.instanceCount,N._maxInstanceCount);Ge.renderInstances(lt,Dt,An)}else Ge.render(lt,Dt)}},this.compile=function(_,B){u=V.get(_),u.init(),_.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights(),_.traverse(function(N){const k=N.material;if(k)if(Array.isArray(k))for(let se=0;se<k.length;se++){const Fe=k[se];wa(Fe,_,N)}else wa(k,_,N)})};let nn=null;function Np(_){nn&&nn(_)}function Kc(){ui.stop()}function eh(){ui.start()}const ui=new Xd;ui.setAnimationLoop(Np),typeof window<"u"&&ui.setContext(window),this.setAnimationLoop=function(_){nn=_,X.setAnimationLoop(_),_===null?ui.stop():ui.start()},X.addEventListener("sessionstart",Kc),X.addEventListener("sessionend",eh),this.render=function(_,B){let N,k;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),N=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),k=arguments[3]),B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;_.autoUpdate===!0&&_.updateMatrixWorld(),B.parent===null&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(B=X.getCamera(B)),_.isScene===!0&&_.onBeforeRender(v,_,B,N||S),u=V.get(_,p.length),u.init(),p.push(u),le.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(le),Z=this.localClippingEnabled,K=W.init(this.clippingPlanes,Z,B),d=w.get(_,f.length),d.init(),f.push(d),th(_,B,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(U,L),K===!0&&W.beginShadows();const se=u.state.shadowsArray;ae.render(se,_,B),u.setupLights(),u.setupLightsView(B),K===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset(),N!==void 0&&this.setRenderTarget(N),fe.render(d,_,B,k);const Fe=d.opaque,Me=d.transparent;Fe.length>0&&nh(Fe,_,B),Me.length>0&&nh(Me,_,B),S!==null&&(Re.updateRenderTargetMipmap(S),Re.updateMultisampleRenderTarget(S)),_.isScene===!0&&_.onAfterRender(v,_,B),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1),ne.resetDefaultState(),E=-1,A=null,p.pop(),p.length>0?u=p[p.length-1]:u=null,f.pop(),f.length>0?d=f[f.length-1]:d=null};function th(_,B,N,k){if(_.visible===!1)return;if(_.layers.test(B.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(B);else if(_.isLight)u.pushLight(_),_.castShadow&&u.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||q.intersectsSprite(_)){k&&re.setFromMatrixPosition(_.matrixWorld).applyMatrix4(le);const Me=pe.update(_),Ae=_.material;Ae.visible&&d.push(_,Me,Ae,N,re.z,null)}}else if(_.isImmediateRenderObject)k&&re.setFromMatrixPosition(_.matrixWorld).applyMatrix4(le),d.push(_,null,_.material,N,re.z,null);else if((_.isMesh||_.isLine||_.isPoints)&&(_.isSkinnedMesh&&_.skeleton.frame!==Ee.render.frame&&(_.skeleton.update(),_.skeleton.frame=Ee.render.frame),!_.frustumCulled||q.intersectsObject(_))){k&&re.setFromMatrixPosition(_.matrixWorld).applyMatrix4(le);const Me=pe.update(_),Ae=_.material;if(Array.isArray(Ae)){const qe=Me.groups;for(let Se=0,Ne=qe.length;Se<Ne;Se++){const be=qe[Se],Ge=Ae[be.materialIndex];Ge&&Ge.visible&&d.push(_,Me,Ge,N,re.z,be)}}else Ae.visible&&d.push(_,Me,Ae,N,re.z,null)}}const Fe=_.children;for(let Me=0,Ae=Fe.length;Me<Ae;Me++)th(Fe[Me],B,N,k)}function nh(_,B,N){const k=B.isScene===!0?B.overrideMaterial:null;for(let se=0,Fe=_.length;se<Fe;se++){const Me=_[se],Ae=Me.object,qe=Me.geometry,Se=k===null?Me.material:k,Ne=Me.group;if(N.isArrayCamera){const be=N.cameras;for(let Ge=0,dn=be.length;Ge<dn;Ge++){const Lt=be[Ge];Ae.layers.test(Lt.layers)&&(me.viewport(y.copy(Lt.viewport)),u.setupLightsView(Lt),ih(Ae,B,Lt,qe,Se,Ne))}}else ih(Ae,B,N,qe,Se,Ne)}}function ih(_,B,N,k,se,Fe){if(_.onBeforeRender(v,B,N,k,se,Fe),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),_.isImmediateRenderObject){const Me=sh(N,B,se,_);me.setMaterial(se),ne.reset(),En(_,Me)}else v.renderBufferDirect(N,B,k,se,_,Fe);_.onAfterRender(v,B,N,k,se,Fe)}function wa(_,B,N){B.isScene!==!0&&(B=xe);const k=Ce.get(_),se=u.state.lights,Fe=u.state.shadowsArray,Me=se.state.version,Ae=oe.getParameters(_,se.state,Fe,B,N),qe=oe.getProgramCacheKey(Ae);let Se=k.programs;k.environment=_.isMeshStandardMaterial?B.environment:null,k.fog=B.fog,k.envMap=j.get(_.envMap||k.environment),Se===void 0&&(_.addEventListener("dispose",at),Se=new Map,k.programs=Se);let Ne=Se.get(qe);if(Ne!==void 0){if(k.currentProgram===Ne&&k.lightsStateVersion===Me)return rh(_,Ae),Ne}else Ae.uniforms=oe.getUniforms(_),_.onBuild(Ae,v),_.onBeforeCompile(Ae,v),Ne=oe.acquireProgram(Ae,qe),Se.set(qe,Ne),k.uniforms=Ae.uniforms;const be=k.uniforms;(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(be.clippingPlanes=W.uniform),rh(_,Ae),k.needsLights=Op(_),k.lightsStateVersion=Me,k.needsLights&&(be.ambientLightColor.value=se.state.ambient,be.lightProbe.value=se.state.probe,be.directionalLights.value=se.state.directional,be.directionalLightShadows.value=se.state.directionalShadow,be.spotLights.value=se.state.spot,be.spotLightShadows.value=se.state.spotShadow,be.rectAreaLights.value=se.state.rectArea,be.ltc_1.value=se.state.rectAreaLTC1,be.ltc_2.value=se.state.rectAreaLTC2,be.pointLights.value=se.state.point,be.pointLightShadows.value=se.state.pointShadow,be.hemisphereLights.value=se.state.hemi,be.directionalShadowMap.value=se.state.directionalShadowMap,be.directionalShadowMatrix.value=se.state.directionalShadowMatrix,be.spotShadowMap.value=se.state.spotShadowMap,be.spotShadowMatrix.value=se.state.spotShadowMatrix,be.pointShadowMap.value=se.state.pointShadowMap,be.pointShadowMatrix.value=se.state.pointShadowMatrix);const Ge=Ne.getUniforms(),dn=ti.seqWithValue(Ge.seq,be);return k.currentProgram=Ne,k.uniformsList=dn,Ne}function rh(_,B){const N=Ce.get(_);N.outputEncoding=B.outputEncoding,N.instancing=B.instancing,N.numClippingPlanes=B.numClippingPlanes,N.numIntersection=B.numClipIntersection,N.vertexAlphas=B.vertexAlphas}function sh(_,B,N,k){B.isScene!==!0&&(B=xe),Re.resetTextureUnits();const se=B.fog,Fe=N.isMeshStandardMaterial?B.environment:null,Me=S===null?v.outputEncoding:S.texture.encoding,Ae=j.get(N.envMap||Fe),qe=N.vertexColors===!0&&k.geometry&&k.geometry.attributes.color&&k.geometry.attributes.color.itemSize===4,Se=Ce.get(N),Ne=u.state.lights;if(K===!0&&(Z===!0||_!==A)){const lt=_===A&&N.id===E;W.setState(N,_,lt)}let be=!1;N.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Ne.state.version||Se.outputEncoding!==Me||k.isInstancedMesh&&Se.instancing===!1||!k.isInstancedMesh&&Se.instancing===!0||Se.envMap!==Ae||N.fog&&Se.fog!==se||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==W.numPlanes||Se.numIntersection!==W.numIntersection)||Se.vertexAlphas!==qe)&&(be=!0):(be=!0,Se.__version=N.version);let Ge=Se.currentProgram;be===!0&&(Ge=wa(N,B,k));let dn=!1,Lt=!1,di=!1;const ht=Ge.getUniforms(),fi=Se.uniforms;if(me.useProgram(Ge.program)&&(dn=!0,Lt=!0,di=!0),N.id!==E&&(E=N.id,Lt=!0),dn||A!==_){if(ht.setValue(G,"projectionMatrix",_.projectionMatrix),ve.logarithmicDepthBuffer&&ht.setValue(G,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),A!==_&&(A=_,Lt=!0,di=!0),N.isShaderMaterial||N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshStandardMaterial||N.envMap){const lt=ht.map.cameraPosition;lt!==void 0&&lt.setValue(G,re.setFromMatrixPosition(_.matrixWorld))}(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&ht.setValue(G,"isOrthographic",_.isOrthographicCamera===!0),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial||N.isShadowMaterial||N.skinning)&&ht.setValue(G,"viewMatrix",_.matrixWorldInverse)}if(N.skinning){ht.setOptional(G,k,"bindMatrix"),ht.setOptional(G,k,"bindMatrixInverse");const lt=k.skeleton;if(lt){const Ma=lt.bones;if(ve.floatVertexTextures){if(lt.boneTexture===null){let Dt=Math.sqrt(Ma.length*4);Dt=Od(Dt),Dt=Math.max(Dt,4);const An=new Float32Array(Dt*Dt*4);An.set(lt.boneMatrices);const Up=new na(An,Dt,Dt,Ot,Fn);lt.boneMatrices=An,lt.boneTexture=Up,lt.boneTextureSize=Dt}ht.setValue(G,"boneTexture",lt.boneTexture,Re),ht.setValue(G,"boneTextureSize",lt.boneTextureSize)}else ht.setOptional(G,lt,"boneMatrices")}}return(Lt||Se.receiveShadow!==k.receiveShadow)&&(Se.receiveShadow=k.receiveShadow,ht.setValue(G,"receiveShadow",k.receiveShadow)),Lt&&(ht.setValue(G,"toneMappingExposure",v.toneMappingExposure),Se.needsLights&&Bp(fi,di),se&&N.fog&&b.refreshFogUniforms(fi,se),b.refreshMaterialUniforms(fi,N,H,O),ti.upload(G,Se.uniformsList,fi,Re)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(ti.upload(G,Se.uniformsList,fi,Re),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&ht.setValue(G,"center",k.center),ht.setValue(G,"modelViewMatrix",k.modelViewMatrix),ht.setValue(G,"normalMatrix",k.normalMatrix),ht.setValue(G,"modelMatrix",k.matrixWorld),Ge}function Bp(_,B){_.ambientLightColor.needsUpdate=B,_.lightProbe.needsUpdate=B,_.directionalLights.needsUpdate=B,_.directionalLightShadows.needsUpdate=B,_.pointLights.needsUpdate=B,_.pointLightShadows.needsUpdate=B,_.spotLights.needsUpdate=B,_.spotLightShadows.needsUpdate=B,_.rectAreaLights.needsUpdate=B,_.hemisphereLights.needsUpdate=B}function Op(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return S},this.setRenderTarget=function(_,B=0,N=0){S=_,g=B,m=N,_&&Ce.get(_).__webglFramebuffer===void 0&&Re.setupRenderTarget(_);let k=null,se=!1,Fe=!1;if(_){const Me=_.texture;(Me.isDataTexture3D||Me.isDataTexture2DArray)&&(Fe=!0);const Ae=Ce.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(k=Ae[B],se=!0):_.isWebGLMultisampleRenderTarget?k=Ce.get(_).__webglMultisampledFramebuffer:k=Ae,y.copy(_.viewport),P.copy(_.scissor),I=_.scissorTest}else y.copy(D).multiplyScalar(H).floor(),P.copy(F).multiplyScalar(H).floor(),I=R;if(me.bindFramebuffer(36160,k),me.viewport(y),me.scissor(P),me.setScissorTest(I),se){const Me=Ce.get(_.texture);G.framebufferTexture2D(36160,36064,34069+B,Me.__webglTexture,N)}else if(Fe){const Me=Ce.get(_.texture),Ae=B||0;G.framebufferTextureLayer(36160,36064,Me.__webglTexture,N||0,Ae)}},this.readRenderTargetPixels=function(_,B,N,k,se,Fe,Me){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){me.bindFramebuffer(36160,Ae);try{const qe=_.texture,Se=qe.format,Ne=qe.type;if(Se!==Ot&&ee.convert(Se)!==G.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const be=Ne===Bo&&(Pe.has("EXT_color_buffer_half_float")||ve.isWebGL2&&Pe.has("EXT_color_buffer_float"));if(Ne!==Ds&&ee.convert(Ne)!==G.getParameter(35738)&&!(Ne===Fn&&(ve.isWebGL2||Pe.has("OES_texture_float")||Pe.has("WEBGL_color_buffer_float")))&&!be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G.checkFramebufferStatus(36160)===36053?B>=0&&B<=_.width-k&&N>=0&&N<=_.height-se&&G.readPixels(B,N,k,se,ee.convert(Se),ee.convert(Ne),Fe):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const qe=S!==null?Ce.get(S).__webglFramebuffer:null;me.bindFramebuffer(36160,qe)}}},this.copyFramebufferToTexture=function(_,B,N=0){const k=Math.pow(2,-N),se=Math.floor(B.image.width*k),Fe=Math.floor(B.image.height*k),Me=ee.convert(B.format);Re.setTexture2D(B,0),G.copyTexImage2D(3553,N,Me,_.x,_.y,se,Fe,0),me.unbindTexture()},this.copyTextureToTexture=function(_,B,N,k=0){const se=B.image.width,Fe=B.image.height,Me=ee.convert(N.format),Ae=ee.convert(N.type);Re.setTexture2D(N,0),G.pixelStorei(37440,N.flipY),G.pixelStorei(37441,N.premultiplyAlpha),G.pixelStorei(3317,N.unpackAlignment),B.isDataTexture?G.texSubImage2D(3553,k,_.x,_.y,se,Fe,Me,Ae,B.image.data):B.isCompressedTexture?G.compressedTexSubImage2D(3553,k,_.x,_.y,B.mipmaps[0].width,B.mipmaps[0].height,Me,B.mipmaps[0].data):G.texSubImage2D(3553,k,_.x,_.y,Me,Ae,B.image),k===0&&N.generateMipmaps&&G.generateMipmap(3553),me.unbindTexture()},this.copyTextureToTexture3D=function(_,B,N,k,se=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const{width:Fe,height:Me,data:Ae}=N.image,qe=ee.convert(k.format),Se=ee.convert(k.type);let Ne;if(k.isDataTexture3D)Re.setTexture3D(k,0),Ne=32879;else if(k.isDataTexture2DArray)Re.setTexture2DArray(k,0),Ne=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(37440,k.flipY),G.pixelStorei(37441,k.premultiplyAlpha),G.pixelStorei(3317,k.unpackAlignment);const be=G.getParameter(3314),Ge=G.getParameter(32878),dn=G.getParameter(3316),Lt=G.getParameter(3315),di=G.getParameter(32877);G.pixelStorei(3314,Fe),G.pixelStorei(32878,Me),G.pixelStorei(3316,_.min.x),G.pixelStorei(3315,_.min.y),G.pixelStorei(32877,_.min.z),G.texSubImage3D(Ne,se,B.x,B.y,B.z,_.max.x-_.min.x+1,_.max.y-_.min.y+1,_.max.z-_.min.z+1,qe,Se,Ae),G.pixelStorei(3314,be),G.pixelStorei(32878,Ge),G.pixelStorei(3316,dn),G.pixelStorei(3315,Lt),G.pixelStorei(32877,di),se===0&&k.generateMipmaps&&G.generateMipmap(Ne),me.unbindTexture()},this.initTexture=function(_){Re.setTexture2D(_,0),me.unbindTexture()},this.resetState=function(){g=0,m=0,S=null,me.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class i_ extends We{}i_.prototype.isWebGL1Renderer=!0;class ra{constructor(e,t=25e-5){this.name="",this.color=new ce(e),this.density=t}clone(){return new ra(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}ra.prototype.isFogExp2=!0;class zr extends Oe{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}}zr.prototype.isScene=!0;class li{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vs,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=$t(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$t()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new li(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$t()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}li.prototype.isInterleavedBuffer=!0;const st=new M;class Sr{constructor(e,t,n,r){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)st.x=this.getX(t),st.y=this.getY(t),st.z=this.getZ(t),st.applyMatrix4(e),this.setXYZ(t,st.x,st.y,st.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)st.x=this.getX(t),st.y=this.getY(t),st.z=this.getZ(t),st.applyNormalMatrix(e),this.setXYZ(t,st.x,st.y,st.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)st.x=this.getX(t),st.y=this.getY(t),st.z=this.getZ(t),st.transformDirection(e),this.setXYZ(t,st.x,st.y,st.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new De(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Sr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}Sr.prototype.isInterleavedBufferAttribute=!0;class af extends xt{constructor(e){super(),this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}}af.prototype.isSpriteMaterial=!0;let Qi;const Xr=new M,Ki=new M,er=new M,tr=new $,Yr=new $,lf=new he,so=new M,jr=new M,oo=new M,Qh=new $,Ja=new $,Kh=new $;class r_ extends Oe{constructor(e){if(super(),this.type="Sprite",Qi===void 0){Qi=new Be;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new li(t,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new Sr(n,3,0,!1)),Qi.setAttribute("uv",new Sr(n,2,3,!1))}this.geometry=Qi,this.material=e!==void 0?e:new af,this.center=new $(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),lf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-er.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;ao(so.set(-.5,-.5,0),er,o,Ki,r,s),ao(jr.set(.5,-.5,0),er,o,Ki,r,s),ao(oo.set(.5,.5,0),er,o,Ki,r,s),Qh.set(0,0),Ja.set(1,0),Kh.set(1,1);let a=e.ray.intersectTriangle(so,jr,oo,!1,Xr);if(a===null&&(ao(jr.set(-.5,.5,0),er,o,Ki,r,s),Ja.set(0,1),a=e.ray.intersectTriangle(so,oo,jr,!1,Xr),a===null))return;const l=e.ray.origin.distanceTo(Xr);l<e.near||l>e.far||t.push({distance:l,point:Xr.clone(),uv:ct.getUV(Xr,so,jr,oo,Qh,Ja,Kh,new $),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}r_.prototype.isSprite=!0;function ao(i,e,t,n,r,s){tr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Yr.x=s*tr.x-r*tr.y,Yr.y=r*tr.x+s*tr.y):Yr.copy(tr),i.copy(e),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(lf)}const eu=new M,tu=new Ve,nu=new Ve,s_=new M,iu=new he;class vc extends tt{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new he,this.bindMatrixInverse=new he}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ve,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){const n=this.skeleton,r=this.geometry;tu.fromBufferAttribute(r.attributes.skinIndex,e),nu.fromBufferAttribute(r.attributes.skinWeight,e),eu.fromBufferAttribute(r.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=nu.getComponent(s);if(o!==0){const a=tu.getComponent(s);iu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(s_.copy(eu).applyMatrix4(iu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}vc.prototype.isSkinnedMesh=!0;class cf extends Oe{constructor(){super(),this.type="Bone"}}cf.prototype.isBone=!0;const ru=new he,o_=new he;class xc{constructor(e=[],t=[]){this.uuid=$t(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new he;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:o_;ru.multiplyMatrices(a,t[s]),ru.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new xc(this.bones,this.boneInverses)}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new cf),this.bones.push(o),this.boneInverses.push(new he().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}const su=new he,ou=new he,lo=[],Zr=new tt;class hf extends tt{constructor(e,t,n){super(e,t),this.instanceMatrix=new De(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0)for(let s=0;s<r;s++){this.getMatrixAt(s,su),ou.multiplyMatrices(n,su),Zr.matrixWorld=ou,Zr.raycast(e,lo);for(let o=0,a=lo.length;o<a;o++){const l=lo[o];l.instanceId=s,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new De(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}hf.prototype.isInstancedMesh=!0;class Fs extends xt{constructor(e){super(),this.type="LineBasicMaterial",this.color=new ce(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}}Fs.prototype.isLineBasicMaterial=!0;const au=new M,lu=new M,cu=new he,$a=new Dr,co=new Ir;class yc extends Oe{constructor(e=new Be,t=new Fs){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)au.fromBufferAttribute(t,r-1),lu.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=au.distanceTo(lu);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),co.radius+=s,e.ray.intersectsSphere(co)===!1)return;cu.copy(r).invert(),$a.copy(e.ray).applyMatrix4(cu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new M,h=new M,d=new M,u=new M,f=this.isLineSegments?2:1;if(n.isBufferGeometry){const p=n.index,x=n.attributes.position;if(p!==null){const g=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let S=g,E=m-1;S<E;S+=f){const A=p.getX(S),y=p.getX(S+1);if(c.fromBufferAttribute(x,A),h.fromBufferAttribute(x,y),$a.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);const I=e.ray.origin.distanceTo(u);I<e.near||I>e.far||t.push({distance:I,point:d.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{const g=Math.max(0,o.start),m=Math.min(x.count,o.start+o.count);for(let S=g,E=m-1;S<E;S+=f){if(c.fromBufferAttribute(x,S),h.fromBufferAttribute(x,S+1),$a.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);const y=e.ray.origin.distanceTo(u);y<e.near||y>e.far||t.push({distance:y,point:d.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}yc.prototype.isLine=!0;const hu=new M,uu=new M;class _c extends yc{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)hu.fromBufferAttribute(t,r),uu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+hu.distanceTo(uu);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}_c.prototype.isLineSegments=!0;class a_ extends yc{constructor(e,t){super(e,t),this.type="LineLoop"}}a_.prototype.isLineLoop=!0;class uf extends xt{constructor(e){super(),this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}}uf.prototype.isPointsMaterial=!0;const du=new he,Fl=new Dr,ho=new Ir,uo=new M;class df extends Oe{constructor(e=new Be,t=new uf){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ho.radius+=s,e.ray.intersectsSphere(ho)===!1)return;du.copy(r).invert(),Fl.copy(e.ray).applyMatrix4(du);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a;if(n.isBufferGeometry){const c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,v=f;p<v;p++){const x=c.getX(p);uo.fromBufferAttribute(d,x),fu(uo,x,l,r,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,v=f;p<v;p++)uo.fromBufferAttribute(d,p),fu(uo,p,l,r,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}df.prototype.isPoints=!0;function fu(i,e,t,n,r,s,o){const a=Fl.distanceSqToPoint(i);if(a<t){const l=new M;Fl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class l_ extends bt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.format=a!==void 0?a:Ci,this.minFilter=o!==void 0?o:Xt,this.magFilter=s!==void 0?s:Xt,this.generateMipmaps=!1;const h=this;function d(){h.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}l_.prototype.isVideoTexture=!0;class c_ extends bt{constructor(e,t,n,r,s,o,a,l,c,h,d,u){super(null,o,a,l,c,h,r,s,d,u),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}c_.prototype.isCompressedTexture=!0;class h_ extends bt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.needsUpdate=!0}}h_.prototype.isCanvasTexture=!0;class u_ extends bt{constructor(e,t,n,r,s,o,a,l,c,h){if(h=h!==void 0?h:vr,h!==vr&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vr&&(n=No),n===void 0&&h===gs&&(n=hs),super(null,r,s,o,a,l,h,n,c),this.image={width:e,height:t},this.magFilter=a!==void 0?a:wt,this.minFilter=l!==void 0?l:wt,this.flipY=!1,this.generateMipmaps=!1}}u_.prototype.isDepthTexture=!0;const d_={triangulate:function(i,e,t){t=t||2;const n=e&&e.length,r=n?e[0]*t:i.length;let s=ff(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,d,u,f;if(n&&(s=v_(i,e,s,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let p=t;p<r;p+=t)d=i[p],u=i[p+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?1/f:0}return ys(s,o,t,a,l,f),o}};function ff(i,e,t,n,r){let s,o;if(r===L_(i,e,t,n)>0)for(s=e;s<t;s+=n)o=pu(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=pu(s,i[s],i[s+1],o);return o&&sa(o,o.next)&&(ws(o),o=o.next),o}function ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(sa(t,t.next)||et(t.prev,t,t.next)===0)){if(ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ys(i,e,t,n,r,s,o){if(!i)return;!o&&s&&M_(i,n,r,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?p_(i,n,r,s):f_(i)){e.push(l.i/t),e.push(i.i/t),e.push(c.i/t),ws(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=m_(ri(i),e,t),ys(i,e,t,n,r,s,2)):o===2&&g_(i,e,t,n,r,s):ys(ri(i),e,t,n,r,s,1);break}}}function f_(i){const e=i.prev,t=i,n=i.next;if(et(e,t,n)>=0)return!1;let r=i.next.next;for(;r!==i.prev;){if(fr(e.x,e.y,t.x,t.y,n.x,n.y,r.x,r.y)&&et(r.prev,r,r.next)>=0)return!1;r=r.next}return!0}function p_(i,e,t,n){const r=i.prev,s=i,o=i.next;if(et(r,s,o)>=0)return!1;const a=r.x<s.x?r.x<o.x?r.x:o.x:s.x<o.x?s.x:o.x,l=r.y<s.y?r.y<o.y?r.y:o.y:s.y<o.y?s.y:o.y,c=r.x>s.x?r.x>o.x?r.x:o.x:s.x>o.x?s.x:o.x,h=r.y>s.y?r.y>o.y?r.y:o.y:s.y>o.y?s.y:o.y,d=zl(a,l,e,t,n),u=zl(c,h,e,t,n);let f=i.prevZ,p=i.nextZ;for(;f&&f.z>=d&&p&&p.z<=u;){if(f!==i.prev&&f!==i.next&&fr(r.x,r.y,s.x,s.y,o.x,o.y,f.x,f.y)&&et(f.prev,f,f.next)>=0||(f=f.prevZ,p!==i.prev&&p!==i.next&&fr(r.x,r.y,s.x,s.y,o.x,o.y,p.x,p.y)&&et(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;f&&f.z>=d;){if(f!==i.prev&&f!==i.next&&fr(r.x,r.y,s.x,s.y,o.x,o.y,f.x,f.y)&&et(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;p&&p.z<=u;){if(p!==i.prev&&p!==i.next&&fr(r.x,r.y,s.x,s.y,o.x,o.y,p.x,p.y)&&et(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function m_(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!sa(r,s)&&pf(r,n,n.next,s)&&_s(r,s)&&_s(s,r)&&(e.push(r.i/t),e.push(n.i/t),e.push(s.i/t),ws(n),ws(n.next),n=i=s),n=n.next}while(n!==i);return ri(n)}function g_(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T_(o,a)){let l=mf(o,a);o=ri(o,o.next),l=ri(l,l.next),ys(o,e,t,n,r,s),ys(l,e,t,n,r,s);return}a=a.next}o=o.next}while(o!==i)}function v_(i,e,t,n){const r=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=ff(i,a,l,n,!1),c===c.next&&(c.steiner=!0),r.push(S_(c));for(r.sort(x_),s=0;s<r.length;s++)y_(r[s],t),t=ri(t,t.next);return t}function x_(i,e){return i.x-e.x}function y_(i,e){if(e=__(i,e),e){const t=mf(e,i);ri(e,e.next),ri(t,t.next)}}function __(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s){if(s=u,u===n){if(r===t.y)return t;if(r===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(n===s)return o;const a=o,l=o.x,c=o.y;let h=1/0,d;t=o;do n>=t.x&&t.x>=l&&n!==t.x&&fr(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)&&(d=Math.abs(r-t.y)/(n-t.x),_s(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&w_(o,t)))&&(o=t,h=d)),t=t.next;while(t!==a);return o}function w_(i,e){return et(i.prev,i,e.prev)<0&&et(e.next,i,i.next)<0}function M_(i,e,t,n){let r=i;do r.z===null&&(r.z=zl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,b_(r)}function b_(i){let e,t,n,r,s,o,a,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(o>1);return i}function zl(i,e,t,n,r){return i=32767*(i-t)*r,e=32767*(e-n)*r,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function S_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fr(i,e,t,n,r,s,o,a){return(r-o)*(e-a)-(i-o)*(s-a)>=0&&(i-o)*(n-a)-(t-o)*(e-a)>=0&&(t-o)*(s-a)-(r-o)*(n-a)>=0}function T_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!E_(i,e)&&(_s(i,e)&&_s(e,i)&&A_(i,e)&&(et(i.prev,i,e.prev)||et(i,e.prev,e))||sa(i,e)&&et(i.prev,i,i.next)>0&&et(e.prev,e,e.next)>0)}function et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function sa(i,e){return i.x===e.x&&i.y===e.y}function pf(i,e,t,n){const r=po(et(i,e,t)),s=po(et(i,e,n)),o=po(et(t,n,i)),a=po(et(t,n,e));return!!(r!==s&&o!==a||r===0&&fo(i,t,e)||s===0&&fo(i,n,e)||o===0&&fo(t,i,n)||a===0&&fo(t,e,n))}function fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function po(i){return i>0?1:i<0?-1:0}function E_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _s(i,e){return et(i.prev,i,i.next)<0?et(i,e,i.next)>=0&&et(i,i.prev,e)>=0:et(i,e,i.prev)<0||et(i,i.next,e)<0}function A_(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mf(i,e){const t=new Nl(i.i,i.x,i.y),n=new Nl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function pu(i,e,t,n){const r=new Nl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function L_(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class ni{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return ni.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];mu(e),gu(n,e);let o=e.length;t.forEach(mu);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,gu(n,t[l]);const a=d_.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function mu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class oa extends Be{constructor(e,t){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Ye(r,3)),this.setAttribute("uv",new Ye(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1;let d=t.depth!==void 0?t.depth:100,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:6,p=t.bevelSize!==void 0?t.bevelSize:f-2,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:C_;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),d=t.amount);let S,E=!1,A,y,P,I;g&&(S=g.getSpacedPoints(h),E=!0,u=!1,A=g.computeFrenetFrames(h,!1),y=new M,P=new M,I=new M),u||(x=0,f=0,p=0,v=0);const z=a.extractPoints(c);let O=z.shape;const H=z.holes;if(!ni.isClockWise(O)){O=O.reverse();for(let j=0,J=H.length;j<J;j++){const te=H[j];ni.isClockWise(te)&&(H[j]=te.reverse())}}const L=ni.triangulateShape(O,H),D=O;for(let j=0,J=H.length;j<J;j++){const te=H[j];O=O.concat(te)}function F(j,J,te){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().multiplyScalar(te).add(j)}const R=O.length,q=L.length;function K(j,J,te){let pe,oe,b;const w=j.x-J.x,V=j.y-J.y,W=te.x-j.x,ae=te.y-j.y,fe=w*w+V*V,ze=w*ae-V*W;if(Math.abs(ze)>Number.EPSILON){const we=Math.sqrt(fe),C=Math.sqrt(W*W+ae*ae),ee=J.x-V/we,ne=J.y+w/we,ge=te.x-ae/C,X=te.y+W/C,_e=((ge-ee)*ae-(X-ne)*W)/(w*ae-V*W);pe=ee+w*_e-j.x,oe=ne+V*_e-j.y;const ke=pe*pe+oe*oe;if(ke<=2)return new $(pe,oe);b=Math.sqrt(ke/2)}else{let we=!1;w>Number.EPSILON?W>Number.EPSILON&&(we=!0):w<-Number.EPSILON?W<-Number.EPSILON&&(we=!0):Math.sign(V)===Math.sign(ae)&&(we=!0),we?(pe=-V,oe=w,b=Math.sqrt(fe)):(pe=w,oe=V,b=Math.sqrt(fe/2))}return new $(pe/b,oe/b)}const Z=[];for(let j=0,J=D.length,te=J-1,pe=j+1;j<J;j++,te++,pe++)te===J&&(te=0),pe===J&&(pe=0),Z[j]=K(D[j],D[te],D[pe]);const le=[];let re,xe=Z.concat();for(let j=0,J=H.length;j<J;j++){const te=H[j];re=[];for(let pe=0,oe=te.length,b=oe-1,w=pe+1;pe<oe;pe++,b++,w++)b===oe&&(b=0),w===oe&&(w=0),re[pe]=K(te[pe],te[b],te[w]);le.push(re),xe=xe.concat(re)}for(let j=0;j<x;j++){const J=j/x,te=f*Math.cos(J*Math.PI/2),pe=p*Math.sin(J*Math.PI/2)+v;for(let oe=0,b=D.length;oe<b;oe++){const w=F(D[oe],Z[oe],pe);ve(w.x,w.y,-te)}for(let oe=0,b=H.length;oe<b;oe++){const w=H[oe];re=le[oe];for(let V=0,W=w.length;V<W;V++){const ae=F(w[V],re[V],pe);ve(ae.x,ae.y,-te)}}}const ye=p+v;for(let j=0;j<R;j++){const J=u?F(O[j],xe[j],ye):O[j];E?(P.copy(A.normals[0]).multiplyScalar(J.x),y.copy(A.binormals[0]).multiplyScalar(J.y),I.copy(S[0]).add(P).add(y),ve(I.x,I.y,I.z)):ve(J.x,J.y,0)}for(let j=1;j<=h;j++)for(let J=0;J<R;J++){const te=u?F(O[J],xe[J],ye):O[J];E?(P.copy(A.normals[j]).multiplyScalar(te.x),y.copy(A.binormals[j]).multiplyScalar(te.y),I.copy(S[j]).add(P).add(y),ve(I.x,I.y,I.z)):ve(te.x,te.y,d/h*j)}for(let j=x-1;j>=0;j--){const J=j/x,te=f*Math.cos(J*Math.PI/2),pe=p*Math.sin(J*Math.PI/2)+v;for(let oe=0,b=D.length;oe<b;oe++){const w=F(D[oe],Z[oe],pe);ve(w.x,w.y,d+te)}for(let oe=0,b=H.length;oe<b;oe++){const w=H[oe];re=le[oe];for(let V=0,W=w.length;V<W;V++){const ae=F(w[V],re[V],pe);E?ve(ae.x,ae.y+S[h-1].y,S[h-1].x+te):ve(ae.x,ae.y,d+te)}}}G(),Ue();function G(){const j=r.length/3;if(u){let J=0,te=R*J;for(let pe=0;pe<q;pe++){const oe=L[pe];me(oe[2]+te,oe[1]+te,oe[0]+te)}J=h+x*2,te=R*J;for(let pe=0;pe<q;pe++){const oe=L[pe];me(oe[0]+te,oe[1]+te,oe[2]+te)}}else{for(let J=0;J<q;J++){const te=L[J];me(te[2],te[1],te[0])}for(let J=0;J<q;J++){const te=L[J];me(te[0]+R*h,te[1]+R*h,te[2]+R*h)}}n.addGroup(j,r.length/3-j,0)}function Ue(){const j=r.length/3;let J=0;Pe(D,J),J+=D.length;for(let te=0,pe=H.length;te<pe;te++){const oe=H[te];Pe(oe,J),J+=oe.length}n.addGroup(j,r.length/3-j,1)}function Pe(j,J){let te=j.length;for(;--te>=0;){const pe=te;let oe=te-1;oe<0&&(oe=j.length-1);for(let b=0,w=h+x*2;b<w;b++){const V=R*b,W=R*(b+1),ae=J+pe+V,fe=J+oe+V,ze=J+oe+W,we=J+pe+W;Ee(ae,fe,ze,we)}}}function ve(j,J,te){l.push(j),l.push(J),l.push(te)}function me(j,J,te){Ce(j),Ce(J),Ce(te);const pe=r.length/3,oe=m.generateTopUV(n,r,pe-3,pe-2,pe-1);Re(oe[0]),Re(oe[1]),Re(oe[2])}function Ee(j,J,te,pe){Ce(j),Ce(J),Ce(pe),Ce(J),Ce(te),Ce(pe);const oe=r.length/3,b=m.generateSideWallUV(n,r,oe-6,oe-3,oe-2,oe-1);Re(b[0]),Re(b[1]),Re(b[3]),Re(b[1]),Re(b[2]),Re(b[3])}function Ce(j){r.push(l[j*3+0]),r.push(l[j*3+1]),r.push(l[j*3+2])}function Re(j){s.push(j.x),s.push(j.y)}}}toJSON(){const e=Be.prototype.toJSON.call(this),t=this.parameters.shapes,n=this.parameters.options;return R_(t,n,e)}}const C_={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new $(s,o),new $(a,l),new $(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[r*3],f=e[r*3+1],p=e[r*3+2],v=e[s*3],x=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<.01?[new $(o,1-l),new $(c,1-d),new $(u,1-p),new $(v,1-g)]:[new $(a,1-l),new $(h,1-d),new $(f,1-p),new $(x,1-g)]}};function R_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class P_ extends Be{constructor(e,t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(s,3)),this.setAttribute("uv",new Ye(o,2));function c(h){const d=r.length/3,u=h.extractPoints(t);let f=u.shape;const p=u.holes;ni.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=p.length;x<g;x++){const m=p[x];ni.isClockWise(m)===!0&&(p[x]=m.reverse())}const v=ni.triangulateShape(f,p);for(let x=0,g=p.length;x<g;x++){const m=p[x];f=f.concat(m)}for(let x=0,g=f.length;x<g;x++){const m=f[x];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let x=0,g=v.length;x<g;x++){const m=v[x],S=m[0]+d,E=m[1]+d,A=m[2]+d;n.push(S,E,A),l+=3}}}toJSON(){const e=Be.prototype.toJSON.call(this),t=this.parameters.shapes;return I_(t,e)}}function I_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class gf extends Be{constructor(e=1,t=8,n=6,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new M,u=new M,f=[],p=[],v=[],x=[];for(let g=0;g<=n;g++){const m=[],S=g/n;let E=0;g==0&&o==0?E=.5/t:g==n&&l==Math.PI&&(E=-.5/t);for(let A=0;A<=t;A++){const y=A/t;d.x=-e*Math.cos(r+y*s)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(r+y*s)*Math.sin(o+S*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),x.push(y+E,1-S),m.push(c++)}h.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){const S=h[g][m+1],E=h[g][m],A=h[g+1][m],y=h[g+1][m+1];(g!==0||o>0)&&f.push(S,E,y),(g!==n-1||l<Math.PI)&&f.push(E,A,y)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(x,2))}}class D_ extends Be{constructor(e=1,t=.4,n=8,r=6,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new M,d=new M,u=new M;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){const v=p/r*s,x=f/n*Math.PI*2;d.x=(e+t*Math.cos(x))*Math.cos(v),d.y=(e+t*Math.cos(x))*Math.sin(v),d.z=t*Math.sin(x),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){const v=(r+1)*f+p-1,x=(r+1)*(f-1)+p-1,g=(r+1)*(f-1)+p,m=(r+1)*f+p;o.push(v,x,m),o.push(x,g,m)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}}class F_ extends xt{constructor(e){super(),this.type="ShadowMaterial",this.color=new ce(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}}F_.prototype.isShadowMaterial=!0;class aa extends Qt{constructor(e){super(e),this.type="RawShaderMaterial"}}aa.prototype.isRawShaderMaterial=!0;class Nr extends xt{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this}}Nr.prototype.isMeshStandardMaterial=!0;class z_ extends Nr{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=Nt(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new ce).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this}}z_.prototype.isMeshPhysicalMaterial=!0;class N_ extends xt{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new ce(16777215),this.specular=new ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}N_.prototype.isMeshPhongMaterial=!0;class B_ extends xt{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}B_.prototype.isMeshToonMaterial=!0;class O_ extends xt{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}O_.prototype.isMeshNormalMaterial=!0;class U_ extends xt{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}U_.prototype.isMeshLambertMaterial=!0;class k_ extends xt{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ce(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}k_.prototype.isMeshMatcapMaterial=!0;class G_ extends Fs{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}G_.prototype.isLineDashedMaterial=!0;const $e={arraySlice:function(i,e,t){return $e.isTypedArray(i)?new i.constructor(i.subarray(e,t!==void 0?t:i.length)):i.slice(e,t)},convertArray:function(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)},isTypedArray:function(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)},getKeyframeOrder:function(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n},sortedArray:function(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r},flattenJSON:function(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)},subclip:function(i,e,t,n,r=30){const s=i.clone();s.name=e;const o=[];for(let l=0;l<s.tracks.length;++l){const c=s.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*r;if(!(p<t||p>=n)){d.push(c.times[f]);for(let v=0;v<h;++v)u.push(c.values[f*h+v])}}d.length!==0&&(c.times=$e.convertArray(d,c.times.constructor),c.values=$e.convertArray(u,c.values.constructor),o.push(c))}s.tracks=o;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s},makeClipAdditive:function(i,e=0,t=i,n=30){n<=0&&(n=30);const r=t.tracks.length,s=e/n;for(let o=0;o<r;++o){const a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=i.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0;const d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);const p=a.times.length-1;let v;if(s<=a.times[0]){const g=h,m=d-h;v=$e.arraySlice(a.values,g,m)}else if(s>=a.times[p]){const g=p*d+h,m=g+d-h;v=$e.arraySlice(a.values,g,m)}else{const g=a.createInterpolant(),m=h,S=d-h;g.evaluate(s),v=$e.arraySlice(g.resultBuffer,m,S)}l==="quaternion"&&new Xe().fromArray(v).normalize().conjugate().toArray(v);const x=c.times.length;for(let g=0;g<x;++g){const m=g*f+u;if(l==="quaternion")Xe.multiplyQuaternionsFlat(c.values,m,v,0,c.values,m);else{const S=f-u*2;for(let E=0;E<S;++E)c.values[m+E]-=v[E]}}}return i.blendMode=Dd,i}};class si{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,s)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,r);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,r);if(r===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,s,e)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}si.prototype.beforeStart_=si.prototype.copySampleValue_;si.prototype.afterEnd_=si.prototype.copySampleValue_;class H_ extends si{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hr,endingEnd:hr}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ur:s=e,a=2*t-n;break;case ko:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ur:o=e,l=2*n-t;break;case ko:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),v=p*p,x=v*p,g=-u*x+2*u*v-u*p,m=(1+u)*x+(-1.5-2*u)*v+(-.5+u)*p+1,S=(-1-f)*x+(1.5+f)*v+.5*p,E=f*x-f*v;for(let A=0;A!==a;++A)s[A]=g*o[h+A]+m*o[c+A]+S*o[l+A]+E*o[d+A];return s}}class vf extends si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}}class V_ extends si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Sn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$e.convertArray(t,this.TimeBufferType),this.values=$e.convertArray(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$e.convertArray(e.times,Array),values:$e.convertArray(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new V_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new H_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=$e.arraySlice(n,s,o),this.values=$e.arraySlice(this.values,s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&$e.isTypedArray(r))for(let a=0,l=r.length;a!==l;++a){const c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=$e.arraySlice(this.times),t=$e.arraySlice(this.values),n=this.getValueSize(),r=this.getInterpolation()===ba,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{const d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){const v=t[d+p];if(v!==t[u+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=$e.arraySlice(e,0,o),this.values=$e.arraySlice(t,0,o*n)):(this.times=e,this.values=t),this}clone(){const e=$e.arraySlice(this.times,0),t=$e.arraySlice(this.values,0),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Uo;class Br extends Sn{}Br.prototype.ValueTypeName="bool";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Oo;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;class xf extends Sn{}xf.prototype.ValueTypeName="color";class Go extends Sn{}Go.prototype.ValueTypeName="number";class W_ extends si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Xe.slerpFlat(s,0,o,c-a,o,c,l);return s}}class zs extends Sn{InterpolantFactoryMethodLinear(e){return new W_(this.times,this.values,this.getValueSize(),e)}}zs.prototype.ValueTypeName="quaternion";zs.prototype.DefaultInterpolation=Uo;zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Or extends Sn{}Or.prototype.ValueTypeName="string";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Oo;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class Ho extends Sn{}Ho.prototype.ValueTypeName="vector";class vu{constructor(e,t=-1,n,r=lc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=$t(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(X_(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Sn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=$e.getKeyframeOrder(l);l=$e.sortedArray(l,1,h),c=$e.sortedArray(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Go(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const d=h[1];let u=r[d];u||(r[d]=u=[]),u.push(c)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,p,v){if(f.length!==0){const x=[],g=[];$e.flattenJSON(f,x,g,p),x.length!==0&&v.push(new d(u,x,g))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let v=0;v<u[p].morphTargets.length;v++)f[u[p].morphTargets[v]]=-1;for(const v in f){const x=[],g=[];for(let m=0;m!==u[p].morphTargets.length;++m){const S=u[p];x.push(S.time),g.push(S.morphTarget===v?1:0)}r.push(new Go(".morphTargetInfluence["+v+"]",x,g))}l=f.length*o}else{const f=".bones["+t[d].name+"]";n(Ho,f+".position",u,"pos",r),n(zs,f+".quaternion",u,"rot",r),n(Ho,f+".scale",u,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function q_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Go;case"vector":case"vector2":case"vector3":case"vector4":return Ho;case"color":return xf;case"quaternion":return zs;case"bool":case"boolean":return Br;case"string":return Or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function X_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=q_(i.type);if(i.times===void 0){const t=[],n=[];$e.flattenJSON(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Tr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Y_{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const j_=new Y_;class ci{constructor(e){this.manager=e!==void 0?e:j_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const an={};class Z_ extends ci{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Tr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;if(an[e]!==void 0){an[e].push({onLoad:t,onProgress:n,onError:r});return}const a=/^data:(.*?)(;base64)?,(.*)$/,l=e.match(a);let c;if(l){const h=l[1],d=!!l[2];let u=l[3];u=decodeURIComponent(u),d&&(u=atob(u));try{let f;const p=(this.responseType||"").toLowerCase();switch(p){case"arraybuffer":case"blob":const v=new Uint8Array(u.length);for(let g=0;g<u.length;g++)v[g]=u.charCodeAt(g);p==="blob"?f=new Blob([v.buffer],{type:h}):f=v.buffer;break;case"document":f=new DOMParser().parseFromString(u,h);break;case"json":f=JSON.parse(u);break;default:f=u;break}setTimeout(function(){t&&t(f),s.manager.itemEnd(e)},0)}catch(f){setTimeout(function(){r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)},0)}}else{an[e]=[],an[e].push({onLoad:t,onProgress:n,onError:r}),c=new XMLHttpRequest,c.open("GET",e,!0),c.addEventListener("load",function(h){const d=this.response,u=an[e];if(delete an[e],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),Tr.add(e,d);for(let f=0,p=u.length;f<p;f++){const v=u[f];v.onLoad&&v.onLoad(d)}s.manager.itemEnd(e)}else{for(let f=0,p=u.length;f<p;f++){const v=u[f];v.onError&&v.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)}},!1),c.addEventListener("progress",function(h){const d=an[e];for(let u=0,f=d.length;u<f;u++){const p=d[u];p.onProgress&&p.onProgress(h)}},!1),c.addEventListener("error",function(h){const d=an[e];delete an[e];for(let u=0,f=d.length;u<f;u++){const p=d[u];p.onError&&p.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),c.addEventListener("abort",function(h){const d=an[e];delete an[e];for(let u=0,f=d.length;u<f;u++){const p=d[u];p.onError&&p.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),this.responseType!==void 0&&(c.responseType=this.responseType),this.withCredentials!==void 0&&(c.withCredentials=this.withCredentials),c.overrideMimeType&&c.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(const h in this.requestHeader)c.setRequestHeader(h,this.requestHeader[h]);c.send(null)}return s.manager.itemStart(e),c}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class yf extends ci{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Tr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=document.createElementNS("http://www.w3.org/1999/xhtml","img");function l(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1),Tr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class J_ extends ci{constructor(e){super(e)}load(e,t,n,r){const s=new ta,o=new yf(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,r)}for(let c=0;c<e.length;++c)l(c);return s}}class $_ extends ci{constructor(e){super(e)}load(e,t,n,r){const s=new bt,o=new yf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a;const l=e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0;s.format=l?Ci:Ot,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Kt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const h=n[r],u=n[r+1]-h,f=(o-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new $:new M);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new M,r=[],s=[],o=[],a=new M,l=new he;for(let f=0;f<=e;f++){const p=f/e;r[f]=this.getTangentAt(p,new M),r[f].normalize()}s[0]=new M,o[0]=new M;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Nt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Nt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class la extends Kt{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new $,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}la.prototype.isEllipseCurve=!0;class _f extends la{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.type="ArcCurve"}}_f.prototype.isArcCurve=!0;function wc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,r(o,a,u,f)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const mo=new M,Qa=new wc,Ka=new wc,el=new wc;class kt extends Kt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(mo.subVectors(r[0],r[1]).add(r[0]),c=mo);const d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(mo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Qa.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,x),Ka.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,x),el.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,x)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ka.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),el.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Qa.calc(l),Ka.calc(l),el.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new M().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}kt.prototype.isCatmullRomCurve3=!0;function xu(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Q_(i,e){const t=1-i;return t*t*e}function K_(i,e){return 2*(1-i)*i*e}function ew(i,e){return i*i*e}function fs(i,e,t,n){return Q_(i,e)+K_(i,t)+ew(i,n)}function tw(i,e){const t=1-i;return t*t*t*e}function nw(i,e){const t=1-i;return 3*t*t*i*e}function iw(i,e){return 3*(1-i)*i*i*e}function rw(i,e){return i*i*i*e}function ps(i,e,t,n,r){return tw(i,e)+nw(i,t)+iw(i,n)+rw(i,r)}class Mc extends Kt{constructor(e=new $,t=new $,n=new $,r=new $){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new $){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ps(e,r.x,s.x,o.x,a.x),ps(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Mc.prototype.isCubicBezierCurve=!0;class wf extends Kt{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ps(e,r.x,s.x,o.x,a.x),ps(e,r.y,s.y,o.y,a.y),ps(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}wf.prototype.isCubicBezierCurve3=!0;class ca extends Kt{constructor(e=new $,t=new $){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new $;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}ca.prototype.isLineCurve=!0;class Bl extends Kt{constructor(e=new M,t=new M){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new M){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bc extends Kt{constructor(e=new $,t=new $,n=new $){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fs(e,r.x,s.x,o.x),fs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}bc.prototype.isQuadraticBezierCurve=!0;class Sc extends Kt{constructor(e=new M,t=new M,n=new M){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fs(e,r.x,s.x,o.x),fs(e,r.y,s.y,o.y),fs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Sc.prototype.isQuadraticBezierCurve3=!0;class Tc extends Kt{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new $){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(xu(a,l.x,c.x,h.x,d.x),xu(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new $().fromArray(r))}return this}}Tc.prototype.isSplineCurve=!0;var sw=Object.freeze({__proto__:null,ArcCurve:_f,CatmullRomCurve3:kt,CubicBezierCurve:Mc,CubicBezierCurve3:wf,EllipseCurve:la,LineCurve:ca,LineCurve3:Bl,QuadraticBezierCurve:bc,QuadraticBezierCurve3:Sc,SplineCurve:Tc});class ow extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new ca(t,e))}getPoint(e){const t=e*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=t){const s=n[r]-t,o=this.curves[r],a=o.getLength(),l=a===0?0:1-s/a;return o.getPointAt(l)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o&&o.isEllipseCurve?e*2:o&&(o.isLineCurve||o.isLineCurve3)?1:o&&o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new sw[r.type]().fromJSON(r))}return this}}class Ol extends ow{constructor(e){super(),this.type="Path",this.currentPoint=new $,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ca(this.currentPoint.clone(),new $(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new bc(this.currentPoint.clone(),new $(e,t),new $(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Mc(this.currentPoint.clone(),new $(e,t),new $(n,r),new $(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Tc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new la(e,t,n,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ec extends Ol{constructor(e){super(e),this.uuid=$t(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Ol().fromJSON(r))}return this}}class Mn extends Oe{constructor(e,t=1){super(),this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}Mn.prototype.isLight=!0;class aw extends Mn{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(Oe.DefaultUp),this.updateMatrix(),this.groundColor=new ce(t)}copy(e){return Mn.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}aw.prototype.isHemisphereLight=!0;const yu=new he,_u=new M,wu=new M;class Ac{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Mf extends Ac{constructor(){super(new Ct(50,1,.5,500)),this.focus=1}updateMatrices(e){const t=this.camera,n=xs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}Mf.prototype.isSpotLightShadow=!0;class lw extends Mn{constructor(e,t,n=0,r=Math.PI/3,s=0,o=1){super(e,t),this.type="SpotLight",this.position.copy(Oe.DefaultUp),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.shadow=new Mf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}lw.prototype.isSpotLight=!0;const Mu=new he,Jr=new M,tl=new M;class bf extends Ac{constructor(){super(new Ct(90,1,.5,500)),this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jr),tl.copy(n.position),tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tl),n.updateMatrixWorld(),r.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu)}}bf.prototype.isPointLightShadow=!0;class cw extends Mn{constructor(e,t,n=0,r=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}cw.prototype.isPointLight=!0;class Ns extends pc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}Ns.prototype.isOrthographicCamera=!0;class Sf extends Ac{constructor(){super(new Ns(-5,5,5,-5,.5,500))}}Sf.prototype.isDirectionalLightShadow=!0;class Tf extends Mn{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Oe.DefaultUp),this.updateMatrix(),this.target=new Oe,this.shadow=new Sf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}Tf.prototype.isDirectionalLight=!0;class hw extends Mn{constructor(e,t){super(e,t),this.type="AmbientLight"}}hw.prototype.isAmbientLight=!0;class uw extends Mn{constructor(e,t,n=10,r=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=r}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}uw.prototype.isRectAreaLight=!0;class Ef{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new M)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*r),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*r)),t.addScaledVector(o[5],1.092548*(r*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*r),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*r),t.addScaledVector(o[5],2*.429043*r*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){const n=e.x,r=e.y,s=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-r*r)}}Ef.prototype.isSphericalHarmonics3=!0;class Lc extends Mn{constructor(e=new Ef,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}Lc.prototype.isLightProbe=!0;class dw{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}}class Af extends Be{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){const e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}Af.prototype.isInstancedBufferGeometry=!0;class wi extends De{constructor(e,t,n,r){typeof n=="number"&&(r=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=r||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}wi.prototype.isInstancedBufferAttribute=!0;class fw extends ci{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Tr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){Tr.add(e,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){r&&r(l),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}}fw.prototype.isImageBitmapLoader=!0;let go;const pw={getContext:function(){return go===void 0&&(go=new(window.AudioContext||window.webkitAudioContext)),go},setContext:function(i){go=i}};class mw extends ci{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Z_(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{const l=a.slice(0);pw.getContext().decodeAudioData(l,function(h){t(h)})}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},n,r)}}class gw extends Lc{constructor(e,t,n=1){super(void 0,n);const r=new ce().set(e),s=new ce().set(t),o=new M(r.r,r.g,r.b),a=new M(s.r,s.g,s.b),l=Math.sqrt(Math.PI),c=l*Math.sqrt(.75);this.sh.coefficients[0].copy(o).add(a).multiplyScalar(l),this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(c)}}gw.prototype.isHemisphereLightProbe=!0;class vw extends Lc{constructor(e,t=1){super(void 0,t);const n=new ce().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}vw.prototype.isAmbientLightProbe=!0;class xw extends Oe{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}class yw{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,r=this.valueSize,s=e*r+r;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,r);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){Xe.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){const o=this._workIndex*s;Xe.multiplyQuaternionsFlat(e,o,e,t,e,n),Xe.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){const o=1-r;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*r}}}const Cc="\\[\\]\\.:\\/",_w=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",ww="[^"+Cc.replace("\\.","")+"]",Mw=/((?:WC+[\/:])*)/.source.replace("WC",Rc),bw=/(WCOD+)?/.source.replace("WCOD",ww),Sw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Tw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Ew=new RegExp("^"+Mw+bw+Sw+Tw+"$"),Aw=["material","materials","bones"];class Lw{constructor(e,t,n){const r=n||He.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class He{constructor(e,t,n){this.path=t,this.parsedPath=n||He.parseTrackName(t),this.node=He.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new He.Composite(e,t,n):new He(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_w,"")}static parseTrackName(e){const t=Ew.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);Aw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.node[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=He.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[r];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}He.Composite=Lw;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Cw{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;const s=t.tracks,o=s.length,a=new Array(o),l={endingStart:hr,endingEnd:hr};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=h0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const r=this._mixer,s=r.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;if(l<0||n===0)return;this._startTime=null,t=n*l}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Dd:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case lc:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let r=this.time+e,s=this._loopCount;const o=n===u0;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===c0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){const a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){const r=this._interpolantSettings;n?(r.endingStart=ur,r.endingEnd=ur):(e?r.endingStart=this.zeroSlopeAtStart?ur:hr:r.endingStart=ko,t?r.endingEnd=this.zeroSlopeAtEnd?ur:hr:r.endingEnd=ko)}_scheduleFading(e,t,n){const r=this._mixer,s=r.time;let o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}class Rw extends Oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==s;++d){const u=r[d],f=u.name;let p=h[f];if(p!==void 0)o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const v=t&&t._propertyBindings[d].binding.parsedPath;p=new yw(He.create(n,f,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const r=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const r=this._bindingsByRootAndName,s=this._bindings;let o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new vf(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const r=t||this._root,s=r.uuid;let o=typeof e=="string"?vu.findByName(r,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=lc),l!==void 0){const d=l.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Cw(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,r=n.uuid,s=typeof e=="string"?vu.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}Rw.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class Pw extends li{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}Pw.prototype.isInstancedInterleavedBuffer=!0;class Iw extends Oe{constructor(e){super(),this.material=e,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}}Iw.prototype.isImmediateRenderObject=!0;const Yn=new M,vo=new he,nl=new he;class Dw extends _c{constructor(e){const t=Lf(e),n=new Be,r=[],s=[],o=new ce(0,0,1),a=new ce(0,1,0);for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),s.push(o.r,o.g,o.b),s.push(a.r,a.g,a.b))}n.setAttribute("position",new Ye(r,3)),n.setAttribute("color",new Ye(s,3));const l=new Fs({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,r=n.getAttribute("position");nl.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){const a=t[s];a.parent&&a.parent.isBone&&(vo.multiplyMatrices(nl,a.matrixWorld),Yn.setFromMatrixPosition(vo),r.setXYZ(o,Yn.x,Yn.y,Yn.z),vo.multiplyMatrices(nl,a.parent.matrixWorld),Yn.setFromMatrixPosition(vo),r.setXYZ(o+1,Yn.x,Yn.y,Yn.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}}function Lf(i){const e=[];i&&i.isBone&&e.push(i);for(let t=0;t<i.children.length;t++)e.push.apply(e,Lf(i.children[t]));return e}class Fw extends _c{constructor(e=10,t=10,n=4473924,r=8947848){n=new ce(n),r=new ce(r);const s=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,f=0,p=-a;u<=t;u++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const v=u===s?n:r;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new Be;h.setAttribute("position",new Ye(l,3)),h.setAttribute("color",new Ye(c,3));const d=new Fs({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}}const zw=new Float32Array(1);new Int32Array(zw.buffer);const xr=4,ii=8,mn=Math.pow(2,ii),Cf=[.125,.215,.35,.446,.526,.582],Rf=ii-xr+1+Cf.length,nr=20,yn={[Ut]:0,[Cr]:1,[hc]:2,[zd]:3,[Nd]:4,[Bd]:5,[cc]:6},Mi=new dc({side:ut,depthWrite:!1,depthTest:!1}),Nw=new tt(new fc,Mi),il=new Ns,{_lodPlanes:$r,_sizeLods:bu,_sigmas:xo}=Uw(),Su=new ce;let rl=null;const bi=(1+Math.sqrt(5))/2,ir=1/bi,Tu=[new M(1,1,1),new M(-1,1,1),new M(1,1,-1),new M(-1,1,-1),new M(0,bi,ir),new M(0,bi,-ir),new M(ir,0,bi),new M(-ir,0,bi),new M(bi,ir,0),new M(-bi,ir,0)];function Eu(i){const e=Math.max(i.r,i.g,i.b),t=Math.min(Math.max(Math.ceil(Math.log2(e)),-128),127);return i.multiplyScalar(Math.pow(2,-t)),(t+128)/255}class Bw{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._blurMaterial=kw(nr),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){rl=this._renderer.getRenderTarget();const s=this._allocateTargets();return this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e){return this._fromTexture(e)}fromCubemap(e){return this._fromTexture(e)}compileCubemapShader(){this._cubemapShader===null&&(this._cubemapShader=Cu(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){this._equirectShader===null&&(this._equirectShader=Lu(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),this._cubemapShader!==null&&this._cubemapShader.dispose(),this._equirectShader!==null&&this._equirectShader.dispose();for(let e=0;e<$r.length;e++)$r[e].dispose()}_cleanup(e){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(rl),e.scissorTest=!1,yo(e,0,0,e.width,e.height)}_fromTexture(e){rl=this._renderer.getRenderTarget();const t=this._allocateTargets(e);return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(e){const t={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:Ds,format:Em,encoding:Ow(e)?e.encoding:hc,depthBuffer:!1},n=Au(t);return n.depthBuffer=!e,this._pingPongRenderTarget=Au(t),n}_compileMaterial(e){const t=new tt($r[0],e);this._renderer.compile(t,il)}_sceneToCubeUV(e,t,n,r){const a=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.outputEncoding,f=h.toneMapping;h.getClearColor(Su),h.toneMapping=gr,h.outputEncoding=Ut,h.autoClear=!1;let p=!1;const v=e.background;if(v){if(v.isColor){Mi.color.copy(v).convertSRGBToLinear(),e.background=null;const x=Eu(Mi.color);Mi.opacity=x,p=!0}}else{Mi.color.copy(Su).convertSRGBToLinear();const x=Eu(Mi.color);Mi.opacity=x,p=!0}for(let x=0;x<6;x++){const g=x%3;g==0?(a.up.set(0,l[x],0),a.lookAt(c[x],0,0)):g==1?(a.up.set(0,0,l[x]),a.lookAt(0,c[x],0)):(a.up.set(0,l[x],0),a.lookAt(0,0,c[x])),yo(r,g*mn,x>2?mn:0,mn,mn),h.setRenderTarget(r),p&&h.render(Nw,a),h.render(e,a)}h.toneMapping=f,h.outputEncoding=u,h.autoClear=d}_textureToCubeUV(e,t){const n=this._renderer;e.isCubeTexture?this._cubemapShader==null&&(this._cubemapShader=Cu()):this._equirectShader==null&&(this._equirectShader=Lu());const r=e.isCubeTexture?this._cubemapShader:this._equirectShader,s=new tt($r[0],r),o=r.uniforms;o.envMap.value=e,e.isCubeTexture||o.texelSize.value.set(1/e.image.width,1/e.image.height),o.inputEncoding.value=yn[e.encoding],o.outputEncoding.value=yn[t.texture.encoding],yo(t,0,0,3*mn,2*mn),n.setRenderTarget(t),n.render(s,il)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<Rf;r++){const s=Math.sqrt(xo[r]*xo[r]-xo[r-1]*xo[r-1]),o=Tu[(r-1)%Tu.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new tt($r[r],c),u=c.uniforms,f=bu[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*nr-1),v=s/p,x=isFinite(s)?1+Math.floor(h*v):nr;x>nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${nr}`);const g=[];let m=0;for(let y=0;y<nr;++y){const P=y/v,I=Math.exp(-P*P/2);g.push(I),y==0?m+=I:y<x&&(m+=2*I)}for(let y=0;y<g.length;y++)g[y]=g[y]/m;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a),u.dTheta.value=p,u.mipInt.value=ii-n,u.inputEncoding.value=yn[e.texture.encoding],u.outputEncoding.value=yn[e.texture.encoding];const S=bu[r],E=3*Math.max(0,mn-2*S),A=(r===0?0:2*mn)+2*S*(r>ii-xr?r-ii+xr:0);yo(t,E,A,3*S,2*S),l.setRenderTarget(t),l.render(d,il)}}function Ow(i){return i===void 0||i.type!==Ds?!1:i.encoding===Ut||i.encoding===Cr||i.encoding===cc}function Uw(){const i=[],e=[],t=[];let n=ii;for(let r=0;r<Rf;r++){const s=Math.pow(2,n);e.push(s);let o=1/s;r>ii-xr?o=Cf[r-ii+xr-1]:r==0&&(o=0),t.push(o);const a=1/(s-1),l=-a/2,c=1+a/2,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,p=2,v=1,x=new Float32Array(f*u*d),g=new Float32Array(p*u*d),m=new Float32Array(v*u*d);for(let E=0;E<d;E++){const A=E%3*2/3-1,y=E>2?0:-1,P=[A,y,0,A+2/3,y,0,A+2/3,y+1,0,A,y,0,A+2/3,y+1,0,A,y+1,0];x.set(P,f*u*E),g.set(h,p*u*E);const I=[E,E,E,E,E,E];m.set(I,v*u*E)}const S=new Be;S.setAttribute("position",new De(x,f)),S.setAttribute("uv",new De(g,p)),S.setAttribute("faceIndex",new De(m,v)),i.push(S),n>xr&&n--}return{_lodPlanes:i,_sizeLods:e,_sigmas:t}}function Au(i){const e=new hn(3*mn,3*mn,i);return e.texture.mapping=ea,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function yo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function kw(i){const e=new Float32Array(i),t=new M(0,1,0);return new aa({name:"SphericalGaussianBlur",defines:{n:i},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t},inputEncoding:{value:yn[Ut]},outputEncoding:{value:yn[Ut]}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			${Ic()}

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Lu(){const i=new $(1,1);return new aa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:i},inputEncoding:{value:yn[Ut]},outputEncoding:{value:yn[Ut]}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform vec2 texelSize;

			${Ic()}

			#include <common>

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				vec2 f = fract( uv / texelSize - 0.5 );
				uv -= f * texelSize;
				vec3 tl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.x += texelSize.x;
				vec3 tr = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.y += texelSize.y;
				vec3 br = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.x -= texelSize.x;
				vec3 bl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;

				vec3 tm = mix( tl, tr, f.x );
				vec3 bm = mix( bl, br, f.x );
				gl_FragColor.rgb = mix( tm, bm, f.y );

				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Cu(){return new aa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:yn[Ut]},outputEncoding:{value:yn[Ut]}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			${Ic()}

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;
				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Pc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 position;
		attribute vec2 uv;
		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ic(){return`

		uniform int inputEncoding;
		uniform int outputEncoding;

		#include <encodings_pars_fragment>

		vec4 inputTexelToLinear( vec4 value ) {

			if ( inputEncoding == 0 ) {

				return value;

			} else if ( inputEncoding == 1 ) {

				return sRGBToLinear( value );

			} else if ( inputEncoding == 2 ) {

				return RGBEToLinear( value );

			} else if ( inputEncoding == 3 ) {

				return RGBMToLinear( value, 7.0 );

			} else if ( inputEncoding == 4 ) {

				return RGBMToLinear( value, 16.0 );

			} else if ( inputEncoding == 5 ) {

				return RGBDToLinear( value, 256.0 );

			} else {

				return GammaToLinear( value, 2.2 );

			}

		}

		vec4 linearToOutputTexel( vec4 value ) {

			if ( outputEncoding == 0 ) {

				return value;

			} else if ( outputEncoding == 1 ) {

				return LinearTosRGB( value );

			} else if ( outputEncoding == 2 ) {

				return LinearToRGBE( value );

			} else if ( outputEncoding == 3 ) {

				return LinearToRGBM( value, 7.0 );

			} else if ( outputEncoding == 4 ) {

				return LinearToRGBM( value, 16.0 );

			} else if ( outputEncoding == 5 ) {

				return LinearToRGBD( value, 256.0 );

			} else {

				return LinearToGamma( value, 2.2 );

			}

		}

		vec4 envMapTexelToLinear( vec4 color ) {

			return inputTexelToLinear( color );

		}
	`}Kt.create=function(i,e){return console.log("THREE.Curve.create() has been deprecated"),i.prototype=Object.create(Kt.prototype),i.prototype.constructor=i,i.prototype.getPoint=e,i};Ol.prototype.fromPoints=function(i){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(i)};Fw.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};Dw.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};ci.prototype.extractUrlBase=function(i){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),dw.extractUrlBase(i)};ci.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};tn.prototype.center=function(i){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(i)};tn.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};tn.prototype.isIntersectionBox=function(i){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};tn.prototype.isIntersectionSphere=function(i){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(i)};tn.prototype.size=function(i){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(i)};Ir.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};ia.prototype.setFromMatrix=function(i){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(i)};Mt.prototype.flattenToArrayOffset=function(i,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(i,e)};Mt.prototype.multiplyVector3=function(i){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),i.applyMatrix3(this)};Mt.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};Mt.prototype.applyToBufferAttribute=function(i){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),i.applyMatrix3(this)};Mt.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};Mt.prototype.getInverse=function(i){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(i).invert()};he.prototype.extractPosition=function(i){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(i)};he.prototype.flattenToArrayOffset=function(i,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(i,e)};he.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new M().setFromMatrixColumn(this,3)};he.prototype.setRotationFromQuaternion=function(i){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(i)};he.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};he.prototype.multiplyVector3=function(i){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};he.prototype.multiplyVector4=function(i){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};he.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};he.prototype.rotateAxis=function(i){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),i.transformDirection(this)};he.prototype.crossVector=function(i){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};he.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};he.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};he.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};he.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};he.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};he.prototype.applyToBufferAttribute=function(i){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};he.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};he.prototype.makeFrustum=function(i,e,t,n,r,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(i,e,n,t,r,s)};he.prototype.getInverse=function(i){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(i).invert()};vn.prototype.isIntersectionLine=function(i){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(i)};Xe.prototype.multiplyVector3=function(i){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),i.applyQuaternion(this)};Xe.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};Dr.prototype.isIntersectionBox=function(i){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};Dr.prototype.isIntersectionPlane=function(i){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(i)};Dr.prototype.isIntersectionSphere=function(i){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(i)};ct.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};ct.prototype.barycoordFromPoint=function(i,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(i,e)};ct.prototype.midpoint=function(i){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(i)};ct.prototypenormal=function(i){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(i)};ct.prototype.plane=function(i){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(i)};ct.barycoordFromPoint=function(i,e,t,n,r){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),ct.getBarycoord(i,e,t,n,r)};ct.normal=function(i,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),ct.getNormal(i,e,t,n)};Ec.prototype.extractAllPoints=function(i){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(i)};Ec.prototype.extrude=function(i){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new oa(this,i)};Ec.prototype.makeGeometry=function(i){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new P_(this,i)};$.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};$.prototype.distanceToManhattan=function(i){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(i)};$.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};M.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};M.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};M.prototype.getPositionFromMatrix=function(i){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(i)};M.prototype.getScaleFromMatrix=function(i){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(i)};M.prototype.getColumnFromMatrix=function(i,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,i)};M.prototype.applyProjection=function(i){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(i)};M.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};M.prototype.distanceToManhattan=function(i){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(i)};M.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Ve.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};Ve.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Oe.prototype.getChildByName=function(i){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(i)};Oe.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};Oe.prototype.translate=function(i,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,i)};Oe.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};Oe.prototype.applyMatrix=function(i){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(i)};Object.defineProperties(Oe.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(i){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=i}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});tt.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(tt.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),Fd},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});vc.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};Ct.prototype.setLens=function(i,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(i)};Object.defineProperties(Mn.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(i){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=i}},shadowCameraLeft:{set:function(i){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=i}},shadowCameraRight:{set:function(i){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=i}},shadowCameraTop:{set:function(i){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=i}},shadowCameraBottom:{set:function(i){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=i}},shadowCameraNear:{set:function(i){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=i}},shadowCameraFar:{set:function(i){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=i}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(i){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=i}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(i){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=i}},shadowMapHeight:{set:function(i){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=i}}});Object.defineProperties(De.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===Mr},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(Mr)}}});De.prototype.setDynamic=function(i){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(i===!0?Mr:vs),this};De.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},De.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Be.prototype.addIndex=function(i){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(i)};Be.prototype.addAttribute=function(i,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(i,new De(arguments[1],arguments[2]))):i==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(i,e)};Be.prototype.addDrawCall=function(i,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(i,e)};Be.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};Be.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};Be.prototype.removeAttribute=function(i){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(i)};Be.prototype.applyMatrix=function(i){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(i)};Object.defineProperties(Be.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});li.prototype.setDynamic=function(i){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(i===!0?Mr:vs),this};li.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};oa.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};oa.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};oa.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};zr.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Object.defineProperties(xt.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new ce}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(i){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=i===Ld}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(i){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=i}}});Object.defineProperties(Qt.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(i){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=i}}});We.prototype.clearTarget=function(i,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(i),this.clear(e,t,n)};We.prototype.animate=function(i){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(i)};We.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};We.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};We.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};We.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};We.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};We.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};We.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};We.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};We.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};We.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};We.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};We.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};We.prototype.enableScissorTest=function(i){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(i)};We.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};We.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};We.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};We.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};We.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};We.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};We.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};We.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};We.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};We.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(We.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(i){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=i}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(i){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=i}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(i){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=i===!0?Cr:Ut}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(sf.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(hn.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(i){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=i}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(i){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=i}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(i){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=i}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(i){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=i}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(i){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=i}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(i){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=i}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(i){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=i}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(i){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=i}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(i){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=i}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(i){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=i}}});xw.prototype.load=function(i){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return new mw().load(i,function(n){e.setBuffer(n)}),this};mc.prototype.updateCubeMap=function(i,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(i,e)};mc.prototype.clear=function(i,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(i,e,t,n)};Pr.crossOrigin=void 0;Pr.loadTexture=function(i,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const r=new $_;r.setCrossOrigin(this.crossOrigin);const s=r.load(i,t,void 0,n);return e&&(s.mapping=e),s};Pr.loadTextureCube=function(i,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const r=new J_;r.setCrossOrigin(this.crossOrigin);const s=r.load(i,t,void 0,n);return e&&(s.mapping=e),s};Pr.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};Pr.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ad}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ad);class ha{static computeTangents(e){e.computeTangents(),console.warn("THREE.BufferGeometryUtils: .computeTangents() has been removed. Use BufferGeometry.computeTangents() instead.")}static mergeBufferGeometries(e,t=!1){const n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),o={},a={},l=e[0].morphTargetsRelative,c=new Be;let h=0;for(let d=0;d<e.length;++d){const u=e[d];let f=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(c.userData.mergedUserData=c.userData.mergedUserData||[],c.userData.mergedUserData.push(u.userData),t){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,p,d),h+=p}}if(n){let d=0;const u=[];for(let f=0;f<e.length;++f){const p=e[f].index;for(let v=0;v<p.count;++v)u.push(p.getX(v)+d);d+=e[f].attributes.position.count}c.setIndex(u)}for(const d in o){const u=this.mergeBufferAttributes(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let f=0;f<u;++f){const p=[];for(let x=0;x<a[d].length;++x)p.push(a[d][x][f]);const v=this.mergeBufferAttributes(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(v)}}return c}static mergeBufferAttributes(e){let t,n,r,s=0;for(let l=0;l<e.length;++l){const c=e[l];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;s+=c.array.length}const o=new t(s);let a=0;for(let l=0;l<e.length;++l)o.set(e[l].array,a),a+=e[l].array.length;return new De(o,n,r)}static interleaveAttributes(e){let t,n=0,r=0;for(let h=0,d=e.length;h<d;++h){const u=e[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;n+=u.array.length,r+=u.itemSize}const s=new li(new t(n),r);let o=0;const a=[],l=["getX","getY","getZ","getW"],c=["setX","setY","setZ","setW"];for(let h=0,d=e.length;h<d;h++){const u=e[h],f=u.itemSize,p=u.count,v=new Sr(s,f,o,u.normalized);a.push(v),o+=f;for(let x=0;x<p;x++)for(let g=0;g<f;g++)v[c[g]](x,u[l[g]](x))}return a}static estimateBytesUsed(e){let t=0;for(const r in e.attributes){const s=e.getAttribute(r);t+=s.count*s.itemSize*s.array.BYTES_PER_ELEMENT}const n=e.getIndex();return t+=n?n.count*n.itemSize*n.array.BYTES_PER_ELEMENT:0,t}static mergeVertices(e,t=1e-4){t=Math.max(t,Number.EPSILON);const n={},r=e.getIndex(),s=e.getAttribute("position"),o=r?r.count:s.count;let a=0;const l=Object.keys(e.attributes),c={},h={},d=[],u=["getX","getY","getZ","getW"];for(let x=0,g=l.length;x<g;x++){const m=l[x];c[m]=[];const S=e.morphAttributes[m];S&&(h[m]=new Array(S.length).fill().map(()=>[]))}const f=Math.log10(1/t),p=Math.pow(10,f);for(let x=0;x<o;x++){const g=r?r.getX(x):x;let m="";for(let S=0,E=l.length;S<E;S++){const A=l[S],y=e.getAttribute(A),P=y.itemSize;for(let I=0;I<P;I++)m+=`${~~(y[u[I]](g)*p)},`}if(m in n)d.push(n[m]);else{for(let S=0,E=l.length;S<E;S++){const A=l[S],y=e.getAttribute(A),P=e.morphAttributes[A],I=y.itemSize,z=c[A],O=h[A];for(let H=0;H<I;H++){const U=u[H];if(z.push(y[U](g)),P)for(let L=0,D=P.length;L<D;L++)O[L].push(P[L][U](g))}}n[m]=a,d.push(a),a++}}const v=e.clone();for(let x=0,g=l.length;x<g;x++){const m=l[x],S=e.getAttribute(m),E=new S.array.constructor(c[m]),A=new De(E,S.itemSize,S.normalized);if(v.setAttribute(m,A),m in h)for(let y=0;y<h[m].length;y++){const P=e.morphAttributes[m][y],I=new P.array.constructor(h[m][y]),z=new De(I,P.itemSize,P.normalized);v.morphAttributes[m][y]=z}}return v.setIndex(d),v}static toTrianglesDrawMode(e,t){if(t===Fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Th||t===d0){let n=e.getIndex();if(n===null){const a=[],l=e.getAttribute("position");if(l!==void 0){for(let c=0;c<l.count;c++)a.push(c);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const r=n.count-2,s=[];if(t===Th)for(let a=1;a<=r;a++)s.push(n.getX(0)),s.push(n.getX(a)),s.push(n.getX(a+1));else for(let a=0;a<r;a++)a%2===0?(s.push(n.getX(a)),s.push(n.getX(a+1)),s.push(n.getX(a+2))):(s.push(n.getX(a+2)),s.push(n.getX(a+1)),s.push(n.getX(a)));s.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}static computeMorphedAttributes(e){if(e.geometry.isBufferGeometry!==!0)return console.error("THREE.BufferGeometryUtils: Geometry is not of type BufferGeometry."),null;const t=new M,n=new M,r=new M,s=new M,o=new M,a=new M,l=new M,c=new M,h=new M;function d(re,xe,ye,G,Ue,Pe,ve,me,Ee){t.fromBufferAttribute(ye,Pe),n.fromBufferAttribute(ye,ve),r.fromBufferAttribute(ye,me);const Ce=re.morphTargetInfluences;if(xe.morphTargets&&G&&Ce){l.set(0,0,0),c.set(0,0,0),h.set(0,0,0);for(let Re=0,j=G.length;Re<j;Re++){const J=Ce[Re],te=G[Re];J!==0&&(s.fromBufferAttribute(te,Pe),o.fromBufferAttribute(te,ve),a.fromBufferAttribute(te,me),Ue?(l.addScaledVector(s,J),c.addScaledVector(o,J),h.addScaledVector(a,J)):(l.addScaledVector(s.sub(t),J),c.addScaledVector(o.sub(n),J),h.addScaledVector(a.sub(r),J)))}t.add(l),n.add(c),r.add(h)}re.isSkinnedMesh&&(re.boneTransform(Pe,t),re.boneTransform(ve,n),re.boneTransform(me,r)),Ee[Pe*3+0]=t.x,Ee[Pe*3+1]=t.y,Ee[Pe*3+2]=t.z,Ee[ve*3+0]=n.x,Ee[ve*3+1]=n.y,Ee[ve*3+2]=n.z,Ee[me*3+0]=r.x,Ee[me*3+1]=r.y,Ee[me*3+2]=r.z}const u=e.geometry,f=e.material;let p,v,x;const g=u.index,m=u.attributes.position,S=u.morphAttributes.position,E=u.morphTargetsRelative,A=u.attributes.normal,y=u.morphAttributes.position,P=u.groups,I=u.drawRange;let z,O,H,U,L,D,F,R;const q=new Float32Array(m.count*m.itemSize),K=new Float32Array(A.count*A.itemSize);if(g!==null)if(Array.isArray(f))for(z=0,H=P.length;z<H;z++)for(L=P[z],D=f[L.materialIndex],F=Math.max(L.start,I.start),R=Math.min(L.start+L.count,I.start+I.count),O=F,U=R;O<U;O+=3)p=g.getX(O),v=g.getX(O+1),x=g.getX(O+2),d(e,D,m,S,E,p,v,x,q),d(e,D,A,y,E,p,v,x,K);else for(F=Math.max(0,I.start),R=Math.min(g.count,I.start+I.count),z=F,H=R;z<H;z+=3)p=g.getX(z),v=g.getX(z+1),x=g.getX(z+2),d(e,f,m,S,E,p,v,x,q),d(e,f,A,y,E,p,v,x,K);else if(m!==void 0)if(Array.isArray(f))for(z=0,H=P.length;z<H;z++)for(L=P[z],D=f[L.materialIndex],F=Math.max(L.start,I.start),R=Math.min(L.start+L.count,I.start+I.count),O=F,U=R;O<U;O+=3)p=O,v=O+1,x=O+2,d(e,D,m,S,E,p,v,x,q),d(e,D,A,y,E,p,v,x,K);else for(F=Math.max(0,I.start),R=Math.min(m.count,I.start+I.count),z=F,H=R;z<H;z+=3)p=z,v=z+1,x=z+2,d(e,f,m,S,E,p,v,x,q),d(e,f,A,y,E,p,v,x,K);const Z=new Ye(q,3),le=new Ye(K,3);return{positionAttribute:m,normalAttribute:A,morphedPositionAttribute:Z,morphedNormalAttribute:le}}}const it=Math.PI*2,It=[-1,1],T=(i=0,e=0,t=0)=>new M(i,e,t),Nn=(i,{x:e,y:t,z:n})=>T(i*e,t,n);function Gw(i,e){const t=Math.sqrt(1-i*i);return T(t*Math.cos(e),i,t*Math.sin(e))}const Ke=(i,e,t)=>Math.max(e,Math.min(t,i)),Le=(i,e,t)=>i+(e-i)*t,oi=i=>{const e=Ke(i,0,1);return e*e*(3-2*e)},Y=(i,e,t)=>oi((t-i)/(e-i)),Te=(i,e)=>Math.exp(-((i/e)**2)),Er=(i,e)=>1-Math.exp(-e*i),Ms=i=>Math.atan2(Math.sin(i),Math.cos(i));class qt{constructor(e=0){pi(this,"rate",0);this.value=e}follow(e,t,n){const r=t*4,s=this.value-e,o=(this.rate+r*s)*n,a=Math.exp(-r*n);return this.rate=(this.rate-r*o)*a,this.value=e+(s+o)*a}}class Ru{constructor(e){pi(this,"axes");this.value=e,this.axes=[new qt(e.x),new qt(e.y),new qt(e.z)]}follow(e,t,n){const[r,s,o]=this.axes;return this.value.set(r.follow(e.x,t,n),s.follow(e.y,t,n),o.follow(e.z,t,n))}}const Hw=i=>Object.fromEntries(Object.entries(i).flatMap(([e,t])=>t?[[e,""]]:[])),Pf=matchMedia("(prefers-reduced-motion: reduce)").matches;function ua(i){const{h:e,s:t,l:n}=new ce(i).getHSL({h:0,s:0,l:0});return{hue:e>.75?e-1:e,sat:t,light:n}}const Vw=(i,e,t)=>({hue:Le(i.hue,e.hue,t),sat:Le(i.sat,e.sat,t),light:Le(i.light,e.light,t)});function Gt(i){let e=i;const t=()=>(e=e*16807%2147483647,(e-1)/2147483646),n=(s,o)=>s+(o-s)*t();return{rnd:t,rr:n,dir:()=>Gw(n(-1,1),t()*it),pick:s=>s[Math.floor(t()*s.length)]}}function Tn(i,e,t,{closed:n=!1}={}){const r=n?e:e+1,s=new Float32Array((i+1)*r*3),o=new Float32Array((i+1)*r*2),a=[];for(let c=0;c<=i;c++)for(let h=0;h<r;h++){const d=c*r+h;t(c/i,h/e).toArray(s,d*3),o.set([c/i,h/e],d*2)}for(let c=0;c<i;c++)for(let h=0;h<e;h++){const d=c*r+h,u=c*r+(h+1)%r;a.push(d,d+r,u,d+r,u+r,u)}const l=new Be;return l.setAttribute("position",new De(s,3)),n||l.setAttribute("uv",new De(o,2)),l.setIndex(a),l.computeVertexNormals(),n&&[0,i].forEach(c=>Ww(l,c*r,r)),l}function Ww(i,e,t){const{position:n,normal:r}=i.attributes,s=T().fromBufferAttribute(n,e),o=T();for(let a=e;a<e+t;a++){if(T().fromBufferAttribute(n,a).distanceTo(s)>1e-6)return;o.add(T().fromBufferAttribute(r,a))}o.normalize();for(let a=e;a<e+t;a++)r.setXYZ(a,o.x,o.y,o.z)}const Un=(i,{rings:e=24,sides:t=18,section:n=()=>1}={})=>Tn(e,t,(r,s)=>{const o=s*it,{x:a,y:l=0,z:c=0,tall:h,wide:d}=i(r),u=n(o,r);return T(a,l+h*u*Math.cos(o),c-d*u*Math.sin(o))},{closed:!0});function Rt(i,e,{rings:t=32,sides:n=12,section:r=()=>1}={}){const{normals:s,binormals:o}=i.computeFrenetFrames(t,!1),a=i.getSpacedPoints(t);return Tn(t,n,(l,c)=>{const h=Math.round(l*t),d=c*it,u=e(l)*r(d,l);return a[h].clone().addScaledVector(s[h],Math.cos(d)*u).addScaledVector(o[h],-Math.sin(d)*u)},{closed:!0})}const Ze=(i,e=.05,t=e)=>n=>{const r=n<e?1-n/e:n>1-t?1-(1-n)/t:0;return i(n)*Math.sqrt(Math.max(0,1-r*r))},Ul=(i,e,t,n,r,s)=>({x:o,y:a,z:l})=>{const c=(o-i)/n,h=(a-e)/r,d=(l-t)/s,u=Math.hypot(c,h,d);return u*(u-1)/Math.max(Math.hypot(c/n,h/r,d/s),1e-6)};function qw(i,...e){return e.reduce((t,n)=>{const r=Ke(.5+.5*(n-t)/i,0,1);return n+(t-n)*r-i*r*(1-r)})}function da(i,{centre:e,reach:t,rings:n,sides:r}){const s=T();return Tn(n,r,(o,a)=>{const l=o*Math.PI,c=a*it,h=T(Math.sin(l)*Math.cos(c),Math.sin(l)*Math.sin(c),Math.cos(l));let d=t;for(let u=0;u<48;u++){const f=i(s.copy(e).addScaledVector(h,d));if(f<2e-4)break;d-=f*.8}return h.multiplyScalar(d).add(e)},{closed:!0})}function If(i,e){const{position:t}=i.attributes,n=T();for(let r=0;r<t.count;r++)e(n.fromBufferAttribute(t,r)),t.setXYZ(r,n.x,n.y,n.z);return i.computeVertexNormals(),i}function Dc(i,e,{rnd:t},n=()=>!0){const{position:r,normal:s}=i.attributes,o=i.index,a=(u,f)=>T().fromBufferAttribute(u,o.getX(f)),l=new ct,c=[];let h=0;for(let u=0;u<o.count;u+=3)l.set(a(r,u),a(r,u+1),a(r,u+2)),c.push(h+=l.getArea());const d=[];for(let u=0;d.length<e&&u<e*20;u++){const f=t()*h;let p=0,v=c.length-1;for(;p<v;){const y=p+v>>1;c[y]<f?p=y+1:v=y}const x=Math.sqrt(t()),g=t(),m=[1-x,x*(1-g),x*g],S=y=>m.reduce((P,I,z)=>P.addScaledVector(a(y,p*3+z),I),T()),E=S(r),A=S(s).normalize();n(E,A)&&d.push({point:E,normal:A})}return d}const Xw={hue:0,sat:0,light:.5,glow:0,rough:.5,coat:0,open:1,relief:1};function fa(i,e,t={}){const{position:n,normal:r,uv:s}=i.attributes,o=new Uint8Array(n.count*4),a=new Uint8Array(n.count*4),l=T(),c=T(),h=new $,d=u=>u.map(f=>Ke(f,0,1)*255);for(let u=0;u<n.count;u++){s&&h.fromBufferAttribute(s,u);const f=typeof e=="function"?e(l.fromBufferAttribute(n,u),c.fromBufferAttribute(r,u),h):e,p={...Xw,...t,...f};o.set(d([(p.hue+.5)/2,p.sat,p.light,p.glow]),u*4),a.set(d([p.rough,p.coat,p.open,p.relief]),u*4)}return i.setAttribute("aColour",new De(o,4,!0)),i.setAttribute("aFinish",new De(a,4,!0)),i}class Je{constructor(e={}){pi(this,"pieces",[]);this.base=e}add(e,t={},n){return fa(e,t,this.base),e.deleteAttribute("uv"),n instanceof he?e.applyMatrix4(n):n&&e.translate(n.x,n.y,n.z),this.pieces.push(e),this}join(e,t){return this.pieces.push(e.geometry().translate(t.x,t.y,t.z)),this}geometry(){return ha.mergeBufferGeometries(this.pieces)}build(e,t){return Df(this.geometry(),t,e)}}function Df(i,e,t){const n=new tt(i,e);return n.castShadow=n.receiveShadow=!0,t.add(n),n}function dt(i,e=T()){const t=new dr;return t.position.copy(e),i.add(t),t}const St=(i,e=i,t=i,n=16,r=20)=>da(Ul(0,0,0,i,e,t),{centre:T(),reach:Math.max(i,e,t)*1.01,rings:n,sides:r}),Fc=(i,e)=>new he().compose(i,new Xe().setFromUnitVectors(T(0,0,1),e.clone().normalize()),T(1,1,1));function zc(i,e,t,n,r){const s=new hf(i,e,t.length);return t.forEach((o,a)=>s.setMatrixAt(a,o)),r==null||r.forEach((o,a)=>s.setColorAt(a,o)),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,n.add(s),s}const[_o,Pu,sl]=[T(),T(),T()],Yw=new he;function Ff(i,e,t){return _o.subVectors(e,i).normalize(),sl.crossVectors(_o,t).normalize(),Pu.crossVectors(sl,_o),Yw.makeBasis(_o,Pu,sl)}function Si(i,e,t,n){i.quaternion.setFromRotationMatrix(Ff(e,t,n)),i.position.copy(e)}const Iu=(i,e,t=T(0,1,0))=>Ff(i,e,t).clone().setPosition(i),Nc=["lowest","low","medium","high","ultra"],jw=Nc.indexOf("medium"),zf=Nc.indexOf("high"),Nf=[{pixels:5e5,hair:.25,shadow:1024,glow:!1},{pixels:9e5,hair:.4,shadow:1024,glow:!1},{pixels:15e5,hair:.65,shadow:1024,glow:!0},{pixels:2e6,hair:1,shadow:1536,glow:!0},{pixels:32e5,hair:1,shadow:2048,glow:!0}],Zw=2500,Jw=1500,$w=250,Qw=1e3/48,Kw=1e3/56;function eM(){const{deviceMemory:i=8}=navigator;return i<=4||navigator.hardwareConcurrency<=4||matchMedia("(pointer: coarse)").matches?jw:zf}const kl=Nc.indexOf(new URLSearchParams(location.search).get("quality")??"");let Qn=kl>=0?kl:eM();const Bf=[];function Bs(i){Bf.push(i),i(Nf[Qn])}function ol(i){Qn=i,Bf.forEach(e=>e(Nf[Qn]))}let Of=kl<0,Du=Zw,wo=0,al=0,Mo=0,bo=0,Fu=6,Qr=null;function tM(i){if(!(!Of||i>$w)){if(Du>0){Du-=i;return}wo+=i,al++,!(wo<Jw)&&(nM(wo/al),wo=al=0)}}function nM(i){Mo=i>Qw?Mo+1:0,bo=i<Kw?bo+1:0,Mo>=2?(Mo=0,Qn>0?(Qr??(Qr={level:Qn,ms:i}),Fu*=2,ol(Qn-1)):Qr&&i>Qr.ms*.9&&(Of=!1,ol(Qr.level))):bo>=Fu&&Qn<zf&&(bo=0,Qr=null,ol(Qn+1))}const Pi=document.getElementById("c"),Qe=new We({canvas:Pi,depth:!1,stencil:!1,powerPreference:"high-performance"});Qe.outputEncoding=Cr;Qe.toneMapping=Pd;Qe.toneMappingExposure=1;Qe.shadowMap.enabled=!0;Qe.shadowMap.type=rc;const Uf=Math.min(4,Qe.capabilities.getMaxAnisotropy()),yt=new zr,bs={color:new ce(1909824),density:.045};yt.fog=new ra(bs.color.getHex(),bs.density);const jt=new Ct(40,1,.05,260),Ii={value:0},Bc={value:.001},iM=2,zu={tall:40,wide:44},Nu=i=>Math.tan(i*Math.PI/360);let kf=1/0;function Gf(){const i=Math.sqrt(kf/(innerWidth*innerHeight));Qe.setPixelRatio(Math.min(devicePixelRatio,iM,i)),Qe.setSize(innerWidth,innerHeight),jt.aspect=innerWidth/innerHeight;const e=Math.max(Nu(zu.tall),Nu(zu.wide)/jt.aspect);jt.fov=Math.atan(e)*360/Math.PI,jt.updateProjectionMatrix(),Bc.value=2*e/Qe.domElement.height}Bs(i=>{kf=i.pixels,Gf()});addEventListener("resize",Gf);function rM(i,e,t){let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t+1,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const Gl=(i,e,t)=>new Float32Array(i*e).map((n,r)=>rM(r%i,Math.floor(r/i),t));function sM(i,e,t){const n=Gl(i,e,t);return(r,s)=>{const o=(r-Math.floor(r))*i,a=(s-Math.floor(s))*e,l=Math.min(i-1,o|0),c=Math.min(e-1,a|0),h=o-l,d=a-c,u=h*h*(3-2*h),f=d*d*(3-2*d),p=l+1===i?0:l+1,v=c*i,x=(c+1===e?0:c+1)*i,g=n[v+l]+(n[v+p]-n[v+l])*u,m=n[x+l]+(n[x+p]-n[x+l])*u;return g+(m-g)*f}}function Di(i,e,t,n=0){const r=Array.from({length:t},(o,a)=>sM(i<<a,e<<a,n+a)),s=2-2**(1-t);return(o,a)=>{let l=0,c=1;for(const h of r)l+=c*h(o,a),c*=.5;return l/s}}const So=.15,Bu=.7;function Ar(i,e,t=0){const n=Gl(i,e,t),r=Gl(i,e,t+57);let s=0,o=0;const a=(c,h,d,u)=>{const f=(u+e)%e*i+(d+i)%i,p=d+So+Bu*n[f]-c,v=u+So+Bu*r[f]-h,x=p*p+v*v;x<s?(o=s,s=x):x<o&&(o=x)},l=(c,h,d)=>{const u=(c-Math.floor(c))*i,f=(h-Math.floor(h))*e,p=u|0,v=f|0;s=o=81,a(u,f,p,v);for(let x=-1;x<=1;x++){const g=x===0?0:So+(x<0?f-v:v+1-f);for(let m=-1;m<=1;m++){if(m===0&&x===0)continue;const S=m===0?0:So+(m<0?u-p:p+1-u);S*S+g*g<(d?o:s)&&a(u,f,p+m,v+x)}}};return{near:(c,h)=>(l(c,h,!1),Math.sqrt(s)),border:(c,h)=>(l(c,h,!0),Math.sqrt(o)-Math.sqrt(s))}}const gt=512;function oM(i){const e=new Uint8Array(gt*gt*4);for(let n=0;n<gt*gt;n++){const r=i(n);for(let s=0;s<4;s++)e[n*4+s]=Ke(r[s],0,1)*255+.5}const t=new na(e,gt,gt,Ot);return t.wrapS=t.wrapT=wr,t.minFilter=Is,t.magFilter=Xt,t.generateMipmaps=!0,t.anisotropy=Uf,t.needsUpdate=!0,t}function Ou(i){const e=new Float32Array(gt*gt);for(let t=0,n=0;t<gt;t++)for(let r=0;r<gt;r++,n++)e[n]=i((r+.5)/gt,(t+.5)/gt);return e}function Hf(i,e,t,n,r){const s=Ou(i),o=Ou(r);return oM(a=>{const l=a%gt,c=a-l,h=(s[c+(l+1)%gt]-s[c+(l+gt-1)%gt])*e,d=(s[(a+gt)%s.length]-s[(a-gt+s.length)%s.length])*e,u=1/Math.hypot(h,d,1);return[.5-h*u*.5,.5-d*u*.5,t(s[a],o[a]),n(s[a],o[a])]})}function aM(){const i=Di(5,5,3,14),e=Ar(26,26,3),t=Ar(72,72,8);return Hf((r,s)=>{const o=1-(e.near(r,s)/.42)**2,a=1-(t.near(r,s)/.5)**2;return .34+.2*i(r,s)+.4*Math.sqrt(Math.max(0,o))+.14*Math.max(0,a)},1.5,r=>r,(r,s)=>s,Di(4,4,3,21))}const Vf={texture:aM(),scale:1.9,strength:.5};function lM(){const i=Ar(110,110,71),e=Ar(23,23,72),t=Di(9,9,4,73);return Hf((r,s)=>.3+.35*oi(1-i.near(r,s)*1.25)+.5*t(r,s)-.4*Y(.2,.06,e.near(r,s)),1.2,r=>.45+.6*r,(r,s)=>s,Di(170,170,2,74))}const pa={texture:lM(),scale:.93,strength:.75},Ss=16.8,Kr={low:-.2,high:.2},cM=`
precision highp int;
const float TILE = ${Ss.toFixed(2)};
const float TAU = 6.2831853;
float rand(ivec2 c, int n, uint salt) {
  c = ((c % n) + n) % n;
  uint h = uint(c.x) * 374761393u ^ uint(c.y) * 668265263u ^ salt * 1274126177u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  return float((h ^ (h >> 16u)) & 0xffffffu) / 16777215.0;
}
float bumps(vec2 p, int n, uint salt) {
  p *= float(n) / TILE;
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(rand(i, n, salt), rand(i + ivec2(1, 0), n, salt), f.x), mix(rand(i + ivec2(0, 1), n, salt), rand(i + ivec2(1, 1), n, salt), f.x), f.y);
}
struct Plate { float edge; float id; vec2 from; };
/** The plate that p lies on, of n by n: distance to its edge, a number of its own, and the way from its middle. */
Plate plate(vec2 p, int n, uint salt) {
  float size = TILE / float(n);
  p /= size;
  ivec2 home = ivec2(floor(p));
  vec2 nearest = vec2(9.0);
  ivec2 own = home;
  for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
    ivec2 c = home + ivec2(a, b);
    vec2 d = vec2(c) + 0.14 + 0.72 * vec2(rand(c, n, salt), rand(c, n, salt + 1u)) - p;
    if (dot(d, d) < dot(nearest, nearest)) { nearest = d; own = c; }
  }
  float edge = 9.0;
  for (int a = -2; a <= 2; a++) for (int b = -2; b <= 2; b++) {
    ivec2 c = home + ivec2(a, b);
    if (c == own) continue;
    vec2 d = vec2(c) + 0.14 + 0.72 * vec2(rand(c, n, salt), rand(c, n, salt + 1u)) - p;
    edge = min(edge, dot(0.5 * (nearest + d), normalize(d - nearest)));
  }
  return Plate(edge * size, rand(own, n, salt + 2u), -nearest * size);
}
float fall(float x) { x = clamp(x, 0.0, 1.0); return x * x * (3.0 - 2.0 * x); }
/** x: height. y: how far from any crack, 0..1. z: a number for each plate. */
vec3 clay(vec2 p) {
  float k = TAU / TILE;
  vec2 q = p + 0.12 * vec2(sin(6.0 * k * p.y + 1.1), sin(5.0 * k * p.x + 0.4)) + 0.05 * vec2(sin(15.0 * k * p.y + 3.0 * k * p.x), sin(16.0 * k * p.x - 4.0 * k * p.y));
  q += 0.05 * (vec2(bumps(p, 64, 5u), bumps(p, 64, 6u)) - 0.5);
  Plate big = plate(q, 16, 11u);
  Plate small = plate(q + 0.03 * (vec2(bumps(p, 160, 7u), bumps(p, 160, 8u)) - 0.5), 44, 21u);
  // Some plates have cracked again, more finely.
  float again = smoothstep(0.45, 0.6, big.id) * smoothstep(0.3, 0.5, bumps(p, 24, 9u));
  // Cracks gape in some places and barely open in others.
  float gape = 0.35 + 0.95 * bumps(p, 14, 41u);
  vec2 tilt = 0.075 * (vec2(fract(big.id * 71.3), fract(big.id * 137.9)) - 0.5);
  float h = dot(tilt, big.from) + 0.032 * (big.id - 0.5);
  h += 0.042 * exp(-big.edge / 0.15) - 0.05 * fall(1.0 - big.edge / (0.12 * gape)) - 0.05 * fall(1.0 - big.edge / (0.045 * gape));
  h += again * (0.006 * exp(-small.edge / 0.05) + 0.008 * (small.id - 0.5) - 0.024 * fall(1.0 - small.edge / 0.02));
  float whole = clamp(min(big.edge / (0.25 * gape), mix(1.0, small.edge / 0.07, again)), 0.0, 1.0);
  // Blown sand has filled the hollows here and there, in ripples.
  float drift = bumps(p, 6, 51u) * 0.65 + bumps(p, 17, 52u) * 0.35;
  float sand = smoothstep(0.5, 0.68, drift - 1.6 * h);
  float ripple = 0.006 * sin((p.x * 3.0 + p.y * 7.0) * k * 7.0 + 5.0 * bumps(p, 20, 53u)) * sand;
  h = mix(h, 0.012 + 0.05 * (drift - 0.5) + ripple, sand);
  whole = mix(whole, 1.0, sand);
  h += 0.016 * (bumps(p, 40, 31u) - 0.5) + 0.007 * (bumps(p, 130, 32u) - 0.5) + 0.0035 * (bumps(p, 420, 33u) - 0.5);
  return vec3(h, whole, mix(big.id, 0.8, sand));
}`;function Wf(i,e,t={}){const n=new hn(i,i,{depthBuffer:!1,wrapS:wr,wrapT:wr,...t}),r=new Qt({vertexShader:`varying vec2 vPlace; void main() { vPlace = uv * ${Ss.toFixed(2)}; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`varying vec2 vPlace;
${cM}
void main() { ${e} }`}),s=new tt(new gc(2,2),r);s.frustumCulled=!1;const o=new zr().add(s);return Qe.setRenderTarget(n),Qe.render(o,new Ns(-1,1,1,-1,0,1)),Qe.setRenderTarget(null),r.dispose(),n}const Yt=1024;function hM(){const i=Wf(Yt,`
    // Slightly blurred, because the sheet below is too coarse to follow the edge of a crack.
    float sum = 0.0;
    for (int a = -2; a <= 2; a++) for (int b = -2; b <= 2; b++) sum += clay(vPlace + 0.04 * vec2(a, b)).x;
    float h = clamp((sum / 25.0 - ${Kr.low}) / ${Kr.high-Kr.low}, 0.0, 0.99999) * 255.0;
    gl_FragColor = vec4(floor(h) / 255.0, fract(h), 0.0, 1.0);`),e=new Uint8Array(Yt*Yt*4);return Qe.readRenderTargetPixels(i,0,0,Yt,Yt,e),i.dispose(),new Float32Array(Yt*Yt).map((t,n)=>Le(Kr.low,Kr.high,(e[n*4]+e[n*4+1]/255)/255))}const uM=hM(),qf=(i,e)=>.16*Math.sin(i*.19+1.3)*Math.sin(e*.16+.4)+.04*Math.sin(i*.53+e*.41);function pt(i,e){const t=i/Ss*Yt-.5,n=e/Ss*Yt-.5,[r,s]=[Math.floor(t),Math.floor(n)],[o,a]=[t-r,n-s],l=(c,h)=>uM[(h&Yt-1)*Yt+(c&Yt-1)];return qf(i,e)+Le(Le(l(r,s),l(r+1,s),o),Le(l(r,s+1),l(r+1,s+1),o),a)}function Xf(i,e,t,n,r){return r.set(i(e-n,t)-i(e+n,t),2*n,i(e,t-n)-i(e,t+n)).normalize()}const Yf=(i,e,t,n)=>Xf(pt,i,e,t,n),Oc={value:new Ve(0,0,0,1)},dM=`
uniform mat3 normalMatrix;
uniform sampler2D uClay, uGrain;
uniform vec4 uBody;
varying vec3 vSpot;
varying vec3 vSwell;
`,fM=`
  vec4 shape = texture2D(uClay, vSpot.xz / ${Ss.toFixed(2)});
  float away = length(vViewPosition);
  float close = smoothstep(9.0, 2.5, away);
  vec4 fine = texture2D(uGrain, vSpot.xz * 0.93);
  // The same grain again, larger and turned, stands in for it further off and breaks up the repeat.
  vec4 broad = texture2D(uGrain, mat2(0.8, 0.6, -0.6, 0.8) * vSpot.xz * 0.19);
  float crack = smoothstep(0.24, 0.05, shape.b);
  float rim = smoothstep(0.16, 0.34, shape.b) * smoothstep(0.95, 0.4, shape.b);
  vec3 clay = mix(vec3(0.165, 0.112, 0.08), vec3(0.265, 0.19, 0.138), shape.a);
  clay = mix(clay, vec3(0.25, 0.14, 0.09), 0.6 * smoothstep(0.45, 0.7, texture2D(uGrain, vSpot.xz * 0.031).a));
  clay = mix(clay, vec3(0.42, 0.33, 0.25), 0.42 * rim);
  clay *= mix(1.0, 0.68 + 0.64 * fine.a, close) * (0.66 + 0.68 * broad.a);
  diffuseColor.rgb = mix(clay, vec3(0.035, 0.024, 0.02), crack);`,pM=`
  vec2 slope = (shape.xy * 2.0 - 1.0) / max(0.25, sqrt(max(0.0, 1.0 - dot(shape.xy * 2.0 - 1.0, shape.xy * 2.0 - 1.0))));
  slope += (fine.xy * 2.0 - 1.0) * 0.75 * close + (broad.xy * 2.0 - 1.0) * 0.18;
  normal = normalize(normalMatrix * (normalize(vSwell) + vec3(slope.x, 0.0, slope.y)));
  vec2 from = vSpot.xz - uBody.xy;
  vec2 under = vec2(from.x * uBody.w - from.y * uBody.z, from.x * uBody.z + from.y * uBody.w + 0.15) / vec2(0.75, 1.75);
  float open = (1.0 - 0.75 * crack) * mix(1.0, fine.b, close) * (1.0 - 0.72 * exp(-1.7 * dot(under, under)));`,mM=`
  reflectedLight.indirectDiffuse *= open;
  reflectedLight.directDiffuse *= 0.3 + 0.7 * open;
  reflectedLight.indirectSpecular *= 0.35 * open;`;function gM(){const i=Wf(2048,`
    float e = 0.6 * TILE / 2048.0;
    vec2 slope = vec2(clay(vPlace - vec2(e, 0.0)).x - clay(vPlace + vec2(e, 0.0)).x, clay(vPlace - vec2(0.0, e)).x - clay(vPlace + vec2(0.0, e)).x) / (2.0 * e);
    vec3 here = clay(vPlace);
    gl_FragColor = vec4(normalize(vec3(slope, 1.0)).xy * 0.5 + 0.5, here.yz);`,{generateMipmaps:!0,minFilter:Is,anisotropy:Uf}),e=new Nr({roughness:.92,metalness:0}),t={uClay:{value:i.texture},uGrain:{value:pa.texture},uBody:Oc};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=`varying vec3 vSpot;
varying vec3 vSwell;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vSpot = position;
  vSwell = normal;`),n.fragmentShader=n.fragmentShader.replace("void main() {",dM+"void main() {").replace("#include <map_fragment>",fM).replace("#include <normal_fragment_maps>",pM).replace("#include <aomap_fragment>",mM)},e.customProgramCacheKey=()=>"clay",e}const Uu=300,To={share:.74,reach:10.5};function ku(i){const e=Math.abs(i*2-1),t=Math.max(0,e-To.share)/(1-To.share);return Math.sign(i-.5)*(To.reach/To.share*e+150*t**3)}function vM(){const i=Tn(Uu,Uu,(r,s)=>{const[o,a]=[ku(s),ku(r)];return T(o,pt(o,a),a)}),{position:e,normal:t}=i.attributes,n=T();for(let r=0;r<e.count;r++)Xf(qf,e.getX(r),e.getZ(r),.1,n),t.setXYZ(r,n.x,n.y,n.z);return i.deleteAttribute("uv"),i}const ma=new tt(vM(),gM());ma.receiveShadow=!0;ma.frustumCulled=!1;ma.renderOrder=50;yt.add(ma);const xM="iridescent",yM=["iridescent","natural"],Gu=new URLSearchParams(location.search).get("finish")??"",Ts=(yM.includes(Gu)?Gu:xM)==="iridescent",Ft=(i,e,t,n=.15)=>Ts?{hue:i,sat:.85,light:e,glow:1}:{...ua(t),glow:n},gn=i=>({...ua(i),glow:0}),un=(i,e,t)=>({...Vw(i,e,t),glow:Le(i.glow,e.glow,t)}),bn=(i,e)=>({...i,light:i.light*e}),jf=Ts?"0.05":"0.0",Zf=`
vec3 hueColour(float h, float s, float l) {
  vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return pow(clamp(l + s * (rgb - 0.5) * (1.0 - abs(2.0 * l - 1.0)), 0.0, 1.0), vec3(2.2));
}
`,_M=`
attribute vec4 aColour;
attribute vec4 aFinish;
varying vec3 vShape;
varying vec3 vShapeNormal;
varying mat3 vTurn;
varying vec4 vColour;
varying vec4 vFinish;
`,wM=`#include <begin_vertex>
  vShape = position;
  vShapeNormal = normal;
  vTurn = normalMatrix;
#ifdef USE_SKINNING
  vTurn = normalMatrix * mat3(skinMatrix);
#endif
#ifdef USE_INSTANCING
  vTurn = normalMatrix * mat3(instanceMatrix);
  vTurn = mat3(normalize(vTurn[0]), normalize(vTurn[1]), normalize(vTurn[2]));
#endif
  vColour = vec4(aColour.x * 2.0 - 0.5, aColour.yzw);
  vFinish = aFinish;
`,MM=`
${Zf}
uniform float uTime;
varying vec3 vShape;
varying vec3 vShapeNormal;
varying mat3 vTurn;
varying vec4 vColour;
varying vec4 vFinish;
#ifdef RELIEF
  uniform sampler2D uRelief;
  uniform vec2 uReliefScale;
#endif
`,bM=`
  float open = vFinish.z;
  float mottle = 0.5;
  float hue = vColour.x;
  float light = vColour.z;
  roughnessFactor = vFinish.x;
#ifdef RELIEF
  {
    vec3 n = normalize(vShapeNormal);
    vec3 w = n * n;
    w *= w;
    w /= w.x + w.y + w.z;
    vec3 p = vShape * uReliefScale.x;
    vec4 rx = texture2D(uRelief, p.zy);
    vec4 ry = texture2D(uRelief, p.xz + 0.37);
    vec4 rz = texture2D(uRelief, p.xy + 0.71);
    vec3 slope = w.x * vec3(0.0, rx.yx * 2.0 - 1.0) + w.z * vec3(rz.xy * 2.0 - 1.0, 0.0);
    slope.xz += w.y * (ry.xy * 2.0 - 1.0);
    float relief = vFinish.w;
    normal = normalize(normal + vTurn * slope * uReliefScale.y * relief);
    vec2 extra = w.x * rx.ba + w.y * ry.ba + w.z * rz.ba;
    open *= mix(1.0, 0.4 + 0.6 * smoothstep(0.1, 0.7, extra.x), relief);
    mottle = mix(0.5, extra.y, relief);
  }
#endif
#ifdef IRIDESCENT
  float facing = saturate(abs(dot(normal, normalize(vViewPosition))));
  hue += vColour.a * (uTime * ${jf} + (mottle - 0.5) * 0.08 + (1.0 - facing) * 0.32);
#endif
  vec3 own = hueColour(hue, vColour.y, light);
#ifdef IRIDESCENT
  metalnessFactor = 0.6 * vColour.a;
  totalEmissiveRadiance += own * 0.08 * vColour.a * open * pow(1.0 - facing, 1.5);
#endif
  diffuseColor.rgb *= own * (0.35 + 0.65 * open) * (0.6 + 0.8 * mottle);
  roughnessFactor = clamp(roughnessFactor + (mottle - 0.5) * 0.2 + (1.0 - open) * 0.2, 0.04, 1.0);`,SM=`
#define LACQUER_BLUR 6.0
  reflectedLight.directDiffuse *= 0.4 + 0.6 * open;
  reflectedLight.indirectDiffuse *= open;
  reflectedLight.indirectSpecular *= open;
#ifdef ENVMAP_TYPE_CUBE_UV
  if (vFinish.y > 0.0) {
    vec3 smoothNormal = normalize(mix(geometryNormal, normal, 0.35));
    vec3 bounce = inverseTransformDirection(reflect(-geometry.viewDir, smoothNormal), viewMatrix);
    float grazing = pow(1.0 - saturate(dot(smoothNormal, geometry.viewDir)), 5.0);
    reflectedLight.indirectSpecular +=
      vFinish.y * open * (0.04 + 0.5 * grazing) * bilinearCubeUV(envMap, bounce, LACQUER_BLUR) * envMapIntensity;
  }
#endif
#ifndef IRIDESCENT
  if (vColour.a > 0.0) {
    // Light that entered on the far side: wraps past the terminator, and shines through towards the viewer.
    vec3 deep = diffuseColor.rgb * sqrt(diffuseColor.rgb);
    vec3 toKey = directionalLights[0].direction;
    float lit = dot(normal, toKey);
    float wrap = saturate((lit + 0.7) / 1.7) - saturate(lit);
    float through = pow(saturate(-dot(geometry.viewDir, toKey)), 3.0);
    reflectedLight.directDiffuse += vColour.a * open * deep * directionalLights[0].color * (0.9 * wrap + 0.8 * through);
  }
#endif`;function Os(i={}){var n,r,s;const e=new Nr({metalness:0,envMapIntensity:i.env??1.1,side:i.side??Ps,skinning:!!i.skinning});Object.assign(e.defines,Hw({RELIEF:i.relief,IRIDESCENT:Ts}));const t={uTime:Ii,uRelief:{value:((n=i.relief)==null?void 0:n.texture)??null},uReliefScale:{value:new $((r=i.relief)==null?void 0:r.scale,(s=i.relief)==null?void 0:s.strength)}};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=_M+o.vertexShader.replace("#include <begin_vertex>",wM),o.fragmentShader=MM+o.fragmentShader.replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>"+bM).replace("#include <aomap_fragment>",SM)},e.customProgramCacheKey=()=>"surface",e}const{rnd:Lr,rr:es,pick:TM}=Gt(9753),Jf=i=>Os({relief:{...pa,scale:i}}),$n=Di(5,5,4,81);function Hl(i,e,t){const{dir:n,rr:r}=Gt(i),s=Array.from({length:9},()=>({n:n(),d:r(.62,.95)})),o=da(a=>Math.log(s.reduce((c,{n:h,d})=>c+Math.exp(9*(h.dot(a)-d)),Math.exp(9*(a.length()-1))))/9*.8,{centre:T(),reach:1.2,rings:e,sides:t});return If(o,a=>a.multiplyScalar(.94+.16*$n(a.x*.4+.5,a.y*.3+a.z*.4+.5))),fa(o,({x:a,y:l,z:c})=>({light:Le(.6,1,$n(a*.7+.2,c*.7+l*.5)),rough:.85,open:Y(-.6,.35,l)}))}const zt={x:-3.6,z:-2.6,turn:.5,long:1.9,tall:.3,wide:1.35};function EM(){const i=da(({x:n,y:r,z:s})=>(Math.hypot(Math.max(0,Math.abs(r)-.62),Math.max(0,(Math.abs(n)**3+Math.abs(s)**3)**.3333333333333333-.62))-.3)*.8,{centre:T(),reach:1.8,rings:110,sides:150}),e=n=>$n(.5,n*1.35+.31);If(i,n=>{const r=Math.atan2(n.z,n.x)/it+.5,s=Y(.55,.85,Math.hypot(n.x,n.z)),o=.42*($n(r*2,.3)-.5)+.26*(e(n.y)-.5)+.2*($n(r*5,n.y*.25)-.5);n.x*=1+o*s,n.z*=1+o*s,n.y+=.14*($n(n.x*.5+.5,n.z*.5+.5)-.5)*(1-.4*s),n.set(n.x*zt.long,n.y*zt.tall,n.z*zt.wide)}),fa(i,({x:n,y:r,z:s},o)=>{const a=Y(.5,.9,o.y),l=Te(e(r/zt.tall)*5%1-.5,.25),c=a*Y(.56,.68,$n(n*.45+.1,s*.45+.6));return{hue:Le(Le(.07,.045,l),.13,c),sat:Le(Le(.24,.32,l),.14,c),light:Le(.35-.1*l*(1-a),.47,.7*c)*Le(.8,1.15,$n(n*.9,s*.9)),rough:.88,open:Y(-.3,.1,r)*(.8+.2*o.y)}}),i.deleteAttribute("uv");const t=new tt(i,Jf(.8));t.castShadow=t.receiveShadow=!0,t.position.set(zt.x,pt(zt.x,zt.z)+zt.tall*.62,zt.z),t.rotation.set(.05,zt.turn,-.06),yt.add(t)}EM();const AM=[9270886,7167834,10849656,8151122,6051160,11903373],LM=5.6,Uc=[{x:zt.x,z:zt.z,r:2}];function Vl(i,e){e.deleteAttribute("uv");const t=[],n=i.map(({x:r,z:s,size:o})=>{const a=new Xe().setFromEuler(new On(es(-.3,.3),Lr()*it,es(-.3,.3))),l=T(o*es(.95,1.4),o*es(.55,.85),o);return t.push(new ce(TM(AM)).convertSRGBToLinear().multiplyScalar(es(.75,1.1))),new he().compose(T(r,pt(r,s)+l.y*.3,s),a,l)});return zc(e,Jf(.5),n,yt,t)}const Wl=(i,e)=>{const[t,n]=[Lr()*it,Le(i,e,Math.sqrt(Lr()))];return{x:Math.cos(t)*n,z:Math.sin(t)*n}},ql=({x:i,z:e})=>Math.hypot(i-zt.x,e-zt.z)>1.7,CM=()=>Array.from({length:4},()=>Wl(0,13)).reduce((i,e)=>pt(i.x,i.z)<pt(e.x,e.z)?i:e);[5,8,13].forEach(i=>{const e=Array.from({length:40},()=>({...Wl(1,14),size:Le(.03,.085,Lr()**2)})),t=Array.from({length:14},()=>({...Wl(LM,17),size:Le(.12,.55,Lr()**2.4)}));Vl(t.filter(ql),Hl(i,24,34)),Vl(e.filter(ql),Hl(i+1,9,13))});const RM=Array.from({length:1300},()=>({...CM(),size:Le(.007,.03,Lr()**2)}));Vl(RM.filter(ql),Hl(12,5,7)).castShadow=!1;const{rnd:ll,rr:ss}=Gt(6420),Hu=ua(9666671);function PM(i){const e=n=>.8+.1*Math.cos(5*n+.5)+.09*Math.cos(2*n+1)+.05*Math.cos(9*n),t=n=>Tn(5,16,(r,s)=>{const o=n*s*it,a=r*e(o),[l,c]=[a*Math.sin(o),a*Math.cos(o)];return T(l,i*(.4*l*l+.22*c*c)+n*.045*Math.sqrt(1-r**6),c)},{closed:!0});return fa(ha.mergeBufferGeometries([t(1),t(-1)]),({x:n,z:r})=>({...Hu,light:Hu.light*(.85+.3*Te(Math.hypot(n,r)-.85,.2)),rough:.92,relief:.8}))}const IM=(i,e)=>Uc.some(t=>Math.hypot(t.x-i,t.z-e)<t.r);function $f(){const[i,e,t]=[ll()*it,Le(.8,8,Math.sqrt(ll())),ss(.05,.13)],[n,r]=[Math.cos(i)*e,Math.sin(i)*e];return IM(n,r)?$f():{x:n,z:r,up:0,vx:0,vz:0,vUp:0,turn:ll()*it,spin:0,lean:new Xe().setFromEuler(new On(ss(-.2,.2),0,ss(-.2,.2))),scale:T(t,t,t*ss(.6,1.1))}}const Vu=T(0,1,0),[DM,FM,Wu,qu,zM]=[T(),T(),new Xe,new Xe,new he];function Qf({x:i,z:e,up:t,turn:n,lean:r,scale:s}){return Wu.setFromUnitVectors(Vu,Yf(i,e,.06,FM)),qu.setFromAxisAngle(Vu,n),zM.compose(DM.set(i,pt(i,e)+.05*s.x+t,e),Wu.multiply(qu).multiply(r),s)}const Kf=[.7,1.5].map(i=>{const e=Array.from({length:65},$f),t=zc(PM(i),Os({relief:{...pa,scale:.35}}),e.map(n=>Qf(n).clone()),yt);return t.instanceMatrix.setUsage(Mr),{flakes:e,mesh:t}}),NM=i=>i.up===0&&i.vUp===0&&Math.abs(i.vx)+Math.abs(i.vz)+Math.abs(i.spin)<.001;function ep(i,e,t,n){Kf.forEach(({flakes:r})=>r.forEach(s=>{const[o,a]=[s.x-i,s.z-e],l=Math.hypot(o,a);if(l>t||l<1e-4)return;const c=n*(1-l/t);s.vx+=o/l*c,s.vz+=a/l*c,s.spin+=ss(-8,8)*c,s.vUp=Math.max(s.vUp,c*.9)}))}function BM(i,e){const t=Math.exp(-e*(i.up>0?.5:7));i.x+=i.vx*e,i.z+=i.vz*e,i.turn+=i.spin*e,i.vx*=t,i.vz*=t,i.spin*=Math.exp(-e*5),i.vUp-=e*6,i.up+=i.vUp*e,i.up<=0&&(i.up=i.vUp=0)}function OM(i){Kf.forEach(({flakes:e,mesh:t})=>e.forEach((n,r)=>{NM(n)||(BM(n,i),t.setMatrixAt(r,Qf(n)),t.instanceMatrix.needsUpdate=!0)}))}const{rnd:tp,rr:Kn}=Gt(3141),ga=260,np=90,kc=ga+np,va=new Be,Us=(i,e)=>{const t=new De(new Float32Array(kc*e),e).setUsage(Mr);return va.setAttribute(i,t),t},Xu=Us("position",3),Yu=Us("aThrown",3),Xl=Us("aBorn",1),ju=Us("aFloor",1),Zu=Us("aKind",1);Xl.array.fill(-1e4);va.setAttribute("aPuff",new De(Float32Array.from({length:kc},(i,e)=>e<ga?0:1),1));va.setAttribute("aSeed",new De(Float32Array.from({length:kc},tp),1));const Gc=new df(va,new Qt({transparent:!0,depthWrite:!1,uniforms:{uTime:Ii,uPixel:Bc},vertexShader:`
      attribute vec3 aThrown;
      attribute float aBorn, aPuff, aSeed, aFloor, aKind;
      uniform float uTime, uPixel;
      varying vec4 vTint;
      varying float vPuff;
      void main() {
        float age = uTime - aBorn;
        float life = mix(1.6 + 1.6 * aSeed, 0.9 + 0.8 * aSeed, aPuff);
        // Crumbs fly and fall; dust slows, spreads and hangs.
        float slowed = (1.0 - exp(-3.0 * age)) / 3.0;
        vec3 p = position + mix(aThrown * age - vec3(0.0, 2.6 * age * age, 0.0), aThrown * slowed, aPuff);
        p.y = max(p.y, aFloor + 0.005);
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        float t = clamp(age / life, 0.0, 1.0);
        float size = mix(0.005 + 0.008 * aSeed, 0.05 + 0.3 * sqrt(t), aPuff);
        float shown = step(0.0, age) * step(age, life);
        vec3 dirt = mix(vec3(0.42, 0.36, 0.34), vec3(0.3, 0.2, 0.12), aKind);
        vTint = vec4(mix(dirt, vec3(0.46, 0.43, 0.48), aPuff), shown * mix(1.0 - t * t, 0.24 * (1.0 - t) * smoothstep(0.0, 0.08, t), aPuff));
        vPuff = aPuff;
        gl_PointSize = shown * min(2.0 * size / (-view.z * uPixel), 260.0);
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      varying vec4 vTint;
      varying float vPuff;
      void main() {
        if (vTint.a <= 0.0) discard;
        float r = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vTint.rgb, vTint.a * mix(smoothstep(1.0, 0.7, r), exp(-3.5 * r * r) * smoothstep(1.0, 0.7, r), vPuff));
      }`}));Gc.frustumCulled=!1;Gc.renderOrder=105;yt.add(Gc);let cl=0,hl=0;function ip(i,e,t,n,r){const s=tp()*it;Xu.setXYZ(i,e.x+Kn(-.03,.03),e.y,e.z+Kn(-.03,.03)),Yu.setXYZ(i,Math.sin(s)*t,n,Math.cos(s)*t),Xl.setX(i,Ii.value),ju.setX(i,pt(e.x,e.z)),Zu.setX(i,r?1:0),[Xu,Yu,Xl,ju,Zu].forEach(o=>o.needsUpdate=!0)}function rp(i,e,t,n){ip(cl,i,e,t,n),cl=(cl+1)%ga}function sp(i,e){for(let t=0;t<Math.ceil(5*e);t++)ip(ga+hl,i,Kn(.05,.6)*e,Kn(.05,.4)*e,!1),hl=(hl+1)%np;for(let t=0;t<Math.round(9*e);t++)rp(i,Kn(.1,.9)*e,Kn(.3,1.2)*Math.sqrt(e),!1)}const UM=i=>rp(i,Kn(0,.15),Kn(-.05,.1),!0),{rnd:Vo,rr:_n,pick:kM}=Gt(8642),Yl=ua(9141357),Ju=Di(4,24,3,17),op=new Je({...Yl,rough:.85});function ks(i,e){const t=new kt(i.map(([s,o,a])=>T(s,pt(s,o)+e*.8+a,o))),n=Array.from({length:5},()=>_n(.1,.9)),r=s=>e*(1-.55*s)*(1+.35*n.reduce((o,a)=>o+Te(s-a,.018),0));op.add(Rt(t,Ze(r,.006,.01),{rings:110,sides:18,section:(s,o)=>1+.16*(Ju(s/it,o)-.5)-.12*Te(Math.cos(s*2.5+o*2),.1)}),({x:s,y:o,z:a})=>({...Yl,light:Yl.light*Le(.7,1.3,Ju((s+o*3)*.7,a*.7)),open:.85}))}ks([[2.5,-2.3,0],[3.3,-1.75,.02],[4.1,-1.7,.03],[4.9,-1.95,.02],[6.3,-1.3,.02]],.062);ks([[3.55,-1.72,.02],[3.75,-1.1,.1],[4.1,-.6,.12],[4.6,-.2,.02]],.036);ks([[4.8,-1.9,.03],[5.1,-2.5,.14],[5.7,-2.9,.22]],.026);ks([[-4.3,2.7,0],[-3.4,3.1,.03],[-2.7,3.25,.02],[-1.9,3.95,.01]],.044);ks([[-3.2,3.15,.02],[-3.1,3.6,.12],[-3.3,4.1,.16]],.022);op.build(yt,Os({relief:{...pa,scale:1.4}}));function GM(i,e,t,n,r,s){const o=_n(.007,.0125),[a,l]=[Math.cos(n),Math.sin(n)],c=Tn(7,2,(u,f)=>{const p=(f*2-1)*o*(1-u**1.7),v=t*u*e+r*u**3*e,x=e*(u-.35*r*u**3),g=.5*Math.abs(p);return T(i.x+(v+g)*a-p*l,x,i.z+(v+g)*l+p*a)}),{uv:h}=c.attributes,d=new Float32Array(h.count*3);for(let u=0;u<h.count;u++)s.clone().multiplyScalar(Le(.35,1.4,Y(0,.6,h.getX(u)))).toArray(d,u*3);return c.setAttribute("color",new De(d,3)),c}const HM=[11770474,10258008,13087108,8351824,9210466],$u=(i,e)=>ha.mergeBufferGeometries(Array.from({length:i},()=>{const t=Vo()*it,n=.06*Math.sqrt(Vo());return GM(T(n*Math.cos(t),0,n*Math.sin(t)),e*_n(.35,1),_n(.05,.6),t+_n(-.6,.6),_n(0,.65)**1.5,new ce(kM(HM)).convertSRGBToLinear())}));function VM(){const i=new Nr({vertexColors:!0,roughness:.75,metalness:0,side:Bi,envMapIntensity:.5});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:Ii,uBody:Oc}),e.vertexShader=`uniform float uTime;
uniform vec4 uBody;
`+e.vertexShader.replace("#include <project_vertex>",`
  vec4 stood = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
  vec4 root = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  float gust = 0.5 + 0.5 * sin(uTime * 0.7 + root.x * 0.35);
  stood.xz += uv.x * uv.x * (0.012 + 0.05 * gust) * vec2(sin(uTime * 2.3 + root.x * 1.7 + position.x * 9.0), cos(uTime * 1.9 + root.z * 1.3));
  // Pushed aside by the scorpion as it passes.
  vec2 off = stood.xz - uBody.xy;
  off -= uBody.zw * clamp(dot(off, uBody.zw), -1.6, 1.7);
  float press = (1.0 - smoothstep(0.3, 1.0, length(off))) * uv.x;
  stood.xz += normalize(off + vec2(1e-4, 0.0)) * press * 0.5;
  stood.y = mix(stood.y, root.y, 0.7 * press);
  vec4 mvPosition = viewMatrix * stood;
  gl_Position = projectionMatrix * mvPosition;`)},i.customProgramCacheKey=()=>"grass",i}const WM=[[-1.9,-3.7],[-5.5,-1.9],[-3.7,-4.3],[4.5,-2.3],[-3.9,3.4]],qM=i=>{const e=Array.from({length:i},()=>{const[t,n]=[Vo()*it,_n(5.8,17)];return[Math.cos(t)*n,Math.sin(t)*n]});return[...WM.map(([t,n])=>[t+_n(-.3,.3),n+_n(-.3,.3)]),...e].map(([t,n])=>new he().compose(T(t,pt(t,n)-.02,n),new Xe().setFromAxisAngle(T(0,1,0),Vo()*it),T(1,1,1).multiplyScalar(_n(.7,1.2))))};[$u(38,.8),$u(26,.5)].forEach(i=>{const e=zc(i,VM(),qM(22),yt);Bs(t=>e.castShadow=t.shadow>1024)});const yr=[{from:T(-6.6,6,-1.8),colour:new ce(.8,.87,1),power:2.5},{from:T(5,3,-6),colour:Ts?new ce(.2,.75,1):new ce(.55,.65,1),power:.8},{from:T(6,1.8,4),colour:Ts?new ce(1,.3,.75):new ce(1,.72,.5),power:.6}].map(i=>({...i,towards:i.from.clone().normalize()})),[Fi,XM,YM]=yr,Qu=T(Fi.from.x,2.1,Fi.from.z).normalize(),Ti=i=>`vec3(${i.toArray().map(e=>e.toFixed(4)).join()})`,jM=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float hash3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float clouds(vec3 p) { return 0.55 * noise(p) + 0.28 * noise(p * 2.1 + 3.7) + 0.17 * noise(p * 4.3 + 8.1); }
/** Smooth noise round the compass, joining up with itself. */
float ridge(float turn, float cells, float seed) {
  float x = turn * cells, i = floor(x), f = x - i;
  return mix(hash(vec2(mod(i, cells), seed)), hash(vec2(mod(i + 1.0, cells), seed)), f * f * (3.0 - 2.0 * f));
}
/** Flat-topped hills with crumbling skirts. */
float mesas(float turn, float cells, float seed) {
  float shape = ridge(turn, cells, seed) + 0.12 * ridge(turn, cells * 7.0, seed + 1.0);
  return smoothstep(0.52, 0.64, shape) * (0.75 + 0.25 * ridge(turn, cells * 2.0, seed + 4.0)) + 0.35 * smoothstep(0.2, 0.6, shape) + 0.05 * ridge(turn, cells * 23.0, seed + 2.0);
}
/** Stars sit on a grid of cells over the sphere; only a few cells hold one. */
vec3 stars(vec3 d, float scale, float rare) {
  vec3 p = d * scale, cell = floor(p), off = fract(p) - 0.5;
  float pick = hash3(cell + 0.5);
  off -= 0.5 * (vec3(hash3(cell + 7.0), hash3(cell + 13.0), hash3(cell + 19.0)) - 0.5);
  float bright = step(rare, pick) * exp(-dot(off, off) * 70.0) * (0.35 + 0.65 * hash3(cell + 29.0));
  return bright * mix(vec3(1.0, 0.82, 0.68), vec3(0.72, 0.84, 1.0), hash3(cell + 41.0));
}
vec3 skyAt(vec3 d) {
  float up = d.y;
  float turn = atan(d.x, d.z) / ${it.toFixed(5)} + 0.5;
  vec3 haze = ${Ti(bs.color)};
  float toMoon = dot(d, ${Ti(Qu)});
  vec3 c = mix(vec3(0.15, 0.165, 0.31), vec3(0.055, 0.075, 0.19), smoothstep(0.0, 0.35, up));
  c = mix(c, vec3(0.018, 0.024, 0.075), smoothstep(0.2, 0.9, up));
  // The Milky Way, with dark lanes along its middle.
  float across = dot(d, normalize(vec3(0.62, 0.42, -0.66)));
  float cloud = clouds(d * 5.0);
  float band = exp(-across * across * 16.0) * smoothstep(0.25, 0.75, cloud);
  float lane = exp(-pow((across + 0.05 * (cloud - 0.5)) * 14.0, 2.0)) * smoothstep(0.35, 0.65, clouds(d * 9.0 + 4.0));
  c += band * (1.0 - 0.8 * lane) * mix(vec3(0.16, 0.13, 0.27), vec3(0.3, 0.24, 0.29), cloud) * smoothstep(0.02, 0.3, up);
  float clear = smoothstep(0.03, 0.25, up) * (1.0 - 0.85 * smoothstep(0.93, 1.0, toMoon));
  c += clear * (1.1 * stars(d, 42.0, 0.975) + 0.7 * stars(d, 95.0, 0.965 - 0.05 * band));
  // The moon: a halo, then a disc with grey seas, fading at the limb.
  c += vec3(0.24, 0.3, 0.5) * (0.5 * exp((toMoon - 1.0) * 28.0) + 0.5 * exp((toMoon - 1.0) * 260.0));
  float away = acos(clamp(toMoon, -1.0, 1.0)) / 0.05;
  float disc = smoothstep(1.03, 0.97, away);
  if (disc > 0.0) {
    float seas = smoothstep(0.42, 0.62, clouds(d * 46.0 + 5.0));
    float craters = clouds(d * 160.0);
    c = mix(c, vec3(1.0, 0.97, 0.9) * mix(1.0, 0.68, seas) * (0.88 + 0.2 * craters) * (0.72 + 0.28 * sqrt(max(0.0, 1.0 - away * away))), disc);
  }
  float far = 0.012 + 0.075 * mesas(turn, 11.0, 21.0), near = 0.004 + 0.04 * mesas(turn, 17.0, 41.0);
  float soft = fwidth(up) + 0.001;
  float moonward = 0.5 + 0.5 * dot(normalize(d.xz + 1e-5), normalize(${Ti(Qu)}.xz));
  c = mix(c, mix(haze, vec3(0.13, 0.15, 0.28), 0.5 * moonward), smoothstep(far + soft, far - soft, up));
  c = mix(c, haze * (0.82 + 0.18 * smoothstep(0.0, near, up)), smoothstep(near + soft, near - soft, up));
  return mix(haze, c, smoothstep(0.0, 0.012, up));
}`,ap=new gf(100,48,32),lp=(i,e)=>new Qt({side:ut,depthWrite:!1,extensions:{derivatives:!0},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * ${e?"vec4(mat3(modelViewMatrix) * position, 1.0)":"modelViewMatrix * vec4(position, 1.0)"};
      }`,fragmentShader:`varying vec3 vDirection;
${jM}
void main() { vec3 d = normalize(vDirection); gl_FragColor = vec4(${i}, 1.0); ${e?"":`
#include <encodings_fragment>
`} }`}),Hc=new tt(ap,lp("skyAt(d) + (hash(gl_FragCoord.xy) - 0.5) / 255.0",!0));Hc.frustumCulled=!1;Hc.renderOrder=100;yt.add(Hc);function vi(i,e,t,n,r){const s=new he().lookAt(i,T(),T(0,1,0)),[o,a,l]=[T(),T(),T()];s.extractBasis(o,a,l);const c=(h,d)=>`smoothstep(1.3, 0.5, abs(dot(d, ${Ti(h)})) * ${(2*i.length()/d).toFixed(3)} / max(0.05, dot(d, ${Ti(l)})))`;return`${Ti(n.clone().multiplyScalar(r))} * ${c(o,e)} * ${c(a,t)} * step(0.0, dot(d, ${Ti(l)}))`}function ZM(){const i=[vi(T(-13,11,-4),9,7,Fi.colour,6),vi(T(9,12,10),6,12,new ce(.7,.8,1),2.6),vi(T(12,6,-13),7,13,XM.colour,4.2),vi(T(14,3,8),7,9,YM.colour,2.6),vi(T(-9,7,13),7,8,new ce(.55,.45,1),2.4),vi(T(0,18,-2),17,6,new ce(.7,.78,1),3),vi(T(0,-14,.01),34,34,new ce(.4,.34,.34),.55)],e=new zr;e.add(new tt(ap,lp(["3.0 * pow(skyAt(d), vec3(2.2))",...i].join(`
 + `),!1)));const t=new Bw(Qe),{texture:n}=t.fromScene(e,.02,.1,160);return t.dispose(),n}yt.environment=ZM();const Bt=new Tf(Fi.colour,Fi.power);yt.add(Bt,Bt.target);Bt.castShadow=!0;const os=5.2;Object.assign(Bt.shadow.camera,{left:-os,right:os,top:os,bottom:-os,near:1,far:26});Bt.shadow.bias=-5e-4;Bt.shadow.normalBias=.015;Bt.shadow.radius=2;const Ku=Bt.shadow;Bs(i=>{var e;Bt.shadow.mapSize.set(i.shadow,i.shadow),(e=Ku.map)==null||e.dispose(),Ku.map=null});const[cp,hp]=[T(),T()];new he().lookAt(Fi.towards,T(),T(0,1,0)).extractBasis(cp,hp,T());function JM(i){const e=2*os/Bt.shadow.mapSize.x;Bt.target.position.copy(i),[cp,hp].forEach(t=>{const n=i.dot(t);Bt.target.position.addScaledVector(t,Math.round(n/e)*e-n)}),Bt.position.copy(Fi.towards).multiplyScalar(12).add(Bt.target.position)}const{rr:ul,dir:$M,rnd:ed}=Gt(90210),QM=.22,KM=1.5;function e1(i){const e=[],t=[];for(let r=0;r<i;r++)e.push(-1,r/i,0,1,r/i,0);e.push(0,1,0);const n=i*2;for(let r=0;r<i-1;r++){const s=r*2;t.push(s,s+1,s+2,s+1,s+3,s+2)}return t.push(n-2,n-1,n),{position:new Ye(e,3),index:t}}const t1={uToLight:{value:yr.map(i=>i.towards)},uLightColour:{value:yr.map(i=>i.colour.clone().multiplyScalar(i.power))}},n1=`
${Zf}
attribute vec3 aRoot;
attribute vec3 aDir;
attribute vec3 aCurl;
attribute vec3 aStrand; // radius, phase, joint
uniform sampler2D uJoints;
uniform float uJointsSize;
vec4 jointColumn(float k) {
  float at = aStrand.z * 4.0 + k;
  return texture2D(uJoints, (vec2(mod(at, uJointsSize), floor(at / uJointsSize)) + 0.5) / uJointsSize);
}
uniform float uTime, uSway, uWiden;
vec3 strandAt(float t) {
  vec3 drift = aCurl * sin(uTime * 1.7 + aStrand.y) + aCurl.yzx * cos(uTime * 1.1 + aStrand.y * 2.0);
  return aRoot + aDir * t + (aCurl + drift * uSway) * t * t;
}
float strandRadius(float t) { return aStrand.x * uWiden * (1.0 - 0.93 * pow(t, 1.6)); }
attribute vec3 aOut;
attribute vec3 aColour;
uniform float uPixel;
varying vec3 vTangent, vAcross, vView, vOut, vColour;
varying float vFog, vSide, vAlong, vFade;
void main() {
  float t = position.y;
  mat4 joint = mat4(jointColumn(0.0), jointColumn(1.0), jointColumn(2.0), jointColumn(3.0));
  mat4 toView = viewMatrix * joint;
  vec4 view = toView * vec4(strandAt(t), 1.0);
  vTangent = normalize(mat3(toView) * (aDir + 2.0 * aCurl * t));
  vView = normalize(-view.xyz);
  vAcross = normalize(cross(vTangent, vView));
  vOut = normalize(mat3(toView) * aOut);
  float radius = strandRadius(t);
  float least = 0.6 * -view.z * uPixel;
  // Strands right in front of the lens melt away instead of blocking the view.
  vFade = clamp(radius / least, 0.0, 1.0) * smoothstep(0.35, 1.0, -view.z);
  view.xyz += vAcross * position.x * max(radius, least);
  vSide = position.x;
  vAlong = t;
  // Colours drift around the wheel with the shell.
  float hue = aColour.x * 2.0 - 0.5 + uTime * ${jf} + 0.1 * t;
  vColour = hueColour(hue, aColour.y, aColour.z);
  vFog = -view.z;
  gl_Position = projectionMatrix * view;
}`,i1=`
#include <common>
uniform float uRootShade, uCoat, uShine, uFogDensity;
uniform vec3 uToLight[${yr.length}];
uniform vec3 uLightColour[${yr.length}];
uniform vec3 uFogColour;
varying vec3 vTangent, vAcross, vView, vOut, vColour;
varying float vFog, vSide, vAlong, vFade;
void main() {
  vec3 T = normalize(vTangent);
  vec3 V = normalize(vView);
  vec3 N = normalize(vAcross * vSide + V * sqrt(max(0.0, 1.0 - vSide * vSide)));
  vec3 O = normalize(vOut);
  float deep = mix(uRootShade, 1.0, smoothstep(0.0, 0.75, vAlong));
  vec3 colour = vColour * (0.8 + 0.35 * vAlong);
  float up = inverseTransformDirection(normalize(mix(N, O, uCoat)), viewMatrix).y;
  vec3 lit = colour * mix(vec3(0.2, 0.13, 0.1), vec3(0.3, 0.27, 0.36), 0.5 + 0.5 * up);
  for (int i = 0; i < ${yr.length}; i++) {
    vec3 L = normalize((viewMatrix * vec4(uToLight[i], 0.0)).xyz);
    float TL = dot(T, L);
    float across = sqrt(max(0.0, 1.0 - TL * TL));
    // The coat turns away from the light as a whole, softly, because light filters between strands.
    float faces = mix(0.35 + 0.65 * max(0.0, dot(N, L)), smoothstep(-0.45, 0.85, dot(O, L)), uCoat);
    vec3 H = normalize(L + V);
    float TH = dot(T, H) + 0.08;
    float sheen = pow(max(0.0, 1.0 - TH * TH), 48.0) * across * faces;
    float through = pow(max(0.0, -dot(V, L)), 3.0) * vAlong;
    lit += uLightColour[i] * (colour * (0.6 * across * faces + 0.45 * through) + (uShine * (0.35 + 0.65 * colour)) * sheen);
  }
  gl_FragColor = vec4(lit * deep, vFade);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogColour, 1.0 - exp(-uFogDensity * uFogDensity * vFog * vFog));
}`;function r1(i,e,t,n={}){const{curl:r=.18,sway:s=.12,segments:o=4,thinFrom:a=6}=n,l=t.length,c=t.map(I=>({hair:I,key:ed()})).sort((I,z)=>I.key-z.key),h=new Float32Array(l*3),d=new Float32Array(l*3),u=new Float32Array(l*3),f=new Float32Array(l*3),p=new Int8Array(l*4),v=new Uint8Array(l*4);c.forEach(({hair:I},z)=>{const O=I.dir.clone().setLength(I.length),H=T().crossVectors(O,$M()).setLength(I.length*r*ul(.3,1)),{hue:U,sat:L,light:D}=I.colour;I.root.toArray(h,z*3),O.toArray(d,z*3),H.toArray(u,z*3),f.set([I.radius*ul(.75,1.2),ed()*it,I.joint],z*3),p.set(I.out.clone().normalize().multiplyScalar(127).toArray(),z*4),v.set([(U+.5)/2,L,D*ul(.82,1.12)].map(F=>Ke(F,0,1)*255),z*4)});const{position:x,index:g}=e1(o),m=new Af;m.setIndex(g),m.setAttribute("position",x),m.setAttribute("aRoot",new wi(h,3)),m.setAttribute("aDir",new wi(d,3)),m.setAttribute("aCurl",new wi(u,3)),m.setAttribute("aStrand",new wi(f,3)),m.setAttribute("aOut",new wi(p,4,!0)),m.setAttribute("aColour",new wi(v,4,!0));const S={value:1},E=new Qt({vertexShader:n1,fragmentShader:i1,side:Bi,alphaToCoverage:!0,uniforms:{...t1,uJoints:{value:i.boneTexture},uJointsSize:{value:i.boneTextureSize},uTime:Ii,uPixel:Bc,uWiden:S,uSway:{value:s},uFogColour:{value:bs.color},uFogDensity:{value:bs.density},uRootShade:{value:n.rootShade??.35},uCoat:{value:n.coat??.7},uShine:{value:n.shine??.12}}});let A=l;Bs(I=>A=m.instanceCount=Math.ceil(l*I.hair));const y=T(),P=new tt(m,E);return P.frustumCulled=!1,P.onBeforeRender=(I,z,O)=>{const H=e.getWorldPosition(y).distanceTo(O.position)-KM;m.instanceCount=Math.ceil(A*Ke(a/Math.max(H,.01),QM,1)),S.value=Math.min(2.2,Math.sqrt(l/m.instanceCount)),E.uniformsNeedUpdate=!0},yt.add(P),P}function s1(i,e){const t=i.clone(),n=e==="x"?0:2;[t.attributes.position,t.attributes.normal].forEach(({array:s})=>{const o=s;for(let a=n;a<o.length;a+=3)o[a]*=-1});const r=t.index.array;for(let s=0;s<r.length;s+=3)[r[s+1],r[s+2]]=[r[s+2],r[s+1]];return t}const dl=(i,e)=>i.clone().setComponent(e==="x"?0:2,e==="x"?-i.x:-i.z),o1=(i,e)=>({...i,root:dl(i.root,e),dir:dl(i.dir,e),out:dl(i.out,e)});function Bn({shape:i,hairs:e=[]},t){return{shape:s1(i,t),hairs:e.map(n=>o1(n,t))}}function a1(i){const e=Math.max(4,P0.ceilPowerOfTwo(Math.sqrt(i.bones.length*4))),t=new Float32Array(e*e*4);t.set(i.boneMatrices),i.boneMatrices=t,i.boneTexture=new na(t,e,e,Ot,Fn),i.boneTextureSize=e}class up{constructor(){pi(this,"shapes",[]);pi(this,"hairs",[]);pi(this,"joints",[])}attach(e,t){var f;const n=t instanceof Oe?{frame:t,joints:[t],at:()=>0}:t,{frame:r,at:s}=n,o=n.joints.map(p=>this.idOf(p)),a=o.length-1,l=e.shape.clone(),{position:c}=l.attributes,h=new Uint8Array(c.count*4),d=new Uint8Array(c.count*4),u=T();for(let p=0;p<c.count;p++){const v=Ke(s(u.fromBufferAttribute(c,p)),0,a),x=Math.min(a,Math.floor(v)),g=Math.round((v-x)*255);h.set([o[x],o[Math.min(a,x+1)]],p*4),d.set([255-g,g],p*4)}return l.setAttribute("skinIndex",new De(h,4)),l.setAttribute("skinWeight",new De(d,4,!0)),r.updateWorldMatrix(!0,!1),l.applyMatrix4(r.matrixWorld),this.shapes.push(l),(f=e.hairs)==null||f.forEach(p=>{this.hairs.push({...p,root:p.root.clone().applyMatrix4(r.matrixWorld),dir:p.dir.clone().transformDirection(r.matrixWorld),out:p.out.clone().transformDirection(r.matrixWorld),joint:o[Math.round(Ke(s(p.root),0,a))]})}),this}build(e,t,n){this.joints.forEach(a=>a.updateWorldMatrix(!0,!1));const r=new xc(this.joints);a1(r);const s=new vc(ha.mergeBufferGeometries(this.shapes),e);s.bind(r,new he),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,yt.add(s);const o=this.hairs.length?r1(r,t,this.hairs,n):null;return{mesh:s,coat:o}}idOf(e){const t=this.joints.indexOf(e);return t>=0?t:this.joints.push(e)-1}}const Vc=.36,Es=dt(yt,T(0,Vc,0)),nt=dt(Es),_r=[.17,.21,.25,.27,.29,.3,.34],pr=.31,Jt=_r.reduce((i,e)=>[...i,i[i.length-1]-e],[pr]),zi=_r.reduce((i,e,t)=>{const n=i[t-1]??nt;return[...i,dt(n,T(0,0,t?-_r[t-1]:pr))]},[]);function Wc(i){const e=Jt.findIndex((t,n)=>n===_r.length-1||i>Jt[n+1]);return Ke(e+(Jt[e]-i)/_r[e]-.5,0,_r.length-1)}const fl=[.455,.485,.51,.52,.515,.48,.41,.27];function Wo(i){const e=Wc(i)+.5,t=Ke(Math.floor(e),0,fl.length-2);return Le(fl[t],fl[t+1],Ke(e-t,0,1))}const en=new up,de={carapace:Ft(.56,.3,5061670,.12),tergite:Ft(.53,.29,5784875,.12),trim:Ft(.05,.42,13081941,.35),membrane:Ft(.68,.33,11045468,.4),sternite:Ft(.46,.46,11898706,.35),tail:Ft(.6,.45,11172922,.2),vesicle:Ft(.74,.46,12156986,.45),palp:Ft(.41,.45,11107128,.18),hand:Ft(.36,.47,11039540,.2),finger:Ft(.31,.26,5910296,.1),jaw:Ft(.3,.47,12819030,.3),leg:Ft(.47,.46,12095306,.2),comb:Ft(.14,.55,14269830,.5),dark:gn(1839114),sting:gn(1509895),eye:gn(328711),hair:{...Ft(.08,.3,10119732,0),sat:.5}},{rnd:l1,rr:pl}=Gt(4455);function qo(i,e,t){const n=Math.abs(Ms(e));return 1+Y(.03,.12,t)*Y(.99,.9,t)*i.reduce((s,{at:o,height:a,width:l=.09,beads:c=0})=>s+a*Te(n-o,l)*(c?.62+.38*Math.cos(c*it*t):1),0)}const c1=({swell:i=.12,taper:e=.12})=>Ze(t=>(1-.3*Te(t,.07))*(1+i*Math.sin(Math.PI*t))*(1-e*t)*(1+.1*Te(t-.93,.05)),.05,.05);function ai(i,e){const{length:t,tall:n,wide:r,colour:s,keels:o=[],rings:a=26,sides:l=20}=e,c=c1(e);i.add(Un(h=>({x:t*(h*1.04-.02),tall:n*c(h),wide:r*c(h)}),{rings:a,sides:l,section:(h,d)=>qo(o,h,d)}),({x:h,y:d,z:u})=>{const f=h/t,p=Math.max(0,Math.hypot(d/n,u/r)-1),v=.55*Y(.12,0,f)+.6*Y(.88,.99,f);return{...bn(s,(1-v)*(1+1.2*Math.min(.3,p))),open:(1-.5*v)*(.72+.28*Y(-n,n*.3,d))}})}function As(i,e,t,n,r,s=de.dark){const o=new Sc(T(),T(0,n*.08,n*.5),T(0,0,n));i.add(Rt(o,Ze(a=>r*(1-.9*a),.02,.04),{rings:5,sides:6}),({z:a})=>({...a/n>.4?de.dark:s,rough:.25,coat:.8,relief:0}),Fc(e,t))}const Ur=({length:i,tall:e,wide:t,count:n,reach:r,colour:s=de.hair,stand:o=.6,thick:a=.0015})=>Array.from({length:n},()=>{const l=l1()*it,c=T(0,Math.cos(l),Math.sin(l));return{root:T(pl(.06,.95)*i,e*.96*Math.cos(l),t*.96*Math.sin(l)),out:c,dir:c.clone().multiplyScalar(o*pl(.7,1.3)).setX(1-o*.7),length:pl(...r),radius:a,colour:s}}),dp=[{hip:T(.3,-.1,1),foot:T(1.02,0,1.66),femur:.35,patella:.34,tibia:.27,tarsus:.32,thick:.058},{hip:T(.35,-.105,.84),foot:T(1.36,0,1.08),femur:.41,patella:.39,tibia:.32,tarsus:.36,thick:.063},{hip:T(.37,-.105,.66),foot:T(1.5,0,.18),femur:.47,patella:.45,tibia:.37,tarsus:.4,thick:.067},{hip:T(.36,-.1,.47),foot:T(1.4,0,-.64),femur:.58,patella:.54,tibia:.46,tarsus:.48,thick:.07}],h1=dp.map(({hip:i})=>i),wn={shoulder:T(.31,.005,1.11),femur:.56,patella:.58,hand:.97},Ni=[.5,.56,.62,.7,.86],fp=Gt(2211),{rr:mr}=fp,u1=1.27,d1=.25,qc=T(0,0,.84),f1=Ar(17,23,5),p1=Di(4,5,3,9);function Xc(i,e){const t=Math.abs(e),n=Math.sign(e)||1,r=Y(.86,1,i),s=(.468-.115*i**1.7+.012*Math.sin(Math.PI*i))*(1-.24*r*r),o=Math.min(1,t/.94)*(Math.PI/2),a=Y(.94,1,t),l=s*Math.sin(o)-.045*a,c=Le(d1,u1,i)-(.055*Te(l,.085)+.045*(l/s)**2)*Y(.75,1,i)+.035*(l/s)**2*Y(.2,0,i);let h=Le(.225,.155,i)*Math.cos(o)**.62-.03-.03*a-.05*Y(.93,1,i)*(1-.4*t);const d=Math.hypot(l/.095,(c-qc.z)/.11);h+=.05*Te(d,.95);const u=Te(l,.013)*Y(.75,1.3,d)*Y(0,.06,i)*Y(1,.94,i),f=Te(l-(.04+.62*Math.max(0,.5-i)**.8),.02)*Y(.52,.44,i)*Y(0,.1,i),p=Te(l-(.1+.55*Math.max(0,i-.62)),.018)*Y(.62,.7,i)*Y(.97,.88,i),v=.6+.4*Math.cos(i*150),x=(Te(l-(.085+.62*Math.max(0,.5-i)**.8),.014)*Y(.54,.46,i)+Te(l-(.06+.1*Math.max(0,i-.6)),.012)*Y(.66,.74,i)*Y(.98,.93,i))*v,g=Math.sqrt(Math.max(0,1-(f1.near(i,.5+e*.5)/.34)**2))*Y(.6,1,d)*Y(.95,.8,t),m=Math.max(u,.9*f,.7*p);return h+=.012*x+.0065*g+.016*(p1(i,.5+e*.45)-.5)-.021*m,{point:T(n*l,h,c),furrow:m,ridge:x}}function m1(i,e){const n=(s,o)=>Xc(Ke(i+s,0,1),e+o).point,r=n(.004,0).sub(n(-.004,0)).cross(n(0,-.004).sub(n(0,.004))).normalize();return{point:n(0,0),normal:r.y<0?r.negate():r}}const Ls=new Je({rough:.3,coat:.8}),pp=[],mp=Tn(88,112,(i,e)=>Xc(i,2*e-1).point);pp.push(...Dc(mp,210,fp,(i,e)=>e.y>-.1).map(({point:i,normal:e})=>({root:i,out:e,dir:e.clone().multiplyScalar(mr(.7,1.3)).add(T(0,0,.7)),length:mr(.02,.055),radius:.0014,colour:de.hair})));Ls.add(mp,({x:i,y:e,z:t},n,r)=>{const{furrow:s,ridge:o}=Xc(r.x,2*r.y-1),a=Math.abs(2*r.y-1),l=Math.hypot(i/.1,(t-qc.z)/.12),c=Math.max(Y(.82,.97,a),Y(.94,1,r.x)),h=un(de.carapace,de.trim,.6*c+.2*o);return{...h,light:h.light*(1-.6*s)*Le(.35,1,Y(.5,1.4,l)),open:(1-.65*s)*Y(-.12,.02,e)*(1-.6*Y(.03,0,r.x))}});const g1={...de.eye,rough:.05,coat:1,relief:0};function td(i,e,t){const n=Fc(i,e);Ls.add(new D_(t*.93,t*.24,7,20),{...bn(de.carapace,.4),rough:.35,relief:.4},n),Ls.add(St(t,t,t*.86,12,18),g1,n)}It.forEach(i=>{td(T(i*.046,.189,qc.z+.018),T(i*.8,.62,.3),.036),[[.945,.62,.0205],[.905,.71,.018],[.865,.78,.0145]].forEach(([e,t,n])=>{const{point:r,normal:s}=m1(e,i*t);td(r.addScaledVector(s,n*.1),s.add(T(i*.7,0,.35)),n)})});Ls.add(St(.36,.085,.47,20,32),{...de.membrane,rough:.6,coat:.2,open:.45},T(0,-.075,.76)).add(St(.055,.03,.1,12,18),{...de.sternite,open:.6},T(0,-.165,.56));It.forEach(i=>{h1.forEach((r,s)=>{const o=new Je({rough:.34,coat:.6}),[a,l]=[T(i*.05,-.13,.62+.55*(r.z-.72)),Nn(i,r)];ai(o,{length:a.distanceTo(l)+.03,tall:.058,wide:.088-.004*s,colour:bn(de.sternite,.85),taper:.1,keels:[{at:2.4,height:.08,beads:12}],rings:14,sides:14}),en.attach({shape:o.geometry().applyMatrix4(Iu(a,l))},nt)});const e=new Je({rough:.32,coat:.7}),[t,n]=[T(i*.12,-.075,.95),T(i*.31,.005,1.11)];ai(e,{length:t.distanceTo(n)+.05,tall:.088,wide:.1,colour:bn(de.palp,.9),taper:-.05,swell:.2,keels:[{at:.9,height:.07,beads:7}],sides:30}),en.attach({shape:e.geometry().applyMatrix4(Iu(t,n))},nt)});en.attach({shape:Ls.geometry(),hairs:pp},nt);const v1=i=>i.rotateY(-Math.PI/2);function x1(){const i=new Je({rough:.3,coat:.8,relief:.4}),e=Ze(r=>.066*Math.sin(Math.PI*(.2+.62*r))**.6,.12,.12);i.add(v1(Un(r=>({x:.2*r,tall:e(r)*.95,wide:e(r)}),{rings:26,sides:28})),({z:r})=>({...un(de.jaw,de.finger,.7*Y(.13,.19,r)),light:Le(de.jaw.light,de.finger.light,.6*Y(.13,.19,r)),glow:de.jaw.glow}));const t=new kt([T(.026,.008,.16),T(.036,.006,.215),T(.024,-.012,.265),T(0,-.032,.286)]);i.add(Rt(t,Ze(r=>.025*(1-.82*r),.06,.05),{rings:18,sides:14}),{...de.finger,rough:.22,coat:1,relief:0}),[.3,.5,.7].forEach(r=>As(i,t.getPointAt(r).add(T(-.012,-.004,0)),T(-1,-.3,.3),.024,.009));const n=Array.from({length:46},()=>{const r=T(mr(-.05,.03),mr(-.045,.045),mr(.08,.19));return{root:r,out:T(r.x,r.y,.02),dir:T(-.6,-.5,1),length:mr(.03,.065),radius:.0013,colour:de.hair}});return{shape:i.geometry(),hairs:n}}function y1(){const i=new Je({rough:.22,coat:1,relief:0}),e=new kt([T(0,0,-.012),T(-.012,-.004,.05),T(-.004,-.018,.1),T(.022,-.034,.122)]);return i.add(Rt(e,Ze(t=>.021*(1-.8*t),.08,.05),{rings:18,sides:14}),de.finger),[.4,.6,.78].forEach(t=>As(i,e.getPointAt(t).add(T(.01,-.004,0)),T(1,-.3,.3),.021,.008)),{shape:i.geometry()}}const[nd,id]=[x1(),y1()],_1=It.map(i=>{const e=dt(nt,T(i*.072,.012,1.13)),t=dt(e,T(-i*.022,-.012,.165)),n=i>0?[nd,id]:[Bn(nd,"x"),Bn(id,"x")];return en.attach(n[0],e).attach(n[1],t),{s:i,base:e,tip:t,z:e.position.z}});function w1({femur:i,thick:e}){const t=new Je({rough:.3,coat:.8,relief:.8});return ai(t,{length:i,tall:e*1.12,wide:e*.74,taper:.16,swell:.18,colour:de.leg,keels:[{at:.35,height:.07,beads:14},{at:2.7,height:.1,beads:18}]}),t.add(St(e*.62,e*.7,e*.56,12,18),{...de.membrane,open:.55}),{shape:t.geometry(),hairs:Ur({length:i,tall:e*1.15,wide:e*.8,count:44,reach:[.025,.06]})}}function M1({patella:i,thick:e}){const t=new Je({rough:.3,coat:.8,relief:.8});return ai(t,{length:i,tall:e*.98,wide:e*.7,taper:.2,swell:.26,colour:bn(de.leg,1.05),keels:[{at:1.2,height:.06},{at:2.6,height:.09,beads:16}]}),t.add(St(e*.6,e*.66,e*.52,12,18),{...de.membrane,open:.55}),{shape:t.geometry(),hairs:Ur({length:i,tall:e*1.05,wide:e*.78,count:50,reach:[.025,.065]})}}function b1({tibia:i,thick:e}){const t=new Je({rough:.3,coat:.8,relief:.7}),[n,r]=[e*.68,e*.54];return ai(t,{length:i,tall:n,wide:r,taper:.22,swell:.1,colour:de.leg,rings:20,sides:16}),t.add(St(e*.5,e*.52,e*.44,10,16),{...de.membrane,open:.55}),It.forEach(s=>As(t,T(i*.94,-n*.62,s*r*.4),T(.9,-.75,s*.4),.075,.01,de.leg)),{shape:t.geometry(),hairs:Ur({length:i,tall:n,wide:r,count:80,reach:[.03,.075],stand:.7})}}function S1({tarsus:i,thick:e}){const t=new Je({rough:.3,coat:.8,relief:.5}),n=i-.035,r=n*.56,[s,o]=[e*.5,e*.42];ai(t,{length:r,tall:s,wide:o,taper:.2,swell:.06,colour:bn(de.leg,.95),rings:18,sides:14});const a=new Je({rough:.3,coat:.8,relief:.4});return ai(a,{length:n-r+.012,tall:s*.72,wide:o*.76,taper:.3,swell:.14,colour:bn(de.leg,.72),rings:16,sides:12}),It.forEach(l=>{As(t,T(r*.95,-s*.6,l*o*.4),T(.9,-.7,l*.5),.058,.0085,de.leg);for(let h=0;h<6;h++)As(a,T(.03+(n-r-.05)*h/5,-s*.5,l*o*.32),T(.5,-1,l*.35),.026,.0045);const c=new kt([T(-.012,0,l*.004),T(.022,.012,l*.02),T(.046,-.004,l*.032),T(.054,-.028,l*.034)].map(h=>h.setX(h.x+n-r)));a.add(Rt(c,Ze(h=>.0098*(1-.85*h),.05,.05),{rings:9,sides:7}),{...de.dark,rough:.2,coat:1,relief:0})}),t.join(a,T(r-.006,0,0)),{shape:t.geometry(),hairs:Ur({length:n,tall:Le(s,s*.7,.4),wide:o*.85,count:105,reach:[.018,.05],stand:.75,thick:.0013})}}const T1=dp.flatMap((i,e)=>{const t=[w1(i),M1(i),b1(i),S1(i)];return It.map(n=>{const r=t.map(()=>dt(nt));r.forEach((c,h)=>en.attach(n>0?t[h]:Bn(t[h],"z"),c));const[s,o,a,l]=r;return{plan:i,pair:e,s:n,hip:Nn(n,i.hip),rest:Nn(n,i.foot),femur:s,patella:o,tibia:a,tarsus:l}})}),{rnd:gp,rr:Ri}=Gt(7788);function rd(i,e,t,n){const r=new Je({rough:.29,coat:.85}),s=Math.round(i*24);return ai(r,{length:i,tall:e*.9,wide:e,swell:t,taper:-.04,colour:de.palp,keels:[{at:.72,height:.13,beads:s},{at:2.4,height:.11,beads:s},{at:1.57,height:.05,beads:s}],rings:44,sides:32}),r.add(St(e*.66,e*.64,e*.64,14,22),{...de.membrane,open:.6}),{shape:r.geometry(),hairs:Ur({length:i,tall:e*.95,wide:e*1.05,count:n,reach:[.03,.1]})}}const E1=.45,ml=T(E1,0,-.082),jl=i=>.074*Y(.3,.6,i)+.03*Te(i-.7,.16)-.052*Y(.74,1,i),gl=new kt([T(-.03,0,.005),T(.1,0,-.022),T(.24,0,-.024),T(.38,-.004,.02),T(.49,-.012,.088)]),vp={...de.dark,rough:.25,coat:1,relief:0};function A1(){const i=new Je({rough:.26,coat:.9}),e=[{at:.35,height:.06,beads:22},{at:.95,height:.07,beads:22},{at:1.6,height:.05},{at:2.5,height:.06,beads:22}],t=a=>Math.sin(Math.PI*Math.min(1,.13+.72*a/.5))**.62,n=a=>.058*(1-.8*Y(.45,1.05,a))+.004,r=a=>Y(.57,.4,a),s=Ze(()=>1,.05,.03);i.add(Un(a=>({x:wn.hand*a-.02,y:.014*Y(.4,.7,a)-.03*Y(.75,1,a),z:jl(a),tall:Le(n(a),.13*t(a),r(a))*s(a),wide:Le(n(a)*.92,.168*t(a),r(a))*s(a)}),{rings:72,sides:38,section:(a,l)=>1+(qo(e,a,l)-1)*Y(.62,.5,l)}),({x:a,y:l})=>{const c=a/wn.hand,h=Y(.42,.56,c),d=un(de.hand,de.finger,h),u=Y(.08,0,c);return{...d,light:d.light*(1-.5*u),rough:Le(.26,.2,h),relief:1-.75*h,open:(1-.5*u)*(.75+.25*Y(-.12,.03,l))}}),i.add(St(.066,.062,.062,14,22),{...de.membrane,open:.6});for(let a=0;a<17;a++){const l=.52+.43*a/16,c=(a%4===1?.0125:.0085)*(1-.4*(a/16));i.add(St(c,c,c*1.3,6,8),vp,T(wn.hand*l-.02,.014*Y(.4,.7,l)-.03*Y(.75,1,l),jl(l)-n(l)*.92))}const o=Array.from({length:30},()=>{const[a,l]=[gp()*it,Ri(.08,.5)],c=T(0,Math.cos(a),Math.sin(a));return{root:T(l*wn.hand,.12*t(l)*Math.cos(a),.158*t(l)*Math.sin(a)),out:c,dir:c.clone().setX(.12),length:Ri(.16,.27),radius:.0011,colour:de.hair}});return{shape:i.geometry(),hairs:[...o,...Ur({length:.46,tall:.124,wide:.16,count:190,reach:[.03,.09]}),...L1(.5,.95)]}}const L1=(i,e)=>Array.from({length:50},()=>{const[t,n]=[gp()*it,Ri(i,e)],r=T(0,Math.cos(t),Math.sin(t));return{root:T(n*wn.hand-.02,.035*Math.cos(t),jl(n)+.035*Math.sin(t)),out:r,dir:r.clone().setX(.7),length:Ri(.02,.06),radius:.0013,colour:de.hair}});function C1(){const i=new Je({...de.finger,rough:.2,coat:1,relief:.25}),e=n=>.056*(1-.82*n)+.004;i.add(Rt(gl,Ze(e,.05,.02),{rings:36,sides:20})),i.add(St(.062,.066,.058,16,22));for(let n=0;n<16;n++){const r=.16+.78*n/15,s=(n%4===3?.0125:.0085)*(1-.4*(n/15));i.add(St(s,s,s*1.3,6,8),vp,gl.getPointAt(r).add(T(0,0,e(r)*.97)))}const t=Array.from({length:60},()=>{const n=Ri(.05,.85),r=Ri(0,it),s=T(0,Math.cos(r),Math.sin(r));return{root:gl.getPointAt(n).addScaledVector(s,e(n)*.9),out:s,dir:s.clone().setX(.7),length:Ri(.02,.06),radius:.0013,colour:de.hair}});return{shape:i.geometry(),hairs:t}}const xp=[rd(wn.femur,.082,.16,90),rd(wn.patella,.094,.26,120),A1(),C1()],R1=xp.map(i=>Bn(i,"z")),P1=It.map(i=>{const[e,t,n]=[dt(nt),dt(nt),dt(nt)],r=dt(n,T(ml.x,ml.y,i*ml.z));return[e,t,n,r].forEach((s,o)=>en.attach((i>0?xp:R1)[o],s)),{s:i,shoulder:Nn(i,wn.shoulder),femur:e,patella:t,palm:n,finger:r}}),yp=Gt(3344),{rr:sd}=yp,I1=i=>i.rotateY(Math.PI/2),D1=Ar(9,31,6),rr=1.46,Xo=zi.length-1;function F1(i){const[e,t]=[Jt[i]+.045,Jt[i+1]-.035],n=(a,l)=>{const c=Math.abs(l),h=.55+.45*Math.cos(a*34+i),d=(Te(l,.035)+(i>1?.8*Te(c-.42,.035):0)+(i===Xo?.9*Te(c-.8,.04):0))*h*Y(.25,.4,a)*Y(.95,.88,a),u=Math.sqrt(Math.max(0,1-(D1.near(a,.5+l*.3)/.36)**2))*Y(.3,.8,a)*Y(.96,.9,a),f=Te(a-.22,.035);return{keel:d,lip:f,lump:u}},r=Tn(32,76,(a,l)=>{const c=rr*(1-2*l),h=Math.abs(c),d=Le(e,t,Math.min(1,a/.95)),u=Wo(d),{keel:f,lip:p,lump:v}=n(a,c),x=Y(.93,1,a),g=Y(rr*.95,rr,h),m=Le(.235,.17,Y(4.5,7,i+a))*(1+.05*a),S=1+.035*a-.05*x+.016*Te(a-.9,.05),E=-.02+m*S*Math.max(0,Math.cos(c))**.72+.011*f+.005*v-.008*p-.02*g;return T(u*S*Math.sin(c)-Math.sign(c)*.035*g,E,d-.012*Math.cos(c)*a)}),s=Dc(r,85,yp,(a,l)=>l.y>0).map(({point:a,normal:l})=>({root:a,out:l,dir:l.clone().multiplyScalar(sd(.6,1.1)).add(T(0,0,-.8)),length:sd(.025,.07),radius:.0014,colour:de.hair})),o=new Je({rough:.5,coat:.45});return o.add(r,(a,l,c)=>{const[h,d]=[c.x,rr*(1-2*c.y)],{keel:u,lip:f}=n(h,d),p=Math.max(Y(.88,.94,h),Y(rr*.78,rr*.95,Math.abs(d))),v=un(de.tergite,de.trim,.65*p+.18*u),x=Y(.2,.02,h);return{...v,light:v.light*(1-.55*x)*(1-.4*f)*(1-.25*Te(d,.3)*(1-p)),open:1-.65*x-.3*f}}),{shape:o.geometry(),hairs:s}}function z1(i){const[e,t]=[Jt[i]+.03,Jt[i+1]+(i===Xo?.09:-.025)],n=new Je({rough:.34,coat:.7,relief:.35});return n.add(Tn(10,30,(r,s)=>{const o=1.2*(2*s-1),a=Le(e,t,Math.min(1,r/.93)),l=1.05+.03*r-.1*Y(.92,1,r)-.1*Y(1.1,1.2,Math.abs(o));return T(Wo(a)*.955*l*Math.sin(o),-.05-.145*l*Math.cos(o),a)}),(r,s,o)=>({...bn(de.sternite,1-.5*Y(.2,0,o.x)),open:.7})),i<Xo&&It.forEach(r=>n.add(St(.042,.008,.012,8,18),{...de.dark,relief:0},T(r*Wo(t)*.55,-.18,t+.09))),{shape:n.geometry()}}function N1(){const i=pr-Jt[Xo+1],e=new Je({...de.membrane,rough:.6,coat:.25}),t=Ze(()=>1,.04,.06);return e.add(I1(Un(n=>({x:i*n,tall:.145*t(n),wide:Wo(pr-i*n)*.955*t(n)}),{rings:70,sides:44,section:(n,r)=>1+.018*Math.cos(n*22)*Math.abs(Math.sin(n))-.03*Te(Wc(pr-i*r)%1-.5,.12)})).translate(0,-.05,pr),{open:.7}),{shape:e.geometry()}}zi.forEach((i,e)=>{const t={frame:nt,joints:[i],at:()=>0};en.attach(F1(e),t),e>=2&&en.attach(z1(e),t)});en.attach(N1(),{frame:nt,joints:zi,at:({z:i})=>Wc(i)});function B1(){const i=new Je({rough:.4,coat:.5,relief:.2}),e=new kt([T(),T(.11,-.012,-.04),T(.24,-.02,-.1),T(.36,-.012,-.19)]);i.add(Rt(e,Ze(t=>.03*(1-.55*t)*(1-.18*Te(t*3%1,.08)),.05,.08),{rings:40,sides:14}),de.comb);for(let t=0;t<24;t++){const n=.1+.86*t/23;i.add(St(.0068,.012,.036*(1-.35*n),7,9),bn(de.comb,.9+.2*(t%2)),e.getPointAt(n).add(T(-.012,-.014,-.034)))}return{shape:i.geometry()}}const od=B1(),O1=It.map(i=>{const e=dt(nt,Nn(i,T(.05,-.175,.3)));return en.attach(i>0?od:Bn(od,"x"),e),{s:i,joint:e}}),_p=Gt(5511),{rr:ad}=_p,U1=i=>i.rotateY(Math.PI/2),k1=[.195,.186,.18,.176,.172],cr=dt(zi[zi.length-1],T(0,.035,Jt[Jt.length-1]-Jt[Jt.length-2]+.03)),Yc=[...Ni,0].reduce((i,e,t)=>[...i,dt(i[t-1]??cr,T(0,0,t?-Ni[t-1]:0))],[]),wp=(i,e,t)=>Dc(i,e,_p).map(({point:n,normal:r})=>({root:n,out:r,dir:r.clone().add(T(0,0,-ad(.2,.8))),length:ad(...t),radius:.0016,colour:de.hair}));function G1(i){const[e,t]=[Ni[i],k1[i]],n=Math.round(e*22),r=i===Ni.length-1,s=[{at:.55,height:.13,beads:n},{at:1.2,height:.1,beads:n},...i<2?[{at:1.65,height:.07,beads:n}]:[],{at:2.15,height:.09,beads:r?n:0},{at:2.78,height:.08,beads:r?n:0}],o=Ze(u=>.84+.1*Math.sin(Math.PI*u)+.11*Te(u-.9,.08)-.05*Te(u-.97,.03),.07,.06),a=(u,f)=>Te(Math.abs(Ms(u)),.27)*Y(.05,.2,f)*Y(.97,.85,f),l=(u,f)=>Te(Math.abs(Ms(u))-.55,.12)*Te(f-.9,.035),c=U1(Un(u=>({x:e*(.02+.975*u),tall:t*.93*o(u),wide:t*1.03*o(u)}),{rings:58,sides:54,section:(u,f)=>qo(s,u,f)-.17*a(u,f)+.13*l(u,f)})),h=wp(c,190,[.03,.1]),d=new Je({rough:.28,coat:.85});return d.add(c,({x:u,y:f,z:p})=>{const v=-p/e,x=Math.atan2(u,f),g=Math.max(0,qo(s,x,v)-1)*7,m=Math.max(Y(.13,.02,v),.7*Y(.95,1,v)),S=un(de.tail,de.trim,.45*Math.min(1,g)*(r?.4:1)),E=r?1-.35*Y(.2,1,v):1;return{...S,light:S.light*E*(1-.55*m)*(1-.35*a(x,v)),open:(1-.6*m)*(1-.35*a(x,v))}}),d.add(St(t*.8,t*.74,t*.62,16,28),{...de.membrane,rough:.5,coat:.4,open:.6}),{shape:d.geometry(),hairs:h}}const jc=new kt([T(0,0,-.01),T(0,0,-.14),T(0,-.012,-.28),T(0,-.022,-.42),T(0,-.06,-.53),T(0,-.14,-.62),T(0,-.25,-.665)]),Zl=jc.getPointAt(1),H1=jc.getTangentAt(1);function V1(i){const e=.172*Math.sin(Math.PI*Math.min(1,i/.62)**.8)**.75,t=.052*(1-Y(.5,1.02,i))+.004;return Math.max(e,i<.3?.075:t)}function W1(){const i=Rt(jc,Ze(V1,.04,.012),{rings:64,sides:30}),e=new Je({rough:.2,coat:1,relief:.55}),t=wp(i,330,[.04,.13]).filter(({root:n})=>n.z>-.44);return e.add(i,({y:n,z:r})=>{const s=Y(-.42,-.53,r),o=un(de.vesicle,de.sting,s),a=Y(-.08,0,r);return{...o,light:o.light*(1-.5*a)*(1-.25*Te(n,.03)*(1-s)),glow:de.vesicle.glow*(1-s),relief:.55*(1-s),rough:Le(.2,.1,s),open:1-.5*a}}),e.add(St(.022,.026,.024,10,14),bn(de.vesicle,.5),T(0,-.092,-.455)),e.add(St(.12,.11,.09,14,24),{...de.membrane,rough:.5,coat:.4,open:.6}),{shape:e.geometry(),hairs:t}}Yc.forEach((i,e)=>en.attach(e<Ni.length?G1(e):W1(),i));const Yo=Df(new gf(1,20,14),new Nr({color:15267583,roughness:.03,transparent:!0,opacity:.8,envMapIntensity:2.2}),Yc[Ni.length]);Yo.position.copy(Zl).addScaledVector(H1,.006);Yo.castShadow=!1;en.build(Os({relief:Vf,skinning:!0}),nt,{curl:.14,rootShade:.5,coat:.35,shine:.3,sway:.05,segments:3,thinFrom:3});const ft={body:gn(5913634),pale:gn(10123852),leg:gn(8740911),wing:gn(7689007),vein:gn(11045466),dark:gn(1445128),eye:gn(722436)},q1=1.35,vl=.135,vt=dt(yt);vt.scale.setScalar(q1);const Zc=dt(vt,T(0,.005,.07)),kr=new up,Mp=i=>i.rotateY(Math.PI/2),Cs=new Je({rough:.3,coat:.9,relief:.35});Cs.add(da(i=>qw(.03,Ul(0,.045,.235,.08,.075,.062)(i),Ul(0,-.02,.252,.056,.062,.045)(i)),{centre:T(0,.02,.24),reach:.2,rings:34,sides:40}),({x:i,y:e})=>un(ft.body,ft.pale,.6*Te(Math.abs(i)-.03,.008)*Y(.03,.08,e)+.5*Y(-.03,-.07,e)));Cs.add(Mp(Un(i=>({x:.155*i-.2,tall:.082*Ze(e=>1+.05*Te(e-.08,.05)+.04*Te(e-.92,.05),.05)(i),wide:.094*Ze(e=>1+.05*Te(e-.08,.05)+.04*Te(e-.92,.05),.05)(i),y:.02}),{rings:30,sides:40})),({x:i,y:e,z:t})=>un(ft.body,ft.pale,.55*Te(Math.abs(i)-.045,.014)*Te(t-.12,.03)*Y(.05,.08,e)+.4*Y(.02,-.03,e)));It.forEach(i=>{Cs.add(St(.027,.031,.024,14,18),{...ft.eye,rough:.06,coat:1,relief:0},T(i*.07,.055,.255)),Cs.add(Rt(new kt([T(i*.03,-.055,.275),T(i*.045,-.085,.31),T(i*.035,-.12,.315)]),Ze(e=>.0065*(.8+.5*e),.08,.1),{rings:12,sides:8}),ft.pale)});kr.attach({shape:Cs.geometry()},vt);const xa=new Je({rough:.38,coat:.7,relief:.4}),ld=.36,cd=8;xa.add(Mp(Un(i=>{const e=Ze(t=>(.88+.12*Math.sin(Math.PI*t))*(1-.35*Y(.6,1,t))*(1+.035*(t*cd%1)),.08,.07)(i);return{x:ld*i-.02,tall:.076*e,wide:.087*e}},{rings:80,sides:36})),({y:i,z:e})=>{const t=(-e/ld*cd+.44)%1,n=un(ft.body,ft.pale,.55*Y(.02,-.05,i)+.3*Y(.85,.97,t));return{...n,light:n.light*(1-.4*Te(t,.12))}});It.forEach(i=>xa.add(Rt(new kt([T(i*.035,.01,-.32),T(i*.075,.03,-.42),T(i*.12,.035,-.53)]),Ze(e=>.0085*(1-.88*e),.05),{rings:18,sides:8}),ft.leg));xa.add(Rt(new kt([T(0,-.015,-.32),T(0,-.01,-.45),T(0,.005,-.6)]),Ze(i=>.0075*(1-.3*i+.5*Te(i-.95,.05)),.03),{rings:20,sides:8}),ft.dark);kr.attach({shape:xa.geometry()},Zc);const hd=(i,e)=>Math.max(Te((e*6+i*.8)%1-.5,.09),.7*Te((i*13+e*1.7)%1-.5,.07));function X1(){const i=t=>Tn(56,30,(n,r)=>{const s=t>0?1-r:r,o=.135*(1-.55*Y(.72,1,n)**2),a=s*o,l=Math.max(0,a-.082),c=hd(n,s);return T(Math.min(a,.082)+l*.35-.012,.012*Math.sin(Math.PI*Math.min(1,s*1.5))-l*.95-.02*n+t*.0018+(t>0?.0032*c:0),-.4*n)}),e=new Je({rough:.42,coat:.5,relief:.2});return[1,-1].forEach(t=>e.add(i(t),(n,r,s)=>{const o=t>0?1-s.y:s.y;return un(ft.wing,ft.vein,.65*hd(s.x,o)+.3*Te(o-.62,.05))})),{shape:e.geometry()}}const ud=X1(),Y1=It.map(i=>{const e=dt(vt,T(0,.085+(i>0?.004:0),.085));return kr.attach(i>0?ud:Bn(ud,"x"),e),{s:i,joint:e}}),Jl=new Je({...ft.leg,rough:.5,relief:0});Jl.add(Rt(new kt([T(),T(.12,.12,.25),T(.35,.15,.35),T(.62,.08,.25),T(.8,0,.05)]),Ze(i=>.0062*(1-.8*i)*(1+.1*Math.cos(i*300)),.01),{rings:90,sides:6}));const j1=It.map(i=>{const e=dt(vt,T(i*.028,.075,.29));return kr.attach(i>0?{shape:Jl.geometry()}:Bn({shape:Jl.geometry()},"x"),e),{s:i,joint:e}}),Z1=[{z:.17,yaw:.55,thigh:.11,shin:.13,hind:!1},{z:.08,yaw:.15,thigh:.12,shin:.14,hind:!1},{z:-.02,yaw:-1.24,thigh:.28,shin:.3,hind:!0}];function J1({thigh:i,hind:e}){const t=new Je({rough:.35,coat:.7,relief:.4}),r=Ze(e?s=>.046*Math.sin(Math.PI*(.14+.8*s))*(1-.35*s)+.008:s=>.015*(1-.25*s)+.003,.05);return t.add(Un(s=>({x:i*s,tall:r(s),wide:r(s)*(e?.55:.8)}),{rings:e?44:14,sides:18}),({x:s,y:o})=>{const a=s/i,l=e?Te((a*15+Math.abs(o)*45)%1-.5,.2)*Y(.02,.15,a)*Y(.85,.7,a):0,c=un(ft.leg,ft.pale,.35*l);return{...c,light:c.light*Le(1,.45,Y(.85,1,a))}}),{shape:t.geometry()}}function $1({shin:i,hind:e}){const t=new Je({rough:.35,coat:.7,relief:.2}),n=e?.012:.009;if(t.add(Un(s=>({x:i*s,tall:Ze(()=>n*(1-.35*s),.04)(s),wide:Ze(()=>n*(1-.35*s),.04)(s)}),{rings:14,sides:10}),ft.leg),e)for(let s=0;s<12;s++){const o=s%2?1:-1,a=Rt(new Bl(T(),T(0,0,.036)),Ze(l=>.0048*(1-.9*l),.05),{rings:3,sides:5});t.add(a,ft.dark,Fc(T(i*(.22+s*.065),.004,o*.007),T(.6,.5,o)))}const r=new kt([T(i-.004,0,0),T(i+.03,.022,0),T(i+.075,.056,0)]);return t.add(Rt(r,Ze(s=>.0072*(1-.4*s)*(1+.25*Math.cos(s*19)),.06),{rings:22,sides:8}),ft.leg),It.forEach(s=>t.add(Rt(new Bl(r.getPointAt(.97),r.getPointAt(1).add(T(.014,.004,s*.011))),Ze(o=>.003*(1-.8*o),.1),{rings:4,sides:5}),ft.dark)),{shape:t.geometry()}}const Q1=Z1.flatMap(i=>{const[e,t]=[J1(i),$1(i)];return It.map(n=>{const r=dt(vt,Nn(n,T(.06,-.012,i.z)));r.rotation.set(0,-n*i.yaw,0,"YXZ");const s=dt(r,T(n*i.thigh,0,0));return kr.attach(n>0?e:Bn(e,"x"),r).attach(n>0?t:Bn(t,"x"),s),{...i,s:n,hip:r,knee:s}})}),{mesh:K1}=kr.build(Os({relief:{...Vf,scale:4,strength:.4},skinning:!0,side:Bi}),vt),Jc=i=>K1.visible=i;Jc(!1);function Ro(i,{jump:e=0,kick:t=0,chirping:n=!1,flying:r=!1}){Q1.forEach(({s,z:o,hind:a,hip:l,knee:c})=>{const h=i*14+o*20+(s>0?0:1.7);l.rotation.z=s*(a?.95-.8*e+.4*t*Math.sin(h):.55+.5*t*Math.sin(h)),c.rotation.z=-s*(a?2.3-1.8*e-.6*t*Math.sin(h+1):1.45+.5*t*Math.sin(h+1.3))}),j1.forEach(({s,joint:o})=>o.rotation.set(.15*Math.sin(i*2.3+s)+.4*t*Math.sin(i*9+s),.25*Math.sin(i*1.7+s*2),0)),Y1.forEach(({s,joint:o})=>{o.rotation.x=n?.3:r?.14:0,o.rotation.z=s*(n?.1+.07*Math.sin(i*75):.3*t*Math.max(0,Math.sin(i*30)))})}const{rnd:bp,rr:jo}=Gt(2468),ue={mode:"gone",clock:0,at:T(),heading:0,life:1,eaten:0,grip:T(),turned:0},$l=4,eb=.35,tb=.48;let Jn=[],pn=0;function Ei(i){ue.mode=i,ue.clock=0}function nb(i,e){const t=bp()<.5?1:-1,n=i.heading+t*jo(.5,1.1),r=T(i.x+Math.sin(n)*2.7,0,i.z+Math.cos(n)*2.7);if(!e(r.x,r.z)||Math.hypot(r.x,r.z)>6.5)return;const s=n+t*jo(.6,1.2),o=T(r.x+Math.sin(s)*4.6,0,r.z+Math.cos(s)*4.6);Jn=Array.from({length:$l+1},(a,l)=>{const c=T().lerpVectors(o,r,l/$l);return c.setY(pt(c.x,c.z))}),pn=0,Object.assign(ue,{life:1,eaten:0}),Jc(!0),Ep(),Ei("crouch")}const[ib,Ql,rb]=[T(),new Xe,new Xe],Kl=T(0,1,0);function dd(i){const{at:e}=ue;e.y=pt(e.x,e.z)+i,vt.position.copy(e),Ql.setFromUnitVectors(Kl,Yf(e.x,e.z,.14,ib)),vt.quaternion.copy(Ql.multiply(rb.setFromAxisAngle(Kl,ue.heading)))}const Po=i=>{sp(ue.at.clone().setY(pt(ue.at.x,ue.at.z)),i),ep(ue.at.x,ue.at.z,.35,.8*i)},sb=T(0,.34,1.72),ob=T(0,.02,1.52),ab=.8,Sp=T(),Tp=new Xe,lb=new Xe().setFromAxisAngle(Kl,Math.PI/2),[Zo,cb,fd]=[new Xe,new Xe,new On];function hb(){nt.updateWorldMatrix(!0,!1),nt.worldToLocal(ue.grip.copy(ue.at)),Sp.copy(ue.grip),nt.getWorldQuaternion(Zo).invert(),Tp.copy(Zo.multiply(vt.quaternion)),ue.turned=0,Po(.9),Ei("held")}function ub(i,e){if(ue.mode!=="held")return;const t=oi(ue.clock/ab);ue.turned=t,ue.eaten>0?ue.grip.lerp(ob,Er(2.6,i)):ue.grip.lerpVectors(Sp,sb,t),nt.localToWorld(ue.at.copy(ue.grip)),vt.position.copy(ue.at),nt.getWorldQuaternion(Zo);const n=ue.life*.2;fd.set(n*Math.sin(e*11)+.3*Y(0,.2,ue.eaten),n*.5*Math.sin(e*7),n*Math.sin(e*9)),vt.quaternion.copy(Zo).multiply(Ql.copy(Tp).slerp(lb,t)).multiply(cb.setFromEuler(fd)),Ro(e,{kick:ue.life*(.6+.4*Math.sin(e*3)),jump:.3})}const db=T();function fb(i){ue.eaten=Math.min(1,ue.eaten+i*1.1),Ep(),bp()<i*90&&UM(nt.localToWorld(db.set(jo(-.1,.1),-.02,1.42)))}function Ep(){const{eaten:i}=ue;Zc.scale.set(1-.5*i,1-.6*i,1-.5*i)}const pb=i=>ue.life=Math.max(0,ue.life-i),mb=()=>Ei("falling"),gb=.055;let xl=0;const yl={crouch(i,e){ue.at.copy(Jn[pn]),ue.heading=Math.atan2(Jn[pn+1].x-Jn[pn].x,Jn[pn+1].z-Jn[pn].z),Ro(e,{jump:-.12*oi(ue.clock/.3)}),dd(vl-.025*oi(ue.clock/.3)),!(ue.clock<eb)&&(Po(.5),Ei("hop"))},hop(i,e){const t=Math.min(1,ue.clock/tb);if(ue.at.lerpVectors(Jn[pn],Jn[pn+1],t),ue.at.y+=vl+.75*Math.sin(Math.PI*t),vt.position.copy(ue.at),vt.rotation.set(-.5*Math.cos(Math.PI*t),ue.heading,0,"YXZ"),Ro(e,{jump:Y(0,.12,t)*(1-Y(.5,1,t)),flying:!0}),!(t<1)){if(Po(.6),pn++,pn<$l)return Ei("crouch");ue.heading+=jo(-1.4,1.4),Ei("singing")}},singing(i,e){Ro(e,{chirping:Math.sin(e*1.3)>-.2}),dd(vl)},falling(i){xl=ue.clock<=i?0:xl+9*i,ue.at.y-=xl*i;const e=pt(ue.at.x,ue.at.z)+gb;ue.at.y=Math.max(e,ue.at.y),vt.position.copy(ue.at),!(ue.at.y>e)&&(Po(.3),Ei("husk"))},husk(){const i=Y(4,6,ue.clock);vt.position.y=ue.at.y-.12*i,Zc.scale.setScalar(Le(.5,.2,i)),Jc(i<1)}};function vb(i,e){var t;ue.clock+=Ke(i,0,1),(t=yl[ue.mode])==null||t.call(yl,i,e)}const{rnd:xb,rr:Io}=Gt(1357),Q={x:0,z:0,heading:0,speed:0,turn:0,mode:"wander",clock:0,stings:0,tasting:!1},Wt={alert:1.6,lunge:.34,lift:.9,sting:1.75,eat:9,release:.7,back:1.3},cn={speed:0,turn:0,urgency:4};function Dn(i){Q.mode=i,Q.clock=0}function Ap(i,e){const t=Ms(i-Q.heading);return cn.turn=Ke(t*4,-e,e),Math.abs(t)}const Do=(i,e)=>Math.atan2(i-Q.x,e-Q.z),Rs=(i,e)=>Math.hypot(i-Q.x,e-Q.z),_l=i=>Ap(Do(ue.at.x,ue.at.z),i),yb=4.4,Lp=1.25,Zt={x:1.5,z:2.5,pause:0},Cp=(i,e,t)=>Uc.some(n=>Math.hypot(n.x-i,n.z-e)<n.r+t);function pd(){for(let i=0;i<30;i++){const[e,t]=[xb()*it,Io(1,yb)],[n,r]=[Math.cos(e)*t,Math.sin(e)*t];if(!(Cp(n,r,Lp)||Rs(n,r)<1.8)){Zt.x=n,Zt.z=r;return}}}function _b(){const i=Do(Zt.x,Zt.z),e=Rs(Zt.x,Zt.z);return Uc.reduce((t,n)=>{const r=Rs(n.x,n.z),s=n.r+Lp;if(r>e+s)return t;const o=Ms(t-Do(n.x,n.z)),a=r>s?Math.asin(s/r):Math.PI*.6;return Math.abs(o)<a?Do(n.x,n.z)+(o<0?-a:a):t},i)}const Eo={near:2.15,far:2.55},wb=1.98;let md=0,wl=4;const Mb={wander(i){if((ue.mode==="gone"||ue.mode==="husk")&&(wl-=i,wl<=0&&!Pf&&nb(Q,(n,r)=>!Cp(n,r,.5))),ue.mode==="singing")return Dn("alert");if(Q.tasting=Zt.pause>0,Q.tasting){Zt.pause-=i;return}const e=Ap(_b(),.9),t=Rs(Zt.x,Zt.z);cn.speed=.55*oi(1-e/.9)*Math.min(1,.35+t/.5),t<.3&&(Zt.pause=Io(1.5,3.5),pd())},alert(){if(Q.clock<.45)return;const i=_l(1.25);Q.clock>Wt.alert&&i<.15&&Dn("stalk")},stalk(){const i=_l(1),e=Rs(ue.at.x,ue.at.z),t=Y(-.3,.4,Math.sin(Q.clock*4.2));cn.speed=e>Eo.far-.05?.46*t:e<Eo.near?-.32:0,Q.clock>.7&&e<=Eo.far&&e>=Eo.near-.03&&i<.09&&(Dn("lunge"),md=(e-wb)/(Wt.lunge*.62))},lunge(){cn.urgency=45,_l(2),cn.speed=Q.clock<Wt.lunge*.66?md:0,!(Q.clock<Wt.lunge)&&(hb(),Q.stings=0,Dn("lift"))},lift(){Q.clock>=Wt.lift&&Dn("sting")},sting(){Q.clock<Wt.sting||(Q.stings++,Dn(Q.stings<2?"sting":"eat"))},eat(i){fb(i/Wt.eat),Q.clock>=Wt.eat&&Dn("release")},release(){Q.clock<Wt.release||(mb(),wl=Io(6,9),Dn("back"))},back(){cn.speed=Q.clock<Wt.back-.3?-.42:0,!(Q.clock<Wt.back)&&(Zt.pause=Io(1,2),pd(),Dn("wander"))}};function bb(i,e){Q.clock+=i,Object.assign(cn,{speed:0,turn:0,urgency:5}),Q.tasting=!1,Mb[Q.mode](i),Q.speed+=(cn.speed-Q.speed)*Er(cn.urgency,i),Q.turn+=(cn.turn-Q.turn)*Er(cn.urgency*1.4,i),Q.heading+=Q.turn*i,Q.x+=Math.sin(Q.heading)*Q.speed*i,Q.z+=Math.cos(Q.heading)*Q.speed*i,vb(i,e)}const{rnd:Sb}=Gt(8080),Ao=.6,Tb=.4,Eb=.13,Ab=.42;function ya(i,e,t){const n=Q.heading+Q.turn*e,[r,s]=[Math.sin(n),Math.cos(n)],o=Q.speed*e;return t.set(Q.x+i.x*s+i.z*r+Math.sin(Q.heading)*o,0,Q.z+i.z*s-i.x*r+Math.cos(Q.heading)*o)}const Rp=i=>i.setY(pt(i.x,i.z)),Jo=T1.map(i=>{const e=Rp(ya(i.rest,0,T())),t=(i.pair%2===0==i.s>0?0:.5)+i.pair*.045;return{leg:i,toe:e,step:null,phase:t,lift:e.clone(),target:e.clone(),dodge:{x:0,z:0},done:!1}}),Et={stride:0,walking:0},Lb=[0,1,2,3,4].map(i=>i?{x:.07*Math.sin(i*1.57),z:.07*Math.cos(i*1.57)}:{x:0,z:0}),Cb=({x:i,z:e})=>Lb.reduce((t,n)=>pt(i+n.x,e+n.z)>pt(i+t.x,e+t.z)+.012?n:t),Fo=T(),Rb=i=>(ya(i.leg.rest,0,Fo),Math.hypot(i.toe.x-Fo.x,i.toe.z-Fo.z));function Pb(i,e,t,n){const r=Math.min(1,(i.step??0)+e/t);i.step=r,ya(i.leg.rest,(1-r)*t+n,i.target),i.target.x+=i.dodge.x,i.target.z+=i.dodge.z,Rp(i.target);const{toe:s,lift:o,target:a}=i;s.lerpVectors(o,a,oi(r)),s.y+=.15*Math.sin(Math.PI*r**.75),!(r<1)&&(s.copy(a),i.step=null,Sb()<.35+Q.speed&&sp(s,.1),ep(s.x,s.z,.13,.35))}function Ib(i){const e=Math.hypot(Q.speed,Q.turn*1.15),t=e>.06,n=t?Ke(e*Ao/Tb,.85,6):1.3;Et.stride=(Et.stride+n*i)%1,Et.walking+=((t?1:0)-Et.walking)*Er(6,i);const r=Ke((1-Ao)/n,.09,.3),s=t?.5*Ao/n:0;Jo.forEach(o=>{const a=(Et.stride+o.phase)%1>=Ao;if(a||(o.done=!1),o.step===null){const l=Rb(o);if(!(a&&!o.done&&(t||l>Eb))&&l<Ab)return;o.done=!0,o.step=0,o.lift.copy(o.toe),o.dodge=Cb(ya(o.leg.rest,r+s,Fo))}Pb(o,i,r,s)})}const[xi,gd]=[T(),T()];function Pp(i,e,t,n,r,s){xi.subVectors(e,i);const o=Ke(xi.length(),Math.abs(t-n)+.01,(t+n)*.998);xi.normalize(),gd.copy(r).addScaledVector(xi,-r.dot(xi)).normalize();const a=Ke((t*t+o*o-n*n)/(2*t*o),-1,1);s.copy(i).addScaledVector(xi,t*a).addScaledVector(gd,t*Math.sqrt(1-a*a)),e.copy(i).addScaledVector(xi,o)}const $c=[...Ni.map(i=>({z:-i,y:0})),{z:Zl.z,y:Zl.y}],Db=$c.length,vd={least:-.45,most:1.4},as=$c.map(()=>({z:0,y:0}));function Fb(i){let[e,t,n]=[0,0,0];return $c.forEach((r,s)=>{Object.assign(as[s],{z:e,y:t}),n+=i[s];const[o,a]=[Math.sin(n),Math.cos(n)];e+=r.y*o+r.z*a,t+=r.y*a-r.z*o}),{z:e,y:t}}function zb(i,e,t){const n=[...t];for(let r=0;r<14;r++)for(let s=Db-1;s>=0;s--){const o=Fb(n),a=Math.atan2(o.y-as[s].y,o.z-as[s].z),l=Math.atan2(e-as[s].y,i-as[s].z),c=Math.atan2(Math.sin(a-l),Math.cos(a-l));n[s]=Ke(n[s]+.6*c,vd.least,vd.most)}return n}const $o=T(0,1,0),yi={y:new qt(pt(0,0)+Vc),pitch:new qt,roll:new qt,sway:new qt,rear:new qt,arch:new qt,bend:new qt},Nb={alert:{rear:.05,arch:.05},stalk:{rear:.03,arch:.05},lunge:{rear:-.05,arch:.12},lift:{rear:.05,arch:.3},sting:{rear:.02,arch:.42},eat:{rear:.03,arch:.05}},Bb=i=>i.reduce((e,t)=>e+t,0)/i.length;function Ob(i,e){const t=v=>Bb(Jo.filter(({leg:x})=>v(x)).map(({toe:x,lift:g,step:m})=>m===null?x.y:g.y)),[n,r]=[t(v=>v.pair<2),t(v=>v.pair>=2)],[s,o]=[t(v=>v.s>0),t(v=>v.s<0)];Es.position.set(Q.x,yi.y.follow((n+r)/2+Vc,2.4,i),Q.z),Es.rotation.set(yi.pitch.follow(Math.atan2(r-n,1.5),1.6,i),Q.heading,yi.roll.follow(Math.atan2(s-o,2.2),1.6,i),"YXZ"),Oc.value.set(Q.x,Q.z,Math.sin(Q.heading),Math.cos(Q.heading));const a=Jo.reduce((v,{leg:x,step:g})=>v+(g===null?x.s:0),0)/4,l=yi.sway.follow(a,3,i),{rear:c,arch:h}=Nb[Q.mode]??{rear:0,arch:0},d=Et.stride*Math.PI*4,u=Math.sin(e*1.5);nt.position.set(.022*l,.011*Et.walking*Math.sin(d)+.004*u,0),nt.rotation.set(-yi.rear.follow(c,2.5,i),.018*Et.walking*Math.sin(d/2),-.02*l);const f=yi.arch.follow(h,2.2,i)/zi.length,p=yi.bend.follow(Ke(Q.turn,-1.6,1.6),1.6,i);zi.forEach((v,x)=>{v.rotation.set(f+.0035*u,-.035*p+.012*Et.walking*Math.sin(d/2-x*.7),0)})}const[ts,sr,ns,Ml,bl,jn,or,xd]=Array.from({length:8},()=>T()),yd={far:.22,near:1.05};function Ub(i,e,t){const{hip:n,plan:r}=i,{femur:s,patella:o,tibia:a,tarsus:l}=r;nt.worldToLocal(ts.copy(e)),bl.set(ts.x-n.x,0,ts.z-n.z).normalize();const c=t===null?0:.5*Math.sin(Math.PI*t);or.copy(bl).multiplyScalar(-.35+c).add($o).normalize(),sr.copy(ts).addScaledVector(or,l),jn.copy($o).addScaledVector(bl,.25);const h=sr.distanceTo(n)/(s+o+a),d=Le(yd.near,yd.far,Y(.45,.95,h)),u=Math.sqrt(o**2+a**2+2*o*a*Math.cos(d));Pp(n,sr,s,u,jn,ns);const f=Math.asin(Ke(a*Math.sin(d)/u,-1,1));or.subVectors(sr,ns).normalize(),xd.copy(jn).addScaledVector(or,-jn.dot(or)).normalize(),Ml.copy(ns).addScaledVector(or,o*Math.cos(f)).addScaledVector(xd,o*Math.sin(f)),Si(i.femur,n,ns,jn),Si(i.patella,ns,Ml,jn),Si(i.tibia,Ml,sr,jn),Si(i.tarsus,sr,ts,jn)}const kb=()=>Jo.forEach(({leg:i,toe:e,step:t})=>Ub(i,e,t)),zo=.17,[Sl,Tl]=[T(),T()];function Gb(i){const e=(t,n)=>nt.worldToLocal(vt.localToWorld(n.set(0,.01,t)));return e(.15,Sl),e(-.15,Tl),Sl.x*i>Tl.x*i?Sl:Tl}const ls=(i,e)=>(t,n)=>{const r=T(-.76,-.14,.62).normalize();return{wrist:Nn(t,Gb(t)).addScaledVector(r,-.76),point:r,open:i(n,t),pace:e}},Qo=(i,e)=>({wrist:T(.52+.012*Math.sin(e*.8+i),.1+.025*Math.sin(e*.9+i)+.02*Et.walking*Math.sin(Et.stride*6.28+i),1.72+.03*Math.sin(e*.7+i*2)),point:T(-.34,-.1+.04*Math.sin(e*.6+i),1),open:.16+.12*Y(.5,1,Math.sin(e*.8+i*2)),pace:1.5}),Hb=(i,e)=>({...Qo(i,e),wrist:T(.5,.05+.05*Math.sin(e*1.9+i*1.4),1.72+.06*Math.sin(e*1.3+i)),point:T(-.3,-.24+.05*Math.sin(e*1.9+i*1.4),1)}),ec=(i,e)=>({wrist:T(.68,.3+.012*Math.sin(e*2.3+i),1.68),point:T(-.2,.1,1),open:.62,pace:2.4}),Vb=ls(()=>Q.clock>Wt.lunge*.74?zo:.75,11),Wb=(i,e)=>Q.clock<Wt.lunge*.2?{...ec(i,e),wrist:T(.78,.3,1.5),pace:7}:Vb(i,e),qb={wander:(i,e)=>(Q.tasting?Hb:Qo)(i,e),alert:ec,stalk:ec,lunge:Wb,lift:ls(()=>zo,12),sting:ls(()=>zo,12),eat:ls((i,e)=>zo+.05*Math.max(0,Math.sin(i*2.6+e*1.6)),9),release:ls(()=>.6,6),back:Qo},Xb=P1.map(i=>{const{wrist:e,point:t,open:n}=Qo(i.s,0);return{palp:i,wrist:new Ru(e),point:new Ru(t),open:new qt(n)}}),[El,ar,_d,Yb,jb]=[T(),T(),T(),T(),T()];function Zb({palp:i,wrist:e,point:t,open:n},r,s){const{s:o,femur:a,patella:l,palm:c,finger:h,shoulder:d}=i,u=qb[Q.mode](o,s);ar.copy(Nn(o,e.follow(u.wrist,u.pace,r)));const f=Y(.6,.2,ar.z-d.z);Pp(d,ar,wn.femur,wn.patella,Yb.set(o*Le(1,.35,f),Le(.35,.3,f),Le(-.25,-.8,f)),El),Si(a,d,El,$o),Si(l,El,ar,$o),_d.copy(Nn(o,t.follow(u.point,u.pace,r))).add(ar),Si(c,ar,_d,jb.set(o*.35,1,0)),h.rotation.y=o*n.follow(u.open,u.open<n.value?9:2.5,r)}const Jb=(i,e)=>Xb.forEach(t=>Zb(t,i,e)),zn={rest:[.62,.66,.68,.7,.74,.5],walk:[.56,.62,.66,.72,.8,.6],cocked:[.72,.62,.6,.62,.72,.1],drawn:[.98,.6,.42,.42,.62,.95],strike:[1.02,.6,.46,.5,.72,.85]},$b={alert:zn.cocked,stalk:zn.cocked,lunge:zn.cocked,lift:zn.drawn,sting:zn.drawn},Ai={whip:.3,hit:.42,pull:1.2,clear:1.6},wd=.011,Qb=zn.rest.map(i=>new qt(i)),Kb=new qt,_i=T();function Md(i){if(Q.mode!=="sting")return 0;const e=Q.clock-i*wd;return Y(Ai.whip,Ai.hit-5*wd,e)**1.6*(1-Y(Ai.pull,Ai.clear,e))}const bd=()=>Q.mode==="sting"&&Q.clock>Ai.hit&&Q.clock<Ai.pull;function eS(i,e){const t=$b[Q.mode]??(Et.walking>.5?zn.walk:zn.rest),n=Kb.follow(Ke(-Q.turn,-1.5,1.5)*.22+.06*Math.sin(e*.7)+.05*Et.walking*Math.sin(Et.stride*Math.PI*2),1.2,i),r=Md(0);cr.rotation.y=n*(1-r);let s=t;if(r>0){cr.updateWorldMatrix(!0,!1),vt.localToWorld(_i.set(0,.085,.09)),cr.parent.worldToLocal(_i).sub(cr.position),cr.rotation.y+=r*Math.atan2(_i.x,_i.z);const a=bd()?.012*Math.sin(Q.clock*22):0;s=zb(Math.hypot(_i.x,_i.z),_i.y-.03+a,zn.strike)}Yc.forEach((a,l)=>{const c=.035*Math.sin(e*1.1-l*.55)+.02*Et.walking*Math.sin(Et.stride*Math.PI*4-l*.6),h=Qb[l].follow(t[l]+c,2.6-.22*l,i);a.rotation.x=Le(h,s[l],Md(l)),a.rotation.y=n*.16*(1-r)}),bd()&&pb(i*(Q.stings?1.6:.8));const o=Q.mode==="sting"?.026*Te(Q.clock-Ai.pull-.12,.2):Q.mode==="alert"||Q.mode==="stalk"?.017*Y(.2,1.4,Q.clock):0;Yo.visible=o>.001,Yo.scale.setScalar(Math.max(o,1e-4))}function tS(i){const e=Q.mode==="eat"?oi(Q.clock*2):0;_1.forEach(({s:n,base:r,tip:s,z:o})=>{const a=Math.sin(i*7+(n>0?0:Math.PI));r.position.z=o+.045*e*a,r.rotation.set(.03*Math.sin(i*3+n)+.14*e*a,-n*.05,0),s.rotation.y=-n*(.12+.5*e*Math.max(0,Math.sin(i*14+n)))});const t=Q.tasting?1:Q.mode==="wander"?.7:.2;O1.forEach(({s:n,joint:r})=>r.rotation.set(-.1+.12*t*Math.sin(i*5+n),n*.26*t*Math.sin(i*5+1+n),-n*(.06+.14*t+.06*t*Math.sin(i*7))))}function nS(i,e){bb(i,e),Ib(i),Ob(i,e),Es.updateMatrixWorld(!0),ub(i,e),kb(),Jb(i,e),eS(i,e),tS(e),OM(i)}const Al=T(),tc=T(0,.8,0);function iS(i){Al.set(Q.x,Es.position.y+.45,Q.z),["crouch","hop","singing"].includes(ue.mode)&&Al.lerp(ue.at,.3),tc.lerp(Al,Er(1.6,i))}const Sd={near:2.4,far:16},Td={low:.04,high:1.4},rS=.3,ot={dist:7,yaw:.75,pitch:.3,tDist:7,tYaw:.75,tPitch:.3,auto:0},Li=new Map;let ms=0;const Ip=i=>ot.tDist=Ke(ot.tDist+i,Sd.near,Sd.far);Pi.addEventListener("pointerdown",i=>{Li.set(i.pointerId,{x:i.clientX,y:i.clientY}),Pi.setPointerCapture(i.pointerId),ms=0});Pi.addEventListener("pointermove",i=>{const e=Li.get(i.pointerId);if(e){if(Li.set(i.pointerId,{x:i.clientX,y:i.clientY}),Li.size===2){const[t,n]=[...Li.values()],r=Math.hypot(t.x-n.x,t.y-n.y);ms&&Ip((ms-r)*.02),ms=r;return}ot.tYaw-=(i.clientX-e.x)*.006,ot.tPitch=Ke(ot.tPitch+(i.clientY-e.y)*.005,Td.low,Td.high)}});const Dp=i=>{Li.delete(i.pointerId),ms=0};Pi.addEventListener("pointerup",Dp);Pi.addEventListener("pointercancel",Dp);Pi.addEventListener("wheel",i=>{i.preventDefault(),Ip(i.deltaY*.006)},{passive:!1});function sS(i,e){!Li.size&&!Pf&&(ot.auto+=i*.05);const t=Er(5,i);ot.yaw+=(ot.tYaw-ot.yaw)*t,ot.pitch+=(ot.tPitch-ot.pitch)*t,ot.dist+=(ot.tDist-ot.dist)*t;const n=ot.yaw+ot.auto,r=Math.cos(ot.pitch)*ot.dist;jt.position.set(e.x+Math.sin(n)*r,e.y+Math.sin(ot.pitch)*ot.dist,e.z+Math.cos(n)*r),jt.position.y=Math.max(jt.position.y,pt(jt.position.x,jt.position.z)+rS),jt.lookAt(e)}const nc=4,Fp=new zr,oS=new Ns(-1,1,1,-1,0,1),Qc=new tt(new gc(2,2));Qc.frustumCulled=!1;Fp.add(Qc);const _a=(i,e={})=>new Qt({depthTest:!1,depthWrite:!1,...e,uniforms:{source:{value:null},texel:{value:new $},frame:{value:null},glow:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source, frame; uniform vec2 texel; uniform float glow; varying vec2 vUv;
      vec3 tap(float x, float y) { return texture2D(source, vUv + texel * vec2(x, y)).rgb; }
      vec3 box(float r) { return 0.25 * (tap(-r, -r) + tap(r, -r) + tap(-r, r) + tap(r, r)); }
      void main() { ${i} }`}),aS=_a(`
  vec3 c = box(1.0);
  gl_FragColor = vec4(c * smoothstep(0.72, 1.0, max(c.r, max(c.g, c.b))), 1.0);`),lS=_a("gl_FragColor = vec4(box(1.0), 1.0);"),cS=_a("gl_FragColor = vec4(0.72 * box(0.75), 1.0);",{blending:Cl,transparent:!0}),Ll=_a(`
  vec2 d = vUv - 0.5;
  vec3 c = texture2D(frame, vUv).rgb * (1.0 - 0.55 * smoothstep(0.12, 0.62, dot(d, d)));
  if (glow > 0.0) c += glow * box(0.75);
  gl_FragColor = vec4(c, 1.0);`);let Zn=null,ic=0;Bs(i=>ic=i.glow?.3:0);function hS({width:i,height:e}){if(Zn&&Zn.frame.width===i&&Zn.frame.height===e)return Zn;Zn&&[Zn.frame,...Zn.glow].forEach(s=>s.dispose());const t=Qe.capabilities.isWebGL2?kd:hn,n=new t(i,e,{encoding:Cr}),r=Array.from({length:nc},(s,o)=>{const a=l=>Math.max(1,l>>o+2);return new hn(a(i),a(e),{depthBuffer:!1})});return Zn={frame:n,glow:r}}function Lo(i,e,t){i.uniforms.source.value=e.texture,i.uniforms.texel.value.set(1/e.width,1/e.height),Qc.material=i,Qe.setRenderTarget(t),Qe.render(Fp,oS)}function uS(){Qe.compile(yt,jt),yt.traverse(i=>{if(!(i instanceof tt))return;const{map:e,normalMap:t}=i.material;[e,t].forEach(n=>n&&Qe.initTexture(n))})}function dS(){const{frame:i,glow:e}=hS(Qe.domElement);if(Qe.autoClear=!0,Qe.setRenderTarget(i),Qe.render(yt,jt),i.depthBuffer=!1,Qe.autoClear=!1,ic>0){Lo(aS,i,e[0]);for(let t=1;t<nc;t++)Lo(lS,e[t-1],e[t]);for(let t=nc-1;t>0;t--)Lo(cS,e[t],e[t-1])}Ll.uniforms.frame.value=i.texture,Ll.uniforms.glow.value=ic,Lo(Ll,e[0],null)}const fS=1/20;let Ed=performance.now();function zp(){requestAnimationFrame(zp);const i=performance.now(),e=i-Ed;Ed=i,tM(e);const t=Math.min(e/1e3,fS);Ii.value+=t,nS(t,Ii.value),iS(t),sS(t,tc),JM(tc),dS()}uS();zp();
