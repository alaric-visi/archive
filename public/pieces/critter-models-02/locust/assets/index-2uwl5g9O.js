var Zf=Object.defineProperty;var Jf=(i,e,t)=>e in i?Zf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ms=(i,e,t)=>Jf(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ku="128",$f=0,Il=1,Qf=2,Lc=1,Kf=2,qr=3,hs=0,lt=1,Fn=2,Vu=1,$n=0,Zr=1,go=2,Dl=3,Fl=4,ep=5,Qi=100,tp=101,np=102,Nl=103,zl=104,ip=200,rp=201,sp=202,op=203,Wu=204,qu=205,ap=206,cp=207,lp=208,hp=209,up=210,dp=0,fp=1,pp=2,oc=3,mp=4,gp=5,vp=6,xp=7,Bo=0,yp=1,_p=2,or=0,wp=1,Mp=2,bp=3,Xu=4,Sp=5,Yu=300,Cc=301,Rc=302,Bl=303,Ol=304,Oo=306,Pc=307,vo=1e3,nn=1001,ac=1002,xt=1003,Ul=1004,Hl=1005,Ot=1006,Ep=1007,Uo=1008,us=1009,Tp=1010,Ap=1011,xo=1012,Lp=1013,uo=1014,Yn=1015,yo=1016,Cp=1017,Rp=1018,Pp=1019,Jr=1020,Ip=1021,Mi=1022,Ut=1023,Dp=1024,Fp=1025,Np=Ut,ar=1026,es=1027,zp=1028,Bp=1029,Op=1030,Up=1031,Hp=1032,Gp=1033,Gl=33776,kl=33777,Vl=33778,Wl=33779,ql=35840,Xl=35841,Yl=35842,jl=35843,kp=36196,Zl=37492,Jl=37496,Vp=37808,Wp=37809,qp=37810,Xp=37811,Yp=37812,jp=37813,Zp=37814,Jp=37815,$p=37816,Qp=37817,Kp=37818,em=37819,tm=37820,nm=37821,im=36492,rm=37840,sm=37841,om=37842,am=37843,cm=37844,lm=37845,hm=37846,um=37847,dm=37848,fm=37849,pm=37850,mm=37851,gm=37852,vm=37853,xm=2200,ym=2201,_m=2202,_o=2300,wo=2301,la=2302,er=2400,tr=2401,Mo=2402,Ic=2500,ju=2501,Zu=0,wm=1,$l=2,Dt=3e3,Ti=3001,Dc=3007,Fc=3002,Mm=3003,Ju=3004,$u=3005,Qu=3006,bm=3200,Ku=3201,yr=0,Sm=1,ha=7680,Em=519,ts=35044,Si=35048,Ql="300 es";class Ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const vt=[];for(let i=0;i<256;i++)vt[i]=(i<16?"0":"")+i.toString(16);const ua=Math.PI/180,cc=180/Math.PI;function rn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vt[i&255]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]+"-"+vt[e&255]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[t&63|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[n&255]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toUpperCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function Tm(i,e){return(i%e+e)%e}function da(i,e,t){return(1-t)*i+t*e}function Kl(i){return(i&i-1)===0&&i!==0}function Am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}class j{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}j.prototype.isVector2=!0;class _t{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=r[0],x=r[3],g=r[6],p=r[1],_=r[4],S=r[7],E=r[2],y=r[5],R=r[8];return s[0]=o*v+a*p+c*E,s[3]=o*x+a*_+c*y,s[6]=o*g+a*S+c*R,s[1]=l*v+h*p+d*E,s[4]=l*x+h*_+d*y,s[7]=l*g+h*S+d*R,s[2]=u*v+f*p+m*E,s[5]=u*x+f*_+m*y,s[8]=u*g+f*S+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,m=t*d+n*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=u*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){const t=Math.cos(e),n=Math.sin(e),r=this.elements,s=r[0],o=r[3],a=r[6],c=r[1],l=r[4],h=r[7];return r[0]=t*s+n*c,r[3]=t*o+n*l,r[6]=t*a+n*h,r[1]=-n*s+t*c,r[4]=-n*o+t*l,r[7]=-n*a+t*h,this}translate(e,t){const n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}_t.prototype.isMatrix3=!0;let Ri;class _r{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),Ri.width=e.width,Ri.height=e.height;const n=Ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}}let Cm=0;class Mt extends Ai{constructor(e=Mt.DEFAULT_IMAGE,t=Mt.DEFAULT_MAPPING,n=nn,r=nn,s=Ot,o=Uo,a=Ut,c=us,l=1,h=Dt){super(),Object.defineProperty(this,"id",{value:Cm++}),this.uuid=rn(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){const r=this.image;if(r.uuid===void 0&&(r.uuid=rn()),!t&&e.images[r.uuid]===void 0){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fa(r[o].image)):s.push(fa(r[o]))}else s=fa(r);e.images[r.uuid]={uuid:r.uuid,url:s}}n.image=r.uuid}return t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case nn:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case nn:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}}Mt.DEFAULT_IMAGE=void 0;Mt.DEFAULT_MAPPING=Yu;Mt.prototype.isTexture=!0;function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_r.getDataURL(i):i.data?{data:Array.prototype.slice.call(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class qe{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],v=c[2],x=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,S=(f+1)/2,E=(g+1)/2,y=(h+u)/4,R=(d+v)/4,I=(m+x)/4;return _>S&&_>E?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=y/n,s=R/n):S>E?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=y/r,s=I/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=R/s,r=I/s),this.set(n,r,s,t),this}let p=Math.sqrt((x-m)*(x-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(p)<.001&&(p=1),this.x=(x-m)/p,this.y=(d-v)/p,this.z=(u-h)/p,this.w=Math.acos((l+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}qe.prototype.isVector4=!0;class yn extends Ai{constructor(e,t,n){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t),n=n||{},this.texture=new Mt(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ot,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.prototype.isWebGLRenderTarget=!0;class ed extends yn{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}}ed.prototype.isWebGLMultisampleRenderTarget=!0;class mt{constructor(e=0,t=0,n=0,r=1){this._x=e,this._y=t,this._z=n,this._w=r}static slerp(e,t,n,r){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,r)}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3];const u=s[o+0],f=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(d!==v||c!==u||l!==f||h!==m){let x=1-a;const g=c*u+l*f+h*m+d*v,p=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const E=Math.sqrt(_),y=Math.atan2(E,g*p);x=Math.sin(x*y)/E,a=Math.sin(a*y)/E}const S=a*p;if(c=c*x+u*S,l=l*x+f*S,h=h*x+m*S,d=d*x+v*S,x===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[o],u=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-a*f,e[t+2]=l*m+h*f+a*u-c*d,e[t+3]=h*m-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),d=a(s/2),u=c(n/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}mt.prototype.isQuaternion=!0;class M{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=c*t+o*r-a*n,h=c*n+a*t-s*r,d=c*r+s*n-o*t,u=-s*t-o*n-a*r;return this.x=l*c+u*-s+h*-a-d*-o,this.y=h*c+u*-o+d*-s-l*-a,this.z=d*c+u*-a+l*-o-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}M.prototype.isVector3=!0;const pa=new M,eh=new mt;class kt{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let c=0,l=e.length;c<l;c+=3){const h=e[c],d=e[c+1],u=e[c+2];h<t&&(t=h),d<n&&(n=d),u<r&&(r=u),h>s&&(s=h),d>o&&(o=d),u>a&&(a=u)}return this.min.set(t,n,r),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let c=0,l=e.count;c<l;c++){const h=e.getX(c),d=e.getY(c),u=e.getZ(c);h<t&&(t=h),d<n&&(n=d),u<r&&(r=u),h>s&&(s=h),d>o&&(o=d),u>a&&(a=u)}return this.min.set(t,n,r),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new M),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new M),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);const t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox),ma.applyMatrix4(e.matrixWorld),this.union(ma));const n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new M),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Pr),Pr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),bs.subVectors(this.max,Ir),Pi.subVectors(e.a,Ir),Ii.subVectors(e.b,Ir),Di.subVectors(e.c,Ir),zn.subVectors(Ii,Pi),Bn.subVectors(Di,Ii),fi.subVectors(Pi,Di);let t=[0,-zn.z,zn.y,0,-Bn.z,Bn.y,0,-fi.z,fi.y,zn.z,0,-zn.x,Bn.z,0,-Bn.x,fi.z,0,-fi.x,-zn.y,zn.x,0,-Bn.y,Bn.x,0,-fi.y,fi.x,0];return!ga(t,Pi,Ii,Di,bs)||(t=[1,0,0,0,1,0,0,0,1],!ga(t,Pi,Ii,Di,bs))?!1:(Ss.crossVectors(zn,Bn),t=[Ss.x,Ss.y,Ss.z],ga(t,Pi,Ii,Di,bs))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new M),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Pr.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(Pr).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}kt.prototype.isBox3=!0;const En=[new M,new M,new M,new M,new M,new M,new M,new M],Pr=new M,ma=new kt,Pi=new M,Ii=new M,Di=new M,zn=new M,Bn=new M,fi=new M,Ir=new M,bs=new M,Ss=new M,pi=new M;function ga(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){pi.fromArray(i,s);const a=r.x*Math.abs(pi.x)+r.y*Math.abs(pi.y)+r.z*Math.abs(pi.z),c=e.dot(pi),l=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Rm=new kt,th=new M,va=new M,xa=new M;class Li{constructor(e=new M,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new M),t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new kt),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){xa.subVectors(e,this.center);const t=xa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.add(xa.multiplyScalar(r/n)),this.radius+=r}return this}union(e){return va.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(th.copy(e.center).add(va)),this.expandByPoint(th.copy(e.center).sub(va)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new M,ya=new M,Es=new M,On=new M,_a=new M,Ts=new M,wa=new M;class wr{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new M),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new M),t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.direction).multiplyScalar(t).add(this.origin),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ya.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),On.copy(this.origin).sub(ya);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Es),a=On.dot(this.direction),c=-On.dot(Es),l=On.lengthSq(),h=Math.abs(1-o*o);let d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=s*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),r&&r.copy(Es).multiplyScalar(u).add(ya),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),r=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return a<0&&c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>r||((s>n||n!==n)&&(n=s),(o<r||r!==r)&&(r=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,r,s){_a.subVectors(t,e),Ts.subVectors(n,e),wa.crossVectors(_a,Ts);let o=this.direction.dot(wa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);const c=a*this.direction.dot(Ts.crossVectors(On,Ts));if(c<0)return null;const l=a*this.direction.dot(_a.cross(On));if(l<0||c+l>o)return null;const h=-a*On.dot(wa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,r,s,o,a,c,l,h,d,u,f,m,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Fi.setFromMatrixColumn(e,0).length(),s=1/Fi.setFromMatrixColumn(e,1).length(),o=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*h,f=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,m=l*h,v=l*d;t[0]=u+v*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,m=l*h,v=l*d;t[0]=u-v*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*h,f=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pm,e,Im)}lookAt(e,t,n){const r=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Un.crossVectors(n,Nt),Un.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Un.crossVectors(n,Nt)),Un.normalize(),As.crossVectors(Nt,Un),r[0]=Un.x,r[4]=As.x,r[8]=Nt.x,r[1]=Un.y,r[5]=As.y,r[9]=Nt.y,r[2]=Un.z,r[6]=As.z,r[10]=Nt.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],x=n[10],g=n[14],p=n[3],_=n[7],S=n[11],E=n[15],y=r[0],R=r[4],I=r[8],D=r[12],z=r[1],H=r[5],U=r[9],A=r[13],F=r[2],N=r[6],L=r[10],q=r[14],K=r[3],J=r[7],le=r[11],se=r[15];return s[0]=o*y+a*z+c*F+l*K,s[4]=o*R+a*H+c*N+l*J,s[8]=o*I+a*U+c*L+l*le,s[12]=o*D+a*A+c*q+l*se,s[1]=h*y+d*z+u*F+f*K,s[5]=h*R+d*H+u*N+f*J,s[9]=h*I+d*U+u*L+f*le,s[13]=h*D+d*A+u*q+f*se,s[2]=m*y+v*z+x*F+g*K,s[6]=m*R+v*H+x*N+g*J,s[10]=m*I+v*U+x*L+g*le,s[14]=m*D+v*A+x*q+g*se,s[3]=p*y+_*z+S*F+E*K,s[7]=p*R+_*H+S*N+E*J,s[11]=p*I+_*U+S*L+E*le,s[15]=p*D+_*A+S*q+E*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],v=e[7],x=e[11],g=e[15];return m*(+s*c*d-r*l*d-s*a*u+n*l*u+r*a*f-n*c*f)+v*(+t*c*f-t*l*u+s*o*u-r*o*f+r*l*h-s*c*h)+x*(+t*l*d-t*a*f-s*o*d+n*o*f+s*a*h-n*l*h)+g*(-r*a*h-t*c*d+t*a*u+r*o*d-n*o*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],v=e[13],x=e[14],g=e[15],p=d*x*l-v*u*l+v*c*f-a*x*f-d*c*g+a*u*g,_=m*u*l-h*x*l-m*c*f+o*x*f+h*c*g-o*u*g,S=h*v*l-m*d*l+m*a*f-o*v*f-h*a*g+o*d*g,E=m*d*c-h*v*c-m*a*u+o*v*u+h*a*x-o*d*x,y=t*p+n*_+r*S+s*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/y;return e[0]=p*R,e[1]=(v*u*s-d*x*s-v*r*f+n*x*f+d*r*g-n*u*g)*R,e[2]=(a*x*s-v*c*s+v*r*l-n*x*l-a*r*g+n*c*g)*R,e[3]=(d*c*s-a*u*s-d*r*l+n*u*l+a*r*f-n*c*f)*R,e[4]=_*R,e[5]=(h*x*s-m*u*s+m*r*f-t*x*f-h*r*g+t*u*g)*R,e[6]=(m*c*s-o*x*s-m*r*l+t*x*l+o*r*g-t*c*g)*R,e[7]=(o*u*s-h*c*s+h*r*l-t*u*l-o*r*f+t*c*f)*R,e[8]=S*R,e[9]=(m*d*s-h*v*s-m*n*f+t*v*f+h*n*g-t*d*g)*R,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*g+t*a*g)*R,e[11]=(h*a*s-o*d*s-h*n*l+t*d*l+o*n*f-t*a*f)*R,e[12]=E*R,e[13]=(h*v*r-m*d*r+m*n*u-t*v*u-h*n*x+t*d*x)*R,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*x-t*a*x)*R,e[15]=(o*d*r-h*a*r+h*n*c-t*d*c-o*n*u+t*a*u)*R,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,m=s*d,v=o*h,x=o*d,g=a*d,p=c*l,_=c*h,S=c*d,E=n.x,y=n.y,R=n.z;return r[0]=(1-(v+g))*E,r[1]=(f+S)*E,r[2]=(m-_)*E,r[3]=0,r[4]=(f-S)*y,r[5]=(1-(u+g))*y,r[6]=(x+p)*y,r[7]=0,r[8]=(m+_)*R,r[9]=(x-p)*R,r[10]=(1-(u+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Fi.set(r[0],r[1],r[2]).length();const o=Fi.set(r[4],r[5],r[6]).length(),a=Fi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qt.copy(this);const l=1/s,h=1/o,d=1/a;return Qt.elements[0]*=l,Qt.elements[1]*=l,Qt.elements[2]*=l,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=d,Qt.elements[9]*=d,Qt.elements[10]*=d,t.setFromRotationMatrix(Qt),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o){o===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,c=2*s/(t-e),l=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),u=-(o+s)/(o-s),f=-2*o*s/(o-s);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=l,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,r,s,o){const a=this.elements,c=1/(t-e),l=1/(n-r),h=1/(o-s),d=(t+e)*c,u=(n+r)*l,f=(o+s)*h;return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=-2*h,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}de.prototype.isMatrix4=!0;const Fi=new M,Qt=new de,Pm=new M(0,0,0),Im=new M(1,1,1),Un=new M,As=new M,Nt=new M,nh=new de,ih=new mt;class Ci{constructor(e=0,t=0,n=0,r=Ci.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._order=r||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,n){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nh,t,n)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new M(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}Ci.prototype.isEuler=!0;Ci.DefaultOrder="XYZ";Ci.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class Dm{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}}let Fm=0;const rh=new M,Ni=new mt,An=new de,Ls=new M,Dr=new M,Nm=new M,zm=new mt,sh=new M(1,0,0),oh=new M(0,1,0),ah=new M(0,0,1),Bm={type:"added"},ch={type:"removed"};class Ue extends Ai{constructor(){super(),Object.defineProperty(this,"id",{value:Fm++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DefaultUp.clone();const e=new M,t=new Ci,n=new mt,r=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new de},normalMatrix:{value:new _t}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Ue.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new Dm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(sh,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sh,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ls.copy(e):Ls.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Dr,Ls,this.up):An.lookAt(Ls,Dr,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),Ni.setFromRotationMatrix(An),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Bm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ch)),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(ch)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new M),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new mt),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,Nm),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new M),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,zm,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new M),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ue.DefaultUp=new M(0,1,0);Ue.DefaultMatrixAutoUpdate=!0;Ue.prototype.isObject3D=!0;const Ma=new M,Om=new M,Um=new _t;class pn{constructor(e=new M(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ma.subVectors(n,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new M),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new M);const n=e.delta(Ma),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(n).multiplyScalar(s).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new M),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Um.getNormalMatrix(e),r=this.coplanarPoint(Ma).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}pn.prototype.isPlane=!0;const Kt=new M,Ln=new M,ba=new M,Cn=new M,zi=new M,Bi=new M,lh=new M,Sa=new M,Ea=new M,Ta=new M;class ot{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),r=new M),r.subVectors(n,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kt.subVectors(r,t),Ln.subVectors(n,t),ba.subVectors(e,t);const o=Kt.dot(Kt),a=Kt.dot(Ln),c=Kt.dot(ba),l=Ln.dot(Ln),h=Ln.dot(ba),d=o*l-a*a;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new M),d===0)return s.set(-2,-1,-1);const u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cn),Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getUV(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Cn),c.set(0,0),c.addScaledVector(s,Cn.x),c.addScaledVector(o,Cn.y),c.addScaledVector(a,Cn.z),c}static isFrontFacing(e,t,n,r){return Kt.subVectors(n,t),Ln.subVectors(e,t),Kt.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),Kt.cross(Ln).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new M),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ot.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new pn),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ot.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return ot.getUV(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return ot.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ot.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new M);const n=this.a,r=this.b,s=this.c;let o,a;zi.subVectors(r,n),Bi.subVectors(s,n),Sa.subVectors(e,n);const c=zi.dot(Sa),l=Bi.dot(Sa);if(c<=0&&l<=0)return t.copy(n);Ea.subVectors(e,r);const h=zi.dot(Ea),d=Bi.dot(Ea);if(h>=0&&d<=h)return t.copy(r);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(zi,o);Ta.subVectors(e,s);const f=zi.dot(Ta),m=Bi.dot(Ta);if(m>=0&&f<=m)return t.copy(s);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Bi,a);const x=h*m-f*d;if(x<=0&&d-h>=0&&f-m>=0)return lh.subVectors(s,r),a=(d-h)/(d-h+(f-m)),t.copy(r).addScaledVector(lh,a);const g=1/(x+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(zi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let Hm=0;function gt(){Object.defineProperty(this,"id",{value:Hm++}),this.uuid=rn(),this.name="",this.type="Material",this.fog=!0,this.blending=Zr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Wu,this.blendDst=qu,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=oc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}gt.prototype=Object.assign(Object.create(Ai.prototype),{constructor:gt,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(i){if(i!==void 0)for(const e in i){const t=i[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===Vu;continue}const n=this[e];if(n===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}n&&n.isColor?n.set(t):n&&n.isVector3&&t&&t.isVector3?n.copy(t):this[e]=t}},toJSON:function(i){const e=i===void 0||typeof i=="string";e&&(i={textures:{},images:{}});const t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(i).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(i).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(i).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(i).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(i).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(i).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(i).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(i).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(i).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(i).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(i).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(i).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(i).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(i).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(i).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(i).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(i).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(t.blending=this.blending),this.side!==hs&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function n(r){const s=[];for(const o in r){const a=r[o];delete a.metadata,s.push(a)}return s}if(e){const r=n(i.textures),s=n(i.images);r.length>0&&(t.textures=r),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(i){this.name=i.name,this.fog=i.fog,this.blending=i.blending,this.side=i.side,this.vertexColors=i.vertexColors,this.opacity=i.opacity,this.transparent=i.transparent,this.blendSrc=i.blendSrc,this.blendDst=i.blendDst,this.blendEquation=i.blendEquation,this.blendSrcAlpha=i.blendSrcAlpha,this.blendDstAlpha=i.blendDstAlpha,this.blendEquationAlpha=i.blendEquationAlpha,this.depthFunc=i.depthFunc,this.depthTest=i.depthTest,this.depthWrite=i.depthWrite,this.stencilWriteMask=i.stencilWriteMask,this.stencilFunc=i.stencilFunc,this.stencilRef=i.stencilRef,this.stencilFuncMask=i.stencilFuncMask,this.stencilFail=i.stencilFail,this.stencilZFail=i.stencilZFail,this.stencilZPass=i.stencilZPass,this.stencilWrite=i.stencilWrite;const e=i.clippingPlanes;let t=null;if(e!==null){const n=e.length;t=new Array(n);for(let r=0;r!==n;++r)t[r]=e[r].clone()}return this.clippingPlanes=t,this.clipIntersection=i.clipIntersection,this.clipShadows=i.clipShadows,this.shadowSide=i.shadowSide,this.colorWrite=i.colorWrite,this.precision=i.precision,this.polygonOffset=i.polygonOffset,this.polygonOffsetFactor=i.polygonOffsetFactor,this.polygonOffsetUnits=i.polygonOffsetUnits,this.dithering=i.dithering,this.alphaTest=i.alphaTest,this.alphaToCoverage=i.alphaToCoverage,this.premultipliedAlpha=i.premultipliedAlpha,this.visible=i.visible,this.toneMapped=i.toneMapped,this.userData=JSON.parse(JSON.stringify(i.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(gt.prototype,"needsUpdate",{set:function(i){i===!0&&this.version++}});const td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},en={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Aa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function La(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ca(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}class he{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=Tm(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Aa(s,r,e+1/3),this.g=Aa(s,r,e),this.b=Aa(s,r,e-1/3)}return this}setStyle(e){function t(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,t(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,t(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const a=parseFloat(r[1])/360,c=parseInt(r[2],10)/100,l=parseInt(r[3],10)/100;return t(r[4]),this.setHSL(a,c,l)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],s=r.length;if(s===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){const t=td[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){const n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});const t=this.r,n=this.g,r=this.b,s=Math.max(t,n,r),o=Math.min(t,n,r);let a,c;const l=(o+s)/2;if(o===s)a=0,c=0;else{const h=s-o;switch(c=l<=.5?h/(s+o):h/(2-s-o),s){case t:a=(n-r)/h+(n<r?6:0);break;case n:a=(r-t)/h+2;break;case r:a=(t-n)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=l,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(en),en.h+=e,en.s+=t,en.l+=n,this.setHSL(en.h,en.s,en.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(en),e.getHSL(Cs);const n=da(en.h,Cs.h,t),r=da(en.s,Cs.s,t),s=da(en.l,Cs.l,t);return this.setHSL(n,r,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}he.NAMES=td;he.prototype.isColor=!0;he.prototype.r=1;he.prototype.g=1;he.prototype.b=1;class Nc extends gt{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}}Nc.prototype.isMeshBasicMaterial=!0;const je=new M,Rs=new j;class Ie{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=ts,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",r),o=new he),t[n++]=o.r,t[n++]=o.g,t[n++]=o.b}return this}copyVector2sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",r),o=new j),t[n++]=o.x,t[n++]=o.y}return this}copyVector3sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",r),o=new M),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z}return this}copyVector4sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",r),o=new qe),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z,t[n++]=o.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyMatrix3(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.applyMatrix4(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.applyNormalMatrix(e),this.setXYZ(t,je.x,je.y,je.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)je.x=this.getX(t),je.y=this.getY(t),je.z=this.getZ(t),je.transformDirection(e),this.setXYZ(t,je.x,je.y,je.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ts&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}Ie.prototype.isBufferAttribute=!0;class nd extends Ie{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class id extends Ie{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Gm extends Ie{constructor(e,t,n){super(new Uint16Array(e),t,n)}}Gm.prototype.isFloat16BufferAttribute=!0;class Oe extends Ie{constructor(e,t,n){super(new Float32Array(e),t,n)}}function rd(i){if(i.length===0)return-1/0;let e=i[0];for(let t=1,n=i.length;t<n;++t)i[t]>e&&(e=i[t]);return e}let km=0;const un=new de,Ra=new Ue,Oi=new M,zt=new kt,Fr=new kt,ht=new M;class De extends Ai{constructor(){super(),Object.defineProperty(this,"id",{value:km++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)>65535?id:nd)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new _t().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Oe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];zt.setFromBufferAttribute(s),this.morphTargetsRelative?(ht.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(ht),ht.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(ht)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new M,1/0);return}if(e){const n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Fr.setFromBufferAttribute(a),this.morphTargetsRelative?(ht.addVectors(zt.min,Fr.min),zt.expandByPoint(ht),ht.addVectors(zt.max,Fr.max),zt.expandByPoint(ht)):(zt.expandByPoint(Fr.min),zt.expandByPoint(Fr.max))}zt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)ht.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ht));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ht.fromBufferAttribute(a,l),c&&(Oi.fromBufferAttribute(e,l),ht.add(Oi)),r=Math.max(r,n.distanceToSquared(ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;t.tangent===void 0&&this.setAttribute("tangent",new Ie(new Float32Array(4*a),4));const c=t.tangent.array,l=[],h=[];for(let z=0;z<a;z++)l[z]=new M,h[z]=new M;const d=new M,u=new M,f=new M,m=new j,v=new j,x=new j,g=new M,p=new M;function _(z,H,U){d.fromArray(r,z*3),u.fromArray(r,H*3),f.fromArray(r,U*3),m.fromArray(o,z*2),v.fromArray(o,H*2),x.fromArray(o,U*2),u.sub(d),f.sub(d),v.sub(m),x.sub(m);const A=1/(v.x*x.y-x.x*v.y);isFinite(A)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(A),p.copy(f).multiplyScalar(v.x).addScaledVector(u,-x.x).multiplyScalar(A),l[z].add(g),l[H].add(g),l[U].add(g),h[z].add(p),h[H].add(p),h[U].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let z=0,H=S.length;z<H;++z){const U=S[z],A=U.start,F=U.count;for(let N=A,L=A+F;N<L;N+=3)_(n[N+0],n[N+1],n[N+2])}const E=new M,y=new M,R=new M,I=new M;function D(z){R.fromArray(s,z*3),I.copy(R);const H=l[z];E.copy(H),E.sub(R.multiplyScalar(R.dot(H))).normalize(),y.crossVectors(I,H);const A=y.dot(h[z])<0?-1:1;c[z*4]=E.x,c[z*4+1]=E.y,c[z*4+2]=E.z,c[z*4+3]=A}for(let z=0,H=S.length;z<H;++z){const U=S[z],A=U.start,F=U.count;for(let N=A,L=A+F;N<L;N+=3)D(n[N+0]),D(n[N+1]),D(n[N+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new M,s=new M,o=new M,a=new M,c=new M,l=new M,h=new M,d=new M;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),v=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const r in n){if(e.attributes[r]===void 0)continue;const o=n[r].array,a=e.attributes[r],c=a.array,l=a.itemSize*t,h=Math.min(c.length,o.length-l);for(let d=0,u=l;d<h;d++,u++)o[u]=c[d]}return this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ht.fromBufferAttribute(e,t),ht.normalize(),e.setXYZ(t,ht.x,ht.y,ht.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,x=c.length;v<x;v++){f=c[v]*h;for(let g=0;g<h;g++)u[m++]=l[f++]}return new Ie(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new De,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new De().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}De.prototype.isBufferGeometry=!0;const hh=new de,Ui=new wr,Pa=new Li,Hn=new M,Gn=new M,kn=new M,Ia=new M,Da=new M,Fa=new M,Ps=new M,Is=new M,Ds=new M,Fs=new j,Ns=new j,zs=new j,Na=new M,Bs=new M;class Qe extends Ue{constructor(e=new De,t=new Nc){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;if(r===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),e.ray.intersectsSphere(Pa)===!1)||(hh.copy(s).invert(),Ui.copy(e.ray).applyMatrix4(hh),n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1))return;let o;if(n.isBufferGeometry){const a=n.index,c=n.attributes.position,l=n.morphAttributes.position,h=n.morphTargetsRelative,d=n.attributes.uv,u=n.attributes.uv2,f=n.groups,m=n.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=r[g.materialIndex],_=Math.max(g.start,m.start),S=Math.min(g.start+g.count,m.start+m.count);for(let E=_,y=S;E<y;E+=3){const R=a.getX(E),I=a.getX(E+1),D=a.getX(E+2);o=Os(this,p,e,Ui,c,l,h,d,u,R,I,D),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const _=a.getX(g),S=a.getX(g+1),E=a.getX(g+2);o=Os(this,r,e,Ui,c,l,h,d,u,_,S,E),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=r[g.materialIndex],_=Math.max(g.start,m.start),S=Math.min(g.start+g.count,m.start+m.count);for(let E=_,y=S;E<y;E+=3){const R=E,I=E+1,D=E+2;o=Os(this,p,e,Ui,c,l,h,d,u,R,I,D),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const _=g,S=g+1,E=g+2;o=Os(this,r,e,Ui,c,l,h,d,u,_,S,E),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}Qe.prototype.isMesh=!0;function Vm(i,e,t,n,r,s,o,a){let c;if(e.side===lt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side!==Fn,a),c===null)return null;Bs.copy(a),Bs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Bs);return l<t.near||l>t.far?null:{distance:l,point:Bs.clone(),object:i}}function Os(i,e,t,n,r,s,o,a,c,l,h,d){Hn.fromBufferAttribute(r,l),Gn.fromBufferAttribute(r,h),kn.fromBufferAttribute(r,d);const u=i.morphTargetInfluences;if(e.morphTargets&&s&&u){Ps.set(0,0,0),Is.set(0,0,0),Ds.set(0,0,0);for(let m=0,v=s.length;m<v;m++){const x=u[m],g=s[m];x!==0&&(Ia.fromBufferAttribute(g,l),Da.fromBufferAttribute(g,h),Fa.fromBufferAttribute(g,d),o?(Ps.addScaledVector(Ia,x),Is.addScaledVector(Da,x),Ds.addScaledVector(Fa,x)):(Ps.addScaledVector(Ia.sub(Hn),x),Is.addScaledVector(Da.sub(Gn),x),Ds.addScaledVector(Fa.sub(kn),x)))}Hn.add(Ps),Gn.add(Is),kn.add(Ds)}i.isSkinnedMesh&&e.skinning&&(i.boneTransform(l,Hn),i.boneTransform(h,Gn),i.boneTransform(d,kn));const f=Vm(i,e,t,n,Hn,Gn,kn,Na);if(f){a&&(Fs.fromBufferAttribute(a,l),Ns.fromBufferAttribute(a,h),zs.fromBufferAttribute(a,d),f.uv=ot.getUV(Na,Hn,Gn,kn,Fs,Ns,zs,new j)),c&&(Fs.fromBufferAttribute(c,l),Ns.fromBufferAttribute(c,h),zs.fromBufferAttribute(c,d),f.uv2=ot.getUV(Na,Hn,Gn,kn,Fs,Ns,zs,new j));const m={a:l,b:h,c:d,normal:new M,materialIndex:0};ot.getNormal(Hn,Gn,kn,m.normal),f.face=m}return f}class zc extends De{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(d,2));function m(v,x,g,p,_,S,E,y,R,I,D){const z=S/R,H=E/I,U=S/2,A=E/2,F=y/2,N=R+1,L=I+1;let q=0,K=0;const J=new M;for(let le=0;le<L;le++){const se=le*H-A;for(let ye=0;ye<N;ye++){const _e=ye*z-U;J[v]=_e*p,J[x]=se*_,J[g]=F,l.push(J.x,J.y,J.z),J[v]=0,J[x]=0,J[g]=y>0?1:-1,h.push(J.x,J.y,J.z),d.push(ye/R),d.push(1-le/I),q+=1}}for(let le=0;le<I;le++)for(let se=0;se<R;se++){const ye=u+se+N*le,_e=u+se+N*(le+1),k=u+(se+1)+N*(le+1),Ge=u+(se+1)+N*le;c.push(ye,_e,Ge),c.push(_e,k,Ge),K+=6}a.addGroup(f,K,D),f+=K,u+=q}}}function fr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function bt(i){const e={};for(let t=0;t<i.length;t++){const n=fr(i[t]);for(const r in n)e[r]=n[r]}return e}const Wm={clone:fr,merge:bt};var qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ht extends gt{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=qm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}Ht.prototype.isShaderMaterial=!0;class Bc extends Ue{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new M),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}Bc.prototype.isCamera=!0;class At extends Bc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}At.prototype.isPerspectiveCamera=!0;const Hi=90,Gi=1;class Oc extends Ue{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;const r=new At(Hi,Gi,e,t);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new M(1,0,0)),this.add(r);const s=new At(Hi,Gi,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new M(-1,0,0)),this.add(s);const o=new At(Hi,Gi,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(new M(0,1,0)),this.add(o);const a=new At(Hi,Gi,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new M(0,-1,0)),this.add(a);const c=new At(Hi,Gi,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new M(0,0,1)),this.add(c);const l=new At(Hi,Gi,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new M(0,0,-1)),this.add(l)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[r,s,o,a,c,l]=this.children,h=e.xr.enabled,d=e.getRenderTarget();e.xr.enabled=!1;const u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,r),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,c),n.texture.generateMipmaps=u,e.setRenderTarget(n,5),e.render(t,l),e.setRenderTarget(d),e.xr.enabled=h}}class Ho extends Mt{constructor(e,t,n,r,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Cc,a=a!==void 0?a:Mi,super(e,t,n,r,s,o,a,c,l,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}Ho.prototype.isCubeTexture=!0;class sd extends yn{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new Ho(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ot,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Ut,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zc(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:lt,blending:$n});s.uniforms.tEquirect.value=t;const o=new Qe(r,s),a=t.minFilter;return t.minFilter===Uo&&(t.minFilter=Ot),new Oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}sd.prototype.isWebGLCubeRenderTarget=!0;class Uc extends Mt{constructor(e,t,n,r,s,o,a,c,l,h,d,u){super(null,o,a,c,l,h,r,s,d,u),this.image={data:e||null,width:t||1,height:n||1},this.magFilter=l!==void 0?l:xt,this.minFilter=h!==void 0?h:xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Uc.prototype.isDataTexture=!0;const ki=new Li,Us=new M;class Go{constructor(e=new pn,t=new pn,n=new pn,r=new pn,s=new pn,o=new pn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,r=n[0],s=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7],u=n[8],f=n[9],m=n[10],v=n[11],x=n[12],g=n[13],p=n[14],_=n[15];return t[0].setComponents(a-r,d-c,v-u,_-x).normalize(),t[1].setComponents(a+r,d+c,v+u,_+x).normalize(),t[2].setComponents(a+s,d+l,v+f,_+g).normalize(),t[3].setComponents(a-s,d-l,v-f,_-g).normalize(),t[4].setComponents(a-o,d-h,v-m,_-p).normalize(),t[5].setComponents(a+o,d+h,v+m,_+p).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Us.x=r.normal.x>0?e.max.x:e.min.x,Us.y=r.normal.y>0?e.max.y:e.min.y,Us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function od(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ym(i,e){const t=e.isWebGL2,n=new WeakMap;function r(l,h){const d=l.array,u=l.usage,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,d,u),l.onUploadCallback();let m=5126;return d instanceof Float32Array?m=5126:d instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):d instanceof Uint16Array?l.isFloat16BufferAttribute?t?m=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):m=5123:d instanceof Int16Array?m=5122:d instanceof Uint32Array?m=5125:d instanceof Int32Array?m=5124:d instanceof Int8Array?m=5120:d instanceof Uint8Array&&(m=5121),{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version}}function s(l,h,d){const u=h.array,f=h.updateRange;i.bindBuffer(d,l),f.count===-1?i.bufferSubData(d,0,u):(t?i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1)}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const d=n.get(l);d===void 0?n.set(l,r(l,h)):d.version<l.version&&(s(d.buffer,l,h),d.version=l.version)}return{get:o,remove:a,update:c}}class ds extends De{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,d=e/a,u=t/c,f=[],m=[],v=[],x=[];for(let g=0;g<h;g++){const p=g*u-o;for(let _=0;_<l;_++){const S=_*d-s;m.push(S,-p,0),v.push(0,0,1),x.push(_/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let p=0;p<a;p++){const _=p+l*g,S=p+l*(g+1),E=p+1+l*(g+1),y=p+1+l*g;f.push(_,S,y),f.push(S,E,y)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(x,2))}}var jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,$m=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km="vec3 transformed = vec3( position );",e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,u0=`#define PI 3.141592653589793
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
}`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`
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
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`vec3 diffuse = vec3( 1.0 );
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
#endif`,D0=`uniform bool receiveShadow;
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
#endif`,F0=`#if defined( USE_ENVMAP )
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,U0=`PhysicalMaterial material;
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
#endif`,H0=`struct PhysicalMaterial {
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
}`,G0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Y0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,j0=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,tg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,rg=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#ifdef USE_SHADOWMAP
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
#endif`,vg=`#ifdef USE_SHADOWMAP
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
#endif`,xg=`#ifdef USE_SHADOWMAP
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
#endif`,yg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,Cg=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,Rg=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Pg=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Ig=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Dg=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Fg=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Ng=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`#include <envmap_common_pars_fragment>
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#include <common>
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform vec3 diffuse;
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
}`,jg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,ov=`#define STANDARD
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
}`,av=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,lv=`uniform vec3 diffuse;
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
}`,hv=`uniform float size;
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
}`,uv=`uniform vec3 color;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`uniform float rotation;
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
}`;const Pe={alphamap_fragment:jm,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,aomap_fragment:$m,aomap_pars_fragment:Qm,begin_vertex:Km,beginnormal_vertex:e0,bsdfs:t0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:c0,color_pars_vertex:l0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:v0,encodings_fragment:x0,encodings_pars_fragment:y0,envmap_fragment:_0,envmap_common_pars_fragment:w0,envmap_pars_fragment:M0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:F0,envmap_vertex:S0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:L0,gradientmap_pars_fragment:C0,lightmap_fragment:R0,lightmap_pars_fragment:P0,lights_lambert_vertex:I0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:z0,lights_phong_fragment:B0,lights_phong_pars_fragment:O0,lights_physical_fragment:U0,lights_physical_pars_fragment:H0,lights_fragment_begin:G0,lights_fragment_maps:k0,lights_fragment_end:V0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:Y0,map_fragment:j0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:$0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:K0,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:rg,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:cg,packing:lg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:vg,shadowmap_vertex:xg,shadowmask_pars_fragment:yg,skinbase_vertex:_g,skinning_pars_vertex:wg,skinning_vertex:Mg,skinnormal_vertex:bg,specularmap_fragment:Sg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmissionmap_fragment:Lg,transmissionmap_pars_fragment:Cg,uv_pars_fragment:Rg,uv_pars_vertex:Pg,uv_vertex:Ig,uv2_pars_fragment:Dg,uv2_pars_vertex:Fg,uv2_vertex:Ng,worldpos_vertex:zg,background_frag:Bg,background_vert:Og,cube_frag:Ug,cube_vert:Hg,depth_frag:Gg,depth_vert:kg,distanceRGBA_frag:Vg,distanceRGBA_vert:Wg,equirect_frag:qg,equirect_vert:Xg,linedashed_frag:Yg,linedashed_vert:jg,meshbasic_frag:Zg,meshbasic_vert:Jg,meshlambert_frag:$g,meshlambert_vert:Qg,meshmatcap_frag:Kg,meshmatcap_vert:ev,meshtoon_frag:tv,meshtoon_vert:nv,meshphong_frag:iv,meshphong_vert:rv,meshphysical_frag:sv,meshphysical_vert:ov,normal_frag:av,normal_vert:cv,points_frag:lv,points_vert:hv,shadow_frag:uv,shadow_vert:dv,sprite_frag:fv,sprite_vert:pv},re={common:{diffuse:{value:new he(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new _t},uv2Transform:{value:new _t},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new _t}},sprite:{diffuse:{value:new he(15658734)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new _t}}},mn={basic:{uniforms:bt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:bt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.fog,re.lights,{emissive:{value:new he(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:bt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:bt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:bt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new he(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:bt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:bt([re.points,re.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:bt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:bt([re.common,re.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:bt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.normal_vert,fragmentShader:Pe.normal_frag},sprite:{uniforms:bt([re.sprite,re.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},cube:{uniforms:bt([re.envmap,{opacity:{value:1}}]),vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:bt([re.common,re.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:bt([re.lights,re.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};mn.physical={uniforms:bt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new j(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new he(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};function mv(i,e,t,n,r){const s=new he(0);let o=0,a,c,l=null,h=0,d=null;function u(m,v,x,g){let p=v.isScene===!0?v.background:null;p&&p.isTexture&&(p=e.get(p));const _=i.xr,S=_.getSession&&_.getSession();S&&S.environmentBlendMode==="additive"&&(p=null),p===null?f(s,o):p&&p.isColor&&(f(p,1),g=!0),(i.autoClear||g)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),p&&(p.isCubeTexture||p.mapping===Oo)?(c===void 0&&(c=new Qe(new zc(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:fr(mn.cube.uniforms),vertexShader:mn.cube.vertexShader,fragmentShader:mn.cube.fragmentShader,side:lt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p._needsFlipEnvMap?-1:1,(l!==p||h!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=p,h=p.version,d=i.toneMapping),m.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Qe(new ds(2,2),new Ht({name:"BackgroundMaterial",uniforms:fr(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(l!==p||h!==p.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,l=p,h=p.version,d=i.toneMapping),m.unshift(a,a.geometry,a.material,0,0,null))}function f(m,v){t.buffers.color.setClear(m.r,m.g,m.b,v,r)}return{getClearColor:function(){return s},setClearColor:function(m,v=1){s.set(m),o=v,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,f(s,o)},render:u}}function gv(i,e,t,n){const r=i.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},c=v(null);let l=c;function h(A,F,N,L,q){let K=!1;if(o){const J=m(L,N,F);l!==J&&(l=J,u(l.object)),K=x(L,q),K&&g(L,q)}else{const J=F.wireframe===!0;(l.geometry!==L.id||l.program!==N.id||l.wireframe!==J)&&(l.geometry=L.id,l.program=N.id,l.wireframe=J,K=!0)}A.isInstancedMesh===!0&&(K=!0),q!==null&&t.update(q,34963),K&&(R(A,F,N,L),q!==null&&i.bindBuffer(34963,t.get(q).buffer))}function d(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function u(A){return n.isWebGL2?i.bindVertexArray(A):s.bindVertexArrayOES(A)}function f(A){return n.isWebGL2?i.deleteVertexArray(A):s.deleteVertexArrayOES(A)}function m(A,F,N){const L=N.wireframe===!0;let q=a[A.id];q===void 0&&(q={},a[A.id]=q);let K=q[F.id];K===void 0&&(K={},q[F.id]=K);let J=K[L];return J===void 0&&(J=v(d()),K[L]=J),J}function v(A){const F=[],N=[],L=[];for(let q=0;q<r;q++)F[q]=0,N[q]=0,L[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:L,object:A,attributes:{},index:null}}function x(A,F){const N=l.attributes,L=A.attributes;let q=0;for(const K in L){const J=N[K],le=L[K];if(J===void 0||J.attribute!==le||J.data!==le.data)return!0;q++}return l.attributesNum!==q||l.index!==F}function g(A,F){const N={},L=A.attributes;let q=0;for(const K in L){const J=L[K],le={};le.attribute=J,J.data&&(le.data=J.data),N[K]=le,q++}l.attributes=N,l.attributesNum=q,l.index=F}function p(){const A=l.newAttributes;for(let F=0,N=A.length;F<N;F++)A[F]=0}function _(A){S(A,0)}function S(A,F){const N=l.newAttributes,L=l.enabledAttributes,q=l.attributeDivisors;N[A]=1,L[A]===0&&(i.enableVertexAttribArray(A),L[A]=1),q[A]!==F&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,F),q[A]=F)}function E(){const A=l.newAttributes,F=l.enabledAttributes;for(let N=0,L=F.length;N<L;N++)F[N]!==A[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function y(A,F,N,L,q,K){n.isWebGL2===!0&&(N===5124||N===5125)?i.vertexAttribIPointer(A,F,N,q,K):i.vertexAttribPointer(A,F,N,L,q,K)}function R(A,F,N,L){if(n.isWebGL2===!1&&(A.isInstancedMesh||L.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;p();const q=L.attributes,K=N.getAttributes(),J=F.defaultAttributeValues;for(const le in K){const se=K[le];if(se>=0){const ye=q[le];if(ye!==void 0){const _e=ye.normalized,k=ye.itemSize,Ge=t.get(ye);if(Ge===void 0)continue;const Re=Ge.buffer,xe=Ge.type,me=Ge.bytesPerElement;if(ye.isInterleavedBufferAttribute){const Te=ye.data,Le=Te.stride,Ce=ye.offset;Te&&Te.isInstancedInterleavedBuffer?(S(se,Te.meshPerAttribute),L._maxInstanceCount===void 0&&(L._maxInstanceCount=Te.meshPerAttribute*Te.count)):_(se),i.bindBuffer(34962,Re),y(se,k,xe,_e,Le*me,Ce*me)}else ye.isInstancedBufferAttribute?(S(se,ye.meshPerAttribute),L._maxInstanceCount===void 0&&(L._maxInstanceCount=ye.meshPerAttribute*ye.count)):_(se),i.bindBuffer(34962,Re),y(se,k,xe,_e,0,0)}else if(le==="instanceMatrix"){const _e=t.get(A.instanceMatrix);if(_e===void 0)continue;const k=_e.buffer,Ge=_e.type;S(se+0,1),S(se+1,1),S(se+2,1),S(se+3,1),i.bindBuffer(34962,k),i.vertexAttribPointer(se+0,4,Ge,!1,64,0),i.vertexAttribPointer(se+1,4,Ge,!1,64,16),i.vertexAttribPointer(se+2,4,Ge,!1,64,32),i.vertexAttribPointer(se+3,4,Ge,!1,64,48)}else if(le==="instanceColor"){const _e=t.get(A.instanceColor);if(_e===void 0)continue;const k=_e.buffer,Ge=_e.type;S(se,1),i.bindBuffer(34962,k),i.vertexAttribPointer(se,3,Ge,!1,12,0)}else if(J!==void 0){const _e=J[le];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(se,_e);break;case 3:i.vertexAttrib3fv(se,_e);break;case 4:i.vertexAttrib4fv(se,_e);break;default:i.vertexAttrib1fv(se,_e)}}}}E()}function I(){H();for(const A in a){const F=a[A];for(const N in F){const L=F[N];for(const q in L)f(L[q].object),delete L[q];delete F[N]}delete a[A]}}function D(A){if(a[A.id]===void 0)return;const F=a[A.id];for(const N in F){const L=F[N];for(const q in L)f(L[q].object),delete L[q];delete F[N]}delete a[A.id]}function z(A){for(const F in a){const N=a[F];if(N[A.id]===void 0)continue;const L=N[A.id];for(const q in L)f(L[q].object),delete L[q];delete N[A.id]}}function H(){U(),l!==c&&(l=c,u(l.object))}function U(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:H,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:D,releaseStatesOfProgram:z,initAttributes:p,enableAttribute:_,disableUnusedAttributes:E}}function vv(i,e,t,n){const r=n.isWebGL2;let s;function o(l){s=l}function a(l,h){i.drawArrays(s,l,h),t.update(h,s,1)}function c(l,h,d){if(d===0)return;let u,f;if(r)u=i,f="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](s,l,h,d),t.update(h,s,d)}this.setMode=o,this.render=a,this.renderInstances=c}function xv(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(y){if(y==="highp"){if(i.getShaderPrecisionFormat(35633,36338).precision>0&&i.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(35633,36337).precision>0&&i.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&i instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const c=s(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=t.logarithmicDepthBuffer===!0,h=i.getParameter(34930),d=i.getParameter(35660),u=i.getParameter(3379),f=i.getParameter(34076),m=i.getParameter(34921),v=i.getParameter(36347),x=i.getParameter(36348),g=i.getParameter(36349),p=d>0,_=o||e.has("OES_texture_float"),S=p&&_,E=o?i.getParameter(36183):0;return{isWebGL2:o,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:p,floatFragmentTextures:_,floatVertexTextures:S,maxSamples:E}}function yv(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new pn,a=new _t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u,f){const m=d.length!==0||u||n!==0||r;return r=u,t=h(d,f,0),n=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,l()},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,g=i.get(d);if(!r||m===null||m.length===0||s&&!x)s?h(null):l();else{const p=s?0:n,_=p*4;let S=g.clippingState||null;c.value=S,S=h(m,u,_,f);for(let E=0;E!==_;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=p}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let x=null;if(v!==0){if(x=c.value,m!==!0||x===null){const g=f+v*4,p=u.matrixWorldInverse;a.getNormalMatrix(p),(x===null||x.length<g)&&(x=new Float32Array(g));for(let _=0,S=f;_!==v;++_,S+=4)o.copy(d[_]).applyMatrix4(p,a),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function _v(i){let e=new WeakMap;function t(o,a){return a===Bl?o.mapping=Cc:a===Ol&&(o.mapping=Rc),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Bl||a===Ol)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=i.getRenderTarget(),h=new sd(c.height/2);return h.fromEquirectangularTexture(i,o),e.set(o,h),i.setRenderTarget(l),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function wv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){const r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Mv(i,e,t,n){const r={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const m in u)e.update(u[m],34962);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let x=0,g=v.length;x<g;x++)e.update(v[x],34962)}}function l(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const p=f.array;v=f.version;for(let _=0,S=p.length;_<S;_+=3){const E=p[_+0],y=p[_+1],R=p[_+2];u.push(E,y,y,R,R,E)}}else{const p=m.array;v=m.version;for(let _=0,S=p.length/3-1;_<S;_+=3){const E=_+0,y=_+1,R=_+2;u.push(E,y,y,R,R,E)}}const x=new(rd(u)>65535?id:nd)(u,1);x.version=v;const g=s.get(d);g&&e.remove(g),s.set(d,x)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function bv(i,e,t,n){const r=n.isWebGL2;let s;function o(u){s=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,f){i.drawElements(s,f,a,u*c),t.update(f,s,1)}function d(u,f,m){if(m===0)return;let v,x;if(r)v=i,x="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](s,f,a,u*c,m),t.update(f,s,m)}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d}function Sv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ev(i,e){return i[0]-e[0]}function Tv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Av(i){const e={},t=new Float32Array(8),n=[];for(let s=0;s<8;s++)n[s]=[s,0];function r(s,o,a,c){const l=s.morphTargetInfluences,h=l===void 0?0:l.length;let d=e[o.id];if(d===void 0){d=[];for(let x=0;x<h;x++)d[x]=[x,0];e[o.id]=d}for(let x=0;x<h;x++){const g=d[x];g[0]=x,g[1]=l[x]}d.sort(Tv);for(let x=0;x<8;x++)x<h&&d[x][1]?(n[x][0]=d[x][0],n[x][1]=d[x][1]):(n[x][0]=Number.MAX_SAFE_INTEGER,n[x][1]=0);n.sort(Ev);const u=a.morphTargets&&o.morphAttributes.position,f=a.morphNormals&&o.morphAttributes.normal;let m=0;for(let x=0;x<8;x++){const g=n[x],p=g[0],_=g[1];p!==Number.MAX_SAFE_INTEGER&&_?(u&&o.getAttribute("morphTarget"+x)!==u[p]&&o.setAttribute("morphTarget"+x,u[p]),f&&o.getAttribute("morphNormal"+x)!==f[p]&&o.setAttribute("morphNormal"+x,f[p]),t[x]=_,m+=_):(u&&o.hasAttribute("morphTarget"+x)===!0&&o.deleteAttribute("morphTarget"+x),f&&o.hasAttribute("morphNormal"+x)===!0&&o.deleteAttribute("morphNormal"+x),t[x]=0)}const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",t)}return{update:r}}function Lv(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);return r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),t.update(c.instanceMatrix,34962),c.instanceColor!==null&&t.update(c.instanceColor,34962)),d}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}class ad extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.image={data:e,width:t,height:n,depth:r},this.magFilter=xt,this.minFilter=xt,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}ad.prototype.isDataTexture2DArray=!0;class cd extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.image={data:e,width:t,height:n,depth:r},this.magFilter=xt,this.minFilter=xt,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}cd.prototype.isDataTexture3D=!0;const ld=new Mt,Cv=new ad,Rv=new cd,hd=new Ho,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function Mr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=uh[r];if(s===void 0&&(s=new Float32Array(r),uh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ud(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function Dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function Fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function Nv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Lt(t,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),St(t,n)}}function zv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Lt(t,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),St(t,n)}}function Bv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Lt(t,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),St(t,n)}}function Ov(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Uv(i,e){const t=this.cache;Lt(t,e)||(i.uniform2iv(this.addr,e),St(t,e))}function Hv(i,e){const t=this.cache;Lt(t,e)||(i.uniform3iv(this.addr,e),St(t,e))}function Gv(i,e){const t=this.cache;Lt(t,e)||(i.uniform4iv(this.addr,e),St(t,e))}function kv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vv(i,e){const t=this.cache;Lt(t,e)||(i.uniform2uiv(this.addr,e),St(t,e))}function Wv(i,e){const t=this.cache;Lt(t,e)||(i.uniform3uiv(this.addr,e),St(t,e))}function qv(i,e){const t=this.cache;Lt(t,e)||(i.uniform4uiv(this.addr,e),St(t,e))}function Xv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.safeSetTexture2D(e||ld,r)}function Yv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Rv,r)}function jv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.safeSetTextureCube(e||hd,r)}function Zv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Cv,r)}function Jv(i){switch(i){case 5126:return Pv;case 35664:return Iv;case 35665:return Dv;case 35666:return Fv;case 35674:return Nv;case 35675:return zv;case 35676:return Bv;case 5124:case 35670:return Ov;case 35667:case 35671:return Uv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return kv;case 36294:return Vv;case 36295:return Wv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Zv}}function $v(i,e){i.uniform1fv(this.addr,e)}function Qv(i,e){const t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kv(i,e){const t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function ex(i,e){const t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function tx(i,e){const t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nx(i,e){const t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ix(i,e){const t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rx(i,e){i.uniform1iv(this.addr,e)}function sx(i,e){i.uniform2iv(this.addr,e)}function ox(i,e){i.uniform3iv(this.addr,e)}function ax(i,e){i.uniform4iv(this.addr,e)}function cx(i,e){i.uniform1uiv(this.addr,e)}function lx(i,e){i.uniform2uiv(this.addr,e)}function hx(i,e){i.uniform3uiv(this.addr,e)}function ux(i,e){i.uniform4uiv(this.addr,e)}function dx(i,e,t){const n=e.length,r=ud(t,n);i.uniform1iv(this.addr,r);for(let s=0;s!==n;++s)t.safeSetTexture2D(e[s]||ld,r[s])}function fx(i,e,t){const n=e.length,r=ud(t,n);i.uniform1iv(this.addr,r);for(let s=0;s!==n;++s)t.safeSetTextureCube(e[s]||hd,r[s])}function px(i){switch(i){case 5126:return $v;case 35664:return Qv;case 35665:return Kv;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return cx;case 36294:return lx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35680:case 36300:case 36308:case 36293:return fx}}function mx(i,e,t){this.id=i,this.addr=t,this.cache=[],this.setValue=Jv(e.type)}function dd(i,e,t){this.id=i,this.addr=t,this.cache=[],this.size=e.size,this.setValue=px(e.type)}dd.prototype.updateCache=function(i){const e=this.cache;i instanceof Float32Array&&e.length!==i.length&&(this.cache=new Float32Array(i.length)),St(e,i)};function fd(i){this.id=i,this.seq=[],this.map={}}fd.prototype.setValue=function(i,e,t){const n=this.seq;for(let r=0,s=n.length;r!==s;++r){const o=n[r];o.setValue(i,e[o.id],t)}};const za=/(\w+)(\])?(\[|\.)?/g;function gh(i,e){i.seq.push(e),i.map[e.id]=e}function gx(i,e,t){const n=i.name,r=n.length;for(za.lastIndex=0;;){const s=za.exec(n),o=za.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){gh(t,l===void 0?new mx(a,i,e):new dd(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new fd(a),gh(t,d)),t=d}}}function Qn(i,e){this.seq=[],this.map={};const t=i.getProgramParameter(e,35718);for(let n=0;n<t;++n){const r=i.getActiveUniform(e,n),s=i.getUniformLocation(e,r.name);gx(r,s,this)}}Qn.prototype.setValue=function(i,e,t,n){const r=this.map[e];r!==void 0&&r.setValue(i,t,n)};Qn.prototype.setOptional=function(i,e,t){const n=e[t];n!==void 0&&this.setValue(i,t,n)};Qn.upload=function(i,e,t,n){for(let r=0,s=e.length;r!==s;++r){const o=e[r],a=t[o.id];a.needsUpdate!==!1&&o.setValue(i,a.value,n)}};Qn.seqWithValue=function(i,e){const t=[];for(let n=0,r=i.length;n!==r;++n){const s=i[n];s.id in e&&t.push(s)}return t};function vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}let vx=0;function xx(i){const e=i.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function pd(i){switch(i){case Dt:return["Linear","( value )"];case Ti:return["sRGB","( value )"];case Fc:return["RGBE","( value )"];case Ju:return["RGBM","( value, 7.0 )"];case $u:return["RGBM","( value, 16.0 )"];case Qu:return["RGBD","( value, 256.0 )"];case Dc:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case Mm:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",i),["Linear","( value )"]}}function xh(i,e,t){const n=i.getShaderParameter(e,35713),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=i.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+r+xx(s)}function Nr(i,e){const t=pd(e);return"vec4 "+i+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function yx(i,e){const t=pd(e);return"vec4 "+i+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function _x(i,e){let t;switch(e){case wp:t="Linear";break;case Mp:t="Reinhard";break;case bp:t="OptimizedCineon";break;case Xu:t="ACESFilmic";break;case Sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function wx(i){return[i.extensionDerivatives||i.envMapCubeUV||i.bumpMap||i.tangentSpaceNormalMap||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Xr).join(`
`)}function Mx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bx(i,e){const t={},n=i.getProgramParameter(e,35721);for(let r=0;r<n;r++){const o=i.getActiveAttrib(e,r).name;t[o]=i.getAttribLocation(e,o)}return t}function Xr(i){return i!==""}function yh(i,e){return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(Sx,Ex)}function Ex(i,e){const t=Pe[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return lc(t)}const Tx=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(Ax,md).replace(Tx,Lx)}function Lx(i,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),md(i,e,t,n)}function md(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Mh(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qr&&(e="SHADOWMAP_TYPE_VSM"),e}function Rx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cc:case Rc:e="ENVMAP_TYPE_CUBE";break;case Oo:case Pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Px(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rc:case Pc:e="ENVMAP_MODE_REFRACTION";break}return e}function Ix(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bo:e="ENVMAP_BLENDING_MULTIPLY";break;case yp:e="ENVMAP_BLENDING_MIX";break;case _p:e="ENVMAP_BLENDING_ADD";break}return e}function Dx(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Cx(t),l=Rx(t),h=Px(t),d=Ix(t),u=i.gammaFactor>0?i.gammaFactor:1,f=t.isWebGL2?"":wx(t),m=Mx(s),v=r.createProgram();let x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=[m].filter(Xr).join(`
`),x.length>0&&(x+=`
`),g=[f,m].filter(Xr).join(`
`),g.length>0&&(g+=`
`)):(x=[Mh(t),"#define SHADER_NAME "+t.shaderName,m,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+u,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),g=[f,Mh(t),"#define SHADER_NAME "+t.shaderName,m,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?Pe.tonemapping_pars_fragment:"",t.toneMapping!==or?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",Pe.encodings_pars_fragment,t.map?Nr("mapTexelToLinear",t.mapEncoding):"",t.matcap?Nr("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?Nr("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?Nr("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?Nr("lightMapTexelToLinear",t.lightMapEncoding):"",yx("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=lc(o),o=yh(o,t),o=_h(o,t),a=lc(a),a=yh(a,t),a=_h(a,t),o=wh(o),a=wh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ql?"":"out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=p+x+o,S=p+g+a,E=vh(r,35633,_),y=vh(r,35632,S);if(r.attachShader(v,E),r.attachShader(v,y),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),i.debug.checkShaderErrors){const D=r.getProgramInfoLog(v).trim(),z=r.getShaderInfoLog(E).trim(),H=r.getShaderInfoLog(y).trim();let U=!0,A=!0;if(r.getProgramParameter(v,35714)===!1){U=!1;const F=xh(r,E,"vertex"),N=xh(r,y,"fragment");console.error("THREE.WebGLProgram: shader error: ",r.getError(),"35715",r.getProgramParameter(v,35715),"gl.getProgramInfoLog",D,F,N)}else D!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",D):(z===""||H==="")&&(A=!1);A&&(this.diagnostics={runnable:U,programLog:D,vertexShader:{log:z,prefix:x},fragmentShader:{log:H,prefix:g}})}r.deleteShader(E),r.deleteShader(y);let R;this.getUniforms=function(){return R===void 0&&(R=new Qn(r,v)),R};let I;return this.getAttributes=function(){return I===void 0&&(I=bx(r,v)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.name=t.shaderName,this.id=vx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=y,this}function Fx(i,e,t,n,r,s){const o=[],a=n.isWebGL2,c=n.logarithmicDepthBuffer,l=n.floatVertexTextures,h=n.maxVertexUniforms,d=n.vertexTextures;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},m=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function v(y){const I=y.skeleton.bones;if(l)return 1024;{const z=Math.floor((h-20)/4),H=Math.min(z,I.length);return H<I.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+I.length+" bones. This GPU supports "+H+"."),0):H}}function x(y){let R;return y&&y.isTexture?R=y.encoding:y&&y.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),R=y.texture.encoding):R=Dt,R}function g(y,R,I,D,z){const H=D.fog,U=y.isMeshStandardMaterial?D.environment:null,A=e.get(y.envMap||U),F=f[y.type],N=z.isSkinnedMesh?v(z):0;y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let L,q;if(F){const le=mn[F];L=le.vertexShader,q=le.fragmentShader}else L=y.vertexShader,q=y.fragmentShader;const K=i.getRenderTarget();return{isWebGL2:a,shaderID:F,shaderName:y.type,vertexShader:L,fragmentShader:q,defines:y.defines,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,instancing:z.isInstancedMesh===!0,instancingColor:z.isInstancedMesh===!0&&z.instanceColor!==null,supportsVertexTextures:d,outputEncoding:K!==null?x(K.texture):i.outputEncoding,map:!!y.map,mapEncoding:x(y.map),matcap:!!y.matcap,matcapEncoding:x(y.matcap),envMap:!!A,envMapMode:A&&A.mapping,envMapEncoding:x(A),envMapCubeUV:!!A&&(A.mapping===Oo||A.mapping===Pc),lightMap:!!y.lightMap,lightMapEncoding:x(y.lightMap),aoMap:!!y.aoMap,emissiveMap:!!y.emissiveMap,emissiveMapEncoding:x(y.emissiveMap),bumpMap:!!y.bumpMap,normalMap:!!y.normalMap,objectSpaceNormalMap:y.normalMapType===Sm,tangentSpaceNormalMap:y.normalMapType===yr,clearcoatMap:!!y.clearcoatMap,clearcoatRoughnessMap:!!y.clearcoatRoughnessMap,clearcoatNormalMap:!!y.clearcoatNormalMap,displacementMap:!!y.displacementMap,roughnessMap:!!y.roughnessMap,metalnessMap:!!y.metalnessMap,specularMap:!!y.specularMap,alphaMap:!!y.alphaMap,gradientMap:!!y.gradientMap,sheen:!!y.sheen,transmissionMap:!!y.transmissionMap,combine:y.combine,vertexTangents:y.normalMap&&y.vertexTangents,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&z.geometry&&z.geometry.attributes.color&&z.geometry.attributes.color.itemSize===4,vertexUvs:!!y.map||!!y.bumpMap||!!y.normalMap||!!y.specularMap||!!y.alphaMap||!!y.emissiveMap||!!y.roughnessMap||!!y.metalnessMap||!!y.clearcoatMap||!!y.clearcoatRoughnessMap||!!y.clearcoatNormalMap||!!y.displacementMap||!!y.transmissionMap,uvsVertexOnly:!(y.map||y.bumpMap||y.normalMap||y.specularMap||y.alphaMap||y.emissiveMap||y.roughnessMap||y.metalnessMap||y.clearcoatNormalMap||y.transmissionMap)&&!!y.displacementMap,fog:!!H,useFog:y.fog,fogExp2:H&&H.isFogExp2,flatShading:!!y.flatShading,sizeAttenuation:y.sizeAttenuation,logarithmicDepthBuffer:c,skinning:y.skinning&&N>0,maxBones:N,useVertexTexture:l,morphTargets:y.morphTargets,morphNormals:y.morphNormals,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:y.toneMapped?i.toneMapping:or,physicallyCorrectLights:i.physicallyCorrectLights,premultipliedAlpha:y.premultipliedAlpha,alphaTest:y.alphaTest,doubleSided:y.side===Fn,flipSided:y.side===lt,depthPacking:y.depthPacking!==void 0?y.depthPacking:!1,index0AttributeName:y.index0AttributeName,extensionDerivatives:y.extensions&&y.extensions.derivatives,extensionFragDepth:y.extensions&&y.extensions.fragDepth,extensionDrawBuffers:y.extensions&&y.extensions.drawBuffers,extensionShaderTextureLOD:y.extensions&&y.extensions.shaderTextureLOD,rendererExtensionFragDepth:a||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:a||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:a||t.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){const R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.fragmentShader),R.push(y.vertexShader)),y.defines!==void 0)for(const I in y.defines)R.push(I),R.push(y.defines[I]);if(y.isRawShaderMaterial===!1){for(let I=0;I<m.length;I++)R.push(y[m[I]]);R.push(i.outputEncoding),R.push(i.gammaFactor)}return R.push(y.customProgramCacheKey),R.join()}function _(y){const R=f[y.type];let I;if(R){const D=mn[R];I=Wm.clone(D.uniforms)}else I=y.uniforms;return I}function S(y,R){let I;for(let D=0,z=o.length;D<z;D++){const H=o[D];if(H.cacheKey===R){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Dx(i,R,y,r),o.push(I)),I}function E(y){if(--y.usedTimes===0){const R=o.indexOf(y);o[R]=o[o.length-1],o.pop(),y.destroy()}}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:E,programs:o}}function Nx(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.program!==e.program?i.program.id-e.program.id:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bh(i){const e=[];let t=0;const n=[],r=[],s={id:-1};function o(){t=0,n.length=0,r.length=0}function a(u,f,m,v,x,g){let p=e[t];const _=i.get(m);return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,program:_.program||s,groupOrder:v,renderOrder:u.renderOrder,z:x,group:g},e[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.program=_.program||s,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function c(u,f,m,v,x,g){const p=a(u,f,m,v,x,g);(m.transparent===!0?r:n).push(p)}function l(u,f,m,v,x,g){const p=a(u,f,m,v,x,g);(m.transparent===!0?r:n).unshift(p)}function h(u,f){n.length>1&&n.sort(u||zx),r.length>1&&r.sort(f||Bx)}function d(){for(let u=t,f=e.length;u<f;u++){const m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.program=null,m.group=null}}return{opaque:n,transparent:r,init:o,push:c,unshift:l,finish:d,sort:h}}function Ox(i){let e=new WeakMap;function t(r,s){let o;return e.has(r)===!1?(o=new bh(i),e.set(r,[o])):s>=e.get(r).length?(o=new bh(i),e.get(r).push(o)):o=e.get(r)[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ux(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new he};break;case"SpotLight":t={position:new M,direction:new M,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new M,halfWidth:new M,halfHeight:new M};break}return i[e.id]=t,t}}}function Hx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Gx=0;function kx(i,e){return(e.castShadow?1:0)-(i.castShadow?1:0)}function Vx(i,e){const t=new Ux,n=Hx(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let h=0;h<9;h++)r.probe.push(new M);const s=new M,o=new de,a=new de;function c(h){let d=0,u=0,f=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let m=0,v=0,x=0,g=0,p=0,_=0,S=0,E=0;h.sort(kx);for(let R=0,I=h.length;R<I;R++){const D=h[R],z=D.color,H=D.intensity,U=D.distance,A=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=z.r*H,u+=z.g*H,f+=z.b*H;else if(D.isLightProbe)for(let F=0;F<9;F++)r.probe[F].addScaledVector(D.sh.coefficients[F],H);else if(D.isDirectionalLight){const F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,L=n.get(D);L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,r.directionalShadow[m]=L,r.directionalShadowMap[m]=A,r.directionalShadowMatrix[m]=D.shadow.matrix,_++}r.directional[m]=F,m++}else if(D.isSpotLight){const F=t.get(D);if(F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(z).multiplyScalar(H),F.distance=U,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,D.castShadow){const N=D.shadow,L=n.get(D);L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,r.spotShadow[x]=L,r.spotShadowMap[x]=A,r.spotShadowMatrix[x]=D.shadow.matrix,E++}r.spot[x]=F,x++}else if(D.isRectAreaLight){const F=t.get(D);F.color.copy(z).multiplyScalar(H),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),r.rectArea[g]=F,g++}else if(D.isPointLight){const F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){const N=D.shadow,L=n.get(D);L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,L.shadowCameraNear=N.camera.near,L.shadowCameraFar=N.camera.far,r.pointShadow[v]=L,r.pointShadowMap[v]=A,r.pointShadowMatrix[v]=D.shadow.matrix,S++}r.point[v]=F,v++}else if(D.isHemisphereLight){const F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(H),F.groundColor.copy(D.groundColor).multiplyScalar(H),r.hemi[p]=F,p++}}g>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=re.LTC_FLOAT_1,r.rectAreaLTC2=re.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=re.LTC_HALF_1,r.rectAreaLTC2=re.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=u,r.ambient[2]=f;const y=r.hash;(y.directionalLength!==m||y.pointLength!==v||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==p||y.numDirectionalShadows!==_||y.numPointShadows!==S||y.numSpotShadows!==E)&&(r.directional.length=m,r.spot.length=x,r.rectArea.length=g,r.point.length=v,r.hemi.length=p,r.directionalShadow.length=_,r.directionalShadowMap.length=_,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=E,r.spotShadowMap.length=E,r.directionalShadowMatrix.length=_,r.pointShadowMatrix.length=S,r.spotShadowMatrix.length=E,y.directionalLength=m,y.pointLength=v,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=p,y.numDirectionalShadows=_,y.numPointShadows=S,y.numSpotShadows=E,r.version=Gx++)}function l(h,d){let u=0,f=0,m=0,v=0,x=0;const g=d.matrixWorldInverse;for(let p=0,_=h.length;p<_;p++){const S=h[p];if(S.isDirectionalLight){const E=r.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(S.isSpotLight){const E=r.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const E=r.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),o.copy(S.matrixWorld),o.premultiply(g),a.extractRotation(o),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){const E=r.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const E=r.hemi[x];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),E.direction.normalize(),x++}}}return{setup:c,setupView:l,state:r}}function Sh(i,e){const t=new Vx(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function c(){t.setup(n)}function l(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Wx(i,e){let t=new WeakMap;function n(s,o=0){let a;return t.has(s)===!1?(a=new Sh(i,e),t.set(s,[a])):o>=t.get(s).length?(a=new Sh(i,e),t.get(s).push(a)):a=t.get(s)[o],a}function r(){t=new WeakMap}return{get:n,dispose:r}}class Hc extends gt{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=bm,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}Hc.prototype.isMeshDepthMaterial=!0;class gd extends gt{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new M,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}gd.prototype.isMeshDistanceMaterial=!0;var qx=`uniform sampler2D shadow_pass;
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
}`,Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function vd(i,e,t){let n=new Go;const r=new j,s=new j,o=new qe,a=[],c=[],l={},h=t.maxTextureSize,d={0:lt,1:hs,2:Fn},u=new Ht({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new De;m.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qe(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc,this.render=function(y,R,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;const D=i.getRenderTarget(),z=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),U=i.state;U.setBlending($n),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);for(let A=0,F=y.length;A<F;A++){const N=y[A],L=N.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const q=L.getFrameExtents();if(r.multiply(q),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/q.x),r.x=s.x*q.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/q.y),r.y=s.y*q.y,L.mapSize.y=s.y)),L.map===null&&!L.isPointLightShadow&&this.type===qr){const J={minFilter:Ot,magFilter:Ot,format:Ut};L.map=new yn(r.x,r.y,J),L.map.texture.name=N.name+".shadowMap",L.mapPass=new yn(r.x,r.y,J),L.camera.updateProjectionMatrix()}if(L.map===null){const J={minFilter:xt,magFilter:xt,format:Ut};L.map=new yn(r.x,r.y,J),L.map.texture.name=N.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();const K=L.getViewportCount();for(let J=0;J<K;J++){const le=L.getViewport(J);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),U.viewport(o),L.updateMatrices(N,J),n=L.getFrustum(),E(R,I,L.camera,N,this.type)}!L.isPointLightShadow&&this.type===qr&&g(L,I),L.needsUpdate=!1}x.needsUpdate=!1,i.setRenderTarget(D,z,H)};function g(y,R){const I=e.update(v);u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(R,null,I,u,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(R,null,I,f,v,null)}function p(y,R,I){const D=y<<0|R<<1|I<<2;let z=a[D];return z===void 0&&(z=new Hc({depthPacking:Ku,morphTargets:y,skinning:R}),a[D]=z),z}function _(y,R,I){const D=y<<0|R<<1|I<<2;let z=c[D];return z===void 0&&(z=new gd({morphTargets:y,skinning:R}),c[D]=z),z}function S(y,R,I,D,z,H,U){let A=null,F=p,N=y.customDepthMaterial;if(D.isPointLight===!0&&(F=_,N=y.customDistanceMaterial),N===void 0){let L=!1;I.morphTargets===!0&&(L=R.morphAttributes&&R.morphAttributes.position&&R.morphAttributes.position.length>0);let q=!1;y.isSkinnedMesh===!0&&(I.skinning===!0?q=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",y));const K=y.isInstancedMesh===!0;A=F(L,q,K)}else A=N;if(i.localClippingEnabled&&I.clipShadows===!0&&I.clippingPlanes.length!==0){const L=A.uuid,q=I.uuid;let K=l[L];K===void 0&&(K={},l[L]=K);let J=K[q];J===void 0&&(J=A.clone(),K[q]=J),A=J}return A.visible=I.visible,A.wireframe=I.wireframe,U===qr?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:d[I.side],A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,D.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(A.referencePosition.setFromMatrixPosition(D.matrixWorld),A.nearDistance=z,A.farDistance=H),A}function E(y,R,I,D,z){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&z===qr)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);const A=e.update(y),F=y.material;if(Array.isArray(F)){const N=A.groups;for(let L=0,q=N.length;L<q;L++){const K=N[L],J=F[K.materialIndex];if(J&&J.visible){const le=S(y,A,J,D,I.near,I.far,z);i.renderBufferDirect(I,null,A,le,y,K)}}}else if(F.visible){const N=S(y,A,F,D,I.near,I.far,z);i.renderBufferDirect(I,null,A,N,y,null)}}const U=y.children;for(let A=0,F=U.length;A<F;A++)E(U[A],R,I,D,z)}}function Yx(i,e,t){const n=t.isWebGL2;function r(){let C=!1;const ee=new qe;let ie=null;const ge=new qe(0,0,0,0);return{setMask:function(Y){ie!==Y&&!C&&(i.colorMask(Y,Y,Y,Y),ie=Y)},setLocked:function(Y){C=Y},setClear:function(Y,we,ke,it,li){li===!0&&(Y*=it,we*=it,ke*=it),ee.set(Y,we,ke,it),ge.equals(ee)===!1&&(i.clearColor(Y,we,ke,it),ge.copy(ee))},reset:function(){C=!1,ie=null,ge.set(-1,0,0,0)}}}function s(){let C=!1,ee=null,ie=null,ge=null;return{setTest:function(Y){Y?ye(2929):_e(2929)},setMask:function(Y){ee!==Y&&!C&&(i.depthMask(Y),ee=Y)},setFunc:function(Y){if(ie!==Y){if(Y)switch(Y){case dp:i.depthFunc(512);break;case fp:i.depthFunc(519);break;case pp:i.depthFunc(513);break;case oc:i.depthFunc(515);break;case mp:i.depthFunc(514);break;case gp:i.depthFunc(518);break;case vp:i.depthFunc(516);break;case xp:i.depthFunc(517);break;default:i.depthFunc(515)}else i.depthFunc(515);ie=Y}},setLocked:function(Y){C=Y},setClear:function(Y){ge!==Y&&(i.clearDepth(Y),ge=Y)},reset:function(){C=!1,ee=null,ie=null,ge=null}}}function o(){let C=!1,ee=null,ie=null,ge=null,Y=null,we=null,ke=null,it=null,li=null;return{setTest:function(et){C||(et?ye(2960):_e(2960))},setMask:function(et){ee!==et&&!C&&(i.stencilMask(et),ee=et)},setFunc:function(et,bn,$t){(ie!==et||ge!==bn||Y!==$t)&&(i.stencilFunc(et,bn,$t),ie=et,ge=bn,Y=$t)},setOp:function(et,bn,$t){(we!==et||ke!==bn||it!==$t)&&(i.stencilOp(et,bn,$t),we=et,ke=bn,it=$t)},setLocked:function(et){C=et},setClear:function(et){li!==et&&(i.clearStencil(et),li=et)},reset:function(){C=!1,ee=null,ie=null,ge=null,Y=null,we=null,ke=null,it=null,li=null}}}const a=new r,c=new s,l=new o;let h={},d=null,u={},f=null,m=!1,v=null,x=null,g=null,p=null,_=null,S=null,E=null,y=!1,R=null,I=null,D=null,z=null,H=null;const U=i.getParameter(35661);let A=!1,F=0;const N=i.getParameter(7938);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),A=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),A=F>=2);let L=null,q={};const K=new qe(0,0,i.canvas.width,i.canvas.height),J=new qe(0,0,i.canvas.width,i.canvas.height);function le(C,ee,ie){const ge=new Uint8Array(4),Y=i.createTexture();i.bindTexture(C,Y),i.texParameteri(C,10241,9728),i.texParameteri(C,10240,9728);for(let we=0;we<ie;we++)i.texImage2D(ee+we,0,6408,1,1,0,6408,5121,ge);return Y}const se={};se[3553]=le(3553,3553,1),se[34067]=le(34067,34069,6),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ye(2929),c.setFunc(oc),Ce(!1),Z(Il),ye(2884),Te($n);function ye(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function _e(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function k(C){C!==d&&(i.bindFramebuffer(36160,C),d=C)}function Ge(C,ee){ee===null&&d!==null&&(ee=d),u[C]!==ee&&(i.bindFramebuffer(C,ee),u[C]=ee,n&&(C===36009&&(u[36160]=ee),C===36160&&(u[36009]=ee)))}function Re(C){return f!==C?(i.useProgram(C),f=C,!0):!1}const xe={[Qi]:32774,[tp]:32778,[np]:32779};if(n)xe[Nl]=32775,xe[zl]=32776;else{const C=e.get("EXT_blend_minmax");C!==null&&(xe[Nl]=C.MIN_EXT,xe[zl]=C.MAX_EXT)}const me={[ip]:0,[rp]:1,[sp]:768,[Wu]:770,[up]:776,[lp]:774,[ap]:772,[op]:769,[qu]:771,[hp]:775,[cp]:773};function Te(C,ee,ie,ge,Y,we,ke,it){if(C===$n){m===!0&&(_e(3042),m=!1);return}if(m===!1&&(ye(3042),m=!0),C!==ep){if(C!==v||it!==y){if((x!==Qi||_!==Qi)&&(i.blendEquation(32774),x=Qi,_=Qi),it)switch(C){case Zr:i.blendFuncSeparate(1,771,1,771);break;case go:i.blendFunc(1,1);break;case Dl:i.blendFuncSeparate(0,0,769,771);break;case Fl:i.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Zr:i.blendFuncSeparate(770,771,1,771);break;case go:i.blendFunc(770,1);break;case Dl:i.blendFunc(0,769);break;case Fl:i.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}g=null,p=null,S=null,E=null,v=C,y=it}return}Y=Y||ee,we=we||ie,ke=ke||ge,(ee!==x||Y!==_)&&(i.blendEquationSeparate(xe[ee],xe[Y]),x=ee,_=Y),(ie!==g||ge!==p||we!==S||ke!==E)&&(i.blendFuncSeparate(me[ie],me[ge],me[we],me[ke]),g=ie,p=ge,S=we,E=ke),v=C,y=null}function Le(C,ee){C.side===Fn?_e(2884):ye(2884);let ie=C.side===lt;ee&&(ie=!ie),Ce(ie),C.blending===Zr&&C.transparent===!1?Te($n):Te(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.premultipliedAlpha),c.setFunc(C.depthFunc),c.setTest(C.depthTest),c.setMask(C.depthWrite),a.setMask(C.colorWrite);const ge=C.stencilWrite;l.setTest(ge),ge&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ne(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ye(32926):_e(32926)}function Ce(C){R!==C&&(C?i.frontFace(2304):i.frontFace(2305),R=C)}function Z(C){C!==$f?(ye(2884),C!==I&&(C===Il?i.cullFace(1029):C===Qf?i.cullFace(1028):i.cullFace(1032))):_e(2884),I=C}function $(C){C!==D&&(A&&i.lineWidth(C),D=C)}function ne(C,ee,ie){C?(ye(32823),(z!==ee||H!==ie)&&(i.polygonOffset(ee,ie),z=ee,H=ie)):_e(32823)}function pe(C){C?ye(3089):_e(3089)}function ae(C){C===void 0&&(C=33984+U-1),L!==C&&(i.activeTexture(C),L=C)}function T(C,ee){L===null&&ae();let ie=q[L];ie===void 0&&(ie={type:void 0,texture:void 0},q[L]=ie),(ie.type!==C||ie.texture!==ee)&&(i.bindTexture(C,ee||se[C]),ie.type=C,ie.texture=ee)}function b(){const C=q[L];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function W(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function fe(C){K.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function ze(C){J.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),J.copy(C))}function Me(){i.disable(3042),i.disable(2884),i.disable(2929),i.disable(32823),i.disable(3089),i.disable(2960),i.disable(32926),i.blendEquation(32774),i.blendFunc(1,0),i.blendFuncSeparate(1,0,1,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(513),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(519,0,4294967295),i.stencilOp(7680,7680,7680),i.clearStencil(0),i.cullFace(1029),i.frontFace(2305),i.polygonOffset(0,0),i.activeTexture(33984),i.bindFramebuffer(36160,null),n===!0&&(i.bindFramebuffer(36009,null),i.bindFramebuffer(36008,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},L=null,q={},d=null,u={},f=null,m=!1,v=null,x=null,g=null,p=null,_=null,S=null,E=null,y=!1,R=null,I=null,D=null,z=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ye,disable:_e,bindFramebuffer:Ge,bindXRFramebuffer:k,useProgram:Re,setBlending:Te,setMaterial:Le,setFlipSided:Ce,setCullFace:Z,setLineWidth:$,setPolygonOffset:ne,setScissorTest:pe,activeTexture:ae,bindTexture:T,unbindTexture:b,compressedTexImage2D:V,texImage2D:W,texImage3D:ce,scissor:fe,viewport:ze,reset:Me}}function jx(i,e,t,n,r,s,o){const a=r.isWebGL2,c=r.maxTextures,l=r.maxCubemapSize,h=r.maxTextureSize,d=r.maxSamples,u=new WeakMap;let f,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,b){return m?new OffscreenCanvas(T,b):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function x(T,b,V,W){let ce=1;if((T.width>W||T.height>W)&&(ce=W/Math.max(T.width,T.height)),ce<1||b===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const fe=b?Lm:Math.floor,ze=fe(ce*T.width),Me=fe(ce*T.height);f===void 0&&(f=v(ze,Me));const C=V?v(ze,Me):f;return C.width=ze,C.height=Me,C.getContext("2d").drawImage(T,0,0,ze,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+ze+"x"+Me+")."),C}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function g(T){return Kl(T.width)&&Kl(T.height)}function p(T){return a?!1:T.wrapS!==nn||T.wrapT!==nn||T.minFilter!==xt&&T.minFilter!==Ot}function _(T,b){return T.generateMipmaps&&b&&T.minFilter!==xt&&T.minFilter!==Ot}function S(T,b,V,W){i.generateMipmap(T);const ce=n.get(b);ce.__maxMipLevel=Math.log2(Math.max(V,W))}function E(T,b,V){if(a===!1)return b;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let W=b;return b===6403&&(V===5126&&(W=33326),V===5131&&(W=33325),V===5121&&(W=33321)),b===6407&&(V===5126&&(W=34837),V===5131&&(W=34843),V===5121&&(W=32849)),b===6408&&(V===5126&&(W=34836),V===5131&&(W=34842),V===5121&&(W=32856)),(W===33325||W===33326||W===34842||W===34836)&&e.get("EXT_color_buffer_float"),W}function y(T){return T===xt||T===Ul||T===Hl?9728:9729}function R(T){const b=T.target;b.removeEventListener("dispose",R),D(b),b.isVideoTexture&&u.delete(b),o.memory.textures--}function I(T){const b=T.target;b.removeEventListener("dispose",I),z(b),o.memory.textures--}function D(T){const b=n.get(T);b.__webglInit!==void 0&&(i.deleteTexture(b.__webglTexture),n.remove(T))}function z(T){const b=T.texture,V=n.get(T),W=n.get(b);if(T){if(W.__webglTexture!==void 0&&i.deleteTexture(W.__webglTexture),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++)i.deleteFramebuffer(V.__webglFramebuffer[ce]),V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer[ce]);else i.deleteFramebuffer(V.__webglFramebuffer),V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&i.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer&&i.deleteRenderbuffer(V.__webglColorRenderbuffer),V.__webglDepthRenderbuffer&&i.deleteRenderbuffer(V.__webglDepthRenderbuffer);n.remove(b),n.remove(T)}}let H=0;function U(){H=0}function A(){const T=H;return T>=c&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+c),H+=1,T}function F(T,b){const V=n.get(T);if(T.isVideoTexture&&Z(T),T.version>0&&V.__version!==T.version){const W=T.image;if(W===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ye(V,T,b);return}}t.activeTexture(33984+b),t.bindTexture(3553,V.__webglTexture)}function N(T,b){const V=n.get(T);if(T.version>0&&V.__version!==T.version){ye(V,T,b);return}t.activeTexture(33984+b),t.bindTexture(35866,V.__webglTexture)}function L(T,b){const V=n.get(T);if(T.version>0&&V.__version!==T.version){ye(V,T,b);return}t.activeTexture(33984+b),t.bindTexture(32879,V.__webglTexture)}function q(T,b){const V=n.get(T);if(T.version>0&&V.__version!==T.version){_e(V,T,b);return}t.activeTexture(33984+b),t.bindTexture(34067,V.__webglTexture)}const K={[vo]:10497,[nn]:33071,[ac]:33648},J={[xt]:9728,[Ul]:9984,[Hl]:9986,[Ot]:9729,[Ep]:9985,[Uo]:9987};function le(T,b,V){if(V?(i.texParameteri(T,10242,K[b.wrapS]),i.texParameteri(T,10243,K[b.wrapT]),(T===32879||T===35866)&&i.texParameteri(T,32882,K[b.wrapR]),i.texParameteri(T,10240,J[b.magFilter]),i.texParameteri(T,10241,J[b.minFilter])):(i.texParameteri(T,10242,33071),i.texParameteri(T,10243,33071),(T===32879||T===35866)&&i.texParameteri(T,32882,33071),(b.wrapS!==nn||b.wrapT!==nn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,10240,y(b.magFilter)),i.texParameteri(T,10241,y(b.minFilter)),b.minFilter!==xt&&b.minFilter!==Ot&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const W=e.get("EXT_texture_filter_anisotropic");if(b.type===Yn&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===yo&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function se(T,b){T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",R),T.__webglTexture=i.createTexture(),o.memory.textures++)}function ye(T,b,V){let W=3553;b.isDataTexture2DArray&&(W=35866),b.isDataTexture3D&&(W=32879),se(T,b),t.activeTexture(33984+V),t.bindTexture(W,T.__webglTexture),i.pixelStorei(37440,b.flipY),i.pixelStorei(37441,b.premultiplyAlpha),i.pixelStorei(3317,b.unpackAlignment),i.pixelStorei(37443,0);const ce=p(b)&&g(b.image)===!1,fe=x(b.image,ce,!1,h),ze=g(fe)||a,Me=s.convert(b.format);let C=s.convert(b.type),ee=E(b.internalFormat,Me,C);le(W,b,ze);let ie;const ge=b.mipmaps;if(b.isDepthTexture)ee=6402,a?b.type===Yn?ee=36012:b.type===uo?ee=33190:b.type===Jr?ee=35056:ee=33189:b.type===Yn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===ar&&ee===6402&&b.type!==xo&&b.type!==uo&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=xo,C=s.convert(b.type)),b.format===es&&ee===6402&&(ee=34041,b.type!==Jr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Jr,C=s.convert(b.type))),t.texImage2D(3553,0,ee,fe.width,fe.height,0,Me,C,null);else if(b.isDataTexture)if(ge.length>0&&ze){for(let Y=0,we=ge.length;Y<we;Y++)ie=ge[Y],t.texImage2D(3553,Y,ee,ie.width,ie.height,0,Me,C,ie.data);b.generateMipmaps=!1,T.__maxMipLevel=ge.length-1}else t.texImage2D(3553,0,ee,fe.width,fe.height,0,Me,C,fe.data),T.__maxMipLevel=0;else if(b.isCompressedTexture){for(let Y=0,we=ge.length;Y<we;Y++)ie=ge[Y],b.format!==Ut&&b.format!==Mi?Me!==null?t.compressedTexImage2D(3553,Y,ee,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,Y,ee,ie.width,ie.height,0,Me,C,ie.data);T.__maxMipLevel=ge.length-1}else if(b.isDataTexture2DArray)t.texImage3D(35866,0,ee,fe.width,fe.height,fe.depth,0,Me,C,fe.data),T.__maxMipLevel=0;else if(b.isDataTexture3D)t.texImage3D(32879,0,ee,fe.width,fe.height,fe.depth,0,Me,C,fe.data),T.__maxMipLevel=0;else if(ge.length>0&&ze){for(let Y=0,we=ge.length;Y<we;Y++)ie=ge[Y],t.texImage2D(3553,Y,ee,Me,C,ie);b.generateMipmaps=!1,T.__maxMipLevel=ge.length-1}else t.texImage2D(3553,0,ee,Me,C,fe),T.__maxMipLevel=0;_(b,ze)&&S(W,b,fe.width,fe.height),T.__version=b.version,b.onUpdate&&b.onUpdate(b)}function _e(T,b,V){if(b.image.length!==6)return;se(T,b),t.activeTexture(33984+V),t.bindTexture(34067,T.__webglTexture),i.pixelStorei(37440,b.flipY),i.pixelStorei(37441,b.premultiplyAlpha),i.pixelStorei(3317,b.unpackAlignment),i.pixelStorei(37443,0);const W=b&&(b.isCompressedTexture||b.image[0].isCompressedTexture),ce=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let Y=0;Y<6;Y++)!W&&!ce?fe[Y]=x(b.image[Y],!1,!0,l):fe[Y]=ce?b.image[Y].image:b.image[Y];const ze=fe[0],Me=g(ze)||a,C=s.convert(b.format),ee=s.convert(b.type),ie=E(b.internalFormat,C,ee);le(34067,b,Me);let ge;if(W){for(let Y=0;Y<6;Y++){ge=fe[Y].mipmaps;for(let we=0;we<ge.length;we++){const ke=ge[we];b.format!==Ut&&b.format!==Mi?C!==null?t.compressedTexImage2D(34069+Y,we,ie,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+Y,we,ie,ke.width,ke.height,0,C,ee,ke.data)}}T.__maxMipLevel=ge.length-1}else{ge=b.mipmaps;for(let Y=0;Y<6;Y++)if(ce){t.texImage2D(34069+Y,0,ie,fe[Y].width,fe[Y].height,0,C,ee,fe[Y].data);for(let we=0;we<ge.length;we++){const it=ge[we].image[Y].image;t.texImage2D(34069+Y,we+1,ie,it.width,it.height,0,C,ee,it.data)}}else{t.texImage2D(34069+Y,0,ie,C,ee,fe[Y]);for(let we=0;we<ge.length;we++){const ke=ge[we];t.texImage2D(34069+Y,we+1,ie,C,ee,ke.image[Y])}}T.__maxMipLevel=ge.length}_(b,Me)&&S(34067,b,ze.width,ze.height),T.__version=b.version,b.onUpdate&&b.onUpdate(b)}function k(T,b,V,W){const ce=b.texture,fe=s.convert(ce.format),ze=s.convert(ce.type),Me=E(ce.internalFormat,fe,ze);W===32879||W===35866?t.texImage3D(W,0,Me,b.width,b.height,b.depth,0,fe,ze,null):t.texImage2D(W,0,Me,b.width,b.height,0,fe,ze,null),t.bindFramebuffer(36160,T),i.framebufferTexture2D(36160,V,W,n.get(ce).__webglTexture,0),t.bindFramebuffer(36160,null)}function Ge(T,b,V){if(i.bindRenderbuffer(36161,T),b.depthBuffer&&!b.stencilBuffer){let W=33189;if(V){const ce=b.depthTexture;ce&&ce.isDepthTexture&&(ce.type===Yn?W=36012:ce.type===uo&&(W=33190));const fe=Ce(b);i.renderbufferStorageMultisample(36161,fe,W,b.width,b.height)}else i.renderbufferStorage(36161,W,b.width,b.height);i.framebufferRenderbuffer(36160,36096,36161,T)}else if(b.depthBuffer&&b.stencilBuffer){if(V){const W=Ce(b);i.renderbufferStorageMultisample(36161,W,35056,b.width,b.height)}else i.renderbufferStorage(36161,34041,b.width,b.height);i.framebufferRenderbuffer(36160,33306,36161,T)}else{const W=b.texture,ce=s.convert(W.format),fe=s.convert(W.type),ze=E(W.internalFormat,ce,fe);if(V){const Me=Ce(b);i.renderbufferStorageMultisample(36161,Me,ze,b.width,b.height)}else i.renderbufferStorage(36161,ze,b.width,b.height)}i.bindRenderbuffer(36161,null)}function Re(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);const W=n.get(b.depthTexture).__webglTexture;if(b.depthTexture.format===ar)i.framebufferTexture2D(36160,36096,3553,W,0);else if(b.depthTexture.format===es)i.framebufferTexture2D(36160,33306,3553,W,0);else throw new Error("Unknown depthTexture format")}function xe(T){const b=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Re(b.__webglFramebuffer,T)}else if(V){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)t.bindFramebuffer(36160,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]=i.createRenderbuffer(),Ge(b.__webglDepthbuffer[W],T,!1)}else t.bindFramebuffer(36160,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),Ge(b.__webglDepthbuffer,T,!1);t.bindFramebuffer(36160,null)}function me(T){const b=T.texture,V=n.get(T),W=n.get(b);T.addEventListener("dispose",I),W.__webglTexture=i.createTexture(),W.__version=b.version,o.memory.textures++;const ce=T.isWebGLCubeRenderTarget===!0,fe=T.isWebGLMultisampleRenderTarget===!0,ze=b.isDataTexture3D||b.isDataTexture2DArray,Me=g(T)||a;if(a&&b.format===Mi&&(b.type===Yn||b.type===yo)&&(b.format=Ut,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),ce){V.__webglFramebuffer=[];for(let C=0;C<6;C++)V.__webglFramebuffer[C]=i.createFramebuffer()}else if(V.__webglFramebuffer=i.createFramebuffer(),fe)if(a){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=i.createRenderbuffer(),i.bindRenderbuffer(36161,V.__webglColorRenderbuffer);const C=s.convert(b.format),ee=s.convert(b.type),ie=E(b.internalFormat,C,ee),ge=Ce(T);i.renderbufferStorageMultisample(36161,ge,ie,T.width,T.height),t.bindFramebuffer(36160,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064,36161,V.__webglColorRenderbuffer),i.bindRenderbuffer(36161,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(ce){t.bindTexture(34067,W.__webglTexture),le(34067,b,Me);for(let C=0;C<6;C++)k(V.__webglFramebuffer[C],T,36064,34069+C);_(b,Me)&&S(34067,b,T.width,T.height),t.bindTexture(34067,null)}else{let C=3553;ze&&(a?C=b.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(C,W.__webglTexture),le(C,b,Me),k(V.__webglFramebuffer,T,36064,C),_(b,Me)&&S(3553,b,T.width,T.height),t.bindTexture(3553,null)}T.depthBuffer&&xe(T)}function Te(T){const b=T.texture,V=g(T)||a;if(_(b,V)){const W=T.isWebGLCubeRenderTarget?34067:3553,ce=n.get(b).__webglTexture;t.bindTexture(W,ce),S(W,b,T.width,T.height),t.bindTexture(W,null)}}function Le(T){if(T.isWebGLMultisampleRenderTarget)if(a){const b=T.width,V=T.height;let W=16384;T.depthBuffer&&(W|=256),T.stencilBuffer&&(W|=1024);const ce=n.get(T);t.bindFramebuffer(36008,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,ce.__webglFramebuffer),i.blitFramebuffer(0,0,b,V,0,0,b,V,W,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,ce.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Ce(T){return a&&T.isWebGLMultisampleRenderTarget?Math.min(d,T.samples):0}function Z(T){const b=o.render.frame;u.get(T)!==b&&(u.set(T,b),T.update())}let $=!1,ne=!1;function pe(T,b){T&&T.isWebGLRenderTarget&&($===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),$=!0),T=T.texture),F(T,b)}function ae(T,b){T&&T.isWebGLCubeRenderTarget&&(ne===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),ne=!0),T=T.texture),q(T,b)}this.allocateTextureUnit=A,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=L,this.setTextureCube=q,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Le,this.safeSetTexture2D=pe,this.safeSetTextureCube=ae}function Zx(i,e,t){const n=t.isWebGL2;function r(s){let o;if(s===us)return 5121;if(s===Cp)return 32819;if(s===Rp)return 32820;if(s===Pp)return 33635;if(s===Tp)return 5120;if(s===Ap)return 5122;if(s===xo)return 5123;if(s===Lp)return 5124;if(s===uo)return 5125;if(s===Yn)return 5126;if(s===yo)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===Ip)return 6406;if(s===Mi)return 6407;if(s===Ut)return 6408;if(s===Dp)return 6409;if(s===Fp)return 6410;if(s===ar)return 6402;if(s===es)return 34041;if(s===zp)return 6403;if(s===Bp)return 36244;if(s===Op)return 33319;if(s===Up)return 33320;if(s===Hp)return 36248;if(s===Gp)return 36249;if(s===Gl||s===kl||s===Vl||s===Wl)if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Gl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===kl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Vl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Wl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ql||s===Xl||s===Yl||s===jl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===ql)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Xl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===jl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===kp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===Zl||s===Jl)&&(o=e.get("WEBGL_compressed_texture_etc"),o!==null)){if(s===Zl)return o.COMPRESSED_RGB8_ETC2;if(s===Jl)return o.COMPRESSED_RGBA8_ETC2_EAC}if(s===Vp||s===Wp||s===qp||s===Xp||s===Yp||s===jp||s===Zp||s===Jp||s===$p||s===Qp||s===Kp||s===em||s===tm||s===nm||s===rm||s===sm||s===om||s===am||s===cm||s===lm||s===hm||s===um||s===dm||s===fm||s===pm||s===mm||s===gm||s===vm)return o=e.get("WEBGL_compressed_texture_astc"),o!==null?s:null;if(s===im)return o=e.get("EXT_texture_compression_bptc"),o!==null?s:null;if(s===Jr)return n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:r}}class xd extends At{constructor(e=[]){super(),this.cameras=e}}xd.prototype.isArrayCamera=!0;class nr extends Ue{constructor(){super(),this.type="Group"}}nr.prototype.isGroup=!0;const Jx={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(a!==null&&(r=t.getPose(e.targetRaySpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jx))),l&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n);if(l.joints[v.jointName]===void 0){const p=new nr;p.matrixAutoUpdate=!1,p.visible=!1,l.joints[v.jointName]=p,l.add(p)}const g=l.joints[v.jointName];x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=x.radius),g.visible=x!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}}class $x extends Ai{constructor(e,t){super();const n=this,r=e.state;let s=null,o=1,a=null,c="local-floor",l=null;const h=[],d=new Map,u=new At;u.layers.enable(1),u.viewport=new qe;const f=new At;f.layers.enable(2),f.viewport=new qe;const m=[u,f],v=new xd;v.layers.enable(1),v.layers.enable(2);let x=null,g=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let A=h[U];return A===void 0&&(A=new Ba,h[U]=A),A.getTargetRaySpace()},this.getControllerGrip=function(U){let A=h[U];return A===void 0&&(A=new Ba,h[U]=A),A.getGripSpace()},this.getHand=function(U){let A=h[U];return A===void 0&&(A=new Ba,h[U]=A),A.getHandSpace()};function p(U){const A=d.get(U.inputSource);A&&A.dispatchEvent({type:U.type,data:U.inputSource})}function _(){d.forEach(function(U,A){U.disconnect(A)}),d.clear(),x=null,g=null,r.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),H.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){c=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){s.addEventListener("select",p),s.addEventListener("selectstart",p),s.addEventListener("selectend",p),s.addEventListener("squeeze",p),s.addEventListener("squeezestart",p),s.addEventListener("squeezeend",p),s.addEventListener("end",_),s.addEventListener("inputsourceschange",S);const A=t.getContextAttributes();A.xrCompatible!==!0&&await t.makeXRCompatible();const F={antialias:A.antialias,alpha:A.alpha,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o},N=new XRWebGLLayer(s,t,F);s.updateRenderState({baseLayer:N}),a=await s.requestReferenceSpace(c),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function S(U){const A=s.inputSources;for(let F=0;F<h.length;F++)d.set(A[F],h[F]);for(let F=0;F<U.removed.length;F++){const N=U.removed[F],L=d.get(N);L&&(L.dispatchEvent({type:"disconnected",data:N}),d.delete(N))}for(let F=0;F<U.added.length;F++){const N=U.added[F],L=d.get(N);L&&L.dispatchEvent({type:"connected",data:N})}}const E=new M,y=new M;function R(U,A,F){E.setFromMatrixPosition(A.matrixWorld),y.setFromMatrixPosition(F.matrixWorld);const N=E.distanceTo(y),L=A.projectionMatrix.elements,q=F.projectionMatrix.elements,K=L[14]/(L[10]-1),J=L[14]/(L[10]+1),le=(L[9]+1)/L[5],se=(L[9]-1)/L[5],ye=(L[8]-1)/L[0],_e=(q[8]+1)/q[0],k=K*ye,Ge=K*_e,Re=N/(-ye+_e),xe=Re*-ye;A.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(xe),U.translateZ(Re),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert();const me=K+Re,Te=J+Re,Le=k-xe,Ce=Ge+(N-xe),Z=le*J/Te*me,$=se*J/Te*me;U.projectionMatrix.makePerspective(Le,Ce,Z,$,me,Te)}function I(U,A){A===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(A.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.getCamera=function(U){v.near=f.near=u.near=U.near,v.far=f.far=u.far=U.far,(x!==v.near||g!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),x=v.near,g=v.far);const A=U.parent,F=v.cameras;I(v,A);for(let L=0;L<F.length;L++)I(F[L],A);U.matrixWorld.copy(v.matrixWorld),U.matrix.copy(v.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);const N=U.children;for(let L=0,q=N.length;L<q;L++)N[L].updateMatrixWorld(!0);return F.length===2?R(v,u,f):v.projectionMatrix.copy(u.projectionMatrix),v};let D=null;function z(U,A){if(l=A.getViewerPose(a),l!==null){const N=l.views,L=s.renderState.baseLayer;r.bindXRFramebuffer(L.framebuffer);let q=!1;N.length!==v.cameras.length&&(v.cameras.length=0,q=!0);for(let K=0;K<N.length;K++){const J=N[K],le=L.getViewport(J),se=m[K];se.matrix.fromArray(J.transform.matrix),se.projectionMatrix.fromArray(J.projectionMatrix),se.viewport.set(le.x,le.y,le.width,le.height),K===0&&v.matrix.copy(se.matrix),q===!0&&v.cameras.push(se)}}const F=s.inputSources;for(let N=0;N<h.length;N++){const L=h[N],q=F[N];L.update(q,A,a)}D&&D(U,A)}const H=new od;H.setAnimationLoop(z),this.setAnimationLoop=function(U){D=U},this.dispose=function(){}}}function Qx(i){function e(g,p){g.fogColor.value.copy(p.color),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function t(g,p,_,S){p.isMeshBasicMaterial?n(g,p):p.isMeshLambertMaterial?(n(g,p),c(g,p)):p.isMeshToonMaterial?(n(g,p),h(g,p)):p.isMeshPhongMaterial?(n(g,p),l(g,p)):p.isMeshStandardMaterial?(n(g,p),p.isMeshPhysicalMaterial?u(g,p):d(g,p)):p.isMeshMatcapMaterial?(n(g,p),f(g,p)):p.isMeshDepthMaterial?(n(g,p),m(g,p)):p.isMeshDistanceMaterial?(n(g,p),v(g,p)):p.isMeshNormalMaterial?(n(g,p),x(g,p)):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?o(g,p,_,S):p.isSpriteMaterial?a(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap),p.specularMap&&(g.specularMap.value=p.specularMap);const _=i.get(p).envMap;if(_){g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_._needsFlipEnvMap?-1:1,g.reflectivity.value=p.reflectivity,g.refractionRatio.value=p.refractionRatio;const y=i.get(_).__maxMipLevel;y!==void 0&&(g.maxMipLevel.value=y)}p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity);let S;p.map?S=p.map:p.specularMap?S=p.specularMap:p.displacementMap?S=p.displacementMap:p.normalMap?S=p.normalMap:p.bumpMap?S=p.bumpMap:p.roughnessMap?S=p.roughnessMap:p.metalnessMap?S=p.metalnessMap:p.alphaMap?S=p.alphaMap:p.emissiveMap?S=p.emissiveMap:p.clearcoatMap?S=p.clearcoatMap:p.clearcoatNormalMap?S=p.clearcoatNormalMap:p.clearcoatRoughnessMap&&(S=p.clearcoatRoughnessMap),S!==void 0&&(S.isWebGLRenderTarget&&(S=S.texture),S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uvTransform.value.copy(S.matrix));let E;p.aoMap?E=p.aoMap:p.lightMap&&(E=p.lightMap),E!==void 0&&(E.isWebGLRenderTarget&&(E=E.texture),E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uv2Transform.value.copy(E.matrix))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,_,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=S*.5,p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap);let E;p.map?E=p.map:p.alphaMap&&(E=p.alphaMap),E!==void 0&&(E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uvTransform.value.copy(E.matrix))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap);let _;p.map?_=p.map:p.alphaMap&&(_=p.alphaMap),_!==void 0&&(_.matrixAutoUpdate===!0&&_.updateMatrix(),g.uvTransform.value.copy(_.matrix))}function c(g,p){p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap)}function l(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===lt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===lt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===lt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===lt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function d(g,p){g.roughness.value=p.roughness,g.metalness.value=p.metalness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap),p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===lt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===lt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),i.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p){d(g,p),g.reflectivity.value=p.reflectivity,g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.sheen&&g.sheen.value.copy(p.sheen),p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap),p.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),g.clearcoatNormalMap.value=p.clearcoatNormalMap,p.side===lt&&g.clearcoatNormalScale.value.negate()),g.transmission.value=p.transmission,p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap)}function f(g,p){p.matcap&&(g.matcap.value=p.matcap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===lt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===lt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function m(g,p){p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function v(g,p){p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),g.referencePosition.value.copy(p.referencePosition),g.nearDistance.value=p.nearDistance,g.farDistance.value=p.farDistance}function x(g,p){p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===lt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===lt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function Kx(){const i=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return i.style.display="block",i}function Xe(i){i=i||{};const e=i.canvas!==void 0?i.canvas:Kx(),t=i.context!==void 0?i.context:null,n=i.alpha!==void 0?i.alpha:!1,r=i.depth!==void 0?i.depth:!0,s=i.stencil!==void 0?i.stencil:!0,o=i.antialias!==void 0?i.antialias:!1,a=i.premultipliedAlpha!==void 0?i.premultipliedAlpha:!0,c=i.preserveDrawingBuffer!==void 0?i.preserveDrawingBuffer:!1,l=i.powerPreference!==void 0?i.powerPreference:"default",h=i.failIfMajorPerformanceCaveat!==void 0?i.failIfMajorPerformanceCaveat:!1;let d=null,u=null;const f=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=Dt,this.physicallyCorrectLights=!1,this.toneMapping=or,this.toneMappingExposure=1;const v=this;let x=!1,g=0,p=0,_=null,S=-1,E=null;const y=new qe,R=new qe;let I=null,D=e.width,z=e.height,H=1,U=null,A=null;const F=new qe(0,0,D,z),N=new qe(0,0,D,z);let L=!1;const q=new Go;let K=!1,J=!1;const le=new de,se=new M,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function _e(){return _===null?H:1}let k=t;function Ge(w,O){for(let B=0;B<w.length;B++){const G=w[B],oe=e.getContext(G,O);if(oe!==null)return oe}return null}try{const w={alpha:n,depth:r,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",ke,!1),k===null){const O=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&O.shift(),k=Ge(O,w),k===null)throw Ge(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Re,xe,me,Te,Le,Ce,Z,$,ne,pe,ae,T,b,V,W,ce,fe,ze,Me,C,ee,ie;function ge(){Re=new wv(k),xe=new xv(k,Re,i),Re.init(xe),ee=new Zx(k,Re,xe),me=new Yx(k,Re,xe),Te=new Sv,Le=new Nx,Ce=new jx(k,Re,me,Le,xe,ee,Te),Z=new _v(v),$=new Ym(k,xe),ie=new gv(k,Re,$,xe),ne=new Mv(k,$,Te,ie),pe=new Lv(k,ne,$,Te),ze=new Av(k),W=new yv(Le),ae=new Fx(v,Z,Re,xe,ie,W),T=new Qx(Le),b=new Ox(Le),V=new Wx(Re,xe),fe=new mv(v,Z,me,pe,a),ce=new vd(v,pe,xe),Me=new vv(k,Re,Te,xe),C=new bv(k,Re,Te,xe),Te.programs=ae.programs,v.capabilities=xe,v.extensions=Re,v.properties=Le,v.renderLists=b,v.shadowMap=ce,v.state=me,v.info=Te}ge();const Y=new $x(v,k);this.xr=Y,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=Re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(D,z,!1))},this.getSize=function(w){return w===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),w=new j),w.set(D,z)},this.setSize=function(w,O,B){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,z=O,e.width=Math.floor(w*H),e.height=Math.floor(O*H),B!==!1&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),w=new j),w.set(D*H,z*H).floor()},this.setDrawingBufferSize=function(w,O,B){D=w,z=O,H=B,e.width=Math.floor(w*B),e.height=Math.floor(O*B),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),w=new qe),w.copy(y)},this.getViewport=function(w){return w.copy(F)},this.setViewport=function(w,O,B,G){w.isVector4?F.set(w.x,w.y,w.z,w.w):F.set(w,O,B,G),me.viewport(y.copy(F).multiplyScalar(H).floor())},this.getScissor=function(w){return w.copy(N)},this.setScissor=function(w,O,B,G){w.isVector4?N.set(w.x,w.y,w.z,w.w):N.set(w,O,B,G),me.scissor(R.copy(N).multiplyScalar(H).floor())},this.getScissorTest=function(){return L},this.setScissorTest=function(w){me.setScissorTest(L=w)},this.setOpaqueSort=function(w){U=w},this.setTransparentSort=function(w){A=w},this.getClearColor=function(w){return w===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),w=new he),w.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(w,O,B){let G=0;(w===void 0||w)&&(G|=16384),(O===void 0||O)&&(G|=256),(B===void 0||B)&&(G|=1024),k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",ke,!1),b.dispose(),V.dispose(),Le.dispose(),Z.dispose(),pe.dispose(),ie.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",El),Y.removeEventListener("sessionend",Tl),hi.stop()};function we(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const w=Te.autoReset,O=ce.enabled,B=ce.autoUpdate,G=ce.needsUpdate,oe=ce.type;ge(),Te.autoReset=w,ce.enabled=O,ce.autoUpdate=B,ce.needsUpdate=G,ce.type=oe}function it(w){const O=w.target;O.removeEventListener("dispose",it),li(O)}function li(w){et(w),Le.remove(w)}function et(w){const O=Le.get(w).programs;O!==void 0&&O.forEach(function(B){ae.releaseProgram(B)})}function bn(w,O){w.render(function(B){v.renderBufferImmediate(B,O)})}this.renderBufferImmediate=function(w,O){ie.initAttributes();const B=Le.get(w);w.hasPositions&&!B.position&&(B.position=k.createBuffer()),w.hasNormals&&!B.normal&&(B.normal=k.createBuffer()),w.hasUvs&&!B.uv&&(B.uv=k.createBuffer()),w.hasColors&&!B.color&&(B.color=k.createBuffer());const G=O.getAttributes();w.hasPositions&&(k.bindBuffer(34962,B.position),k.bufferData(34962,w.positionArray,35048),ie.enableAttribute(G.position),k.vertexAttribPointer(G.position,3,5126,!1,0,0)),w.hasNormals&&(k.bindBuffer(34962,B.normal),k.bufferData(34962,w.normalArray,35048),ie.enableAttribute(G.normal),k.vertexAttribPointer(G.normal,3,5126,!1,0,0)),w.hasUvs&&(k.bindBuffer(34962,B.uv),k.bufferData(34962,w.uvArray,35048),ie.enableAttribute(G.uv),k.vertexAttribPointer(G.uv,2,5126,!1,0,0)),w.hasColors&&(k.bindBuffer(34962,B.color),k.bufferData(34962,w.colorArray,35048),ie.enableAttribute(G.color),k.vertexAttribPointer(G.color,3,5126,!1,0,0)),ie.disableUnusedAttributes(),k.drawArrays(4,0,w.count),w.count=0},this.renderBufferDirect=function(w,O,B,G,oe,Fe){O===null&&(O=ye);const be=oe.isMesh&&oe.matrixWorld.determinant()<0,Ae=Pl(w,O,G,oe);me.setMaterial(G,be);let Ye=B.index;const Ee=B.attributes.position;if(Ye===null){if(Ee===void 0||Ee.count===0)return}else if(Ye.count===0)return;let Be=1;G.wireframe===!0&&(Ye=ne.getWireframeAttribute(B),Be=2),(G.morphTargets||G.morphNormals)&&ze.update(oe,B,G,Ae),ie.setup(oe,G,Ae,B,Ye);let Se,Ve=Me;Ye!==null&&(Se=$.get(Ye),Ve=C,Ve.setIndex(Se));const hn=Ye!==null?Ye.count:Ee.count,Et=B.drawRange.start*Be,ui=B.drawRange.count*Be,ct=Fe!==null?Fe.start*Be:0,di=Fe!==null?Fe.count*Be:1/0,rt=Math.max(Et,ct),ca=Math.min(hn,Et+ui,ct+di)-1,Rt=Math.max(0,ca-rt+1);if(Rt!==0){if(oe.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*_e()),Ve.setMode(1)):Ve.setMode(4);else if(oe.isLine){let Sn=G.linewidth;Sn===void 0&&(Sn=1),me.setLineWidth(Sn*_e()),oe.isLineSegments?Ve.setMode(1):oe.isLineLoop?Ve.setMode(2):Ve.setMode(3)}else oe.isPoints?Ve.setMode(0):oe.isSprite&&Ve.setMode(4);if(oe.isInstancedMesh)Ve.renderInstances(rt,Rt,oe.count);else if(B.isInstancedBufferGeometry){const Sn=Math.min(B.instanceCount,B._maxInstanceCount);Ve.renderInstances(rt,Rt,Sn)}else Ve.render(rt,Rt)}},this.compile=function(w,O){u=V.get(w),u.init(),w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))}),u.setupLights(),w.traverse(function(B){const G=B.material;if(G)if(Array.isArray(G))for(let oe=0;oe<G.length;oe++){const Fe=G[oe];aa(Fe,w,B)}else aa(G,w,B)})};let $t=null;function qf(w){$t&&$t(w)}function El(){hi.stop()}function Tl(){hi.start()}const hi=new od;hi.setAnimationLoop(qf),typeof window<"u"&&hi.setContext(window),this.setAnimationLoop=function(w){$t=w,Y.setAnimationLoop(w),w===null?hi.stop():hi.start()},Y.addEventListener("sessionstart",El),Y.addEventListener("sessionend",Tl),this.render=function(w,O){let B,G;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),B=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),G=arguments[3]),O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;w.autoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(O=Y.getCamera(O)),w.isScene===!0&&w.onBeforeRender(v,w,O,B||_),u=V.get(w,m.length),u.init(),m.push(u),le.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(le),J=this.localClippingEnabled,K=W.init(this.clippingPlanes,J,O),d=b.get(w,f.length),d.init(),f.push(d),Al(w,O,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(U,A),K===!0&&W.beginShadows();const oe=u.state.shadowsArray;ce.render(oe,w,O),u.setupLights(),u.setupLightsView(O),K===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset(),B!==void 0&&this.setRenderTarget(B),fe.render(d,w,O,G);const Fe=d.opaque,be=d.transparent;Fe.length>0&&Ll(Fe,w,O),be.length>0&&Ll(be,w,O),_!==null&&(Ce.updateRenderTargetMipmap(_),Ce.updateMultisampleRenderTarget(_)),w.isScene===!0&&w.onAfterRender(v,w,O),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1),ie.resetDefaultState(),S=-1,E=null,m.pop(),m.length>0?u=m[m.length-1]:u=null,f.pop(),f.length>0?d=f[f.length-1]:d=null};function Al(w,O,B,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){G&&se.setFromMatrixPosition(w.matrixWorld).applyMatrix4(le);const be=pe.update(w),Ae=w.material;Ae.visible&&d.push(w,be,Ae,B,se.z,null)}}else if(w.isImmediateRenderObject)G&&se.setFromMatrixPosition(w.matrixWorld).applyMatrix4(le),d.push(w,null,w.material,B,se.z,null);else if((w.isMesh||w.isLine||w.isPoints)&&(w.isSkinnedMesh&&w.skeleton.frame!==Te.render.frame&&(w.skeleton.update(),w.skeleton.frame=Te.render.frame),!w.frustumCulled||q.intersectsObject(w))){G&&se.setFromMatrixPosition(w.matrixWorld).applyMatrix4(le);const be=pe.update(w),Ae=w.material;if(Array.isArray(Ae)){const Ye=be.groups;for(let Ee=0,Be=Ye.length;Ee<Be;Ee++){const Se=Ye[Ee],Ve=Ae[Se.materialIndex];Ve&&Ve.visible&&d.push(w,be,Ve,B,se.z,Se)}}else Ae.visible&&d.push(w,be,Ae,B,se.z,null)}}const Fe=w.children;for(let be=0,Ae=Fe.length;be<Ae;be++)Al(Fe[be],O,B,G)}function Ll(w,O,B){const G=O.isScene===!0?O.overrideMaterial:null;for(let oe=0,Fe=w.length;oe<Fe;oe++){const be=w[oe],Ae=be.object,Ye=be.geometry,Ee=G===null?be.material:G,Be=be.group;if(B.isArrayCamera){const Se=B.cameras;for(let Ve=0,hn=Se.length;Ve<hn;Ve++){const Et=Se[Ve];Ae.layers.test(Et.layers)&&(me.viewport(y.copy(Et.viewport)),u.setupLightsView(Et),Cl(Ae,O,Et,Ye,Ee,Be))}}else Cl(Ae,O,B,Ye,Ee,Be)}}function Cl(w,O,B,G,oe,Fe){if(w.onBeforeRender(v,O,B,G,oe,Fe),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),w.isImmediateRenderObject){const be=Pl(B,O,oe,w);me.setMaterial(oe),ie.reset(),bn(w,be)}else v.renderBufferDirect(B,O,G,oe,w,Fe);w.onAfterRender(v,O,B,G,oe,Fe)}function aa(w,O,B){O.isScene!==!0&&(O=ye);const G=Le.get(w),oe=u.state.lights,Fe=u.state.shadowsArray,be=oe.state.version,Ae=ae.getParameters(w,oe.state,Fe,O,B),Ye=ae.getProgramCacheKey(Ae);let Ee=G.programs;G.environment=w.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=Z.get(w.envMap||G.environment),Ee===void 0&&(w.addEventListener("dispose",it),Ee=new Map,G.programs=Ee);let Be=Ee.get(Ye);if(Be!==void 0){if(G.currentProgram===Be&&G.lightsStateVersion===be)return Rl(w,Ae),Be}else Ae.uniforms=ae.getUniforms(w),w.onBuild(Ae,v),w.onBeforeCompile(Ae,v),Be=ae.acquireProgram(Ae,Ye),Ee.set(Ye,Be),G.uniforms=Ae.uniforms;const Se=G.uniforms;(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Se.clippingPlanes=W.uniform),Rl(w,Ae),G.needsLights=Yf(w),G.lightsStateVersion=be,G.needsLights&&(Se.ambientLightColor.value=oe.state.ambient,Se.lightProbe.value=oe.state.probe,Se.directionalLights.value=oe.state.directional,Se.directionalLightShadows.value=oe.state.directionalShadow,Se.spotLights.value=oe.state.spot,Se.spotLightShadows.value=oe.state.spotShadow,Se.rectAreaLights.value=oe.state.rectArea,Se.ltc_1.value=oe.state.rectAreaLTC1,Se.ltc_2.value=oe.state.rectAreaLTC2,Se.pointLights.value=oe.state.point,Se.pointLightShadows.value=oe.state.pointShadow,Se.hemisphereLights.value=oe.state.hemi,Se.directionalShadowMap.value=oe.state.directionalShadowMap,Se.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Se.spotShadowMap.value=oe.state.spotShadowMap,Se.spotShadowMatrix.value=oe.state.spotShadowMatrix,Se.pointShadowMap.value=oe.state.pointShadowMap,Se.pointShadowMatrix.value=oe.state.pointShadowMatrix);const Ve=Be.getUniforms(),hn=Qn.seqWithValue(Ve.seq,Se);return G.currentProgram=Be,G.uniformsList=hn,Be}function Rl(w,O){const B=Le.get(w);B.outputEncoding=O.outputEncoding,B.instancing=O.instancing,B.numClippingPlanes=O.numClippingPlanes,B.numIntersection=O.numClipIntersection,B.vertexAlphas=O.vertexAlphas}function Pl(w,O,B,G){O.isScene!==!0&&(O=ye),Ce.resetTextureUnits();const oe=O.fog,Fe=B.isMeshStandardMaterial?O.environment:null,be=_===null?v.outputEncoding:_.texture.encoding,Ae=Z.get(B.envMap||Fe),Ye=B.vertexColors===!0&&G.geometry&&G.geometry.attributes.color&&G.geometry.attributes.color.itemSize===4,Ee=Le.get(B),Be=u.state.lights;if(K===!0&&(J===!0||w!==E)){const rt=w===E&&B.id===S;W.setState(B,w,rt)}let Se=!1;B.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Be.state.version||Ee.outputEncoding!==be||G.isInstancedMesh&&Ee.instancing===!1||!G.isInstancedMesh&&Ee.instancing===!0||Ee.envMap!==Ae||B.fog&&Ee.fog!==oe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==W.numPlanes||Ee.numIntersection!==W.numIntersection)||Ee.vertexAlphas!==Ye)&&(Se=!0):(Se=!0,Ee.__version=B.version);let Ve=Ee.currentProgram;Se===!0&&(Ve=aa(B,O,G));let hn=!1,Et=!1,ui=!1;const ct=Ve.getUniforms(),di=Ee.uniforms;if(me.useProgram(Ve.program)&&(hn=!0,Et=!0,ui=!0),B.id!==S&&(S=B.id,Et=!0),hn||E!==w){if(ct.setValue(k,"projectionMatrix",w.projectionMatrix),xe.logarithmicDepthBuffer&&ct.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),E!==w&&(E=w,Et=!0,ui=!0),B.isShaderMaterial||B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshStandardMaterial||B.envMap){const rt=ct.map.cameraPosition;rt!==void 0&&rt.setValue(k,se.setFromMatrixPosition(w.matrixWorld))}(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ct.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial||B.isShadowMaterial||B.skinning)&&ct.setValue(k,"viewMatrix",w.matrixWorldInverse)}if(B.skinning){ct.setOptional(k,G,"bindMatrix"),ct.setOptional(k,G,"bindMatrixInverse");const rt=G.skeleton;if(rt){const ca=rt.bones;if(xe.floatVertexTextures){if(rt.boneTexture===null){let Rt=Math.sqrt(ca.length*4);Rt=Am(Rt),Rt=Math.max(Rt,4);const Sn=new Float32Array(Rt*Rt*4);Sn.set(rt.boneMatrices);const jf=new Uc(Sn,Rt,Rt,Ut,Yn);rt.boneMatrices=Sn,rt.boneTexture=jf,rt.boneTextureSize=Rt}ct.setValue(k,"boneTexture",rt.boneTexture,Ce),ct.setValue(k,"boneTextureSize",rt.boneTextureSize)}else ct.setOptional(k,rt,"boneMatrices")}}return(Et||Ee.receiveShadow!==G.receiveShadow)&&(Ee.receiveShadow=G.receiveShadow,ct.setValue(k,"receiveShadow",G.receiveShadow)),Et&&(ct.setValue(k,"toneMappingExposure",v.toneMappingExposure),Ee.needsLights&&Xf(di,ui),oe&&B.fog&&T.refreshFogUniforms(di,oe),T.refreshMaterialUniforms(di,B,H,z),Qn.upload(k,Ee.uniformsList,di,Ce)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Qn.upload(k,Ee.uniformsList,di,Ce),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ct.setValue(k,"center",G.center),ct.setValue(k,"modelViewMatrix",G.modelViewMatrix),ct.setValue(k,"normalMatrix",G.normalMatrix),ct.setValue(k,"modelMatrix",G.matrixWorld),Ve}function Xf(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Yf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return _},this.setRenderTarget=function(w,O=0,B=0){_=w,g=O,p=B,w&&Le.get(w).__webglFramebuffer===void 0&&Ce.setupRenderTarget(w);let G=null,oe=!1,Fe=!1;if(w){const be=w.texture;(be.isDataTexture3D||be.isDataTexture2DArray)&&(Fe=!0);const Ae=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(G=Ae[O],oe=!0):w.isWebGLMultisampleRenderTarget?G=Le.get(w).__webglMultisampledFramebuffer:G=Ae,y.copy(w.viewport),R.copy(w.scissor),I=w.scissorTest}else y.copy(F).multiplyScalar(H).floor(),R.copy(N).multiplyScalar(H).floor(),I=L;if(me.bindFramebuffer(36160,G),me.viewport(y),me.scissor(R),me.setScissorTest(I),oe){const be=Le.get(w.texture);k.framebufferTexture2D(36160,36064,34069+O,be.__webglTexture,B)}else if(Fe){const be=Le.get(w.texture),Ae=O||0;k.framebufferTextureLayer(36160,36064,be.__webglTexture,B||0,Ae)}},this.readRenderTargetPixels=function(w,O,B,G,oe,Fe,be){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){me.bindFramebuffer(36160,Ae);try{const Ye=w.texture,Ee=Ye.format,Be=Ye.type;if(Ee!==Ut&&ee.convert(Ee)!==k.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Se=Be===yo&&(Re.has("EXT_color_buffer_half_float")||xe.isWebGL2&&Re.has("EXT_color_buffer_float"));if(Be!==us&&ee.convert(Be)!==k.getParameter(35738)&&!(Be===Yn&&(xe.isWebGL2||Re.has("OES_texture_float")||Re.has("WEBGL_color_buffer_float")))&&!Se){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k.checkFramebufferStatus(36160)===36053?O>=0&&O<=w.width-G&&B>=0&&B<=w.height-oe&&k.readPixels(O,B,G,oe,ee.convert(Ee),ee.convert(Be),Fe):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const Ye=_!==null?Le.get(_).__webglFramebuffer:null;me.bindFramebuffer(36160,Ye)}}},this.copyFramebufferToTexture=function(w,O,B=0){const G=Math.pow(2,-B),oe=Math.floor(O.image.width*G),Fe=Math.floor(O.image.height*G),be=ee.convert(O.format);Ce.setTexture2D(O,0),k.copyTexImage2D(3553,B,be,w.x,w.y,oe,Fe,0),me.unbindTexture()},this.copyTextureToTexture=function(w,O,B,G=0){const oe=O.image.width,Fe=O.image.height,be=ee.convert(B.format),Ae=ee.convert(B.type);Ce.setTexture2D(B,0),k.pixelStorei(37440,B.flipY),k.pixelStorei(37441,B.premultiplyAlpha),k.pixelStorei(3317,B.unpackAlignment),O.isDataTexture?k.texSubImage2D(3553,G,w.x,w.y,oe,Fe,be,Ae,O.image.data):O.isCompressedTexture?k.compressedTexSubImage2D(3553,G,w.x,w.y,O.mipmaps[0].width,O.mipmaps[0].height,be,O.mipmaps[0].data):k.texSubImage2D(3553,G,w.x,w.y,be,Ae,O.image),G===0&&B.generateMipmaps&&k.generateMipmap(3553),me.unbindTexture()},this.copyTextureToTexture3D=function(w,O,B,G,oe=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const{width:Fe,height:be,data:Ae}=B.image,Ye=ee.convert(G.format),Ee=ee.convert(G.type);let Be;if(G.isDataTexture3D)Ce.setTexture3D(G,0),Be=32879;else if(G.isDataTexture2DArray)Ce.setTexture2DArray(G,0),Be=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(37440,G.flipY),k.pixelStorei(37441,G.premultiplyAlpha),k.pixelStorei(3317,G.unpackAlignment);const Se=k.getParameter(3314),Ve=k.getParameter(32878),hn=k.getParameter(3316),Et=k.getParameter(3315),ui=k.getParameter(32877);k.pixelStorei(3314,Fe),k.pixelStorei(32878,be),k.pixelStorei(3316,w.min.x),k.pixelStorei(3315,w.min.y),k.pixelStorei(32877,w.min.z),k.texSubImage3D(Be,oe,O.x,O.y,O.z,w.max.x-w.min.x+1,w.max.y-w.min.y+1,w.max.z-w.min.z+1,Ye,Ee,Ae),k.pixelStorei(3314,Se),k.pixelStorei(32878,Ve),k.pixelStorei(3316,hn),k.pixelStorei(3315,Et),k.pixelStorei(32877,ui),oe===0&&G.generateMipmaps&&k.generateMipmap(Be),me.unbindTexture()},this.initTexture=function(w){Ce.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){g=0,p=0,_=null,me.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class ey extends Xe{}ey.prototype.isWebGL1Renderer=!0;class ko{constructor(e,t=25e-5){this.name="",this.color=new he(e),this.density=t}clone(){return new ko(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}ko.prototype.isFogExp2=!0;class fs extends Ue{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}}fs.prototype.isScene=!0;class ai{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ts,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=rn(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new ai(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}ai.prototype.isInterleavedBuffer=!0;const tt=new M;class pr{constructor(e,t,n,r){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tt.x=this.getX(t),tt.y=this.getY(t),tt.z=this.getZ(t),tt.applyMatrix4(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tt.x=this.getX(t),tt.y=this.getY(t),tt.z=this.getZ(t),tt.applyNormalMatrix(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tt.x=this.getX(t),tt.y=this.getY(t),tt.z=this.getZ(t),tt.transformDirection(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ie(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new pr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}pr.prototype.isInterleavedBufferAttribute=!0;class yd extends gt{constructor(e){super(),this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}}yd.prototype.isSpriteMaterial=!0;let Vi;const zr=new M,Wi=new M,qi=new M,Xi=new j,Br=new j,_d=new de,Hs=new M,Or=new M,Gs=new M,Eh=new j,Oa=new j,Th=new j;class ty extends Ue{constructor(e){if(super(),this.type="Sprite",Vi===void 0){Vi=new De;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ai(t,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new pr(n,3,0,!1)),Vi.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=Vi,this.material=e!==void 0?e:new yd,this.center=new j(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),_d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-qi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;ks(Hs.set(-.5,-.5,0),qi,o,Wi,r,s),ks(Or.set(.5,-.5,0),qi,o,Wi,r,s),ks(Gs.set(.5,.5,0),qi,o,Wi,r,s),Eh.set(0,0),Oa.set(1,0),Th.set(1,1);let a=e.ray.intersectTriangle(Hs,Or,Gs,!1,zr);if(a===null&&(ks(Or.set(-.5,.5,0),qi,o,Wi,r,s),Oa.set(0,1),a=e.ray.intersectTriangle(Hs,Gs,Or,!1,zr),a===null))return;const c=e.ray.origin.distanceTo(zr);c<e.near||c>e.far||t.push({distance:c,point:zr.clone(),uv:ot.getUV(zr,Hs,Or,Gs,Eh,Oa,Th,new j),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}ty.prototype.isSprite=!0;function ks(i,e,t,n,r,s){Xi.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Br.x=s*Xi.x-r*Xi.y,Br.y=r*Xi.x+s*Xi.y):Br.copy(Xi),i.copy(e),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(_d)}const Ah=new M,Lh=new qe,Ch=new qe,ny=new M,Rh=new de;class Gc extends Qe{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new de,this.bindMatrixInverse=new de}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){const n=this.skeleton,r=this.geometry;Lh.fromBufferAttribute(r.attributes.skinIndex,e),Ch.fromBufferAttribute(r.attributes.skinWeight,e),Ah.fromBufferAttribute(r.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Ch.getComponent(s);if(o!==0){const a=Lh.getComponent(s);Rh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ny.copy(Ah).applyMatrix4(Rh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}Gc.prototype.isSkinnedMesh=!0;class kc extends Ue{constructor(){super(),this.type="Bone"}}kc.prototype.isBone=!0;const Ph=new de,iy=new de;class Vc{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new de;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:iy;Ph.multiplyMatrices(a,t[s]),Ph.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Vc(this.bones,this.boneInverses)}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new kc),this.bones.push(o),this.boneInverses.push(new de().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}const Ih=new de,Dh=new de,Vs=[],Ur=new Qe;class wd extends Qe{constructor(e,t,n){super(e,t),this.instanceMatrix=new Ie(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0)for(let s=0;s<r;s++){this.getMatrixAt(s,Ih),Dh.multiplyMatrices(n,Ih),Ur.matrixWorld=Dh,Ur.raycast(e,Vs);for(let o=0,a=Vs.length;o<a;o++){const c=Vs[o];c.instanceId=s,c.object=this,t.push(c)}Vs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ie(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}wd.prototype.isInstancedMesh=!0;class ps extends gt{constructor(e){super(),this.type="LineBasicMaterial",this.color=new he(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}}ps.prototype.isLineBasicMaterial=!0;const Fh=new M,Nh=new M,zh=new de,Ua=new wr,Ws=new Li;class Wc extends Ue{constructor(e=new De,t=new ps){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Fh.fromBufferAttribute(t,r-1),Nh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Fh.distanceTo(Nh);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),Ws.radius+=s,e.ray.intersectsSphere(Ws)===!1)return;zh.copy(r).invert(),Ua.copy(e.ray).applyMatrix4(zh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new M,h=new M,d=new M,u=new M,f=this.isLineSegments?2:1;if(n.isBufferGeometry){const m=n.index,x=n.attributes.position;if(m!==null){const g=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let _=g,S=p-1;_<S;_+=f){const E=m.getX(_),y=m.getX(_+1);if(l.fromBufferAttribute(x,E),h.fromBufferAttribute(x,y),Ua.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);const I=e.ray.origin.distanceTo(u);I<e.near||I>e.far||t.push({distance:I,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const g=Math.max(0,o.start),p=Math.min(x.count,o.start+o.count);for(let _=g,S=p-1;_<S;_+=f){if(l.fromBufferAttribute(x,_),h.fromBufferAttribute(x,_+1),Ua.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);const y=e.ray.origin.distanceTo(u);y<e.near||y>e.far||t.push({distance:y,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Wc.prototype.isLine=!0;const Bh=new M,Oh=new M;class qc extends Wc{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Bh.fromBufferAttribute(t,r),Oh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Bh.distanceTo(Oh);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}qc.prototype.isLineSegments=!0;class ry extends Wc{constructor(e,t){super(e,t),this.type="LineLoop"}}ry.prototype.isLineLoop=!0;class Md extends gt{constructor(e){super(),this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}}Md.prototype.isPointsMaterial=!0;const Uh=new de,hc=new wr,qs=new Li,Xs=new M;class Xc extends Ue{constructor(e=new De,t=new Md){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),qs.radius+=s,e.ray.intersectsSphere(qs)===!1)return;Uh.copy(r).invert(),hc.copy(e.ray).applyMatrix4(Uh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a;if(n.isBufferGeometry){const l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,v=f;m<v;m++){const x=l.getX(m);Xs.fromBufferAttribute(d,x),Hh(Xs,x,c,r,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)Xs.fromBufferAttribute(d,m),Hh(Xs,m,c,r,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Xc.prototype.isPoints=!0;function Hh(i,e,t,n,r,s,o){const a=hc.distanceSqToPoint(i);if(a<t){const c=new M;hc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}class sy extends Mt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.format=a!==void 0?a:Mi,this.minFilter=o!==void 0?o:Ot,this.magFilter=s!==void 0?s:Ot,this.generateMipmaps=!1;const h=this;function d(){h.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}sy.prototype.isVideoTexture=!0;class oy extends Mt{constructor(e,t,n,r,s,o,a,c,l,h,d,u){super(null,o,a,c,l,h,r,s,d,u),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}oy.prototype.isCompressedTexture=!0;class ay extends Mt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.needsUpdate=!0}}ay.prototype.isCanvasTexture=!0;class cy extends Mt{constructor(e,t,n,r,s,o,a,c,l,h){if(h=h!==void 0?h:ar,h!==ar&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ar&&(n=xo),n===void 0&&h===es&&(n=Jr),super(null,r,s,o,a,c,h,n,l),this.image={width:e,height:t},this.magFilter=a!==void 0?a:xt,this.minFilter=c!==void 0?c:xt,this.flipY=!1,this.generateMipmaps=!1}}cy.prototype.isDepthTexture=!0;class ly extends De{constructor(e,t,n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(s.slice(),3)),this.setAttribute("uv",new Oe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const _=new M,S=new M,E=new M;for(let y=0;y<t.length;y+=3)f(t[y+0],_),f(t[y+1],S),f(t[y+2],E),c(_,S,E,p)}function c(p,_,S,E){const y=E+1,R=[];for(let I=0;I<=y;I++){R[I]=[];const D=p.clone().lerp(S,I/y),z=_.clone().lerp(S,I/y),H=y-I;for(let U=0;U<=H;U++)U===0&&I===y?R[I][U]=D:R[I][U]=D.clone().lerp(z,U/H)}for(let I=0;I<y;I++)for(let D=0;D<2*(y-I)-1;D++){const z=Math.floor(D/2);D%2===0?(u(R[I][z+1]),u(R[I+1][z]),u(R[I][z])):(u(R[I][z+1]),u(R[I+1][z+1]),u(R[I+1][z]))}}function l(p){const _=new M;for(let S=0;S<s.length;S+=3)_.x=s[S+0],_.y=s[S+1],_.z=s[S+2],_.normalize().multiplyScalar(p),s[S+0]=_.x,s[S+1]=_.y,s[S+2]=_.z}function h(){const p=new M;for(let _=0;_<s.length;_+=3){p.x=s[_+0],p.y=s[_+1],p.z=s[_+2];const S=x(p)/2/Math.PI+.5,E=g(p)/Math.PI+.5;o.push(S,1-E)}m(),d()}function d(){for(let p=0;p<o.length;p+=6){const _=o[p+0],S=o[p+2],E=o[p+4],y=Math.max(_,S,E),R=Math.min(_,S,E);y>.9&&R<.1&&(_<.2&&(o[p+0]+=1),S<.2&&(o[p+2]+=1),E<.2&&(o[p+4]+=1))}}function u(p){s.push(p.x,p.y,p.z)}function f(p,_){const S=p*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function m(){const p=new M,_=new M,S=new M,E=new M,y=new j,R=new j,I=new j;for(let D=0,z=0;D<s.length;D+=9,z+=6){p.set(s[D+0],s[D+1],s[D+2]),_.set(s[D+3],s[D+4],s[D+5]),S.set(s[D+6],s[D+7],s[D+8]),y.set(o[z+0],o[z+1]),R.set(o[z+2],o[z+3]),I.set(o[z+4],o[z+5]),E.copy(p).add(_).add(S).divideScalar(3);const H=x(E);v(y,z+0,p,H),v(R,z+2,_,H),v(I,z+4,S,H)}}function v(p,_,S,E){E<0&&p.x===1&&(o[_]=p.x-1),S.x===0&&S.z===0&&(o[_]=E/2/Math.PI+.5)}function x(p){return Math.atan2(p.z,-p.x)}function g(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}}const hy={triangulate:function(i,e,t){t=t||2;const n=e&&e.length,r=n?e[0]*t:i.length;let s=bd(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,d,u,f;if(n&&(s=my(i,e,s,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<r;m+=t)d=i[m],u=i[m+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?1/f:0}return ns(s,o,t,a,c,f),o}};function bd(i,e,t,n,r){let s,o;if(r===Ty(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Gh(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Gh(s,i[s],i[s+1],o);return o&&Vo(o,o.next)&&(rs(o),o=o.next),o}function ii(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vo(t,t.next)||$e(t.prev,t,t.next)===0)){if(rs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ns(i,e,t,n,r,s,o){if(!i)return;!o&&s&&_y(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?dy(i,n,r,s):uy(i)){e.push(c.i/t),e.push(i.i/t),e.push(l.i/t),rs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=fy(ii(i),e,t),ns(i,e,t,n,r,s,2)):o===2&&py(i,e,t,n,r,s):ns(ii(i),e,t,n,r,s,1);break}}}function uy(i){const e=i.prev,t=i,n=i.next;if($e(e,t,n)>=0)return!1;let r=i.next.next;for(;r!==i.prev;){if(ir(e.x,e.y,t.x,t.y,n.x,n.y,r.x,r.y)&&$e(r.prev,r,r.next)>=0)return!1;r=r.next}return!0}function dy(i,e,t,n){const r=i.prev,s=i,o=i.next;if($e(r,s,o)>=0)return!1;const a=r.x<s.x?r.x<o.x?r.x:o.x:s.x<o.x?s.x:o.x,c=r.y<s.y?r.y<o.y?r.y:o.y:s.y<o.y?s.y:o.y,l=r.x>s.x?r.x>o.x?r.x:o.x:s.x>o.x?s.x:o.x,h=r.y>s.y?r.y>o.y?r.y:o.y:s.y>o.y?s.y:o.y,d=uc(a,c,e,t,n),u=uc(l,h,e,t,n);let f=i.prevZ,m=i.nextZ;for(;f&&f.z>=d&&m&&m.z<=u;){if(f!==i.prev&&f!==i.next&&ir(r.x,r.y,s.x,s.y,o.x,o.y,f.x,f.y)&&$e(f.prev,f,f.next)>=0||(f=f.prevZ,m!==i.prev&&m!==i.next&&ir(r.x,r.y,s.x,s.y,o.x,o.y,m.x,m.y)&&$e(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;f&&f.z>=d;){if(f!==i.prev&&f!==i.next&&ir(r.x,r.y,s.x,s.y,o.x,o.y,f.x,f.y)&&$e(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;m&&m.z<=u;){if(m!==i.prev&&m!==i.next&&ir(r.x,r.y,s.x,s.y,o.x,o.y,m.x,m.y)&&$e(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function fy(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!Vo(r,s)&&Sd(r,n,n.next,s)&&is(r,s)&&is(s,r)&&(e.push(r.i/t),e.push(n.i/t),e.push(s.i/t),rs(n),rs(n.next),n=i=s),n=n.next}while(n!==i);return ii(n)}function py(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&by(o,a)){let c=Ed(o,a);o=ii(o,o.next),c=ii(c,c.next),ns(o,e,t,n,r,s),ns(c,e,t,n,r,s);return}a=a.next}o=o.next}while(o!==i)}function my(i,e,t,n){const r=[];let s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=bd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(My(l));for(r.sort(gy),s=0;s<r.length;s++)vy(r[s],t),t=ii(t,t.next);return t}function gy(i,e){return i.x-e.x}function vy(i,e){if(e=xy(i,e),e){const t=Ed(e,i);ii(e,e.next),ii(t,t.next)}}function xy(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s){if(s=u,u===n){if(r===t.y)return t;if(r===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(n===s)return o;const a=o,c=o.x,l=o.y;let h=1/0,d;t=o;do n>=t.x&&t.x>=c&&n!==t.x&&ir(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)&&(d=Math.abs(r-t.y)/(n-t.x),is(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&yy(o,t)))&&(o=t,h=d)),t=t.next;while(t!==a);return o}function yy(i,e){return $e(i.prev,i,e.prev)<0&&$e(e.next,i,i.next)<0}function _y(i,e,t,n){let r=i;do r.z===null&&(r.z=uc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,wy(r)}function wy(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function uc(i,e,t,n,r){return i=32767*(i-t)*r,e=32767*(e-n)*r,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function My(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ir(i,e,t,n,r,s,o,a){return(r-o)*(e-a)-(i-o)*(s-a)>=0&&(i-o)*(n-a)-(t-o)*(e-a)>=0&&(t-o)*(s-a)-(r-o)*(n-a)>=0}function by(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sy(i,e)&&(is(i,e)&&is(e,i)&&Ey(i,e)&&($e(i.prev,i,e.prev)||$e(i,e.prev,e))||Vo(i,e)&&$e(i.prev,i,i.next)>0&&$e(e.prev,e,e.next)>0)}function $e(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vo(i,e){return i.x===e.x&&i.y===e.y}function Sd(i,e,t,n){const r=js($e(i,e,t)),s=js($e(i,e,n)),o=js($e(t,n,i)),a=js($e(t,n,e));return!!(r!==s&&o!==a||r===0&&Ys(i,t,e)||s===0&&Ys(i,n,e)||o===0&&Ys(t,i,n)||a===0&&Ys(t,e,n))}function Ys(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function js(i){return i>0?1:i<0?-1:0}function Sy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function is(i,e){return $e(i.prev,i,i.next)<0?$e(i,e,i.next)>=0&&$e(i,i.prev,e)>=0:$e(i,e,i.prev)<0||$e(i,i.next,e)<0}function Ey(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ed(i,e){const t=new dc(i.i,i.x,i.y),n=new dc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Gh(i,e,t,n){const r=new dc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function rs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ty(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Kn{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Kn.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];kh(e),Vh(n,e);let o=e.length;t.forEach(kh);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Vh(n,t[c]);const a=hy.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function kh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Wo extends De{constructor(e,t){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Oe(r,3)),this.setAttribute("uv",new Oe(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1;let d=t.depth!==void 0?t.depth:100,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:6,m=t.bevelSize!==void 0?t.bevelSize:f-2,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Ay;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),d=t.amount);let _,S=!1,E,y,R,I;g&&(_=g.getSpacedPoints(h),S=!0,u=!1,E=g.computeFrenetFrames(h,!1),y=new M,R=new M,I=new M),u||(x=0,f=0,m=0,v=0);const D=a.extractPoints(l);let z=D.shape;const H=D.holes;if(!Kn.isClockWise(z)){z=z.reverse();for(let Z=0,$=H.length;Z<$;Z++){const ne=H[Z];Kn.isClockWise(ne)&&(H[Z]=ne.reverse())}}const A=Kn.triangulateShape(z,H),F=z;for(let Z=0,$=H.length;Z<$;Z++){const ne=H[Z];z=z.concat(ne)}function N(Z,$,ne){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().multiplyScalar(ne).add(Z)}const L=z.length,q=A.length;function K(Z,$,ne){let pe,ae,T;const b=Z.x-$.x,V=Z.y-$.y,W=ne.x-Z.x,ce=ne.y-Z.y,fe=b*b+V*V,ze=b*ce-V*W;if(Math.abs(ze)>Number.EPSILON){const Me=Math.sqrt(fe),C=Math.sqrt(W*W+ce*ce),ee=$.x-V/Me,ie=$.y+b/Me,ge=ne.x-ce/C,Y=ne.y+W/C,we=((ge-ee)*ce-(Y-ie)*W)/(b*ce-V*W);pe=ee+b*we-Z.x,ae=ie+V*we-Z.y;const ke=pe*pe+ae*ae;if(ke<=2)return new j(pe,ae);T=Math.sqrt(ke/2)}else{let Me=!1;b>Number.EPSILON?W>Number.EPSILON&&(Me=!0):b<-Number.EPSILON?W<-Number.EPSILON&&(Me=!0):Math.sign(V)===Math.sign(ce)&&(Me=!0),Me?(pe=-V,ae=b,T=Math.sqrt(fe)):(pe=b,ae=V,T=Math.sqrt(fe/2))}return new j(pe/T,ae/T)}const J=[];for(let Z=0,$=F.length,ne=$-1,pe=Z+1;Z<$;Z++,ne++,pe++)ne===$&&(ne=0),pe===$&&(pe=0),J[Z]=K(F[Z],F[ne],F[pe]);const le=[];let se,ye=J.concat();for(let Z=0,$=H.length;Z<$;Z++){const ne=H[Z];se=[];for(let pe=0,ae=ne.length,T=ae-1,b=pe+1;pe<ae;pe++,T++,b++)T===ae&&(T=0),b===ae&&(b=0),se[pe]=K(ne[pe],ne[T],ne[b]);le.push(se),ye=ye.concat(se)}for(let Z=0;Z<x;Z++){const $=Z/x,ne=f*Math.cos($*Math.PI/2),pe=m*Math.sin($*Math.PI/2)+v;for(let ae=0,T=F.length;ae<T;ae++){const b=N(F[ae],J[ae],pe);xe(b.x,b.y,-ne)}for(let ae=0,T=H.length;ae<T;ae++){const b=H[ae];se=le[ae];for(let V=0,W=b.length;V<W;V++){const ce=N(b[V],se[V],pe);xe(ce.x,ce.y,-ne)}}}const _e=m+v;for(let Z=0;Z<L;Z++){const $=u?N(z[Z],ye[Z],_e):z[Z];S?(R.copy(E.normals[0]).multiplyScalar($.x),y.copy(E.binormals[0]).multiplyScalar($.y),I.copy(_[0]).add(R).add(y),xe(I.x,I.y,I.z)):xe($.x,$.y,0)}for(let Z=1;Z<=h;Z++)for(let $=0;$<L;$++){const ne=u?N(z[$],ye[$],_e):z[$];S?(R.copy(E.normals[Z]).multiplyScalar(ne.x),y.copy(E.binormals[Z]).multiplyScalar(ne.y),I.copy(_[Z]).add(R).add(y),xe(I.x,I.y,I.z)):xe(ne.x,ne.y,d/h*Z)}for(let Z=x-1;Z>=0;Z--){const $=Z/x,ne=f*Math.cos($*Math.PI/2),pe=m*Math.sin($*Math.PI/2)+v;for(let ae=0,T=F.length;ae<T;ae++){const b=N(F[ae],J[ae],pe);xe(b.x,b.y,d+ne)}for(let ae=0,T=H.length;ae<T;ae++){const b=H[ae];se=le[ae];for(let V=0,W=b.length;V<W;V++){const ce=N(b[V],se[V],pe);S?xe(ce.x,ce.y+_[h-1].y,_[h-1].x+ne):xe(ce.x,ce.y,d+ne)}}}k(),Ge();function k(){const Z=r.length/3;if(u){let $=0,ne=L*$;for(let pe=0;pe<q;pe++){const ae=A[pe];me(ae[2]+ne,ae[1]+ne,ae[0]+ne)}$=h+x*2,ne=L*$;for(let pe=0;pe<q;pe++){const ae=A[pe];me(ae[0]+ne,ae[1]+ne,ae[2]+ne)}}else{for(let $=0;$<q;$++){const ne=A[$];me(ne[2],ne[1],ne[0])}for(let $=0;$<q;$++){const ne=A[$];me(ne[0]+L*h,ne[1]+L*h,ne[2]+L*h)}}n.addGroup(Z,r.length/3-Z,0)}function Ge(){const Z=r.length/3;let $=0;Re(F,$),$+=F.length;for(let ne=0,pe=H.length;ne<pe;ne++){const ae=H[ne];Re(ae,$),$+=ae.length}n.addGroup(Z,r.length/3-Z,1)}function Re(Z,$){let ne=Z.length;for(;--ne>=0;){const pe=ne;let ae=ne-1;ae<0&&(ae=Z.length-1);for(let T=0,b=h+x*2;T<b;T++){const V=L*T,W=L*(T+1),ce=$+pe+V,fe=$+ae+V,ze=$+ae+W,Me=$+pe+W;Te(ce,fe,ze,Me)}}}function xe(Z,$,ne){c.push(Z),c.push($),c.push(ne)}function me(Z,$,ne){Le(Z),Le($),Le(ne);const pe=r.length/3,ae=p.generateTopUV(n,r,pe-3,pe-2,pe-1);Ce(ae[0]),Ce(ae[1]),Ce(ae[2])}function Te(Z,$,ne,pe){Le(Z),Le($),Le(pe),Le($),Le(ne),Le(pe);const ae=r.length/3,T=p.generateSideWallUV(n,r,ae-6,ae-3,ae-2,ae-1);Ce(T[0]),Ce(T[1]),Ce(T[3]),Ce(T[1]),Ce(T[2]),Ce(T[3])}function Le(Z){r.push(c[Z*3+0]),r.push(c[Z*3+1]),r.push(c[Z*3+2])}function Ce(Z){s.push(Z.x),s.push(Z.y)}}}toJSON(){const e=De.prototype.toJSON.call(this),t=this.parameters.shapes,n=this.parameters.options;return Ly(t,n,e)}}const Ay={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new j(s,o),new j(a,c),new j(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[r*3],f=e[r*3+1],m=e[r*3+2],v=e[s*3],x=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<.01?[new j(o,1-c),new j(l,1-d),new j(u,1-m),new j(v,1-g)]:[new j(a,1-c),new j(h,1-d),new j(f,1-m),new j(x,1-g)]}};function Ly(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Cy extends ly{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}}class Ry extends De{constructor(e,t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(s,3)),this.setAttribute("uv",new Oe(o,2));function l(h){const d=r.length/3,u=h.extractPoints(t);let f=u.shape;const m=u.holes;Kn.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=m.length;x<g;x++){const p=m[x];Kn.isClockWise(p)===!0&&(m[x]=p.reverse())}const v=Kn.triangulateShape(f,m);for(let x=0,g=m.length;x<g;x++){const p=m[x];f=f.concat(p)}for(let x=0,g=f.length;x<g;x++){const p=f[x];r.push(p.x,p.y,0),s.push(0,0,1),o.push(p.x,p.y)}for(let x=0,g=v.length;x<g;x++){const p=v[x],_=p[0]+d,S=p[1]+d,E=p[2]+d;n.push(_,S,E),c+=3}}}toJSON(){const e=De.prototype.toJSON.call(this),t=this.parameters.shapes;return Py(t,e)}}function Py(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Td extends De{constructor(e=1,t=8,n=6,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new M,u=new M,f=[],m=[],v=[],x=[];for(let g=0;g<=n;g++){const p=[],_=g/n;let S=0;g==0&&o==0?S=.5/t:g==n&&c==Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){const y=E/t;d.x=-e*Math.cos(r+y*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(r+y*s)*Math.sin(o+_*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),x.push(y+S,1-_),p.push(l++)}h.push(p)}for(let g=0;g<n;g++)for(let p=0;p<t;p++){const _=h[g][p+1],S=h[g][p],E=h[g+1][p],y=h[g+1][p+1];(g!==0||o>0)&&f.push(_,S,y),(g!==n-1||c<Math.PI)&&f.push(S,E,y)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(x,2))}}class mr extends De{constructor(e=1,t=.4,n=8,r=6,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new M,d=new M,u=new M;for(let f=0;f<=n;f++)for(let m=0;m<=r;m++){const v=m/r*s,x=f/n*Math.PI*2;d.x=(e+t*Math.cos(x))*Math.cos(v),d.y=(e+t*Math.cos(x))*Math.sin(v),d.z=t*Math.sin(x),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=r;m++){const v=(r+1)*f+m-1,x=(r+1)*(f-1)+m-1,g=(r+1)*(f-1)+m,p=(r+1)*f+m;o.push(v,x,p),o.push(x,g,p)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}}class Iy extends gt{constructor(e){super(),this.type="ShadowMaterial",this.color=new he(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}}Iy.prototype.isShadowMaterial=!0;class qo extends Ht{constructor(e){super(e),this.type="RawShaderMaterial"}}qo.prototype.isRawShaderMaterial=!0;class br extends gt{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this}}br.prototype.isMeshStandardMaterial=!0;class Dy extends br{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=Bt(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new he).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this}}Dy.prototype.isMeshPhysicalMaterial=!0;class Fy extends gt{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new he(16777215),this.specular=new he(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}Fy.prototype.isMeshPhongMaterial=!0;class Ny extends gt{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new he(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}Ny.prototype.isMeshToonMaterial=!0;class zy extends gt{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}zy.prototype.isMeshNormalMaterial=!0;class By extends gt{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}By.prototype.isMeshLambertMaterial=!0;class Oy extends gt{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new he(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}Oy.prototype.isMeshMatcapMaterial=!0;class Uy extends ps{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}Uy.prototype.isLineDashedMaterial=!0;const Je={arraySlice:function(i,e,t){return Je.isTypedArray(i)?new i.constructor(i.subarray(e,t!==void 0?t:i.length)):i.slice(e,t)},convertArray:function(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)},isTypedArray:function(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)},getKeyframeOrder:function(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n},sortedArray:function(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r},flattenJSON:function(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)},subclip:function(i,e,t,n,r=30){const s=i.clone();s.name=e;const o=[];for(let c=0;c<s.tracks.length;++c){const l=s.tracks[c],h=l.getValueSize(),d=[],u=[];for(let f=0;f<l.times.length;++f){const m=l.times[f]*r;if(!(m<t||m>=n)){d.push(l.times[f]);for(let v=0;v<h;++v)u.push(l.values[f*h+v])}}d.length!==0&&(l.times=Je.convertArray(d,l.times.constructor),l.values=Je.convertArray(u,l.values.constructor),o.push(l))}s.tracks=o;let a=1/0;for(let c=0;c<s.tracks.length;++c)a>s.tracks[c].times[0]&&(a=s.tracks[c].times[0]);for(let c=0;c<s.tracks.length;++c)s.tracks[c].shift(-1*a);return s.resetDuration(),s},makeClipAdditive:function(i,e=0,t=i,n=30){n<=0&&(n=30);const r=t.tracks.length,s=e/n;for(let o=0;o<r;++o){const a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;const l=i.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===c});if(l===void 0)continue;let h=0;const d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0;const f=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);const m=a.times.length-1;let v;if(s<=a.times[0]){const g=h,p=d-h;v=Je.arraySlice(a.values,g,p)}else if(s>=a.times[m]){const g=m*d+h,p=g+d-h;v=Je.arraySlice(a.values,g,p)}else{const g=a.createInterpolant(),p=h,_=d-h;g.evaluate(s),v=Je.arraySlice(g.resultBuffer,p,_)}c==="quaternion"&&new mt().fromArray(v).normalize().conjugate().toArray(v);const x=l.times.length;for(let g=0;g<x;++g){const p=g*f+u;if(c==="quaternion")mt.multiplyQuaternionsFlat(l.values,p,v,0,l.values,p);else{const _=f-u*2;for(let S=0;S<_;++S)l.values[p+S]-=v[S]}}}return i.blendMode=ju,i}};class ri{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,s)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,r);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,r);if(r===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,s,e)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}ri.prototype.beforeStart_=ri.prototype.copySampleValue_;ri.prototype.afterEnd_=ri.prototype.copySampleValue_;class Hy extends ri{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:er,endingEnd:er}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tr:s=e,a=2*t-n;break;case Mo:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tr:o=e,c=2*n-t;break;case Mo:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(r-t),v=m*m,x=v*m,g=-u*x+2*u*v-u*m,p=(1+u)*x+(-1.5-2*u)*v+(-.5+u)*m+1,_=(-1-f)*x+(1.5+f)*v+.5*m,S=f*x-f*v;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+p*o[l+E]+_*o[c+E]+S*o[d+E];return s}}class Ad extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}}class Gy extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Je.convertArray(t,this.TimeBufferType),this.values=Je.convertArray(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Je.convertArray(e.times,Array),values:Je.convertArray(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hy(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=Je.arraySlice(n,s,o),this.values=Je.arraySlice(this.values,s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Je.isTypedArray(r))for(let a=0,c=r.length;a!==c;++a){const l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=Je.arraySlice(this.times),t=Je.arraySlice(this.values),n=this.getValueSize(),r=this.getInterpolation()===la,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{const d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const v=t[d+m];if(v!==t[u+m]||v!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=Je.arraySlice(e,0,o),this.values=Je.arraySlice(t,0,o*n)):(this.times=e,this.values=t),this}clone(){const e=Je.arraySlice(this.times,0),t=Je.arraySlice(this.values,0),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=wo;class Sr extends Mn{}Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=_o;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ld extends Mn{}Ld.prototype.ValueTypeName="color";class bo extends Mn{}bo.prototype.ValueTypeName="number";class ky extends ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t);let l=e*a;for(let h=l+a;l!==h;l+=4)mt.slerpFlat(s,0,o,l-a,o,l,c);return s}}class ms extends Mn{InterpolantFactoryMethodLinear(e){return new ky(this.times,this.values,this.getValueSize(),e)}}ms.prototype.ValueTypeName="quaternion";ms.prototype.DefaultInterpolation=wo;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Er extends Mn{}Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=_o;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends Mn{}So.prototype.ValueTypeName="vector";class Wh{constructor(e,t=-1,n,r=Ic){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=rn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Wy(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Mn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=Je.getKeyframeOrder(c);c=Je.sortedArray(c,1,h),l=Je.sortedArray(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new bo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const d=h[1];let u=r[d];u||(r[d]=u=[]),u.push(l)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,v){if(f.length!==0){const x=[],g=[];Je.flattenJSON(f,x,g,m),x.length!==0&&v.push(new d(u,x,g))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let v=0;v<u[m].morphTargets.length;v++)f[u[m].morphTargets[v]]=-1;for(const v in f){const x=[],g=[];for(let p=0;p!==u[m].morphTargets.length;++p){const _=u[m];x.push(_.time),g.push(_.morphTarget===v?1:0)}r.push(new bo(".morphTargetInfluence["+v+"]",x,g))}c=f.length*o}else{const f=".bones["+t[d].name+"]";n(So,f+".position",u,"pos",r),n(ms,f+".quaternion",u,"rot",r),n(So,f+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Vy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bo;case"vector":case"vector2":case"vector3":case"vector4":return So;case"color":return Ld;case"quaternion":return ms;case"bool":case"boolean":return Sr;case"string":return Er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Vy(i.type);if(i.times===void 0){const t=[],n=[];Je.flattenJSON(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const gr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class qy{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const Xy=new qy;class ci{constructor(e){this.manager=e!==void 0?e:Xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const tn={};class Yy extends ci{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=gr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;if(tn[e]!==void 0){tn[e].push({onLoad:t,onProgress:n,onError:r});return}const a=/^data:(.*?)(;base64)?,(.*)$/,c=e.match(a);let l;if(c){const h=c[1],d=!!c[2];let u=c[3];u=decodeURIComponent(u),d&&(u=atob(u));try{let f;const m=(this.responseType||"").toLowerCase();switch(m){case"arraybuffer":case"blob":const v=new Uint8Array(u.length);for(let g=0;g<u.length;g++)v[g]=u.charCodeAt(g);m==="blob"?f=new Blob([v.buffer],{type:h}):f=v.buffer;break;case"document":f=new DOMParser().parseFromString(u,h);break;case"json":f=JSON.parse(u);break;default:f=u;break}setTimeout(function(){t&&t(f),s.manager.itemEnd(e)},0)}catch(f){setTimeout(function(){r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)},0)}}else{tn[e]=[],tn[e].push({onLoad:t,onProgress:n,onError:r}),l=new XMLHttpRequest,l.open("GET",e,!0),l.addEventListener("load",function(h){const d=this.response,u=tn[e];if(delete tn[e],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),gr.add(e,d);for(let f=0,m=u.length;f<m;f++){const v=u[f];v.onLoad&&v.onLoad(d)}s.manager.itemEnd(e)}else{for(let f=0,m=u.length;f<m;f++){const v=u[f];v.onError&&v.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)}},!1),l.addEventListener("progress",function(h){const d=tn[e];for(let u=0,f=d.length;u<f;u++){const m=d[u];m.onProgress&&m.onProgress(h)}},!1),l.addEventListener("error",function(h){const d=tn[e];delete tn[e];for(let u=0,f=d.length;u<f;u++){const m=d[u];m.onError&&m.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),l.addEventListener("abort",function(h){const d=tn[e];delete tn[e];for(let u=0,f=d.length;u<f;u++){const m=d[u];m.onError&&m.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),this.responseType!==void 0&&(l.responseType=this.responseType),this.withCredentials!==void 0&&(l.withCredentials=this.withCredentials),l.overrideMimeType&&l.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(const h in this.requestHeader)l.setRequestHeader(h,this.requestHeader[h]);l.send(null)}return s.manager.itemStart(e),l}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Cd extends ci{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=gr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=document.createElementNS("http://www.w3.org/1999/xhtml","img");function c(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1),gr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class jy extends ci{constructor(e){super(e)}load(e,t,n,r){const s=new Ho,o=new Cd(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(h){s.images[l]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,r)}for(let l=0;l<e.length;++l)c(l);return s}}class Zy extends ci{constructor(e){super(e)}load(e,t,n,r){const s=new Mt,o=new Cd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a;const c=e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0;s.format=c?Mi:Ut,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Zt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],u=n[r+1]-h,f=(o-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new j:new M);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new M,r=[],s=[],o=[],a=new M,c=new de;for(let f=0;f<=e;f++){const m=f/e;r[f]=this.getTangentAt(m,new M),r[f].normalize()}s[0]=new M,o[0]=new M;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Bt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Bt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xo extends Zt{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const n=t||new j,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}Xo.prototype.isEllipseCurve=!0;class Rd extends Xo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.type="ArcCurve"}}Rd.prototype.isArcCurve=!0;function Yc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,r(o,a,u,f)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Zs=new M,Ha=new Yc,Ga=new Yc,ka=new Yc;class cr extends Zt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Zs.subVectors(r[0],r[1]).add(r[0]),l=Zs);const d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Zs.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),Ha.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,v,x),Ga.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,v,x),ka.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,v,x)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ga.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),ka.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ha.calc(c),Ga.calc(c),ka.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new M().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}cr.prototype.isCatmullRomCurve3=!0;function qh(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Jy(i,e){const t=1-i;return t*t*e}function $y(i,e){return 2*(1-i)*i*e}function Qy(i,e){return i*i*e}function $r(i,e,t,n){return Jy(i,e)+$y(i,t)+Qy(i,n)}function Ky(i,e){const t=1-i;return t*t*t*e}function e_(i,e){const t=1-i;return 3*t*t*i*e}function t_(i,e){return 3*(1-i)*i*i*e}function n_(i,e){return i*i*i*e}function Qr(i,e,t,n,r){return Ky(i,e)+e_(i,t)+t_(i,n)+n_(i,r)}class jc extends Zt{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,r.x,s.x,o.x,a.x),Qr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}jc.prototype.isCubicBezierCurve=!0;class Pd extends Zt{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,r.x,s.x,o.x,a.x),Qr(e,r.y,s.y,o.y,a.y),Qr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Pd.prototype.isCubicBezierCurve3=!0;class Yo extends Zt{constructor(e=new j,t=new j){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new j){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new j;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Yo.prototype.isLineCurve=!0;class i_ extends Zt{constructor(e=new M,t=new M){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new M){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zc extends Zt{constructor(e=new j,t=new j,n=new j){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($r(e,r.x,s.x,o.x),$r(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Zc.prototype.isQuadraticBezierCurve=!0;class jo extends Zt{constructor(e=new M,t=new M,n=new M){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($r(e,r.x,s.x,o.x),$r(e,r.y,s.y,o.y),$r(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}jo.prototype.isQuadraticBezierCurve3=!0;class Tr extends Zt{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new j){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(qh(a,c.x,l.x,h.x,d.x),qh(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new j().fromArray(r))}return this}}Tr.prototype.isSplineCurve=!0;var r_=Object.freeze({__proto__:null,ArcCurve:Rd,CatmullRomCurve3:cr,CubicBezierCurve:jc,CubicBezierCurve3:Pd,EllipseCurve:Xo,LineCurve:Yo,LineCurve3:i_,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:jo,SplineCurve:Tr});class s_ extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new Yo(t,e))}getPoint(e){const t=e*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=t){const s=n[r]-t,o=this.curves[r],a=o.getLength(),c=a===0?0:1-s/a;return o.getPointAt(c)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o&&o.isEllipseCurve?e*2:o&&(o.isLineCurve||o.isLineCurve3)?1:o&&o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new r_[r.type]().fromJSON(r))}return this}}class fc extends s_{constructor(e){super(),this.type="Path",this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yo(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Zc(this.currentPoint.clone(),new j(e,t),new j(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new jc(this.currentPoint.clone(),new j(e,t),new j(n,r),new j(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Tr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new Xo(e,t,n,r,s,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Jc extends fc{constructor(e){super(e),this.uuid=rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new fc().fromJSON(r))}return this}}class wn extends Ue{constructor(e,t=1){super(),this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}wn.prototype.isLight=!0;class o_ extends wn{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(Ue.DefaultUp),this.updateMatrix(),this.groundColor=new he(t)}copy(e){return wn.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}o_.prototype.isHemisphereLight=!0;const Xh=new de,Yh=new M,jh=new M;class $c{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yh),jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jh),t.updateMatrixWorld(),Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Id extends $c{constructor(){super(new At(50,1,.5,500)),this.focus=1}updateMatrices(e){const t=this.camera,n=cc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}Id.prototype.isSpotLightShadow=!0;class a_ extends wn{constructor(e,t,n=0,r=Math.PI/3,s=0,o=1){super(e,t),this.type="SpotLight",this.position.copy(Ue.DefaultUp),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.shadow=new Id}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}a_.prototype.isSpotLight=!0;const Zh=new de,Hr=new M,Va=new M;class Dd extends $c{constructor(){super(new At(90,1,.5,500)),this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hr),Va.copy(n.position),Va.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Va),n.updateMatrixWorld(),r.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}}Dd.prototype.isPointLightShadow=!0;class c_ extends wn{constructor(e,t,n=0,r=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Dd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}c_.prototype.isPointLight=!0;class Zo extends Bc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}Zo.prototype.isOrthographicCamera=!0;class Fd extends $c{constructor(){super(new Zo(-5,5,5,-5,.5,500))}}Fd.prototype.isDirectionalLightShadow=!0;class Nd extends wn{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Ue.DefaultUp),this.updateMatrix(),this.target=new Ue,this.shadow=new Fd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}Nd.prototype.isDirectionalLight=!0;class l_ extends wn{constructor(e,t){super(e,t),this.type="AmbientLight"}}l_.prototype.isAmbientLight=!0;class h_ extends wn{constructor(e,t,n=10,r=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=r}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}h_.prototype.isRectAreaLight=!0;class zd{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new M)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*r),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*r)),t.addScaledVector(o[5],1.092548*(r*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*r),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*r),t.addScaledVector(o[5],2*.429043*r*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){const n=e.x,r=e.y,s=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-r*r)}}zd.prototype.isSphericalHarmonics3=!0;class Qc extends wn{constructor(e=new zd,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}Qc.prototype.isLightProbe=!0;class u_{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}}class Kc extends De{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){const e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}Kc.prototype.isInstancedBufferGeometry=!0;class Pn extends Ie{constructor(e,t,n,r){typeof n=="number"&&(r=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=r||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}Pn.prototype.isInstancedBufferAttribute=!0;class d_ extends ci{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=gr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){gr.add(e,c),t&&t(c),s.manager.itemEnd(e)}).catch(function(c){r&&r(c),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}}d_.prototype.isImageBitmapLoader=!0;let Js;const f_={getContext:function(){return Js===void 0&&(Js=new(window.AudioContext||window.webkitAudioContext)),Js},setContext:function(i){Js=i}};class p_ extends ci{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Yy(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{const c=a.slice(0);f_.getContext().decodeAudioData(c,function(h){t(h)})}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},n,r)}}class m_ extends Qc{constructor(e,t,n=1){super(void 0,n);const r=new he().set(e),s=new he().set(t),o=new M(r.r,r.g,r.b),a=new M(s.r,s.g,s.b),c=Math.sqrt(Math.PI),l=c*Math.sqrt(.75);this.sh.coefficients[0].copy(o).add(a).multiplyScalar(c),this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(l)}}m_.prototype.isHemisphereLightProbe=!0;class g_ extends Qc{constructor(e,t=1){super(void 0,t);const n=new he().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}g_.prototype.isAmbientLightProbe=!0;class v_ extends Ue{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}class x_{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,r=this.valueSize,s=e*r+r;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=t*this._origIndex;this._mixBufferRegion(n,r,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,r);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){mt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){const o=this._workIndex*s;mt.multiplyQuaternionsFlat(e,o,e,t,e,n),mt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){const o=1-r;for(let a=0;a!==s;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*r}}}const el="\\[\\]\\.:\\/",y_=new RegExp("["+el+"]","g"),tl="[^"+el+"]",__="[^"+el.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",tl),M_=/(WCOD+)?/.source.replace("WCOD",__),b_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tl),S_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tl),E_=new RegExp("^"+w_+M_+b_+S_+"$"),T_=["material","materials","bones"];class A_{constructor(e,t,n){const r=n||We.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class We{constructor(e,t,n){this.path=t,this.parsedPath=n||We.parseTrackName(t),this.node=We.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new We.Composite(e,t,n):new We(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y_,"")}static parseTrackName(e){const t=E_.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);T_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.node[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=We.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[r];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}We.Composite=A_;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class L_{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;const s=t.tracks,o=s.length,a=new Array(o),c={endingStart:er,endingEnd:er};for(let l=0;l!==o;++l){const h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ym,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const r=this._mixer,s=r.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const c=(e-s)*n;if(c<0||n===0)return;this._startTime=null,t=n*c}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case ju:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Ic:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let r=this.time+e,s=this._loopCount;const o=n===_m;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===xm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){const a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){const r=this._interpolantSettings;n?(r.endingStart=tr,r.endingEnd=tr):(e?r.endingStart=this.zeroSlopeAtStart?tr:er:r.endingStart=Mo,t?r.endingEnd=this.zeroSlopeAtEnd?tr:er:r.endingEnd=Mo)}_scheduleFading(e,t,n){const r=this._mixer,s=r.time;let o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}}class C_ extends Ai{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==s;++d){const u=r[d],f=u.name;let m=h[f];if(m!==void 0)o[d]=m;else{if(m=o[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}const v=t&&t._propertyBindings[d].binding.parsedPath;m=new x_(We.create(n,f,v),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),o[d]=m}a[d].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const r=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const r=this._bindingsByRootAndName,s=this._bindings;let o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Ad(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const r=t||this._root,s=r.uuid;let o=typeof e=="string"?Wh.findByName(r,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ic),c!==void 0){const d=c.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new L_(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,r=n.uuid,s=typeof e=="string"?Wh.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(r,e,s,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}C_.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class R_ extends ai{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}R_.prototype.isInstancedInterleavedBuffer=!0;class P_ extends Ue{constructor(e){super(),this.material=e,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}}P_.prototype.isImmediateRenderObject=!0;const Vn=new M,$s=new de,Wa=new de;class I_ extends qc{constructor(e){const t=Bd(e),n=new De,r=[],s=[],o=new he(0,0,1),a=new he(0,1,0);for(let l=0;l<t.length;l++){const h=t[l];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),s.push(o.r,o.g,o.b),s.push(a.r,a.g,a.b))}n.setAttribute("position",new Oe(r,3)),n.setAttribute("color",new Oe(s,3));const c=new ps({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,c),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,r=n.getAttribute("position");Wa.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){const a=t[s];a.parent&&a.parent.isBone&&($s.multiplyMatrices(Wa,a.matrixWorld),Vn.setFromMatrixPosition($s),r.setXYZ(o,Vn.x,Vn.y,Vn.z),$s.multiplyMatrices(Wa,a.parent.matrixWorld),Vn.setFromMatrixPosition($s),r.setXYZ(o+1,Vn.x,Vn.y,Vn.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}}function Bd(i){const e=[];i&&i.isBone&&e.push(i);for(let t=0;t<i.children.length;t++)e.push.apply(e,Bd(i.children[t]));return e}class D_ extends qc{constructor(e=10,t=10,n=4473924,r=8947848){n=new he(n),r=new he(r);const s=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,f=0,m=-a;u<=t;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);const v=u===s?n:r;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}const h=new De;h.setAttribute("position",new Oe(c,3)),h.setAttribute("color",new Oe(l,3));const d=new ps({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}}const F_=new Float32Array(1);new Int32Array(F_.buffer);const lr=4,ei=8,dn=Math.pow(2,ei),Od=[.125,.215,.35,.446,.526,.582],Ud=ei-lr+1+Od.length,Yi=20,vn={[Dt]:0,[Ti]:1,[Fc]:2,[Ju]:3,[$u]:4,[Qu]:5,[Dc]:6},vi=new Nc({side:lt,depthWrite:!1,depthTest:!1}),N_=new Qe(new zc,vi),qa=new Zo,{_lodPlanes:Gr,_sizeLods:Jh,_sigmas:Qs}=O_(),$h=new he;let Xa=null;const xi=(1+Math.sqrt(5))/2,ji=1/xi,Qh=[new M(1,1,1),new M(-1,1,1),new M(1,1,-1),new M(-1,1,-1),new M(0,xi,ji),new M(0,xi,-ji),new M(ji,0,xi),new M(-ji,0,xi),new M(xi,ji,0),new M(-xi,ji,0)];function Kh(i){const e=Math.max(i.r,i.g,i.b),t=Math.min(Math.max(Math.ceil(Math.log2(e)),-128),127);return i.multiplyScalar(Math.pow(2,-t)),(t+128)/255}class z_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._blurMaterial=U_(Yi),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Xa=this._renderer.getRenderTarget();const s=this._allocateTargets();return this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e){return this._fromTexture(e)}fromCubemap(e){return this._fromTexture(e)}compileCubemapShader(){this._cubemapShader===null&&(this._cubemapShader=nu(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){this._equirectShader===null&&(this._equirectShader=tu(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),this._cubemapShader!==null&&this._cubemapShader.dispose(),this._equirectShader!==null&&this._equirectShader.dispose();for(let e=0;e<Gr.length;e++)Gr[e].dispose()}_cleanup(e){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(Xa),e.scissorTest=!1,Ks(e,0,0,e.width,e.height)}_fromTexture(e){Xa=this._renderer.getRenderTarget();const t=this._allocateTargets(e);return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(e){const t={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:us,format:Np,encoding:B_(e)?e.encoding:Fc,depthBuffer:!1},n=eu(t);return n.depthBuffer=!e,this._pingPongRenderTarget=eu(t),n}_compileMaterial(e){const t=new Qe(Gr[0],e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,n,r){const a=new At(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.outputEncoding,f=h.toneMapping;h.getClearColor($h),h.toneMapping=or,h.outputEncoding=Dt,h.autoClear=!1;let m=!1;const v=e.background;if(v){if(v.isColor){vi.color.copy(v).convertSRGBToLinear(),e.background=null;const x=Kh(vi.color);vi.opacity=x,m=!0}}else{vi.color.copy($h).convertSRGBToLinear();const x=Kh(vi.color);vi.opacity=x,m=!0}for(let x=0;x<6;x++){const g=x%3;g==0?(a.up.set(0,c[x],0),a.lookAt(l[x],0,0)):g==1?(a.up.set(0,0,c[x]),a.lookAt(0,l[x],0)):(a.up.set(0,c[x],0),a.lookAt(0,0,l[x])),Ks(r,g*dn,x>2?dn:0,dn,dn),h.setRenderTarget(r),m&&h.render(N_,a),h.render(e,a)}h.toneMapping=f,h.outputEncoding=u,h.autoClear=d}_textureToCubeUV(e,t){const n=this._renderer;e.isCubeTexture?this._cubemapShader==null&&(this._cubemapShader=nu()):this._equirectShader==null&&(this._equirectShader=tu());const r=e.isCubeTexture?this._cubemapShader:this._equirectShader,s=new Qe(Gr[0],r),o=r.uniforms;o.envMap.value=e,e.isCubeTexture||o.texelSize.value.set(1/e.image.width,1/e.image.height),o.inputEncoding.value=vn[e.encoding],o.outputEncoding.value=vn[t.texture.encoding],Ks(t,0,0,3*dn,2*dn),n.setRenderTarget(t),n.render(s,qa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<Ud;r++){const s=Math.sqrt(Qs[r]*Qs[r]-Qs[r-1]*Qs[r-1]),o=Qh[(r-1)%Qh.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Qe(Gr[r],l),u=l.uniforms,f=Jh[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),v=s/m,x=isFinite(s)?1+Math.floor(h*v):Yi;x>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Yi}`);const g=[];let p=0;for(let y=0;y<Yi;++y){const R=y/v,I=Math.exp(-R*R/2);g.push(I),y==0?p+=I:y<x&&(p+=2*I)}for(let y=0;y<g.length;y++)g[y]=g[y]/p;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a),u.dTheta.value=m,u.mipInt.value=ei-n,u.inputEncoding.value=vn[e.texture.encoding],u.outputEncoding.value=vn[e.texture.encoding];const _=Jh[r],S=3*Math.max(0,dn-2*_),E=(r===0?0:2*dn)+2*_*(r>ei-lr?r-ei+lr:0);Ks(t,S,E,3*_,2*_),c.setRenderTarget(t),c.render(d,qa)}}function B_(i){return i===void 0||i.type!==us?!1:i.encoding===Dt||i.encoding===Ti||i.encoding===Dc}function O_(){const i=[],e=[],t=[];let n=ei;for(let r=0;r<Ud;r++){const s=Math.pow(2,n);e.push(s);let o=1/s;r>ei-lr?o=Od[r-ei+lr-1]:r==0&&(o=0),t.push(o);const a=1/(s-1),c=-a/2,l=1+a/2,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,m=2,v=1,x=new Float32Array(f*u*d),g=new Float32Array(m*u*d),p=new Float32Array(v*u*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,y=S>2?0:-1,R=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];x.set(R,f*u*S),g.set(h,m*u*S);const I=[S,S,S,S,S,S];p.set(I,v*u*S)}const _=new De;_.setAttribute("position",new Ie(x,f)),_.setAttribute("uv",new Ie(g,m)),_.setAttribute("faceIndex",new Ie(p,v)),i.push(_),n>lr&&n--}return{_lodPlanes:i,_sizeLods:e,_sigmas:t}}function eu(i){const e=new yn(3*dn,3*dn,i);return e.texture.mapping=Oo,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function Ks(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function U_(i){const e=new Float32Array(i),t=new M(0,1,0);return new qo({name:"SphericalGaussianBlur",defines:{n:i},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t},inputEncoding:{value:vn[Dt]},outputEncoding:{value:vn[Dt]}},vertexShader:nl(),fragmentShader:`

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

			${il()}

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function tu(){const i=new j(1,1);return new qo({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:i},inputEncoding:{value:vn[Dt]},outputEncoding:{value:vn[Dt]}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform vec2 texelSize;

			${il()}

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function nu(){return new qo({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:vn[Dt]},outputEncoding:{value:vn[Dt]}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			${il()}

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;
				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function nl(){return`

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
	`}function il(){return`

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
	`}Zt.create=function(i,e){return console.log("THREE.Curve.create() has been deprecated"),i.prototype=Object.create(Zt.prototype),i.prototype.constructor=i,i.prototype.getPoint=e,i};fc.prototype.fromPoints=function(i){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(i)};D_.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};I_.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};ci.prototype.extractUrlBase=function(i){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),u_.extractUrlBase(i)};ci.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};kt.prototype.center=function(i){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(i)};kt.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};kt.prototype.isIntersectionBox=function(i){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};kt.prototype.isIntersectionSphere=function(i){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(i)};kt.prototype.size=function(i){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(i)};Li.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Go.prototype.setFromMatrix=function(i){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(i)};_t.prototype.flattenToArrayOffset=function(i,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(i,e)};_t.prototype.multiplyVector3=function(i){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),i.applyMatrix3(this)};_t.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};_t.prototype.applyToBufferAttribute=function(i){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),i.applyMatrix3(this)};_t.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};_t.prototype.getInverse=function(i){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(i).invert()};de.prototype.extractPosition=function(i){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(i)};de.prototype.flattenToArrayOffset=function(i,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(i,e)};de.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new M().setFromMatrixColumn(this,3)};de.prototype.setRotationFromQuaternion=function(i){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(i)};de.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};de.prototype.multiplyVector3=function(i){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};de.prototype.multiplyVector4=function(i){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};de.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};de.prototype.rotateAxis=function(i){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),i.transformDirection(this)};de.prototype.crossVector=function(i){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};de.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};de.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};de.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};de.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};de.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};de.prototype.applyToBufferAttribute=function(i){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};de.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};de.prototype.makeFrustum=function(i,e,t,n,r,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(i,e,n,t,r,s)};de.prototype.getInverse=function(i){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(i).invert()};pn.prototype.isIntersectionLine=function(i){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(i)};mt.prototype.multiplyVector3=function(i){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),i.applyQuaternion(this)};mt.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};wr.prototype.isIntersectionBox=function(i){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};wr.prototype.isIntersectionPlane=function(i){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(i)};wr.prototype.isIntersectionSphere=function(i){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(i)};ot.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};ot.prototype.barycoordFromPoint=function(i,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(i,e)};ot.prototype.midpoint=function(i){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(i)};ot.prototypenormal=function(i){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(i)};ot.prototype.plane=function(i){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(i)};ot.barycoordFromPoint=function(i,e,t,n,r){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),ot.getBarycoord(i,e,t,n,r)};ot.normal=function(i,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),ot.getNormal(i,e,t,n)};Jc.prototype.extractAllPoints=function(i){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(i)};Jc.prototype.extrude=function(i){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new Wo(this,i)};Jc.prototype.makeGeometry=function(i){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new Ry(this,i)};j.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};j.prototype.distanceToManhattan=function(i){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(i)};j.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};M.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};M.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};M.prototype.getPositionFromMatrix=function(i){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(i)};M.prototype.getScaleFromMatrix=function(i){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(i)};M.prototype.getColumnFromMatrix=function(i,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,i)};M.prototype.applyProjection=function(i){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(i)};M.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};M.prototype.distanceToManhattan=function(i){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(i)};M.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};qe.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};qe.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Ue.prototype.getChildByName=function(i){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(i)};Ue.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};Ue.prototype.translate=function(i,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,i)};Ue.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};Ue.prototype.applyMatrix=function(i){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(i)};Object.defineProperties(Ue.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(i){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=i}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});Qe.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(Qe.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),Zu},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});Gc.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};At.prototype.setLens=function(i,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(i)};Object.defineProperties(wn.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(i){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=i}},shadowCameraLeft:{set:function(i){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=i}},shadowCameraRight:{set:function(i){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=i}},shadowCameraTop:{set:function(i){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=i}},shadowCameraBottom:{set:function(i){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=i}},shadowCameraNear:{set:function(i){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=i}},shadowCameraFar:{set:function(i){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=i}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(i){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=i}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(i){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=i}},shadowMapHeight:{set:function(i){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=i}}});Object.defineProperties(Ie.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===Si},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(Si)}}});Ie.prototype.setDynamic=function(i){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(i===!0?Si:ts),this};Ie.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},Ie.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};De.prototype.addIndex=function(i){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(i)};De.prototype.addAttribute=function(i,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(i,new Ie(arguments[1],arguments[2]))):i==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(i,e)};De.prototype.addDrawCall=function(i,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(i,e)};De.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};De.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};De.prototype.removeAttribute=function(i){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(i)};De.prototype.applyMatrix=function(i){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(i)};Object.defineProperties(De.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});ai.prototype.setDynamic=function(i){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(i===!0?Si:ts),this};ai.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Wo.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};Wo.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};Wo.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};fs.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Object.defineProperties(gt.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new he}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(i){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=i===Vu}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(i){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=i}}});Object.defineProperties(Ht.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(i){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=i}}});Xe.prototype.clearTarget=function(i,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(i),this.clear(e,t,n)};Xe.prototype.animate=function(i){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(i)};Xe.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};Xe.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};Xe.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};Xe.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};Xe.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};Xe.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};Xe.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};Xe.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};Xe.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};Xe.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};Xe.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};Xe.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};Xe.prototype.enableScissorTest=function(i){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(i)};Xe.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};Xe.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};Xe.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};Xe.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};Xe.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};Xe.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};Xe.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};Xe.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};Xe.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};Xe.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(Xe.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(i){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=i}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(i){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=i}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(i){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=i===!0?Ti:Dt}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(vd.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(yn.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(i){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=i}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(i){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=i}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(i){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=i}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(i){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=i}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(i){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=i}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(i){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=i}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(i){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=i}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(i){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=i}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(i){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=i}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(i){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=i}}});v_.prototype.load=function(i){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return new p_().load(i,function(n){e.setBuffer(n)}),this};Oc.prototype.updateCubeMap=function(i,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(i,e)};Oc.prototype.clear=function(i,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(i,e,t,n)};_r.crossOrigin=void 0;_r.loadTexture=function(i,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const r=new Zy;r.setCrossOrigin(this.crossOrigin);const s=r.load(i,t,void 0,n);return e&&(s.mapping=e),s};_r.loadTextureCube=function(i,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const r=new jy;r.setCrossOrigin(this.crossOrigin);const s=r.load(i,t,void 0,n);return e&&(s.mapping=e),s};_r.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};_r.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ku}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ku);const He=Math.PI*2,Ke=[-1,1],P=(i=0,e=0,t=0)=>new M(i,e,t),_n=(i,{x:e,y:t,z:n})=>P(i*e,t,n);function H_(i,e){const t=Math.sqrt(1-i*i);return P(t*Math.cos(e),i,t*Math.sin(e))}const Ze=(i,e,t)=>Math.max(e,Math.min(t,i)),ue=(i,e,t)=>i+(e-i)*t,sn=i=>{const e=Ze(i,0,1);return e*e*(3-2*e)},X=(i,e,t)=>sn((t-i)/(e-i)),ve=(i,e)=>Math.exp(-((i/e)**2)),yt=(i,e)=>1-Math.exp(-e*i),G_=i=>Object.fromEntries(Object.entries(i).flatMap(([e,t])=>t?[[e,""]]:[])),Hd=matchMedia("(prefers-reduced-motion: reduce)").matches,iu=(i,e,t)=>[ue(i[0],e[0],t),ue(i[1],e[1],t),ue(i[2],e[2],t)];function Gd(i){const{h:e,s:t,l:n}=new he(i).getHSL({h:0,s:0,l:0});return{hue:e>.75?e-1:e,sat:t,light:n}}const wt=(i,e,t)=>({hue:ue(i.hue,e.hue,t),sat:ue(i.sat,e.sat,t),light:ue(i.light,e.light,t)});function Ct(i){let e=i;const t=()=>(e=e*16807%2147483647,(e-1)/2147483646),n=(s,o)=>s+(o-s)*t();return{rnd:t,rr:n,dir:()=>H_(n(-1,1),t()*He),pick:s=>s[Math.floor(t()*s.length)]}}const k_="iridescent",V_=["iridescent","natural"],ru=new URLSearchParams(location.search).get("finish")??"",si=(V_.includes(ru)?ru:k_)==="iridescent",ut=(i,e,t,n=.15)=>si?{hue:i,sat:.85,light:e,glow:1}:{...Gd(t),glow:n},Zi=i=>({...Gd(i),glow:0}),Ne=(i,e)=>({...i,light:i.light*e}),rl=["lowest","low","medium","high","ultra"],W_=rl.indexOf("medium"),kd=rl.indexOf("high"),Vd=[{pixels:5e5,hair:.25,shadow:1024,glow:!1},{pixels:9e5,hair:.4,shadow:1024,glow:!1},{pixels:15e5,hair:.65,shadow:1024,glow:!0},{pixels:2e6,hair:1,shadow:1536,glow:!0},{pixels:32e5,hair:1,shadow:2048,glow:!0}],q_=2500,X_=1500,Y_=250,j_=1e3/48,Z_=1e3/56;function J_(){const{deviceMemory:i=8}=navigator;return i<=4||navigator.hardwareConcurrency<=4||matchMedia("(pointer: coarse)").matches?W_:kd}const pc=rl.indexOf(new URLSearchParams(location.search).get("quality")??"");let jn=pc>=0?pc:J_();const Wd=[];function gs(i){Wd.push(i),i(Vd[jn])}function Ya(i){jn=i,Wd.forEach(e=>e(Vd[jn]))}let qd=pc<0,su=q_,eo=0,ja=0,to=0,no=0,ou=6,kr=null;function $_(i){if(!(!qd||i>Y_)){if(su>0){su-=i;return}eo+=i,ja++,!(eo<X_)&&(Q_(eo/ja),eo=ja=0)}}function Q_(i){to=i>j_?to+1:0,no=i<Z_?no+1:0,to>=2?(to=0,jn>0?(kr??(kr={level:jn,ms:i}),ou*=2,Ya(jn-1)):kr&&i>kr.ms*.9&&(qd=!1,Ya(kr.level))):no>=ou&&jn<kd&&(no=0,kr=null,Ya(jn+1))}const Ei=document.getElementById("c"),at=new Xe({canvas:Ei,depth:!1,stencil:!1,powerPreference:"high-performance"});at.outputEncoding=Ti;at.toneMapping=Xu;at.toneMappingExposure=1;at.shadowMap.enabled=!0;at.shadowMap.type=Lc;const K_=Math.min(4,at.capabilities.getMaxAnisotropy()),Jt=new fs,ss={color:new he(4862272),density:.05};Jt.fog=new ko(ss.color.getHex(),ss.density);const Jn=new At(40,1,.05,200),cn={value:0},Jo={value:.001},ew=2,au={tall:40,wide:44},cu=i=>Math.tan(i*Math.PI/360);let Xd=1/0;function Yd(){const i=Math.sqrt(Xd/(innerWidth*innerHeight));at.setPixelRatio(Math.min(devicePixelRatio,ew,i)),at.setSize(innerWidth,innerHeight),Jn.aspect=innerWidth/innerHeight;const e=Math.max(cu(au.tall),cu(au.wide)/Jn.aspect);Jn.fov=Math.atan(e)*360/Math.PI,Jn.updateProjectionMatrix(),Jo.value=2*e/at.domElement.height}gs(i=>{Xd=i.pixels,Yd()});addEventListener("resize",Yd);const{rnd:Vr,rr:lu}=Ct(4021),hr=[{from:P(-6.4,5.2,4.4),colour:new he(1,.83,.62),power:2.5},{from:P(5,3,-6),colour:si?new he(.2,.75,1):new he(.55,.65,1),power:.9},{from:P(6,1.4,3),colour:si?new he(1,.25,.65):new he(1,.55,.42),power:.6}].map(i=>({...i,towards:i.from.clone().normalize()})),[ti,tw,nw]=hr,Yr=i=>`vec3(${i.toArray().map(e=>e.toFixed(4)).join()})`,iw=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
/** Smooth noise round the compass, joining up with itself. */
float ridge(float turn, float cells, float seed) {
  float x = turn * cells, i = floor(x), f = x - i;
  return mix(hash(vec2(mod(i, cells), seed)), hash(vec2(mod(i + 1.0, cells), seed)), f * f * (3.0 - 2.0 * f));
}
float dunes(float turn, float cells, float seed) {
  return 0.6 * ridge(turn, cells, seed) + 0.3 * ridge(turn, cells * 2.0, seed + 1.0) + 0.1 * abs(2.0 * ridge(turn, cells * 5.0, seed + 2.0) - 1.0);
}
vec3 skyAt(vec3 d) {
  float up = d.y;
  float turn = atan(d.x, d.z) / ${He.toFixed(5)} + 0.5;
  float sunward = 0.5 + 0.5 * dot(normalize(d.xz + 1e-5), ${`normalize(vec2(${ti.from.x}, ${ti.from.z}))`});
  vec3 haze = ${Yr(ss.color)};
  vec3 low = mix(vec3(0.33, 0.2, 0.36), vec3(0.93, 0.47, 0.25), pow(sunward, 3.0));
  vec3 middle = mix(vec3(0.17, 0.13, 0.31), vec3(0.42, 0.2, 0.36), sunward);
  vec3 c = mix(low, middle, smoothstep(0.0, 0.24, up));
  c = mix(c, vec3(0.055, 0.055, 0.15), smoothstep(0.12, 0.75, up));
  c += vec3(0.35, 0.2, 0.08) * pow(sunward, 24.0) * exp(-up * up * 40.0);
  // Thin streaks of cloud, lit from beneath.
  float streak = ridge(turn + up * 0.35, 9.0, 3.0) * ridge(turn * 3.0 + up * 2.0, 12.0, 5.0);
  streak *= smoothstep(0.35, 0.75, ridge(up * 3.1 + 0.25 * ridge(turn, 11.0, 8.0), 14.0, 6.0)) * smoothstep(0.05, 0.14, up) * smoothstep(0.42, 0.2, up);
  c = mix(c, mix(vec3(0.36, 0.2, 0.36), vec3(1.0, 0.55, 0.35), sunward), 0.55 * streak);
  // First stars.
  vec2 cell = vec2(turn * 300.0, asin(clamp(up, -1.0, 1.0)) * 48.0);
  float star = hash(floor(cell));
  vec2 off = fract(cell) - 0.5;
  c += step(0.992, star) * smoothstep(0.3, 0.7, up - 0.35 * sunward) * exp(-dot(off, off) * 60.0) * (0.4 + 0.6 * hash(floor(cell) + 9.0));
  float far = 0.035 + 0.075 * dunes(turn, 9.0, 21.0), near = 0.012 + 0.06 * dunes(turn, 7.0, 41.0);
  float soft = fwidth(up) + 0.0015;
  c = mix(c, mix(haze * 1.12, low, 0.32), smoothstep(far + soft, far - soft, up));
  c = mix(c, mix(haze, low, 0.12) * (0.8 + 0.2 * smoothstep(0.0, near, up)), smoothstep(near + soft, near - soft, up));
  return mix(haze, c, smoothstep(0.0, 0.02, up));
}`,jd=new Td(60,48,32),Zd=(i,e)=>new Ht({side:lt,depthWrite:!1,extensions:{derivatives:!0},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * ${e?"vec4(mat3(modelViewMatrix) * position, 1.0)":"modelViewMatrix * vec4(position, 1.0)"};
      }`,fragmentShader:`varying vec3 vDirection;
${iw}
void main() { vec3 d = normalize(vDirection); gl_FragColor = vec4(${i}, 1.0); ${e?"":`
#include <encodings_fragment>
`} }`}),$o=new Qe(jd,Zd("skyAt(d) + (hash(gl_FragCoord.xy) - 0.5) / 255.0",!0));$o.frustumCulled=!1;$o.renderOrder=100;Jt.add($o);function Ji(i,e,t,n,r){const s=new de().lookAt(i,P(),P(0,1,0)),[o,a,c]=[P(),P(),P()];s.extractBasis(o,a,c);const l=(h,d)=>`smoothstep(1.3, 0.5, abs(dot(d, ${Yr(h)})) * ${(2*i.length()/d).toFixed(3)} / max(0.05, dot(d, ${Yr(c)})))`;return`${Yr(n.clone().multiplyScalar(r))} * ${l(o,e)} * ${l(a,t)} * step(0.0, dot(d, ${Yr(c)}))`}function rw(){const i=[Ji(P(-13,9,9),9,7,ti.colour,7),Ji(P(10,12,9),5,12,new he(.78,.86,1),3),Ji(P(13,6,-12),7,13,tw.colour,4.5),Ji(P(15,2,7),7,9,nw.colour,3),Ji(P(0,18,-6),17,5,new he(.75,.8,1),3.4),Ji(P(0,-14,.01),34,34,new he(.5,.33,.22),.7)],e=new fs;e.add(new Qe(jd,Zd(["1.5 * pow(skyAt(d), vec3(2.2))",...i].join(`
 + `),!1)));const t=new z_(at),{texture:n}=t.fromScene(e,.02,.1,100);return t.dispose(),n}Jt.environment=rw();const Xt=new Nd(ti.colour,ti.power);Jt.add(Xt,Xt.target);Xt.castShadow=!0;const io=5.5;Object.assign(Xt.shadow.camera,{left:-io,right:io,top:io,bottom:-io,near:1,far:26});Xt.shadow.bias=-5e-4;Xt.shadow.normalBias=.015;Xt.shadow.radius=2;const hu=Xt.shadow;gs(i=>{var e;Xt.shadow.mapSize.set(i.shadow,i.shadow),(e=hu.map)==null||e.dispose(),hu.map=null});const Wt={count:320,box:14,top:6},Jd={value:new j};function sw(){const i=new Float32Array(Wt.count*3),e=new Float32Array(Wt.count*4);for(let r=0;r<Wt.count;r++)i.set([Vr()*Wt.box,.15+Vr()*Wt.top,Vr()*Wt.box],r*3),e.set([Vr()*He,lu(.4,1.4),lu(.004,.011),Vr()],r*4);const t=new De;t.setAttribute("position",new Ie(i,3)),t.setAttribute("seed",new Ie(e,4));const n=new Xc(t,new Ht({transparent:!0,depthWrite:!1,blending:go,uniforms:{uTime:cn,uPixel:Jo,uPlace:Jd},vertexShader:`
        attribute vec4 seed;
        uniform float uTime, uPixel;
        uniform vec2 uPlace;
        varying vec4 vTint;
        void main() {
          float t = uTime * 0.12 * seed.y;
          vec3 p = position + vec3(sin(t + seed.x), 0.5 * sin(t * 0.7 + seed.x * 2.0), cos(t * 0.8 + seed.x)) * 0.6;
          p.xz = mod(p.xz - uPlace, ${Wt.box}.0) - ${Wt.box/2}.0;
          vec4 view = modelViewMatrix * vec4(p, 1.0);
          float near = smoothstep(0.6, 1.8, -view.z) * smoothstep(${Wt.box/2}.0, ${Wt.box/2-1.5}, length(p.xz));
          float size = seed.z + abs(-view.z - 7.0) * 0.004;
          float twinkle = 0.6 + 0.4 * sin(uTime * seed.y * 1.6 + seed.x);
          vTint = vec4(mix(vec3(1.0, 0.72, 0.45), vec3(0.85, 0.7, 1.0), step(0.75, seed.w)), near * twinkle * 0.4 * min(1.0, 0.012 / size));
          gl_PointSize = clamp(2.0 * size / (-view.z * uPixel), 1.5, 48.0);
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        varying vec4 vTint;
        void main() {
          float r = length(gl_PointCoord - 0.5) * 2.0;
          gl_FragColor = vec4(vTint.rgb, vTint.a * smoothstep(1.0, 0.35, r));
        }`}));return n.frustumCulled=!1,n.renderOrder=110,Jt.add(n),n}const ow=sw(),aw=P(0,1,0);function cw(i,e,t,n){$o.rotation.y=ow.rotation.y=-t,Jd.value.set(i%Wt.box,e%Wt.box),ti.towards.copy(ti.from).normalize().applyAxisAngle(aw,-t),Xt.target.position.set(0,n,-.4),Xt.position.copy(ti.towards).multiplyScalar(12).add(Xt.target.position)}class $d{static computeTangents(e){e.computeTangents(),console.warn("THREE.BufferGeometryUtils: .computeTangents() has been removed. Use BufferGeometry.computeTangents() instead.")}static mergeBufferGeometries(e,t=!1){const n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),o={},a={},c=e[0].morphTargetsRelative,l=new De;let h=0;for(let d=0;d<e.length;++d){const u=e[d];let f=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.attributes[m]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(l.userData.mergedUserData=l.userData.mergedUserData||[],l.userData.mergedUserData.push(u.userData),t){let m;if(n)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,d),h+=m}}if(n){let d=0;const u=[];for(let f=0;f<e.length;++f){const m=e[f].index;for(let v=0;v<m.count;++v)u.push(m.getX(v)+d);d+=e[f].attributes.position.count}l.setIndex(u)}for(const d in o){const u=this.mergeBufferAttributes(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<u;++f){const m=[];for(let x=0;x<a[d].length;++x)m.push(a[d][x][f]);const v=this.mergeBufferAttributes(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(v)}}return l}static mergeBufferAttributes(e){let t,n,r,s=0;for(let c=0;c<e.length;++c){const l=e[c];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=l.itemSize),n!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=l.normalized),r!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;s+=l.array.length}const o=new t(s);let a=0;for(let c=0;c<e.length;++c)o.set(e[c].array,a),a+=e[c].array.length;return new Ie(o,n,r)}static interleaveAttributes(e){let t,n=0,r=0;for(let h=0,d=e.length;h<d;++h){const u=e[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;n+=u.array.length,r+=u.itemSize}const s=new ai(new t(n),r);let o=0;const a=[],c=["getX","getY","getZ","getW"],l=["setX","setY","setZ","setW"];for(let h=0,d=e.length;h<d;h++){const u=e[h],f=u.itemSize,m=u.count,v=new pr(s,f,o,u.normalized);a.push(v),o+=f;for(let x=0;x<m;x++)for(let g=0;g<f;g++)v[l[g]](x,u[c[g]](x))}return a}static estimateBytesUsed(e){let t=0;for(const r in e.attributes){const s=e.getAttribute(r);t+=s.count*s.itemSize*s.array.BYTES_PER_ELEMENT}const n=e.getIndex();return t+=n?n.count*n.itemSize*n.array.BYTES_PER_ELEMENT:0,t}static mergeVertices(e,t=1e-4){t=Math.max(t,Number.EPSILON);const n={},r=e.getIndex(),s=e.getAttribute("position"),o=r?r.count:s.count;let a=0;const c=Object.keys(e.attributes),l={},h={},d=[],u=["getX","getY","getZ","getW"];for(let x=0,g=c.length;x<g;x++){const p=c[x];l[p]=[];const _=e.morphAttributes[p];_&&(h[p]=new Array(_.length).fill().map(()=>[]))}const f=Math.log10(1/t),m=Math.pow(10,f);for(let x=0;x<o;x++){const g=r?r.getX(x):x;let p="";for(let _=0,S=c.length;_<S;_++){const E=c[_],y=e.getAttribute(E),R=y.itemSize;for(let I=0;I<R;I++)p+=`${~~(y[u[I]](g)*m)},`}if(p in n)d.push(n[p]);else{for(let _=0,S=c.length;_<S;_++){const E=c[_],y=e.getAttribute(E),R=e.morphAttributes[E],I=y.itemSize,D=l[E],z=h[E];for(let H=0;H<I;H++){const U=u[H];if(D.push(y[U](g)),R)for(let A=0,F=R.length;A<F;A++)z[A].push(R[A][U](g))}}n[p]=a,d.push(a),a++}}const v=e.clone();for(let x=0,g=c.length;x<g;x++){const p=c[x],_=e.getAttribute(p),S=new _.array.constructor(l[p]),E=new Ie(S,_.itemSize,_.normalized);if(v.setAttribute(p,E),p in h)for(let y=0;y<h[p].length;y++){const R=e.morphAttributes[p][y],I=new R.array.constructor(h[p][y]),D=new Ie(I,R.itemSize,R.normalized);v.morphAttributes[p][y]=D}}return v.setIndex(d),v}static toTrianglesDrawMode(e,t){if(t===Zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===$l||t===wm){let n=e.getIndex();if(n===null){const a=[],c=e.getAttribute("position");if(c!==void 0){for(let l=0;l<c.count;l++)a.push(l);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const r=n.count-2,s=[];if(t===$l)for(let a=1;a<=r;a++)s.push(n.getX(0)),s.push(n.getX(a)),s.push(n.getX(a+1));else for(let a=0;a<r;a++)a%2===0?(s.push(n.getX(a)),s.push(n.getX(a+1)),s.push(n.getX(a+2))):(s.push(n.getX(a+2)),s.push(n.getX(a+1)),s.push(n.getX(a)));s.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}static computeMorphedAttributes(e){if(e.geometry.isBufferGeometry!==!0)return console.error("THREE.BufferGeometryUtils: Geometry is not of type BufferGeometry."),null;const t=new M,n=new M,r=new M,s=new M,o=new M,a=new M,c=new M,l=new M,h=new M;function d(se,ye,_e,k,Ge,Re,xe,me,Te){t.fromBufferAttribute(_e,Re),n.fromBufferAttribute(_e,xe),r.fromBufferAttribute(_e,me);const Le=se.morphTargetInfluences;if(ye.morphTargets&&k&&Le){c.set(0,0,0),l.set(0,0,0),h.set(0,0,0);for(let Ce=0,Z=k.length;Ce<Z;Ce++){const $=Le[Ce],ne=k[Ce];$!==0&&(s.fromBufferAttribute(ne,Re),o.fromBufferAttribute(ne,xe),a.fromBufferAttribute(ne,me),Ge?(c.addScaledVector(s,$),l.addScaledVector(o,$),h.addScaledVector(a,$)):(c.addScaledVector(s.sub(t),$),l.addScaledVector(o.sub(n),$),h.addScaledVector(a.sub(r),$)))}t.add(c),n.add(l),r.add(h)}se.isSkinnedMesh&&(se.boneTransform(Re,t),se.boneTransform(xe,n),se.boneTransform(me,r)),Te[Re*3+0]=t.x,Te[Re*3+1]=t.y,Te[Re*3+2]=t.z,Te[xe*3+0]=n.x,Te[xe*3+1]=n.y,Te[xe*3+2]=n.z,Te[me*3+0]=r.x,Te[me*3+1]=r.y,Te[me*3+2]=r.z}const u=e.geometry,f=e.material;let m,v,x;const g=u.index,p=u.attributes.position,_=u.morphAttributes.position,S=u.morphTargetsRelative,E=u.attributes.normal,y=u.morphAttributes.position,R=u.groups,I=u.drawRange;let D,z,H,U,A,F,N,L;const q=new Float32Array(p.count*p.itemSize),K=new Float32Array(E.count*E.itemSize);if(g!==null)if(Array.isArray(f))for(D=0,H=R.length;D<H;D++)for(A=R[D],F=f[A.materialIndex],N=Math.max(A.start,I.start),L=Math.min(A.start+A.count,I.start+I.count),z=N,U=L;z<U;z+=3)m=g.getX(z),v=g.getX(z+1),x=g.getX(z+2),d(e,F,p,_,S,m,v,x,q),d(e,F,E,y,S,m,v,x,K);else for(N=Math.max(0,I.start),L=Math.min(g.count,I.start+I.count),D=N,H=L;D<H;D+=3)m=g.getX(D),v=g.getX(D+1),x=g.getX(D+2),d(e,f,p,_,S,m,v,x,q),d(e,f,E,y,S,m,v,x,K);else if(p!==void 0)if(Array.isArray(f))for(D=0,H=R.length;D<H;D++)for(A=R[D],F=f[A.materialIndex],N=Math.max(A.start,I.start),L=Math.min(A.start+A.count,I.start+I.count),z=N,U=L;z<U;z+=3)m=z,v=z+1,x=z+2,d(e,F,p,_,S,m,v,x,q),d(e,F,E,y,S,m,v,x,K);else for(N=Math.max(0,I.start),L=Math.min(p.count,I.start+I.count),D=N,H=L;D<H;D+=3)m=D,v=D+1,x=D+2,d(e,f,p,_,S,m,v,x,q),d(e,f,E,y,S,m,v,x,K);const J=new Oe(q,3),le=new Oe(K,3);return{positionAttribute:p,normalAttribute:E,morphedPositionAttribute:J,morphedNormalAttribute:le}}}function Nn(i,e,t,{closed:n=!1}={}){const r=n?e:e+1,s=new Float32Array((i+1)*r*3),o=new Float32Array((i+1)*r*2),a=[];for(let l=0;l<=i;l++)for(let h=0;h<r;h++){const d=l*r+h;t(l/i,h/e).toArray(s,d*3),o.set([l/i,h/e],d*2)}for(let l=0;l<i;l++)for(let h=0;h<e;h++){const d=l*r+h,u=l*r+(h+1)%r;a.push(d,d+r,u,d+r,u+r,u)}const c=new De;return c.setAttribute("position",new Ie(s,3)),n||c.setAttribute("uv",new Ie(o,2)),c.setIndex(a),c.computeVertexNormals(),n&&[0,i].forEach(l=>lw(c,l*r,r)),c}function lw(i,e,t){const{position:n,normal:r}=i.attributes,s=P().fromBufferAttribute(n,e),o=P();for(let a=e;a<e+t;a++){if(P().fromBufferAttribute(n,a).distanceTo(s)>1e-6)return;o.add(P().fromBufferAttribute(r,a))}o.normalize();for(let a=e;a<e+t;a++)r.setXYZ(a,o.x,o.y,o.z)}const Ar=(i,e,{rings:t=16,sides:n=14,section:r=()=>1}={})=>Nn(t,n,(s,o)=>{const a=o*He,c=e(s)*r(a,s);return P(c*Math.cos(a),-c*Math.sin(a),s*i)},{closed:!0}),Qo=(i,e,t)=>Ar(i,e,t).rotateY(Math.PI/2);function os(i,e,{rings:t=32,sides:n=12,section:r=()=>1}={}){const{normals:s,binormals:o}=i.computeFrenetFrames(t,!1),a=i.getSpacedPoints(t);return Nn(t,n,(c,l)=>{const h=Math.round(c*t),d=l*He,u=e(c)*r(d,c);return a[h].clone().addScaledVector(s[h],Math.cos(d)*u).addScaledVector(o[h],-Math.sin(d)*u)},{closed:!0})}const Gt=(i,e=.05,t=e)=>n=>{const r=n<e?1-n/e:n>1-t?1-(1-n)/t:0;return i(n)*Math.sqrt(Math.max(0,1-r*r))},Tt=(i,e,t,n,r,s)=>({x:o,y:a,z:c})=>{const l=(o-i)/n,h=(a-e)/r,d=(c-t)/s,u=Math.hypot(l,h,d);return u*(u-1)/Math.max(Math.hypot(l/n,h/r,d/s),1e-6)};function Qd(i,...e){return e.reduce((t,n)=>{const r=Ze(.5+.5*(n-t)/i,0,1);return n+(t-n)*r-i*r*(1-r)})}function Lr(i,{centre:e,reach:t,rings:n,sides:r}){const s=P();return Nn(n,r,(o,a)=>{const c=o*Math.PI,l=a*He,h=P(Math.sin(c)*Math.cos(l),Math.sin(c)*Math.sin(l),Math.cos(c));let d=t;for(let u=0;u<48;u++){const f=i(s.copy(e).addScaledVector(h,d));if(f<2e-4)break;d-=f*.8}return h.multiplyScalar(d).add(e)},{closed:!0})}function vs(i,e){const{position:t}=i.attributes,n=P();for(let r=0;r<t.count;r++)e(n.fromBufferAttribute(t,r)),t.setXYZ(r,n.x,n.y,n.z);return i.computeVertexNormals(),i}function hw(i,e,{rnd:t},n=()=>!0){const{position:r,normal:s}=i.attributes,o=i.index,a=(u,f)=>P().fromBufferAttribute(u,o.getX(f)),c=new ot,l=[];let h=0;for(let u=0;u<o.count;u+=3)c.set(a(r,u),a(r,u+1),a(r,u+2)),l.push(h+=c.getArea());const d=[];for(let u=0;d.length<e&&u<e*20;u++){const f=t()*h;let m=0,v=l.length-1;for(;m<v;){const y=m+v>>1;l[y]<f?m=y+1:v=y}const x=Math.sqrt(t()),g=t(),p=[1-x,x*(1-g),x*g],_=y=>p.reduce((R,I,D)=>R.addScaledVector(a(y,m*3+D),I),P()),S=_(r),E=_(s).normalize();n(S,E)&&d.push({point:S,normal:E})}return d}const uw={hue:0,sat:0,light:.5,glow:0,rough:.5,coat:0,open:1,relief:1};function Ko(i,e,t={}){const{position:n,normal:r,uv:s}=i.attributes,o=new Uint8Array(n.count*4),a=new Uint8Array(n.count*4),c=P(),l=P(),h=new j,d=u=>u.map(f=>Ze(f,0,1)*255);for(let u=0;u<n.count;u++){s&&h.fromBufferAttribute(s,u);const f=typeof e=="function"?e(c.fromBufferAttribute(n,u),l.fromBufferAttribute(r,u),h):e,m={...uw,...t,...f};o.set(d([(m.hue+.5)/2,m.sat,m.light,m.glow]),u*4),a.set(d([m.rough,m.coat,m.open,m.relief]),u*4)}return i.setAttribute("aColour",new Ie(o,4,!0)),i.setAttribute("aFinish",new Ie(a,4,!0)),i}class ln{constructor(e={}){Ms(this,"pieces",[]);this.base=e}add(e,t={},n){return Ko(e,t,this.base),e.deleteAttribute("uv"),n instanceof de?e.applyMatrix4(n):n&&e.translate(n.x,n.y,n.z),this.pieces.push(e),this}geometry(){return $d.mergeBufferGeometries(this.pieces)}build(e,t){return as(this.geometry(),t,e)}}function as(i,e,t){const n=new Qe(i,e);return n.castShadow=n.receiveShadow=!0,t.add(n),n}function It(i,e=P()){const t=new nr;return t.position.copy(e),i.add(t),t}const Ft=(i,e=i,t=i,n=16,r=20)=>Lr(Tt(0,0,0,i,e,t),{centre:P(),reach:Math.max(i,e,t)*1.01,rings:n,sides:r}),on=(i,e)=>new de().compose(i,new mt().setFromUnitVectors(P(0,0,1),e.clone().normalize()),P(1,1,1));function Kd(i,e,t,n,r){const s=new wd(i,e,t.length);return t.forEach((o,a)=>s.setMatrixAt(a,o)),r==null||r.forEach((o,a)=>s.setColorAt(a,o)),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,n.add(s),s}const[ro,uu,Za]=[P(),P(),P()],dw=new de;function ef(i,e,t){return ro.subVectors(e,i).normalize(),Za.crossVectors(ro,t).normalize(),uu.crossVectors(Za,ro),dw.makeBasis(ro,uu,Za)}function Ja(i,e,t,n){i.quaternion.setFromRotationMatrix(ef(e,t,n)),i.position.copy(e)}const fw=(i,e,t=P(0,1,0))=>ef(i,e,t).clone().setPosition(i);function tf(i){let e=0;return i.map(t=>(e+=t)-t)}function sl(i,e,t,n){const r=e.map(()=>new kc),s=tf(e);r.slice(1).forEach((h,d)=>{h.position.z=e[d],r[d].add(h)});const{position:o}=i.attributes,a=new Uint16Array(o.count*4),c=new Float32Array(o.count*4);for(let h=0;h<o.count;h++){const d=o.getZ(h);let u=0;for(;u+1<s.length&&s[u+1]<=d;)u++;const f=(d-s[u])/e[u]-.5,m=Ze(u+(f<0?-1:1),0,e.length-1),v=.5*X(.2,.5,Math.abs(f));a.set([u,m,0,0],h*4),c.set([1-v,v,0,0],h*4)}i.setAttribute("skinIndex",new Ie(a,4)),i.setAttribute("skinWeight",new Ie(c,4));const l=new Gc(i,t);return l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,n.add(l),l.add(r[0]),l.bind(new Vc(r)),r}const Eo={value:new j},vr={value:0},ol={value:0},ft=24,pw=15,al=It(Jt),cl=It(Jt);function nf(i,e){const t=n=>Math.max(0,-n,n-ft);return[-ft,0,ft].flatMap(n=>[-ft,0,ft].map(r=>({x:i+n,z:e+r}))).filter(n=>Math.hypot(t(n.x),t(n.z))<pw)}const du=i=>(i%ft+ft)%ft;function fu(i,e,t,n){const[r,s]=[Math.cos(n),Math.sin(n)];i.rotation.y=-n,i.position.set(t*s-e*r,0,-e*s-t*r)}function mw(i,e,t,n){Eo.value.set(i,e),vr.value=t,ol.value=n,fu(al,du(i),du(e),t),fu(cl,i,e,t)}const{rnd:gw,rr:Wn}=Ct(3141);function rf(i,e){const[t,n]=[Math.cos(vr.value),Math.sin(vr.value)];return{x:i*t+e*n+Eo.value.x,z:e*t-i*n+Eo.value.y}}const ll=150,vw=38,xs=new Kc;xs.setAttribute("position",new ds(1,1).rotateX(-Math.PI/2).attributes.position);xs.setIndex([0,2,1,2,3,1]);const mc=new Pn(new Float32Array(ll*4).fill(-1e4),4).setUsage(Si),gc=new Pn(new Float32Array(ll),1).setUsage(Si);xs.setAttribute("aPrint",mc);xs.setAttribute("aSize",gc);const hl=new Qe(xs,new Ht({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:cn},vertexShader:`
      attribute vec4 aPrint;
      attribute float aSize;
      uniform float uTime;
      varying vec2 vAt;
      varying float vFade;
      void main() {
        vAt = position.xz * 2.0;
        float age = uTime - aPrint.w;
        float c = cos(aPrint.z), s = sin(aPrint.z);
        vec2 spread = position.xz * vec2(0.13, 0.27) * aSize;
        vec4 view = modelViewMatrix * vec4(aPrint.x + spread.x * c + spread.y * s, 0.003, aPrint.y + spread.y * c - spread.x * s, 1.0);
        vFade = smoothstep(1.0, 0.35, age / ${vw}.0) * smoothstep(13.0, 7.0, -view.z);
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      varying vec2 vAt;
      varying float vFade;
      void main() {
        float r = length(vAt);
        float dent = smoothstep(0.62, 0.2, r);
        float lip = exp(-pow((r - 0.74) / 0.13, 2.0));
        gl_FragColor = vec4(mix(vec3(0.62, 0.45, 0.33), vec3(0.1, 0.06, 0.06), step(lip, dent)), vFade * max(0.42 * dent, 0.07 * lip));
      }`}));hl.frustumCulled=!1;hl.renderOrder=55;cl.add(hl);let so=0;function xw(i,e){const{x:t,z:n}=rf(i.x,i.z);mc.setXYZW(so,t,n,vr.value+Math.atan2(i.x,1.6)*.5,cn.value),gc.setX(so,e),so=(so+1)%ll,mc.needsUpdate=gc.needsUpdate=!0}const To=420,sf=26,ul=To+sf,ea=new De,dl=(i,e)=>{const t=new Ie(new Float32Array(ul*e),e).setUsage(Si);return ea.setAttribute(i,t),t},of=dl("position",3),af=dl("aThrown",3),fl=dl("aBorn",1);fl.array.fill(-1e4);ea.setAttribute("aPuff",new Ie(Float32Array.from({length:ul},(i,e)=>e<To?0:1),1));ea.setAttribute("aSeed",new Ie(Float32Array.from({length:ul},gw),1));const pl=new Xc(ea,new Ht({transparent:!0,depthWrite:!1,uniforms:{uTime:cn,uPixel:Jo},vertexShader:`
      attribute vec3 aThrown;
      attribute float aBorn, aPuff, aSeed;
      uniform float uTime, uPixel;
      varying vec4 vTint;
      varying float vPuff;
      void main() {
        float age = uTime - aBorn;
        float life = mix(0.55 + 0.5 * aSeed, 1.1 + 0.7 * aSeed, aPuff);
        // Grains fly and fall; dust slows, spreads and hangs.
        float slowed = (1.0 - exp(-3.5 * age)) / 3.5;
        vec3 p = position + mix(aThrown * age - vec3(0.0, 4.9 * age * age, 0.0), aThrown * slowed, aPuff);
        p.y = max(p.y, 0.006);
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        float t = clamp(age / life, 0.0, 1.0);
        float size = mix(0.006 + 0.011 * aSeed, 0.09 + 0.5 * sqrt(t), aPuff);
        float shown = step(0.0, age) * step(age, life);
        vTint = vec4(mix(vec3(0.8, 0.58, 0.4), vec3(0.66, 0.47, 0.4), aPuff), shown * mix(1.0 - t * t, 0.2 * (1.0 - t) * smoothstep(0.0, 0.08, t), aPuff));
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
      }`}));pl.frustumCulled=!1;pl.renderOrder=105;cl.add(pl);let $a=0,Qa=0;function pu(i,e,t,n,r,s,o){const a=rf(e,t),c=s+vr.value;of.setXYZ(i,a.x,.01,a.z),af.setXYZ(i,Math.sin(c)*n,r,Math.cos(c)*n),fl.setX(i,o)}function mu(i,e,t){const n=cn.value,r=()=>Wn(-.07,.07);for(let s=0;s<Math.round(100*t);s++)pu($a,i.x+r(),i.z+r(),Wn(.3,3.2)*t,Wn(.6,3.4)*Math.sqrt(t),e+Wn(-.9,.9),n+Wn(0,.05)),$a=($a+1)%To;for(let s=0;s<Math.round(6*t);s++)pu(To+Qa,i.x+r(),i.z+r(),Wn(.2,1.6),Wn(.1,.6),e+Wn(-He/5,He/5),n),Qa=(Qa+1)%sf;[of,af,fl].forEach(s=>s.needsUpdate=!0)}function yw(i,e,t){let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t+1,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const vc=(i,e,t)=>new Float32Array(i*e).map((n,r)=>yw(r%i,Math.floor(r/i),t));function _w(i,e,t){const n=vc(i,e,t);return(r,s)=>{const o=(r-Math.floor(r))*i,a=(s-Math.floor(s))*e,c=Math.min(i-1,o|0),l=Math.min(e-1,a|0),h=o-c,d=a-l,u=h*h*(3-2*h),f=d*d*(3-2*d),m=c+1===i?0:c+1,v=l*i,x=(l+1===e?0:l+1)*i,g=n[v+c]+(n[v+m]-n[v+c])*u,p=n[x+c]+(n[x+m]-n[x+c])*u;return g+(p-g)*f}}function Pt(i,e,t,n=0){const r=Array.from({length:t},(o,a)=>_w(i<<a,e<<a,n+a)),s=2-2**(1-t);return(o,a)=>{let c=0,l=1;for(const h of r)c+=l*h(o,a),l*=.5;return c/s}}const oo=.15,gu=.7;function xr(i,e,t=0){const n=vc(i,e,t),r=vc(i,e,t+57);let s=0,o=0;const a=(l,h,d,u)=>{const f=(u+e)%e*i+(d+i)%i,m=d+oo+gu*n[f]-l,v=u+oo+gu*r[f]-h,x=m*m+v*v;x<s?(o=s,s=x):x<o&&(o=x)},c=(l,h,d)=>{const u=(l-Math.floor(l))*i,f=(h-Math.floor(h))*e,m=u|0,v=f|0;s=o=81,a(u,f,m,v);for(let x=-1;x<=1;x++){const g=x===0?0:oo+(x<0?f-v:v+1-f);for(let p=-1;p<=1;p++){if(p===0&&x===0)continue;const _=p===0?0:oo+(p<0?u-m:m+1-u);_*_+g*g<(d?o:s)&&a(u,f,m+p,v+x)}}};return{near:(l,h)=>(c(l,h,!1),Math.sqrt(s)),border:(l,h)=>(c(l,h,!0),Math.sqrt(o)-Math.sqrt(s))}}function ys(i,e,t){const n=new Uint8Array(i*e*4);for(let s=0,o=0;s<e;s++)for(let a=0;a<i;a++,o++){const c=t((a+.5)/i,(s+.5)/e,o);for(let l=0;l<4;l++)n[o*4+l]=Ze(c[l],0,1)*255+.5}const r=new Uc(n,i,e,Ut);return r.wrapS=r.wrapT=vo,r.minFilter=Uo,r.magFilter=Ot,r.generateMipmaps=!0,r.anisotropy=K_,r.needsUpdate=!0,r}function Dn(i,e,t){const n=new Float32Array(i*e);for(let r=0,s=0;r<e;r++)for(let o=0;o<i;o++,s++)n[s]=t((o+.5)/i,(r+.5)/e,s);return n}function _s(i,e,t,n,r,s=()=>1){return ys(e,t,(o,a,c)=>{const l=c%e,h=c-l,d=(i[h+(l+1)%e]-i[h+(l+e-1)%e])*n,u=(i[(c+e)%i.length]-i[(c-e+i.length)%i.length])*n,f=1/Math.hypot(d,u,1);return[.5-d*f*.5,.5-u*f*.5,r?r(o,a,c):.5+f*.5,s(o,a,c)]})}function xc(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{willReadFrequently:!0})}function cf(i){const{width:e,height:t}=i.canvas,{data:n}=i.getImageData(0,0,e,t);return new Float32Array(e*t).map((r,s)=>n[s*4+3]/255)}function ww(i,e,t){const r=Pt(4,4,3,t),s=Dn(512,512,i);return _s(s,512,512,e,(o,a,c)=>s[c],r)}function Mw(i){let e;return()=>e??(e=i())}const lf=Mw(()=>{const i=Pt(5,5,3,14),e=xr(34,34,3),t=xr(80,80,8);return ww((n,r)=>.5+.3*i(n,r)-.55*X(.26,.05,e.near(n,r))+.1*sn(t.border(n,r)/.3),1.7,21)}),dt=1024,ur=512,hf=Array.from({length:dt},(i,e)=>(e+.5)/dt*He),bw=hf.map(Math.cos),Sw=hf.map(Math.sin),Ew=(i,e)=>{const t=Math.PI*(1-e),n=i*He;return P(-Math.cos(n)*Math.sin(t),Math.cos(t),Math.sin(n)*Math.sin(t))};function Tw(i,e,t){const n=Math.acos(Ze(i.y,-1,1)),r=Math.atan2(i.z,-i.x),s=Math.cos(e),o=l=>(1-l/Math.PI)*ur-.5,a=Math.max(0,Math.floor(o(n+e))),c=Math.min(ur-1,Math.ceil(o(n-e)));for(let l=a;l<=c;l++){const h=Math.PI*(1-(l+.5)/ur),d=Math.sin(h),u=Math.cos(h),f=Math.min(dt/2,Math.ceil(e*1.2/Math.max(d,.001)/He*dt)+1),m=Math.floor(r/He*dt);for(let v=-f;v<f;v++){const x=(m+v+dt*2)%dt,g=(Sw[x]*i.z-bw[x]*i.x)*d+u*i.y;g>s&&t(l*dt+x,Math.acos(Math.min(g,1)))}}}function Aw(i,e){const t=P(),n=P();return ys(dt,ur,(r,s,o)=>{const a=o%dt,c=o-a,l=Math.min(i.length-dt,c+dt)+a,h=Math.max(0,c-dt)+a,d=Ew(r,s),u=Math.max(Math.sin(Math.PI*(1-s)),.02),f=r*He;t.set(Math.sin(f),0,Math.cos(f)),n.crossVectors(t,d);const m=(i[c+(a+1)%dt]-i[c+(a+dt-1)%dt])*dt/(2*He*u),v=(i[l]-i[h])*ur/(2*Math.PI);return n.y<0&&n.negate(),d.addScaledVector(t,-m).addScaledVector(n,-v).normalize(),[d.x*.5+.5,d.y*.5+.5,d.z*.5+.5,e(o)]})}function Lw(i=20){const e=new Float32Array(dt*ur).fill(9),t=e.slice(),n=new Cy(1,i-1).attributes.position,r=new Map;for(let c=0;c<n.count;c++){const l=P().fromBufferAttribute(n,c).normalize();r.set([l.x,l.y,l.z].map(h=>Math.round(h*1e3)).join(),l)}const s=1.2/i;r.forEach(c=>Tw(c,s*1.25,(l,h)=>{h<e[l]?(t[l]=e[l],e[l]=h):h<t[l]&&(t[l]=h)}));const o=c=>sn((t[c]-e[c])/(s*.35)),a=e.map((c,l)=>s*(.1*o(l)-.14*(c/s)**2));return Aw(a,c=>.35+.65*o(c))}function Ao(i,e,t,n){const r=xc(Math.round(e/n),Math.round(t/n)),{width:s,height:o}=r.canvas;r.fillStyle="#fff",i.forEach(({path:c,width:l})=>{const h=new Tr(c.map(([u,f])=>new j(u,f))),d=Math.ceil(h.getLength()*s/1.2)+2;for(let u=0;u<=d;u++){const f=h.getPoint(u/d);r.beginPath(),r.arc(f.x*s,f.y*o,ue(l[0],l[1],u/d)/2e3*s*Math.sqrt(n),0,He),r.fill()}});const a=xc(e,t);return a.imageSmoothingQuality="high",a.drawImage(r.canvas,0,0,e,t),cf(a)}function Cw(i,e,t){const n=xc(e,t);return n.fillStyle="#fff",i.forEach(({at:[r,s],size:o,turn:a})=>{n.beginPath(),n.ellipse(r*e,s*t,o*e,o*e*.62,a,0,He),n.fill()}),cf(n)}function Rw(i,e){const r=Ao(i,2048,512,1),s=Ao(i,2048,512,10),o=Cw(e,2048,512),a=xr(210,40,5),c=Pt(9,3,4,12),l=Pt(120,30,3,44),h=Pt(160,40,2,3),d=Dn(2048,512,(v,x)=>1-sn(a.border(v,x)/.26)),u=Dn(2048,512,(v,x,g)=>o[g]*X(.3,.45,l(v,x))*(1-.45*d[g])*(1-.6*r[g])),f=Dn(2048,512,(v,x,g)=>.9*r[g]+.6*s[g]+.38*d[g]+.12*h(v,x));return{pattern:ys(2048,512,(v,x,g)=>{const p=c(v,x);return[.5+.22*(p-.5)+.12*r[g]+.1*(v-.4)-.12*u[g],(.42*(.8+.4*p)+.17*r[g]+.09*d[g])*(1-.72*u[g]),.6+.4*Math.max(r[g],d[g],.6*s[g]),.42+.12*p-.12*r[g]+.1*u[g]]}),relief:_s(f,2048,512,1.6)}}function Pw(i){const n=Ao(i,1024,512,1),r=Ao(i,1024,512,12),s=Pt(5,3,3,8),o=xr(90,46,2),a=Dn(1024,512,(h,d)=>1-sn(o.border(h,d)/.16)),c=ys(1024,512,(h,d,u)=>{const f=.12+.75*X(.58,.8,d+.3*(s(h,d)-.5))*X(.99,.9,d);return[ue(1,.3,Math.max(n[u],.5*a[u])),.5*r[u]+.5*s(h,d),f,Math.max(.24+.2*f+.15*r[u],.55*a[u],n[u]*.95)]}),l=Dn(1024,512,(h,d,u)=>n[u]+.6*r[u]+.35*a[u]);return{pattern:c,relief:_s(l,1024,512,1.5)}}function Iw(){const e=Pt(3,3,4,61),t=Pt(5,5,3,62),n=Pt(9,9,4,63),r=xr(60,60,64),s=Pt(200,200,2,65),o=Dn(1024,1024,(l,h)=>{const d=13*h+2*l+2.6*(t(l,h)-.5)+.7*(n(l,h)-.5),u=d-Math.floor(d);return(u<.7?sn(u/.7):sn((1-u)/.3))*ue(.35,1,X(.35,.65,e(l,h)))}),a=Dn(1024,1024,(l,h,d)=>3.4*o[d]+5*e(l,h)+.35*sn(1-r.near(l,h))+.5*s(l,h)),c=ys(1024,1024,(l,h,d)=>{const u=o[d];let f=iu([.42,.29,.2],[.66,.5,.35],.25+.6*u*n(l,h)+.3*(e(l,h)-.3));return f=iu(f,[.3,.2,.15],.35*X(.55,.75,s(l,h))*(1-u)),[...f,.94-.1*u]});return c.encoding=Ti,{colour:c,relief:_s(a,1024,1024,1.5,(l,h,d)=>.62+.38*o[d],n)}}function Dw(){const e=xr(120,120,71),t=Pt(256,256,1,72),n=Dn(512,512,(r,s)=>sn(1-e.near(r,s)*1.2));return _s(n,512,512,1.1,t,(r,s,o)=>.55+.45*n[o])}const Fw=`
uniform mat3 normalMatrix;
uniform sampler2D uSand, uSandRelief, uGrain;
uniform vec2 uPlace;
uniform float uHeading, uHeight;
varying vec3 vSpot;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`,Nw=`
  float c = cos(uHeading), s = sin(uHeading);
  vec2 place = vec2(vSpot.x * c + vSpot.z * s, vSpot.z * c - vSpot.x * s) + uPlace;
  vec2 atA = place / 7.0;
  vec2 atB = mat2(0.86, 0.5, -0.5, 0.86) * place / 11.3 + 0.37;
  vec4 shapeB = texture2D(uSandRelief, atB);
  float share = smoothstep(0.4, 0.6, texture2D(uSandRelief, place / 29.0).a);
  vec4 shape = mix(texture2D(uSandRelief, atA), shapeB, share);
  vec4 sand = mix(texture2D(uSand, atA), texture2D(uSand, atB), share);
  float away = length(vViewPosition);
  float close = smoothstep(11.0, 3.0, away);
  vec4 grain = mix(vec4(0.5, 0.5, 0.5, 0.85), texture2D(uGrain, place * 1.35), close);
  diffuseColor.rgb = pow(sand.rgb, vec3(2.2)) * (0.72 + 0.56 * grain.b) * (0.82 + 0.4 * shape.a);`,zw=`
  vec2 slope = mix((shape.xy * 2.0 - 1.0), mat2(0.86, -0.5, 0.5, 0.86) * (shape.xy * 2.0 - 1.0), share) * 0.85;
  slope += (grain.xy * 2.0 - 1.0) * 0.55 * close;
  normal = normalize(normalMatrix * vec3(slope.x * c - slope.y * s, 1.0, slope.x * s + slope.y * c));
  // Close under the body there is little open sky.
  vec2 under = (vSpot.xz - vec2(0.0, -0.1)) / vec2(0.7, 1.7);
  float open = shape.b * grain.a * (1.0 - 0.62 * exp(-1.9 * dot(under, under)) * exp(-1.6 * uHeight));`,Bw=`
  reflectedLight.indirectDiffuse *= open;
  reflectedLight.directDiffuse *= 0.35 + 0.65 * open;
  reflectedLight.indirectSpecular *= 0.4 * open;
  {
    vec2 speck = place * 70.0;
    vec2 cell = floor(speck);
    float chosen = step(0.985, hash(cell)) * (1.0 - smoothstep(0.1, 0.45, length(fract(speck) - 0.5)));
    vec3 facet = normalize(vec3(hash(cell + 3.0) - 0.5, 0.6, hash(cell + 7.0) - 0.5));
    vec3 halfway = inverseTransformDirection(normalize(directionalLights[0].direction + geometry.viewDir), viewMatrix);
    reflectedLight.directSpecular += close * chosen * 9.0 * pow(saturate(dot(facet, halfway)), 40.0) * reflectedLight.directDiffuse;
  }`;function Ow(){const{colour:i,relief:e}=Iw(),t=new br({roughness:.95,metalness:0}),n={uSand:{value:i},uSandRelief:{value:e},uGrain:{value:Dw()},uPlace:Eo,uHeading:vr,uHeight:ol};return t.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`varying vec3 vSpot;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vSpot = position;`),r.fragmentShader=r.fragmentShader.replace("void main() {",Fw+"void main() {").replace("#include <map_fragment>",Nw).replace("#include <normal_fragment_maps>",zw).replace("#include <aomap_fragment>",Bw)},t.customProgramCacheKey=()=>"sand",t}const ml=new Qe(new ds(170,170).rotateX(-Math.PI/2),Ow());ml.receiveShadow=!0;ml.renderOrder=50;Jt.add(ml);const ta=si?"0.05":"0.0",gl=`
vec3 hueColour(float h, float s, float l) {
  vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return pow(clamp(l + s * (rgb - 0.5) * (1.0 - abs(2.0 * l - 1.0)), 0.0, 1.0), vec3(2.2));
}
`,Uw=`
attribute vec4 aColour;
attribute vec4 aFinish;
varying vec3 vShape;
varying vec3 vShapeNormal;
varying vec4 vColour;
varying vec4 vFinish;
`,Hw=`#include <begin_vertex>
  vShape = position;
  vShapeNormal = objectNormal;
  vColour = vec4(aColour.x * 2.0 - 0.5, aColour.yzw);
  vFinish = aFinish;
`,Gw=`
${gl}
uniform float uTime;
varying vec3 vShape;
varying vec3 vShapeNormal;
varying vec4 vColour;
varying vec4 vFinish;
#ifdef RELIEF
  uniform sampler2D uRelief;
  uniform vec2 uReliefScale;
#endif
#ifdef EYE
  uniform sampler2D uEye;
#endif
#if defined(RELIEF) || defined(EYE)
  uniform mat3 normalMatrix;
#endif
`,kw=`
  float open = vFinish.z;
  float mottle = 0.5;
  float hue = vColour.x;
  float light = vColour.z;
  roughnessFactor = vFinish.x;
#if defined(USE_MAP) && !defined(EYE)
  {
    vec4 drawn = texture2D(map, vUv);
    hue += (drawn.r - 0.5) * ${si?"0.4":"0.08"};
    light *= drawn.g * 2.0;
    open *= drawn.b;
    roughnessFactor = drawn.a;
  }
#endif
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
    normal = normalize(normal + normalMatrix * slope * uReliefScale.y * relief);
    vec2 extra = w.x * rx.ba + w.y * ry.ba + w.z * rz.ba;
    open *= mix(1.0, 0.4 + 0.6 * smoothstep(0.1, 0.7, extra.x), relief);
    mottle = mix(0.5, extra.y, relief);
  }
#endif
#ifdef EYE
  {
    vec4 r = texture2D(uEye, vUv);
    normal = normalize(normalMatrix * (r.xyz * 2.0 - 1.0));
    open *= r.a;
    light *= 1.0 - 0.75 * smoothstep(0.85, 0.985, dot(geometryNormal, normalize(vViewPosition)));
  }
#endif
#ifdef IRIDESCENT
  float facing = saturate(abs(dot(normal, normalize(vViewPosition))));
  hue += vColour.a * (uTime * ${ta} + (mottle - 0.5) * 0.08 + (1.0 - facing) * 0.32);
#endif
  vec3 own = hueColour(hue, vColour.y, light);
#ifdef IRIDESCENT
  metalnessFactor = 0.6 * vColour.a;
  totalEmissiveRadiance += own * 0.08 * vColour.a * open * pow(1.0 - facing, 1.5);
#endif
  diffuseColor.rgb *= own * (0.35 + 0.65 * open) * (0.6 + 0.8 * mottle);
  roughnessFactor = clamp(roughnessFactor + (mottle - 0.5) * 0.2 + (1.0 - open) * 0.2, 0.04, 1.0);`,Vw=`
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
#endif`;function Cr(i={}){var n,r,s;const e=new br({metalness:0,envMapIntensity:i.env??1.1,side:i.side??hs,normalMap:i.patternRelief??null,map:i.pattern??i.eye??null,skinning:!!i.skinning,morphTargets:!!i.morphing,morphNormals:!!i.morphing});Object.assign(e.defines,G_({RELIEF:i.relief,EYE:i.eye,IRIDESCENT:si}));const t={uTime:cn,uEye:{value:i.eye??null},uRelief:{value:((n=i.relief)==null?void 0:n.texture)??null},uReliefScale:{value:new j((r=i.relief)==null?void 0:r.scale,(s=i.relief)==null?void 0:s.strength)}};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=Uw+o.vertexShader.replace("#include <begin_vertex>",Hw),o.fragmentShader=Gw+o.fragmentShader.replace("#include <map_fragment>","").replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>"+kw).replace("#include <aomap_fragment>",Vw)},e.customProgramCacheKey=()=>"surface",e}const{rnd:Yt,rr:qt,pick:vl,dir:vu}=Ct(9753),Ww=Array.from({length:22},()=>({x:Yt()*ft,z:Yt()*ft,spread:qt(.4,2.4)}));function qw(){if(Yt()<.35)return{x:Yt()*ft,z:Yt()*ft};const{x:i,z:e,spread:t}=vl(Ww);return{x:(i+t*vu().x+ft)%ft,z:(e+t*vu().z+ft)%ft}}const xu=Pt(5,5,3,81);function Ka(i,e,t){const{dir:n,rr:r}=Ct(i),s=Array.from({length:9},()=>({n:n(),d:r(.62,.95)})),o=Lr(a=>Math.log(s.reduce((l,{n:h,d})=>l+Math.exp(9*(h.dot(a)-d)),Math.exp(9*(a.length()-1))))/9*.8,{centre:P(),reach:1.2,rings:e,sides:t});return vs(o,a=>a.multiplyScalar(.94+.16*xu(a.x*.4+.5,a.y*.3+a.z*.4+.5))),Ko(o,({x:a,y:c,z:l})=>({light:ue(.62,1,xu(a*.7+.2,l*.7+c*.5)),rough:.85,coat:0,open:X(-.55,.35,c),relief:1}))}const Xw=[9072476,7166544,10848880,8149578,6050388,11902084],Yw=[{count:46,size:[.045,.17],shape:Ka(5,22,32)},{count:46,size:[.045,.15],shape:Ka(8,22,32)},{count:620,size:[.009,.034],shape:Ka(12,5,7)}];Yw.forEach(({count:i,size:[e,t],shape:n})=>{n.deleteAttribute("uv");const r=[],s=[];for(let o=0;o<i;o++){const{x:a,z:c}=qw(),l=ue(e,t,Yt()**2.2),h=new mt().setFromEuler(new Ci(qt(-.3,.3),Yt()*He,qt(-.3,.3))),d=P(l*qt(.95,1.4),l*qt(.55,.85),l),u=new he(vl(Xw)).convertSRGBToLinear().multiplyScalar(qt(.75,1.1));nf(a,c).forEach(f=>{r.push(new de().compose(P(f.x,d.y*.36,f.z),h,d)),s.push(u)})}Kd(n,Cr({relief:{texture:lf(),scale:.5,strength:.7}}),r,al,s)});function jw(i,e,t,n,r,s){const o=qt(.007,.0125),[a,c]=[Math.cos(n),Math.sin(n)],l=Nn(7,2,(u,f)=>{const m=(f*2-1)*o*(1-u**1.7),v=t*u*e+r*u**3*e,x=e*(u-.35*r*u**3),g=.5*Math.abs(m);return P(i.x+(v+g)*a-m*c,x,i.z+(v+g)*c+m*a)}),{uv:h}=l.attributes,d=new Float32Array(h.count*3);for(let u=0;u<h.count;u++){const f=h.getX(u);s.clone().multiplyScalar(ue(.42,1.5,X(0,.6,f))).toArray(d,u*3)}return l.setAttribute("color",new Ie(d,3)),l}const Zw=[11768666,10255432,13085554,8350274,9210448],yu=(i,e)=>$d.mergeBufferGeometries(Array.from({length:i},()=>{const t=Yt()*He,n=.055*Math.sqrt(Yt());return jw(P(n*Math.cos(t),0,n*Math.sin(t)),e*qt(.35,1),qt(.05,.6),t+qt(-.6,.6),qt(0,.65)**1.5,new he(vl(Zw)).convertSRGBToLinear())})),Jw=()=>{const i=new br({vertexColors:!0,roughness:.75,metalness:0,side:Fn,envMapIntensity:.55});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:cn,uHeight:ol}),e.vertexShader=`uniform float uTime, uHeight;
`+e.vertexShader.replace("#include <project_vertex>",`
  vec4 stood = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
  vec2 root = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz;
  float gust = 0.5 + 0.5 * sin(uTime * 0.7 + root.x * 0.35);
  stood.xz += uv.x * uv.x * (0.012 + 0.05 * gust) * vec2(sin(uTime * 2.3 + root.x * 1.7 + position.x * 9.0), cos(uTime * 1.9 + root.y * 1.3));
  // Pushed aside by the locust as it passes.
  vec2 off = stood.xz - vec2(0.0, clamp(stood.z, -2.1, 1.6));
  float near = 1.0 - smoothstep(0.25, 0.95, length(off));
  float press = near * uv.x * exp(-2.5 * uHeight);
  stood.xz += normalize(off + vec2(1e-4, 0.0)) * press * 0.55;
  stood.y *= 1.0 - 0.75 * press;
  vec4 mvPosition = viewMatrix * stood;
  gl_Position = projectionMatrix * mvPosition;`)},i.customProgramCacheKey=()=>"grass",i};[{shape:yu(34,.85),count:20},{shape:yu(22,.55),count:26}].forEach(({shape:i,count:e})=>{const t=Array.from({length:e}).flatMap(()=>{const[r,s,o]=[Yt()*ft,Yt()*ft,qt(.7,1.2)],a=new mt().setFromAxisAngle(P(0,1,0),Yt()*He);return nf(r,s).map(c=>new de().compose(P(c.x,-.01,c.z),a,P(o,o,o)))}),n=Kd(i,Jw(),t,al);gs(r=>n.castShadow=r.shadow>1024)});const xl=.78,uf=It(Jt),pt=It(uf,P(0,xl,0)),df=.1,jt=It(pt,P(0,.05,1.25));jt.scale.setScalar(1.13);jt.rotation.x=df;const na={texture:lf(),scale:2.4,strength:.5},ia=Cr({relief:na}),Q={saddle:ut(.17,.45,11831870,.2),stripe:ut(.2,.13,3809810,0),trim:ut(.12,.62,14729850,.3),thorax:ut(.27,.4,11043903),breast:ut(.33,.48,13480042,.3),tergite:ut(.86,.45,12619316,.3),sternite:ut(.93,.52,14201950,.4),membrane:ut(.72,.4,13213808,.4),head:ut(.04,.46,12159295,.2),face:ut(-.02,.52,13674332,.25),lip:ut(-.07,.54,13081176,.3),palp:ut(-.1,.52,13608552,.35),tegmen:ut(.53,.5,12888956,.5),thigh:ut(.9,.48,12423491,.2),shin:ut(.76,.5,11098172,.3),limb:ut(.62,.46,11634751,.25),jaw:Zi(2757641),spine:Zi(2364171),claw:Zi(1707014),pad:Zi(14268288),ocellus:Zi(15126426),eye:Zi(4859670)},ra={curl:.12,rootShade:.5,coat:.35,shine:.25,sway:.03,segments:3,thinFrom:2},{rr:ec,dir:$w,rnd:_u}=Ct(90210),Qw=.22;function Kw(i){const e=[],t=[];for(let r=0;r<i;r++)e.push(-1,r/i,0,1,r/i,0);e.push(0,1,0);const n=i*2;for(let r=0;r<i-1;r++){const s=r*2;t.push(s,s+1,s+2,s+1,s+3,s+2)}return t.push(n-2,n-1,n),{position:new Oe(e,3),index:t}}const eM={uToLight:{value:hr.map(i=>i.towards)},uLightColour:{value:hr.map(i=>i.colour.clone().multiplyScalar(i.power))}},tM=`
${gl}
attribute vec3 aRoot;
attribute vec3 aDir;
attribute vec3 aCurl;
attribute vec2 aStrand; // radius, phase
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
  vec3 p = strandAt(t);
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vTangent = normalize(mat3(modelViewMatrix) * (aDir + 2.0 * aCurl * t));
  vView = normalize(-view.xyz);
  vAcross = normalize(cross(vTangent, vView));
  vOut = normalize(normalMatrix * aOut);
  float radius = strandRadius(t);
  float least = 0.6 * -view.z * uPixel;
  // Strands right in front of the lens melt away instead of blocking the view.
  vFade = clamp(radius / least, 0.0, 1.0) * smoothstep(0.35, 1.0, -view.z);
  view.xyz += vAcross * position.x * max(radius, least);
  vSide = position.x;
  vAlong = t;
  // Colours drift around the wheel with the shell.
  float hue = aColour.x * 2.0 - 0.5 + uTime * ${ta} + 0.1 * t;
  vColour = hueColour(hue, aColour.y, aColour.z);
  vFog = -view.z;
  gl_Position = projectionMatrix * view;
}`,nM=`
#include <common>
uniform float uRootShade, uCoat, uShine, uFogDensity;
uniform vec3 uToLight[${hr.length}];
uniform vec3 uLightColour[${hr.length}];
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
  for (int i = 0; i < ${hr.length}; i++) {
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
}`;function sa(i,e,t={}){const{curl:n=.18,sway:r=.12,segments:s=4,thinFrom:o=6}=t,a=e.length,c=e.map(z=>({hair:z,key:_u()})).sort((z,H)=>z.key-H.key),l=new Float32Array(a*3),h=new Float32Array(a*3),d=new Float32Array(a*3),u=new Float32Array(a*2),f=new Int8Array(a*4),m=new Uint8Array(a*4),v=new kt;let x=0;c.forEach(({hair:z},H)=>{const U=z.dir.clone().setLength(z.length),A=P().crossVectors(U,$w()).setLength(z.length*n*ec(.3,1)),{hue:F,sat:N,light:L}=z.colour;z.root.toArray(l,H*3),U.toArray(h,H*3),A.toArray(d,H*3),u.set([z.radius*ec(.75,1.2),_u()*6.28],H*2),f.set(z.out.clone().normalize().multiplyScalar(127).toArray(),H*4),m.set([(F+.5)/2,N,L*ec(.82,1.12)].map(q=>Ze(q,0,1)*255),H*4),v.expandByPoint(z.root),x=Math.max(x,z.length)});const{position:g,index:p}=Kw(s),_=new Kc;_.setIndex(p),_.setAttribute("position",g),_.setAttribute("aRoot",new Pn(l,3)),_.setAttribute("aDir",new Pn(h,3)),_.setAttribute("aCurl",new Pn(d,3)),_.setAttribute("aStrand",new Pn(u,2)),_.setAttribute("aOut",new Pn(f,4,!0)),_.setAttribute("aColour",new Pn(m,4,!0)),_.boundingSphere=v.expandByScalar(x*1.3).getBoundingSphere(new Li);const S={value:1},E=new Ht({vertexShader:tM,fragmentShader:nM,side:Fn,alphaToCoverage:!0,uniforms:{...eM,uTime:cn,uPixel:Jo,uWiden:S,uSway:{value:r},uFogColour:{value:ss.color},uFogDensity:{value:ss.density},uRootShade:{value:t.rootShade??.35},uCoat:{value:t.coat??.7},uShine:{value:t.shine??.12}}});let y=a;gs(z=>y=_.instanceCount=Math.ceil(a*z.hair));const R=P(),{center:I,radius:D}=_.boundingSphere;[i].flat().forEach(z=>{const H=new Qe(_,E);H.onBeforeRender=(U,A,F)=>{const N=D*H.matrixWorld.getMaxScaleOnAxis(),L=R.copy(I).applyMatrix4(H.matrixWorld).distanceTo(F.position)-N;_.instanceCount=Math.ceil(y*Ze(o/Math.max(L,.01),Qw,1)),S.value=Math.min(2.2,Math.sqrt(a/_.instanceCount)),E.uniformsNeedUpdate=!0},z.add(H)})}const{rr:tc}=Ct(3344),Rr=10,cs=.175,fo=.235,ff=i=>.262*(1-.6*(i/(Rr-1))**1.35),yl=It(pt,P(0,.02,.06));yl.rotation.y=Math.PI;const wu=(i,e,t,n)=>Nn(18,60,(r,s)=>{const o=Math.min(1,r/.86),a=X(.86,1,r),c=t+n*(2*s-1),l=1+.045*o+.014*ve(o-.93,.05)-.06*a,h=t===0?.03*ve(c,.13):0;return P(i*l*Math.sin(c),e*(l+h)*Math.cos(c),fo*(o-.05*a))}),xn=new ln({rough:.32,coat:.75}),pf=[];for(let i=0;i<Rr;i++){const e=ff(i),t=P(0,0,i*cs),n=s=>{const o=(s-t.z)/fo;return{dark:.85*ve(o-.72,.13),pale:X(.86,.95,o),deep:X(.22,.02,o)}},r=(s,o)=>({x:a,y:c,z:l})=>{const{dark:h,pale:d,deep:u}=n(l+t.z),f=Math.abs(a)/e,m=o*ve(f-.55,.07)*ve((l/fo-.42)*1.2,.13),v=wt(wt(s,Q.stripe,Math.max(h,.8*m)),Q.trim,.75*d);return{...v,glow:s.glow,hue:v.hue+.04*f*f,light:v.light*(1-.45*u)*(1+.2*o*X(-.02,-.08,c)),open:1-.55*u}};xn.add(wu(e,e*1.12,0,1.78),r(Q.tergite,1),t),xn.add(wu(e*.95,e*1.04,Math.PI,1.3),r(Q.sternite,0),t),xn.add(Ft(e*.95,e*1.02,.16,12,28),{...Q.membrane,rough:.7,coat:.1,open:.55},P(0,0,t.z+.12)),i>0&&i<9&&Ke.forEach(s=>{const o=on(P(s*e*1,-.075*(1-.05*i),t.z+.075),P(s,-.25,0));xn.add(new mr(.0115,.005,8,18),{...Q.spine,rough:.3},o)});for(let s=0;s<110;s++){const o=Math.PI+tc(-2.2,2.2),a=P(Math.sin(o),Math.cos(o),0);pf.push({root:P(e*1.03*Math.sin(o),e*1.1*Math.cos(o),t.z+fo*tc(.3,.95)),out:a,dir:a.clone().multiplyScalar(.4).add(P(0,0,1)),length:tc(.014,.036),radius:.0012,colour:Ne(Q.sternite,.9)})}}Ke.forEach(i=>{const e=on(P(i*.262,.045,.1),P(i,.12,0)),t=n=>n.scale(.72,1.15,1);xn.add(t(new mr(.064,.013,12,40)),{...Ne(Q.tergite,.6),relief:.3},e),xn.add(t(Ft(.06,.06,.008,10,28)),({x:n,y:r})=>({...Q.trim,light:ue(.3,.62,X(0,.05,Math.hypot(n,r))),rough:.12,coat:1,relief:0}),e)});const Rn=Rr*cs,rr=ff(Rr-1);xn.add(Lr(Tt(0,0,0,rr*.75,.03,.1),{centre:P(),reach:.14,rings:18,sides:28}),Ne(Q.tergite,.95),P(0,rr*.62,Rn+.02)).add(Ft(rr*.85,rr*.8,.12,18,28),Ne(Q.sternite,.8),P(0,0,Rn));Ke.forEach(i=>{xn.add(Ar(.1,Gt(e=>.021*(1-.8*e),.1,.06),{rings:10,sides:12}),Ne(Q.sternite,1.05),on(P(i*rr*.72,rr*.35,Rn+.03),P(i*.35,.2,1))),[1,-1].forEach(e=>{const t=new cr([P(i*.034,e*.03,Rn+.03),P(i*.038,e*.026,Rn+.13),P(i*.034,e*.034,Rn+.2),P(i*.03,e*.07,Rn+.245)]);xn.add(os(t,Gt(n=>.031*(1-n)**.7+.004,.1,.04),{rings:20,sides:12}),({z:n})=>({...wt(Q.sternite,Q.jaw,X(Rn+.12,Rn+.2,n)),rough:.24,coat:1,relief:.3}))})});const yc=sl(xn.geometry(),Array.from({length:Rr},()=>cs),Cr({relief:na,skinning:!0}),yl);yc.forEach((i,e)=>{const t=pf.filter(({root:n})=>Math.min(Rr-1,Math.floor(n.z/cs))===e);t.forEach(({root:n})=>n.z-=e*cs),sa(i,t,ra)});const mf=Ct(8642),{rr:ao}=mf,Lo=P(.082,.135,.208),In={at:P(.196,.13,.058),size:P(.082,.172,.118)},gf=Lr(i=>Qd(.045,Tt(0,.13,-.03,.232,.2,.2)(i),Tt(0,-.1,-.02,.21,.24,.17)(i),Tt(0,-.04,.09,.145,.27,.115)(i),Tt(0,.06,.19,.036,.23,.034)(i),Tt(0,.285,.085,.07,.036,.135)(i),Tt(0,-.285,.115,.13,.05,.05)(i),...Ke.map(e=>Tt(e*Lo.x,Lo.y,.18,.05,.05,.03)(i)),...Ke.map(e=>Tt(e*.14,-.2,.03,.075,.12,.1)(i))),{centre:P(0,0,0),reach:.55,rings:130,sides:150}),Mu=({x:i,y:e,z:t})=>{const n=Math.abs(i),r=X(.05,.12,t),s=ve(e+.225-.5*i*i,.007)*X(.145,.125,n)*r,o=ve(n-.044-.05*X(0,-.2,e),.008)*X(-.215,-.17,e)*X(.27,.2,e)*r,a=ve(n-.158+.12*(e+.05)**2,.007)*X(-.27,-.24,e)*X(-.02,-.06,e)*X(0,.05,t),c=ve(i,.005)*X(.27,.3,e)*X(.12,.05,t);return Math.max(s,.7*o,a,.8*c)},ni=new ln({rough:.3,coat:.9,relief:.75});ni.add(vs(gf,i=>i.multiplyScalar(1-.016*Mu(i))),i=>{const e=Math.abs(i.x),t=Mu(i),n=X(0,-.06,i.y)*X(-.29,-.2,i.y),r=e-.19-.12*(i.y+.05),s=n*ve(r,.018)*X(-.03,.02,i.z),o=Math.max(n*ve(r+.038,.014)*X(-.03,.02,i.z),.7*ve(e-.034,.009)*X(.12,.17,i.z)),a=X(.2,.25,i.y)*ve(e-.085,.022)*X(.12,0,i.z),c=wt(wt(Q.head,Q.face,X(.08,-.18,i.y)),Q.trim,o),l=Math.max(s,.8*a);return{...wt(c,Q.stripe,l),glow:Q.head.glow,light:ue(c.light,Q.stripe.light,l)*(1-.65*t),open:1-.65*t}});ni.add(Lr(i=>Math.max(Tt(0,0,0,.118,.088,.03)(i),.022-Math.hypot(i.x,i.y+.092)),{centre:P(),reach:.14,rings:30,sides:48}),({x:i,y:e})=>({...Ne(Q.lip,ue(.7,1.1,X(.07,0,e))*(1-.35*ve(i,.008))),relief:.5}),P(0,-.36,.118));Ke.forEach(i=>{const e=_n(i,Lo),t=P(i*.4,.2,1);ni.add(new mr(.042,.0105,14,36),{...Ne(Q.head,.7),relief:.3},on(e.clone().add(P(0,0,-.012)),t)),ni.add(Ft(.036,.036,.012,10,20),{...Q.membrane,rough:.7,coat:.1},on(e.clone().add(P(0,0,-.014)),t)),ni.add(vs(new mr(1,.1,12,60),n=>n.set(n.x*In.size.z*.99,n.y*In.size.y*.99,n.z*.09)),{...Ne(Q.trim,.85),relief:.2},on(P(i*.19,In.at.y,In.at.z),P(i,0,.12)))});[P(0,.055,.224),P(-.062,.215,.158),P(.062,.215,.158)].forEach(i=>{const e=on(i,P(i.x*4,.12,1));ni.add(Ft(.0165,.0165,.009,10,18),{...Q.ocellus,rough:.12,coat:1,relief:0},e),ni.add(new mr(.0165,.004,8,22),{...Ne(Q.head,.45),relief:0},e)});ni.build(jt,ia);const iM=Cr({eye:Lw(26),env:1.7});Ke.forEach(i=>{const e=new Td(1,96,48);Ko(e,({y:n,z:r})=>{const s=.5+.5*Math.sin((r-.18*n*n)*21);return{...Ne(Q.eye,ue(.35,1.5,s*s)*(1-.35*X(.4,.95,n))),rough:.14,coat:1}});const t=as(e,iM,jt);t.position.copy(_n(i,In.at)),t.scale.copy(In.size),t.rotation.set(.05,-i*.12,-i*.08)});const rM=Ke.map(i=>{const e=It(jt,P(i*.125,-.3,.045)),t=new ln({...Q.jaw,rough:.24,coat:1,relief:.4}),n=new jo(P(i*.01,.04,-.01),P(i*.02,-.08,.02),P(-i*.09,-.125,.045));t.add(os(n,Gt(r=>.062*(1-r)**.6+.008,.12,.05),{rings:24,sides:18}),({y:r})=>wt(Q.face,Q.jaw,X(0,-.06,r)));for(let r=0;r<4;r++)t.add(Ar(.03-.003*r,Gt(s=>.012*(1-s),.02,.05),{rings:5,sides:8}),{},on(n.getPoint(.6+.12*r),P(-i,-.5,.15)));return t.build(e,ia),{hinge:e,s:i}}),sM=i=>Ke.every(e=>Math.hypot((i.x-e*In.at.x)/.1,(i.y-In.at.y)/.19,(i.z-In.at.z)/.135)>1);sa(jt,hw(gf,620,mf,(i,e)=>e.z>-.2&&sM(i)).map(({point:i,normal:e})=>{const t=X(-.12,-.28,i.y);return{root:i,out:e,dir:e.clone().add(P(ao(-.3,.3),ao(-1.1,-.4),ao(0,.3))),length:ue(.014,.05,t)*ao(.6,1.3),radius:.0012,colour:Ne(Q.face,.95)}}),{...ra,thinFrom:2.5});const{rnd:vf,rr:Co}=Ct(7788),xf=Cr({relief:{...na,strength:.25},skinning:!0}),yf=P(0,0,1);function _f(i,e,t,n,r,s,o){const a=P(Math.cos(e),Math.sin(e),0),c=a.clone().multiplyScalar(t*.9).setZ(n);i.add(Ar(r,l=>.0014*(1-l),{rings:1,sides:3}),{...Ne(o,.7),coat:0},on(c,a.setZ(s)))}const an=26,ws=[{length:.085,from:.034,to:.031},{length:.05,from:.026,to:.024}],ls=Array.from({length:an},(i,e)=>{const t=e/(an-1),n=ue(.0185,.0105,t);return ws[e]??{length:ue(.052,.047,t),from:n,to:n*1.08}}),oM=12;function _l(i){const e=Math.min(an-1,Math.floor(i*an+1e-6));return{joint:e,along:Ze(i*an-e,0,1)}}const wf=ls.map(({length:i})=>i),_c=tf(wf),bu=i=>{const{joint:e,along:t}=_l(i);return _c[e]+t*ls[e].length},Su=i=>{const e=_c.findIndex(n=>n>i),t=e<0?an-1:Math.max(0,e-1);return(t+(i-_c[t])/ls[t].length)/an};function wc(i){const{joint:e,along:t}=_l(i);return e<ws.length?Math.sin(Math.PI*Ze(t*1.02,0,1))**.35:Math.sin(Math.PI*t**1.3)**.4}function Eu(i){const{joint:e,along:t}=_l(i);return ue(ls[e].from,ls[e].to,t)*(e<ws.length?.72+.28*wc(i):.84+.2*wc(i))}const[Tu,aM]=[ut(.02,.5,11568196),ut(.56,.5,5911576)],Au=i=>({...Tu,...wt(Tu,aM,i)});function cM(){const i=new ln({rough:.36,coat:.6,relief:.3}),e=Ar(1,Gt(Eu,.001,.004),{rings:an*oM,sides:10});i.add(vs(e,t=>t.setZ(bu(t.z))),({z:t})=>Ne(Au(Su(t)),.35+.75*wc(Su(t))));for(let t=2*ws.length;t<2*an;t++){const n=(t+.6)/(2*an),r=vf()*He;for(let s=0;s<9;s++)_f(i,r+s/9*He+Co(-.2,.2),Eu(n),bu(n),Co(.01,.02),1.3,Au(n))}return i.geometry()}const lM=cM(),Mf=Ke.map(i=>{const e=It(jt,_n(i,Lo)),t=P(i*.42,.85,1).normalize().applyQuaternion(jt.quaternion.clone().invert());e.quaternion.setFromUnitVectors(yf,t);const n=sl(lM,wf,xf,e),r=n.map((s,o)=>o<ws.length?{x:0,y:0}:{x:.012+.02*o/(an-1),y:i*.014});return{joints:n,rest:r,s:i}}),bf=[{at:P(.155,-.33,.06),heading:P(.3,-1,.4),lengths:[.055,.05,.085,.085,.09],radius:.023,pace:5},{at:P(.06,-.385,.035),heading:P(.2,-1,.25),lengths:[.045,.05,.065],radius:.018,pace:7}],hM=[0,.35,-.5,.3,.25];function uM(i,e){const t=new ln({rough:.36,coat:.65,relief:.4});return i.reduce((n,r,s)=>{const o=s===i.length-1,a=e*(1-s*.1),c=Gt(l=>a*(.72+.32*l+.12*Math.sin(Math.PI*l))+(o?.007*l:0),.14,o?.3:.12);t.add(Ar(r*1.04,c,{rings:16,sides:14}),({z:l})=>Ne(Q.palp,(.6+.5*Math.min(1,l/r*3))*(1+.1*s)),P(0,0,n));for(let l=0;l<40;l++){const h=Co(.1,.97),d=vf()*He;_f(t,d,c(h),n+h*r,Co(.014,.034),1.1,Q.palp)}return n+r},0),t.geometry()}const dM=bf.map(({lengths:i,radius:e})=>uM(i,e)),fM=Ke.flatMap(i=>bf.map(({at:e,heading:t,lengths:n,pace:r},s)=>{const o=It(jt,_n(i,e));return o.quaternion.setFromUnitVectors(yf,_n(i,t).normalize()),{joints:sl(dM[s],n,xf,o),rest:hM,pace:r,s:i}}));function Ro(i,e,t,n,r,s=Q.spine){const o=on(e,t),a=new jo(P(),P(0,n*.07,n*.5),P(0,0,n));i.add(os(a,Gt(c=>r*(1-.92*c),.02,.03),{rings:7,sides:7}),({z:c})=>({...c/n>.55?Q.spine:s,rough:.25,coat:.9,relief:.2}),o),i.add(Ft(r*1.45,r*1.45,r,6,9),{...Ne(s,.8),rough:.4},o)}const wl=({rnd:i,rr:e},t,n,r,s,o)=>Array.from({length:r},()=>{const a=e(.03,.98),c=i()*He,l=P(0,Math.cos(c),Math.sin(c));return{root:l.clone().multiplyScalar(n(a)*.94).setX(a*t),out:l,dir:l.clone().multiplyScalar(e(.45,.9)).setX(1),length:e(...s),radius:.0013,colour:o}}),pM=[.42,.2,.38],yi=.4,mM=Ct(4455);function Lu(i,e,t){const{rnd:n,rr:r}=mM,s=new ln({rough:.34,coat:.7,relief:.5}),o=(u,f)=>P(i-u*Math.cos(yi)-f*Math.sin(yi),-u*Math.sin(yi)+f*Math.cos(yi),0),a=new cr([P(),P(i*.16,-i*.07,0),o(i*.6,.042*e),o(i*.3,.032*e),o(.02,.036*e)]),c=u=>(.025-u*.002)*e,l=P(Math.sin(yi),-Math.cos(yi),0);pM.reduce((u,f,m)=>{const v=u+f,x=new cr([0,.33,.67,1].map(p=>a.getPointAt(Math.min(1,ue(u,v,p)))));s.add(os(x,Gt(p=>c(m)*(.68+.4*p),.08,.1),{rings:16,sides:16}),({x:p,y:_})=>Ne(t,(1.05-.08*m)*X(-.4,.3,(p+_)/i+.3)));const g=[3,1,0][m];for(let p=0;p<g;p++){const _=a.getPointAt(u+f*(p+.75)/(g+.3)).addScaledVector(l,c(m)*.72);Ke.forEach(S=>s.add(Ft(.026*e,.013*e,.0125*e,9,14),{...Q.pad,rough:.6,coat:.15},_.clone().setZ(S*.0095*e)))}return v},0);const h=a.getPointAt(1);Ke.forEach(u=>{const f=new cr([P(-.012,0,u*.006),P(.026,.017,u*.026),P(.058,.002,u*.042),P(.068,-.026,u*.044)].map(m=>m.multiplyScalar(e).add(h)));s.add(os(f,Gt(m=>.0105*e*(1-.86*m),.04,.05),{rings:16,sides:10}),({x:m})=>({...Ne(Q.claw,1+2.5*X(.045,0,m-h.x)),rough:.2,coat:1,relief:0}))}),s.add(Ft(.03*e,.013*e,.022*e,12,18),{...Ne(Q.pad,.85),rough:.5,coat:.25,relief:.3},h.clone().add(P(.026*e,-.008*e,0)));const d=Array.from({length:170},()=>{const u=n(),f=n()*He,m=P(0,Math.cos(f),Math.sin(f));return{root:a.getPointAt(u).addScaledVector(m,c(u*2)*.9),out:m,dir:m.clone().add(a.getTangentAt(u)),length:r(.012,.028),radius:.0012,colour:Ne(t,.9)}});return{shape:s.geometry(),hairs:d}}const Sf=Ct(6677),gM=new Tr([[0,.085],[.04,.14],[.14,.198],[.28,.2],[.46,.152],[.64,.1],[.8,.067],[.9,.072],[.965,.09],[1,.072]].map(([i,e])=>new j(i,e))),nc=Array.from({length:401},(i,e)=>gM.getPoint(e/400));function Ef(i){const e=Math.max(1,nc.findIndex(({x:r})=>r>=i)),[t,n]=[nc[e-1],nc[e]];return ue(t.y,n.y,Ze((i-t.x)/Math.max(n.x-t.x,1e-6),0,1))}const vM=19,Po=.74,Cu=(i,e)=>X(Po-.03,Po-.12,Math.abs(e))*X(.05,.1,i)*X(.84,.76,i);function Ru(i,e){const t=i*vM+1.15*Math.abs(e),n=t-Math.floor(t);return sn(1-Math.abs(n-.42)/.42)*(1-.8*ve(e,.045))}function xM(i){const e=new ln({rough:.3,coat:.85,relief:.6}),t=r=>{const s=Math.cos(r*He);return Math.sign(s)*(1-(1-Math.abs(s))**.82)},n=Nn(230,84,(r,s)=>{const o=t(s),a=-Math.sign(Math.sin(s*He))||1,c=Ef(r)*(o>0?1.05:.95),l=c*ue(.5,.8,X(.6,.95,r)),h=(1-Math.abs(o)**3.4)**.62,d=.011*ve(Math.abs(o)-Po,.045)*X(.02,.08,r)*X(.94,.86,r),u=o<-.86?.02*X(.2,.5,r)*ve(o+1,.1):0,f=l*h+d+Cu(r,o)*(.0105*Ru(r,o)-.006),m=o>.97?.008*X(.05,.15,r)*X(.9,.8,r):0,v=Math.sqrt(1-Math.max(0,1-r/.02,1-(1-r)/.02)**2);return P(ue(-.045,i,r),(o*c+m+u)*v,a*f*v)});return e.add(n,({x:r,y:s},o,{x:a,y:c})=>{const l=t(c),h=Cu(a,l),d=Ru(a,l),u=ve(Math.abs(l)-Po,.05)*X(.02,.08,a),f=Math.max(...[.24,.45,.65].map(_=>ve(a-_-.05*l,.035)))*X(.1,.75,l),m=X(.905,.93,a),v=ve(a-.865,.022),x=Math.max(.75*u,.6*h*d,v),g=Math.max(.55*h*(1-d),.85*f,.92*m),p=wt(wt(Q.thigh,Q.trim,x),Q.stripe,g);return{...p,glow:Q.thigh.glow*(1-.4*m),hue:ue(Q.thigh.hue,p.hue,.35)+.05*l,light:p.light*(1-.4*X(.05,0,r/i)),open:(1-.55*h*(1-d))*(.8+.2*X(-.15,0,s))}}),Ke.forEach(r=>{e.add(Ft(.082,.056,.018,16,28),({x:s,y:o})=>({...wt(Q.stripe,Q.thigh,.75*X(.3,1,Math.hypot(s/.082,o/.056))),glow:.5*Q.thigh.glow,relief:.3}),P(i-.03,-.028,r*.062))}),{shape:e.geometry(),hairs:yM(i)}}function yM(i){const{rnd:e,rr:t}=Sf;return Array.from({length:460},()=>{const n=t(.06,.9),r=e()<.5?1:-1,s=t(-.5,.5),o=P(0,r,s).normalize();return{root:P(n*i,r*Ef(n)*.97,s*.05),out:o,dir:P(.8,r,s),length:t(.014,.036),radius:.0013,colour:Ne(Q.thigh,1.1)}})}function _M(i){const e=r=>.049*(1-.24*X(0,.35,r))+.006*X(.7,1,r)+.012*ve(r-.985,.03)-.008*ve(r-.06,.03),t=new ln({rough:.28,coat:.9,relief:.6});t.add(Qo(i,Gt(e,.025,.018),{rings:80,sides:28,section:r=>1-.1*Math.abs(Math.sin(r))+.06*ve(Math.abs(r-Math.PI)-2.6,.2)}),({x:r})=>{const s=r/i,o=wt(Q.shin,Q.trim,.85*ve(s-.125,.035));return{...o,glow:Q.shin.glow,light:o.light*(1-.72*X(.075,.03,s))*(1-.3*X(.93,1,s))}}),t.add(Ft(.048,.044,.042,14,20),Ne(Q.shin,.5),P(i,0,0));const n={...Q.trim,glow:.4*Q.trim.glow};return Ke.forEach(r=>{for(let s=0;s<10;s++){const o=.24+.074*(s+(r>0?0:.25));Ro(t,P(o*i,e(o)*.86,r*.024),P(.62,1,r*.5),ue(.075,.105,s/9),.0108,n)}[.75,-.45].forEach(s=>Ro(t,P(i*.982,s*.038,r*.034),P(1,s*.55,r*.5),s>0?.135:.165,.0145,n))}),{shape:t.geometry(),hairs:wl(Sf,i,e,700,[.018,.045],Ne(Q.shin,1.05))}}const Tf=Ct(5566),Af=[{root:P(.14,-.2,.95),hip:P(.26,-.29,1.02),foot:P(.72,0,1.62),coxa:.085,femur:.52,tibia:.53,tarsus:.27,knee:P(.45,1,.1),tucked:P(.18,-.22,.42),hind:!1},{root:P(.18,-.22,.56),hip:P(.32,-.3,.52),foot:P(1.08,0,.42),coxa:.095,femur:.56,tibia:.6,tarsus:.3,knee:P(.45,1,0),tucked:P(.32,-.3,-.22),hind:!1},{root:P(.17,-.12,.17),hip:P(.4,-.13,.06),foot:P(.76,0,-1.02),coxa:.13,femur:1.32,tibia:1.3,tarsus:.4,knee:P(.32,.6,-1),tucked:P(.16,-.62,-.12),hind:!0}];function wM({femur:i}){const e=n=>.062*Math.sin(Math.PI*(.1+.82*n))**.5*(1-.28*n)+.008,t=new ln({rough:.3,coat:.85,relief:.85});return t.add(Qo(i,Gt(e,.05,.04),{rings:40,sides:28,section:n=>(1-.2*Math.abs(Math.sin(n)))*(1+.05*ve(Math.abs(Math.sin(n))-.75,.12))*(1-.14*ve(Math.cos(n)+1,.12))}),({x:n,y:r})=>{const s=n/i,o=Math.max(ve(s-.42,.05),ve(s-.7,.045))*X(-.03,.02,r),a=wt(Q.limb,Q.stripe,.75*o);return{...a,light:a.light*(1-.45*X(.87,1,s))*(1-.35*X(.12,0,s)),open:.75+.25*X(-.05,.02,r)}}),t.add(Ft(.037,.039,.033,14,18),Ne(Q.limb,.55),P(i,0,0)),{shape:t.geometry(),hairs:wl(Tf,i,n=>e(n)*.86,320,[.014,.03],Ne(Q.limb,.9))}}function MM({tibia:i}){const e=n=>.034*(1-.26*n)+.003+.01*ve(n-.98,.05),t=new ln({rough:.3,coat:.85,relief:.8});return t.add(Qo(i,Gt(e,.03,.02),{rings:40,sides:20,section:n=>1+.05*Math.cos(4*n)}),({x:n})=>Ne(Q.limb,(1.08-.45*X(.9,1,n/i))*(1-.45*X(.09,0,n/i)))),t.add(Ft(.026,.027,.025,12,16),Ne(Q.limb,.55),P(i,0,0)),Ke.forEach(n=>{for(let r=0;r<7;r++){const s=.3+.095*r;Ro(t,P(s*i,-e(s)*.8,n*.017),P(.75,-.7,n*.45),.062,.0072)}[-.6,.5].forEach(r=>Ro(t,P(i*.975,r*.03,n*.026),P(1,r*.6,n*.5),.07,.0078))}),{shape:t.geometry(),hairs:wl(Tf,i,e,420,[.016,.036],Ne(Q.limb,.95))}}function bM({shape:i,hairs:e}){const t=Ke.map(()=>It(pt)),n=t.map((r,s)=>{const o=It(r);return o.scale.z=Ke[s],as(i,ia,o),o});return sa(n,e,ra),t}const bi=Af.flatMap((i,e)=>{const t=i.hind?[xM(i.femur),_M(i.tibia),Lu(i.tarsus,1.3,Q.shin)]:[wM(i),MM(i),Lu(i.tarsus,1,Q.limb)],[n,r,s]=t.map(bM);return Ke.map((o,a)=>{const c=_n(o,i.foot);return{plan:i,s:o,femur:n[a],tibia:r[a],tarsus:s[a],hip:_n(o,i.hip),tucked:_n(o,i.tucked),home:c,toe:c.clone(),lift:c.clone(),target:c.clone(),phase:e===1==o<0?.5:0,swinging:!1,airborne:0,stretch:0}})}),Ml=13,Io={uOpen:{value:0},uBend:{value:0}},Lf=`
uniform float uOpen, uBend;
vec3 fanAt(vec2 at) {
  float back = at.x;
  float turn = mix(0.05, 1.62, uOpen) - back * mix(0.03, 1.56, uOpen);
  float fold = back * ${Ml}.0;
  float crease = abs(fract(fold) * 2.0 - 1.0) * 2.0 - 1.0;
  float reach = 2.62 * (1.0 - 0.22 * smoothstep(0.0, 0.35, back) - 0.18 * smoothstep(0.5, 1.0, back));
  // The edge is scalloped between the folds.
  reach *= 1.0 - 0.025 * smoothstep(0.4, 1.0, at.y) * (1.0 - crease * crease) * step(0.09, back);
  float r = at.y * reach;
  float x = r * sin(turn), z = -r * cos(turn);
  float pleat = 0.032 * r * crease * mix(1.0, 0.4, uOpen) * smoothstep(0.0, 0.1, back);
  float belly = 0.07 * uOpen * sin(3.1416 * at.y) * sin(3.1416 * min(1.0, back * 1.2));
  return vec3(x, pleat + belly - uBend * x * x * (0.55 + 0.9 * back), z);
}
`,SM=`
  vec3 fanHere = fanAt(uv);
  vec3 fanRound = fanAt(uv + vec2(0.004, 0.0)) - fanAt(uv - vec2(0.004, 0.0));
  vec3 fanOut = fanAt(uv + vec2(0.0, 0.01)) - fanAt(uv - vec2(0.0, 0.01));
  vec3 objectNormal = normalize(cross(fanOut, fanRound) + vec3(0.0, 1e-7, 0.0));`,EM=`
  vec4 film = texture2D(map, vUv);
  diffuseColor.rgb = mix(${si?`hueColour(0.86 + uTime * ${ta} + 0.25 * film.g, 0.8, 0.5)`:"vec3(0.62, 0.42, 0.16)"}, vec3(0.1, 0.05, 0.04), film.b) * film.r * film.r;
  diffuseColor.a *= film.a;`,TM=`
  {
    float facing = saturate(abs(dot(normal, geometry.viewDir)));
    float path = (0.9 + 1.7 * film.g) * sqrt(1.0 - 0.45 * (1.0 - facing * facing)) + uTime * ${ta};
    vec3 bands = 0.5 + 0.5 * cos(6.2832 * (path * vec3(1.5, 1.85, 2.3) + 0.5));
    // A real wing shows only a hint of the film's colours, over a warm clear sheen.
    bands = mix(vec3(0.5, 0.45, 0.36), bands, ${si?"1.0":"0.25"});
    vec3 tint = bands * bands * 2.6 * film.r * film.r;
    vec3 gleam = min(tint * (reflectedLight.indirectSpecular * 2.2 + reflectedLight.directSpecular * 0.35), 0.7);
    reflectedLight.indirectSpecular = gleam;
    reflectedLight.directSpecular = vec3(0.0);
    // The sun shines through from behind.
    float through = saturate(-dot(normal, geometry.viewDir) * dot(normal, directionalLights[0].direction) + 0.15);
    reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * through * 0.3;
    // The clear parts still reflect, so shine makes them less see-through.
    diffuseColor.a = min(1.0, diffuseColor.a + 0.9 * linearToRelativeLuminance(gleam));
  }`,AM=i=>{Object.assign(i.uniforms,Io),i.vertexShader=Lf+i.vertexShader.replace("#include <beginnormal_vertex>",SM).replace("#include <begin_vertex>","vec3 transformed = fanHere;")};function LM({pattern:i,relief:e}){const t=new br({map:i,normalMap:e,roughness:.24,metalness:0,side:Fn,transparent:!0,depthWrite:!1,envMapIntensity:1.3});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{uTime:cn}),AM(n),n.fragmentShader=`uniform float uTime;
${gl}
`+n.fragmentShader.replace("#include <map_fragment>",EM).replace("#include <aomap_fragment>",TM)},t.customProgramCacheKey=()=>"membrane",t}function CM(){const i=new Hc({depthPacking:Ku,side:Fn});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Io),e.vertexShader=Lf+e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = fanAt(uv);"),e.fragmentShader=e.fragmentShader.replace("void main() {",`void main() {
  if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 0.5) discard;`)},i}const{rnd:RM,rr:ic}=Ct(2718),fn=(i,e,...t)=>({path:t,width:[i,e]}),po=(i,e)=>Array.from({length:i},(t,n)=>e(n/(i-1),n)),Mc={fore:P(.05,.352,.62),hind:P(.07,.32,.42)},PM=[fn(5,2.4,[0,.62],[.15,.78],[.5,.83],[.8,.79],[.985,.6]),fn(4.6,2.2,[0,.58],[.15,.71],[.5,.76],[.8,.7],[.99,.5]),fn(3.4,1.8,[0,.67],[.12,.88],[.4,.95],[.72,.965]),...po(20,i=>{const e=.14+.72*i;return fn(1.9,1.1,[e,.82-.03*ve(i-1,.3)],[e+.03,.9],[e+.055,ue(.985,.88,X(.7,1,i))])}),...po(7,i=>{const e=[0,.55-.07*i],t=[.5-.1*i,ue(.68,.24,i)],n=[ue(.985,.84,i*i),ue(.46,.05,i)],r=[ue(t[0],n[0],.45),ue(t[1],n[1],.45)];return[fn(3.1,1.4,e,[.16,ue(.64,.36,i)],t,r,n),fn(2,1.1,r,[ue(r[0],n[0],.55),ue(r[1],n[1],.5)-.03],[n[0]-.035,Math.max(.03,n[1]-.055)])]}).flat(),...po(4,i=>fn(2.6,1.5,[0,.46-.24*i],[.2,ue(.29,.1,i)],[ue(.66,.36,i),.03]))],IM=Array.from({length:74},()=>{const i=ue(.12,.97,RM()**.8);return{at:[i,ic(.1,.93)],size:ue(.006,.017,i)*ic(.6,1.25),turn:ic(-.5,.5)}}),Do={length:2.78,chord:.62},Cf=i=>{const e=(i>.72?Math.sqrt(Math.max(0,1-((i-.72)/.28)**2.2)):1)*ue(1,.9,X(.3,.8,i)),t=ue(.42,1,X(0,.24,i)),n=ue(.42,.5,X(0,.24,i));return[Ze(n-.5*t*e,0,1),Ze(n+.5*t*e,0,1)]},DM=(i,e)=>{const t=ue(.17,.09,X(0,.9,i)),n=ue(.105,.085,i),r=ue(1.32,1.42,i),s=e*Do.chord-.045,o=.1*X(.05,.7,i);let a=Math.min(s,t)-o,c=-.16*Math.abs(a+Mc.fore.x);if(s>t){const l=Ze((s-t)/n,0,r),h=Math.max(0,s-t-n*r);a+=n*Math.sin(l)+h*Math.cos(r),c-=n*(1-Math.cos(l))+h*Math.sin(r)}return P(a,c-.1*i*i-.05*i,-i*Do.length)},Rf=(i,e)=>P(e*Do.chord,.05*Math.sin(Math.PI*e)-.03*i*i,-i*Do.length),FM=(i,e)=>Rf(i,e).add(P(0,.62*i*i*i+.12*i*i*(.5-e),0)),NM=i=>Nn(110,36,(e,t)=>{const[n,r]=Cf(e);return i(e,ue(n,r,t))});function co(i,e,t){const[n,r]=[i,e].map(s=>s.attributes[t].array);return new Ie(n.map((s,o)=>s-r[o]),3)}function zM(){const[i,e,t]=[DM,Rf,FM].map(NM);i.morphTargetsRelative=!0,i.morphAttributes={position:[co(e,i,"position"),co(t,e,"position")],normal:[co(e,i,"normal"),co(t,e,"normal")]};const{uv:n}=i.attributes;for(let r=0;r<n.count;r++){const[s,o]=Cf(n.getX(r));n.setY(r,ue(s,o,n.getY(r)))}return Ko(i,(r,s,{x:o,y:a})=>({...Q.tegmen,hue:Q.tegmen.hue+.06*(a-.5),light:Q.tegmen.light*ue(.7,1,X(0,.2,o))*(1+.3*ve(a-.12,.1)),coat:.6,rough:.4,relief:.3}))}const Pu=Rw(PM,IM),BM=Cr({pattern:Pu.pattern,patternRelief:Pu.relief,relief:na,side:Fn,morphing:!0}),OM=[fn(7,4,[.012,0],[.012,.5],[.012,.98]),fn(6,3,[.05,0],[.05,.5],[.05,.98]),...po(Ml*2+1,(i,e)=>fn(e%2?2.2:3.6,e%2?1.4:2,[Ze(i,.004,.996),0],[Ze(i,.004,.996),.985]))],UM=new ds(1,1,Ml*8,18),HM=LM(Pw(OM)),GM=CM(),kM=zM(),VM=Ke.map(i=>{const e=a=>{const c=It(pt,_n(i,a));return c.scale.x=i,It(c)},t=e(Mc.fore),n=It(t),r=as(kM,BM,n);r.position.y=i<0?.012:0,r.frustumCulled=!1;const s={stroke:e(Mc.hind)},o=as(UM,HM,s.stroke);return o.customDepthMaterial=GM,o.receiveShadow=!1,o.renderOrder=5,o.frustumCulled=!1,{fore:{stroke:t,sweep:n,front:r},hind:s}}),WM=Ct(1122),{rr:mi,rnd:qM}=WM,oi=new ln({rough:.34,coat:.7}),XM=new Tr([[0,.415],[.34,.386],[.7,.302],[.95,.13],[1.02,-.08],[.93,-.27]].map(([i,e])=>new j(i,e))),YM=[{at:.3,depth:.7,from:.12},{at:.44,depth:.8,from:.1},{at:.6,depth:1,from:-1}],bc=(i,e)=>Math.max(...YM.map(({at:t,depth:n,from:r})=>n*ve(i-t-.035*Math.sin(e*5),.011)*X(r,r+.08,e)*X(.86,.74,e))),bl=(i,e,t)=>{const n=2*e-1,r=Math.abs(n),{x:s,y:o}=XM.getPoint(r),a=.292+.07*X(.55,1,i)+.022*X(.3,0,i)-t,c=ue(1.2,1.1,r)-.03*ve(r-.55,.2),l=ue(.16,.66,X(0,.95,r))-.02*ve(r-.5,.2),d=.014*Math.max(ve(i,.02),ve(i-1,.018),ve(r-1,.03))-.017*bc(i,r)-t,u=.022*ve(n,.035)*(1-.7*bc(i,1)),f=1-.1*X(.22,0,i)-.085*X(.5,1,i)**1.5;return P(Math.sign(n)*s*(a+d),o*(1+d)*(o>0?f:1)+u*ue(1,.4,i),ue(c,l,i))},Pf=Pt(6,6,4,404),jM=Pt(30,30,2,405);oi.add(Nn(110,120,(i,e)=>bl(i,1-e,0)),({x:i,z:e},t,{x:n,y:r})=>{const s=Math.abs(2*r-1),o=ue(Pf(i+.5,e),jM(i+.5,e),.4),a=bc(n,s),c=ve(s-.55,.07)*X(.02,.1,n)*(.75+.5*o)*(1-.8*ve(n-.52,.04)),l=Math.max(ve(s,.035),.9*X(.86,.95,s),.7*ve(s-.44,.03)),h=wt(wt(Q.saddle,Q.trim,l),Q.stripe,Math.min(1,c*1.1));return{...h,glow:ue(Q.saddle.glow,.7*Q.saddle.glow,c),light:h.light*(.74+.5*o)*(1-.6*a)*(1-.35*ve(n-1,.012)),open:1-.7*a,rough:ue(.33,.5,c),coat:ue(.8,.35,c),relief:1}});oi.add(Nn(20,40,(i,e)=>bl(i,e,.02)),{...Ne(Q.saddle,.3),open:.25,relief:.2,coat:0});const ZM=[.7,.46,.2],If=({y:i,z:e})=>Math.max(...ZM.map(t=>ve(e+.3*i-t,.013))),JM=vs(Lr(i=>Qd(.07,Tt(0,.08,.38,.285,.26,.56)(i),Tt(0,-.17,.44,.285,.15,.6)(i),Tt(0,.02,.95,.275,.33,.32)(i),Tt(0,.03,1.14,.2,.25,.2)(i)),{centre:P(0,0,.5),reach:1.1,rings:120,sides:110}),i=>{const e=If(i)*X(.12,.2,Math.abs(i.x))*X(-.3,-.2,i.y);i.x*=1-.045*e,i.y<-.24&&(i.y=-.24+.72*(i.y+.24)+.012*ve(i.x,.012)+.014*(ve(i.z-.78,.018)+ve(i.z-.32,.018)))});oi.add(JM,i=>{const e=X(.14,.22,Math.abs(i.x)),t=Math.max(If(i)*e,.9*ve(i.y+.24,.012)*e),n=X(1.1,1.17,i.z),r=X(-.12,-.24,i.y),s=wt(wt(Q.thorax,Q.breast,r),Q.membrane,n),o=Pf(i.z*.7,i.y+.5),a=e*ve(i.z+.3*i.y-.58,.035)*X(-.2,-.08,i.y);return{...s,glow:Q.thorax.glow,light:s.light*(.7+.45*o)*(1-.7*t)*(1+.4*a),open:(1-.65*t)*ue(1,.45,X(.16,.3,i.y)),rough:ue(.34,.65,n),coat:ue(.75,.1,n)}});Ke.forEach(i=>[[.275,-.05,.74],[.28,-.06,.49]].forEach(([e,t,n])=>{const r=on(P(i*e,t,n),P(i,0,.1));oi.add(new mr(.022,.008,10,22).scale(.7,1.25,1),{...Ne(Q.breast,.8),relief:.2},r),oi.add(Ft(.013,.024,.006,6,12),{...Q.spine,rough:.5,coat:0},r)}));Af.forEach(({root:i,hip:e,coxa:t,hind:n})=>Ke.forEach(r=>{const[s,o]=[i,e].map(l=>_n(r,l)),a=s.distanceTo(o)+.03,c=l=>t*(Math.sin(Math.PI*(.14+.8*l))**.6*(1-.3*l)+.08);oi.add(Qo(a,Gt(c,.14,.12),{rings:26,sides:26,section:l=>1-.2*Math.abs(Math.sin(l))+.05*ve(Math.cos(l)-.8,.12)}),({x:l})=>({...Ne(Q.thorax,1.1-.5*X(.75,1,l/a)),rough:.3,coat:.85,relief:.8}),fw(s,o)),oi.add(Ft(t*.62,void 0,void 0,14,20),{...Ne(n?Q.thigh:Q.limb,.5),rough:.3,coat:.8},o)}));oi.build(pt,ia);const $M=[...Array.from({length:900},()=>{const i=mi(-1.35,1.35),e=mi(.05,1.05),t=P(Math.sin(i),-Math.cos(i),0);return{root:P(.27*Math.sin(i),-.14-.135*Math.cos(i),e),out:t,dir:t.clone().add(P(0,-.2,mi(-.9,-.2))),length:mi(.025,.065),radius:.0014,colour:Ne(Q.breast,1.1)}}),...Array.from({length:260},()=>{const i=qM()<.5?0:1,e=bl(mi(.03,.97),i,0),t=P(i?1:-1,-.6,0);return{root:e,out:t,dir:P(t.x*.4,-1,mi(-.5,0)),length:mi(.014,.035),radius:.0012,colour:Ne(Q.trim,.9)}})];sa(pt,$M,{...ra,thinFrom:3});const{rnd:QM,rr:sr}=Ct(20261225),te={mode:"walk",clock:0,speed:0,curve:0,heading:0,place:P(),rise:0,climb:0,crouch:0,peer:0},Iu={slow:.45,fast:.95},Du={forward:23,up:18},KM=.965,e1=.46,t1=4.4,Fo=.75,n1={damping:10.5};let No=.7,Df=0,zo=3,Sc=4.5;function _i(i){te.mode=i,te.clock=0}function i1(){const i=QM()<.55;_i(i?"walk":"rest"),No=i?sr(Iu.slow,Iu.fast):0,zo=i?sr(2.5,5):sr(1.6,3.4),Df=sr(-.3,.3)}function Fu(i){zo-=i,Sc-=i,te.speed+=(No-te.speed)*yt(3,i),Sc<=0&&!Hd?(No=0,_i("aim")):zo<=0&&i1()}function rc(i,e,t){te.speed+=e*i,te.climb+=t*i,te.rise+=te.climb*i}const r1={walk:Fu,rest:Fu,aim(i,{settled:e}){te.speed+=(0-te.speed)*yt(5,i),te.clock>1.5&&e&&_i("crouch")},crouch(){te.speed=0,te.crouch=X(0,.38,te.clock),te.clock>.52&&_i("push")},push(i,{stretch:e}){rc(i,Du.forward,Du.up),(e>KM||te.clock>.5)&&_i("fly")},fly(i){te.crouch*=1-yt(12,i);const e=X(.12,.42,te.clock);rc(i,(t1-te.speed)*1.5*e,-12*(1-(1-e1)*e)),te.climb<0&&te.rise<Fo&&(te.climb+=(-1.7-te.climb)*yt(6,i),te.speed+=(2.4-te.speed)*yt(5,i),te.rise<=0&&_i("land"))},land(i){te.speed+=(0-te.speed)*yt(7,i),rc(i,0,-95*te.rise-n1.damping*te.climb),te.clock>1.1&&(te.rise=te.climb=0,zo=sr(1.2,2.6),No=0,Sc=sr(8,13),_i("rest"))}},s1=()=>te.mode!=="push"&&te.mode!=="fly";function o1(i,e){te.clock+=i,r1[te.mode](i,e),te.curve+=((s1()?Df:0)-te.curve)*yt(1.2,i);const t=te.mode==="aim"?1:te.mode==="rest"?.45*X(.4,1,te.clock):0;te.peer+=(t-te.peer)*yt(3.5,i);const{heading:n,place:r,speed:s}=te;te.heading+=s*te.curve*i,r.x+=Math.sin(n)*s*i,r.z+=Math.cos(n)*s*i,te.speed=Ze(te.speed,0,14)}const Ff=bi.filter(({plan:i})=>i.hind),jr=.64,gn={stride:0,stepping:0},a1=.16,c1=.42,l1=()=>te.mode==="aim"||te.mode==="crouch",Nf=i=>i.home.z+(i.plan.hind&&l1()?c1:0),zf=i=>!i.swinging&&Math.hypot(i.toe.x-i.home.x,i.toe.z-Nf(i))<a1;function Bf(i,e){const[t,n]=[Math.cos(e),Math.sin(e)];i.set(i.x*t+i.z*n,i.y,i.z*t-i.x*n)}function h1(){const{speed:i,mode:e}=te;return e==="crouch"?0:i>.12?i*jr/Ze(.34+.2*i,.36,.62):bi.every(zf)?0:1.7}function u1(i,e,t){i.swinging||(i.swinging=!0,i.lift.copy(i.toe));const{speed:n,curve:r}=te;i.target.set(i.home.x,0,Nf(i)),Bf(i.target,n*r*t*.5),i.target.z+=Math.min(.32,n*t*.5),i.toe.lerpVectors(i.lift,i.target,sn(e));const s=(i.plan.hind?.17:.14)*ue(.6,1,Math.min(1,n*2));i.toe.y=s*Math.sin(Math.PI*e**.75)}function Of(i){i.swinging=!1,i.toe.y=0,xw(i.toe,i.plan.hind?1.25:.8)}function d1(i,e){i.swinging&&(i.toe.copy(i.target),Of(i)),Ec(i,e)}function Ec({toe:i},e){Bf(i,-te.speed*te.curve*e),i.z-=te.speed*e}const f1=.07;function p1(i,e){const{mode:t,clock:n,climb:r,rise:s}=te,{hind:o}=i.plan;if(t==="push"&&(o||n<f1))return Ec(i,e);const c=t==="fly"&&r<0&&s<Fo*(o?.75:1);i.airborne+=((c?0:1)-i.airborne)*yt(c?9:13,e),i.swinging=!1,c||i.airborne>.9?(i.toe.copy(i.home),i.toe.z+=.3):Ec(i,e)}let Nu=te.mode,m1=0;function g1(){const{mode:i}=te;i!==Nu&&(i==="fly"&&Ff.forEach(({toe:e})=>mu(e,Math.PI,1)),i==="land"&&bi.forEach(e=>{e.airborne=0,Of(e),mu(e.toe,(m1+=1.9)%He,.32)}),Nu=i)}function v1(i){if(g1(),te.mode==="push"||te.mode==="fly")return bi.forEach(n=>p1(n,i)),gn.stepping*=1-yt(12,i),{settled:!1,stretch:Math.min(...Ff.map(({stretch:n})=>n))};const e=te.mode==="land"&&te.clock<.5?0:h1();gn.stride=(gn.stride+e*i)%1,gn.stepping+=(Math.min(1,e)-gn.stepping)*yt(6,i);const t=jr/Math.max(e,.001);for(const n of bi){const r=(gn.stride+n.phase)%1;r>=jr&&e>0?u1(n,(r-jr)/(1-jr),t):d1(n,i)}return{settled:bi.every(zf),stretch:0}}const{rr:dr}=Ct(8128),x1=P(0,1,0);class Uf{constructor(e,t){Ms(this,"value",0);Ms(this,"rate",0);this.stiffness=e,this.damping=t}towards(e,t){return this.rate+=(this.stiffness*(e-this.value)-this.damping*this.rate)*t,this.value+=this.rate*t}}const y1=new Uf(130,19),_1=new Uf(70,7);function w1(){const{mode:i,climb:e,crouch:t}=te;return i==="push"?.52:i==="fly"?Ze(.07*e,-.12,.5)+.14:i==="land"?-.1*Math.exp(-4*te.clock):.24*t}function M1(i,e){const{speed:t,curve:n,rise:r,crouch:s,peer:o}=te,{stepping:a}=gn,c=gn.stride*He,l=Math.sin(e*2.9);pt.position.x=.028*Math.sin(c+.6)*a+.15*o*l,pt.position.y=xl+r-.21*s+.016*Math.cos(c*2+.5)*a+.022*st.push*st.open+.004*Math.sin(e*70)*X(.9,1,s)*X(.05,0,r),pt.position.z=.012*Math.sin(c*2)*a-.07*s*X(.4,0,r),pt.rotation.x=-y1.towards(w1(),i)+.012*Math.sin(c*2+1.1)*a,pt.rotation.y=.035*Math.sin(c+.2)*a+.035*o*Math.cos(e*2.9),pt.rotation.z=-.03*Math.sin(c+.6)*a-.05*o*l+n*t*.05}function b1(i,e){const t=1+.8*st.open,n=Math.sin(e*3.1*t),r=_1.towards(Ze(-.035*te.climb-.02*te.speed*(te.mode==="push"?1:0),-.3,.3),i),s=-.02+.035*st.open-.07*te.crouch*(te.mode==="crouch"?1:0);yl.scale.set(1+.008*n,1-.028*n,1),yc.forEach((o,a)=>{const c=a/(yc.length-1);o.rotation.x=-(s+r*.35+.006*n)*(.3+.9*c),o.rotation.y=.02*Math.sin(gn.stride*He-.35*a)*gn.stepping+.006*Math.sin(e*.9-.3*a),a>0&&(o.position.z=.175*(1+.035*n*c))})}const st={open:0,phase:0,push:0},S1=8.5;function E1(i,e){const{mode:t,clock:n,climb:r,rise:s}=te,o=t==="fly"&&n>.05,a=t==="fly"&&r<0?X(Fo*1.3,Fo*.4,s):0,c=o||t==="land"&&n<.16,l=c?6.5:2.6;st.open=Ze(st.open+(c?l:-l)*i,0,1),st.phase+=S1*He*i*(1-.35*a);const h=st.open*st.open*(3-2*st.open),d=h*(1-.7*a)*(t==="fly"?1:.25),u=st.phase+.35*Math.sin(st.phase),f=Math.cos(u),m=-Math.sin(u);st.push=m*d*-1;const v=.3*ve(st.open-.45,.28),x=ue(0,.3+.35*a,h)+v;for(const{fore:g,hind:p}of VM){g.stroke.rotation.set(-.12*h,0,x+.62*f*d),g.sweep.rotation.set(0,-ue(0,1.42,h)-.1*m*d,(.12+.34*m)*d);const _=g.front.morphTargetInfluences;_[0]=X(0,.7,st.open),_[1]=-.55*m*d;const S=u-.75;p.stroke.visible=st.open>.02,p.stroke.rotation.set(-.06*h,0,x*.85+.5*Math.cos(S)*d+.02*Math.sin(e*9)*h)}Io.uOpen.value=X(.18,1,st.open),Io.uBend.value=-.085*Math.sin(u-1.1)*d}const Vt={yaw:0,targetYaw:0,pitch:0,targetPitch:0,next:1};function T1(i,e){if(e>Vt.next){const t=Hf()?1:.3;Vt.targetYaw=dr(-.3,.3)*t,Vt.targetPitch=dr(-.06,.1)*t,Vt.next=e+dr(.7,2.6)}Vt.yaw+=(Vt.targetYaw-Vt.yaw)*yt(13,i),Vt.pitch+=(Vt.targetPitch-Vt.pitch)*yt(13,i),jt.rotation.x=df+Vt.pitch-Ze(.7*pt.rotation.x,-.32,.32),jt.rotation.y=Vt.yaw-.8*pt.rotation.y,jt.rotation.z=-.8*pt.rotation.z}const Hf=()=>te.mode==="walk"||te.mode==="rest",A1=Mf.map(()=>({yaw:0,pitch:0,targetYaw:0,targetPitch:0,next:0}));function L1(i,e){const t=st.open;Mf.forEach(({joints:n,rest:r,s},o)=>{const a=A1[o];e>a.next&&(a.targetYaw=dr(-.3,.35)*s,a.targetPitch=dr(-.25,.4),a.next=e+dr(.4,2));const c=1-.8*t;a.yaw+=(a.targetYaw*c-a.yaw)*yt(5,i),a.pitch+=(a.targetPitch*c-.2*t-a.pitch)*yt(5,i),n[0].rotation.set(a.pitch,a.yaw,0);for(let l=2;l<n.length;l++){const h=l/n.length;n[l].rotation.x=r[l].x*(1-1.7*t)+(Math.sin(e*2.6-l*.3+s)*.012+.01*t*Math.sin(e*31-l*.5))*h,n[l].rotation.y=r[l].y+Math.sin(e*1.9-l*.28+s*1.7)*.014*h}})}function C1(i){const e=1-.85*st.open,t=Hf()?X(.1,.5,Math.sin(i*.55)):0;fM.forEach(({joints:n,rest:r,pace:s,s:o})=>n.forEach((a,c)=>{a.rotation.x=r[c]+Math.sin(i*s+o+c*.6)*(.07+.03*c+.06*t)*e})),rM.forEach(({hinge:n,s:r})=>n.rotation.z=r*.2*t*Math.max(0,Math.sin(i*7)))}const Ki=P(),lo=P(),qn=P(),gi=P(),$i=P(),mo=P(),Zn=P(),zu=P(.1,-.8,-2.2);function R1(i){if(!(i.airborne<=0)){if(Zn.copy(i.tucked),i.plan.hind){const e=X(.1,.42,te.clock);Zn.lerp(mo.copy(zu).setX(zu.x*i.s),te.mode==="fly"?1-e:0)}Zn.add(i.hip),Zn.y+=.02*st.push,Ki.lerp(Zn,i.airborne)}}function P1(i){const{femur:e,tibia:t,tarsus:n,knee:r,hind:s}=i.plan;pt.worldToLocal(uf.localToWorld(Ki.copy(i.toe))),R1(i),lo.set(Ki.x-i.hip.x,0,Ki.z-i.hip.z),lo.z+=i.airborne*(s?-.9:.4)*(i.airborne>.5?1:.5),lo.normalize();const o=s&&te.mode==="push"?.95*X(.35,1,i.stretch):0,a=ue(yi+o+1.6*i.toe.y,s?.1:.7,i.airborne);qn.copy(Ki).addScaledVector(lo,-n*Math.cos(a)),qn.y+=n*Math.sin(a),gi.subVectors(qn,i.hip);const c=gi.length();gi.divideScalar(c),i.stretch=c/(e+t);const l=Ze(c,Math.abs(e-t)+.03,(e+t)*.996);$i.set(i.s*r.x,r.y,r.z),$i.addScaledVector(gi,-$i.dot(gi)).normalize();const h=Math.acos(Ze((e*e+l*l-t*t)/(2*e*l),-1,1));mo.copy(i.hip).addScaledVector(gi,e*Math.cos(h)).addScaledVector($i,e*Math.sin(h)),Zn.copy(Ki).sub(qn),qn.copy(i.hip).addScaledVector(gi,l),Zn.add(qn),Ja(i.femur,i.hip,mo,$i),Ja(i.tibia,mo,qn,$i),Ja(i.tarsus,qn,Zn,x1)}function I1(i,e){E1(i,e),M1(i,e),b1(i,e),T1(i,e),L1(i,e),C1(e),pt.updateMatrixWorld(!0),bi.forEach(P1)}const D1=1/90;let Bu={settled:!0,stretch:0};function F1(i,e){const t=Math.ceil(i/D1);for(let o=1;o<=t;o++){const a=i/t;o1(a,Bu),Bu=v1(a),I1(a,e-i+o*a)}const{place:n,heading:r,rise:s}=te;mw(n.x,n.z,r,s),cw(n.x,n.z,r,Math.max(0,s))}const Ou={near:3,far:18},Uu={low:.04,high:1.4},Wr=P(0,.62,-.25),Hu={focus:.62,body:xl},nt={dist:7.6,yaw:.8,pitch:.2,tDist:7.6,tYaw:.8,tPitch:.2,auto:0},wi=new Map;let Kr=0;const Gf=i=>nt.tDist=Ze(nt.tDist+i,Ou.near,Ou.far);Ei.addEventListener("pointerdown",i=>{wi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ei.setPointerCapture(i.pointerId),Kr=0});Ei.addEventListener("pointermove",i=>{const e=wi.get(i.pointerId);if(e){if(wi.set(i.pointerId,{x:i.clientX,y:i.clientY}),wi.size===2){const[t,n]=[...wi.values()],r=Math.hypot(t.x-n.x,t.y-n.y);Kr&&Gf((Kr-r)*.02),Kr=r;return}nt.tYaw-=(i.clientX-e.x)*.006,nt.tPitch=Ze(nt.tPitch+(i.clientY-e.y)*.005,Uu.low,Uu.high)}});const kf=i=>{wi.delete(i.pointerId),Kr=0};Ei.addEventListener("pointerup",kf);Ei.addEventListener("pointercancel",kf);Ei.addEventListener("wheel",i=>{i.preventDefault(),Gf(i.deltaY*.006)},{passive:!1});function N1(i,e){!wi.size&&!Hd&&(nt.auto+=i*.07);const t=yt(5,i);nt.yaw+=(nt.tYaw-nt.yaw)*t,nt.pitch+=(nt.tPitch-nt.pitch)*t,nt.dist+=(nt.tDist-nt.dist)*t,Wr.y+=(Hu.focus+.75*(e-Hu.body)-Wr.y)*yt(4,i);const n=nt.yaw+nt.auto,r=Math.cos(nt.pitch)*nt.dist;Jn.position.set(Math.sin(n)*r,Math.sin(nt.pitch)*nt.dist+Wr.y,Math.cos(n)*r+Wr.z),Jn.lookAt(Wr)}const Tc=4,Vf=new fs,z1=new Zo(-1,1,1,-1,0,1),Sl=new Qe(new ds(2,2));Sl.frustumCulled=!1;Vf.add(Sl);const oa=(i,e={})=>new Ht({depthTest:!1,depthWrite:!1,...e,uniforms:{source:{value:null},texel:{value:new j},frame:{value:null},glow:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source, frame; uniform vec2 texel; uniform float glow; varying vec2 vUv;
      vec3 tap(float x, float y) { return texture2D(source, vUv + texel * vec2(x, y)).rgb; }
      vec3 box(float r) { return 0.25 * (tap(-r, -r) + tap(r, -r) + tap(-r, r) + tap(r, r)); }
      void main() { ${i} }`}),B1=oa(`
  vec3 c = box(1.0);
  gl_FragColor = vec4(c * smoothstep(0.72, 1.0, max(c.r, max(c.g, c.b))), 1.0);`),O1=oa("gl_FragColor = vec4(box(1.0), 1.0);"),U1=oa("gl_FragColor = vec4(0.72 * box(0.75), 1.0);",{blending:go,transparent:!0}),sc=oa(`
  vec2 d = vUv - 0.5;
  vec3 c = texture2D(frame, vUv).rgb * (1.0 - 0.55 * smoothstep(0.12, 0.62, dot(d, d)));
  if (glow > 0.0) c += glow * box(0.75);
  gl_FragColor = vec4(c, 1.0);`);let Xn=null,Ac=0;gs(i=>Ac=i.glow?.3:0);function H1({width:i,height:e}){if(Xn&&Xn.frame.width===i&&Xn.frame.height===e)return Xn;Xn&&[Xn.frame,...Xn.glow].forEach(s=>s.dispose());const t=at.capabilities.isWebGL2?ed:yn,n=new t(i,e,{encoding:Ti}),r=Array.from({length:Tc},(s,o)=>{const a=c=>Math.max(1,c>>o+2);return new yn(a(i),a(e),{depthBuffer:!1})});return Xn={frame:n,glow:r}}function ho(i,e,t){i.uniforms.source.value=e.texture,i.uniforms.texel.value.set(1/e.width,1/e.height),Sl.material=i,at.setRenderTarget(t),at.render(Vf,z1)}function G1(){at.compile(Jt,Jn),Jt.traverse(i=>{if(!(i instanceof Qe))return;const{map:e,normalMap:t}=i.material;[e,t].forEach(n=>n&&at.initTexture(n))})}function k1(){const{frame:i,glow:e}=H1(at.domElement);if(at.autoClear=!0,at.setRenderTarget(i),at.render(Jt,Jn),i.depthBuffer=!1,at.autoClear=!1,Ac>0){ho(B1,i,e[0]);for(let t=1;t<Tc;t++)ho(O1,e[t-1],e[t]);for(let t=Tc-1;t>0;t--)ho(U1,e[t],e[t-1])}sc.uniforms.frame.value=i.texture,sc.uniforms.glow.value=Ac,ho(sc,e[0],null)}const V1=1/20;let Gu=performance.now();function Wf(){requestAnimationFrame(Wf);const i=performance.now(),e=i-Gu;Gu=i,$_(e);const t=Math.min(e/1e3,V1);cn.value+=t,F1(t,cn.value),N1(t,pt.position.y),k1()}G1();Wf();
