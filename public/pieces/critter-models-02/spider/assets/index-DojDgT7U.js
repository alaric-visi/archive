var Mp=Object.defineProperty;var bp=(i,e,t)=>e in i?Mp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var fi=(i,e,t)=>bp(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const id="128",Sp=0,Oc=1,Tp=2,Ol=1,Ep=2,qr=3,_s=0,ct=1,xn=2,rd=1,Qn=0,$r=1,ml=2,Uc=3,kc=4,Ap=5,tr=100,Lp=101,Cp=102,Hc=103,Gc=104,Rp=200,Pp=201,Dp=202,Ip=203,sd=204,od=205,Fp=206,Np=207,zp=208,Bp=209,Op=210,Up=0,kp=1,Hp=2,gl=3,Gp=4,Vp=5,Wp=6,qp=7,Bo=0,Xp=1,Yp=2,ar=0,jp=1,Zp=2,Jp=3,ad=4,$p=5,ld=300,Ul=301,kl=302,Vc=303,Wc=304,Oo=306,Hl=307,os=1e3,rn=1001,vl=1002,mt=1003,qc=1004,Xc=1005,Ut=1006,Qp=1007,Uo=1008,ws=1009,Kp=1010,em=1011,So=1012,tm=1013,yo=1014,Nn=1015,To=1016,nm=1017,im=1018,rm=1019,Qr=1020,sm=1021,Ei=1022,It=1023,om=1024,am=1025,lm=It,lr=1026,as=1027,cm=1028,hm=1029,um=1030,dm=1031,fm=1032,pm=1033,Yc=33776,jc=33777,Zc=33778,Jc=33779,$c=35840,Qc=35841,Kc=35842,eh=35843,mm=36196,th=37492,nh=37496,gm=37808,vm=37809,xm=37810,ym=37811,_m=37812,wm=37813,Mm=37814,bm=37815,Sm=37816,Tm=37817,Em=37818,Am=37819,Lm=37820,Cm=37821,Rm=36492,Pm=37840,Dm=37841,Im=37842,Fm=37843,Nm=37844,zm=37845,Bm=37846,Om=37847,Um=37848,km=37849,Hm=37850,Gm=37851,Vm=37852,Wm=37853,qm=2200,Xm=2201,Ym=2202,Eo=2300,Ao=2301,fa=2302,nr=2400,ir=2401,Lo=2402,Gl=2500,cd=2501,hd=0,jm=1,ih=2,Ft=3e3,xr=3001,Vl=3007,Wl=3002,Zm=3003,ud=3004,dd=3005,fd=3006,Jm=3200,$m=3201,yr=0,Qm=1,pa=7680,Km=519,ls=35044,cs=35048,rh="300 es";class Ri{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const pt=[];for(let i=0;i<256;i++)pt[i]=(i<16?"0":"")+i.toString(16);let Ls=1234567;const Kr=Math.PI/180,hs=180/Math.PI;function Xt(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pt[i&255]+pt[i>>8&255]+pt[i>>16&255]+pt[i>>24&255]+"-"+pt[e&255]+pt[e>>8&255]+"-"+pt[e>>16&15|64]+pt[e>>24&255]+"-"+pt[t&63|128]+pt[t>>8&255]+"-"+pt[t>>16&255]+pt[t>>24&255]+pt[n&255]+pt[n>>8&255]+pt[n>>16&255]+pt[n>>24&255]).toUpperCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function ql(i,e){return(i%e+e)%e}function eg(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function tg(i,e,t){return i!==e?(t-i)/(e-i):0}function es(i,e,t){return(1-t)*i+t*e}function ng(i,e,t,n){return es(i,e,1-Math.exp(-t*n))}function ig(i,e=1){return e-Math.abs(ql(i,e*2)-e)}function rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function og(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ag(i,e){return i+Math.random()*(e-i)}function lg(i){return i*(.5-Math.random())}function cg(i){return i!==void 0&&(Ls=i%2147483647),Ls=Ls*16807%2147483647,(Ls-1)/2147483646}function hg(i){return i*Kr}function ug(i){return i*hs}function xl(i){return(i&i-1)===0&&i!==0}function pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dg(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}var fg=Object.freeze({__proto__:null,DEG2RAD:Kr,RAD2DEG:hs,generateUUID:Xt,clamp:Pt,euclideanModulo:ql,mapLinear:eg,inverseLerp:tg,lerp:es,damp:ng,pingpong:ig,smoothstep:rg,smootherstep:sg,randInt:og,randFloat:ag,randFloatSpread:lg,seededRandom:cg,degToRad:hg,radToDeg:ug,isPowerOfTwo:xl,ceilPowerOfTwo:pd,floorPowerOfTwo:md,setQuaternionFromProperEuler:dg});class ${constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}$.prototype.isVector2=!0;class gt{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=r[0],x=r[3],g=r[6],m=r[1],S=r[4],T=r[7],E=r[2],y=r[5],P=r[8];return s[0]=o*v+a*m+l*E,s[3]=o*x+a*S+l*y,s[6]=o*g+a*T+l*P,s[1]=c*v+h*m+u*E,s[4]=c*x+h*S+u*y,s[7]=c*g+h*T+u*P,s[2]=d*v+f*m+p*E,s[5]=d*x+f*S+p*y,s[8]=d*g+f*T+p*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(r*c-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){const t=Math.cos(e),n=Math.sin(e),r=this.elements,s=r[0],o=r[3],a=r[6],l=r[1],c=r[4],h=r[7];return r[0]=t*s+n*l,r[3]=t*o+n*c,r[6]=t*a+n*h,r[1]=-n*s+t*l,r[4]=-n*o+t*c,r[7]=-n*a+t*h,this}translate(e,t){const n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}gt.prototype.isMatrix3=!0;let Ii;class _r{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ii===void 0&&(Ii=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),Ii.width=e.width,Ii.height=e.height;const n=Ii.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ii}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}}let pg=0;class xt extends Ri{constructor(e=xt.DEFAULT_IMAGE,t=xt.DEFAULT_MAPPING,n=rn,r=rn,s=Ut,o=Uo,a=It,l=ws,c=1,h=Ft){super(),Object.defineProperty(this,"id",{value:pg++}),this.uuid=Xt(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){const r=this.image;if(r.uuid===void 0&&(r.uuid=Xt()),!t&&e.images[r.uuid]===void 0){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ma(r[o].image)):s.push(ma(r[o]))}else s=ma(r);e.images[r.uuid]={uuid:r.uuid,url:s}}n.image=r.uuid}return t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}}xt.DEFAULT_IMAGE=void 0;xt.DEFAULT_MAPPING=ld;xt.prototype.isTexture=!0;function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_r.getDataURL(i):i.data?{data:Array.prototype.slice.call(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class Ve{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,T=(f+1)/2,E=(g+1)/2,y=(h+d)/4,P=(u+v)/4,D=(p+x)/4;return S>T&&S>E?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=y/n,s=P/n):T>E?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=y/r,s=D/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=P/s,r=D/s),this.set(n,r,s,t),this}let m=Math.sqrt((x-p)*(x-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(x-p)/m,this.y=(u-v)/m,this.z=(d-h)/m,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}Ve.prototype.isVector4=!0;class on extends Ri{constructor(e,t,n){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t),n=n||{},this.texture=new xt(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ut,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}on.prototype.isWebGLRenderTarget=!0;class gd extends on{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}}gd.prototype.isWebGLMultisampleRenderTarget=!0;class rt{constructor(e=0,t=0,n=0,r=1){this._x=e,this._y=t,this._z=n,this._w=r}static slerp(e,t,n,r){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,r)}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const d=s[o+0],f=s[o+1],p=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let x=1-a;const g=l*d+c*f+h*p+u*v,m=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){const E=Math.sqrt(S),y=Math.atan2(E,g*m);x=Math.sin(x*y)/E,a=Math.sin(a*y)/E}const T=a*m;if(l=l*x+d*T,c=c*x+f*T,h=h*x+p*T,u=u*x+v*T,x===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}rt.prototype.isQuaternion=!0;class M{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*r-a*n,h=l*n+a*t-s*r,u=l*r+s*n-o*t,d=-s*t-o*n-a*r;return this.x=c*l+d*-s+h*-a-u*-o,this.y=h*l+d*-o+u*-s-c*-a,this.z=u*l+d*-a+c*-o-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}M.prototype.isVector3=!0;const ga=new M,sh=new rt;class Zt{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const h=e[l],u=e[l+1],d=e[l+2];h<t&&(t=h),u<n&&(n=u),d<r&&(r=d),h>s&&(s=h),u>o&&(o=u),d>a&&(a=d)}return this.min.set(t,n,r),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const h=e.getX(l),u=e.getY(l),d=e.getZ(l);h<t&&(t=h),u<n&&(n=u),d<r&&(r=d),h>s&&(s=h),u>o&&(o=u),d>a&&(a=d)}return this.min.set(t,n,r),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new M),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new M),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);const t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox),va.applyMatrix4(e.matrixWorld),this.union(va));const n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new M),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rr),Rr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Cs.subVectors(this.max,Pr),Fi.subVectors(e.a,Pr),Ni.subVectors(e.b,Pr),zi.subVectors(e.c,Pr),On.subVectors(Ni,Fi),Un.subVectors(zi,Ni),pi.subVectors(Fi,zi);let t=[0,-On.z,On.y,0,-Un.z,Un.y,0,-pi.z,pi.y,On.z,0,-On.x,Un.z,0,-Un.x,pi.z,0,-pi.x,-On.y,On.x,0,-Un.y,Un.x,0,-pi.y,pi.x,0];return!xa(t,Fi,Ni,zi,Cs)||(t=[1,0,0,0,1,0,0,0,1],!xa(t,Fi,Ni,zi,Cs))?!1:(Rs.crossVectors(On,Un),t=[Rs.x,Rs.y,Rs.z],xa(t,Fi,Ni,zi,Cs))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new M),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Rr.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(Rr).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}Zt.prototype.isBox3=!0;const bn=[new M,new M,new M,new M,new M,new M,new M,new M],Rr=new M,va=new Zt,Fi=new M,Ni=new M,zi=new M,On=new M,Un=new M,pi=new M,Pr=new M,Cs=new M,Rs=new M,mi=new M;function xa(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){mi.fromArray(i,s);const a=r.x*Math.abs(mi.x)+r.y*Math.abs(mi.y)+r.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const mg=new Zt,oh=new M,ya=new M,_a=new M;class wr{constructor(e=new M,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new M),t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new Zt),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){_a.subVectors(e,this.center);const t=_a.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.add(_a.multiplyScalar(r/n)),this.radius+=r}return this}union(e){return ya.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(oh.copy(e.center).add(ya)),this.expandByPoint(oh.copy(e.center).sub(ya)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new M,wa=new M,Ps=new M,kn=new M,Ma=new M,Ds=new M,ba=new M;class Mr{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new M),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new M),t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.direction).multiplyScalar(t).add(this.origin),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wa.copy(e).add(t).multiplyScalar(.5),Ps.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(wa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ps),a=kn.dot(this.direction),l=-kn.dot(Ps),c=kn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(u).add(this.origin),r&&r.copy(Ps).multiplyScalar(d).add(wa),f}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const n=Sn.dot(this.direction),r=Sn.dot(Sn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||n!==n)&&(n=s),(o<r||r!==r)&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,r,s){Ma.subVectors(t,e),Ds.subVectors(n,e),ba.crossVectors(Ma,Ds);let o=this.direction.dot(ba),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);const l=a*this.direction.dot(Ds.crossVectors(kn,Ds));if(l<0)return null;const c=a*this.direction.dot(Ma.cross(kn));if(c<0||l+c>o)return null;const h=-a*kn.dot(ba);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,r,s,o,a,l,c,h,u,d,f,p,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,vg)}lookAt(e,t,n){const r=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Hn.crossVectors(n,Nt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Hn.crossVectors(n,Nt)),Hn.normalize(),Is.crossVectors(Nt,Hn),r[0]=Hn.x,r[4]=Is.x,r[8]=Nt.x,r[1]=Hn.y,r[5]=Is.y,r[9]=Nt.y,r[2]=Hn.z,r[6]=Is.z,r[10]=Nt.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],x=n[10],g=n[14],m=n[3],S=n[7],T=n[11],E=n[15],y=r[0],P=r[4],D=r[8],N=r[12],O=r[1],G=r[5],U=r[9],L=r[13],I=r[2],F=r[6],R=r[10],q=r[14],Q=r[3],j=r[7],le=r[11],ie=r[15];return s[0]=o*y+a*O+l*I+c*Q,s[4]=o*P+a*G+l*F+c*j,s[8]=o*D+a*U+l*R+c*le,s[12]=o*N+a*L+l*q+c*ie,s[1]=h*y+u*O+d*I+f*Q,s[5]=h*P+u*G+d*F+f*j,s[9]=h*D+u*U+d*R+f*le,s[13]=h*N+u*L+d*q+f*ie,s[2]=p*y+v*O+x*I+g*Q,s[6]=p*P+v*G+x*F+g*j,s[10]=p*D+v*U+x*R+g*le,s[14]=p*N+v*L+x*q+g*ie,s[3]=m*y+S*O+T*I+E*Q,s[7]=m*P+S*G+T*F+E*j,s[11]=m*D+S*U+T*R+E*le,s[15]=m*N+S*L+T*q+E*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],x=e[11],g=e[15];return p*(+s*l*u-r*c*u-s*a*d+n*c*d+r*a*f-n*l*f)+v*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+x*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+g*(-r*a*h-t*l*u+t*a*d+r*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],x=e[14],g=e[15],m=u*x*c-v*d*c+v*l*f-a*x*f-u*l*g+a*d*g,S=p*d*c-h*x*c-p*l*f+o*x*f+h*l*g-o*d*g,T=h*v*c-p*u*c+p*a*f-o*v*f-h*a*g+o*u*g,E=p*u*l-h*v*l-p*a*d+o*v*d+h*a*x-o*u*x,y=t*m+n*S+r*T+s*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/y;return e[0]=m*P,e[1]=(v*d*s-u*x*s-v*r*f+n*x*f+u*r*g-n*d*g)*P,e[2]=(a*x*s-v*l*s+v*r*c-n*x*c-a*r*g+n*l*g)*P,e[3]=(u*l*s-a*d*s-u*r*c+n*d*c+a*r*f-n*l*f)*P,e[4]=S*P,e[5]=(h*x*s-p*d*s+p*r*f-t*x*f-h*r*g+t*d*g)*P,e[6]=(p*l*s-o*x*s-p*r*c+t*x*c+o*r*g-t*l*g)*P,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*f+t*l*f)*P,e[8]=T*P,e[9]=(p*u*s-h*v*s-p*n*f+t*v*f+h*n*g-t*u*g)*P,e[10]=(o*v*s-p*a*s+p*n*c-t*v*c-o*n*g+t*a*g)*P,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*P,e[12]=E*P,e[13]=(h*v*r-p*u*r+p*n*d-t*v*d-h*n*x+t*u*x)*P,e[14]=(p*a*r-o*v*r-p*n*l+t*v*l+o*n*x-t*a*x)*P,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*d+t*a*d)*P,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,v=o*h,x=o*u,g=a*u,m=l*c,S=l*h,T=l*u,E=n.x,y=n.y,P=n.z;return r[0]=(1-(v+g))*E,r[1]=(f+T)*E,r[2]=(p-S)*E,r[3]=0,r[4]=(f-T)*y,r[5]=(1-(d+g))*y,r[6]=(x+m)*y,r[7]=0,r[8]=(p+S)*P,r[9]=(x-m)*P,r[10]=(1-(d+v))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Bi.set(r[0],r[1],r[2]).length();const o=Bi.set(r[4],r[5],r[6]).length(),a=Bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qt.copy(this);const c=1/s,h=1/o,u=1/a;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o){o===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,l=2*s/(t-e),c=2*s/(n-r),h=(t+e)/(t-e),u=(n+r)/(n-r),d=-(o+s)/(o-s),f=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=c,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,r,s,o){const a=this.elements,l=1/(t-e),c=1/(n-r),h=1/(o-s),u=(t+e)*l,d=(n+r)*c,f=(o+s)*h;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=-2*h,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}he.prototype.isMatrix4=!0;const Bi=new M,Qt=new he,gg=new M(0,0,0),vg=new M(1,1,1),Hn=new M,Is=new M,Nt=new M,ah=new he,lh=new rt;class oi{constructor(e=0,t=0,n=0,r=oi.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._order=r||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,n){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,n)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return lh.setFromEuler(this),this.setFromQuaternion(lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new M(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}oi.prototype.isEuler=!0;oi.DefaultOrder="XYZ";oi.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class xg{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}}let yg=0;const ch=new M,Oi=new rt,Tn=new he,Fs=new M,Dr=new M,_g=new M,wg=new rt,hh=new M(1,0,0),uh=new M(0,1,0),dh=new M(0,0,1),Mg={type:"added"},fh={type:"removed"};class Fe extends Ri{constructor(){super(),Object.defineProperty(this,"id",{value:yg++}),this.uuid=Xt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DefaultUp.clone();const e=new M,t=new oi,n=new rt,r=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new he},normalMatrix:{value:new gt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Fe.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new xg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,t){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fs.copy(e):Fs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Dr,Fs,this.up):Tn.lookAt(Fs,Dr,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),Oi.setFromRotationMatrix(Tn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Mg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fh)),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(fh)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new M),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new rt),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,_g),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new M),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,wg,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new M),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f)}return n.object=r,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Fe.DefaultUp=new M(0,1,0);Fe.DefaultMatrixAutoUpdate=!0;Fe.prototype.isObject3D=!0;const Sa=new M,bg=new M,Sg=new gt;class un{constructor(e=new M(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Sa.subVectors(n,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new M),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new M);const n=e.delta(Sa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(n).multiplyScalar(s).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new M),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Sg.getNormalMatrix(e),r=this.coplanarPoint(Sa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}un.prototype.isPlane=!0;const Kt=new M,En=new M,Ta=new M,An=new M,Ui=new M,ki=new M,ph=new M,Ea=new M,Aa=new M,La=new M;class at{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),r=new M),r.subVectors(n,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kt.subVectors(r,t),En.subVectors(n,t),Ta.subVectors(e,t);const o=Kt.dot(Kt),a=Kt.dot(En),l=Kt.dot(Ta),c=En.dot(En),h=En.dot(Ta),u=o*c-a*a;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new M),u===0)return s.set(-2,-1,-1);const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,An),An.x>=0&&An.y>=0&&An.x+An.y<=1}static getUV(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,An),l.set(0,0),l.addScaledVector(s,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l}static isFrontFacing(e,t,n,r){return Kt.subVectors(n,t),En.subVectors(e,t),Kt.cross(En).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),En.subVectors(this.a,this.b),Kt.cross(En).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new M),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return at.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new un),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return at.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return at.getUV(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return at.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return at.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new M);const n=this.a,r=this.b,s=this.c;let o,a;Ui.subVectors(r,n),ki.subVectors(s,n),Ea.subVectors(e,n);const l=Ui.dot(Ea),c=ki.dot(Ea);if(l<=0&&c<=0)return t.copy(n);Aa.subVectors(e,r);const h=Ui.dot(Aa),u=ki.dot(Aa);if(h>=0&&u<=h)return t.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ui,o);La.subVectors(e,s);const f=Ui.dot(La),p=ki.dot(La);if(p>=0&&f<=p)return t.copy(s);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ki,a);const x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return ph.subVectors(s,r),a=(u-h)/(u-h+(f-p)),t.copy(r).addScaledVector(ph,a);const g=1/(x+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Ui,o).addScaledVector(ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let Tg=0;function ft(){Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Xt(),this.name="",this.type="Material",this.fog=!0,this.blending=$r,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=sd,this.blendDst=od,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=gl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}ft.prototype=Object.assign(Object.create(Ri.prototype),{constructor:ft,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(i){if(i!==void 0)for(const e in i){const t=i[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===rd;continue}const n=this[e];if(n===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}n&&n.isColor?n.set(t):n&&n.isVector3&&t&&t.isVector3?n.copy(t):this[e]=t}},toJSON:function(i){const e=i===void 0||typeof i=="string";e&&(i={textures:{},images:{}});const t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(i).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(i).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(i).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(i).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(i).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(i).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(i).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(i).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(i).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(i).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(i).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(i).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(i).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(i).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(i).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(i).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(i).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(t.blending=this.blending),this.side!==_s&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function n(r){const s=[];for(const o in r){const a=r[o];delete a.metadata,s.push(a)}return s}if(e){const r=n(i.textures),s=n(i.images);r.length>0&&(t.textures=r),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(i){this.name=i.name,this.fog=i.fog,this.blending=i.blending,this.side=i.side,this.vertexColors=i.vertexColors,this.opacity=i.opacity,this.transparent=i.transparent,this.blendSrc=i.blendSrc,this.blendDst=i.blendDst,this.blendEquation=i.blendEquation,this.blendSrcAlpha=i.blendSrcAlpha,this.blendDstAlpha=i.blendDstAlpha,this.blendEquationAlpha=i.blendEquationAlpha,this.depthFunc=i.depthFunc,this.depthTest=i.depthTest,this.depthWrite=i.depthWrite,this.stencilWriteMask=i.stencilWriteMask,this.stencilFunc=i.stencilFunc,this.stencilRef=i.stencilRef,this.stencilFuncMask=i.stencilFuncMask,this.stencilFail=i.stencilFail,this.stencilZFail=i.stencilZFail,this.stencilZPass=i.stencilZPass,this.stencilWrite=i.stencilWrite;const e=i.clippingPlanes;let t=null;if(e!==null){const n=e.length;t=new Array(n);for(let r=0;r!==n;++r)t[r]=e[r].clone()}return this.clippingPlanes=t,this.clipIntersection=i.clipIntersection,this.clipShadows=i.clipShadows,this.shadowSide=i.shadowSide,this.colorWrite=i.colorWrite,this.precision=i.precision,this.polygonOffset=i.polygonOffset,this.polygonOffsetFactor=i.polygonOffsetFactor,this.polygonOffsetUnits=i.polygonOffsetUnits,this.dithering=i.dithering,this.alphaTest=i.alphaTest,this.alphaToCoverage=i.alphaToCoverage,this.premultipliedAlpha=i.premultipliedAlpha,this.visible=i.visible,this.toneMapped=i.toneMapped,this.userData=JSON.parse(JSON.stringify(i.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(ft.prototype,"needsUpdate",{set:function(i){i===!0&&this.version++}});const vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},en={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Ca(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Ra(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}class ce{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=ql(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Ca(s,r,e+1/3),this.g=Ca(s,r,e),this.b=Ca(s,r,e-1/3)}return this}setStyle(e){function t(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,t(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,t(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const a=parseFloat(r[1])/360,l=parseInt(r[2],10)/100,c=parseInt(r[3],10)/100;return t(r[4]),this.setHSL(a,l,c)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],s=r.length;if(s===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){const t=vd[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){const n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});const t=this.r,n=this.g,r=this.b,s=Math.max(t,n,r),o=Math.min(t,n,r);let a,l;const c=(o+s)/2;if(o===s)a=0,l=0;else{const h=s-o;switch(l=c<=.5?h/(s+o):h/(2-s-o),s){case t:a=(n-r)/h+(n<r?6:0);break;case n:a=(r-t)/h+2;break;case r:a=(t-n)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(en),en.h+=e,en.s+=t,en.l+=n,this.setHSL(en.h,en.s,en.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(en),e.getHSL(Ns);const n=es(en.h,Ns.h,t),r=es(en.s,Ns.s,t),s=es(en.l,Ns.l,t);return this.setHSL(n,r,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}ce.NAMES=vd;ce.prototype.isColor=!0;ce.prototype.r=1;ce.prototype.g=1;ce.prototype.b=1;class Xl extends ft{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}}Xl.prototype.isMeshBasicMaterial=!0;const je=new M,zs=new $;class Be{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=ls,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",r),o=new ce),t[n++]=o.r,t[n++]=o.g,t[n++]=o.b}return this}copyVector2sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",r),o=new $),t[n++]=o.x,t[n++]=o.y}return this}copyVector3sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",r),o=new M),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z}return this}copyVector4sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",r),o=new Ve),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z,t[n++]=o.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyMatrix3(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.applyMatrix4(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.applyNormalMatrix(e),this.setXYZ(t,je.x,je.y,je.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.transformDirection(e),this.setXYZ(t,je.x,je.y,je.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ls&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}Be.prototype.isBufferAttribute=!0;class xd extends Be{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yd extends Be{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Eg extends Be{constructor(e,t,n){super(new Uint16Array(e),t,n)}}Eg.prototype.isFloat16BufferAttribute=!0;class We extends Be{constructor(e,t,n){super(new Float32Array(e),t,n)}}function _d(i){if(i.length===0)return-1/0;let e=i[0];for(let t=1,n=i.length;t<n;++t)i[t]>e&&(e=i[t]);return e}let Ag=0;const cn=new he,Da=new Fe,Hi=new M,zt=new Zt,Ir=new Zt,ut=new M;class Ne extends Ri{constructor(){super(),Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Xt(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_d(e)>65535?yd:xd)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new gt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new We(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];zt.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new M,1/0);return}if(e){const n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(ut.addVectors(zt.min,Ir.min),zt.expandByPoint(ut),ut.addVectors(zt.max,Ir.max),zt.expandByPoint(ut)):(zt.expandByPoint(Ir.min),zt.expandByPoint(Ir.max))}zt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)ut.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ut));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ut.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(e,c),ut.add(Hi)),r=Math.max(r,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;t.tangent===void 0&&this.setAttribute("tangent",new Be(new Float32Array(4*a),4));const l=t.tangent.array,c=[],h=[];for(let O=0;O<a;O++)c[O]=new M,h[O]=new M;const u=new M,d=new M,f=new M,p=new $,v=new $,x=new $,g=new M,m=new M;function S(O,G,U){u.fromArray(r,O*3),d.fromArray(r,G*3),f.fromArray(r,U*3),p.fromArray(o,O*2),v.fromArray(o,G*2),x.fromArray(o,U*2),d.sub(u),f.sub(u),v.sub(p),x.sub(p);const L=1/(v.x*x.y-x.x*v.y);isFinite(L)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(L),m.copy(f).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(L),c[O].add(g),c[G].add(g),c[U].add(g),h[O].add(m),h[G].add(m),h[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let O=0,G=T.length;O<G;++O){const U=T[O],L=U.start,I=U.count;for(let F=L,R=L+I;F<R;F+=3)S(n[F+0],n[F+1],n[F+2])}const E=new M,y=new M,P=new M,D=new M;function N(O){P.fromArray(s,O*3),D.copy(P);const G=c[O];E.copy(G),E.sub(P.multiplyScalar(P.dot(G))).normalize(),y.crossVectors(D,G);const L=y.dot(h[O])<0?-1:1;l[O*4]=E.x,l[O*4+1]=E.y,l[O*4+2]=E.z,l[O*4+3]=L}for(let O=0,G=T.length;O<G;++O){const U=T[O],L=U.start,I=U.count;for(let F=L,R=L+I;F<R;F+=3)N(n[F+0]),N(n[F+1]),N(n[F+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new M,s=new M,o=new M,a=new M,l=new M,c=new M,h=new M,u=new M;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const r in n){if(e.attributes[r]===void 0)continue;const o=n[r].array,a=e.attributes[r],l=a.array,c=a.itemSize*t,h=Math.min(l.length,o.length-c);for(let u=0,d=c;u<h;u++,d++)o[d]=l[u]}return this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,x=l.length;v<x;v++){f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ne,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new Ne().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}Ne.prototype.isBufferGeometry=!0;const mh=new he,Gi=new Mr,Ia=new wr,Gn=new M,Vn=new M,Wn=new M,Fa=new M,Na=new M,za=new M,Bs=new M,Os=new M,Us=new M,ks=new $,Hs=new $,Gs=new $,Ba=new M,Vs=new M;class et extends Fe{constructor(e=new Ne,t=new Xl){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;if(r===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),e.ray.intersectsSphere(Ia)===!1)||(mh.copy(s).invert(),Gi.copy(e.ray).applyMatrix4(mh),n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1))return;let o;if(n.isBufferGeometry){const a=n.index,l=n.attributes.position,c=n.morphAttributes.position,h=n.morphTargetsRelative,u=n.attributes.uv,d=n.attributes.uv2,f=n.groups,p=n.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){const g=f[v],m=r[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(g.start+g.count,p.start+p.count);for(let E=S,y=T;E<y;E+=3){const P=a.getX(E),D=a.getX(E+1),N=a.getX(E+2);o=Ws(this,m,e,Gi,l,c,h,u,d,P,D,N),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){const S=a.getX(g),T=a.getX(g+1),E=a.getX(g+2);o=Ws(this,r,e,Gi,l,c,h,u,d,S,T,E),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){const g=f[v],m=r[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(g.start+g.count,p.start+p.count);for(let E=S,y=T;E<y;E+=3){const P=E,D=E+1,N=E+2;o=Ws(this,m,e,Gi,l,c,h,u,d,P,D,N),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){const S=g,T=g+1,E=g+2;o=Ws(this,r,e,Gi,l,c,h,u,d,S,T,E),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}et.prototype.isMesh=!0;function Lg(i,e,t,n,r,s,o,a){let l;if(e.side===ct?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side!==xn,a),l===null)return null;Vs.copy(a),Vs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Vs);return c<t.near||c>t.far?null:{distance:c,point:Vs.clone(),object:i}}function Ws(i,e,t,n,r,s,o,a,l,c,h,u){Gn.fromBufferAttribute(r,c),Vn.fromBufferAttribute(r,h),Wn.fromBufferAttribute(r,u);const d=i.morphTargetInfluences;if(e.morphTargets&&s&&d){Bs.set(0,0,0),Os.set(0,0,0),Us.set(0,0,0);for(let p=0,v=s.length;p<v;p++){const x=d[p],g=s[p];x!==0&&(Fa.fromBufferAttribute(g,c),Na.fromBufferAttribute(g,h),za.fromBufferAttribute(g,u),o?(Bs.addScaledVector(Fa,x),Os.addScaledVector(Na,x),Us.addScaledVector(za,x)):(Bs.addScaledVector(Fa.sub(Gn),x),Os.addScaledVector(Na.sub(Vn),x),Us.addScaledVector(za.sub(Wn),x)))}Gn.add(Bs),Vn.add(Os),Wn.add(Us)}i.isSkinnedMesh&&e.skinning&&(i.boneTransform(c,Gn),i.boneTransform(h,Vn),i.boneTransform(u,Wn));const f=Lg(i,e,t,n,Gn,Vn,Wn,Ba);if(f){a&&(ks.fromBufferAttribute(a,c),Hs.fromBufferAttribute(a,h),Gs.fromBufferAttribute(a,u),f.uv=at.getUV(Ba,Gn,Vn,Wn,ks,Hs,Gs,new $)),l&&(ks.fromBufferAttribute(l,c),Hs.fromBufferAttribute(l,h),Gs.fromBufferAttribute(l,u),f.uv2=at.getUV(Ba,Gn,Vn,Wn,ks,Hs,Gs,new $));const p={a:c,b:h,c:u,normal:new M,materialIndex:0};at.getNormal(Gn,Vn,Wn,p.normal),f.face=p}return f}class Yl extends Ne{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function p(v,x,g,m,S,T,E,y,P,D,N){const O=T/P,G=E/D,U=T/2,L=E/2,I=y/2,F=P+1,R=D+1;let q=0,Q=0;const j=new M;for(let le=0;le<R;le++){const ie=le*G-L;for(let ge=0;ge<F;ge++){const ve=ge*O-U;j[v]=ve*m,j[x]=ie*S,j[g]=I,c.push(j.x,j.y,j.z),j[v]=0,j[x]=0,j[g]=y>0?1:-1,h.push(j.x,j.y,j.z),u.push(ge/P),u.push(1-le/D),q+=1}}for(let le=0;le<D;le++)for(let ie=0;ie<P;ie++){const ge=d+ie+F*le,ve=d+ie+F*(le+1),H=d+(ie+1)+F*(le+1),Oe=d+(ie+1)+F*le;l.push(ge,ve,Oe),l.push(ve,H,Oe),Q+=6}a.addGroup(f,Q,N),f+=Q,d+=q}}}function ur(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function _t(i){const e={};for(let t=0;t<i.length;t++){const n=ur(i[t]);for(const r in n)e[r]=n[r]}return e}const Cg={clone:ur,merge:_t};var Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gt extends ft{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Rg,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}Gt.prototype.isShaderMaterial=!0;class jl extends Fe{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new M),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}jl.prototype.isCamera=!0;class Et extends jl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}Et.prototype.isPerspectiveCamera=!0;const Vi=90,Wi=1;class Zl extends Fe{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;const r=new Et(Vi,Wi,e,t);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new M(1,0,0)),this.add(r);const s=new Et(Vi,Wi,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new M(-1,0,0)),this.add(s);const o=new Et(Vi,Wi,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(new M(0,1,0)),this.add(o);const a=new Et(Vi,Wi,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new M(0,-1,0)),this.add(a);const l=new Et(Vi,Wi,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new M(0,0,1)),this.add(l);const c=new Et(Vi,Wi,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new M(0,0,-1)),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[r,s,o,a,l,c]=this.children,h=e.xr.enabled,u=e.getRenderTarget();e.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,r),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=d,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(u),e.xr.enabled=h}}class ko extends xt{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ul,a=a!==void 0?a:Ei,super(e,t,n,r,s,o,a,l,c,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}ko.prototype.isCubeTexture=!0;class wd extends on{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new ko(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ut,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=It,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yl(5,5,5),s=new Gt({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ct,blending:Qn});s.uniforms.tEquirect.value=t;const o=new et(r,s),a=t.minFilter;return t.minFilter===Uo&&(t.minFilter=Ut),new Zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}wd.prototype.isWebGLCubeRenderTarget=!0;class Ho extends xt{constructor(e,t,n,r,s,o,a,l,c,h,u,d){super(null,o,a,l,c,h,r,s,u,d),this.image={data:e||null,width:t||1,height:n||1},this.magFilter=c!==void 0?c:mt,this.minFilter=h!==void 0?h:mt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Ho.prototype.isDataTexture=!0;const qi=new wr,qs=new M;class Go{constructor(e=new un,t=new un,n=new un,r=new un,s=new un,o=new un){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,r=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7],d=n[8],f=n[9],p=n[10],v=n[11],x=n[12],g=n[13],m=n[14],S=n[15];return t[0].setComponents(a-r,u-l,v-d,S-x).normalize(),t[1].setComponents(a+r,u+l,v+d,S+x).normalize(),t[2].setComponents(a+s,u+c,v+f,S+g).normalize(),t[3].setComponents(a-s,u-c,v-f,S-g).normalize(),t[4].setComponents(a-o,u-h,v-p,S-m).normalize(),t[5].setComponents(a+o,u+h,v+p,S+m).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(qs.x=r.normal.x>0?e.max.x:e.min.x,qs.y=r.normal.y>0?e.max.y:e.min.y,qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Md(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Dg(i,e){const t=e.isWebGL2,n=new WeakMap;function r(c,h){const u=c.array,d=c.usage,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,d),c.onUploadCallback();let p=5126;return u instanceof Float32Array?p=5126:u instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):u instanceof Uint16Array?c.isFloat16BufferAttribute?t?p=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):p=5123:u instanceof Int16Array?p=5122:u instanceof Uint32Array?p=5125:u instanceof Int32Array?p=5124:u instanceof Int8Array?p=5120:u instanceof Uint8Array&&(p=5121),{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version}}function s(c,h,u){const d=h.array,f=h.updateRange;i.bindBuffer(u,c),f.count===-1?i.bufferSubData(u,0,d):(t?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1)}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u===void 0?n.set(c,r(c,h)):u.version<c.version&&(s(u.buffer,c,h),u.version=c.version)}return{get:o,remove:a,update:l}}class Jl extends Ne{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],v=[],x=[];for(let g=0;g<h;g++){const m=g*d-o;for(let S=0;S<c;S++){const T=S*u-s;p.push(T,-m,0),v.push(0,0,1),x.push(S/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let m=0;m<a;m++){const S=m+c*g,T=m+c*(g+1),E=m+1+c*(g+1),y=m+1+c*g;f.push(S,T,y),f.push(T,E,y)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(x,2))}}var Ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,zg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og="vec3 transformed = vec3( position );",Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jg=`#define PI 3.141592653589793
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
}`,$g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`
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
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`vec3 diffuse = vec3( 1.0 );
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
#endif`,x0=`uniform bool receiveShadow;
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
#endif`,y0=`#if defined( USE_ENVMAP )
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,S0=`PhysicalMaterial material;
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
#endif`,T0=`struct PhysicalMaterial {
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
}`,E0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,C0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,I0=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,k0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,V0=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#ifdef USE_SHADOWMAP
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
#endif`,nv=`#ifdef USE_SHADOWMAP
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
#endif`,iv=`#ifdef USE_SHADOWMAP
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
#endif`,rv=`float getShadowMask() {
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
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,pv=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,mv=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,gv=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,vv=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,xv=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,yv=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,_v=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mv=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`#include <envmap_common_pars_fragment>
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Av=`#include <common>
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
}`,Lv=`#define DISTANCE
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
}`,Cv=`#define DISTANCE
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
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform vec3 diffuse;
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
}`,Iv=`uniform float scale;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,zv=`uniform vec3 diffuse;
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
}`,Bv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,kv=`#define TOON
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
}`,Hv=`#define TOON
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
}`,Gv=`#define PHONG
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
}`,Vv=`#define PHONG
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
}`,Wv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Xv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,jv=`uniform vec3 diffuse;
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
}`,Zv=`uniform float size;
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
}`,Jv=`uniform vec3 color;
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
}`,$v=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,Kv=`uniform float rotation;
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
}`;const Re={alphamap_fragment:Ig,alphamap_pars_fragment:Fg,alphatest_fragment:Ng,aomap_fragment:zg,aomap_pars_fragment:Bg,begin_vertex:Og,beginnormal_vertex:Ug,bsdfs:kg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:qg,color_fragment:Xg,color_pars_fragment:Yg,color_pars_vertex:jg,color_vertex:Zg,common:Jg,cube_uv_reflection_fragment:$g,defaultnormal_vertex:Qg,displacementmap_pars_vertex:Kg,displacementmap_vertex:e0,emissivemap_fragment:t0,emissivemap_pars_fragment:n0,encodings_fragment:i0,encodings_pars_fragment:r0,envmap_fragment:s0,envmap_common_pars_fragment:o0,envmap_pars_fragment:a0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:y0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:d0,fog_pars_fragment:f0,gradientmap_pars_fragment:p0,lightmap_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_vertex:v0,lights_pars_begin:x0,lights_toon_fragment:_0,lights_toon_pars_fragment:w0,lights_phong_fragment:M0,lights_phong_pars_fragment:b0,lights_physical_fragment:S0,lights_physical_pars_fragment:T0,lights_fragment_begin:E0,lights_fragment_maps:A0,lights_fragment_end:L0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:D0,map_fragment:I0,map_pars_fragment:F0,map_particle_fragment:N0,map_particle_pars_fragment:z0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:O0,morphnormal_vertex:U0,morphtarget_pars_vertex:k0,morphtarget_vertex:H0,normal_fragment_begin:G0,normal_fragment_maps:V0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:Y0,packing:j0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:$0,dithering_pars_fragment:Q0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:rv,skinbase_vertex:sv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:dv,transmissionmap_fragment:fv,transmissionmap_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:vv,uv2_pars_fragment:xv,uv2_pars_vertex:yv,uv2_vertex:_v,worldpos_vertex:wv,background_frag:Mv,background_vert:bv,cube_frag:Sv,cube_vert:Tv,depth_frag:Ev,depth_vert:Av,distanceRGBA_frag:Lv,distanceRGBA_vert:Cv,equirect_frag:Rv,equirect_vert:Pv,linedashed_frag:Dv,linedashed_vert:Iv,meshbasic_frag:Fv,meshbasic_vert:Nv,meshlambert_frag:zv,meshlambert_vert:Bv,meshmatcap_frag:Ov,meshmatcap_vert:Uv,meshtoon_frag:kv,meshtoon_vert:Hv,meshphong_frag:Gv,meshphong_vert:Vv,meshphysical_frag:Wv,meshphysical_vert:qv,normal_frag:Xv,normal_vert:Yv,points_frag:jv,points_vert:Zv,shadow_frag:Jv,shadow_vert:$v,sprite_frag:Qv,sprite_vert:Kv},ne={common:{diffuse:{value:new ce(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new gt},uv2Transform:{value:new gt},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new gt}},sprite:{diffuse:{value:new ce(15658734)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new gt}}},dn={basic:{uniforms:_t([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:_t([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.fog,ne.lights,{emissive:{value:new ce(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:_t([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:_t([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:_t([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new ce(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:_t([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:_t([ne.points,ne.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:_t([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:_t([ne.common,ne.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:_t([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Re.normal_vert,fragmentShader:Re.normal_frag},sprite:{uniforms:_t([ne.sprite,ne.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},cube:{uniforms:_t([ne.envmap,{opacity:{value:1}}]),vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:_t([ne.common,ne.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:_t([ne.lights,ne.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};dn.physical={uniforms:_t([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new $(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new ce(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};function ex(i,e,t,n,r){const s=new ce(0);let o=0,a,l,c=null,h=0,u=null;function d(p,v,x,g){let m=v.isScene===!0?v.background:null;m&&m.isTexture&&(m=e.get(m));const S=i.xr,T=S.getSession&&S.getSession();T&&T.environmentBlendMode==="additive"&&(m=null),m===null?f(s,o):m&&m.isColor&&(f(m,1),g=!0),(i.autoClear||g)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),m&&(m.isCubeTexture||m.mapping===Oo)?(l===void 0&&(l=new et(new Yl(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:ur(dn.cube.uniforms),vertexShader:dn.cube.vertexShader,fragmentShader:dn.cube.fragmentShader,side:ct,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,y,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m._needsFlipEnvMap?-1:1,(c!==m||h!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=m,h=m.version,u=i.toneMapping),p.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new et(new Jl(2,2),new Gt({name:"BackgroundMaterial",uniforms:ur(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=m,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||h!==m.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,c=m,h=m.version,u=i.toneMapping),p.unshift(a,a.geometry,a.material,0,0,null))}function f(p,v){t.buffers.color.setClear(p.r,p.g,p.b,v,r)}return{getClearColor:function(){return s},setClearColor:function(p,v=1){s.set(p),o=v,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,f(s,o)},render:d}}function tx(i,e,t,n){const r=i.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=v(null);let c=l;function h(L,I,F,R,q){let Q=!1;if(o){const j=p(R,F,I);c!==j&&(c=j,d(c.object)),Q=x(R,q),Q&&g(R,q)}else{const j=I.wireframe===!0;(c.geometry!==R.id||c.program!==F.id||c.wireframe!==j)&&(c.geometry=R.id,c.program=F.id,c.wireframe=j,Q=!0)}L.isInstancedMesh===!0&&(Q=!0),q!==null&&t.update(q,34963),Q&&(P(L,I,F,R),q!==null&&i.bindBuffer(34963,t.get(q).buffer))}function u(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function d(L){return n.isWebGL2?i.bindVertexArray(L):s.bindVertexArrayOES(L)}function f(L){return n.isWebGL2?i.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function p(L,I,F){const R=F.wireframe===!0;let q=a[L.id];q===void 0&&(q={},a[L.id]=q);let Q=q[I.id];Q===void 0&&(Q={},q[I.id]=Q);let j=Q[R];return j===void 0&&(j=v(u()),Q[R]=j),j}function v(L){const I=[],F=[],R=[];for(let q=0;q<r;q++)I[q]=0,F[q]=0,R[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:R,object:L,attributes:{},index:null}}function x(L,I){const F=c.attributes,R=L.attributes;let q=0;for(const Q in R){const j=F[Q],le=R[Q];if(j===void 0||j.attribute!==le||j.data!==le.data)return!0;q++}return c.attributesNum!==q||c.index!==I}function g(L,I){const F={},R=L.attributes;let q=0;for(const Q in R){const j=R[Q],le={};le.attribute=j,j.data&&(le.data=j.data),F[Q]=le,q++}c.attributes=F,c.attributesNum=q,c.index=I}function m(){const L=c.newAttributes;for(let I=0,F=L.length;I<F;I++)L[I]=0}function S(L){T(L,0)}function T(L,I){const F=c.newAttributes,R=c.enabledAttributes,q=c.attributeDivisors;F[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),q[L]!==I&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,I),q[L]=I)}function E(){const L=c.newAttributes,I=c.enabledAttributes;for(let F=0,R=I.length;F<R;F++)I[F]!==L[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function y(L,I,F,R,q,Q){n.isWebGL2===!0&&(F===5124||F===5125)?i.vertexAttribIPointer(L,I,F,q,Q):i.vertexAttribPointer(L,I,F,R,q,Q)}function P(L,I,F,R){if(n.isWebGL2===!1&&(L.isInstancedMesh||R.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();const q=R.attributes,Q=F.getAttributes(),j=I.defaultAttributeValues;for(const le in Q){const ie=Q[le];if(ie>=0){const ge=q[le];if(ge!==void 0){const ve=ge.normalized,H=ge.itemSize,Oe=t.get(ge);if(Oe===void 0)continue;const Ce=Oe.buffer,me=Oe.type,fe=Oe.bytesPerElement;if(ge.isInterleavedBufferAttribute){const Se=ge.data,Ee=Se.stride,Ae=ge.offset;Se&&Se.isInstancedInterleavedBuffer?(T(ie,Se.meshPerAttribute),R._maxInstanceCount===void 0&&(R._maxInstanceCount=Se.meshPerAttribute*Se.count)):S(ie),i.bindBuffer(34962,Ce),y(ie,H,me,ve,Ee*fe,Ae*fe)}else ge.isInstancedBufferAttribute?(T(ie,ge.meshPerAttribute),R._maxInstanceCount===void 0&&(R._maxInstanceCount=ge.meshPerAttribute*ge.count)):S(ie),i.bindBuffer(34962,Ce),y(ie,H,me,ve,0,0)}else if(le==="instanceMatrix"){const ve=t.get(L.instanceMatrix);if(ve===void 0)continue;const H=ve.buffer,Oe=ve.type;T(ie+0,1),T(ie+1,1),T(ie+2,1),T(ie+3,1),i.bindBuffer(34962,H),i.vertexAttribPointer(ie+0,4,Oe,!1,64,0),i.vertexAttribPointer(ie+1,4,Oe,!1,64,16),i.vertexAttribPointer(ie+2,4,Oe,!1,64,32),i.vertexAttribPointer(ie+3,4,Oe,!1,64,48)}else if(le==="instanceColor"){const ve=t.get(L.instanceColor);if(ve===void 0)continue;const H=ve.buffer,Oe=ve.type;T(ie,1),i.bindBuffer(34962,H),i.vertexAttribPointer(ie,3,Oe,!1,12,0)}else if(j!==void 0){const ve=j[le];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(ie,ve);break;case 3:i.vertexAttrib3fv(ie,ve);break;case 4:i.vertexAttrib4fv(ie,ve);break;default:i.vertexAttrib1fv(ie,ve)}}}}E()}function D(){G();for(const L in a){const I=a[L];for(const F in I){const R=I[F];for(const q in R)f(R[q].object),delete R[q];delete I[F]}delete a[L]}}function N(L){if(a[L.id]===void 0)return;const I=a[L.id];for(const F in I){const R=I[F];for(const q in R)f(R[q].object),delete R[q];delete I[F]}delete a[L.id]}function O(L){for(const I in a){const F=a[I];if(F[L.id]===void 0)continue;const R=F[L.id];for(const q in R)f(R[q].object),delete R[q];delete F[L.id]}}function G(){U(),c!==l&&(c=l,d(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:G,resetDefaultState:U,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfProgram:O,initAttributes:m,enableAttribute:S,disableUnusedAttributes:E}}function nx(i,e,t,n){const r=n.isWebGL2;let s;function o(c){s=c}function a(c,h){i.drawArrays(s,c,h),t.update(h,s,1)}function l(c,h,u){if(u===0)return;let d,f;if(r)d=i,f="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[f](s,c,h,u),t.update(h,s,u)}this.setMode=o,this.render=a,this.renderInstances=l}function ix(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(y){if(y==="highp"){if(i.getShaderPrecisionFormat(35633,36338).precision>0&&i.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(35633,36337).precision>0&&i.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&i instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=t.logarithmicDepthBuffer===!0,h=i.getParameter(34930),u=i.getParameter(35660),d=i.getParameter(3379),f=i.getParameter(34076),p=i.getParameter(34921),v=i.getParameter(36347),x=i.getParameter(36348),g=i.getParameter(36349),m=u>0,S=o||e.has("OES_texture_float"),T=m&&S,E=o?i.getParameter(36183):0;return{isWebGL2:o,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:m,floatFragmentTextures:S,floatVertexTextures:T,maxSamples:E}}function rx(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new un,a=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d,f){const p=u.length!==0||d||n!==0||r;return r=d,t=h(u,f,0),n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,c()},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!r||p===null||p.length===0||s&&!x)s?h(null):c();else{const m=s?0:n,S=m*4;let T=g.clippingState||null;l.value=T,T=h(p,d,S,f);for(let E=0;E!==S;++E)T[E]=t[E];g.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let x=null;if(v!==0){if(x=l.value,p!==!0||x===null){const g=f+v*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,T=f;S!==v;++S,T+=4)o.copy(u[S]).applyMatrix4(m,a),o.normal.toArray(x,T),x[T+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function sx(i){let e=new WeakMap;function t(o,a){return a===Vc?o.mapping=Ul:a===Wc&&(o.mapping=kl),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Vc||a===Wc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=i.getRenderTarget(),h=new wd(l.height/2);return h.fromEquirectangularTexture(i,o),e.set(o,h),i.setRenderTarget(c),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function ox(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){const r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ax(i,e,t,n){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],34962);const f=u.morphAttributes;for(const p in f){const v=f[p];for(let x=0,g=v.length;x<g;x++)e.update(v[x],34962)}}function c(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const m=f.array;v=f.version;for(let S=0,T=m.length;S<T;S+=3){const E=m[S+0],y=m[S+1],P=m[S+2];d.push(E,y,y,P,P,E)}}else{const m=p.array;v=p.version;for(let S=0,T=m.length/3-1;S<T;S+=3){const E=S+0,y=S+1,P=S+2;d.push(E,y,y,P,P,E)}}const x=new(_d(d)>65535?yd:xd)(d,1);x.version=v;const g=s.get(u);g&&e.remove(g),s.set(u,x)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lx(i,e,t,n){const r=n.isWebGL2;let s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,f){i.drawElements(s,f,a,d*l),t.update(f,s,1)}function u(d,f,p){if(p===0)return;let v,x;if(r)v=i,x="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](s,f,a,d*l,p),t.update(f,s,p)}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u}function cx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function hx(i,e){return i[0]-e[0]}function ux(i,e){return Math.abs(e[1])-Math.abs(i[1])}function dx(i){const e={},t=new Float32Array(8),n=[];for(let s=0;s<8;s++)n[s]=[s,0];function r(s,o,a,l){const c=s.morphTargetInfluences,h=c===void 0?0:c.length;let u=e[o.id];if(u===void 0){u=[];for(let x=0;x<h;x++)u[x]=[x,0];e[o.id]=u}for(let x=0;x<h;x++){const g=u[x];g[0]=x,g[1]=c[x]}u.sort(ux);for(let x=0;x<8;x++)x<h&&u[x][1]?(n[x][0]=u[x][0],n[x][1]=u[x][1]):(n[x][0]=Number.MAX_SAFE_INTEGER,n[x][1]=0);n.sort(hx);const d=a.morphTargets&&o.morphAttributes.position,f=a.morphNormals&&o.morphAttributes.normal;let p=0;for(let x=0;x<8;x++){const g=n[x],m=g[0],S=g[1];m!==Number.MAX_SAFE_INTEGER&&S?(d&&o.getAttribute("morphTarget"+x)!==d[m]&&o.setAttribute("morphTarget"+x,d[m]),f&&o.getAttribute("morphNormal"+x)!==f[m]&&o.setAttribute("morphNormal"+x,f[m]),t[x]=S,p+=S):(d&&o.hasAttribute("morphTarget"+x)===!0&&o.deleteAttribute("morphTarget"+x),f&&o.hasAttribute("morphNormal"+x)===!0&&o.deleteAttribute("morphNormal"+x),t[x]=0)}const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",t)}return{update:r}}function fx(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);return r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class bd extends xt{constructor(e=null,t=1,n=1,r=1){super(null),this.image={data:e,width:t,height:n,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}bd.prototype.isDataTexture2DArray=!0;class Sd extends xt{constructor(e=null,t=1,n=1,r=1){super(null),this.image={data:e,width:t,height:n,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Sd.prototype.isDataTexture3D=!0;const Td=new xt,px=new bd,mx=new Sd,Ed=new ko,gh=[],vh=[],xh=new Float32Array(16),yh=new Float32Array(9),_h=new Float32Array(4);function br(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=gh[r];if(s===void 0&&(s=new Float32Array(r),gh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ad(i,e){let t=vh[e];t===void 0&&(t=new Int32Array(e),vh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function xx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function yx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function _x(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Lt(t,n))return;_h.set(n),i.uniformMatrix2fv(this.addr,!1,_h),bt(t,n)}}function wx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Lt(t,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),bt(t,n)}}function Mx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Lt(t,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),bt(t,n)}}function bx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sx(i,e){const t=this.cache;Lt(t,e)||(i.uniform2iv(this.addr,e),bt(t,e))}function Tx(i,e){const t=this.cache;Lt(t,e)||(i.uniform3iv(this.addr,e),bt(t,e))}function Ex(i,e){const t=this.cache;Lt(t,e)||(i.uniform4iv(this.addr,e),bt(t,e))}function Ax(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lx(i,e){const t=this.cache;Lt(t,e)||(i.uniform2uiv(this.addr,e),bt(t,e))}function Cx(i,e){const t=this.cache;Lt(t,e)||(i.uniform3uiv(this.addr,e),bt(t,e))}function Rx(i,e){const t=this.cache;Lt(t,e)||(i.uniform4uiv(this.addr,e),bt(t,e))}function Px(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.safeSetTexture2D(e||Td,r)}function Dx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||mx,r)}function Ix(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.safeSetTextureCube(e||Ed,r)}function Fx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||px,r)}function Nx(i){switch(i){case 5126:return gx;case 35664:return vx;case 35665:return xx;case 35666:return yx;case 35674:return _x;case 35675:return wx;case 35676:return Mx;case 5124:case 35670:return bx;case 35667:case 35671:return Sx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return Ax;case 36294:return Lx;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Fx}}function zx(i,e){i.uniform1fv(this.addr,e)}function Bx(i,e){const t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function Ox(i,e){const t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function Ux(i,e){const t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function kx(i,e){const t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hx(i,e){const t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gx(i,e){const t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vx(i,e){i.uniform1iv(this.addr,e)}function Wx(i,e){i.uniform2iv(this.addr,e)}function qx(i,e){i.uniform3iv(this.addr,e)}function Xx(i,e){i.uniform4iv(this.addr,e)}function Yx(i,e){i.uniform1uiv(this.addr,e)}function jx(i,e){i.uniform2uiv(this.addr,e)}function Zx(i,e){i.uniform3uiv(this.addr,e)}function Jx(i,e){i.uniform4uiv(this.addr,e)}function $x(i,e,t){const n=e.length,r=Ad(t,n);i.uniform1iv(this.addr,r);for(let s=0;s!==n;++s)t.safeSetTexture2D(e[s]||Td,r[s])}function Qx(i,e,t){const n=e.length,r=Ad(t,n);i.uniform1iv(this.addr,r);for(let s=0;s!==n;++s)t.safeSetTextureCube(e[s]||Ed,r[s])}function Kx(i){switch(i){case 5126:return zx;case 35664:return Bx;case 35665:return Ox;case 35666:return Ux;case 35674:return kx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return qx;case 35669:case 35673:return Xx;case 5125:return Yx;case 36294:return jx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35680:case 36300:case 36308:case 36293:return Qx}}function ey(i,e,t){this.id=i,this.addr=t,this.cache=[],this.setValue=Nx(e.type)}function Ld(i,e,t){this.id=i,this.addr=t,this.cache=[],this.size=e.size,this.setValue=Kx(e.type)}Ld.prototype.updateCache=function(i){const e=this.cache;i instanceof Float32Array&&e.length!==i.length&&(this.cache=new Float32Array(i.length)),bt(e,i)};function Cd(i){this.id=i,this.seq=[],this.map={}}Cd.prototype.setValue=function(i,e,t){const n=this.seq;for(let r=0,s=n.length;r!==s;++r){const o=n[r];o.setValue(i,e[o.id],t)}};const Oa=/(\w+)(\])?(\[|\.)?/g;function wh(i,e){i.seq.push(e),i.map[e.id]=e}function ty(i,e,t){const n=i.name,r=n.length;for(Oa.lastIndex=0;;){const s=Oa.exec(n),o=Oa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){wh(t,c===void 0?new ey(a,i,e):new Ld(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Cd(a),wh(t,u)),t=u}}}function Kn(i,e){this.seq=[],this.map={};const t=i.getProgramParameter(e,35718);for(let n=0;n<t;++n){const r=i.getActiveUniform(e,n),s=i.getUniformLocation(e,r.name);ty(r,s,this)}}Kn.prototype.setValue=function(i,e,t,n){const r=this.map[e];r!==void 0&&r.setValue(i,t,n)};Kn.prototype.setOptional=function(i,e,t){const n=e[t];n!==void 0&&this.setValue(i,t,n)};Kn.upload=function(i,e,t,n){for(let r=0,s=e.length;r!==s;++r){const o=e[r],a=t[o.id];a.needsUpdate!==!1&&o.setValue(i,a.value,n)}};Kn.seqWithValue=function(i,e){const t=[];for(let n=0,r=i.length;n!==r;++n){const s=i[n];s.id in e&&t.push(s)}return t};function Mh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}let ny=0;function iy(i){const e=i.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function Rd(i){switch(i){case Ft:return["Linear","( value )"];case xr:return["sRGB","( value )"];case Wl:return["RGBE","( value )"];case ud:return["RGBM","( value, 7.0 )"];case dd:return["RGBM","( value, 16.0 )"];case fd:return["RGBD","( value, 256.0 )"];case Vl:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case Zm:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",i),["Linear","( value )"]}}function bh(i,e,t){const n=i.getShaderParameter(e,35713),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=i.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+r+iy(s)}function Fr(i,e){const t=Rd(e);return"vec4 "+i+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function ry(i,e){const t=Rd(e);return"vec4 "+i+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function sy(i,e){let t;switch(e){case jp:t="Linear";break;case Zp:t="Reinhard";break;case Jp:t="OptimizedCineon";break;case ad:t="ACESFilmic";break;case $p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function oy(i){return[i.extensionDerivatives||i.envMapCubeUV||i.bumpMap||i.tangentSpaceNormalMap||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Xr).join(`
`)}function ay(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ly(i,e){const t={},n=i.getProgramParameter(e,35721);for(let r=0;r<n;r++){const o=i.getActiveAttrib(e,r).name;t[o]=i.getAttribLocation(e,o)}return t}function Xr(i){return i!==""}function Sh(i,e){return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Th(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(cy,hy)}function hy(i,e){const t=Re[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return yl(t)}const uy=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(dy,Pd).replace(uy,fy)}function fy(i,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),Pd(i,e,t,n)}function Pd(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ah(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function py(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ep?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qr&&(e="SHADOWMAP_TYPE_VSM"),e}function my(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ul:case kl:e="ENVMAP_TYPE_CUBE";break;case Oo:case Hl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case kl:case Hl:e="ENVMAP_MODE_REFRACTION";break}return e}function vy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bo:e="ENVMAP_BLENDING_MULTIPLY";break;case Xp:e="ENVMAP_BLENDING_MIX";break;case Yp:e="ENVMAP_BLENDING_ADD";break}return e}function xy(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=py(t),c=my(t),h=gy(t),u=vy(t),d=i.gammaFactor>0?i.gammaFactor:1,f=t.isWebGL2?"":oy(t),p=ay(s),v=r.createProgram();let x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=[p].filter(Xr).join(`
`),x.length>0&&(x+=`
`),g=[f,p].filter(Xr).join(`
`),g.length>0&&(g+=`
`)):(x=[Ah(t),"#define SHADER_NAME "+t.shaderName,p,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+d,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),g=[f,Ah(t),"#define SHADER_NAME "+t.shaderName,p,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?Re.tonemapping_pars_fragment:"",t.toneMapping!==ar?sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",Re.encodings_pars_fragment,t.map?Fr("mapTexelToLinear",t.mapEncoding):"",t.matcap?Fr("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?Fr("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?Fr("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?Fr("lightMapTexelToLinear",t.lightMapEncoding):"",ry("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=yl(o),o=Sh(o,t),o=Th(o,t),a=yl(a),a=Sh(a,t),a=Th(a,t),o=Eh(o),a=Eh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===rh?"":"out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+x+o,T=m+g+a,E=Mh(r,35633,S),y=Mh(r,35632,T);if(r.attachShader(v,E),r.attachShader(v,y),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),i.debug.checkShaderErrors){const N=r.getProgramInfoLog(v).trim(),O=r.getShaderInfoLog(E).trim(),G=r.getShaderInfoLog(y).trim();let U=!0,L=!0;if(r.getProgramParameter(v,35714)===!1){U=!1;const I=bh(r,E,"vertex"),F=bh(r,y,"fragment");console.error("THREE.WebGLProgram: shader error: ",r.getError(),"35715",r.getProgramParameter(v,35715),"gl.getProgramInfoLog",N,I,F)}else N!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",N):(O===""||G==="")&&(L=!1);L&&(this.diagnostics={runnable:U,programLog:N,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:g}})}r.deleteShader(E),r.deleteShader(y);let P;this.getUniforms=function(){return P===void 0&&(P=new Kn(r,v)),P};let D;return this.getAttributes=function(){return D===void 0&&(D=ly(r,v)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.name=t.shaderName,this.id=ny++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=y,this}function yy(i,e,t,n,r,s){const o=[],a=n.isWebGL2,l=n.logarithmicDepthBuffer,c=n.floatVertexTextures,h=n.maxVertexUniforms,u=n.vertexTextures;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},p=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function v(y){const D=y.skeleton.bones;if(c)return 1024;{const O=Math.floor((h-20)/4),G=Math.min(O,D.length);return G<D.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+D.length+" bones. This GPU supports "+G+"."),0):G}}function x(y){let P;return y&&y.isTexture?P=y.encoding:y&&y.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),P=y.texture.encoding):P=Ft,P}function g(y,P,D,N,O){const G=N.fog,U=y.isMeshStandardMaterial?N.environment:null,L=e.get(y.envMap||U),I=f[y.type],F=O.isSkinnedMesh?v(O):0;y.precision!==null&&(d=n.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let R,q;if(I){const le=dn[I];R=le.vertexShader,q=le.fragmentShader}else R=y.vertexShader,q=y.fragmentShader;const Q=i.getRenderTarget();return{isWebGL2:a,shaderID:I,shaderName:y.type,vertexShader:R,fragmentShader:q,defines:y.defines,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,instancing:O.isInstancedMesh===!0,instancingColor:O.isInstancedMesh===!0&&O.instanceColor!==null,supportsVertexTextures:u,outputEncoding:Q!==null?x(Q.texture):i.outputEncoding,map:!!y.map,mapEncoding:x(y.map),matcap:!!y.matcap,matcapEncoding:x(y.matcap),envMap:!!L,envMapMode:L&&L.mapping,envMapEncoding:x(L),envMapCubeUV:!!L&&(L.mapping===Oo||L.mapping===Hl),lightMap:!!y.lightMap,lightMapEncoding:x(y.lightMap),aoMap:!!y.aoMap,emissiveMap:!!y.emissiveMap,emissiveMapEncoding:x(y.emissiveMap),bumpMap:!!y.bumpMap,normalMap:!!y.normalMap,objectSpaceNormalMap:y.normalMapType===Qm,tangentSpaceNormalMap:y.normalMapType===yr,clearcoatMap:!!y.clearcoatMap,clearcoatRoughnessMap:!!y.clearcoatRoughnessMap,clearcoatNormalMap:!!y.clearcoatNormalMap,displacementMap:!!y.displacementMap,roughnessMap:!!y.roughnessMap,metalnessMap:!!y.metalnessMap,specularMap:!!y.specularMap,alphaMap:!!y.alphaMap,gradientMap:!!y.gradientMap,sheen:!!y.sheen,transmissionMap:!!y.transmissionMap,combine:y.combine,vertexTangents:y.normalMap&&y.vertexTangents,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&O.geometry&&O.geometry.attributes.color&&O.geometry.attributes.color.itemSize===4,vertexUvs:!!y.map||!!y.bumpMap||!!y.normalMap||!!y.specularMap||!!y.alphaMap||!!y.emissiveMap||!!y.roughnessMap||!!y.metalnessMap||!!y.clearcoatMap||!!y.clearcoatRoughnessMap||!!y.clearcoatNormalMap||!!y.displacementMap||!!y.transmissionMap,uvsVertexOnly:!(y.map||y.bumpMap||y.normalMap||y.specularMap||y.alphaMap||y.emissiveMap||y.roughnessMap||y.metalnessMap||y.clearcoatNormalMap||y.transmissionMap)&&!!y.displacementMap,fog:!!G,useFog:y.fog,fogExp2:G&&G.isFogExp2,flatShading:!!y.flatShading,sizeAttenuation:y.sizeAttenuation,logarithmicDepthBuffer:l,skinning:y.skinning&&F>0,maxBones:F,useVertexTexture:c,morphTargets:y.morphTargets,morphNormals:y.morphNormals,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:y.toneMapped?i.toneMapping:ar,physicallyCorrectLights:i.physicallyCorrectLights,premultipliedAlpha:y.premultipliedAlpha,alphaTest:y.alphaTest,doubleSided:y.side===xn,flipSided:y.side===ct,depthPacking:y.depthPacking!==void 0?y.depthPacking:!1,index0AttributeName:y.index0AttributeName,extensionDerivatives:y.extensions&&y.extensions.derivatives,extensionFragDepth:y.extensions&&y.extensions.fragDepth,extensionDrawBuffers:y.extensions&&y.extensions.drawBuffers,extensionShaderTextureLOD:y.extensions&&y.extensions.shaderTextureLOD,rendererExtensionFragDepth:a||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:a||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:a||t.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){const P=[];if(y.shaderID?P.push(y.shaderID):(P.push(y.fragmentShader),P.push(y.vertexShader)),y.defines!==void 0)for(const D in y.defines)P.push(D),P.push(y.defines[D]);if(y.isRawShaderMaterial===!1){for(let D=0;D<p.length;D++)P.push(y[p[D]]);P.push(i.outputEncoding),P.push(i.gammaFactor)}return P.push(y.customProgramCacheKey),P.join()}function S(y){const P=f[y.type];let D;if(P){const N=dn[P];D=Cg.clone(N.uniforms)}else D=y.uniforms;return D}function T(y,P){let D;for(let N=0,O=o.length;N<O;N++){const G=o[N];if(G.cacheKey===P){D=G,++D.usedTimes;break}}return D===void 0&&(D=new xy(i,P,y,r),o.push(D)),D}function E(y){if(--y.usedTimes===0){const P=o.indexOf(y);o[P]=o[o.length-1],o.pop(),y.destroy()}}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:T,releaseProgram:E,programs:o}}function _y(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function wy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.program!==e.program?i.program.id-e.program.id:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function My(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lh(i){const e=[];let t=0;const n=[],r=[],s={id:-1};function o(){t=0,n.length=0,r.length=0}function a(d,f,p,v,x,g){let m=e[t];const S=i.get(p);return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,program:S.program||s,groupOrder:v,renderOrder:d.renderOrder,z:x,group:g},e[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.program=S.program||s,m.groupOrder=v,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function l(d,f,p,v,x,g){const m=a(d,f,p,v,x,g);(p.transparent===!0?r:n).push(m)}function c(d,f,p,v,x,g){const m=a(d,f,p,v,x,g);(p.transparent===!0?r:n).unshift(m)}function h(d,f){n.length>1&&n.sort(d||wy),r.length>1&&r.sort(f||My)}function u(){for(let d=t,f=e.length;d<f;d++){const p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.program=null,p.group=null}}return{opaque:n,transparent:r,init:o,push:l,unshift:c,finish:u,sort:h}}function by(i){let e=new WeakMap;function t(r,s){let o;return e.has(r)===!1?(o=new Lh(i),e.set(r,[o])):s>=e.get(r).length?(o=new Lh(i),e.get(r).push(o)):o=e.get(r)[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Sy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new ce};break;case"SpotLight":t={position:new M,direction:new M,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new M,halfWidth:new M,halfHeight:new M};break}return i[e.id]=t,t}}}function Ty(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ey=0;function Ay(i,e){return(e.castShadow?1:0)-(i.castShadow?1:0)}function Ly(i,e){const t=new Sy,n=Ty(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let h=0;h<9;h++)r.probe.push(new M);const s=new M,o=new he,a=new he;function l(h){let u=0,d=0,f=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let p=0,v=0,x=0,g=0,m=0,S=0,T=0,E=0;h.sort(Ay);for(let P=0,D=h.length;P<D;P++){const N=h[P],O=N.color,G=N.intensity,U=N.distance,L=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=O.r*G,d+=O.g*G,f+=O.b*G;else if(N.isLightProbe)for(let I=0;I<9;I++)r.probe[I].addScaledVector(N.sh.coefficients[I],G);else if(N.isDirectionalLight){const I=t.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const F=N.shadow,R=n.get(N);R.shadowBias=F.bias,R.shadowNormalBias=F.normalBias,R.shadowRadius=F.radius,R.shadowMapSize=F.mapSize,r.directionalShadow[p]=R,r.directionalShadowMap[p]=L,r.directionalShadowMatrix[p]=N.shadow.matrix,S++}r.directional[p]=I,p++}else if(N.isSpotLight){const I=t.get(N);if(I.position.setFromMatrixPosition(N.matrixWorld),I.color.copy(O).multiplyScalar(G),I.distance=U,I.coneCos=Math.cos(N.angle),I.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),I.decay=N.decay,N.castShadow){const F=N.shadow,R=n.get(N);R.shadowBias=F.bias,R.shadowNormalBias=F.normalBias,R.shadowRadius=F.radius,R.shadowMapSize=F.mapSize,r.spotShadow[x]=R,r.spotShadowMap[x]=L,r.spotShadowMatrix[x]=N.shadow.matrix,E++}r.spot[x]=I,x++}else if(N.isRectAreaLight){const I=t.get(N);I.color.copy(O).multiplyScalar(G),I.halfWidth.set(N.width*.5,0,0),I.halfHeight.set(0,N.height*.5,0),r.rectArea[g]=I,g++}else if(N.isPointLight){const I=t.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),I.distance=N.distance,I.decay=N.decay,N.castShadow){const F=N.shadow,R=n.get(N);R.shadowBias=F.bias,R.shadowNormalBias=F.normalBias,R.shadowRadius=F.radius,R.shadowMapSize=F.mapSize,R.shadowCameraNear=F.camera.near,R.shadowCameraFar=F.camera.far,r.pointShadow[v]=R,r.pointShadowMap[v]=L,r.pointShadowMatrix[v]=N.shadow.matrix,T++}r.point[v]=I,v++}else if(N.isHemisphereLight){const I=t.get(N);I.skyColor.copy(N.color).multiplyScalar(G),I.groundColor.copy(N.groundColor).multiplyScalar(G),r.hemi[m]=I,m++}}g>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ne.LTC_FLOAT_1,r.rectAreaLTC2=ne.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ne.LTC_HALF_1,r.rectAreaLTC2=ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=f;const y=r.hash;(y.directionalLength!==p||y.pointLength!==v||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==S||y.numPointShadows!==T||y.numSpotShadows!==E)&&(r.directional.length=p,r.spot.length=x,r.rectArea.length=g,r.point.length=v,r.hemi.length=m,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=T,r.pointShadowMap.length=T,r.spotShadow.length=E,r.spotShadowMap.length=E,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=T,r.spotShadowMatrix.length=E,y.directionalLength=p,y.pointLength=v,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=S,y.numPointShadows=T,y.numSpotShadows=E,r.version=Ey++)}function c(h,u){let d=0,f=0,p=0,v=0,x=0;const g=u.matrixWorldInverse;for(let m=0,S=h.length;m<S;m++){const T=h[m];if(T.isDirectionalLight){const E=r.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(T.isSpotLight){const E=r.spot[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(T.isRectAreaLight){const E=r.rectArea[v];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),a.identity(),o.copy(T.matrixWorld),o.premultiply(g),a.extractRotation(o),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){const E=r.point[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){const E=r.hemi[x];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(g),E.direction.normalize(),x++}}}return{setup:l,setupView:c,state:r}}function Ch(i,e){const t=new Ly(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(u){n.push(u)}function a(u){r.push(u)}function l(){t.setup(n)}function c(u){t.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cy(i,e){let t=new WeakMap;function n(s,o=0){let a;return t.has(s)===!1?(a=new Ch(i,e),t.set(s,[a])):o>=t.get(s).length?(a=new Ch(i,e),t.get(s).push(a)):a=t.get(s)[o],a}function r(){t=new WeakMap}return{get:n,dispose:r}}class Dd extends ft{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=Jm,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}Dd.prototype.isMeshDepthMaterial=!0;class Id extends ft{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new M,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}Id.prototype.isMeshDistanceMaterial=!0;var Ry=`uniform sampler2D shadow_pass;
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
}`,Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function Fd(i,e,t){let n=new Go;const r=new $,s=new $,o=new Ve,a=[],l=[],c={},h=t.maxTextureSize,u={0:ct,1:_s,2:xn},d=new Gt({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:Py,fragmentShader:Ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ne;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new et(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol,this.render=function(y,P,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;const N=i.getRenderTarget(),O=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Qn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);for(let L=0,I=y.length;L<I;L++){const F=y[L],R=F.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);const q=R.getFrameExtents();if(r.multiply(q),s.copy(R.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/q.x),r.x=s.x*q.x,R.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/q.y),r.y=s.y*q.y,R.mapSize.y=s.y)),R.map===null&&!R.isPointLightShadow&&this.type===qr){const j={minFilter:Ut,magFilter:Ut,format:It};R.map=new on(r.x,r.y,j),R.map.texture.name=F.name+".shadowMap",R.mapPass=new on(r.x,r.y,j),R.camera.updateProjectionMatrix()}if(R.map===null){const j={minFilter:mt,magFilter:mt,format:It};R.map=new on(r.x,r.y,j),R.map.texture.name=F.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();const Q=R.getViewportCount();for(let j=0;j<Q;j++){const le=R.getViewport(j);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),U.viewport(o),R.updateMatrices(F,j),n=R.getFrustum(),E(P,D,R.camera,F,this.type)}!R.isPointLightShadow&&this.type===qr&&g(R,D),R.needsUpdate=!1}x.needsUpdate=!1,i.setRenderTarget(N,O,G)};function g(y,P){const D=e.update(v);d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(P,null,D,d,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(P,null,D,f,v,null)}function m(y,P,D){const N=y<<0|P<<1|D<<2;let O=a[N];return O===void 0&&(O=new Dd({depthPacking:$m,morphTargets:y,skinning:P}),a[N]=O),O}function S(y,P,D){const N=y<<0|P<<1|D<<2;let O=l[N];return O===void 0&&(O=new Id({morphTargets:y,skinning:P}),l[N]=O),O}function T(y,P,D,N,O,G,U){let L=null,I=m,F=y.customDepthMaterial;if(N.isPointLight===!0&&(I=S,F=y.customDistanceMaterial),F===void 0){let R=!1;D.morphTargets===!0&&(R=P.morphAttributes&&P.morphAttributes.position&&P.morphAttributes.position.length>0);let q=!1;y.isSkinnedMesh===!0&&(D.skinning===!0?q=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",y));const Q=y.isInstancedMesh===!0;L=I(R,q,Q)}else L=F;if(i.localClippingEnabled&&D.clipShadows===!0&&D.clippingPlanes.length!==0){const R=L.uuid,q=D.uuid;let Q=c[R];Q===void 0&&(Q={},c[R]=Q);let j=Q[q];j===void 0&&(j=L.clone(),Q[q]=j),L=j}return L.visible=D.visible,L.wireframe=D.wireframe,U===qr?L.side=D.shadowSide!==null?D.shadowSide:D.side:L.side=D.shadowSide!==null?D.shadowSide:u[D.side],L.clipShadows=D.clipShadows,L.clippingPlanes=D.clippingPlanes,L.clipIntersection=D.clipIntersection,L.wireframeLinewidth=D.wireframeLinewidth,L.linewidth=D.linewidth,N.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(L.referencePosition.setFromMatrixPosition(N.matrixWorld),L.nearDistance=O,L.farDistance=G),L}function E(y,P,D,N,O){if(y.visible===!1)return;if(y.layers.test(P.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&O===qr)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,y.matrixWorld);const L=e.update(y),I=y.material;if(Array.isArray(I)){const F=L.groups;for(let R=0,q=F.length;R<q;R++){const Q=F[R],j=I[Q.materialIndex];if(j&&j.visible){const le=T(y,L,j,N,D.near,D.far,O);i.renderBufferDirect(D,null,L,le,y,Q)}}}else if(I.visible){const F=T(y,L,I,N,D.near,D.far,O);i.renderBufferDirect(D,null,L,F,y,null)}}const U=y.children;for(let L=0,I=U.length;L<I;L++)E(U[L],P,D,N,O)}}function Dy(i,e,t){const n=t.isWebGL2;function r(){let C=!1;const K=new Ve;let te=null;const pe=new Ve(0,0,0,0);return{setMask:function(X){te!==X&&!C&&(i.colorMask(X,X,X,X),te=X)},setLocked:function(X){C=X},setClear:function(X,xe,Ue,st,ci){ci===!0&&(X*=st,xe*=st,Ue*=st),K.set(X,xe,Ue,st),pe.equals(K)===!1&&(i.clearColor(X,xe,Ue,st),pe.copy(K))},reset:function(){C=!1,te=null,pe.set(-1,0,0,0)}}}function s(){let C=!1,K=null,te=null,pe=null;return{setTest:function(X){X?ge(2929):ve(2929)},setMask:function(X){K!==X&&!C&&(i.depthMask(X),K=X)},setFunc:function(X){if(te!==X){if(X)switch(X){case Up:i.depthFunc(512);break;case kp:i.depthFunc(519);break;case Hp:i.depthFunc(513);break;case gl:i.depthFunc(515);break;case Gp:i.depthFunc(514);break;case Vp:i.depthFunc(518);break;case Wp:i.depthFunc(516);break;case qp:i.depthFunc(517);break;default:i.depthFunc(515)}else i.depthFunc(515);te=X}},setLocked:function(X){C=X},setClear:function(X){pe!==X&&(i.clearDepth(X),pe=X)},reset:function(){C=!1,K=null,te=null,pe=null}}}function o(){let C=!1,K=null,te=null,pe=null,X=null,xe=null,Ue=null,st=null,ci=null;return{setTest:function(nt){C||(nt?ge(2960):ve(2960))},setMask:function(nt){K!==nt&&!C&&(i.stencilMask(nt),K=nt)},setFunc:function(nt,wn,$t){(te!==nt||pe!==wn||X!==$t)&&(i.stencilFunc(nt,wn,$t),te=nt,pe=wn,X=$t)},setOp:function(nt,wn,$t){(xe!==nt||Ue!==wn||st!==$t)&&(i.stencilOp(nt,wn,$t),xe=nt,Ue=wn,st=$t)},setLocked:function(nt){C=nt},setClear:function(nt){ci!==nt&&(i.clearStencil(nt),ci=nt)},reset:function(){C=!1,K=null,te=null,pe=null,X=null,xe=null,Ue=null,st=null,ci=null}}}const a=new r,l=new s,c=new o;let h={},u=null,d={},f=null,p=!1,v=null,x=null,g=null,m=null,S=null,T=null,E=null,y=!1,P=null,D=null,N=null,O=null,G=null;const U=i.getParameter(35661);let L=!1,I=0;const F=i.getParameter(7938);F.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=I>=1):F.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=I>=2);let R=null,q={};const Q=new Ve(0,0,i.canvas.width,i.canvas.height),j=new Ve(0,0,i.canvas.width,i.canvas.height);function le(C,K,te){const pe=new Uint8Array(4),X=i.createTexture();i.bindTexture(C,X),i.texParameteri(C,10241,9728),i.texParameteri(C,10240,9728);for(let xe=0;xe<te;xe++)i.texImage2D(K+xe,0,6408,1,1,0,6408,5121,pe);return X}const ie={};ie[3553]=le(3553,3553,1),ie[34067]=le(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ge(2929),l.setFunc(gl),Ae(!1),Y(Oc),ge(2884),Se(Qn);function ge(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function ve(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function H(C){C!==u&&(i.bindFramebuffer(36160,C),u=C)}function Oe(C,K){K===null&&u!==null&&(K=u),d[C]!==K&&(i.bindFramebuffer(C,K),d[C]=K,n&&(C===36009&&(d[36160]=K),C===36160&&(d[36009]=K)))}function Ce(C){return f!==C?(i.useProgram(C),f=C,!0):!1}const me={[tr]:32774,[Lp]:32778,[Cp]:32779};if(n)me[Hc]=32775,me[Gc]=32776;else{const C=e.get("EXT_blend_minmax");C!==null&&(me[Hc]=C.MIN_EXT,me[Gc]=C.MAX_EXT)}const fe={[Rp]:0,[Pp]:1,[Dp]:768,[sd]:770,[Op]:776,[zp]:774,[Fp]:772,[Ip]:769,[od]:771,[Bp]:775,[Np]:773};function Se(C,K,te,pe,X,xe,Ue,st){if(C===Qn){p===!0&&(ve(3042),p=!1);return}if(p===!1&&(ge(3042),p=!0),C!==Ap){if(C!==v||st!==y){if((x!==tr||S!==tr)&&(i.blendEquation(32774),x=tr,S=tr),st)switch(C){case $r:i.blendFuncSeparate(1,771,1,771);break;case ml:i.blendFunc(1,1);break;case Uc:i.blendFuncSeparate(0,0,769,771);break;case kc:i.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case $r:i.blendFuncSeparate(770,771,1,771);break;case ml:i.blendFunc(770,1);break;case Uc:i.blendFunc(0,769);break;case kc:i.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}g=null,m=null,T=null,E=null,v=C,y=st}return}X=X||K,xe=xe||te,Ue=Ue||pe,(K!==x||X!==S)&&(i.blendEquationSeparate(me[K],me[X]),x=K,S=X),(te!==g||pe!==m||xe!==T||Ue!==E)&&(i.blendFuncSeparate(fe[te],fe[pe],fe[xe],fe[Ue]),g=te,m=pe,T=xe,E=Ue),v=C,y=null}function Ee(C,K){C.side===xn?ve(2884):ge(2884);let te=C.side===ct;K&&(te=!te),Ae(te),C.blending===$r&&C.transparent===!1?Se(Qn):Se(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.premultipliedAlpha),l.setFunc(C.depthFunc),l.setTest(C.depthTest),l.setMask(C.depthWrite),a.setMask(C.colorWrite);const pe=C.stencilWrite;c.setTest(pe),pe&&(c.setMask(C.stencilWriteMask),c.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),c.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ee(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ge(32926):ve(32926)}function Ae(C){P!==C&&(C?i.frontFace(2304):i.frontFace(2305),P=C)}function Y(C){C!==Sp?(ge(2884),C!==D&&(C===Oc?i.cullFace(1029):C===Tp?i.cullFace(1028):i.cullFace(1032))):ve(2884),D=C}function Z(C){C!==N&&(L&&i.lineWidth(C),N=C)}function ee(C,K,te){C?(ge(32823),(O!==K||G!==te)&&(i.polygonOffset(K,te),O=K,G=te)):ve(32823)}function de(C){C?ge(3089):ve(3089)}function oe(C){C===void 0&&(C=33984+U-1),R!==C&&(i.activeTexture(C),R=C)}function b(C,K){R===null&&oe();let te=q[R];te===void 0&&(te={type:void 0,texture:void 0},q[R]=te),(te.type!==C||te.texture!==K)&&(i.bindTexture(C,K||ie[C]),te.type=C,te.texture=K)}function w(){const C=q[R];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function W(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ae(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ue(C){Q.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Q.copy(C))}function De(C){j.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),j.copy(C))}function ye(){i.disable(3042),i.disable(2884),i.disable(2929),i.disable(32823),i.disable(3089),i.disable(2960),i.disable(32926),i.blendEquation(32774),i.blendFunc(1,0),i.blendFuncSeparate(1,0,1,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(513),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(519,0,4294967295),i.stencilOp(7680,7680,7680),i.clearStencil(0),i.cullFace(1029),i.frontFace(2305),i.polygonOffset(0,0),i.activeTexture(33984),i.bindFramebuffer(36160,null),n===!0&&(i.bindFramebuffer(36009,null),i.bindFramebuffer(36008,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},R=null,q={},u=null,d={},f=null,p=!1,v=null,x=null,g=null,m=null,S=null,T=null,E=null,y=!1,P=null,D=null,N=null,O=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ge,disable:ve,bindFramebuffer:Oe,bindXRFramebuffer:H,useProgram:Ce,setBlending:Se,setMaterial:Ee,setFlipSided:Ae,setCullFace:Y,setLineWidth:Z,setPolygonOffset:ee,setScissorTest:de,activeTexture:oe,bindTexture:b,unbindTexture:w,compressedTexImage2D:V,texImage2D:W,texImage3D:ae,scissor:ue,viewport:De,reset:ye}}function Iy(i,e,t,n,r,s,o){const a=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,h=r.maxTextureSize,u=r.maxSamples,d=new WeakMap;let f,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,w){return p?new OffscreenCanvas(b,w):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function x(b,w,V,W){let ae=1;if((b.width>W||b.height>W)&&(ae=W/Math.max(b.width,b.height)),ae<1||w===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){const ue=w?md:Math.floor,De=ue(ae*b.width),ye=ue(ae*b.height);f===void 0&&(f=v(De,ye));const C=V?v(De,ye):f;return C.width=De,C.height=ye,C.getContext("2d").drawImage(b,0,0,De,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+De+"x"+ye+")."),C}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function g(b){return xl(b.width)&&xl(b.height)}function m(b){return a?!1:b.wrapS!==rn||b.wrapT!==rn||b.minFilter!==mt&&b.minFilter!==Ut}function S(b,w){return b.generateMipmaps&&w&&b.minFilter!==mt&&b.minFilter!==Ut}function T(b,w,V,W){i.generateMipmap(b);const ae=n.get(w);ae.__maxMipLevel=Math.log2(Math.max(V,W))}function E(b,w,V){if(a===!1)return w;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let W=w;return w===6403&&(V===5126&&(W=33326),V===5131&&(W=33325),V===5121&&(W=33321)),w===6407&&(V===5126&&(W=34837),V===5131&&(W=34843),V===5121&&(W=32849)),w===6408&&(V===5126&&(W=34836),V===5131&&(W=34842),V===5121&&(W=32856)),(W===33325||W===33326||W===34842||W===34836)&&e.get("EXT_color_buffer_float"),W}function y(b){return b===mt||b===qc||b===Xc?9728:9729}function P(b){const w=b.target;w.removeEventListener("dispose",P),N(w),w.isVideoTexture&&d.delete(w),o.memory.textures--}function D(b){const w=b.target;w.removeEventListener("dispose",D),O(w),o.memory.textures--}function N(b){const w=n.get(b);w.__webglInit!==void 0&&(i.deleteTexture(w.__webglTexture),n.remove(b))}function O(b){const w=b.texture,V=n.get(b),W=n.get(w);if(b){if(W.__webglTexture!==void 0&&i.deleteTexture(W.__webglTexture),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++)i.deleteFramebuffer(V.__webglFramebuffer[ae]),V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer[ae]);else i.deleteFramebuffer(V.__webglFramebuffer),V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&i.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer&&i.deleteRenderbuffer(V.__webglColorRenderbuffer),V.__webglDepthRenderbuffer&&i.deleteRenderbuffer(V.__webglDepthRenderbuffer);n.remove(w),n.remove(b)}}let G=0;function U(){G=0}function L(){const b=G;return b>=l&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+l),G+=1,b}function I(b,w){const V=n.get(b);if(b.isVideoTexture&&Y(b),b.version>0&&V.__version!==b.version){const W=b.image;if(W===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(V,b,w);return}}t.activeTexture(33984+w),t.bindTexture(3553,V.__webglTexture)}function F(b,w){const V=n.get(b);if(b.version>0&&V.__version!==b.version){ge(V,b,w);return}t.activeTexture(33984+w),t.bindTexture(35866,V.__webglTexture)}function R(b,w){const V=n.get(b);if(b.version>0&&V.__version!==b.version){ge(V,b,w);return}t.activeTexture(33984+w),t.bindTexture(32879,V.__webglTexture)}function q(b,w){const V=n.get(b);if(b.version>0&&V.__version!==b.version){ve(V,b,w);return}t.activeTexture(33984+w),t.bindTexture(34067,V.__webglTexture)}const Q={[os]:10497,[rn]:33071,[vl]:33648},j={[mt]:9728,[qc]:9984,[Xc]:9986,[Ut]:9729,[Qp]:9985,[Uo]:9987};function le(b,w,V){if(V?(i.texParameteri(b,10242,Q[w.wrapS]),i.texParameteri(b,10243,Q[w.wrapT]),(b===32879||b===35866)&&i.texParameteri(b,32882,Q[w.wrapR]),i.texParameteri(b,10240,j[w.magFilter]),i.texParameteri(b,10241,j[w.minFilter])):(i.texParameteri(b,10242,33071),i.texParameteri(b,10243,33071),(b===32879||b===35866)&&i.texParameteri(b,32882,33071),(w.wrapS!==rn||w.wrapT!==rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,10240,y(w.magFilter)),i.texParameteri(b,10241,y(w.minFilter)),w.minFilter!==mt&&w.minFilter!==Ut&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const W=e.get("EXT_texture_filter_anisotropic");if(w.type===Nn&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===To&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(b,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function ie(b,w){b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",P),b.__webglTexture=i.createTexture(),o.memory.textures++)}function ge(b,w,V){let W=3553;w.isDataTexture2DArray&&(W=35866),w.isDataTexture3D&&(W=32879),ie(b,w),t.activeTexture(33984+V),t.bindTexture(W,b.__webglTexture),i.pixelStorei(37440,w.flipY),i.pixelStorei(37441,w.premultiplyAlpha),i.pixelStorei(3317,w.unpackAlignment),i.pixelStorei(37443,0);const ae=m(w)&&g(w.image)===!1,ue=x(w.image,ae,!1,h),De=g(ue)||a,ye=s.convert(w.format);let C=s.convert(w.type),K=E(w.internalFormat,ye,C);le(W,w,De);let te;const pe=w.mipmaps;if(w.isDepthTexture)K=6402,a?w.type===Nn?K=36012:w.type===yo?K=33190:w.type===Qr?K=35056:K=33189:w.type===Nn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===lr&&K===6402&&w.type!==So&&w.type!==yo&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=So,C=s.convert(w.type)),w.format===as&&K===6402&&(K=34041,w.type!==Qr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Qr,C=s.convert(w.type))),t.texImage2D(3553,0,K,ue.width,ue.height,0,ye,C,null);else if(w.isDataTexture)if(pe.length>0&&De){for(let X=0,xe=pe.length;X<xe;X++)te=pe[X],t.texImage2D(3553,X,K,te.width,te.height,0,ye,C,te.data);w.generateMipmaps=!1,b.__maxMipLevel=pe.length-1}else t.texImage2D(3553,0,K,ue.width,ue.height,0,ye,C,ue.data),b.__maxMipLevel=0;else if(w.isCompressedTexture){for(let X=0,xe=pe.length;X<xe;X++)te=pe[X],w.format!==It&&w.format!==Ei?ye!==null?t.compressedTexImage2D(3553,X,K,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,X,K,te.width,te.height,0,ye,C,te.data);b.__maxMipLevel=pe.length-1}else if(w.isDataTexture2DArray)t.texImage3D(35866,0,K,ue.width,ue.height,ue.depth,0,ye,C,ue.data),b.__maxMipLevel=0;else if(w.isDataTexture3D)t.texImage3D(32879,0,K,ue.width,ue.height,ue.depth,0,ye,C,ue.data),b.__maxMipLevel=0;else if(pe.length>0&&De){for(let X=0,xe=pe.length;X<xe;X++)te=pe[X],t.texImage2D(3553,X,K,ye,C,te);w.generateMipmaps=!1,b.__maxMipLevel=pe.length-1}else t.texImage2D(3553,0,K,ye,C,ue),b.__maxMipLevel=0;S(w,De)&&T(W,w,ue.width,ue.height),b.__version=w.version,w.onUpdate&&w.onUpdate(w)}function ve(b,w,V){if(w.image.length!==6)return;ie(b,w),t.activeTexture(33984+V),t.bindTexture(34067,b.__webglTexture),i.pixelStorei(37440,w.flipY),i.pixelStorei(37441,w.premultiplyAlpha),i.pixelStorei(3317,w.unpackAlignment),i.pixelStorei(37443,0);const W=w&&(w.isCompressedTexture||w.image[0].isCompressedTexture),ae=w.image[0]&&w.image[0].isDataTexture,ue=[];for(let X=0;X<6;X++)!W&&!ae?ue[X]=x(w.image[X],!1,!0,c):ue[X]=ae?w.image[X].image:w.image[X];const De=ue[0],ye=g(De)||a,C=s.convert(w.format),K=s.convert(w.type),te=E(w.internalFormat,C,K);le(34067,w,ye);let pe;if(W){for(let X=0;X<6;X++){pe=ue[X].mipmaps;for(let xe=0;xe<pe.length;xe++){const Ue=pe[xe];w.format!==It&&w.format!==Ei?C!==null?t.compressedTexImage2D(34069+X,xe,te,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+X,xe,te,Ue.width,Ue.height,0,C,K,Ue.data)}}b.__maxMipLevel=pe.length-1}else{pe=w.mipmaps;for(let X=0;X<6;X++)if(ae){t.texImage2D(34069+X,0,te,ue[X].width,ue[X].height,0,C,K,ue[X].data);for(let xe=0;xe<pe.length;xe++){const st=pe[xe].image[X].image;t.texImage2D(34069+X,xe+1,te,st.width,st.height,0,C,K,st.data)}}else{t.texImage2D(34069+X,0,te,C,K,ue[X]);for(let xe=0;xe<pe.length;xe++){const Ue=pe[xe];t.texImage2D(34069+X,xe+1,te,C,K,Ue.image[X])}}b.__maxMipLevel=pe.length}S(w,ye)&&T(34067,w,De.width,De.height),b.__version=w.version,w.onUpdate&&w.onUpdate(w)}function H(b,w,V,W){const ae=w.texture,ue=s.convert(ae.format),De=s.convert(ae.type),ye=E(ae.internalFormat,ue,De);W===32879||W===35866?t.texImage3D(W,0,ye,w.width,w.height,w.depth,0,ue,De,null):t.texImage2D(W,0,ye,w.width,w.height,0,ue,De,null),t.bindFramebuffer(36160,b),i.framebufferTexture2D(36160,V,W,n.get(ae).__webglTexture,0),t.bindFramebuffer(36160,null)}function Oe(b,w,V){if(i.bindRenderbuffer(36161,b),w.depthBuffer&&!w.stencilBuffer){let W=33189;if(V){const ae=w.depthTexture;ae&&ae.isDepthTexture&&(ae.type===Nn?W=36012:ae.type===yo&&(W=33190));const ue=Ae(w);i.renderbufferStorageMultisample(36161,ue,W,w.width,w.height)}else i.renderbufferStorage(36161,W,w.width,w.height);i.framebufferRenderbuffer(36160,36096,36161,b)}else if(w.depthBuffer&&w.stencilBuffer){if(V){const W=Ae(w);i.renderbufferStorageMultisample(36161,W,35056,w.width,w.height)}else i.renderbufferStorage(36161,34041,w.width,w.height);i.framebufferRenderbuffer(36160,33306,36161,b)}else{const W=w.texture,ae=s.convert(W.format),ue=s.convert(W.type),De=E(W.internalFormat,ae,ue);if(V){const ye=Ae(w);i.renderbufferStorageMultisample(36161,ye,De,w.width,w.height)}else i.renderbufferStorage(36161,De,w.width,w.height)}i.bindRenderbuffer(36161,null)}function Ce(b,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),I(w.depthTexture,0);const W=n.get(w.depthTexture).__webglTexture;if(w.depthTexture.format===lr)i.framebufferTexture2D(36160,36096,3553,W,0);else if(w.depthTexture.format===as)i.framebufferTexture2D(36160,33306,3553,W,0);else throw new Error("Unknown depthTexture format")}function me(b){const w=n.get(b),V=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ce(w.__webglFramebuffer,b)}else if(V){w.__webglDepthbuffer=[];for(let W=0;W<6;W++)t.bindFramebuffer(36160,w.__webglFramebuffer[W]),w.__webglDepthbuffer[W]=i.createRenderbuffer(),Oe(w.__webglDepthbuffer[W],b,!1)}else t.bindFramebuffer(36160,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),Oe(w.__webglDepthbuffer,b,!1);t.bindFramebuffer(36160,null)}function fe(b){const w=b.texture,V=n.get(b),W=n.get(w);b.addEventListener("dispose",D),W.__webglTexture=i.createTexture(),W.__version=w.version,o.memory.textures++;const ae=b.isWebGLCubeRenderTarget===!0,ue=b.isWebGLMultisampleRenderTarget===!0,De=w.isDataTexture3D||w.isDataTexture2DArray,ye=g(b)||a;if(a&&w.format===Ei&&(w.type===Nn||w.type===To)&&(w.format=It,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),ae){V.__webglFramebuffer=[];for(let C=0;C<6;C++)V.__webglFramebuffer[C]=i.createFramebuffer()}else if(V.__webglFramebuffer=i.createFramebuffer(),ue)if(a){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=i.createRenderbuffer(),i.bindRenderbuffer(36161,V.__webglColorRenderbuffer);const C=s.convert(w.format),K=s.convert(w.type),te=E(w.internalFormat,C,K),pe=Ae(b);i.renderbufferStorageMultisample(36161,pe,te,b.width,b.height),t.bindFramebuffer(36160,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064,36161,V.__webglColorRenderbuffer),i.bindRenderbuffer(36161,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(V.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(ae){t.bindTexture(34067,W.__webglTexture),le(34067,w,ye);for(let C=0;C<6;C++)H(V.__webglFramebuffer[C],b,36064,34069+C);S(w,ye)&&T(34067,w,b.width,b.height),t.bindTexture(34067,null)}else{let C=3553;De&&(a?C=w.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(C,W.__webglTexture),le(C,w,ye),H(V.__webglFramebuffer,b,36064,C),S(w,ye)&&T(3553,w,b.width,b.height),t.bindTexture(3553,null)}b.depthBuffer&&me(b)}function Se(b){const w=b.texture,V=g(b)||a;if(S(w,V)){const W=b.isWebGLCubeRenderTarget?34067:3553,ae=n.get(w).__webglTexture;t.bindTexture(W,ae),T(W,w,b.width,b.height),t.bindTexture(W,null)}}function Ee(b){if(b.isWebGLMultisampleRenderTarget)if(a){const w=b.width,V=b.height;let W=16384;b.depthBuffer&&(W|=256),b.stencilBuffer&&(W|=1024);const ae=n.get(b);t.bindFramebuffer(36008,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,ae.__webglFramebuffer),i.blitFramebuffer(0,0,w,V,0,0,w,V,W,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,ae.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Ae(b){return a&&b.isWebGLMultisampleRenderTarget?Math.min(u,b.samples):0}function Y(b){const w=o.render.frame;d.get(b)!==w&&(d.set(b,w),b.update())}let Z=!1,ee=!1;function de(b,w){b&&b.isWebGLRenderTarget&&(Z===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),Z=!0),b=b.texture),I(b,w)}function oe(b,w){b&&b.isWebGLCubeRenderTarget&&(ee===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),ee=!0),b=b.texture),q(b,w)}this.allocateTextureUnit=L,this.resetTextureUnits=U,this.setTexture2D=I,this.setTexture2DArray=F,this.setTexture3D=R,this.setTextureCube=q,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Ee,this.safeSetTexture2D=de,this.safeSetTextureCube=oe}function Fy(i,e,t){const n=t.isWebGL2;function r(s){let o;if(s===ws)return 5121;if(s===nm)return 32819;if(s===im)return 32820;if(s===rm)return 33635;if(s===Kp)return 5120;if(s===em)return 5122;if(s===So)return 5123;if(s===tm)return 5124;if(s===yo)return 5125;if(s===Nn)return 5126;if(s===To)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===sm)return 6406;if(s===Ei)return 6407;if(s===It)return 6408;if(s===om)return 6409;if(s===am)return 6410;if(s===lr)return 6402;if(s===as)return 34041;if(s===cm)return 6403;if(s===hm)return 36244;if(s===um)return 33319;if(s===dm)return 33320;if(s===fm)return 36248;if(s===pm)return 36249;if(s===Yc||s===jc||s===Zc||s===Jc)if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Yc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===jc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Zc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Jc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===$c||s===Qc||s===Kc||s===eh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===$c)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Qc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Kc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===eh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===mm)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===th||s===nh)&&(o=e.get("WEBGL_compressed_texture_etc"),o!==null)){if(s===th)return o.COMPRESSED_RGB8_ETC2;if(s===nh)return o.COMPRESSED_RGBA8_ETC2_EAC}if(s===gm||s===vm||s===xm||s===ym||s===_m||s===wm||s===Mm||s===bm||s===Sm||s===Tm||s===Em||s===Am||s===Lm||s===Cm||s===Pm||s===Dm||s===Im||s===Fm||s===Nm||s===zm||s===Bm||s===Om||s===Um||s===km||s===Hm||s===Gm||s===Vm||s===Wm)return o=e.get("WEBGL_compressed_texture_astc"),o!==null?s:null;if(s===Rm)return o=e.get("EXT_texture_compression_bptc"),o!==null?s:null;if(s===Qr)return n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:r}}class Nd extends Et{constructor(e=[]){super(),this.cameras=e}}Nd.prototype.isArrayCamera=!0;class rr extends Fe{constructor(){super(),this.type="Group"}}rr.prototype.isGroup=!0;const Ny={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(a!==null&&(r=t.getPose(e.targetRaySpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ny))),c&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n);if(c.joints[v.jointName]===void 0){const m=new rr;m.matrixAutoUpdate=!1,m.visible=!1,c.joints[v.jointName]=m,c.add(m)}const g=c.joints[v.jointName];x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=x.radius),g.visible=x!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}}class zy extends Ri{constructor(e,t){super();const n=this,r=e.state;let s=null,o=1,a=null,l="local-floor",c=null;const h=[],u=new Map,d=new Et;d.layers.enable(1),d.viewport=new Ve;const f=new Et;f.layers.enable(2),f.viewport=new Ve;const p=[d,f],v=new Nd;v.layers.enable(1),v.layers.enable(2);let x=null,g=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let L=h[U];return L===void 0&&(L=new Ua,h[U]=L),L.getTargetRaySpace()},this.getControllerGrip=function(U){let L=h[U];return L===void 0&&(L=new Ua,h[U]=L),L.getGripSpace()},this.getHand=function(U){let L=h[U];return L===void 0&&(L=new Ua,h[U]=L),L.getHandSpace()};function m(U){const L=u.get(U.inputSource);L&&L.dispatchEvent({type:U.type,data:U.inputSource})}function S(){u.forEach(function(U,L){U.disconnect(L)}),u.clear(),x=null,g=null,r.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),G.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){l=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){s.addEventListener("select",m),s.addEventListener("selectstart",m),s.addEventListener("selectend",m),s.addEventListener("squeeze",m),s.addEventListener("squeezestart",m),s.addEventListener("squeezeend",m),s.addEventListener("end",S),s.addEventListener("inputsourceschange",T);const L=t.getContextAttributes();L.xrCompatible!==!0&&await t.makeXRCompatible();const I={antialias:L.antialias,alpha:L.alpha,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:o},F=new XRWebGLLayer(s,t,I);s.updateRenderState({baseLayer:F}),a=await s.requestReferenceSpace(l),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function T(U){const L=s.inputSources;for(let I=0;I<h.length;I++)u.set(L[I],h[I]);for(let I=0;I<U.removed.length;I++){const F=U.removed[I],R=u.get(F);R&&(R.dispatchEvent({type:"disconnected",data:F}),u.delete(F))}for(let I=0;I<U.added.length;I++){const F=U.added[I],R=u.get(F);R&&R.dispatchEvent({type:"connected",data:F})}}const E=new M,y=new M;function P(U,L,I){E.setFromMatrixPosition(L.matrixWorld),y.setFromMatrixPosition(I.matrixWorld);const F=E.distanceTo(y),R=L.projectionMatrix.elements,q=I.projectionMatrix.elements,Q=R[14]/(R[10]-1),j=R[14]/(R[10]+1),le=(R[9]+1)/R[5],ie=(R[9]-1)/R[5],ge=(R[8]-1)/R[0],ve=(q[8]+1)/q[0],H=Q*ge,Oe=Q*ve,Ce=F/(-ge+ve),me=Ce*-ge;L.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(me),U.translateZ(Ce),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();const fe=Q+Ce,Se=j+Ce,Ee=H-me,Ae=Oe+(F-me),Y=le*j/Se*fe,Z=ie*j/Se*fe;U.projectionMatrix.makePerspective(Ee,Ae,Y,Z,fe,Se)}function D(U,L){L===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(L.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.getCamera=function(U){v.near=f.near=d.near=U.near,v.far=f.far=d.far=U.far,(x!==v.near||g!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),x=v.near,g=v.far);const L=U.parent,I=v.cameras;D(v,L);for(let R=0;R<I.length;R++)D(I[R],L);U.matrixWorld.copy(v.matrixWorld),U.matrix.copy(v.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);const F=U.children;for(let R=0,q=F.length;R<q;R++)F[R].updateMatrixWorld(!0);return I.length===2?P(v,d,f):v.projectionMatrix.copy(d.projectionMatrix),v};let N=null;function O(U,L){if(c=L.getViewerPose(a),c!==null){const F=c.views,R=s.renderState.baseLayer;r.bindXRFramebuffer(R.framebuffer);let q=!1;F.length!==v.cameras.length&&(v.cameras.length=0,q=!0);for(let Q=0;Q<F.length;Q++){const j=F[Q],le=R.getViewport(j),ie=p[Q];ie.matrix.fromArray(j.transform.matrix),ie.projectionMatrix.fromArray(j.projectionMatrix),ie.viewport.set(le.x,le.y,le.width,le.height),Q===0&&v.matrix.copy(ie.matrix),q===!0&&v.cameras.push(ie)}}const I=s.inputSources;for(let F=0;F<h.length;F++){const R=h[F],q=I[F];R.update(q,L,a)}N&&N(U,L)}const G=new Md;G.setAnimationLoop(O),this.setAnimationLoop=function(U){N=U},this.dispose=function(){}}}function By(i){function e(g,m){g.fogColor.value.copy(m.color),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function t(g,m,S,T){m.isMeshBasicMaterial?n(g,m):m.isMeshLambertMaterial?(n(g,m),l(g,m)):m.isMeshToonMaterial?(n(g,m),h(g,m)):m.isMeshPhongMaterial?(n(g,m),c(g,m)):m.isMeshStandardMaterial?(n(g,m),m.isMeshPhysicalMaterial?d(g,m):u(g,m)):m.isMeshMatcapMaterial?(n(g,m),f(g,m)):m.isMeshDepthMaterial?(n(g,m),p(g,m)):m.isMeshDistanceMaterial?(n(g,m),v(g,m)):m.isMeshNormalMaterial?(n(g,m),x(g,m)):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?o(g,m,S,T):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.specularMap&&(g.specularMap.value=m.specularMap);const S=i.get(m).envMap;if(S){g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S._needsFlipEnvMap?-1:1,g.reflectivity.value=m.reflectivity,g.refractionRatio.value=m.refractionRatio;const y=i.get(S).__maxMipLevel;y!==void 0&&(g.maxMipLevel.value=y)}m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity);let T;m.map?T=m.map:m.specularMap?T=m.specularMap:m.displacementMap?T=m.displacementMap:m.normalMap?T=m.normalMap:m.bumpMap?T=m.bumpMap:m.roughnessMap?T=m.roughnessMap:m.metalnessMap?T=m.metalnessMap:m.alphaMap?T=m.alphaMap:m.emissiveMap?T=m.emissiveMap:m.clearcoatMap?T=m.clearcoatMap:m.clearcoatNormalMap?T=m.clearcoatNormalMap:m.clearcoatRoughnessMap&&(T=m.clearcoatRoughnessMap),T!==void 0&&(T.isWebGLRenderTarget&&(T=T.texture),T.matrixAutoUpdate===!0&&T.updateMatrix(),g.uvTransform.value.copy(T.matrix));let E;m.aoMap?E=m.aoMap:m.lightMap&&(E=m.lightMap),E!==void 0&&(E.isWebGLRenderTarget&&(E=E.texture),E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uv2Transform.value.copy(E.matrix))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,S,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=T*.5,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap);let E;m.map?E=m.map:m.alphaMap&&(E=m.alphaMap),E!==void 0&&(E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uvTransform.value.copy(E.matrix))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap);let S;m.map?S=m.map:m.alphaMap&&(S=m.alphaMap),S!==void 0&&(S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uvTransform.value.copy(S.matrix))}function l(g,m){m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ct&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ct&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ct&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ct&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function u(g,m){g.roughness.value=m.roughness,g.metalness.value=m.metalness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ct&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ct&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),i.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m){u(g,m),g.reflectivity.value=m.reflectivity,g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.sheen&&g.sheen.value.copy(m.sheen),m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),g.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===ct&&g.clearcoatNormalScale.value.negate()),g.transmission.value=m.transmission,m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap)}function f(g,m){m.matcap&&(g.matcap.value=m.matcap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ct&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ct&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function p(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function v(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),g.referencePosition.value.copy(m.referencePosition),g.nearDistance.value=m.nearDistance,g.farDistance.value=m.farDistance}function x(g,m){m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===ct&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===ct&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function Oy(){const i=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return i.style.display="block",i}function qe(i){i=i||{};const e=i.canvas!==void 0?i.canvas:Oy(),t=i.context!==void 0?i.context:null,n=i.alpha!==void 0?i.alpha:!1,r=i.depth!==void 0?i.depth:!0,s=i.stencil!==void 0?i.stencil:!0,o=i.antialias!==void 0?i.antialias:!1,a=i.premultipliedAlpha!==void 0?i.premultipliedAlpha:!0,l=i.preserveDrawingBuffer!==void 0?i.preserveDrawingBuffer:!1,c=i.powerPreference!==void 0?i.powerPreference:"default",h=i.failIfMajorPerformanceCaveat!==void 0?i.failIfMajorPerformanceCaveat:!1;let u=null,d=null;const f=[],p=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=Ft,this.physicallyCorrectLights=!1,this.toneMapping=ar,this.toneMappingExposure=1;const v=this;let x=!1,g=0,m=0,S=null,T=-1,E=null;const y=new Ve,P=new Ve;let D=null,N=e.width,O=e.height,G=1,U=null,L=null;const I=new Ve(0,0,N,O),F=new Ve(0,0,N,O);let R=!1;const q=new Go;let Q=!1,j=!1;const le=new he,ie=new M,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ve(){return S===null?G:1}let H=t;function Oe(_,B){for(let z=0;z<_.length;z++){const k=_[z],re=e.getContext(k,B);if(re!==null)return re}return null}try{const _={alpha:n,depth:r,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Ue,!1),H===null){const B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),H=Oe(B,_),H===null)throw Oe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ce,me,fe,Se,Ee,Ae,Y,Z,ee,de,oe,b,w,V,W,ae,ue,De,ye,C,K,te;function pe(){Ce=new ox(H),me=new ix(H,Ce,i),Ce.init(me),K=new Fy(H,Ce,me),fe=new Dy(H,Ce,me),Se=new cx,Ee=new _y,Ae=new Iy(H,Ce,fe,Ee,me,K,Se),Y=new sx(v),Z=new Dg(H,me),te=new tx(H,Ce,Z,me),ee=new ax(H,Z,Se,te),de=new fx(H,ee,Z,Se),De=new dx(H),W=new rx(Ee),oe=new yy(v,Y,Ce,me,te,W),b=new By(Ee),w=new by(Ee),V=new Cy(Ce,me),ue=new ex(v,Y,fe,de,a),ae=new Fd(v,de,me),ye=new nx(H,Ce,Se,me),C=new lx(H,Ce,Se,me),Se.programs=oe.programs,v.capabilities=me,v.extensions=Ce,v.properties=Ee,v.renderLists=w,v.shadowMap=ae,v.state=fe,v.info=Se}pe();const X=new zy(v,H);this.xr=X,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const _=Ce.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ce.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(_){_!==void 0&&(G=_,this.setSize(N,O,!1))},this.getSize=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),_=new $),_.set(N,O)},this.setSize=function(_,B,z){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=_,O=B,e.width=Math.floor(_*G),e.height=Math.floor(B*G),z!==!1&&(e.style.width=_+"px",e.style.height=B+"px"),this.setViewport(0,0,_,B)},this.getDrawingBufferSize=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),_=new $),_.set(N*G,O*G).floor()},this.setDrawingBufferSize=function(_,B,z){N=_,O=B,G=z,e.width=Math.floor(_*z),e.height=Math.floor(B*z),this.setViewport(0,0,_,B)},this.getCurrentViewport=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),_=new Ve),_.copy(y)},this.getViewport=function(_){return _.copy(I)},this.setViewport=function(_,B,z,k){_.isVector4?I.set(_.x,_.y,_.z,_.w):I.set(_,B,z,k),fe.viewport(y.copy(I).multiplyScalar(G).floor())},this.getScissor=function(_){return _.copy(F)},this.setScissor=function(_,B,z,k){_.isVector4?F.set(_.x,_.y,_.z,_.w):F.set(_,B,z,k),fe.scissor(P.copy(F).multiplyScalar(G).floor())},this.getScissorTest=function(){return R},this.setScissorTest=function(_){fe.setScissorTest(R=_)},this.setOpaqueSort=function(_){U=_},this.setTransparentSort=function(_){L=_},this.getClearColor=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),_=new ce),_.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor.apply(ue,arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha.apply(ue,arguments)},this.clear=function(_,B,z){let k=0;(_===void 0||_)&&(k|=16384),(B===void 0||B)&&(k|=256),(z===void 0||z)&&(k|=1024),H.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Ue,!1),w.dispose(),V.dispose(),Ee.dispose(),Y.dispose(),de.dispose(),te.dispose(),X.dispose(),X.removeEventListener("sessionstart",Pc),X.removeEventListener("sessionend",Dc),hi.stop()};function xe(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const _=Se.autoReset,B=ae.enabled,z=ae.autoUpdate,k=ae.needsUpdate,re=ae.type;pe(),Se.autoReset=_,ae.enabled=B,ae.autoUpdate=z,ae.needsUpdate=k,ae.type=re}function st(_){const B=_.target;B.removeEventListener("dispose",st),ci(B)}function ci(_){nt(_),Ee.remove(_)}function nt(_){const B=Ee.get(_).programs;B!==void 0&&B.forEach(function(z){oe.releaseProgram(z)})}function wn(_,B){_.render(function(z){v.renderBufferImmediate(z,B)})}this.renderBufferImmediate=function(_,B){te.initAttributes();const z=Ee.get(_);_.hasPositions&&!z.position&&(z.position=H.createBuffer()),_.hasNormals&&!z.normal&&(z.normal=H.createBuffer()),_.hasUvs&&!z.uv&&(z.uv=H.createBuffer()),_.hasColors&&!z.color&&(z.color=H.createBuffer());const k=B.getAttributes();_.hasPositions&&(H.bindBuffer(34962,z.position),H.bufferData(34962,_.positionArray,35048),te.enableAttribute(k.position),H.vertexAttribPointer(k.position,3,5126,!1,0,0)),_.hasNormals&&(H.bindBuffer(34962,z.normal),H.bufferData(34962,_.normalArray,35048),te.enableAttribute(k.normal),H.vertexAttribPointer(k.normal,3,5126,!1,0,0)),_.hasUvs&&(H.bindBuffer(34962,z.uv),H.bufferData(34962,_.uvArray,35048),te.enableAttribute(k.uv),H.vertexAttribPointer(k.uv,2,5126,!1,0,0)),_.hasColors&&(H.bindBuffer(34962,z.color),H.bufferData(34962,_.colorArray,35048),te.enableAttribute(k.color),H.vertexAttribPointer(k.color,3,5126,!1,0,0)),te.disableUnusedAttributes(),H.drawArrays(4,0,_.count),_.count=0},this.renderBufferDirect=function(_,B,z,k,re,Pe){B===null&&(B=ge);const _e=re.isMesh&&re.matrixWorld.determinant()<0,Te=Bc(_,B,k,re);fe.setMaterial(k,_e);let Xe=z.index;const Me=z.attributes.position;if(Xe===null){if(Me===void 0||Me.count===0)return}else if(Xe.count===0)return;let Ie=1;k.wireframe===!0&&(Xe=ee.getWireframeAttribute(z),Ie=2),(k.morphTargets||k.morphNormals)&&De.update(re,z,k,Te),te.setup(re,k,Te,z,Xe);let we,ke=ye;Xe!==null&&(we=Z.get(Xe),ke=C,ke.setIndex(we));const ln=Xe!==null?Xe.count:Me.count,St=z.drawRange.start*Ie,ui=z.drawRange.count*Ie,lt=Pe!==null?Pe.start*Ie:0,di=Pe!==null?Pe.count*Ie:1/0,ot=Math.max(St,lt),da=Math.min(ln,St+ui,lt+di)-1,Ct=Math.max(0,da-ot+1);if(Ct!==0){if(re.isMesh)k.wireframe===!0?(fe.setLineWidth(k.wireframeLinewidth*ve()),ke.setMode(1)):ke.setMode(4);else if(re.isLine){let Mn=k.linewidth;Mn===void 0&&(Mn=1),fe.setLineWidth(Mn*ve()),re.isLineSegments?ke.setMode(1):re.isLineLoop?ke.setMode(2):ke.setMode(3)}else re.isPoints?ke.setMode(0):re.isSprite&&ke.setMode(4);if(re.isInstancedMesh)ke.renderInstances(ot,Ct,re.count);else if(z.isInstancedBufferGeometry){const Mn=Math.min(z.instanceCount,z._maxInstanceCount);ke.renderInstances(ot,Ct,Mn)}else ke.render(ot,Ct)}},this.compile=function(_,B){d=V.get(_),d.init(),_.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights(),_.traverse(function(z){const k=z.material;if(k)if(Array.isArray(k))for(let re=0;re<k.length;re++){const Pe=k[re];ua(Pe,_,z)}else ua(k,_,z)})};let $t=null;function xp(_){$t&&$t(_)}function Pc(){hi.stop()}function Dc(){hi.start()}const hi=new Md;hi.setAnimationLoop(xp),typeof window<"u"&&hi.setContext(window),this.setAnimationLoop=function(_){$t=_,X.setAnimationLoop(_),_===null?hi.stop():hi.start()},X.addEventListener("sessionstart",Pc),X.addEventListener("sessionend",Dc),this.render=function(_,B){let z,k;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),z=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),k=arguments[3]),B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;_.autoUpdate===!0&&_.updateMatrixWorld(),B.parent===null&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(B=X.getCamera(B)),_.isScene===!0&&_.onBeforeRender(v,_,B,z||S),d=V.get(_,p.length),d.init(),p.push(d),le.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(le),j=this.localClippingEnabled,Q=W.init(this.clippingPlanes,j,B),u=w.get(_,f.length),u.init(),f.push(u),Ic(_,B,0,v.sortObjects),u.finish(),v.sortObjects===!0&&u.sort(U,L),Q===!0&&W.beginShadows();const re=d.state.shadowsArray;ae.render(re,_,B),d.setupLights(),d.setupLightsView(B),Q===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset(),z!==void 0&&this.setRenderTarget(z),ue.render(u,_,B,k);const Pe=u.opaque,_e=u.transparent;Pe.length>0&&Fc(Pe,_,B),_e.length>0&&Fc(_e,_,B),S!==null&&(Ae.updateRenderTargetMipmap(S),Ae.updateMultisampleRenderTarget(S)),_.isScene===!0&&_.onAfterRender(v,_,B),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1),te.resetDefaultState(),T=-1,E=null,p.pop(),p.length>0?d=p[p.length-1]:d=null,f.pop(),f.length>0?u=f[f.length-1]:u=null};function Ic(_,B,z,k){if(_.visible===!1)return;if(_.layers.test(B.layers)){if(_.isGroup)z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(B);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||q.intersectsSprite(_)){k&&ie.setFromMatrixPosition(_.matrixWorld).applyMatrix4(le);const _e=de.update(_),Te=_.material;Te.visible&&u.push(_,_e,Te,z,ie.z,null)}}else if(_.isImmediateRenderObject)k&&ie.setFromMatrixPosition(_.matrixWorld).applyMatrix4(le),u.push(_,null,_.material,z,ie.z,null);else if((_.isMesh||_.isLine||_.isPoints)&&(_.isSkinnedMesh&&_.skeleton.frame!==Se.render.frame&&(_.skeleton.update(),_.skeleton.frame=Se.render.frame),!_.frustumCulled||q.intersectsObject(_))){k&&ie.setFromMatrixPosition(_.matrixWorld).applyMatrix4(le);const _e=de.update(_),Te=_.material;if(Array.isArray(Te)){const Xe=_e.groups;for(let Me=0,Ie=Xe.length;Me<Ie;Me++){const we=Xe[Me],ke=Te[we.materialIndex];ke&&ke.visible&&u.push(_,_e,ke,z,ie.z,we)}}else Te.visible&&u.push(_,_e,Te,z,ie.z,null)}}const Pe=_.children;for(let _e=0,Te=Pe.length;_e<Te;_e++)Ic(Pe[_e],B,z,k)}function Fc(_,B,z){const k=B.isScene===!0?B.overrideMaterial:null;for(let re=0,Pe=_.length;re<Pe;re++){const _e=_[re],Te=_e.object,Xe=_e.geometry,Me=k===null?_e.material:k,Ie=_e.group;if(z.isArrayCamera){const we=z.cameras;for(let ke=0,ln=we.length;ke<ln;ke++){const St=we[ke];Te.layers.test(St.layers)&&(fe.viewport(y.copy(St.viewport)),d.setupLightsView(St),Nc(Te,B,St,Xe,Me,Ie))}}else Nc(Te,B,z,Xe,Me,Ie)}}function Nc(_,B,z,k,re,Pe){if(_.onBeforeRender(v,B,z,k,re,Pe),_.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),_.isImmediateRenderObject){const _e=Bc(z,B,re,_);fe.setMaterial(re),te.reset(),wn(_,_e)}else v.renderBufferDirect(z,B,k,re,_,Pe);_.onAfterRender(v,B,z,k,re,Pe)}function ua(_,B,z){B.isScene!==!0&&(B=ge);const k=Ee.get(_),re=d.state.lights,Pe=d.state.shadowsArray,_e=re.state.version,Te=oe.getParameters(_,re.state,Pe,B,z),Xe=oe.getProgramCacheKey(Te);let Me=k.programs;k.environment=_.isMeshStandardMaterial?B.environment:null,k.fog=B.fog,k.envMap=Y.get(_.envMap||k.environment),Me===void 0&&(_.addEventListener("dispose",st),Me=new Map,k.programs=Me);let Ie=Me.get(Xe);if(Ie!==void 0){if(k.currentProgram===Ie&&k.lightsStateVersion===_e)return zc(_,Te),Ie}else Te.uniforms=oe.getUniforms(_),_.onBuild(Te,v),_.onBeforeCompile(Te,v),Ie=oe.acquireProgram(Te,Xe),Me.set(Xe,Ie),k.uniforms=Te.uniforms;const we=k.uniforms;(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(we.clippingPlanes=W.uniform),zc(_,Te),k.needsLights=_p(_),k.lightsStateVersion=_e,k.needsLights&&(we.ambientLightColor.value=re.state.ambient,we.lightProbe.value=re.state.probe,we.directionalLights.value=re.state.directional,we.directionalLightShadows.value=re.state.directionalShadow,we.spotLights.value=re.state.spot,we.spotLightShadows.value=re.state.spotShadow,we.rectAreaLights.value=re.state.rectArea,we.ltc_1.value=re.state.rectAreaLTC1,we.ltc_2.value=re.state.rectAreaLTC2,we.pointLights.value=re.state.point,we.pointLightShadows.value=re.state.pointShadow,we.hemisphereLights.value=re.state.hemi,we.directionalShadowMap.value=re.state.directionalShadowMap,we.directionalShadowMatrix.value=re.state.directionalShadowMatrix,we.spotShadowMap.value=re.state.spotShadowMap,we.spotShadowMatrix.value=re.state.spotShadowMatrix,we.pointShadowMap.value=re.state.pointShadowMap,we.pointShadowMatrix.value=re.state.pointShadowMatrix);const ke=Ie.getUniforms(),ln=Kn.seqWithValue(ke.seq,we);return k.currentProgram=Ie,k.uniformsList=ln,Ie}function zc(_,B){const z=Ee.get(_);z.outputEncoding=B.outputEncoding,z.instancing=B.instancing,z.numClippingPlanes=B.numClippingPlanes,z.numIntersection=B.numClipIntersection,z.vertexAlphas=B.vertexAlphas}function Bc(_,B,z,k){B.isScene!==!0&&(B=ge),Ae.resetTextureUnits();const re=B.fog,Pe=z.isMeshStandardMaterial?B.environment:null,_e=S===null?v.outputEncoding:S.texture.encoding,Te=Y.get(z.envMap||Pe),Xe=z.vertexColors===!0&&k.geometry&&k.geometry.attributes.color&&k.geometry.attributes.color.itemSize===4,Me=Ee.get(z),Ie=d.state.lights;if(Q===!0&&(j===!0||_!==E)){const ot=_===E&&z.id===T;W.setState(z,_,ot)}let we=!1;z.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Ie.state.version||Me.outputEncoding!==_e||k.isInstancedMesh&&Me.instancing===!1||!k.isInstancedMesh&&Me.instancing===!0||Me.envMap!==Te||z.fog&&Me.fog!==re||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==W.numPlanes||Me.numIntersection!==W.numIntersection)||Me.vertexAlphas!==Xe)&&(we=!0):(we=!0,Me.__version=z.version);let ke=Me.currentProgram;we===!0&&(ke=ua(z,B,k));let ln=!1,St=!1,ui=!1;const lt=ke.getUniforms(),di=Me.uniforms;if(fe.useProgram(ke.program)&&(ln=!0,St=!0,ui=!0),z.id!==T&&(T=z.id,St=!0),ln||E!==_){if(lt.setValue(H,"projectionMatrix",_.projectionMatrix),me.logarithmicDepthBuffer&&lt.setValue(H,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),E!==_&&(E=_,St=!0,ui=!0),z.isShaderMaterial||z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshStandardMaterial||z.envMap){const ot=lt.map.cameraPosition;ot!==void 0&&ot.setValue(H,ie.setFromMatrixPosition(_.matrixWorld))}(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&lt.setValue(H,"isOrthographic",_.isOrthographicCamera===!0),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial||z.isShadowMaterial||z.skinning)&&lt.setValue(H,"viewMatrix",_.matrixWorldInverse)}if(z.skinning){lt.setOptional(H,k,"bindMatrix"),lt.setOptional(H,k,"bindMatrixInverse");const ot=k.skeleton;if(ot){const da=ot.bones;if(me.floatVertexTextures){if(ot.boneTexture===null){let Ct=Math.sqrt(da.length*4);Ct=pd(Ct),Ct=Math.max(Ct,4);const Mn=new Float32Array(Ct*Ct*4);Mn.set(ot.boneMatrices);const wp=new Ho(Mn,Ct,Ct,It,Nn);ot.boneMatrices=Mn,ot.boneTexture=wp,ot.boneTextureSize=Ct}lt.setValue(H,"boneTexture",ot.boneTexture,Ae),lt.setValue(H,"boneTextureSize",ot.boneTextureSize)}else lt.setOptional(H,ot,"boneMatrices")}}return(St||Me.receiveShadow!==k.receiveShadow)&&(Me.receiveShadow=k.receiveShadow,lt.setValue(H,"receiveShadow",k.receiveShadow)),St&&(lt.setValue(H,"toneMappingExposure",v.toneMappingExposure),Me.needsLights&&yp(di,ui),re&&z.fog&&b.refreshFogUniforms(di,re),b.refreshMaterialUniforms(di,z,G,O),Kn.upload(H,Me.uniformsList,di,Ae)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Kn.upload(H,Me.uniformsList,di,Ae),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&lt.setValue(H,"center",k.center),lt.setValue(H,"modelViewMatrix",k.modelViewMatrix),lt.setValue(H,"normalMatrix",k.normalMatrix),lt.setValue(H,"modelMatrix",k.matrixWorld),ke}function yp(_,B){_.ambientLightColor.needsUpdate=B,_.lightProbe.needsUpdate=B,_.directionalLights.needsUpdate=B,_.directionalLightShadows.needsUpdate=B,_.pointLights.needsUpdate=B,_.pointLightShadows.needsUpdate=B,_.spotLights.needsUpdate=B,_.spotLightShadows.needsUpdate=B,_.rectAreaLights.needsUpdate=B,_.hemisphereLights.needsUpdate=B}function _p(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return S},this.setRenderTarget=function(_,B=0,z=0){S=_,g=B,m=z,_&&Ee.get(_).__webglFramebuffer===void 0&&Ae.setupRenderTarget(_);let k=null,re=!1,Pe=!1;if(_){const _e=_.texture;(_e.isDataTexture3D||_e.isDataTexture2DArray)&&(Pe=!0);const Te=Ee.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(k=Te[B],re=!0):_.isWebGLMultisampleRenderTarget?k=Ee.get(_).__webglMultisampledFramebuffer:k=Te,y.copy(_.viewport),P.copy(_.scissor),D=_.scissorTest}else y.copy(I).multiplyScalar(G).floor(),P.copy(F).multiplyScalar(G).floor(),D=R;if(fe.bindFramebuffer(36160,k),fe.viewport(y),fe.scissor(P),fe.setScissorTest(D),re){const _e=Ee.get(_.texture);H.framebufferTexture2D(36160,36064,34069+B,_e.__webglTexture,z)}else if(Pe){const _e=Ee.get(_.texture),Te=B||0;H.framebufferTextureLayer(36160,36064,_e.__webglTexture,z||0,Te)}},this.readRenderTargetPixels=function(_,B,z,k,re,Pe,_e){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){fe.bindFramebuffer(36160,Te);try{const Xe=_.texture,Me=Xe.format,Ie=Xe.type;if(Me!==It&&K.convert(Me)!==H.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const we=Ie===To&&(Ce.has("EXT_color_buffer_half_float")||me.isWebGL2&&Ce.has("EXT_color_buffer_float"));if(Ie!==ws&&K.convert(Ie)!==H.getParameter(35738)&&!(Ie===Nn&&(me.isWebGL2||Ce.has("OES_texture_float")||Ce.has("WEBGL_color_buffer_float")))&&!we){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H.checkFramebufferStatus(36160)===36053?B>=0&&B<=_.width-k&&z>=0&&z<=_.height-re&&H.readPixels(B,z,k,re,K.convert(Me),K.convert(Ie),Pe):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const Xe=S!==null?Ee.get(S).__webglFramebuffer:null;fe.bindFramebuffer(36160,Xe)}}},this.copyFramebufferToTexture=function(_,B,z=0){const k=Math.pow(2,-z),re=Math.floor(B.image.width*k),Pe=Math.floor(B.image.height*k),_e=K.convert(B.format);Ae.setTexture2D(B,0),H.copyTexImage2D(3553,z,_e,_.x,_.y,re,Pe,0),fe.unbindTexture()},this.copyTextureToTexture=function(_,B,z,k=0){const re=B.image.width,Pe=B.image.height,_e=K.convert(z.format),Te=K.convert(z.type);Ae.setTexture2D(z,0),H.pixelStorei(37440,z.flipY),H.pixelStorei(37441,z.premultiplyAlpha),H.pixelStorei(3317,z.unpackAlignment),B.isDataTexture?H.texSubImage2D(3553,k,_.x,_.y,re,Pe,_e,Te,B.image.data):B.isCompressedTexture?H.compressedTexSubImage2D(3553,k,_.x,_.y,B.mipmaps[0].width,B.mipmaps[0].height,_e,B.mipmaps[0].data):H.texSubImage2D(3553,k,_.x,_.y,_e,Te,B.image),k===0&&z.generateMipmaps&&H.generateMipmap(3553),fe.unbindTexture()},this.copyTextureToTexture3D=function(_,B,z,k,re=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const{width:Pe,height:_e,data:Te}=z.image,Xe=K.convert(k.format),Me=K.convert(k.type);let Ie;if(k.isDataTexture3D)Ae.setTexture3D(k,0),Ie=32879;else if(k.isDataTexture2DArray)Ae.setTexture2DArray(k,0),Ie=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(37440,k.flipY),H.pixelStorei(37441,k.premultiplyAlpha),H.pixelStorei(3317,k.unpackAlignment);const we=H.getParameter(3314),ke=H.getParameter(32878),ln=H.getParameter(3316),St=H.getParameter(3315),ui=H.getParameter(32877);H.pixelStorei(3314,Pe),H.pixelStorei(32878,_e),H.pixelStorei(3316,_.min.x),H.pixelStorei(3315,_.min.y),H.pixelStorei(32877,_.min.z),H.texSubImage3D(Ie,re,B.x,B.y,B.z,_.max.x-_.min.x+1,_.max.y-_.min.y+1,_.max.z-_.min.z+1,Xe,Me,Te),H.pixelStorei(3314,we),H.pixelStorei(32878,ke),H.pixelStorei(3316,ln),H.pixelStorei(3315,St),H.pixelStorei(32877,ui),re===0&&k.generateMipmaps&&H.generateMipmap(Ie),fe.unbindTexture()},this.initTexture=function(_){Ae.setTexture2D(_,0),fe.unbindTexture()},this.resetState=function(){g=0,m=0,S=null,fe.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class Uy extends qe{}Uy.prototype.isWebGL1Renderer=!0;class Vo{constructor(e,t=25e-5){this.name="",this.color=new ce(e),this.density=t}clone(){return new Vo(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}Vo.prototype.isFogExp2=!0;class Sr extends Fe{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}}Sr.prototype.isScene=!0;class ai{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ls,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Xt(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new ai(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}ai.prototype.isInterleavedBuffer=!0;const it=new M;class dr{constructor(e,t,n,r){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)it.x=this.getX(t),it.y=this.getY(t),it.z=this.getZ(t),it.applyMatrix4(e),this.setXYZ(t,it.x,it.y,it.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)it.x=this.getX(t),it.y=this.getY(t),it.z=this.getZ(t),it.applyNormalMatrix(e),this.setXYZ(t,it.x,it.y,it.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)it.x=this.getX(t),it.y=this.getY(t),it.z=this.getZ(t),it.transformDirection(e),this.setXYZ(t,it.x,it.y,it.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Be(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new dr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}dr.prototype.isInterleavedBufferAttribute=!0;class zd extends ft{constructor(e){super(),this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}}zd.prototype.isSpriteMaterial=!0;let Xi;const Nr=new M,Yi=new M,ji=new M,Zi=new $,zr=new $,Bd=new he,Xs=new M,Br=new M,Ys=new M,Rh=new $,ka=new $,Ph=new $;class ky extends Fe{constructor(e){if(super(),this.type="Sprite",Xi===void 0){Xi=new Ne;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ai(t,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new dr(n,3,0,!1)),Xi.setAttribute("uv",new dr(n,2,3,!1))}this.geometry=Xi,this.material=e!==void 0?e:new zd,this.center=new $(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),Bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-ji.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;js(Xs.set(-.5,-.5,0),ji,o,Yi,r,s),js(Br.set(.5,-.5,0),ji,o,Yi,r,s),js(Ys.set(.5,.5,0),ji,o,Yi,r,s),Rh.set(0,0),ka.set(1,0),Ph.set(1,1);let a=e.ray.intersectTriangle(Xs,Br,Ys,!1,Nr);if(a===null&&(js(Br.set(-.5,.5,0),ji,o,Yi,r,s),ka.set(0,1),a=e.ray.intersectTriangle(Xs,Ys,Br,!1,Nr),a===null))return;const l=e.ray.origin.distanceTo(Nr);l<e.near||l>e.far||t.push({distance:l,point:Nr.clone(),uv:at.getUV(Nr,Xs,Br,Ys,Rh,ka,Ph,new $),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}ky.prototype.isSprite=!0;function js(i,e,t,n,r,s){Zi.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(zr.x=s*Zi.x-r*Zi.y,zr.y=r*Zi.x+s*Zi.y):zr.copy(Zi),i.copy(e),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(Bd)}const Dh=new M,Ih=new Ve,Fh=new Ve,Hy=new M,Nh=new he;class $l extends et{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new he,this.bindMatrixInverse=new he}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ve,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){const n=this.skeleton,r=this.geometry;Ih.fromBufferAttribute(r.attributes.skinIndex,e),Fh.fromBufferAttribute(r.attributes.skinWeight,e),Dh.fromBufferAttribute(r.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Fh.getComponent(s);if(o!==0){const a=Ih.getComponent(s);Nh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Hy.copy(Dh).applyMatrix4(Nh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}$l.prototype.isSkinnedMesh=!0;class Od extends Fe{constructor(){super(),this.type="Bone"}}Od.prototype.isBone=!0;const zh=new he,Gy=new he;class Ql{constructor(e=[],t=[]){this.uuid=Xt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new he;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Gy;zh.multiplyMatrices(a,t[s]),zh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Ql(this.bones,this.boneInverses)}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Od),this.bones.push(o),this.boneInverses.push(new he().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}const Bh=new he,Oh=new he,Zs=[],Or=new et;class Ud extends et{constructor(e,t,n){super(e,t),this.instanceMatrix=new Be(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0)for(let s=0;s<r;s++){this.getMatrixAt(s,Bh),Oh.multiplyMatrices(n,Bh),Or.matrixWorld=Oh,Or.raycast(e,Zs);for(let o=0,a=Zs.length;o<a;o++){const l=Zs[o];l.instanceId=s,l.object=this,t.push(l)}Zs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Be(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}Ud.prototype.isInstancedMesh=!0;class Ms extends ft{constructor(e){super(),this.type="LineBasicMaterial",this.color=new ce(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}}Ms.prototype.isLineBasicMaterial=!0;const Uh=new M,kh=new M,Hh=new he,Ha=new Mr,Js=new wr;class Kl extends Fe{constructor(e=new Ne,t=new Ms){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Uh.fromBufferAttribute(t,r-1),kh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Uh.distanceTo(kh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),Js.radius+=s,e.ray.intersectsSphere(Js)===!1)return;Hh.copy(r).invert(),Ha.copy(e.ray).applyMatrix4(Hh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new M,h=new M,u=new M,d=new M,f=this.isLineSegments?2:1;if(n.isBufferGeometry){const p=n.index,x=n.attributes.position;if(p!==null){const g=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let S=g,T=m-1;S<T;S+=f){const E=p.getX(S),y=p.getX(S+1);if(c.fromBufferAttribute(x,E),h.fromBufferAttribute(x,y),Ha.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const D=e.ray.origin.distanceTo(d);D<e.near||D>e.far||t.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{const g=Math.max(0,o.start),m=Math.min(x.count,o.start+o.count);for(let S=g,T=m-1;S<T;S+=f){if(c.fromBufferAttribute(x,S),h.fromBufferAttribute(x,S+1),Ha.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const y=e.ray.origin.distanceTo(d);y<e.near||y>e.far||t.push({distance:y,point:u.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Kl.prototype.isLine=!0;const Gh=new M,Vh=new M;class ec extends Kl{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Gh.fromBufferAttribute(t,r),Vh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Gh.distanceTo(Vh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}ec.prototype.isLineSegments=!0;class Vy extends Kl{constructor(e,t){super(e,t),this.type="LineLoop"}}Vy.prototype.isLineLoop=!0;class kd extends ft{constructor(e){super(),this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}}kd.prototype.isPointsMaterial=!0;const Wh=new he,_l=new Mr,$s=new wr,Qs=new M;class Wy extends Fe{constructor(e=new Ne,t=new kd){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),$s.radius+=s,e.ray.intersectsSphere($s)===!1)return;Wh.copy(r).invert(),_l.copy(e.ray).applyMatrix4(Wh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a;if(n.isBufferGeometry){const c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const x=c.getX(p);Qs.fromBufferAttribute(u,x),qh(Qs,x,l,r,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Qs.fromBufferAttribute(u,p),qh(Qs,p,l,r,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Wy.prototype.isPoints=!0;function qh(i,e,t,n,r,s,o){const a=_l.distanceSqToPoint(i);if(a<t){const l=new M;_l.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class qy extends xt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.format=a!==void 0?a:Ei,this.minFilter=o!==void 0?o:Ut,this.magFilter=s!==void 0?s:Ut,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}qy.prototype.isVideoTexture=!0;class Xy extends xt{constructor(e,t,n,r,s,o,a,l,c,h,u,d){super(null,o,a,l,c,h,r,s,u,d),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}Xy.prototype.isCompressedTexture=!0;class Yy extends xt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.needsUpdate=!0}}Yy.prototype.isCanvasTexture=!0;class jy extends xt{constructor(e,t,n,r,s,o,a,l,c,h){if(h=h!==void 0?h:lr,h!==lr&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===lr&&(n=So),n===void 0&&h===as&&(n=Qr),super(null,r,s,o,a,l,h,n,c),this.image={width:e,height:t},this.magFilter=a!==void 0?a:mt,this.minFilter=l!==void 0?l:mt,this.flipY=!1,this.generateMipmaps=!1}}jy.prototype.isDepthTexture=!0;const Zy={triangulate:function(i,e,t){t=t||2;const n=e&&e.length,r=n?e[0]*t:i.length;let s=Hd(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=e_(i,e,s,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let p=t;p<r;p+=t)u=i[p],d=i[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?1/f:0}return us(s,o,t,a,l,f),o}};function Hd(i,e,t,n,r){let s,o;if(r===u_(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Xh(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Xh(s,i[s],i[s+1],o);return o&&Wo(o,o.next)&&(fs(o),o=o.next),o}function ii(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wo(t,t.next)||$e(t.prev,t,t.next)===0)){if(fs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function us(i,e,t,n,r,s,o){if(!i)return;!o&&s&&s_(i,n,r,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?$y(i,n,r,s):Jy(i)){e.push(l.i/t),e.push(i.i/t),e.push(c.i/t),fs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qy(ii(i),e,t),us(i,e,t,n,r,s,2)):o===2&&Ky(i,e,t,n,r,s):us(ii(i),e,t,n,r,s,1);break}}}function Jy(i){const e=i.prev,t=i,n=i.next;if($e(e,t,n)>=0)return!1;let r=i.next.next;for(;r!==i.prev;){if(sr(e.x,e.y,t.x,t.y,n.x,n.y,r.x,r.y)&&$e(r.prev,r,r.next)>=0)return!1;r=r.next}return!0}function $y(i,e,t,n){const r=i.prev,s=i,o=i.next;if($e(r,s,o)>=0)return!1;const a=r.x<s.x?r.x<o.x?r.x:o.x:s.x<o.x?s.x:o.x,l=r.y<s.y?r.y<o.y?r.y:o.y:s.y<o.y?s.y:o.y,c=r.x>s.x?r.x>o.x?r.x:o.x:s.x>o.x?s.x:o.x,h=r.y>s.y?r.y>o.y?r.y:o.y:s.y>o.y?s.y:o.y,u=wl(a,l,e,t,n),d=wl(c,h,e,t,n);let f=i.prevZ,p=i.nextZ;for(;f&&f.z>=u&&p&&p.z<=d;){if(f!==i.prev&&f!==i.next&&sr(r.x,r.y,s.x,s.y,o.x,o.y,f.x,f.y)&&$e(f.prev,f,f.next)>=0||(f=f.prevZ,p!==i.prev&&p!==i.next&&sr(r.x,r.y,s.x,s.y,o.x,o.y,p.x,p.y)&&$e(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;f&&f.z>=u;){if(f!==i.prev&&f!==i.next&&sr(r.x,r.y,s.x,s.y,o.x,o.y,f.x,f.y)&&$e(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;p&&p.z<=d;){if(p!==i.prev&&p!==i.next&&sr(r.x,r.y,s.x,s.y,o.x,o.y,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function Qy(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!Wo(r,s)&&Gd(r,n,n.next,s)&&ds(r,s)&&ds(s,r)&&(e.push(r.i/t),e.push(n.i/t),e.push(s.i/t),fs(n),fs(n.next),n=i=s),n=n.next}while(n!==i);return ii(n)}function Ky(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l_(o,a)){let l=Vd(o,a);o=ii(o,o.next),l=ii(l,l.next),us(o,e,t,n,r,s),us(l,e,t,n,r,s);return}a=a.next}o=o.next}while(o!==i)}function e_(i,e,t,n){const r=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Hd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),r.push(a_(c));for(r.sort(t_),s=0;s<r.length;s++)n_(r[s],t),t=ii(t,t.next);return t}function t_(i,e){return i.x-e.x}function n_(i,e){if(e=i_(i,e),e){const t=Vd(e,i);ii(e,e.next),ii(t,t.next)}}function i_(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s){if(s=d,d===n){if(r===t.y)return t;if(r===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(n===s)return o;const a=o,l=o.x,c=o.y;let h=1/0,u;t=o;do n>=t.x&&t.x>=l&&n!==t.x&&sr(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(n-t.x),ds(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&r_(o,t)))&&(o=t,h=u)),t=t.next;while(t!==a);return o}function r_(i,e){return $e(i.prev,i,e.prev)<0&&$e(e.next,i,i.next)<0}function s_(i,e,t,n){let r=i;do r.z===null&&(r.z=wl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,o_(r)}function o_(i){let e,t,n,r,s,o,a,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(o>1);return i}function wl(i,e,t,n,r){return i=32767*(i-t)*r,e=32767*(e-n)*r,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function a_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sr(i,e,t,n,r,s,o,a){return(r-o)*(e-a)-(i-o)*(s-a)>=0&&(i-o)*(n-a)-(t-o)*(e-a)>=0&&(t-o)*(s-a)-(r-o)*(n-a)>=0}function l_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c_(i,e)&&(ds(i,e)&&ds(e,i)&&h_(i,e)&&($e(i.prev,i,e.prev)||$e(i,e.prev,e))||Wo(i,e)&&$e(i.prev,i,i.next)>0&&$e(e.prev,e,e.next)>0)}function $e(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wo(i,e){return i.x===e.x&&i.y===e.y}function Gd(i,e,t,n){const r=eo($e(i,e,t)),s=eo($e(i,e,n)),o=eo($e(t,n,i)),a=eo($e(t,n,e));return!!(r!==s&&o!==a||r===0&&Ks(i,t,e)||s===0&&Ks(i,n,e)||o===0&&Ks(t,i,n)||a===0&&Ks(t,e,n))}function Ks(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function eo(i){return i>0?1:i<0?-1:0}function c_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ds(i,e){return $e(i.prev,i,i.next)<0?$e(i,e,i.next)>=0&&$e(i,i.prev,e)>=0:$e(i,e,i.prev)<0||$e(i,i.next,e)<0}function h_(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Vd(i,e){const t=new Ml(i.i,i.x,i.y),n=new Ml(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Xh(i,e,t,n){const r=new Ml(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function fs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ml(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function u_(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class ei{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return ei.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Yh(e),jh(n,e);let o=e.length;t.forEach(Yh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,jh(n,t[l]);const a=Zy.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Yh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class qo extends Ne{constructor(e,t){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1;let u=t.depth!==void 0?t.depth:100,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:6,p=t.bevelSize!==void 0?t.bevelSize:f-2,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:d_;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),u=t.amount);let S,T=!1,E,y,P,D;g&&(S=g.getSpacedPoints(h),T=!0,d=!1,E=g.computeFrenetFrames(h,!1),y=new M,P=new M,D=new M),d||(x=0,f=0,p=0,v=0);const N=a.extractPoints(c);let O=N.shape;const G=N.holes;if(!ei.isClockWise(O)){O=O.reverse();for(let Y=0,Z=G.length;Y<Z;Y++){const ee=G[Y];ei.isClockWise(ee)&&(G[Y]=ee.reverse())}}const L=ei.triangulateShape(O,G),I=O;for(let Y=0,Z=G.length;Y<Z;Y++){const ee=G[Y];O=O.concat(ee)}function F(Y,Z,ee){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().multiplyScalar(ee).add(Y)}const R=O.length,q=L.length;function Q(Y,Z,ee){let de,oe,b;const w=Y.x-Z.x,V=Y.y-Z.y,W=ee.x-Y.x,ae=ee.y-Y.y,ue=w*w+V*V,De=w*ae-V*W;if(Math.abs(De)>Number.EPSILON){const ye=Math.sqrt(ue),C=Math.sqrt(W*W+ae*ae),K=Z.x-V/ye,te=Z.y+w/ye,pe=ee.x-ae/C,X=ee.y+W/C,xe=((pe-K)*ae-(X-te)*W)/(w*ae-V*W);de=K+w*xe-Y.x,oe=te+V*xe-Y.y;const Ue=de*de+oe*oe;if(Ue<=2)return new $(de,oe);b=Math.sqrt(Ue/2)}else{let ye=!1;w>Number.EPSILON?W>Number.EPSILON&&(ye=!0):w<-Number.EPSILON?W<-Number.EPSILON&&(ye=!0):Math.sign(V)===Math.sign(ae)&&(ye=!0),ye?(de=-V,oe=w,b=Math.sqrt(ue)):(de=w,oe=V,b=Math.sqrt(ue/2))}return new $(de/b,oe/b)}const j=[];for(let Y=0,Z=I.length,ee=Z-1,de=Y+1;Y<Z;Y++,ee++,de++)ee===Z&&(ee=0),de===Z&&(de=0),j[Y]=Q(I[Y],I[ee],I[de]);const le=[];let ie,ge=j.concat();for(let Y=0,Z=G.length;Y<Z;Y++){const ee=G[Y];ie=[];for(let de=0,oe=ee.length,b=oe-1,w=de+1;de<oe;de++,b++,w++)b===oe&&(b=0),w===oe&&(w=0),ie[de]=Q(ee[de],ee[b],ee[w]);le.push(ie),ge=ge.concat(ie)}for(let Y=0;Y<x;Y++){const Z=Y/x,ee=f*Math.cos(Z*Math.PI/2),de=p*Math.sin(Z*Math.PI/2)+v;for(let oe=0,b=I.length;oe<b;oe++){const w=F(I[oe],j[oe],de);me(w.x,w.y,-ee)}for(let oe=0,b=G.length;oe<b;oe++){const w=G[oe];ie=le[oe];for(let V=0,W=w.length;V<W;V++){const ae=F(w[V],ie[V],de);me(ae.x,ae.y,-ee)}}}const ve=p+v;for(let Y=0;Y<R;Y++){const Z=d?F(O[Y],ge[Y],ve):O[Y];T?(P.copy(E.normals[0]).multiplyScalar(Z.x),y.copy(E.binormals[0]).multiplyScalar(Z.y),D.copy(S[0]).add(P).add(y),me(D.x,D.y,D.z)):me(Z.x,Z.y,0)}for(let Y=1;Y<=h;Y++)for(let Z=0;Z<R;Z++){const ee=d?F(O[Z],ge[Z],ve):O[Z];T?(P.copy(E.normals[Y]).multiplyScalar(ee.x),y.copy(E.binormals[Y]).multiplyScalar(ee.y),D.copy(S[Y]).add(P).add(y),me(D.x,D.y,D.z)):me(ee.x,ee.y,u/h*Y)}for(let Y=x-1;Y>=0;Y--){const Z=Y/x,ee=f*Math.cos(Z*Math.PI/2),de=p*Math.sin(Z*Math.PI/2)+v;for(let oe=0,b=I.length;oe<b;oe++){const w=F(I[oe],j[oe],de);me(w.x,w.y,u+ee)}for(let oe=0,b=G.length;oe<b;oe++){const w=G[oe];ie=le[oe];for(let V=0,W=w.length;V<W;V++){const ae=F(w[V],ie[V],de);T?me(ae.x,ae.y+S[h-1].y,S[h-1].x+ee):me(ae.x,ae.y,u+ee)}}}H(),Oe();function H(){const Y=r.length/3;if(d){let Z=0,ee=R*Z;for(let de=0;de<q;de++){const oe=L[de];fe(oe[2]+ee,oe[1]+ee,oe[0]+ee)}Z=h+x*2,ee=R*Z;for(let de=0;de<q;de++){const oe=L[de];fe(oe[0]+ee,oe[1]+ee,oe[2]+ee)}}else{for(let Z=0;Z<q;Z++){const ee=L[Z];fe(ee[2],ee[1],ee[0])}for(let Z=0;Z<q;Z++){const ee=L[Z];fe(ee[0]+R*h,ee[1]+R*h,ee[2]+R*h)}}n.addGroup(Y,r.length/3-Y,0)}function Oe(){const Y=r.length/3;let Z=0;Ce(I,Z),Z+=I.length;for(let ee=0,de=G.length;ee<de;ee++){const oe=G[ee];Ce(oe,Z),Z+=oe.length}n.addGroup(Y,r.length/3-Y,1)}function Ce(Y,Z){let ee=Y.length;for(;--ee>=0;){const de=ee;let oe=ee-1;oe<0&&(oe=Y.length-1);for(let b=0,w=h+x*2;b<w;b++){const V=R*b,W=R*(b+1),ae=Z+de+V,ue=Z+oe+V,De=Z+oe+W,ye=Z+de+W;Se(ae,ue,De,ye)}}}function me(Y,Z,ee){l.push(Y),l.push(Z),l.push(ee)}function fe(Y,Z,ee){Ee(Y),Ee(Z),Ee(ee);const de=r.length/3,oe=m.generateTopUV(n,r,de-3,de-2,de-1);Ae(oe[0]),Ae(oe[1]),Ae(oe[2])}function Se(Y,Z,ee,de){Ee(Y),Ee(Z),Ee(de),Ee(Z),Ee(ee),Ee(de);const oe=r.length/3,b=m.generateSideWallUV(n,r,oe-6,oe-3,oe-2,oe-1);Ae(b[0]),Ae(b[1]),Ae(b[3]),Ae(b[1]),Ae(b[2]),Ae(b[3])}function Ee(Y){r.push(l[Y*3+0]),r.push(l[Y*3+1]),r.push(l[Y*3+2])}function Ae(Y){s.push(Y.x),s.push(Y.y)}}}toJSON(){const e=Ne.prototype.toJSON.call(this),t=this.parameters.shapes,n=this.parameters.options;return f_(t,n,e)}}const d_={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new $(s,o),new $(a,l),new $(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[r*3],f=e[r*3+1],p=e[r*3+2],v=e[s*3],x=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<.01?[new $(o,1-l),new $(c,1-u),new $(d,1-p),new $(v,1-g)]:[new $(a,1-l),new $(h,1-u),new $(f,1-p),new $(x,1-g)]}};function f_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class p_ extends Ne{constructor(e,t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(s,3)),this.setAttribute("uv",new We(o,2));function c(h){const u=r.length/3,d=h.extractPoints(t);let f=d.shape;const p=d.holes;ei.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=p.length;x<g;x++){const m=p[x];ei.isClockWise(m)===!0&&(p[x]=m.reverse())}const v=ei.triangulateShape(f,p);for(let x=0,g=p.length;x<g;x++){const m=p[x];f=f.concat(m)}for(let x=0,g=f.length;x<g;x++){const m=f[x];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let x=0,g=v.length;x<g;x++){const m=v[x],S=m[0]+u,T=m[1]+u,E=m[2]+u;n.push(S,T,E),l+=3}}}toJSON(){const e=Ne.prototype.toJSON.call(this),t=this.parameters.shapes;return m_(t,e)}}function m_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class g_ extends Ne{constructor(e=1,t=8,n=6,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new M,d=new M,f=[],p=[],v=[],x=[];for(let g=0;g<=n;g++){const m=[],S=g/n;let T=0;g==0&&o==0?T=.5/t:g==n&&l==Math.PI&&(T=-.5/t);for(let E=0;E<=t;E++){const y=E/t;u.x=-e*Math.cos(r+y*s)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(r+y*s)*Math.sin(o+S*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),x.push(y+T,1-S),m.push(c++)}h.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){const S=h[g][m+1],T=h[g][m],E=h[g+1][m],y=h[g+1][m+1];(g!==0||o>0)&&f.push(S,T,y),(g!==n-1||l<Math.PI)&&f.push(T,E,y)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(x,2))}}class v_ extends Ne{constructor(e=1,t=.4,n=8,r=6,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new M,u=new M,d=new M;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){const v=p/r*s,x=f/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(v),u.y=(e+t*Math.cos(x))*Math.sin(v),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){const v=(r+1)*f+p-1,x=(r+1)*(f-1)+p-1,g=(r+1)*(f-1)+p,m=(r+1)*f+p;o.push(v,x,m),o.push(x,g,m)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}}class x_ extends ft{constructor(e){super(),this.type="ShadowMaterial",this.color=new ce(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}}x_.prototype.isShadowMaterial=!0;class Xo extends Gt{constructor(e){super(e),this.type="RawShaderMaterial"}}Xo.prototype.isRawShaderMaterial=!0;class tc extends ft{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this}}tc.prototype.isMeshStandardMaterial=!0;class y_ extends tc{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=Pt(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new ce).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this}}y_.prototype.isMeshPhysicalMaterial=!0;class __ extends ft{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new ce(16777215),this.specular=new ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}__.prototype.isMeshPhongMaterial=!0;class w_ extends ft{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}w_.prototype.isMeshToonMaterial=!0;class M_ extends ft{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}M_.prototype.isMeshNormalMaterial=!0;class b_ extends ft{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}b_.prototype.isMeshLambertMaterial=!0;class S_ extends ft{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ce(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}S_.prototype.isMeshMatcapMaterial=!0;class T_ extends Ms{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}T_.prototype.isLineDashedMaterial=!0;const Ze={arraySlice:function(i,e,t){return Ze.isTypedArray(i)?new i.constructor(i.subarray(e,t!==void 0?t:i.length)):i.slice(e,t)},convertArray:function(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)},isTypedArray:function(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)},getKeyframeOrder:function(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n},sortedArray:function(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r},flattenJSON:function(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)},subclip:function(i,e,t,n,r=30){const s=i.clone();s.name=e;const o=[];for(let l=0;l<s.tracks.length;++l){const c=s.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*r;if(!(p<t||p>=n)){u.push(c.times[f]);for(let v=0;v<h;++v)d.push(c.values[f*h+v])}}u.length!==0&&(c.times=Ze.convertArray(u,c.times.constructor),c.values=Ze.convertArray(d,c.values.constructor),o.push(c))}s.tracks=o;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s},makeClipAdditive:function(i,e=0,t=i,n=30){n<=0&&(n=30);const r=t.tracks.length,s=e/n;for(let o=0;o<r;++o){const a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=i.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0;const u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const p=a.times.length-1;let v;if(s<=a.times[0]){const g=h,m=u-h;v=Ze.arraySlice(a.values,g,m)}else if(s>=a.times[p]){const g=p*u+h,m=g+u-h;v=Ze.arraySlice(a.values,g,m)}else{const g=a.createInterpolant(),m=h,S=u-h;g.evaluate(s),v=Ze.arraySlice(g.resultBuffer,m,S)}l==="quaternion"&&new rt().fromArray(v).normalize().conjugate().toArray(v);const x=c.times.length;for(let g=0;g<x;++g){const m=g*f+d;if(l==="quaternion")rt.multiplyQuaternionsFlat(c.values,m,v,0,c.values,m);else{const S=f-d*2;for(let T=0;T<S;++T)c.values[m+T]-=v[T]}}}return i.blendMode=cd,i}};class ri{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,s)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,r);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,r);if(r===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,s,e)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}ri.prototype.beforeStart_=ri.prototype.copySampleValue_;ri.prototype.afterEnd_=ri.prototype.copySampleValue_;class E_ extends ri{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nr,endingEnd:nr}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ir:s=e,a=2*t-n;break;case Lo:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ir:o=e,l=2*n-t;break;case Lo:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),v=p*p,x=v*p,g=-d*x+2*d*v-d*p,m=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*p+1,S=(-1-f)*x+(1.5+f)*v+.5*p,T=f*x-f*v;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+m*o[c+E]+S*o[l+E]+T*o[u+E];return s}}class Wd extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}}class A_ extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class yn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ze.convertArray(t,this.TimeBufferType),this.values=Ze.convertArray(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ze.convertArray(e.times,Array),values:Ze.convertArray(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new A_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new E_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=Ze.arraySlice(n,s,o),this.values=Ze.arraySlice(this.values,s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Ze.isTypedArray(r))for(let a=0,l=r.length;a!==l;++a){const c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=Ze.arraySlice(this.times),t=Ze.arraySlice(this.values),n=this.getValueSize(),r=this.getInterpolation()===fa,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=Ze.arraySlice(e,0,o),this.values=Ze.arraySlice(t,0,o*n)):(this.times=e,this.values=t),this}clone(){const e=Ze.arraySlice(this.times,0),t=Ze.arraySlice(this.values,0),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ao;class Tr extends yn{}Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Eo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;class qd extends yn{}qd.prototype.ValueTypeName="color";class Co extends yn{}Co.prototype.ValueTypeName="number";class L_ extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t);let c=e*a;for(let h=c+a;c!==h;c+=4)rt.slerpFlat(s,0,o,c-a,o,c,l);return s}}class bs extends yn{InterpolantFactoryMethodLinear(e){return new L_(this.times,this.values,this.getValueSize(),e)}}bs.prototype.ValueTypeName="quaternion";bs.prototype.DefaultInterpolation=Ao;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Er extends yn{}Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Eo;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;class Ro extends yn{}Ro.prototype.ValueTypeName="vector";class Zh{constructor(e,t=-1,n,r=Gl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Xt(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(R_(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(yn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Ze.getKeyframeOrder(l);l=Ze.sortedArray(l,1,h),c=Ze.sortedArray(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Co(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=r[u];d||(r[u]=d=[]),d.push(c)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,v){if(f.length!==0){const x=[],g=[];Ze.flattenJSON(f,x,g,p),x.length!==0&&v.push(new u(d,x,g))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const x=[],g=[];for(let m=0;m!==d[p].morphTargets.length;++m){const S=d[p];x.push(S.time),g.push(S.morphTarget===v?1:0)}r.push(new Co(".morphTargetInfluence["+v+"]",x,g))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(Ro,f+".position",d,"pos",r),n(bs,f+".quaternion",d,"rot",r),n(Ro,f+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function C_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Co;case"vector":case"vector2":case"vector3":case"vector4":return Ro;case"color":return qd;case"quaternion":return bs;case"bool":case"boolean":return Tr;case"string":return Er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function R_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=C_(i.type);if(i.times===void 0){const t=[],n=[];Ze.flattenJSON(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const fr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class P_{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const D_=new P_;class li{constructor(e){this.manager=e!==void 0?e:D_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const tn={};class I_ extends li{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=fr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;if(tn[e]!==void 0){tn[e].push({onLoad:t,onProgress:n,onError:r});return}const a=/^data:(.*?)(;base64)?,(.*)$/,l=e.match(a);let c;if(l){const h=l[1],u=!!l[2];let d=l[3];d=decodeURIComponent(d),u&&(d=atob(d));try{let f;const p=(this.responseType||"").toLowerCase();switch(p){case"arraybuffer":case"blob":const v=new Uint8Array(d.length);for(let g=0;g<d.length;g++)v[g]=d.charCodeAt(g);p==="blob"?f=new Blob([v.buffer],{type:h}):f=v.buffer;break;case"document":f=new DOMParser().parseFromString(d,h);break;case"json":f=JSON.parse(d);break;default:f=d;break}setTimeout(function(){t&&t(f),s.manager.itemEnd(e)},0)}catch(f){setTimeout(function(){r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)},0)}}else{tn[e]=[],tn[e].push({onLoad:t,onProgress:n,onError:r}),c=new XMLHttpRequest,c.open("GET",e,!0),c.addEventListener("load",function(h){const u=this.response,d=tn[e];if(delete tn[e],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),fr.add(e,u);for(let f=0,p=d.length;f<p;f++){const v=d[f];v.onLoad&&v.onLoad(u)}s.manager.itemEnd(e)}else{for(let f=0,p=d.length;f<p;f++){const v=d[f];v.onError&&v.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)}},!1),c.addEventListener("progress",function(h){const u=tn[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onProgress&&p.onProgress(h)}},!1),c.addEventListener("error",function(h){const u=tn[e];delete tn[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onError&&p.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),c.addEventListener("abort",function(h){const u=tn[e];delete tn[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onError&&p.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),this.responseType!==void 0&&(c.responseType=this.responseType),this.withCredentials!==void 0&&(c.withCredentials=this.withCredentials),c.overrideMimeType&&c.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(const h in this.requestHeader)c.setRequestHeader(h,this.requestHeader[h]);c.send(null)}return s.manager.itemStart(e),c}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Xd extends li{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=fr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=document.createElementNS("http://www.w3.org/1999/xhtml","img");function l(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1),fr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class F_ extends li{constructor(e){super(e)}load(e,t,n,r){const s=new ko,o=new Xd(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,r)}for(let c=0;c<e.length;++c)l(c);return s}}class N_ extends li{constructor(e){super(e)}load(e,t,n,r){const s=new xt,o=new Xd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a;const l=e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0;s.format=l?Ei:It,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class jt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new $:new M);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new M,r=[],s=[],o=[],a=new M,l=new he;for(let f=0;f<=e;f++){const p=f/e;r[f]=this.getTangentAt(p,new M),r[f].normalize()}s[0]=new M,o[0]=new M;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Pt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Pt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Yo extends jt{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new $,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}Yo.prototype.isEllipseCurve=!0;class Yd extends Yo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.type="ArcCurve"}}Yd.prototype.isArcCurve=!0;function nc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const to=new M,Ga=new nc,Va=new nc,Wa=new nc;class Ar extends jt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(to.subVectors(r[0],r[1]).add(r[0]),c=to);const u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(to.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=to),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Ga.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,x),Va.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,x),Wa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,x)}else this.curveType==="catmullrom"&&(Ga.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Va.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ga.calc(l),Va.calc(l),Wa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new M().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}Ar.prototype.isCatmullRomCurve3=!0;function Jh(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function z_(i,e){const t=1-i;return t*t*e}function B_(i,e){return 2*(1-i)*i*e}function O_(i,e){return i*i*e}function ts(i,e,t,n){return z_(i,e)+B_(i,t)+O_(i,n)}function U_(i,e){const t=1-i;return t*t*t*e}function k_(i,e){const t=1-i;return 3*t*t*i*e}function H_(i,e){return 3*(1-i)*i*i*e}function G_(i,e){return i*i*i*e}function ns(i,e,t,n,r){return U_(i,e)+k_(i,t)+H_(i,n)+G_(i,r)}class ic extends jt{constructor(e=new $,t=new $,n=new $,r=new $){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new $){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ns(e,r.x,s.x,o.x,a.x),ns(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}ic.prototype.isCubicBezierCurve=!0;class jo extends jt{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ns(e,r.x,s.x,o.x,a.x),ns(e,r.y,s.y,o.y,a.y),ns(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}jo.prototype.isCubicBezierCurve3=!0;class Zo extends jt{constructor(e=new $,t=new $){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new $;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Zo.prototype.isLineCurve=!0;class rc extends jt{constructor(e=new M,t=new M){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new M){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sc extends jt{constructor(e=new $,t=new $,n=new $){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ts(e,r.x,s.x,o.x),ts(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}sc.prototype.isQuadraticBezierCurve=!0;class Ss extends jt{constructor(e=new M,t=new M,n=new M){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ts(e,r.x,s.x,o.x),ts(e,r.y,s.y,o.y),ts(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Ss.prototype.isQuadraticBezierCurve3=!0;class oc extends jt{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new $){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Jh(a,l.x,c.x,h.x,u.x),Jh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new $().fromArray(r))}return this}}oc.prototype.isSplineCurve=!0;var V_=Object.freeze({__proto__:null,ArcCurve:Yd,CatmullRomCurve3:Ar,CubicBezierCurve:ic,CubicBezierCurve3:jo,EllipseCurve:Yo,LineCurve:Zo,LineCurve3:rc,QuadraticBezierCurve:sc,QuadraticBezierCurve3:Ss,SplineCurve:oc});class W_ extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new Zo(t,e))}getPoint(e){const t=e*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=t){const s=n[r]-t,o=this.curves[r],a=o.getLength(),l=a===0?0:1-s/a;return o.getPointAt(l)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o&&o.isEllipseCurve?e*2:o&&(o.isLineCurve||o.isLineCurve3)?1:o&&o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new V_[r.type]().fromJSON(r))}return this}}class bl extends W_{constructor(e){super(),this.type="Path",this.currentPoint=new $,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Zo(this.currentPoint.clone(),new $(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new sc(this.currentPoint.clone(),new $(e,t),new $(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new ic(this.currentPoint.clone(),new $(e,t),new $(n,r),new $(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new oc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new Yo(e,t,n,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ac extends bl{constructor(e){super(e),this.uuid=Xt(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new bl().fromJSON(r))}return this}}class gn extends Fe{constructor(e,t=1){super(),this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}gn.prototype.isLight=!0;class q_ extends gn{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(Fe.DefaultUp),this.updateMatrix(),this.groundColor=new ce(t)}copy(e){return gn.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}q_.prototype.isHemisphereLight=!0;const $h=new he,Qh=new M,Kh=new M;class lc{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jd extends lc{constructor(){super(new Et(50,1,.5,500)),this.focus=1}updateMatrices(e){const t=this.camera,n=hs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}jd.prototype.isSpotLightShadow=!0;class X_ extends gn{constructor(e,t,n=0,r=Math.PI/3,s=0,o=1){super(e,t),this.type="SpotLight",this.position.copy(Fe.DefaultUp),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.shadow=new jd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}X_.prototype.isSpotLight=!0;const eu=new he,Ur=new M,qa=new M;class Zd extends lc{constructor(){super(new Et(90,1,.5,500)),this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ur),qa.copy(n.position),qa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qa),n.updateMatrixWorld(),r.makeTranslation(-Ur.x,-Ur.y,-Ur.z),eu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu)}}Zd.prototype.isPointLightShadow=!0;class Y_ extends gn{constructor(e,t,n=0,r=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Zd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}Y_.prototype.isPointLight=!0;class Ts extends jl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}Ts.prototype.isOrthographicCamera=!0;class Jd extends lc{constructor(){super(new Ts(-5,5,5,-5,.5,500))}}Jd.prototype.isDirectionalLightShadow=!0;class $d extends gn{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Fe.DefaultUp),this.updateMatrix(),this.target=new Fe,this.shadow=new Jd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}$d.prototype.isDirectionalLight=!0;class j_ extends gn{constructor(e,t){super(e,t),this.type="AmbientLight"}}j_.prototype.isAmbientLight=!0;class Z_ extends gn{constructor(e,t,n=10,r=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=r}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}Z_.prototype.isRectAreaLight=!0;class Qd{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new M)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*r),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*r)),t.addScaledVector(o[5],1.092548*(r*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*r),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*r),t.addScaledVector(o[5],2*.429043*r*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){const n=e.x,r=e.y,s=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-r*r)}}Qd.prototype.isSphericalHarmonics3=!0;class cc extends gn{constructor(e=new Qd,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}cc.prototype.isLightProbe=!0;class J_{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}}class Jo extends Ne{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){const e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}Jo.prototype.isInstancedBufferGeometry=!0;class In extends Be{constructor(e,t,n,r){typeof n=="number"&&(r=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=r||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}In.prototype.isInstancedBufferAttribute=!0;class $_ extends li{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=fr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){fr.add(e,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){r&&r(l),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}}$_.prototype.isImageBitmapLoader=!0;let no;const Q_={getContext:function(){return no===void 0&&(no=new(window.AudioContext||window.webkitAudioContext)),no},setContext:function(i){no=i}};class K_ extends li{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new I_(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{const l=a.slice(0);Q_.getContext().decodeAudioData(l,function(h){t(h)})}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},n,r)}}class ew extends cc{constructor(e,t,n=1){super(void 0,n);const r=new ce().set(e),s=new ce().set(t),o=new M(r.r,r.g,r.b),a=new M(s.r,s.g,s.b),l=Math.sqrt(Math.PI),c=l*Math.sqrt(.75);this.sh.coefficients[0].copy(o).add(a).multiplyScalar(l),this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(c)}}ew.prototype.isHemisphereLightProbe=!0;class tw extends cc{constructor(e,t=1){super(void 0,t);const n=new ce().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}tw.prototype.isAmbientLightProbe=!0;class nw extends Fe{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}class iw{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,r=this.valueSize,s=e*r+r;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,r);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){rt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){const o=this._workIndex*s;rt.multiplyQuaternionsFlat(e,o,e,t,e,n),rt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){const o=1-r;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*r}}}const hc="\\[\\]\\.:\\/",rw=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",sw="[^"+hc.replace("\\.","")+"]",ow=/((?:WC+[\/:])*)/.source.replace("WC",uc),aw=/(WCOD+)?/.source.replace("WCOD",sw),lw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),cw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),hw=new RegExp("^"+ow+aw+lw+cw+"$"),uw=["material","materials","bones"];class dw{constructor(e,t,n){const r=n||He.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class He{constructor(e,t,n){this.path=t,this.parsedPath=n||He.parseTrackName(t),this.node=He.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new He.Composite(e,t,n):new He(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rw,"")}static parseTrackName(e){const t=hw.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);uw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.node[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=He.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[r];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}He.Composite=dw;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class fw{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;const s=t.tracks,o=s.length,a=new Array(o),l={endingStart:nr,endingEnd:nr};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Xm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const r=this._mixer,s=r.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;if(l<0||n===0)return;this._startTime=null,t=n*l}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case cd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Gl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let r=this.time+e,s=this._loopCount;const o=n===Ym;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===qm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){const a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){const r=this._interpolantSettings;n?(r.endingStart=ir,r.endingEnd=ir):(e?r.endingStart=this.zeroSlopeAtStart?ir:nr:r.endingStart=Lo,t?r.endingEnd=this.zeroSlopeAtEnd?ir:nr:r.endingEnd=Lo)}_scheduleFading(e,t,n){const r=this._mixer,s=r.time;let o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}class pw extends Ri{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=r[u],f=d.name;let p=h[f];if(p!==void 0)o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;p=new iw(He.create(n,f,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const r=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const r=this._bindingsByRootAndName,s=this._bindings;let o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Wd(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const r=t||this._root,s=r.uuid;let o=typeof e=="string"?Zh.findByName(r,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Gl),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new fw(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,r=n.uuid,s=typeof e=="string"?Zh.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}pw.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class mw extends ai{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}mw.prototype.isInstancedInterleavedBuffer=!0;class gw extends Fe{constructor(e){super(),this.material=e,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}}gw.prototype.isImmediateRenderObject=!0;const qn=new M,io=new he,Xa=new he;class vw extends ec{constructor(e){const t=Kd(e),n=new Ne,r=[],s=[],o=new ce(0,0,1),a=new ce(0,1,0);for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),s.push(o.r,o.g,o.b),s.push(a.r,a.g,a.b))}n.setAttribute("position",new We(r,3)),n.setAttribute("color",new We(s,3));const l=new Ms({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,r=n.getAttribute("position");Xa.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){const a=t[s];a.parent&&a.parent.isBone&&(io.multiplyMatrices(Xa,a.matrixWorld),qn.setFromMatrixPosition(io),r.setXYZ(o,qn.x,qn.y,qn.z),io.multiplyMatrices(Xa,a.parent.matrixWorld),qn.setFromMatrixPosition(io),r.setXYZ(o+1,qn.x,qn.y,qn.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}}function Kd(i){const e=[];i&&i.isBone&&e.push(i);for(let t=0;t<i.children.length;t++)e.push.apply(e,Kd(i.children[t]));return e}class xw extends ec{constructor(e=10,t=10,n=4473924,r=8947848){n=new ce(n),r=new ce(r);const s=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const v=d===s?n:r;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new Ne;h.setAttribute("position",new We(l,3)),h.setAttribute("color",new We(c,3));const u=new Ms({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}}const yw=new Float32Array(1);new Int32Array(yw.buffer);const cr=4,ti=8,hn=Math.pow(2,ti),ef=[.125,.215,.35,.446,.526,.582],tf=ti-cr+1+ef.length,Ji=20,pn={[Ft]:0,[xr]:1,[Wl]:2,[ud]:3,[dd]:4,[fd]:5,[Vl]:6},_i=new Xl({side:ct,depthWrite:!1,depthTest:!1}),_w=new et(new Yl,_i),Ya=new Ts,{_lodPlanes:kr,_sizeLods:tu,_sigmas:ro}=bw(),nu=new ce;let ja=null;const wi=(1+Math.sqrt(5))/2,$i=1/wi,iu=[new M(1,1,1),new M(-1,1,1),new M(1,1,-1),new M(-1,1,-1),new M(0,wi,$i),new M(0,wi,-$i),new M($i,0,wi),new M(-$i,0,wi),new M(wi,$i,0),new M(-wi,$i,0)];function ru(i){const e=Math.max(i.r,i.g,i.b),t=Math.min(Math.max(Math.ceil(Math.log2(e)),-128),127);return i.multiplyScalar(Math.pow(2,-t)),(t+128)/255}class ww{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._blurMaterial=Sw(Ji),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){ja=this._renderer.getRenderTarget();const s=this._allocateTargets();return this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e){return this._fromTexture(e)}fromCubemap(e){return this._fromTexture(e)}compileCubemapShader(){this._cubemapShader===null&&(this._cubemapShader=au(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){this._equirectShader===null&&(this._equirectShader=ou(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),this._cubemapShader!==null&&this._cubemapShader.dispose(),this._equirectShader!==null&&this._equirectShader.dispose();for(let e=0;e<kr.length;e++)kr[e].dispose()}_cleanup(e){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(ja),e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e){ja=this._renderer.getRenderTarget();const t=this._allocateTargets(e);return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(e){const t={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:ws,format:lm,encoding:Mw(e)?e.encoding:Wl,depthBuffer:!1},n=su(t);return n.depthBuffer=!e,this._pingPongRenderTarget=su(t),n}_compileMaterial(e){const t=new et(kr[0],e);this._renderer.compile(t,Ya)}_sceneToCubeUV(e,t,n,r){const a=new Et(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.outputEncoding,f=h.toneMapping;h.getClearColor(nu),h.toneMapping=ar,h.outputEncoding=Ft,h.autoClear=!1;let p=!1;const v=e.background;if(v){if(v.isColor){_i.color.copy(v).convertSRGBToLinear(),e.background=null;const x=ru(_i.color);_i.opacity=x,p=!0}}else{_i.color.copy(nu).convertSRGBToLinear();const x=ru(_i.color);_i.opacity=x,p=!0}for(let x=0;x<6;x++){const g=x%3;g==0?(a.up.set(0,l[x],0),a.lookAt(c[x],0,0)):g==1?(a.up.set(0,0,l[x]),a.lookAt(0,c[x],0)):(a.up.set(0,l[x],0),a.lookAt(0,0,c[x])),so(r,g*hn,x>2?hn:0,hn,hn),h.setRenderTarget(r),p&&h.render(_w,a),h.render(e,a)}h.toneMapping=f,h.outputEncoding=d,h.autoClear=u}_textureToCubeUV(e,t){const n=this._renderer;e.isCubeTexture?this._cubemapShader==null&&(this._cubemapShader=au()):this._equirectShader==null&&(this._equirectShader=ou());const r=e.isCubeTexture?this._cubemapShader:this._equirectShader,s=new et(kr[0],r),o=r.uniforms;o.envMap.value=e,e.isCubeTexture||o.texelSize.value.set(1/e.image.width,1/e.image.height),o.inputEncoding.value=pn[e.encoding],o.outputEncoding.value=pn[t.texture.encoding],so(t,0,0,3*hn,2*hn),n.setRenderTarget(t),n.render(s,Ya)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<tf;r++){const s=Math.sqrt(ro[r]*ro[r]-ro[r-1]*ro[r-1]),o=iu[(r-1)%iu.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new et(kr[r],c),d=c.uniforms,f=tu[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ji-1),v=s/p,x=isFinite(s)?1+Math.floor(h*v):Ji;x>Ji&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ji}`);const g=[];let m=0;for(let y=0;y<Ji;++y){const P=y/v,D=Math.exp(-P*P/2);g.push(D),y==0?m+=D:y<x&&(m+=2*D)}for(let y=0;y<g.length;y++)g[y]=g[y]/m;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a),d.dTheta.value=p,d.mipInt.value=ti-n,d.inputEncoding.value=pn[e.texture.encoding],d.outputEncoding.value=pn[e.texture.encoding];const S=tu[r],T=3*Math.max(0,hn-2*S),E=(r===0?0:2*hn)+2*S*(r>ti-cr?r-ti+cr:0);so(t,T,E,3*S,2*S),l.setRenderTarget(t),l.render(u,Ya)}}function Mw(i){return i===void 0||i.type!==ws?!1:i.encoding===Ft||i.encoding===xr||i.encoding===Vl}function bw(){const i=[],e=[],t=[];let n=ti;for(let r=0;r<tf;r++){const s=Math.pow(2,n);e.push(s);let o=1/s;r>ti-cr?o=ef[r-ti+cr-1]:r==0&&(o=0),t.push(o);const a=1/(s-1),l=-a/2,c=1+a/2,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,p=2,v=1,x=new Float32Array(f*d*u),g=new Float32Array(p*d*u),m=new Float32Array(v*d*u);for(let T=0;T<u;T++){const E=T%3*2/3-1,y=T>2?0:-1,P=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];x.set(P,f*d*T),g.set(h,p*d*T);const D=[T,T,T,T,T,T];m.set(D,v*d*T)}const S=new Ne;S.setAttribute("position",new Be(x,f)),S.setAttribute("uv",new Be(g,p)),S.setAttribute("faceIndex",new Be(m,v)),i.push(S),n>cr&&n--}return{_lodPlanes:i,_sizeLods:e,_sigmas:t}}function su(i){const e=new on(3*hn,3*hn,i);return e.texture.mapping=Oo,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function so(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Sw(i){const e=new Float32Array(i),t=new M(0,1,0);return new Xo({name:"SphericalGaussianBlur",defines:{n:i},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t},inputEncoding:{value:pn[Ft]},outputEncoding:{value:pn[Ft]}},vertexShader:dc(),fragmentShader:`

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

			${fc()}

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ou(){const i=new $(1,1);return new Xo({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:i},inputEncoding:{value:pn[Ft]},outputEncoding:{value:pn[Ft]}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform vec2 texelSize;

			${fc()}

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function au(){return new Xo({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:pn[Ft]},outputEncoding:{value:pn[Ft]}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			${fc()}

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;
				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function fc(){return`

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
	`}jt.create=function(i,e){return console.log("THREE.Curve.create() has been deprecated"),i.prototype=Object.create(jt.prototype),i.prototype.constructor=i,i.prototype.getPoint=e,i};bl.prototype.fromPoints=function(i){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(i)};xw.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};vw.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};li.prototype.extractUrlBase=function(i){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),J_.extractUrlBase(i)};li.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};Zt.prototype.center=function(i){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(i)};Zt.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Zt.prototype.isIntersectionBox=function(i){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};Zt.prototype.isIntersectionSphere=function(i){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(i)};Zt.prototype.size=function(i){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(i)};wr.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Go.prototype.setFromMatrix=function(i){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(i)};gt.prototype.flattenToArrayOffset=function(i,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(i,e)};gt.prototype.multiplyVector3=function(i){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),i.applyMatrix3(this)};gt.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};gt.prototype.applyToBufferAttribute=function(i){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),i.applyMatrix3(this)};gt.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};gt.prototype.getInverse=function(i){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(i).invert()};he.prototype.extractPosition=function(i){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(i)};he.prototype.flattenToArrayOffset=function(i,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(i,e)};he.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new M().setFromMatrixColumn(this,3)};he.prototype.setRotationFromQuaternion=function(i){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(i)};he.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};he.prototype.multiplyVector3=function(i){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};he.prototype.multiplyVector4=function(i){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};he.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};he.prototype.rotateAxis=function(i){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),i.transformDirection(this)};he.prototype.crossVector=function(i){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};he.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};he.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};he.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};he.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};he.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};he.prototype.applyToBufferAttribute=function(i){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};he.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};he.prototype.makeFrustum=function(i,e,t,n,r,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(i,e,n,t,r,s)};he.prototype.getInverse=function(i){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(i).invert()};un.prototype.isIntersectionLine=function(i){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(i)};rt.prototype.multiplyVector3=function(i){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),i.applyQuaternion(this)};rt.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};Mr.prototype.isIntersectionBox=function(i){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};Mr.prototype.isIntersectionPlane=function(i){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(i)};Mr.prototype.isIntersectionSphere=function(i){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(i)};at.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};at.prototype.barycoordFromPoint=function(i,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(i,e)};at.prototype.midpoint=function(i){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(i)};at.prototypenormal=function(i){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(i)};at.prototype.plane=function(i){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(i)};at.barycoordFromPoint=function(i,e,t,n,r){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),at.getBarycoord(i,e,t,n,r)};at.normal=function(i,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),at.getNormal(i,e,t,n)};ac.prototype.extractAllPoints=function(i){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(i)};ac.prototype.extrude=function(i){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new qo(this,i)};ac.prototype.makeGeometry=function(i){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new p_(this,i)};$.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};$.prototype.distanceToManhattan=function(i){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(i)};$.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};M.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};M.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};M.prototype.getPositionFromMatrix=function(i){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(i)};M.prototype.getScaleFromMatrix=function(i){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(i)};M.prototype.getColumnFromMatrix=function(i,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,i)};M.prototype.applyProjection=function(i){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(i)};M.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};M.prototype.distanceToManhattan=function(i){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(i)};M.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Ve.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};Ve.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Fe.prototype.getChildByName=function(i){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(i)};Fe.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};Fe.prototype.translate=function(i,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,i)};Fe.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};Fe.prototype.applyMatrix=function(i){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(i)};Object.defineProperties(Fe.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(i){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=i}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});et.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(et.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),hd},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});$l.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};Et.prototype.setLens=function(i,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(i)};Object.defineProperties(gn.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(i){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=i}},shadowCameraLeft:{set:function(i){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=i}},shadowCameraRight:{set:function(i){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=i}},shadowCameraTop:{set:function(i){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=i}},shadowCameraBottom:{set:function(i){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=i}},shadowCameraNear:{set:function(i){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=i}},shadowCameraFar:{set:function(i){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=i}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(i){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=i}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(i){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=i}},shadowMapHeight:{set:function(i){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=i}}});Object.defineProperties(Be.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===cs},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(cs)}}});Be.prototype.setDynamic=function(i){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(i===!0?cs:ls),this};Be.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},Be.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Ne.prototype.addIndex=function(i){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(i)};Ne.prototype.addAttribute=function(i,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(i,new Be(arguments[1],arguments[2]))):i==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(i,e)};Ne.prototype.addDrawCall=function(i,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(i,e)};Ne.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};Ne.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};Ne.prototype.removeAttribute=function(i){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(i)};Ne.prototype.applyMatrix=function(i){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(i)};Object.defineProperties(Ne.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});ai.prototype.setDynamic=function(i){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(i===!0?cs:ls),this};ai.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};qo.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};qo.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};qo.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};Sr.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Object.defineProperties(ft.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new ce}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(i){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=i===rd}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(i){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=i}}});Object.defineProperties(Gt.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(i){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=i}}});qe.prototype.clearTarget=function(i,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(i),this.clear(e,t,n)};qe.prototype.animate=function(i){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(i)};qe.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};qe.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};qe.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};qe.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};qe.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};qe.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};qe.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};qe.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};qe.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};qe.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};qe.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};qe.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};qe.prototype.enableScissorTest=function(i){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(i)};qe.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};qe.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};qe.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};qe.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};qe.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};qe.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};qe.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};qe.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};qe.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};qe.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(qe.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(i){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=i}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(i){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=i}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(i){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=i===!0?xr:Ft}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(Fd.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(on.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(i){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=i}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(i){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=i}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(i){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=i}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(i){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=i}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(i){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=i}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(i){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=i}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(i){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=i}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(i){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=i}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(i){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=i}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(i){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=i}}});nw.prototype.load=function(i){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return new K_().load(i,function(n){e.setBuffer(n)}),this};Zl.prototype.updateCubeMap=function(i,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(i,e)};Zl.prototype.clear=function(i,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(i,e,t,n)};_r.crossOrigin=void 0;_r.loadTexture=function(i,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const r=new N_;r.setCrossOrigin(this.crossOrigin);const s=r.load(i,t,void 0,n);return e&&(s.mapping=e),s};_r.loadTextureCube=function(i,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const r=new F_;r.setCrossOrigin(this.crossOrigin);const s=r.load(i,t,void 0,n);return e&&(s.mapping=e),s};_r.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};_r.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:id}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=id);const vt=Math.PI*2,Vt=[-1,1],A=(i=0,e=0,t=0)=>new M(i,e,t),Li=(i,{x:e,y:t,z:n})=>A(i*e,t,n);function Tw(i,e){const t=Math.sqrt(1-i*i);return A(t*Math.cos(e),i,t*Math.sin(e))}const ht=(i,e,t)=>Math.max(e,Math.min(t,i)),Ye=(i,e,t)=>i+(e-i)*t,Es=i=>{const e=ht(i,0,1);return e*e*(3-2*e)},J=(i,e,t)=>Es((t-i)/(e-i)),ze=(i,e)=>Math.exp(-((i/e)**2)),Bt=(i,e)=>1-Math.exp(-e*i),nf=i=>Math.atan2(Math.sin(i),Math.cos(i));class Rt{constructor(e=0){fi(this,"rate",0);this.value=e}follow(e,t,n){const r=t*4,s=this.value-e,o=(this.rate+r*s)*n,a=Math.exp(-r*n);return this.rate=(this.rate-r*o)*a,this.value=e+(s+o)*a}}class Ew{constructor(e){fi(this,"axes");this.value=e,this.axes=[new Rt(e.x),new Rt(e.y),new Rt(e.z)]}follow(e,t,n){const[r,s,o]=this.axes;return this.value.set(r.follow(e.x,t,n),s.follow(e.y,t,n),o.follow(e.z,t,n))}}const rf=i=>Object.fromEntries(Object.entries(i).flatMap(([e,t])=>t?[[e,""]]:[])),sf=matchMedia("(prefers-reduced-motion: reduce)").matches;function of(i){const{h:e,s:t,l:n}=new ce(i).getHSL({h:0,s:0,l:0});return{hue:e>.75?e-1:e,sat:t,light:n}}const Aw=(i,e,t)=>({hue:Ye(i.hue,e.hue,t),sat:Ye(i.sat,e.sat,t),light:Ye(i.light,e.light,t)});function Jt(i){let e=i;const t=()=>(e=e*16807%2147483647,(e-1)/2147483646),n=(s,o)=>s+(o-s)*t();return{rnd:t,rr:n,dir:()=>Tw(n(-1,1),t()*vt),pick:s=>s[Math.floor(t()*s.length)]}}const Lw="iridescent",Cw=["iridescent","natural"],lu=new URLSearchParams(location.search).get("finish")??"",pr=(Cw.includes(lu)?lu:Lw)==="iridescent",Tt=(i,e,t,n=.15)=>pr?{hue:i,sat:.85,light:e,glow:1}:{...of(t),glow:n},Qe=i=>({...of(i),glow:0}),Ge=(i,e,t)=>({...Aw(i,e,t),glow:Ye(i.glow,e.glow,t)}),oo=(i,e)=>({...i,sat:Ye(i.sat,.3,e),light:Ye(i.light,.88,e),glow:Ye(i.glow,i.glow*.35,e)}),ps=(i,e)=>({...i,light:i.light*e});class af{static computeTangents(e){e.computeTangents(),console.warn("THREE.BufferGeometryUtils: .computeTangents() has been removed. Use BufferGeometry.computeTangents() instead.")}static mergeBufferGeometries(e,t=!1){const n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),o={},a={},l=e[0].morphTargetsRelative,c=new Ne;let h=0;for(let u=0;u<e.length;++u){const d=e[u];let f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.attributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(c.userData.mergedUserData=c.userData.mergedUserData||[],c.userData.mergedUserData.push(d.userData),t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,p,u),h+=p}}if(n){let u=0;const d=[];for(let f=0;f<e.length;++f){const p=e[f].index;for(let v=0;v<p.count;++v)d.push(p.getX(v)+u);u+=e[f].attributes.position.count}c.setIndex(d)}for(const u in o){const d=this.mergeBufferAttributes(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);const v=this.mergeBufferAttributes(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}static mergeBufferAttributes(e){let t,n,r,s=0;for(let l=0;l<e.length;++l){const c=e[l];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;s+=c.array.length}const o=new t(s);let a=0;for(let l=0;l<e.length;++l)o.set(e[l].array,a),a+=e[l].array.length;return new Be(o,n,r)}static interleaveAttributes(e){let t,n=0,r=0;for(let h=0,u=e.length;h<u;++h){const d=e[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;n+=d.array.length,r+=d.itemSize}const s=new ai(new t(n),r);let o=0;const a=[],l=["getX","getY","getZ","getW"],c=["setX","setY","setZ","setW"];for(let h=0,u=e.length;h<u;h++){const d=e[h],f=d.itemSize,p=d.count,v=new dr(s,f,o,d.normalized);a.push(v),o+=f;for(let x=0;x<p;x++)for(let g=0;g<f;g++)v[c[g]](x,d[l[g]](x))}return a}static estimateBytesUsed(e){let t=0;for(const r in e.attributes){const s=e.getAttribute(r);t+=s.count*s.itemSize*s.array.BYTES_PER_ELEMENT}const n=e.getIndex();return t+=n?n.count*n.itemSize*n.array.BYTES_PER_ELEMENT:0,t}static mergeVertices(e,t=1e-4){t=Math.max(t,Number.EPSILON);const n={},r=e.getIndex(),s=e.getAttribute("position"),o=r?r.count:s.count;let a=0;const l=Object.keys(e.attributes),c={},h={},u=[],d=["getX","getY","getZ","getW"];for(let x=0,g=l.length;x<g;x++){const m=l[x];c[m]=[];const S=e.morphAttributes[m];S&&(h[m]=new Array(S.length).fill().map(()=>[]))}const f=Math.log10(1/t),p=Math.pow(10,f);for(let x=0;x<o;x++){const g=r?r.getX(x):x;let m="";for(let S=0,T=l.length;S<T;S++){const E=l[S],y=e.getAttribute(E),P=y.itemSize;for(let D=0;D<P;D++)m+=`${~~(y[d[D]](g)*p)},`}if(m in n)u.push(n[m]);else{for(let S=0,T=l.length;S<T;S++){const E=l[S],y=e.getAttribute(E),P=e.morphAttributes[E],D=y.itemSize,N=c[E],O=h[E];for(let G=0;G<D;G++){const U=d[G];if(N.push(y[U](g)),P)for(let L=0,I=P.length;L<I;L++)O[L].push(P[L][U](g))}}n[m]=a,u.push(a),a++}}const v=e.clone();for(let x=0,g=l.length;x<g;x++){const m=l[x],S=e.getAttribute(m),T=new S.array.constructor(c[m]),E=new Be(T,S.itemSize,S.normalized);if(v.setAttribute(m,E),m in h)for(let y=0;y<h[m].length;y++){const P=e.morphAttributes[m][y],D=new P.array.constructor(h[m][y]),N=new Be(D,P.itemSize,P.normalized);v.morphAttributes[m][y]=N}}return v.setIndex(u),v}static toTrianglesDrawMode(e,t){if(t===hd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===ih||t===jm){let n=e.getIndex();if(n===null){const a=[],l=e.getAttribute("position");if(l!==void 0){for(let c=0;c<l.count;c++)a.push(c);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const r=n.count-2,s=[];if(t===ih)for(let a=1;a<=r;a++)s.push(n.getX(0)),s.push(n.getX(a)),s.push(n.getX(a+1));else for(let a=0;a<r;a++)a%2===0?(s.push(n.getX(a)),s.push(n.getX(a+1)),s.push(n.getX(a+2))):(s.push(n.getX(a+2)),s.push(n.getX(a+1)),s.push(n.getX(a)));s.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}static computeMorphedAttributes(e){if(e.geometry.isBufferGeometry!==!0)return console.error("THREE.BufferGeometryUtils: Geometry is not of type BufferGeometry."),null;const t=new M,n=new M,r=new M,s=new M,o=new M,a=new M,l=new M,c=new M,h=new M;function u(ie,ge,ve,H,Oe,Ce,me,fe,Se){t.fromBufferAttribute(ve,Ce),n.fromBufferAttribute(ve,me),r.fromBufferAttribute(ve,fe);const Ee=ie.morphTargetInfluences;if(ge.morphTargets&&H&&Ee){l.set(0,0,0),c.set(0,0,0),h.set(0,0,0);for(let Ae=0,Y=H.length;Ae<Y;Ae++){const Z=Ee[Ae],ee=H[Ae];Z!==0&&(s.fromBufferAttribute(ee,Ce),o.fromBufferAttribute(ee,me),a.fromBufferAttribute(ee,fe),Oe?(l.addScaledVector(s,Z),c.addScaledVector(o,Z),h.addScaledVector(a,Z)):(l.addScaledVector(s.sub(t),Z),c.addScaledVector(o.sub(n),Z),h.addScaledVector(a.sub(r),Z)))}t.add(l),n.add(c),r.add(h)}ie.isSkinnedMesh&&(ie.boneTransform(Ce,t),ie.boneTransform(me,n),ie.boneTransform(fe,r)),Se[Ce*3+0]=t.x,Se[Ce*3+1]=t.y,Se[Ce*3+2]=t.z,Se[me*3+0]=n.x,Se[me*3+1]=n.y,Se[me*3+2]=n.z,Se[fe*3+0]=r.x,Se[fe*3+1]=r.y,Se[fe*3+2]=r.z}const d=e.geometry,f=e.material;let p,v,x;const g=d.index,m=d.attributes.position,S=d.morphAttributes.position,T=d.morphTargetsRelative,E=d.attributes.normal,y=d.morphAttributes.position,P=d.groups,D=d.drawRange;let N,O,G,U,L,I,F,R;const q=new Float32Array(m.count*m.itemSize),Q=new Float32Array(E.count*E.itemSize);if(g!==null)if(Array.isArray(f))for(N=0,G=P.length;N<G;N++)for(L=P[N],I=f[L.materialIndex],F=Math.max(L.start,D.start),R=Math.min(L.start+L.count,D.start+D.count),O=F,U=R;O<U;O+=3)p=g.getX(O),v=g.getX(O+1),x=g.getX(O+2),u(e,I,m,S,T,p,v,x,q),u(e,I,E,y,T,p,v,x,Q);else for(F=Math.max(0,D.start),R=Math.min(g.count,D.start+D.count),N=F,G=R;N<G;N+=3)p=g.getX(N),v=g.getX(N+1),x=g.getX(N+2),u(e,f,m,S,T,p,v,x,q),u(e,f,E,y,T,p,v,x,Q);else if(m!==void 0)if(Array.isArray(f))for(N=0,G=P.length;N<G;N++)for(L=P[N],I=f[L.materialIndex],F=Math.max(L.start,D.start),R=Math.min(L.start+L.count,D.start+D.count),O=F,U=R;O<U;O+=3)p=O,v=O+1,x=O+2,u(e,I,m,S,T,p,v,x,q),u(e,I,E,y,T,p,v,x,Q);else for(F=Math.max(0,D.start),R=Math.min(m.count,D.start+D.count),N=F,G=R;N<G;N+=3)p=N,v=N+1,x=N+2,u(e,f,m,S,T,p,v,x,q),u(e,f,E,y,T,p,v,x,Q);const j=new We(q,3),le=new We(Q,3);return{positionAttribute:m,normalAttribute:E,morphedPositionAttribute:j,morphedNormalAttribute:le}}}function Pi(i,e,t,{closed:n=!1}={}){const r=n?e:e+1,s=new Float32Array((i+1)*r*3),o=new Float32Array((i+1)*r*2),a=[];for(let c=0;c<=i;c++)for(let h=0;h<r;h++){const u=c*r+h;t(c/i,h/e).toArray(s,u*3),o.set([c/i,h/e],u*2)}for(let c=0;c<i;c++)for(let h=0;h<e;h++){const u=c*r+h,d=c*r+(h+1)%r;a.push(u,u+r,d,u+r,d+r,d)}const l=new Ne;return l.setAttribute("position",new Be(s,3)),n||l.setAttribute("uv",new Be(o,2)),l.setIndex(a),l.computeVertexNormals(),n&&[0,i].forEach(c=>Rw(l,c*r,r)),l}function Rw(i,e,t){const{position:n,normal:r}=i.attributes,s=A().fromBufferAttribute(n,e),o=A();for(let a=e;a<e+t;a++){if(A().fromBufferAttribute(n,a).distanceTo(s)>1e-6)return;o.add(A().fromBufferAttribute(r,a))}o.normalize();for(let a=e;a<e+t;a++)r.setXYZ(a,o.x,o.y,o.z)}const $o=(i,{rings:e=24,sides:t=18,section:n=()=>1}={})=>Pi(e,t,(r,s)=>{const o=s*vt,{x:a,y:l=0,z:c=0,tall:h,wide:u}=i(r),d=n(o,r);return A(a,l+h*d*Math.cos(o),c-u*d*Math.sin(o))},{closed:!0});function Bn(i,e,{rings:t=32,sides:n=12,section:r=()=>1}={}){const{normals:s,binormals:o}=i.computeFrenetFrames(t,!1),a=i.getSpacedPoints(t);return Pi(t,n,(l,c)=>{const h=Math.round(l*t),u=c*vt,d=e(l)*r(u,l);return a[h].clone().addScaledVector(s[h],Math.cos(u)*d).addScaledVector(o[h],-Math.sin(u)*d)},{closed:!0})}const _n=(i,e=.05,t=e)=>n=>{const r=n<e?1-n/e:n>1-t?1-(1-n)/t:0;return i(n)*Math.sqrt(Math.max(0,1-r*r))},_o=(i,e,t,n,r,s)=>({x:o,y:a,z:l})=>{const c=(o-i)/n,h=(a-e)/r,u=(l-t)/s,d=Math.hypot(c,h,u);return d*(d-1)/Math.max(Math.hypot(c/n,h/r,u/s),1e-6)};function cu(i,...e){return e.reduce((t,n)=>{const r=ht(.5+.5*(n-t)/i,0,1);return n+(t-n)*r-i*r*(1-r)})}function lf(i,{centre:e,reach:t,rings:n,sides:r}){const s=A();return Pi(n,r,(o,a)=>{const l=o*Math.PI,c=a*vt,h=A(Math.sin(l)*Math.cos(c),Math.sin(l)*Math.sin(c),Math.cos(l));let u=t;for(let d=0;d<48;d++){const f=i(s.copy(e).addScaledVector(h,u));if(f<2e-4)break;u-=f*.8}return h.multiplyScalar(u).add(e)},{closed:!0})}function Pw(i,e){const{position:t}=i.attributes,n=A();for(let r=0;r<t.count;r++)e(n.fromBufferAttribute(t,r)),t.setXYZ(r,n.x,n.y,n.z);return i.computeVertexNormals(),i}function pc(i,e,{rnd:t},n=()=>!0){const{position:r,normal:s}=i.attributes,o=i.index,a=(d,f)=>A().fromBufferAttribute(d,o.getX(f)),l=new at,c=[];let h=0;for(let d=0;d<o.count;d+=3)l.set(a(r,d),a(r,d+1),a(r,d+2)),c.push(h+=l.getArea());const u=[];for(let d=0;u.length<e&&d<e*20;d++){const f=t()*h;let p=0,v=c.length-1;for(;p<v;){const y=p+v>>1;c[y]<f?p=y+1:v=y}const x=Math.sqrt(t()),g=t(),m=[1-x,x*(1-g),x*g],S=y=>m.reduce((P,D,N)=>P.addScaledVector(a(y,p*3+N),D),A()),T=S(r),E=S(s).normalize();n(T,E)&&u.push({point:T,normal:E})}return u}const Dw={hue:0,sat:0,light:.5,glow:0,rough:.5,coat:0,open:1,relief:1};function Iw(i,e,t={}){const{position:n,normal:r,uv:s}=i.attributes,o=new Uint8Array(n.count*4),a=new Uint8Array(n.count*4),l=A(),c=A(),h=new $,u=d=>d.map(f=>ht(f,0,1)*255);for(let d=0;d<n.count;d++){s&&h.fromBufferAttribute(s,d);const f=typeof e=="function"?e(l.fromBufferAttribute(n,d),c.fromBufferAttribute(r,d),h):e,p={...Dw,...t,...f};o.set(u([(p.hue+.5)/2,p.sat,p.light,p.glow]),d*4),a.set(u([p.rough,p.coat,p.open,p.relief]),d*4)}return i.setAttribute("aColour",new Be(o,4,!0)),i.setAttribute("aFinish",new Be(a,4,!0)),i}class Wt{constructor(e={}){fi(this,"pieces",[]);this.base=e}add(e,t={},n){return Iw(e,t,this.base),e.deleteAttribute("uv"),n instanceof he?e.applyMatrix4(n):n&&e.translate(n.x,n.y,n.z),this.pieces.push(e),this}join(e,t){return this.pieces.push(e.geometry().translate(t.x,t.y,t.z)),this}geometry(){return af.mergeBufferGeometries(this.pieces)}build(e,t){return Qo(this.geometry(),t,e)}}function Qo(i,e,t){const n=new et(i,e);return n.castShadow=n.receiveShadow=!0,t.add(n),n}function vn(i,e=A()){const t=new rr;return t.position.copy(e),i.add(t),t}const Yt=(i,e=i,t=i,n=16,r=20)=>lf(_o(0,0,0,i,e,t),{centre:A(),reach:Math.max(i,e,t)*1.01,rings:n,sides:r}),mc=(i,e)=>new he().compose(i,new rt().setFromUnitVectors(A(0,0,1),e.clone().normalize()),A(1,1,1));function Fw(i,e,t,n,r){const s=new Ud(i,e,t.length);return t.forEach((o,a)=>s.setMatrixAt(a,o)),r==null||r.forEach((o,a)=>s.setColorAt(a,o)),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,n.add(s),s}const[ao,hu,Za]=[A(),A(),A()],Nw=new he;function cf(i,e,t){return ao.subVectors(e,i).normalize(),Za.crossVectors(ao,t).normalize(),hu.crossVectors(Za,ao),Nw.makeBasis(ao,hu,Za)}function hf(i,e,t,n){i.quaternion.setFromRotationMatrix(cf(e,t,n)),i.position.copy(e)}const zw=(i,e,t=A(0,1,0))=>cf(i,e,t).clone().setPosition(i),gc=["lowest","low","medium","high","ultra"],Bw=gc.indexOf("medium"),uf=gc.indexOf("high"),df=[{pixels:5e5,hair:.25,shadow:1024,glow:!1},{pixels:9e5,hair:.4,shadow:1024,glow:!1},{pixels:15e5,hair:.65,shadow:1024,glow:!0},{pixels:2e6,hair:1,shadow:1536,glow:!0},{pixels:32e5,hair:1,shadow:2048,glow:!0}],Ow=2500,Uw=1500,kw=250,Hw=1e3/48,Gw=1e3/56;function Vw(){const{deviceMemory:i=8}=navigator;return i<=4||navigator.hardwareConcurrency<=4||matchMedia("(pointer: coarse)").matches?Bw:uf}const Sl=gc.indexOf(new URLSearchParams(location.search).get("quality")??"");let jn=Sl>=0?Sl:Vw();const ff=[];function Ko(i){ff.push(i),i(df[jn])}function Ja(i){jn=i,ff.forEach(e=>e(df[jn]))}let pf=Sl<0,uu=Ow,lo=0,$a=0,co=0,ho=0,du=6,Hr=null;function Ww(i){if(!(!pf||i>kw)){if(uu>0){uu-=i;return}lo+=i,$a++,!(lo<Uw)&&(qw(lo/$a),lo=$a=0)}}function qw(i){co=i>Hw?co+1:0,ho=i<Gw?ho+1:0,co>=2?(co=0,jn>0?(Hr??(Hr={level:jn,ms:i}),du*=2,Ja(jn-1)):Hr&&i>Hr.ms*.9&&(pf=!1,Ja(Hr.level))):ho>=du&&jn<uf&&(ho=0,Hr=null,Ja(jn+1))}const Ci=document.getElementById("c"),Ke=new qe({canvas:Ci,depth:!1,stencil:!1,powerPreference:"high-performance"});Ke.outputEncoding=xr;Ke.toneMapping=ad;Ke.toneMappingExposure=1.05;Ke.shadowMap.enabled=!0;Ke.shadowMap.type=Ol;const Xw=Math.min(4,Ke.capabilities.getMaxAnisotropy()),yt=new Sr,mr={color:new ce(658974),density:.03};yt.fog=new Vo(mr.color.getHex(),mr.density);const $n=new Et(42,1,.05,260),si={value:0},ea={value:.001},Yw=2,fu={tall:42,wide:44},pu=i=>Math.tan(i*Math.PI/360);let mf=1/0;function gf(){const i=Math.sqrt(mf/(innerWidth*innerHeight));Ke.setPixelRatio(Math.min(devicePixelRatio,Yw,i)),Ke.setSize(innerWidth,innerHeight),$n.aspect=innerWidth/innerHeight;const e=Math.max(pu(fu.tall),pu(fu.wide)/$n.aspect);$n.fov=Math.atan(e)*360/Math.PI,$n.updateProjectionMatrix(),ea.value=2*e/Ke.domElement.height}Ko(i=>{mf=i.pixels,gf()});addEventListener("resize",gf);const vc=pr?"0.05":"0.0",xc=`
vec3 hueColour(float h, float s, float l) {
  vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return pow(clamp(l + s * (rgb - 0.5) * (1.0 - abs(2.0 * l - 1.0)), 0.0, 1.0), vec3(2.2));
}
`,jw=`
uniform float uTime;
attribute vec4 aColour;
attribute vec4 aFinish;
varying vec3 vShape;
varying vec3 vShapeNormal;
varying mat3 vTurn;
varying vec4 vColour;
varying vec4 vFinish;
`,Zw=`#include <begin_vertex>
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
`,Jw=`
${xc}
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
#ifdef COVER
  uniform float uCover;
#endif
`,$w=`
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
  #ifdef COVER
    // Silk goes on in bands round the prey, thickening as it is wound.
    float bands = 0.5 + 0.5 * sin(vShape.z * 21.0 + 5.0 * vShape.x + 3.0 * vShape.y);
    if (uCover < 0.999 && 0.45 * bands + 0.55 * extra.x > uCover * 1.25 - 0.1) discard;
  #endif
  }
#endif
#ifdef IRIDESCENT
  float facing = saturate(abs(dot(normal, normalize(vViewPosition))));
  hue += vColour.a * (uTime * ${vc} + (mottle - 0.5) * 0.08 + (1.0 - facing) * 0.32);
#endif
  vec3 own = hueColour(hue, vColour.y, light);
#ifdef IRIDESCENT
  metalnessFactor = 0.6 * vColour.a;
  totalEmissiveRadiance += own * 0.08 * vColour.a * open * pow(1.0 - facing, 1.5);
#endif
  diffuseColor.rgb *= own * (0.35 + 0.65 * open) * (0.6 + 0.8 * mottle);
  roughnessFactor = clamp(roughnessFactor + (mottle - 0.5) * 0.2 + (1.0 - open) * 0.2, 0.04, 1.0);`,Qw=`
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
#endif`;function Lr(i={}){var n,r,s;const e=new tc({metalness:0,envMapIntensity:i.env??1.1,side:i.side??_s,skinning:!!i.skinning});Object.assign(e.defines,rf({RELIEF:i.relief,COVER:i.cover,IRIDESCENT:pr}));const t={uTime:si,uRelief:{value:((n=i.relief)==null?void 0:n.texture)??null},uReliefScale:{value:new $((r=i.relief)==null?void 0:r.scale,(s=i.relief)==null?void 0:s.strength)},uCover:i.cover??{value:1}};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=jw+o.vertexShader.replace("#include <begin_vertex>",Zw+(i.move??"")),o.fragmentShader=Jw+o.fragmentShader.replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>"+$w).replace("#include <aomap_fragment>",Qw)},e.customProgramCacheKey=()=>"surface"+(i.move??""),e}const{rnd:Kw,rr:Pn}=Jt(6123);function eM(){const[i,e]=[Qe(1454106),Qe(5208630)],t=new Wt({rough:.55,coat:.25,relief:0});return t.add(Pi(12,4,(n,r)=>{const s=2*r-1;return A(s*.036*(1-n**2.2)+5e-4,n-.1*n**3,.24*n**2.4+.012*Math.abs(s)*(1-n))}),(n,r,{x:s,y:o})=>({...i,hue:Ye(i.hue,e.hue,s),light:Ye(i.light,e.light,s)*(1-.3*J(.12,0,Math.abs(o-.5))),open:J(-.1,.5,s)})),t.geometry()}const tM=340,vf=Array.from({length:tM},()=>{const i=new rt().setFromEuler(new oi(Pn(-.1,.1),Pn(0,6.3),Pn(-.1,.1))),e=Pn(6.7,9.5),t=Pn(.7,1.5);return new he().compose(A(Pn(-9,9),-12,Pn(-6,2.2)),i,A(t,e,Pn(2.5,6)))}),nM=vf.map(()=>new ce().setHSL(Pn(.2,.32),.35,.5).lerp(new ce(1,1,1),.35+.3*Kw()));Fw(eM(),Lr({side:xn,move:"transformed.xz += position.y * position.y * 0.045 * sin(uTime * vec2(1.3, 1.7) + instanceMatrix[3].x * 0.6 + instanceMatrix[3].z);"}),vf,yt,nM).castShadow=!1;function iM(i,e,t){let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t+1,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const Tl=(i,e,t)=>new Float32Array(i*e).map((n,r)=>iM(r%i,Math.floor(r/i),t));function rM(i,e,t){const n=Tl(i,e,t);return(r,s)=>{const o=(r-Math.floor(r))*i,a=(s-Math.floor(s))*e,l=Math.min(i-1,o|0),c=Math.min(e-1,a|0),h=o-l,u=a-c,d=h*h*(3-2*h),f=u*u*(3-2*u),p=l+1===i?0:l+1,v=c*i,x=(c+1===e?0:c+1)*i,g=n[v+l]+(n[v+p]-n[v+l])*d,m=n[x+l]+(n[x+p]-n[x+l])*d;return g+(m-g)*f}}function At(i,e,t,n=0){const r=Array.from({length:t},(o,a)=>rM(i<<a,e<<a,n+a)),s=2-2**(1-t);return(o,a)=>{let l=0,c=1;for(const h of r)l+=c*h(o,a),c*=.5;return l/s}}const uo=.15,mu=.7;function ms(i,e,t=0){const n=Tl(i,e,t),r=Tl(i,e,t+57);let s=0,o=0;const a=(c,h,u,d)=>{const f=(d+e)%e*i+(u+i)%i,p=u+uo+mu*n[f]-c,v=d+uo+mu*r[f]-h,x=p*p+v*v;x<s?(o=s,s=x):x<o&&(o=x)},l=(c,h,u)=>{const d=(c-Math.floor(c))*i,f=(h-Math.floor(h))*e,p=d|0,v=f|0;s=o=81,a(d,f,p,v);for(let x=-1;x<=1;x++){const g=x===0?0:uo+(x<0?f-v:v+1-f);for(let m=-1;m<=1;m++){if(m===0&&x===0)continue;const S=m===0?0:uo+(m<0?d-p:p+1-d);S*S+g*g<(u?o:s)&&a(d,f,p+m,v+x)}}};return{near:(c,h)=>(l(c,h,!1),Math.sqrt(s)),border:(c,h)=>(l(c,h,!0),Math.sqrt(o)-Math.sqrt(s))}}const dt=512;function sM(i){const e=new Uint8Array(dt*dt*4);for(let n=0;n<dt*dt;n++){const r=i(n);for(let s=0;s<4;s++)e[n*4+s]=ht(r[s],0,1)*255+.5}const t=new Ho(e,dt,dt,It);return t.wrapS=t.wrapT=os,t.minFilter=Uo,t.magFilter=Ut,t.generateMipmaps=!0,t.anisotropy=Xw,t.needsUpdate=!0,t}function gu(i){const e=new Float32Array(dt*dt);for(let t=0,n=0;t<dt;t++)for(let r=0;r<dt;r++,n++)e[n]=i((r+.5)/dt,(t+.5)/dt);return e}function yc(i,e,t,n,r){const s=gu(i),o=gu(r);return sM(a=>{const l=a%dt,c=a-l,h=(s[c+(l+1)%dt]-s[c+(l+dt-1)%dt])*e,u=(s[(a+dt)%s.length]-s[(a-dt+s.length)%s.length])*e,d=1/Math.hypot(h,u,1);return[.5-h*d*.5,.5-u*d*.5,t(s[a],o[a]),n(s[a],o[a])]})}function oM(){const i=At(5,5,3,14),e=ms(26,26,3),t=ms(72,72,8);return yc((r,s)=>{const o=1-(e.near(r,s)/.42)**2,a=1-(t.near(r,s)/.5)**2;return .34+.2*i(r,s)+.4*Math.sqrt(Math.max(0,o))+.14*Math.max(0,a)},1.5,r=>r,(r,s)=>s,At(4,4,3,21))}const aM={texture:oM(),scale:1.9,strength:.5};function lM(){const i=ms(110,110,71),e=ms(23,23,72),t=At(9,9,4,73);return yc((r,s)=>.3+.35*Es(1-i.near(r,s)*1.25)+.5*t(r,s)-.4*J(.2,.06,e.near(r,s)),1.2,r=>.45+.6*r,(r,s)=>s,At(170,170,2,74))}const _c={texture:lM(),scale:1.4,strength:.7};function cM(){const i=[{fibres:At(4,74,2,81),slant:1},{fibres:At(4,61,2,82),slant:-1},{fibres:At(3,90,2,83),slant:2}];return yc((t,n)=>Math.max(...i.map(({fibres:r,slant:s})=>r(t,n+s*t))),1.5,t=>J(.35,.95,t),t=>t,At(4,4,2,84))}const hM={texture:cM(),scale:1.6,strength:.8},{rnd:xf,rr:bi,dir:uM}=Jt(7321),As=[{thick:.115,points:[A(-9,4.6,-1.2),A(-5.5,3.8,-.4),A(-3.4,3.62,-.02),A(-.5,4.4,0),A(2.5,4.5,-.2),A(6,5.2,-1)]},{thick:.1,points:[A(8,-6,-.8),A(5.8,-2.5,-.3),A(4.5,-.6,0),A(4.55,2.3,0),A(5,6,-.5)]},{thick:.085,points:[A(-8,-7,-1),A(-5.3,-4,-.05),A(-4.68,-1,0),A(-5.5,1.5,-.4),A(-5.9,2.4,-.7)]}].map(({thick:i,points:e})=>({thick:i,curve:new Ar(e)})),or={deep:Qe(1905420),ridge:Qe(7033402),lichen:Qe(9412476),moss:Qe(4020770)},fo=40,dM=At(19,9,4,31),fM=At(3,5,4,32);function pM(i,{thick:e,curve:t}){const n=Math.round(t.getLength()*20),r=Array.from({length:9},(c,h)=>(h+bi(.3,.7))/9),s=(c,h)=>dM(c/vt,h*2),a=Bn(t,c=>e*(1.12-.35*c)*(1+r.reduce((h,u)=>h+.28*ze(c-u,.008),0)),{rings:n,sides:fo,section:(c,h)=>.8+.42*s(c,h)});let l=0;i.add(a,(c,h)=>{const[u,d]=[Math.floor(l/fo)/n,l%fo/fo*vt];l++;const f=J(.34,.62,s(d,u)),p=fM(d/vt,u*1.7),v=Ge(or.deep,or.ridge,f),x=Ge(v,or.lichen,.85*J(.56,.62,p));return{...Ge(x,or.moss,J(.2,.75,h.y)*J(.55,.42,p)),rough:.85,open:.45+.55*f}})}const po={green:Qe(3103522),young:Qe(6192938),vein:Qe(9413717),rust:Qe(7027226)},mM=7,gM=At(4,4,3,33);function vM(i,e,t){const[n,r,s]=[bi(.1,.32),bi(.12,.35),xf()],o=(l,c)=>{const h=(l-.3*c)*mM;return ze(h-Math.round(h),.1)*J(1,.75,c)*J(.02,.1,l)},a=Pi(72,28,(l,c)=>{const h=2*c-1,u=Math.abs(h),d=1+.09*(1-l*17%1)*J(.02,.1,l)*u**3,f=.33*Math.sin(Math.PI*l**.8)**.8*d,p=r*f*u**1.4-.014*o(l,u)-.02*ze(h,.07)+.02*Math.sin(l*13+s*9)*u**2;return A(l,p-n*l*l,h*f)});i.add(a,(l,c,{x:h,y:u})=>{const d=Math.abs(2*u-1),f=Math.max(.9*ze(d,.035),.55*o(h,d)),p=Ge(Ge(po.green,po.young,t),po.rust,J(.6,.72,gM(h,u+s))*(.3+.7*J(.4,1,d)));return{...Ge(p,po.vein,f),rough:.42,coat:.55,relief:.35,open:.8+.2*f}},e)}function wc(i,e,{curve:t},n,r,s){for(let o=0;o<s;o++){const a=Ye(n,r,(o+bi(.1,.9))/s),l=t.getPointAt(a),c=t.getTangentAt(a).cross(A(0,0,1)).normalize().multiplyScalar(Vt[o%2]).add(uM().multiplyScalar(.45));c.z=c.z*.5-.25,c.normalize();const h=l.clone().addScaledVector(c,bi(.2,.36));e.add(Bn(new Ss(l,l.clone().lerp(h,.5).add(A(0,.04,0)),h),v=>.022*(1-.5*v),{rings:6,sides:7}),{...or.moss,rough:.6});const u=A(bi(-.3,.1),.55,.75).normalize(),d=A().crossVectors(c,u).normalize(),f=bi(.65,1.15),p=new he().makeBasis(c,A().crossVectors(d,c),d).setPosition(h).scale(A(f,f,f));vM(i,p,xf())}}const Cr=new Wt({rough:.8}),ta=new Wt;As.forEach(i=>pM(Cr,i));wc(ta,Cr,As[0],.12,.92,11);wc(ta,Cr,As[1],.25,.95,9);wc(ta,Cr,As[2],.25,1,8);As.forEach(({curve:i,thick:e})=>Cr.add(Yt(e*.85,e*1.5,e*.85,12,14),{...or.ridge,rough:.6},i.getPointAt(1)));Qo(Cr.geometry(),Lr({relief:_c}),yt);Qo(ta.geometry(),Lr({relief:_c,side:xn}),yt);const Mt=[{from:A(-3.4,6.4,6),colour:new ce(.93,.94,1),power:2},{from:A(-6,3.6,-5),colour:pr?new ce(.2,.75,1):new ce(.6,.72,1),power:1.1},{from:A(6,-1.5,-3),colour:pr?new ce(1,.25,.7):new ce(1,.68,.42),power:.8}].map(i=>({...i,towards:i.from.clone().normalize()})),[gs,yf,xM]=Mt,Yr=i=>`vec3(${i.toArray().map(e=>e.toFixed(4)).join()})`,yM=130,_M=`
float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
float hash3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float leaves(vec3 p) { return 0.6 * noise(p) + 0.4 * noise(p * 2.3 + 3.7); }
vec3 gardenAt(vec3 d) {
  float up = d.y;
  vec3 c = mix(vec3(0.02, 0.042, 0.05), vec3(0.045, 0.06, 0.13), smoothstep(-0.5, 0.25, up));
  c = mix(c, vec3(0.02, 0.022, 0.06), smoothstep(0.2, 0.95, up));
  float moon = dot(d, ${Yr(yf.towards)});
  c += vec3(0.1, 0.15, 0.27) * exp((moon - 1.0) * 5.0) + vec3(0.1, 0.14, 0.2) * exp((moon - 1.0) * 40.0);
  // Three layers of foliage, nearer ones darker and blurrier. They thin out towards the sky.
  float gone = 0.32 * smoothstep(-0.1, 0.8, up);
  c = mix(c, vec3(0.028, 0.06, 0.07) + 0.05 * exp((moon - 1.0) * 3.0), 0.75 * smoothstep(0.42 + gone, 0.62 + gone, leaves(d * 7.0)));
  c = mix(c, vec3(0.016, 0.034, 0.045), 0.8 * smoothstep(0.47 + gone, 0.6 + gone, leaves(d * 4.0 + 9.0)));
  for (int i = 0; i < ${yM}; i++) {
    float n = float(i);
    float y = hash(n) * 1.7 - 0.8, turn = hash(n + 200.0) * 6.28318;
    vec3 at = vec3(sqrt(1.0 - y * y) * vec2(cos(turn), sin(turn)), y).xzy;
    float size = mix(0.018, 0.06, pow(hash(n + 400.0), 2.0));
    float away = acos(clamp(dot(d, at), -1.0, 1.0)) / size;
    if (away > 1.3) continue;
    float pick = hash(n + 600.0);
    vec3 tint = pick < 0.35 ? vec3(0.45, 0.42, 1.0) : pick < 0.6 ? vec3(0.2, 0.75, 0.95) : pick < 0.8 ? vec3(1.0, 0.72, 0.38) : vec3(0.95, 0.4, 0.75);
    // Discs are a little brighter round the rim, and some are half hidden by leaves.
    float disc = smoothstep(1.06, 0.92, away) * (0.62 + 0.38 * smoothstep(0.55, 0.95, away));
    float shown = mix(0.25, 1.0, smoothstep(0.35, 0.6, leaves(d * 9.0 + n)));
    c += tint * disc * shown * mix(0.05, 0.22, hash(n + 800.0));
  }
  return c;
}`,_f=new g_(100,48,32),Qa=new Sr,wM=new Ts(-1,1,1,-1,0,1);function MM(){const i=new on(2048,1024,{depthBuffer:!1});i.texture.wrapS=os;const e=new et(new Jl(2,2),new Gt({depthTest:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv;
${_M}
        void main() {
          float turn = (vUv.x - 0.5) * 6.2831853, rise = (vUv.y - 0.5) * 3.1415927;
          gl_FragColor = vec4(gardenAt(vec3(cos(rise) * cos(turn), sin(rise), cos(rise) * sin(turn))), 1.0);
        }`}));return e.frustumCulled=!1,Qa.add(e),Ke.setRenderTarget(i),Ke.render(Qa,wM),Ke.setRenderTarget(null),Qa.remove(e),e.geometry.dispose(),e.material.dispose(),i.texture}const wf=MM(),Mf=(i,e)=>new Gt({side:ct,depthWrite:!1,uniforms:{uBackdrop:{value:wf}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * ${e?"vec4(mat3(modelViewMatrix) * position, 1.0)":"modelViewMatrix * vec4(position, 1.0)"};
      }`,fragmentShader:`#include <common>
      uniform sampler2D uBackdrop; varying vec3 vDirection;
      vec3 gardenAt(vec3 d) { return texture2D(uBackdrop, equirectUv(d)).rgb; }
      void main() { vec3 d = normalize(vDirection); gl_FragColor = vec4(${i}, 1.0); ${e?"":`
#include <encodings_fragment>
`} }`}),Mc=new et(_f,Mf("gardenAt(d) + (rand(gl_FragCoord.xy) - 0.5) / 160.0",!0));Mc.frustumCulled=!1;Mc.renderOrder=100;yt.add(Mc);function gi(i,e,t,n,r){const s=new he().lookAt(i,A(),A(0,1,0)),[o,a,l]=[A(),A(),A()];s.extractBasis(o,a,l);const c=(h,u)=>`smoothstep(1.3, 0.5, abs(dot(d, ${Yr(h)})) * ${(2*i.length()/u).toFixed(3)} / max(0.05, dot(d, ${Yr(l)})))`;return`${Yr(n.clone().multiplyScalar(r))} * ${c(o,e)} * ${c(a,t)} * step(0.0, dot(d, ${Yr(l)}))`}function bM(){const i=[gi(A(-7,11,11),8,6,gs.colour,3.8),gi(A(11,6,11),5,12,new ce(.7,.8,1),1.9),gi(A(-14,5,-9),8,13,yf.colour,4.2),gi(A(14,-3,-7),7,12,xM.colour,3.4),gi(A(-12,-5,9),7,7,new ce(.55,.45,1),1.6),gi(A(0,18,-2),15,6,new ce(.7,.78,1),2.4),gi(A(0,-14,.01),30,30,new ce(.2,.34,.24),.4)],e=new Sr;e.add(new et(_f,Mf(["3.0 * pow(gardenAt(d), vec3(2.2)) + vec3(0.03, 0.035, 0.05)",...i].join(`
 + `),!1)));const t=new ww(Ke),{texture:n}=t.fromScene(e,.02,.1,160);return t.dispose(),n}yt.environment=bM();const Dt=new $d(gs.colour,gs.power);yt.add(Dt,Dt.target);Dt.castShadow=!0;const jr=3.6;Object.assign(Dt.shadow.camera,{left:-jr,right:jr,top:jr,bottom:-jr,near:1,far:26});Dt.shadow.bias=-5e-4;Dt.shadow.normalBias=.012;Dt.shadow.radius=2;const vu=Dt.shadow;Ko(i=>{var e;Dt.shadow.mapSize.set(i.shadow,i.shadow),(e=vu.map)==null||e.dispose(),vu.map=null});const[bf,Sf]=[A(),A()];new he().lookAt(gs.towards,A(),A(0,1,0)).extractBasis(bf,Sf,A());function SM(i){const e=2*jr/Dt.shadow.mapSize.x;Dt.target.position.copy(i),[bf,Sf].forEach(t=>{const n=i.dot(t);Dt.target.position.addScaledVector(t,Math.round(n/e)*e-n)}),Dt.position.copy(gs.towards).multiplyScalar(12).add(Dt.target.position)}const{rr:Ka,dir:TM,rnd:xu}=Jt(90210),EM=.22,AM=1.2;function LM(i){const e=[],t=[];for(let r=0;r<i;r++)e.push(-1,r/i,0,1,r/i,0);e.push(0,1,0);const n=i*2;for(let r=0;r<i-1;r++){const s=r*2;t.push(s,s+1,s+2,s+1,s+3,s+2)}return t.push(n-2,n-1,n),{position:new We(e,3),index:t}}const CM={uToLight:{value:Mt.map(i=>i.towards)},uLightColour:{value:Mt.map(i=>i.colour.clone().multiplyScalar(i.power))}},RM=`
${xc}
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
attribute vec4 aColour; // hue, saturation, lightness, drift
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
  float hue = aColour.x * 2.0 - 0.5 + aColour.w * (uTime * ${vc} + 0.1 * t);
  vColour = hueColour(hue, aColour.y, aColour.z);
  vFog = -view.z;
  gl_Position = projectionMatrix * view;
}`,PM=`
#include <common>
uniform float uRootShade, uCoat, uShine, uFogDensity;
uniform vec3 uToLight[${Mt.length}];
uniform vec3 uLightColour[${Mt.length}];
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
  vec3 lit = colour * mix(vec3(0.13, 0.13, 0.2), vec3(0.27, 0.27, 0.36), 0.5 + 0.5 * up);
  for (int i = 0; i < ${Mt.length}; i++) {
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
}`;function DM(i,e,t,n={}){const{curl:r=.18,sway:s=.12,segments:o=4,thinFrom:a=6}=n,l=t.length,c=t.map(D=>({hair:D,key:xu()})).sort((D,N)=>D.key-N.key),h=new Float32Array(l*3),u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l*3),p=new Int8Array(l*4),v=new Uint8Array(l*4);c.forEach(({hair:D},N)=>{const O=D.dir.clone().setLength(D.length),G=A().crossVectors(O,TM()).setLength(D.length*r*Ka(.3,1)),{hue:U,sat:L,light:I,glow:F}=D.colour;D.root.toArray(h,N*3),O.toArray(u,N*3),G.toArray(d,N*3),f.set([D.radius*Ka(.75,1.2),xu()*vt,D.joint],N*3),p.set(D.out.clone().normalize().multiplyScalar(127).toArray(),N*4),v.set([(U+.5)/2,L,I*Ka(.82,1.12),F].map(R=>ht(R,0,1)*255),N*4)});const{position:x,index:g}=LM(o),m=new Jo;m.setIndex(g),m.setAttribute("position",x),m.setAttribute("aRoot",new In(h,3)),m.setAttribute("aDir",new In(u,3)),m.setAttribute("aCurl",new In(d,3)),m.setAttribute("aStrand",new In(f,3)),m.setAttribute("aOut",new In(p,4,!0)),m.setAttribute("aColour",new In(v,4,!0));const S={value:1},T=new Gt({vertexShader:RM,fragmentShader:PM,side:xn,alphaToCoverage:!0,uniforms:{...CM,uJoints:{value:i.boneTexture},uJointsSize:{value:i.boneTextureSize},uTime:si,uPixel:ea,uWiden:S,uSway:{value:s},uFogColour:{value:mr.color},uFogDensity:{value:mr.density},uRootShade:{value:n.rootShade??.35},uCoat:{value:n.coat??.7},uShine:{value:n.shine??.12}}});let E=l;Ko(D=>E=m.instanceCount=Math.ceil(l*D.hair));const y=A(),P=new et(m,T);return P.frustumCulled=!1,P.onBeforeRender=(D,N,O)=>{const G=e.getWorldPosition(y).distanceTo(O.position)-AM;m.instanceCount=Math.ceil(E*ht(a/Math.max(G,.01),EM,1)),S.value=Math.min(2.2,Math.sqrt(l/m.instanceCount)),T.uniformsNeedUpdate=!0},yt.add(P),P}function IM(i,e){const t=i.clone(),n=e==="x"?0:2;[t.attributes.position,t.attributes.normal].forEach(({array:s})=>{const o=s;for(let a=n;a<o.length;a+=3)o[a]*=-1});const r=t.index.array;for(let s=0;s<r.length;s+=3)[r[s+1],r[s+2]]=[r[s+2],r[s+1]];return t}const el=(i,e)=>i.clone().setComponent(e==="x"?0:2,e==="x"?-i.x:-i.z),FM=(i,e)=>({...i,root:el(i.root,e),dir:el(i.dir,e),out:el(i.out,e)});function gr({shape:i,hairs:e=[]},t){return{shape:IM(i,t),hairs:e.map(n=>FM(n,t))}}function NM(i){const e=Math.max(4,fg.ceilPowerOfTwo(Math.sqrt(i.bones.length*4))),t=new Float32Array(e*e*4);t.set(i.boneMatrices),i.boneMatrices=t,i.boneTexture=new Ho(t,e,e,It,Nn),i.boneTextureSize=e}class Tf{constructor(){fi(this,"shapes",[]);fi(this,"hairs",[]);fi(this,"joints",[])}attach(e,t){var f;const n=t instanceof Fe?{frame:t,joints:[t],at:()=>0}:t,{frame:r,at:s}=n,o=n.joints.map(p=>this.idOf(p)),a=o.length-1,l=e.shape.clone(),{position:c}=l.attributes,h=new Uint8Array(c.count*4),u=new Uint8Array(c.count*4),d=A();for(let p=0;p<c.count;p++){const v=ht(s(d.fromBufferAttribute(c,p)),0,a),x=Math.min(a,Math.floor(v)),g=Math.round((v-x)*255);h.set([o[x],o[Math.min(a,x+1)]],p*4),u.set([255-g,g],p*4)}return l.setAttribute("skinIndex",new Be(h,4)),l.setAttribute("skinWeight",new Be(u,4,!0)),r.updateWorldMatrix(!0,!1),l.applyMatrix4(r.matrixWorld),this.shapes.push(l),(f=e.hairs)==null||f.forEach(p=>{this.hairs.push({...p,root:p.root.clone().applyMatrix4(r.matrixWorld),dir:p.dir.clone().transformDirection(r.matrixWorld),out:p.out.clone().transformDirection(r.matrixWorld),joint:o[Math.round(ht(s(p.root),0,a))]})}),this}build(e,t,n){this.joints.forEach(a=>a.updateWorldMatrix(!0,!1));const r=new Ql(this.joints);NM(r);const s=new $l(af.mergeBufferGeometries(this.shapes),e);s.bind(r,new he),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,yt.add(s);const o=this.hairs.length?DM(r,t,this.hairs,n):null;return{mesh:s,coat:o}}idOf(e){const t=this.joints.indexOf(e);return t>=0?t:this.joints.push(e)-1}}const El=.36,Po=vn(yt),an=vn(Po),Ef=[{hip:A(.27,-.04,.27),foot:A(1,0,2.3),femur:.86,patella:.32,tibia:.7,metatarsus:.66,tarsus:.27,thick:.069,splay:0},{hip:A(.32,-.04,.1),foot:A(1.95,0,1.2),femur:.8,patella:.3,tibia:.6,metatarsus:.6,tarsus:.25,thick:.067,splay:0},{hip:A(.32,-.04,-.07),foot:A(1.42,0,-.18),femur:.52,patella:.2,tibia:.33,metatarsus:.34,tarsus:.18,thick:.057,splay:0},{hip:A(.27,-.04,-.23),foot:A(1.5,0,-1.66),femur:.8,patella:.28,tibia:.58,metatarsus:.58,tarsus:.23,thick:.065,splay:1.1}],Di=new Tf,Le={carapace:Tt(.62,.3,7030054,.1),carapacePale:Tt(.48,.5,13214321,.2),carapaceDark:Tt(.7,.13,2890255,.05),abdomen:Tt(.56,.35,11104570,.25),folium:Tt(.72,.22,5582874,.12),foliumEdge:Tt(.8,.1,2823691,.1),flank:Tt(.46,.3,9265718,.25),belly:Tt(.74,.14,3022870,.1),leg:Tt(.53,.45,12619605,.25),band:Tt(.74,.17,4860181,.1),membrane:Tt(.66,.2,9397568,.3),jaw:Tt(.42,.3,5911320,.1),sternum:Tt(.76,.16,3678735,.1),dark:Qe(1444872),fang:Qe(2755848),eye:Qe(262918),hair:{...Tt(.6,.72,14205082,0),sat:.3},hairDark:{...Tt(.7,.16,3810324,0),sat:.4}},Af=Jt(5566),{rnd:yu,rr:Zn}=Af,Do=vn(an,A(0,.06,-.5)),na=1.62,Lf=.2,zM=184,BM=232,Cf=ms(38,82,11),_u=At(60,110,2,13),wu=At(7,9,3,12);function ia(i){const e=Math.sqrt(Math.max(0,1-Math.max(0,1-i/.3)**2))*Math.max(0,1-Math.max(0,(i-.34)/.66)**2.1)**.62;return{tall:.5*e,wide:.54*e*(1+.05*ze(i-.3,.12)),y:.2-.17*J(.35,1,i)-.05*J(.3,0,i)}}const OM=[[.24,.3],[.38,.26],[.5,.25],[.62,.26]],Rf=(i,e,t,n)=>Math.hypot((i-t)*na,(e-n)*ia(t).wide),Pf=(i,e)=>OM.reduce((t,[n,r])=>t+ze(Rf(i,e,n,r),.02),0),Df=i=>(.98-.62*J(.2,.95,i))*(1+.13*Math.abs(Math.sin(i*Math.PI*5.5))-.09)*J(.05,.2,i);function If(i,e){const t=(n,r,s,o)=>J(1.15,.85,Math.hypot((i-n)*na/s,(e-r)*ia(n).wide/o));return Math.max(t(.2,0,.085,.03),t(.315,0,.055,.032),t(.26,.13,.026,.045),t(.262,.31,.022,.034),t(.4,0,.032,.02),t(.47,0,.026,.017),t(.54,.1,.017,.024),t(.63,.1,.014,.021),t(.72,.09,.012,.018))}function UM(i,e){const t=Math.abs(e),n=e/vt+.5,r=Df(i)+.05*(_u(i,n)-.5),s=J(r+.03,r-.03,t),o=ze(t-r,.045)*J(.05,.14,i),a=ze(t-r-.13,.06)*J(.05,.14,i),l=J(.36,.22,Cf.near(i,n)+.16*(_u(i,n)-.5))*J(.4,.62,wu(i,n)),c=ze((i*5.5+.35*t+.5)%1-.5,.13)*J(.3,.42,i),h=J(.45,.7,wu(i*.6+t*.25,n*2))*J(1,1.5,t);let u=Ge(Le.abdomen,Le.flank,J(.9,1.6,t));u=Ge(u,Le.folium,.6*h),u=oo(u,.4*l+.3*a);const d=oo(Ge(Le.folium,Le.abdomen,.6*c),.22*l);return u=Ge(u,d,s),u=Ge(u,Le.foliumEdge,.9*o),u=Ge(u,Le.belly,J(2.05,2.35,t)),u=oo(u,.7*ze(t-2.72,.07)*J(.4,.48,i)*J(.75,.65,i)),oo(u,.85*If(i,t))}const ra=new Wt({rough:.52,coat:.3,relief:.4});function Ff({x:i,y:e,z:t}){const n=(Lf-t)/na,{tall:r,wide:s,y:o}=ia(n);return{t:n,angle:Math.atan2(i/Math.max(s,1e-4),(e-o)/Math.max(r,1e-4))}}function kM(i,e){const t=Math.abs(e),n=.12*ze(Rf(i,t,.25,.82),.13),r=.005*Math.sin(i*95)*J(.5,.85,i)*J(.4,1.2,t),s=.006*J(.4,.1,Cf.near(i,e/vt+.5));return 1+n+r+s-.055*Pf(i,t)-.012*ze(t,.05)*J(.1,.3,i)*J(.95,.8,i)}const Nf=Pi(zM,BM,(i,e)=>{const t=(.5-e)*vt,n=t-.45*Math.sin(t),{tall:r,wide:s,y:o}=ia(i),a=kM(i,n);return A(s*a*Math.sin(n),o+r*a*Math.cos(n),Lf-na*i)},{closed:!0});ra.add(Nf,i=>{const{t:e,angle:t}=Ff(i),n=Math.min(1,Pf(e,Math.abs(t)));return{...ps(UM(e,t),1-.7*n),open:(1-.6*n)*Ye(.35,1,J(2.6,1.2,Math.abs(t)))*Ye(.45,1,J(.02,.13,e)),coat:.3-.15*If(e,Math.abs(t))}});const zf=pc(Nf,3e3,Af).map(({point:i,normal:e})=>{const t=yu()<.1,{t:n,angle:r}=Ff(i),s=Math.abs(r)<Df(n);return{root:i,out:e,dir:e.clone().multiplyScalar(t?1.1:Zn(.35,.7)).add(A(0,0,-.8)),length:t?Zn(.08,.14):Zn(.03,.06),radius:t?.0018:.0014,colour:s&&yu()<.55?Le.hairDark:Le.hair}}),bc=A(0,-.16,-1.4),HM=[{at:A(.052,.02,0),dir:A(.12,-.75,-.7),length:.15,thick:.04},{at:A(.045,.045,-.055),dir:A(.1,-.35,-1),length:.14,thick:.035},{at:A(.02,.03,-.03),dir:A(.05,-.6,-.8),length:.1,thick:.02}];ra.add(Yt(.12,.09,.12,14,24),{...ps(Le.belly,1.3),open:.6},bc.clone().add(A(0,.075,.03)));Vt.forEach(i=>HM.forEach(({at:e,dir:t,length:n,thick:r})=>{const s=A(i*t.x,t.y,t.z).normalize(),o=bc.clone().add(A(i*e.x,e.y+.03,e.z));ra.add(Bn(new rc(A(),A(0,0,n)),_n(a=>r*(1-.35*a)*(1-.14*ze(a-.55,.05)),.05,.2),{rings:16,sides:16}),({z:a})=>({...Ge(Le.band,Le.membrane,J(.5,.95,a/n)),open:.8}),mc(o,s));for(let a=0;a<16;a++){const l=A(Zn(-1,1),Zn(-1,1),Zn(-1,1)).multiplyScalar(.4);zf.push({root:o.clone().addScaledVector(s,n*Zn(.4,.97)).addScaledVector(l,r),out:l.clone().normalize(),dir:s.clone().add(l),length:Zn(.03,.05),radius:.0015,colour:Le.hair})}}));Di.attach({shape:ra.geometry(),hairs:zf},Do);const{rnd:Mu,rr:Si}=Jt(4455),Bf=(i,e,t)=>i.reduce((n,[r,s])=>{const o=e+.012*Math.sin(t*5+r*40)+.008*Math.sin(t*11);return Math.max(n,J(r-.022,r+.022,o)*J(s+.022,s-.022,o))},0);function Of(i,{length:e,tall:t,wide:n,colour:r=Le.leg,bands:s=[],swell:o=.12,taper:a=.12,rings:l=26,sides:c=18}){const h=_n(u=>(1-.2*ze(u,.05))*(1+o*Math.sin(Math.PI*u**.8))*(1-a*u)*(1+.1*ze(u-.93,.05)),.05,.05);i.add($o(u=>({x:e*(u*1.04-.02),tall:t*h(u),wide:n*h(u)}),{rings:l,sides:c,section:(u,d)=>1+.018*Math.cos(u*6)*J(.05,.2,d)*J(.98,.85,d)}),({x:u,y:d,z:f})=>{const p=u/e,v=.5*J(.09,0,p)+.45*J(.91,.99,p),x=Ge(r,Le.band,Bf(s,p,Math.atan2(f,d)));return{...ps(x,(1-v)*Ye(.72,1.08,J(-t,t,d))),open:(1-.5*v)*Ye(.6,1,J(-t,t*.4,d))}})}function Uf(i,e,t,n,r,s=Le.dark){const o=new Ss(A(),A(0,n*.08,n*.5),A(0,0,n));i.add(Bn(o,_n(a=>r*(1-.92*a),.02,.04),{rings:4,sides:5}),({z:a})=>({...a/n>.35?Le.dark:s,rough:.3,coat:.6,relief:0}),mc(e,t))}function GM(i,{length:e,tall:t,wide:n},r,s){for(let o=0;o<r;o++){const a=Ye(.2,.92,(o+Si(.2,.8))/r),l=[.45,1.75,-1.75,-.45,2.7][o%5]+Si(-.2,.2),c=A(0,Math.cos(l),Math.sin(l));Uf(i,A(a*e,t*.93*c.y,n*.93*c.z),c.setX(Si(.75,1.15)),s*Si(.8,1.2),.0085)}}const VM=({length:i,tall:e,wide:t,bands:n=[],taper:r=.12,count:s,reach:o,stand:a=.55})=>Array.from({length:s},()=>{const l=Mu()*vt,c=Si(.05,.96),h=A(0,Math.cos(l),Math.sin(l)),u=.97*(1-r*c),d=Mu()<.06;return{root:A(c*i,e*u*h.y,t*u*h.z),out:h,dir:h.clone().multiplyScalar((d?1.4:a)*Si(.7,1.3)).setX(1-a*.6),length:Si(...o)*(d?1.9:1),radius:d?.0014:.0019,colour:Bf(n,c,l)>.5?Le.hairDark:Le.hair}}),kf=Jt(2211),{rnd:Hf,rr:is}=kf,Qi=-.12;function Sc(i,e,t){const n=Math.abs(i),r=J(-.02,.07,e),s=Math.hypot(i,t-Qi),o=ze(Math.hypot(i/.02,(t-Qi)/.06),1),a=ze(n-(.03+.62*Math.max(0,t-Qi)**1.15),.016)*J(Qi,Qi+.06,t)*J(.4,.26,t),l=Math.atan2(n,t-Qi),c=[1.12,1.62,2.12,2.62].reduce((h,u)=>h+ze((l-u)*s,.013+.03*s),0);return r*Math.max(o,.95*a,.75*Math.min(1,c)*J(.05,.12,s)*J(.4,.3,s))}const vr=new Wt({rough:.34,coat:.7,relief:.45}),Tc=lf(i=>{const e=_o(0,-.01,-.03,.355,.17,.4)(i),t=_o(0,.045,.27,.195,.15,.235)(i),n=_o(0,.105,.43,.105,.07,.075)(i);return cu(.05,cu(.09,e,t),n)},{centre:A(0,0,.08),reach:.75,rings:110,sides:132});Pw(Tc,i=>i.addScaledVector(i.clone().sub(A(0,-.05,.05)).normalize(),-.021*Sc(i.x,i.y,i.z)));vr.add(Tc,({x:i,y:e,z:t})=>{const n=Sc(i,e,t),r=Math.abs(i),s=J(.2,.34,Math.hypot(i,(t+.03)*.88))*J(.38,.2,t),o=ze(r,.03+.09*J(-.15,.4,t))*J(-.18,0,t);return{...Ge(Ge(Le.carapace,Le.carapacePale,.8*s+.3*ze(r-.13,.05)*J(0,.2,t)),Le.carapaceDark,Math.max(.75*o,.85*n)),open:(1-.6*n)*Ye(.25,1,J(-.12,.05,e))}});const WM=pc(Tc,900,kf,(i,e)=>e.y>-.15&&Sc(i.x,i.y,i.z)<.4).map(({point:i,normal:e})=>({root:i,out:e,dir:e.clone().multiplyScalar(is(.35,.8)).add(A(0,0,i.z>.38?.8:-.9)),length:is(.035,.085),radius:.0019,colour:Hf()<.8?Le.hair:Le.hairDark})),qM={...Le.eye,rough:.04,coat:1,relief:0},XM=[{at:A(.042,.112,.497),facing:A(.25,.1,1),size:.031},{at:A(.047,.169,.452),facing:A(.35,.8,.7),size:.034},{at:A(.142,.072,.456),facing:A(.8,.1,.8),size:.022},{at:A(.157,.098,.418),facing:A(.9,.55,.35),size:.022}];Vt.forEach(i=>XM.forEach(({at:e,facing:t,size:n})=>{const r=mc(Li(i,e),Li(i,t));vr.add(new v_(n*.95,n*.26,8,24),{...Le.carapaceDark,rough:.4,open:.7},r),vr.add(Yt(n,n,n*.9,14,20),qM,r)}));vr.add(Yt(.3,.09,.35,18,30),{...Le.membrane,rough:.6,coat:.2,open:.4},A(0,-.07,0)).add(Yt(.15,.045,.2,16,26),{...Le.sternum,open:.75},A(0,-.15,-.02)).add(Yt(.055,.035,.055,12,18),{...Le.sternum,open:.7},A(0,-.145,.22)).add(Bn(new rc(A(0,0,-.36),A(0,.05,-.56)),()=>.055,{rings:6,sides:16}),{...Le.membrane,open:.5});Vt.forEach(i=>{vr.add(Yt(.05,.042,.075,12,18),{...ps(Le.jaw,1.2),open:.7},A(i*.08,-.14,.3)),Ef.forEach(({hip:e,thick:t})=>{const[n,r]=[A(i*.1,-.12,e.z*.72),Li(i,e)],s=new Wt({rough:.36,coat:.6,relief:.4});Of(s,{length:n.distanceTo(r)+.02,tall:t*1.05,wide:t*1.2,colour:ps(Le.leg,.75),taper:.05,rings:14,sides:20}),s.add(Yt(t*.75,t*.92,t*.92,14,20),{...Le.band,open:.7},A(n.distanceTo(r),0,0)),Di.attach({shape:s.geometry().applyMatrix4(zw(n,r))},an)})});Di.attach({shape:vr.geometry(),hairs:WM},an);const Gf=A(0,-.62,.52).normalize(),Zr=.24,bu=new he().makeRotationFromQuaternion(new rt().setFromUnitVectors(A(1,0,0),Gf));function YM(){const i=new Wt({rough:.26,coat:.9,relief:.35}),e=_n(r=>.082*(.86+.24*Math.sin(Math.PI*(.1+.75*r)))*(1-.22*r),.14,.1);i.add($o(r=>({x:Zr*r,y:.02*Math.sin(Math.PI*r),tall:e(r),wide:e(r)*.88}),{rings:30,sides:28}),({x:r,y:s})=>({...Ge(Le.jaw,Le.carapaceDark,.8*J(.5,1,r/Zr)),open:Ye(.5,1,J(-.05,.05,s))*J(-.02,.05,r)}));for(let r=0;r<4;r++)Uf(i,A(Zr*(.74+.07*r),-.055,-.035+.02*(r%2)),A(.6,-1,-.3),.028,.009);const t=Array.from({length:130},()=>{const[r,s]=[is(.1,.95),is(-1.5,1.5)],o=A(0,Math.cos(s),Math.sin(s));return{root:A(Zr*r,.02*Math.sin(Math.PI*r)+.95*e(r)*o.y,.84*e(r)*o.z),out:o,dir:o.clone().multiplyScalar(.7).setX(1),length:is(.03,.075),radius:.0018,colour:Hf()<.6?Le.hair:Le.hairDark}}),n=r=>r.applyMatrix4(bu);return{shape:i.geometry().applyMatrix4(bu),hairs:t.map(r=>({...r,root:n(r.root),out:n(r.out),dir:n(r.dir)}))}}function jM(){const i=new Wt({rough:.12,coat:1,relief:0}),e=new Ar([A(0,.015,0),A(-.012,-.035,.012),A(-.045,-.085,.006),A(-.085,-.112,-.012)]);return i.add(Bn(e,_n(t=>.024*(1-.86*t),.08,.04),{rings:22,sides:14}),({y:t})=>Ge(Le.fang,Le.dark,J(-.03,-.09,t))),{shape:i.geometry()}}const[Su,Tu]=[YM(),jM()],ZM=Vt.map(i=>{const e=vn(an,A(i*.078,-.01,.42)),t=vn(e,Gf.clone().multiplyScalar(Zr*.95).add(A(i*.012,0,0))),n=i>0?[Su,Tu]:[gr(Su,"x"),gr(Tu,"x")];return Di.attach(n[0],e).attach(n[1],t),{s:i,base:e,tip:t}});function Jn({hairs:i,spines:e=0,claws:t=0,...n}){const r=new Wt({rough:.36,coat:.6,relief:.35});return Of(r,{...n,rings:Math.round(14+n.length*34)}),r.add(Yt(n.tall*.8,n.tall*.72,n.wide*.72,10,14),{...Le.membrane,open:.55}),GM(r,n,e,.13),t&&JM(r,n.length,t),{shape:r.geometry(),hairs:VM({...n,count:i,reach:[.035,.085]})}}function JM(i,e,t){const n=(r,s)=>i.add(Bn(new Ar([A(e-.012,0,r*.004),A(e+.4*t,.1*t,r*.3*t),A(e+.85*t,-.25*t,r*.45*t),A(e+.8*t,-s*t,r*.45*t)]),_n(o=>.15*t*(1-.85*o),.05,.05),{rings:9,sides:7}),{...Le.dark,rough:.2,coat:1,relief:0});Vt.forEach(r=>n(r,.75)),n(0,.95)}function $M({femur:i,patella:e,tibia:t,metatarsus:n,tarsus:r,thick:s}){return[Jn({length:i,tall:s*1.04,wide:s*.92,bands:[[.4,.58],[.84,1.1]],taper:.22,swell:.2,hairs:240,spines:6}),Jn({length:e,tall:s*.86,wide:s*.78,bands:[[.62,1.1]],taper:.08,swell:.16,hairs:85,spines:2}),Jn({length:t,tall:s*.76,wide:s*.7,bands:[[.32,.5],[.8,1.1]],taper:.22,swell:.1,hairs:200,spines:9}),Jn({length:n,tall:s*.53,wide:s*.5,bands:[[-.1,.08],[.4,.56],[.86,1.1]],taper:.24,swell:.02,hairs:170,spines:6}),Jn({length:r-.02,tall:s*.4,wide:s*.38,bands:[[.55,1.1]],taper:.3,swell:.06,hairs:95,claws:.05})]}const QM=Ef.flatMap((i,e)=>{const t=$M(i);return Vt.map(n=>{const r=t.map(()=>vn(an));return r.forEach((s,o)=>Di.attach(n>0?t[o]:gr(t[o],"z"),s)),{plan:i,pair:e,s:n,hip:Li(n,i.hip),rest:Li(n,i.foot),joints:r}})}),Ai={hip:A(.13,-.09,.4),upper:.27,lower:.25,foot:.17},tl=[Jn({length:Ai.upper,tall:.036,wide:.033,bands:[[.7,1.1]],taper:.1,swell:.12,hairs:60}),Jn({length:Ai.lower,tall:.034,wide:.031,bands:[[.3,.45],[.85,1.1]],taper:.1,swell:.14,hairs:80,spines:4}),Jn({length:Ai.foot,tall:.031,wide:.029,bands:[[.6,1.1]],taper:.45,swell:.12,hairs:90})],KM=Vt.map(i=>{const e=tl.map(()=>vn(an));return e.forEach((t,n)=>Di.attach(i>0?tl[n]:gr(tl[n],"z"),t)),{s:i,hip:Li(i,Ai.hip),joints:e}});Di.build(Lr({relief:aM,skinning:!0}),an,{curl:.16,rootShade:.5,coat:.45,shine:.22,sway:.05,segments:3,thinFrom:4});const Vf=3.9,Io=6,Wf=4,Fo=9,eb=Fo-1,Ec=Array.from({length:Io},()=>new Ve(0,0,-99,0)),sa=Array.from({length:Fo},()=>new M),qf={uTime:si,uRipples:{value:Ec},uPulls:{value:sa}};let nl=0;function Al(i,e,t){Ec[nl].set(i,e,si.value,t),nl=(nl+1)%Io}const tb=(i,e,t,n)=>sa[i].set(e,t,n),Eu=(i,e,t)=>sa[eb].set(i,e,t);function nb(i,e){const t=si.value;let n=.1*Math.sin(t*.6+i*.35)*Math.sin(t*.45+e*.3+1);for(const{x:r,y:s,z:o,w:a}of Ec){const l=t-o;if(l<0||l>Wf)continue;const c=Math.hypot(i-r,e-s);n+=a*Math.sin(c*7-l*16)*Math.exp(-l*1.6-c*.7)*J(0,.5,l*3-c)}for(const{x:r,y:s,z:o}of sa)n+=o*Math.exp(-14*((i-r)**2+(e-s)**2));return n*ht(1-Math.hypot(i,e)/Vf,0,1)}const Xf=`
uniform vec4 uRipples[${Io}];
uniform vec3 uPulls[${Fo}];
float webDisp(vec2 p) {
  float d = 0.1 * sin(uTime * 0.6 + p.x * 0.35) * sin(uTime * 0.45 + p.y * 0.3 + 1.0);
  for (int i = 0; i < ${Io}; i++) {
    vec4 r = uRipples[i];
    float age = uTime - r.z;
    if (age < 0.0 || age > ${Wf.toFixed(1)}) continue;
    float away = distance(p, r.xy);
    d += r.w * sin(away * 7.0 - age * 16.0) * exp(-age * 1.6 - away * 0.7) * smoothstep(0.0, 0.5, age * 3.0 - away);
  }
  for (int i = 0; i < ${Fo}; i++) {
    vec2 off = p - uPulls[i].xy;
    d += uPulls[i].z * exp(-14.0 * dot(off, off));
  }
  return d * clamp(1.0 - length(p) / ${Vf.toFixed(2)}, 0.0, 1.0);
}
`,ib=`
uniform float uTime, uPixel;
attribute vec4 aDrop; // place, size
varying vec2 vDisc;
varying vec3 vToEye;
varying float vFade, vFar;
${Xf}
void main() {
  vec3 p = aDrop.xyz;
  p.z += webDisp(p.xy);
  // It hangs from its thread.
  p.y -= 0.55 * aDrop.w;
  vec4 view = viewMatrix * vec4(p, 1.0);
  float least = 0.8 * -view.z * uPixel;
  float share = min(1.0, aDrop.w / least);
  vFade = share * share * smoothstep(0.2, 0.7, -view.z);
  vToEye = normalize(-view.xyz);
  view.xy += position.xy * max(aDrop.w, least) * 1.06;
  vDisc = position.xy * 1.06;
  vFar = -view.z;
  gl_Position = projectionMatrix * view;
}`,rb=`
#include <common>
uniform sampler2D uBackdrop;
uniform float uFogDensity;
uniform vec3 uToLight[${Mt.length}], uLightColour[${Mt.length}];
varying vec2 vDisc;
varying vec3 vToEye;
varying float vFade, vFar;
vec3 behind(vec3 viewDirection) {
  vec3 d = inverseTransformDirection(viewDirection, viewMatrix);
  return texture2D(uBackdrop, equirectUv(d)).rgb;
}
void main() {
  float r = dot(vDisc, vDisc);
  float edge = fwidth(r) + 1e-4;
  float cover = smoothstep(1.0 + edge, 1.0 - edge, r);
  if (cover <= 0.0) discard;
  vec3 N = vec3(vDisc, sqrt(max(0.0, 1.0 - r)));
  // A drop shows the garden behind it upside down and squeezed small.
  vec3 seen = behind(normalize(vec3(-vDisc * 1.5, -1.0)));
  float grazing = pow(1.0 - N.z, 4.0);
  vec3 c = seen * 2.6 * (1.0 - 0.6 * r * r) + behind(reflect(-vToEye, N)) * (0.1 + 1.6 * grazing) + vec3(0.02, 0.028, 0.045);
  for (int i = 0; i < ${Mt.length}; i++) {
    vec3 L = normalize((viewMatrix * vec4(uToLight[i], 0.0)).xyz);
    float spot = pow(max(0.0, dot(N, normalize(L + vToEye))), 160.0);
    // Light gathers on the side away from where it comes in.
    float pool = pow(max(0.0, dot(normalize(vec3(-N.xy, N.z)), L)), 5.0) * smoothstep(0.2, 0.9, r);
    c += uLightColour[i] * (1.2 * spot + 0.34 * pool);
  }
  gl_FragColor = vec4(c, cover * vFade * exp(-uFogDensity * uFogDensity * vFar * vFar));
}`;function sb(i){const e=new Jo;e.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("aDrop",new In(new Float32Array(i.flatMap(({at:n,size:r})=>[n.x,n.y,n.z,r])),4));const t=new et(e,new Gt({vertexShader:ib,fragmentShader:rb,transparent:!0,depthWrite:!1,extensions:{derivatives:!0},uniforms:{...qf,uPixel:ea,uBackdrop:{value:wf},uFogDensity:{value:mr.density},uToLight:{value:Mt.map(n=>n.towards)},uLightColour:{value:Mt.map(n=>n.colour.clone().multiplyScalar(n.power))}}}));t.frustumCulled=!1,t.renderOrder=210,yt.add(t)}const{rnd:Yf,rr:kt}=Jt(424242),No=[{at:A(-3,2.8),tie:A(-3.3,3.55)},{at:A(.3,3.25),tie:A(.2,4.35)},{at:A(3.1,2.55),tie:A(4.45,2.2)},{at:A(3.55,-1),tie:A(4.42,-.8)},{at:A(1.7,-3.75),tie:A(4.8,-3.6)},{at:A(-1.9,-3.65),tie:A(-5,-3.7)},{at:A(-3.6,-.5),tie:A(-4.62,-.9)}],jf=(i,e)=>i[(e+1)%i.length];function ob(i){const[e,t]=[Math.cos(i),Math.sin(i)],n=No.flatMap(({at:r},s)=>{const o=jf(No,s).at.clone().sub(r),a=e*o.y-t*o.x,l=(r.x*o.y-r.y*o.x)/a,c=(r.x*t-r.y*e)/a;return l>0&&c>=0&&c<=1?[l]:[]});return Math.min(...n)}const zn=36,vs=Array.from({length:zn},(i,e)=>{const t=e/zn*vt+kt(-.04,.04);return{angle:t,length:ob(t)}}),xs=(i,e)=>A(Math.cos(i)*e,Math.sin(i)*e),Ll=.36,ab=.74,Cl=34,lb=No.flatMap(({at:i,tie:e},t)=>[{from:i,to:jf(No,t).at,radius:.0062,sag:.05},{from:i,to:e,radius:.0075,sag:.02},{from:i,to:e.clone().add(A(kt(-.12,.12),kt(-.12,.12))),radius:.0045,sag:.03}]),Zf=vs.map(({angle:i,length:e})=>({from:A(),to:xs(i,e),radius:.0042,sag:.012})),Jf=(i,e,t)=>Array.from({length:i*zn},(n,r)=>{const s=r%zn,o=(s+1)%zn;return t(xs(vs[s].angle,e(s,r/zn)),xs(vs[o].angle,e(o,(r+1)/zn)))}).filter(n=>n!==null),cb=Array.from({length:zn*(Cl+1)},()=>kt(-.013,.013)),$f=Jf(Cl,(i,e)=>Ye(ab,vs[i].length*.95,e/Cl)+cb[Math.round(e*zn)],(i,e)=>{if(Yf()<.012)return null;const t=i.distanceTo(e);return{from:i,to:e,radius:.0021,sag:.045*Math.abs(e.x-i.x)*kt(.5,1.5),beads:Math.round(t/.017)}}),hb=Jf(7,(i,e)=>.05+e*((Ll-.05)/7)+.006*Math.sin(e*41),(i,e)=>({from:i,to:e,radius:.0036})),ub=[.25,.75,1.25,1.75].flatMap(i=>{const e=[],t=kt(1.1,1.5);let n=xs(i*Math.PI,Ll+.05),r=1;for(let s=Ll+.07;s<t;s+=kt(.024,.04)){r=-r;const o=xs(i*Math.PI+r*kt(.025,.045)/(.35+.65*s),s);Vt.forEach(a=>e.push({from:n.clone().add(A(0,a*.006,.003)),to:o.clone().add(A(0,a*.008,.003)),radius:kt(.0022,.004),white:1})),n=o}return e}),db=[...lb,...Zf,...hb,...$f,...ub];function Au({from:i,to:e,sag:t=0},n){const r=i.clone().lerp(e,n);return r.y-=t*4*n*(1-n),r}const fb=[...$f.flatMap(i=>{const e=Math.round(kt(0,9)*i.from.distanceTo(i.to));return Array.from({length:e},()=>({at:Au(i,kt(.05,.95)),size:.005+.012*Yf()**3}))}),...Zf.flatMap(i=>Array.from({length:3},()=>({at:Au(i,kt(.28,.94)),size:kt(.012,.026)})))];function Qf(i,e,t){const n=Math.atan2(e,i),r=a=>Math.abs(nf(a.angle-n)),s=vs.reduce((a,l)=>r(l)<r(a)?l:a),o=ht(Math.hypot(i,e),.1,s.length*.97);return t.set(Math.cos(s.angle)*o,Math.sin(s.angle)*o,0)}const oa=(i,e=0)=>i.setZ(nb(i.x,i.y)+e),mo=8,Rl=2.3,pb=`
uniform float uTime, uPixel;
attribute vec3 aFrom, aTo;
attribute vec4 aThread; // radius, sag, beads, whiteness
varying vec3 vTangent, vAcross, vView, vPlace;
varying float vSide, vFade, vCells, vCell, vWhite, vFar;
${Xf}
void main() {
  float t = position.x;
  vec3 p = mix(aFrom, aTo, t);
  vec3 along = aTo - aFrom;
  p.y -= aThread.y * 4.0 * t * (1.0 - t);
  along.y -= aThread.y * 4.0 * (1.0 - 2.0 * t);
#ifdef ON_WEB
  p.z += webDisp(p.xy);
#endif
  vPlace = p;
  vec4 view = viewMatrix * vec4(p, 1.0);
  vTangent = normalize(mat3(viewMatrix) * along);
  vView = normalize(-view.xyz);
  vAcross = normalize(cross(vTangent, vView));
  float beaded = step(0.5, aThread.z);
  float radius = aThread.x * mix(1.0, ${Rl.toFixed(1)}, beaded);
  float least = 0.75 * -view.z * uPixel;
  // Beads cover only part of the ribbon, which matters once they are too small to draw.
  vFade = clamp(radius * mix(1.0, 0.62, beaded) / least, 0.0, 1.0) * smoothstep(0.2, 0.7, -view.z);
  radius = max(radius, least);
  view.xyz += vAcross * position.y * radius;
  vSide = position.y;
  vCells = t * aThread.z;
  vCell = beaded * length(along) / max(aThread.z, 1.0) / radius;
  vWhite = aThread.w;
  vFar = -view.z;
  gl_Position = projectionMatrix * view;
}`,mb=`
#include <common>
${xc}
uniform float uTime, uFogDensity;
uniform vec3 uToLight[${Mt.length}], uLightColour[${Mt.length}];
varying vec3 vTangent, vAcross, vView, vPlace;
varying float vSide, vFade, vCells, vCell, vWhite, vFar;
void main() {
  float cover = 1.0, bead = 0.0, side = vSide;
  float pixel = fwidth(vCells) * vCell;
  // Only once a bead is a few pixels across.
  float close = vCell > 0.0 ? smoothstep(0.9, 0.35, pixel) : 0.0;
  if (close > 0.0) {
    float x = (fract(vCells) - 0.5) * vCell;
    float edge = max(fwidth(vSide), 1e-3);
    // No two beads are quite the same size.
    float size = 0.55 + 0.45 * rand(vec2(floor(vCells), 3.7));
    bead = smoothstep(1.0 + edge, 1.0 - edge, length(vec2(x * 0.72, vSide)) / size);
    float strand = smoothstep(1.0 + edge * ${Rl.toFixed(1)}, 1.0 - edge, abs(vSide) * ${Rl.toFixed(1)});
    cover = mix(1.0, max(bead, strand), close);
    bead *= close;
  }
  vec3 T = normalize(vTangent), V = normalize(vView);
  vec3 N = normalize(vAcross * side + V * sqrt(max(0.0, 1.0 - side * side)));
#ifdef IRIDESCENT
  // Thin fibres split light: colour runs along the web and turns with the viewing angle.
  float hue = 0.55 + uTime * ${vc} + 0.09 * length(vPlace.xy) + 0.35 * abs(dot(T, V)) + 0.1 * side;
  vec3 colour = mix(hueColour(hue, 0.6, 0.6), vec3(0.8, 0.82, 0.95), max(0.7 * vWhite, 0.45 * bead));
#else
  vec3 colour = mix(vec3(0.6, 0.66, 0.76), vec3(0.85), vWhite);
#endif
  vec3 lit = colour * mix(0.12, 0.16, vWhite);
  for (int i = 0; i < ${Mt.length}; i++) {
    vec3 L = normalize((viewMatrix * vec4(uToLight[i], 0.0)).xyz);
    float TL = dot(T, L);
    vec3 H = normalize(L + V);
    float TH = dot(T, H);
    float shine = pow(max(0.0, 1.0 - TH * TH), 90.0);
    float through = pow(max(0.0, -dot(V, L)), 4.0);
    float spot = bead * pow(max(0.0, dot(N, H)), 60.0);
    lit += uLightColour[i] * (colour * (0.16 * sqrt(max(0.0, 1.0 - TL * TL)) + 0.4 * through) + 0.42 * shine * mix(colour, vec3(1.0), 0.3) + 1.6 * spot);
  }
  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  gl_FragColor.a = cover * vFade * 0.82 * exp(-uFogDensity * uFogDensity * vFar * vFar);
}`,gb={uToLight:{value:Mt.map(i=>i.towards)},uLightColour:{value:Mt.map(i=>i.colour.clone().multiplyScalar(i.power))}},vb=i=>new Gt({vertexShader:pb,fragmentShader:mb,defines:rf({ON_WEB:i,IRIDESCENT:pr}),side:xn,transparent:!0,depthWrite:!1,extensions:{derivatives:!0},uniforms:{...qf,...gb,uPixel:ea,uFogDensity:{value:mr.density}}});function xb(){const i=new Jo,e=Array.from({length:mo+1},(t,n)=>[n/mo,-1,0,n/mo,1,0]).flat();return i.setAttribute("position",new We(e,3)),i.setIndex(Array.from({length:mo},(t,n)=>[0,1,2,1,3,2].map(r=>r+n*2)).flat()),i}function Kf(i,e){const t=xb(),n=(c,h)=>{const u=new In(new Float32Array(i*h),h);return t.setAttribute(c,u),u},[r,s,o]=[n("aFrom",3),n("aTo",3),n("aThread",4)],a=new et(t,vb(e));return a.frustumCulled=!1,a.renderOrder=200,yt.add(a),{mesh:a,lay:(c,{from:h,to:u,radius:d,sag:f=0,beads:p=0,white:v=0})=>{r.setXYZ(c,h.x,h.y,h.z),s.setXYZ(c,u.x,u.y,u.z),o.setXYZW(c,d,f,p,v)},attributes:[r,s,o]}}function yb(i){const{lay:e}=Kf(i.length,!0);i.forEach((t,n)=>e(n,t))}function _b(i){const{mesh:e,lay:t,attributes:n}=Kf(i,!1);return n.forEach(r=>r.setUsage(cs)),e.visible=!1,r=>{e.visible=r.length>0,e.geometry.instanceCount=r.length,r.forEach((s,o)=>t(o,s)),e.visible&&n.forEach(s=>s.needsUpdate=!0)}}yb(db);sb(fb);const{rnd:wb,rr:il}=Jt(8118),Mb={span:.78,lead:i=>.08+.09*Math.sin(Math.PI*.75*i)-.12*i**3,trail:i=>-.12-.2*J(0,.8,i)+.33*i**7,eye:[.6,.38]},bb={span:.52,lead:i=>.05-.07*i-.06*i**4,trail:i=>-.2-.2*Math.sin(Math.PI*.8*i**.75)+.24*i**5,eye:[.6,.5]},nn={brown:Qe(8217672),pale:Qe(13218960),deep:Qe(3811868),rust:Qe(11035450),blue:Qe(5926806)},Sb=At(40,30,3,91),Tb=7;function Lu({span:i,lead:e,trail:t,eye:n}){const r=(l,c)=>ze((c*Tb+.5)%1-.5,.07/(.3+l))*J(0,.1,l)*J(1,.9,l),s=Pi(54,34,(l,c)=>{const h=e(l)-t(l);return A(i*l,.007*r(l,c)+.035*Math.sin(Math.PI*l)*Math.sin(Math.PI*c)-.04*l*l,Ye(e(l),t(l),c)+.012*Math.sin(c*40)*J(.85,1,l)*h)}),o=new Wt({rough:.85,relief:.2});o.add(s,(l,c,{x:h,y:u})=>{const d=Sb(h,u),f=h+.05*Math.sin(u*9)+.05*(d-.5),p=Math.max(ze(f-.3,.022),ze(f-.46,.016),ze(f-.8,.02)),v=Math.hypot((h-n[0])*i,(u-n[1])*.36);let x=Ge(nn.brown,nn.pale,.8*ze(f-.7,.07)+.35*J(.4,.8,d));return x=Ge(x,nn.rust,.55*ze(f-.38,.06)),x=Ge(x,nn.deep,Math.max(.85*p,.6*J(.93,1,h))),x=Ge(x,nn.deep,J(.062,.054,v)),x=Ge(x,nn.pale,J(.048,.042,v)),x=Ge(x,nn.blue,J(.034,.028,v)),x=Ge(x,nn.deep,J(.018,.012,v)),{...Ge(x,nn.deep,.35*r(h,u)),open:.75+.25*J(0,.3,h)}});const a=Array.from({length:150},()=>{const l=il(.12,.99);return{root:A(i*l,-.04*l*l,t(l)),out:A(0,1,0),dir:A(.6*l,il(-.15,.15),-1),length:il(.025,.05),radius:.0035,colour:wb()<.5?nn.pale:nn.brown}});return{shape:o.geometry(),hairs:a}}const[Eb,Ab]=[Lu(Mb),Lu(bb)],ep=Jt(2468),{rnd:Lb,rr:Cb}=ep,Ot=vn(yt),aa=new Tf,Ht={brown:Qe(9072464),pale:Qe(14074784),deep:Qe(3943197),eye:Qe(722693)},ys=new Wt({rough:.9,relief:.4}),Cu=_n(i=>Ye(.115,.05,i)*(1+.12*ze(i-.35,.25)),.12,.08),tp=$o(i=>({x:.5*i,tall:Cu(i)*(1-.05*Math.cos(i*44)),wide:Cu(i)*(1-.05*Math.cos(i*44))}),{rings:56,sides:22}).rotateY(Math.PI/2).translate(0,-.01,.04),np=Yt(.125,.12,.165,18,24).translate(0,.01,.13),ip=Yt(.075,.07,.065,14,20).translate(0,0,.32),Rb=[{on:tp,count:1500,long:.042},{on:np,count:2300,long:.08},{on:ip,count:650,long:.045}].flatMap(({on:i,count:e,long:t})=>pc(i,e,ep).map(({point:n,normal:r})=>{const s=.5+.5*Math.cos((.04-n.z)*88),o=n.z<.03?Ge(Ht.brown,Ht.pale,.7*s):Ge(Ht.pale,Ht.brown,J(.02,.08,Math.abs(n.x)));return{root:n,out:r,dir:r.clone().multiplyScalar(.9).add(A(0,0,-.75)),length:t*Cb(.6,1.2),radius:.0026,colour:o}}));ys.add(tp,({z:i})=>Ge(Ht.deep,Ht.brown,.5+.5*Math.cos((.04-i)*88)));ys.add(np,Ht.brown).add(ip,Ht.brown);Vt.forEach(i=>{ys.add(Yt(.03,.034,.032,10,16),{...Ht.eye,rough:.1,coat:1,relief:0},A(i*.058,.008,.345)),[.22,.13,.05].forEach((e,t)=>{const n=[A(i*.06,-.07,e),A(i*(.2+.03*t),-.05,e+.1-.12*t),A(i*(.27+.04*t),-.17,e+.1-.17*t)];ys.add(Bn(new Ar(n),_n(r=>.014*(1-.6*r),.04),{rings:14,sides:7}),{...Ht.brown,rough:.7})})});aa.attach({shape:ys.geometry(),hairs:Rb},Ot);function Pb(){const i=new Wt({...Ht.deep,rough:.7,relief:0}),e=new Ss(A(),A(.1,.06,.18),A(.26,.03,.3));i.add(Bn(e,_n(n=>.008*(1-.7*n),.04),{rings:18,sides:6}));const t=Array.from({length:90},(n,r)=>{const s=.06+.92*r/90,o=e.getTangentAt(s),a=A(o.z,.15,-o.x).multiplyScalar(Vt[r%2]);return{root:e.getPointAt(s),out:A(0,1,0),dir:a.add(o.multiplyScalar(.5)),length:.075*Math.sin(Math.PI*(.12+.8*s)),radius:.0028,colour:Lb()<.7?Ht.brown:Ht.deep}});return{shape:i.geometry(),hairs:t}}const Ru=Pb(),Db=Vt.map(i=>{const e=vn(Ot,A(i*.03,.045,.355));return aa.attach(i>0?Ru:gr(Ru,"x"),e),{s:i,joint:e}}),Ib=[{shape:Eb,root:A(.07,.05,.17),rear:0},{shape:Ab,root:A(.07,.035,.07),rear:1}].flatMap(({shape:i,root:e,rear:t})=>Vt.map(n=>{const r=vn(Ot,Li(n,e));return aa.attach(n>0?i:gr(i,"x"),r),{s:n,rear:t,joint:r}})),{mesh:Fb,coat:Pu}=aa.build(Lr({relief:_c,skinning:!0,side:xn}),Ot,{curl:.2,rootShade:.55,coat:.8,shine:.04,segments:3,sway:.1,thinFrom:5});function la(i){Fb.visible=i,Pu&&(Pu.visible=i)}la(!1);function Nb(i,{flap:e,folded:t,flying:n}){const r=i*(n?44:30);Ib.forEach(({s,rear:o,joint:a})=>{const l=(n?.25:.12)+e*(n?.95*Math.sin(r-o*.5):.75*Math.max(0,Math.sin(r-o*.5)));a.rotation.set(0,s*Ye(o?.12:0,o?1.25:1.15,t),s*Ye(l,-.35-.25*o,t))}),Db.forEach(({s,joint:o})=>o.rotation.set(.12*Math.sin(i*3.1+s)*(1-t),s*Ye(.08*Math.sin(i*2.3+s),2.2,t),0))}const zb=At(5,7,3,55),Bb=1.02;function Ob(){const i=new Wt({...Qe(11183516),rough:.62,coat:.12}),e=_n(t=>.2*(1+.16*ze(t-.34,.16)-.1*ze(t-.56,.05)-.24*t)*(1+.018*Math.sin(t*70)),.2,.26);return i.add($o(t=>({x:Bb*t,tall:e(t)*.92,wide:e(t)*1.06}),{rings:84,sides:48,section:(t,n)=>.9+.24*zb(t/vt,n)}).rotateY(Math.PI/2).translate(0,0,.44),({z:t})=>({open:.8+.2*Math.sin(t*70)})),i.geometry()}const Ub=Ob();function Du(){const i={value:0},e=Qo(Ub,Lr({relief:hM,side:xn,cover:i}),yt);return e.visible=!1,{place:e,cover(t){i.value=t,e.visible=t>.01}}}const[hr,zo]=[Du(),Du()],{rnd:Pl,rr:Ln}=Jt(1931),be={mode:"gone",clock:0,at:A(),wound:0};let Dl=0,Ac=0,Mi=1;const Iu=2.2,Lc=.13,kb=Math.PI/2;let Il=new jo(A(),A(),A(),A());function ca(i){be.mode=i,be.clock=0}function Hb(){const[i,e]=[Pl()*vt,Ln(1.75,2.45)],t=Qf(Math.cos(i)*e,Math.sin(i)*e,A()),n=A(t.x+Ln(-4,4),t.y+Ln(1,3),Ln(4.5,6.5));Il=new jo(n,n.clone().add(A(Ln(-2.5,2.5),Ln(-1.5,1.5),-1.5)),t.clone().add(A(Ln(-1,1),Ln(-.5,.8),1.7)),t.clone().setZ(Lc)),Dl=i+kb*(Pl()<.5?1:-1)+Ln(-.25,.25),Ac=Mi=0,be.wound=0,la(!0),ca("flying")}function Gb(i){be.mode!=="held"&&ca("held"),be.wound=Math.min(1,be.wound+i),Ac+=i*15}function Vb(){zo.place.position.copy(hr.place.position),zo.place.quaternion.copy(hr.place.quaternion),rp.copy(be.at),Fn=1,hr.cover(0),la(!1),ca("gone")}const rp=A();let Fn=0;const[rl,Fu,Wb,Nu]=[A(),A(0,0,1),A(),A()],[zu,wo,sp]=[new he,new rt,new rt],op=A(0,0,1);function sl(){oa(be.at,Lc),rl.set(Math.cos(Dl),Math.sin(Dl),0),zu.makeBasis(Wb.crossVectors(Fu,rl),Fu,rl),wo.setFromRotationMatrix(zu).multiply(sp.setFromAxisAngle(op,Ac))}const qb={gone(){},flying(i,e){const t=Es(Math.min(1,be.clock/Iu));Il.getPoint(t,be.at);const n=J(1,.75,t);be.at.x+=.12*n*Math.sin(e*7),be.at.y+=.1*n*Math.sin(e*9+1),Il.getPoint(Math.min(1,t+.03),Nu),Ot.position.copy(be.at),t<.9?Ot.lookAt(Nu):(sl(),Ot.quaternion.slerp(wo,Bt(12,i))),Mi=1,!(be.clock<Iu)&&(Al(be.at.x,be.at.y,.3),Fn&&(Fn=.999),ca("stuck"))},stuck(i,e){const t=Math.sin(e*1.9)+.4*Math.sin(e*5.3)>.15;Mi+=((t?1:.06)*(1-.4*J(1,7,be.clock))-Mi)*Bt(9,i),t&&Pl()<i*4&&Al(be.at.x,be.at.y,.05),sl(),Ot.quaternion.slerp(wo,Bt(12,i)).multiply(sp.setFromAxisAngle(op,.03*Mi*Math.sin(e*31)))},held(i){Mi*=1-Bt(5,i),sl(),Ot.quaternion.slerp(wo,Bt(12,i))}};function Xb(i,e){if(be.clock+=i,qb[be.mode](i,e),be.mode!=="gone"){const t=be.mode!=="flying";Ot.position.copy(be.at),Eu(be.at.x,be.at.y,t?.05*J(0,.3,be.clock+(be.mode==="held"?1:0)):0);const n=J(.02,.4,be.wound);Ot.scale.setScalar(1-.28*n),Nb(e,{flap:Mi,folded:n,flying:!t}),hr.place.position.copy(Ot.position),hr.place.quaternion.copy(Ot.quaternion),hr.cover(be.wound),be.wound>=1&&la(!1)}else Eu(0,0,0);Fn&&Fn<1&&(Fn=Math.max(0,Fn-i*.4)),zo.cover(Fn),Fn&&zo.place.position.copy(oa(rp,Lc))}const{rnd:Bu,rr:Yb}=Jt(1357),qt={x:0,y:-.12,heading:-Math.PI/2},se={x:qt.x,y:qt.y,vx:0,vy:0,heading:qt.heading,turn:0,mode:"wait",clock:0},Je={act:"still",clock:0,side:1},Gr={alert:1,feel:.75,wrap:5.2,bite:2.4},jb={still:2.2,pluck:.9,groom:3.4,bounce:1.6},vi={feel:1.3,wrap:2.2,bite:.95},fn={vx:0,vy:0,turn:0,urgency:5};function Cn(i){se.mode=i,se.clock=0}function Rn(i,e){const t=nf(i-se.heading);return fn.turn=ht(t*6,-e,e),Math.abs(t)}function Fl(i,e,t){const[n,r]=[i-se.x,e-se.y],s=Math.hypot(n,r),o=Math.min(t,s*5)/Math.max(s,1e-5);return fn.vx=n*o,fn.vy=r*o,s}const ap=(i,e)=>Math.atan2(e-se.y,i-se.x),Yn=()=>ap(be.at.x,be.at.y);function Ki(i,e){const t=Yn();return Fl(be.at.x-Math.cos(t)*i,be.at.y-Math.sin(t)*i,e)}const Ou=(i,e)=>.05+e*Es(1.3-i/.9);let ol=3;function Zb(i){if(Je.clock+=i,Je.clock<jb[Je.act])return;const e=Bu();Je.act=Je.act!=="still"?"still":e<.45?"pluck":e<.75?"groom":"bounce",Je.side=Bu()<.5?-1:1,Je.clock=0}function Uu(){Je.act="still",Je.clock=0}const Jb={wait(i){Fl(qt.x,qt.y,.8);const e=Rn(qt.heading,2.2);if(be.mode==="stuck")return Uu(),Cn("alert");e<.1&&Zb(i),!(be.mode!=="gone"||sf)&&(ol-=i,ol<=0&&Hb())},alert(){if(se.clock<.3)return;const i=Rn(Yn(),2.8);se.clock>Gr.alert&&i<.5&&Cn("run")},run(){fn.urgency=9;const i=Rn(Yn(),2.8);Ki(vi.feel,Ou(i,2.1))<.06&&Cn("feel")},feel(){Rn(Yn(),3),Ki(vi.feel,1),se.clock>=Gr.feel&&Cn("turn")},turn(){const i=Rn(Yn()+Math.PI,2),e=Ki(vi.wrap,1.7);i<.08&&e<.06&&Cn("wrap")},wrap(i){Rn(Yn()+Math.PI,2),Ki(vi.wrap,1),se.clock>.5&&Gb(i/(Gr.wrap-.9)),se.clock>=Gr.wrap&&Cn("face")},face(){const i=Rn(Yn(),2),e=Ki(i<.9?vi.bite:vi.wrap,1.4);i<.08&&e<.05&&Cn("bite")},bite(){Rn(Yn(),2),Ki(vi.bite,.6),!(se.clock<Gr.bite)&&(Vb(),ol=Yb(5,8),Cn("return"))},return(){const i=Math.hypot(qt.x-se.x,qt.y-se.y),e=i>.4?Rn(ap(qt.x,qt.y),2):0;Fl(qt.x,qt.y,Ou(e,1.5)),!(i>.12)&&(Uu(),Cn("wait"))}};function $b(i,e){se.clock+=i,Object.assign(fn,{vx:0,vy:0,turn:0,urgency:6}),Jb[se.mode](i);const t=Bt(fn.urgency,i);se.vx+=(fn.vx-se.vx)*t,se.vy+=(fn.vy-se.vy)*t,se.turn+=(fn.turn-se.turn)*Bt(fn.urgency*1.5,i),se.x+=se.vx*i,se.y+=se.vy*i,se.heading+=se.turn*i,Xb(i,e)}const[wt,ku,Qb]=[A(),A(),A()],Kb=({pair:i})=>se.mode==="wrap"&&i===3||se.mode==="wait"&&i===0,lp=i=>Do.localToWorld(i.copy(bc)),rs=i=>Qb.set(-Math.sin(se.heading)*i,Math.cos(se.heading)*i,0),cp=(i,e)=>.5-.5*Math.cos(e*hp+(i>0?0:Math.PI)),hp=9,e1=({pair:i,s:e},t)=>{if(i!==3)return null;const n=cp(e,t);lp(ku).addScaledVector(rs(e),.07),wt.copy(be.at).addScaledVector(rs(e),.14+.16*Math.sin(t*2.3)),wt.z+=.2,wt.lerpVectors(ku,wt,n);const r=Math.max(0,-Math.sin(t*hp+(e>0?0:Math.PI)));return wt.addScaledVector(rs(e),.14*r),wt.z+=.12*r+.08*ze(n-.5,.3),wt},t1=({pair:i,s:e},t)=>i!==0?null:(wt.copy(be.at).addScaledVector(rs(e),.2+.06*Math.sin(t*7+e)),wt.z+=.12+.14*Math.abs(Math.sin(t*13+e)),wt),n1=({pair:i,s:e},t)=>i>1?null:(wt.copy(be.at).addScaledVector(rs(e),i?.36:.2),wt.x+=Math.cos(se.heading)*(i?-.02:.16),wt.y+=Math.sin(se.heading)*(i?-.02:.16),wt.z+=.06+.02*Math.sin(t*3+i+e),wt),i1=({pair:i,s:e},t)=>Je.act!=="groom"||i!==0||e!==Je.side||Je.clock>3?null:an.localToWorld(wt.set(e*.05,-.17+.02*Math.sin(t*9),.78+.16*Math.sin(t*3.6))),al={wait:i1,feel:t1,wrap:e1,bite:n1},r1=(i,e)=>{var t;return((t=al[se.mode])==null?void 0:t.call(al,i,e))??null},Mo={drawn:.42,loose:.48};let Hu=!0;function s1({pair:i,s:e}){return se.mode==="alert"?i===0?.05*J(0,.2,se.clock):0:se.mode!=="wait"||Je.act!=="pluck"||i!==0||e!==Je.side?0:.17*J(0,Mo.drawn,Je.clock)*J(Mo.loose,Mo.drawn,Je.clock)}function o1(i){const e=se.mode==="wait"&&Je.act==="pluck"&&Je.clock>Mo.loose;if(e&&!Hu){const{x:t,y:n}=i(0,Je.side);Al(t,n,.07)}Hu=e}const up=()=>se.mode==="wait"&&Je.act==="bounce"?Math.sin(Je.clock*vt*2.5)*Ye(1,0,J(.9,1.6,Je.clock))*J(0,.2,Je.clock):0,bo=.6,a1=.62,l1=11,c1=.3,h1=.85,u1=5,d1=.04;function Cc({x:i,z:e},t,n){const r=se.heading+se.turn*t,[s,o]=[Math.sin(r),Math.cos(r)];return Qf(se.x+se.vx*t-i*s+e*o,se.y+se.vy*t+i*o+e*s,n)}const ni=QM.map(i=>{const e=Cc(i.rest,0,A()),t=(i.pair%2===0==i.s>0?0:.5)+i.pair*.045;return{leg:i,toe:e,step:null,time:.2,phase:t,lift:e.clone(),target:e.clone(),busy:null,loop:0,grip:1,done:!1}}),mn={stride:0,walking:0},ll=A(),f1=({leg:i,toe:e})=>(Cc(i.rest,0,ll),Math.hypot(e.x-ll.x,e.y-ll.y));function Gu(i,e,t){i.step=0,i.lift.copy(i.toe),Cc(i.leg.rest,e,i.target),i.time=Math.max(t,i.lift.distanceTo(i.target)/l1)}function p1(i,e){const{toe:t,lift:n,target:r}=i,s=Math.min(1,(i.step??0)+e/i.time);oa(r),t.lerpVectors(n,r,Es(s)),t.z+=(.16+.1*n.distanceTo(r))*Math.sin(Math.PI*s**.8),i.step=s<1?s:null}function m1(i,e,t){i.busy??(i.busy=new Ew(i.toe)),i.busy.follow(e,2.6,t),i.step=null}function g1(i){const e=Math.hypot(se.vx,se.vy,se.turn*1.1),t=e>.12,n=t?ht(e*bo/a1,1.1,3.6):1.2;mn.stride=(mn.stride+n*i)%1,mn.walking+=((t?1:0)-mn.walking)*Bt(7,i);const r=ht((1-bo)/n,.12,.3);return{moving:t,time:r,ahead:r+(t?.5*bo/n:0)}}function v1(i){const e=(mn.stride+i.phase)%1>=bo;return e||(i.done=!1),e&&!i.done}function x1(i,e){const{moving:t,time:n,ahead:r}=g1(i);let s=ni.filter(({step:o})=>o!==null).length;ni.forEach((o,a)=>{const{leg:l,toe:c}=o,h=r1(l,e);if(h)m1(o,h,i);else{const d=v1(o);if(o.busy)Gu(o,r,n);else if(o.step===null){const f=f1(o);(d&&s<u1&&(t||f>c1)||f>h1)&&(o.done=!0,s++,Gu(o,r,n))}o.busy=null,o.step!==null&&p1(o,i)}const u=!h&&o.step===null;o.loop+=((h&&Kb(l)?1:0)-o.loop)*Bt(7,i),o.grip+=((u?1:0)-o.grip)*Bt(u?18:30,i),tb(a,c.x,c.y,o.grip*d1+(u?s1(l):0))}),ni.forEach(({toe:o,step:a,busy:l})=>!l&&a===null&&oa(o))}const[xi,Vu]=[A(),A()];function dp(i,e,t,n,r,s){xi.subVectors(e,i);const o=ht(xi.length(),Math.abs(t-n)+.01,(t+n)*.998);xi.normalize(),Vu.copy(r).addScaledVector(xi,-r.dot(xi)).normalize();const a=ht((t*t+o*o-n*n)/(2*t*o),-1,1);s.copy(i).addScaledVector(xi,t*a).addScaledVector(Vu,t*Math.sqrt(1-a*a)),e.copy(i).addScaledVector(xi,o)}const cl=A(0,1,0),y1={low:0,dip:0,tail:.04},_1={alert:{low:.08,dip:.05,tail:.02},run:{low:-.03,dip:0,tail:.12},feel:{low:.02,dip:.06,tail:.1},turn:{low:-.05,dip:0,tail:.16},wrap:{low:-.02,dip:.03,tail:.18},bite:{low:0,dip:.13,tail:.1}},sn={z:new Rt(El),pitch:new Rt,roll:new Rt,low:new Rt,dip:new Rt,sway:new Rt,hangX:new Rt,hangZ:new Rt,tail:new Rt(.04),drag:new Rt},w1=i=>i.reduce((e,t)=>e+t,0)/i.length,[M1,b1,S1]=[A(),A(),A(0,0,1)],[Wu,qu]=[new he,new rt];function T1(i){const e=l=>w1(ni.filter(({leg:c,busy:h})=>l(c)&&!h).map(({toe:c,lift:h,step:u})=>u===null?c.z:h.z).concat(sn.z.value-El)),[t,n]=[e(l=>l.pair<2),e(l=>l.pair>=2)],[r,s]=[e(l=>l.s>0),e(l=>l.s<0)],[o,a]=[Math.sin(se.heading),Math.cos(se.heading)];Po.position.set(se.x,se.y,sn.z.follow((t+n)/2+El,2.2,i)),Wu.makeBasis(b1.set(-o,a,0),S1,M1.set(a,o,0)),qu.setFromEuler(new oi(sn.pitch.follow(Math.atan2(n-t,2.4),1.8,i),0,sn.roll.follow(Math.atan2(r-s,2.6),1.8,i))),Po.quaternion.setFromRotationMatrix(Wu).multiply(qu)}function E1(i,{low:e,dip:t},n,r){const[s,o]=[Math.sin(se.heading),Math.cos(se.heading)],a=ni.reduce((c,{leg:h,step:u})=>c+(u===null?h.s:0),0)/4,l=sn.sway.follow(a,3.5,i);an.position.set(.02*l+sn.hangX.follow(-.035*o,2,i),-sn.low.follow(e,3,i)+.014*mn.walking*Math.sin(n)+.004*r+.07*up(),sn.hangZ.follow(-.035*s,2,i)),an.rotation.set(sn.dip.follow(t,2.6,i),.03*mn.walking*Math.sin(n/2),-.025*l)}function A1(i,e,{tail:t},n,r){const s=se.mode==="wrap"?1:0,o=sn.drag.follow(ht(-.07*se.turn,-.17,.17)+.05*Math.cos(se.heading),1.4,i);Do.rotation.set(sn.tail.follow(t,1.8,i)+.012*r+.03*mn.walking*Math.sin(n-.9)-.05*up()+.03*s*Math.sin(e*9),o+.025*mn.walking*Math.sin(n/2-.7)+.07*s*Math.sin(e*4.5),0),Do.scale.set(1+.008*r,1+.012*r,1)}function L1(i,e){const t=_1[se.mode]??y1,n=mn.stride*Math.PI*4,r=Math.sin(e*1.7);T1(i),E1(i,t,n,r),A1(i,e,t,n,r)}const[Vr,hl,Wr,go,Xu,er,yi,Dn,Yu,vo]=Array.from({length:10},()=>A()),ju={far:.3,near:1.2};function C1({s:i,pair:e,hip:t,plan:n,joints:r},s,o,a){const{femur:l,patella:c,tibia:h,metatarsus:u,tarsus:d}=n;an.worldToLocal(Vr.copy(s)),er.set(Vr.x-t.x,0,Vr.z-t.z);const f=er.length()/(l+c+h+u+d);er.normalize();const p=Ye(.35,1.25,J(.35,.9,f))-(o===null?0:.35*Math.sin(Math.PI*o));vo.set(i*1.8,0,e?.2:.7).multiplyScalar(a),Dn.copy(er).multiplyScalar(-p*.8*(1-a)).add(cl).add(vo).normalize(),hl.copy(Vr).addScaledVector(Dn,d),Dn.copy(er).multiplyScalar(-p*1.25*(1-a)).add(cl).add(vo).normalize(),Wr.copy(hl).addScaledVector(Dn,u),yi.copy(cl).addScaledVector(er,.2*(1-a)).add(vo),yi.x+=i*n.splay,e===3&&(yi.y-=.9*a);const v=Ye(ju.near,ju.far,J(.4,.95,Wr.distanceTo(t)/(l+c+h))),x=Math.sqrt(c**2+h**2+2*c*h*Math.cos(v));dp(t,Wr,l,x,yi,go);const g=Math.asin(ht(h*Math.sin(v)/x,-1,1));Dn.subVectors(Wr,go).normalize(),Yu.copy(yi).addScaledVector(Dn,-yi.dot(Dn)).normalize(),Xu.copy(go).addScaledVector(Dn,c*Math.cos(g)).addScaledVector(Yu,c*Math.sin(g));const m=[t,go,Xu,Wr,hl,Vr];r.forEach((S,T)=>hf(S,m[T],m[T+1],yi))}const R1=()=>ni.forEach(({leg:i,toe:e,step:t,loop:n})=>C1(i,e,t,n)),[ul,Zu,dl,Ju]=[A(),A(),A(),A()];function P1({s:i,hip:e,joints:t},n){const r=se.mode==="feel"||se.mode==="bite"?1:0,s=Math.max(0,Math.sin(n*(r?11:3.1)+i*1.3));ul.set(i*(.2-.05*r+.02*Math.sin(n*1.3+i)),-.27+(.05+.03*r)*s,.74+.05*Math.sin(n*1.9+i*2)),dl.copy(ul).add(Dn.set(0,.8,-.35).normalize().multiplyScalar(Ai.foot)),dp(e,dl,Ai.upper,Ai.lower,Ju.set(i*.5,1,.1),Zu);const o=[e,Zu,dl,ul];t.forEach((a,l)=>hf(a,o[l],o[l+1],Ju))}const D1=new Rt;function I1(i,e){KM.forEach(r=>P1(r,e));const t=se.mode==="bite",n=D1.follow(t?1:0,3,i);ZM.forEach(({s:r,base:s,tip:o})=>{const a=t?Math.sin(e*6+(r>0?0:1.6)):0;s.rotation.set(.02*Math.sin(e*2.3+r)-.12*n+.09*a,0,r*(.03+.13*n)),o.rotation.z=r*(.05+.75*n+.4*n*a)})}const{rr:fl}=Jt(4242),fp=Array.from({length:13},(i,e)=>({across:fl(-1,1),round:fl(0,vt),along:(e/12-.5)*.8,radius:fl(.0016,.0032)})),F1=["run","feel","turn","face","bite","return"],N1=_b(fp.length*4+1),Jr=A(),$u=A(),z1=ni.filter(({leg:i})=>i.pair===3);function B1({leg:i,toe:e},t){const n=cp(i.s,t),[r,s]=[Math.sin(se.heading),Math.cos(se.heading)];return fp.flatMap(({across:o,round:a,along:l,radius:c})=>{const h=Ye(.015,.09,n)*o,u=A(e.x-r*h,e.y+s*h,e.z-.02),d=A(be.at.x-r*l+s*.15*Math.cos(a+t*3),be.at.y+s*l+r*.15*Math.cos(a+t*3),be.at.z+.15*Math.abs(Math.sin(a+t*3)));return[{from:Jr.clone(),to:u,radius:c,sag:.03*(1-n),white:.6},{from:u,to:d,radius:c,sag:.05*(1-n),white:.6}]})}function O1(i){lp(Jr),(se.mode==="wait"||se.mode==="alert")&&$u.set(Jr.x,Jr.y,.02);const e=se.mode==="wrap"&&se.clock>.4,t=F1.includes(se.mode)?[{from:$u,to:Jr,radius:.0032,sag:.06,white:.3}]:[];N1(e?z1.flatMap(n=>B1(n,i)):t)}function U1(i,e){$b(i,e),x1(i,e),o1((t,n)=>ni.find(({leg:r})=>r.pair===t&&r.s===n).toe),L1(i,e),Po.updateMatrixWorld(!0),R1(),I1(i,e),O1(e)}const k1=A(),Nl=A(0,-.1,.1);function H1(i){Nl.lerp(k1.set(se.x*.55,se.y*.55-.05,.1),Bt(1.2,i))}const Qu={near:2,far:22},Ku={low:-1.2,high:1.3},ed={reach:.55,pace:.07},td=innerWidth<480?14:9,tt={dist:td,yaw:.32,pitch:.1,tDist:td,tYaw:.32,tPitch:.1,auto:0},Ti=new Map;let ss=0;const pp=i=>tt.tDist=ht(tt.tDist+i,Qu.near,Qu.far);Ci.addEventListener("pointerdown",i=>{Ti.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ci.setPointerCapture(i.pointerId),ss=0});Ci.addEventListener("pointermove",i=>{const e=Ti.get(i.pointerId);if(e){if(Ti.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ti.size===2){const[t,n]=[...Ti.values()],r=Math.hypot(t.x-n.x,t.y-n.y);ss&&pp((ss-r)*.02),ss=r;return}tt.tYaw-=(i.clientX-e.x)*.006,tt.tPitch=ht(tt.tPitch+(i.clientY-e.y)*.005,Ku.low,Ku.high)}});const mp=i=>{Ti.delete(i.pointerId),ss=0};Ci.addEventListener("pointerup",mp);Ci.addEventListener("pointercancel",mp);Ci.addEventListener("wheel",i=>{i.preventDefault(),pp(i.deltaY*.008)},{passive:!1});function G1(i,e){!Ti.size&&!sf&&(tt.auto+=(ed.reach*Math.sin(si.value*ed.pace)-tt.auto)*Bt(1.5,i));const t=Bt(5,i);tt.yaw+=(tt.tYaw-tt.yaw)*t,tt.pitch+=(tt.tPitch-tt.pitch)*t,tt.dist+=(tt.tDist-tt.dist)*t;const n=tt.yaw+tt.auto,r=Math.cos(tt.pitch)*tt.dist;$n.position.set(e.x+Math.sin(n)*r,e.y+Math.sin(tt.pitch)*tt.dist,e.z+Math.cos(n)*r),$n.lookAt(e)}const zl=4,gp=new Sr,V1=new Ts(-1,1,1,-1,0,1),Rc=new et(new Jl(2,2));Rc.frustumCulled=!1;gp.add(Rc);const ha=(i,e={})=>new Gt({depthTest:!1,depthWrite:!1,...e,uniforms:{source:{value:null},texel:{value:new $},frame:{value:null},glow:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source, frame; uniform vec2 texel; uniform float glow; varying vec2 vUv;
      vec3 tap(float x, float y) { return texture2D(source, vUv + texel * vec2(x, y)).rgb; }
      vec3 box(float r) { return 0.25 * (tap(-r, -r) + tap(r, -r) + tap(-r, r) + tap(r, r)); }
      void main() { ${i} }`}),W1=ha(`
  vec3 c = box(1.0);
  gl_FragColor = vec4(c * smoothstep(0.72, 1.0, max(c.r, max(c.g, c.b))), 1.0);`),q1=ha("gl_FragColor = vec4(box(1.0), 1.0);"),X1=ha("gl_FragColor = vec4(0.72 * box(0.75), 1.0);",{blending:ml,transparent:!0}),pl=ha(`
  vec2 d = vUv - 0.5;
  vec3 c = texture2D(frame, vUv).rgb * (1.0 - 0.55 * smoothstep(0.12, 0.62, dot(d, d)));
  if (glow > 0.0) c += glow * box(0.75);
  gl_FragColor = vec4(c, 1.0);`);let Xn=null,Bl=0;Ko(i=>Bl=i.glow?.3:0);function Y1({width:i,height:e}){if(Xn&&Xn.frame.width===i&&Xn.frame.height===e)return Xn;Xn&&[Xn.frame,...Xn.glow].forEach(s=>s.dispose());const t=Ke.capabilities.isWebGL2?gd:on,n=new t(i,e,{encoding:xr}),r=Array.from({length:zl},(s,o)=>{const a=l=>Math.max(1,l>>o+2);return new on(a(i),a(e),{depthBuffer:!1})});return Xn={frame:n,glow:r}}function xo(i,e,t){i.uniforms.source.value=e.texture,i.uniforms.texel.value.set(1/e.width,1/e.height),Rc.material=i,Ke.setRenderTarget(t),Ke.render(gp,V1)}function j1(){Ke.compile(yt,$n),yt.traverse(i=>{if(!(i instanceof et))return;const{map:e,normalMap:t}=i.material;[e,t].forEach(n=>n&&Ke.initTexture(n))})}function Z1(){const{frame:i,glow:e}=Y1(Ke.domElement);if(Ke.autoClear=!0,Ke.setRenderTarget(i),Ke.render(yt,$n),i.depthBuffer=!1,Ke.autoClear=!1,Bl>0){xo(W1,i,e[0]);for(let t=1;t<zl;t++)xo(q1,e[t-1],e[t]);for(let t=zl-1;t>0;t--)xo(X1,e[t],e[t-1])}pl.uniforms.frame.value=i.texture,pl.uniforms.glow.value=Bl,xo(pl,e[0],null)}const J1=1/20;let nd=performance.now();function vp(){requestAnimationFrame(vp);const i=performance.now(),e=i-nd;nd=i,Ww(e);const t=Math.min(e/1e3,J1);si.value+=t,U1(t,si.value),H1(t),G1(t,Nl),SM(Nl),Z1()}j1();vp();
