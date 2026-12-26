var ff=Object.defineProperty;var pf=(i,e,t)=>e in i?ff(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var qo=(i,e,t)=>pf(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cu="128",mf=0,pc=1,gf=2,fl=1,vf=2,Br=3,us=0,tt=1,In=2,hu=1,jn=0,qr=1,co=2,mc=3,gc=4,xf=5,Xi=100,yf=101,_f=102,vc=103,xc=104,wf=200,Mf=201,bf=202,Sf=203,uu=204,du=205,Ef=206,Tf=207,Af=208,Lf=209,Cf=210,Rf=0,Pf=1,If=2,ka=3,Df=4,Ff=5,Nf=6,zf=7,So=0,Bf=1,Uf=2,Ki=0,Of=1,Hf=2,Gf=3,fu=4,Vf=5,pu=300,pl=301,ml=302,yc=303,_c=304,Eo=306,gl=307,es=1e3,Ut=1001,Wa=1002,ht=1003,wc=1004,Mc=1005,Pt=1006,kf=1007,To=1008,ds=1009,Wf=1010,qf=1011,ho=1012,Xf=1013,ao=1014,qn=1015,uo=1016,Yf=1017,jf=1018,Zf=1019,Xr=1020,Jf=1021,xi=1022,Dt=1023,$f=1024,Qf=1025,Kf=Dt,er=1026,ts=1027,ep=1028,tp=1029,np=1030,ip=1031,rp=1032,sp=1033,bc=33776,Sc=33777,Ec=33778,Tc=33779,Ac=35840,Lc=35841,Cc=35842,Rc=35843,op=36196,Pc=37492,Ic=37496,ap=37808,lp=37809,cp=37810,hp=37811,up=37812,dp=37813,fp=37814,pp=37815,mp=37816,gp=37817,vp=37818,xp=37819,yp=37820,_p=37821,wp=36492,Mp=37840,bp=37841,Sp=37842,Ep=37843,Tp=37844,Ap=37845,Lp=37846,Cp=37847,Rp=37848,Pp=37849,Ip=37850,Dp=37851,Fp=37852,Np=37853,zp=2200,Bp=2201,Up=2202,fo=2300,po=2301,Xo=2302,ji=2400,Zi=2401,mo=2402,vl=2500,mu=2501,gu=0,Op=1,Dc=2,Tt=3e3,Dn=3001,xl=3007,yl=3002,Hp=3003,vu=3004,xu=3005,yu=3006,Gp=3200,_u=3201,ur=0,Vp=1,Yo=7680,kp=519,ns=35044,go=35048,Fc="300 es";class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const ct=[];for(let i=0;i<256;i++)ct[i]=(i<16?"0":"")+i.toString(16);const jo=Math.PI/180,qa=180/Math.PI;function Qt(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ct[i&255]+ct[i>>8&255]+ct[i>>16&255]+ct[i>>24&255]+"-"+ct[e&255]+ct[e>>8&255]+"-"+ct[e>>16&15|64]+ct[e>>24&255]+"-"+ct[t&63|128]+ct[t>>8&255]+"-"+ct[t>>16&255]+ct[t>>24&255]+ct[n&255]+ct[n>>8&255]+ct[n>>16&255]+ct[n>>24&255]).toUpperCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Wp(i,e){return(i%e+e)%e}function Zo(i,e,t){return(1-t)*i+t*e}function Nc(i){return(i&i-1)===0&&i!==0}function qp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}class X{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}X.prototype.isVector2=!0;class ut{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=r[0],x=r[3],g=r[6],p=r[1],_=r[4],S=r[7],E=r[2],y=r[5],R=r[8];return s[0]=o*v+a*p+c*E,s[3]=o*x+a*_+c*y,s[6]=o*g+a*S+c*R,s[1]=l*v+h*p+d*E,s[4]=l*x+h*_+d*y,s[7]=l*g+h*S+d*R,s[2]=u*v+f*p+m*E,s[5]=u*x+f*_+m*y,s[8]=u*g+f*S+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,m=t*d+n*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=u*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){const t=Math.cos(e),n=Math.sin(e),r=this.elements,s=r[0],o=r[3],a=r[6],c=r[1],l=r[4],h=r[7];return r[0]=t*s+n*c,r[3]=t*o+n*l,r[6]=t*a+n*h,r[1]=-n*s+t*c,r[4]=-n*o+t*l,r[7]=-n*a+t*h,this}translate(e,t){const n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}ut.prototype.isMatrix3=!0;let Ei;class dr{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),Ei.width=e.width,Ei.height=e.height;const n=Ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}}let Yp=0;class pt extends Mi{constructor(e=pt.DEFAULT_IMAGE,t=pt.DEFAULT_MAPPING,n=Ut,r=Ut,s=Pt,o=To,a=Dt,c=ds,l=1,h=Tt){super(),Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Qt(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){const r=this.image;if(r.uuid===void 0&&(r.uuid=Qt()),!t&&e.images[r.uuid]===void 0){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Jo(r[o].image)):s.push(Jo(r[o]))}else s=Jo(r);e.images[r.uuid]={uuid:r.uuid,url:s}}n.image=r.uuid}return t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case Ut:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case Ut:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}}pt.DEFAULT_IMAGE=void 0;pt.DEFAULT_MAPPING=pu;pt.prototype.isTexture=!0;function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dr.getDataURL(i):i.data?{data:Array.prototype.slice.call(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class Ge{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],v=c[2],x=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,S=(f+1)/2,E=(g+1)/2,y=(h+u)/4,R=(d+v)/4,P=(m+x)/4;return _>S&&_>E?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=y/n,s=R/n):S>E?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=y/r,s=P/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=R/s,r=P/s),this.set(n,r,s,t),this}let p=Math.sqrt((x-m)*(x-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(p)<.001&&(p=1),this.x=(x-m)/p,this.y=(d-v)/p,this.z=(u-h)/p,this.w=Math.acos((l+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}Ge.prototype.isVector4=!0;class pn extends Mi{constructor(e,t,n){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t),n=n||{},this.texture=new pt(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Pt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}pn.prototype.isWebGLRenderTarget=!0;class wu extends pn{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}}wu.prototype.isWebGLMultisampleRenderTarget=!0;class rt{constructor(e=0,t=0,n=0,r=1){this._x=e,this._y=t,this._z=n,this._w=r}static slerp(e,t,n,r){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,r)}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3];const u=s[o+0],f=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(d!==v||c!==u||l!==f||h!==m){let x=1-a;const g=c*u+l*f+h*m+d*v,p=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const E=Math.sqrt(_),y=Math.atan2(E,g*p);x=Math.sin(x*y)/E,a=Math.sin(a*y)/E}const S=a*p;if(c=c*x+u*S,l=l*x+f*S,h=h*x+m*S,d=d*x+v*S,x===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[o],u=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-a*f,e[t+2]=l*m+h*f+a*u-c*d,e[t+3]=h*m-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),d=a(s/2),u=c(n/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}rt.prototype.isQuaternion=!0;class b{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=c*t+o*r-a*n,h=c*n+a*t-s*r,d=c*r+s*n-o*t,u=-s*t-o*n-a*r;return this.x=l*c+u*-s+h*-a-d*-o,this.y=h*c+u*-o+d*-s-l*-a,this.z=d*c+u*-a+l*-o-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $o.copy(this).projectOnVector(e),this.sub($o)}reflect(e){return this.sub($o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}b.prototype.isVector3=!0;const $o=new b,zc=new rt;class Nt{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let c=0,l=e.length;c<l;c+=3){const h=e[c],d=e[c+1],u=e[c+2];h<t&&(t=h),d<n&&(n=d),u<r&&(r=u),h>s&&(s=h),d>o&&(o=d),u>a&&(a=u)}return this.min.set(t,n,r),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let c=0,l=e.count;c<l;c++){const h=e.getX(c),d=e.getY(c),u=e.getZ(c);h<t&&(t=h),d<n&&(n=d),u<r&&(r=u),h>s&&(s=h),d>o&&(o=d),u>a&&(a=u)}return this.min.set(t,n,r),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=br.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new b),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new b),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);const t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox),Qo.applyMatrix4(e.matrixWorld),this.union(Qo));const n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new b),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,br),br.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),ws.subVectors(this.max,Sr),Ti.subVectors(e.a,Sr),Ai.subVectors(e.b,Sr),Li.subVectors(e.c,Sr),Nn.subVectors(Ai,Ti),zn.subVectors(Li,Ai),ai.subVectors(Ti,Li);let t=[0,-Nn.z,Nn.y,0,-zn.z,zn.y,0,-ai.z,ai.y,Nn.z,0,-Nn.x,zn.z,0,-zn.x,ai.z,0,-ai.x,-Nn.y,Nn.x,0,-zn.y,zn.x,0,-ai.y,ai.x,0];return!Ko(t,Ti,Ai,Li,ws)||(t=[1,0,0,0,1,0,0,0,1],!Ko(t,Ti,Ai,Li,ws))?!1:(Ms.crossVectors(Nn,zn),t=[Ms.x,Ms.y,Ms.z],Ko(t,Ti,Ai,Li,ws))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new b),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return br.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(br).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}Nt.prototype.isBox3=!0;const Mn=[new b,new b,new b,new b,new b,new b,new b,new b],br=new b,Qo=new Nt,Ti=new b,Ai=new b,Li=new b,Nn=new b,zn=new b,ai=new b,Sr=new b,ws=new b,Ms=new b,li=new b;function Ko(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){li.fromArray(i,s);const a=r.x*Math.abs(li.x)+r.y*Math.abs(li.y)+r.z*Math.abs(li.z),c=e.dot(li),l=t.dot(li),h=n.dot(li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const jp=new Nt,Bc=new b,ea=new b,ta=new b;class bi{constructor(e=new b,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new b),t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new Nt),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){ta.subVectors(e,this.center);const t=ta.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.add(ta.multiplyScalar(r/n)),this.radius+=r}return this}union(e){return ea.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(Bc.copy(e.center).add(ea)),this.expandByPoint(Bc.copy(e.center).sub(ea)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new b,na=new b,bs=new b,Bn=new b,ia=new b,Ss=new b,ra=new b;class fr{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new b),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new b),t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.direction).multiplyScalar(t).add(this.origin),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){na.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(na);const s=e.distanceTo(t)*.5,o=-this.direction.dot(bs),a=Bn.dot(this.direction),c=-Bn.dot(bs),l=Bn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=s*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),r&&r.copy(bs).multiplyScalar(u).add(na),f}intersectSphere(e,t){bn.subVectors(e.center,this.origin);const n=bn.dot(this.direction),r=bn.dot(bn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return a<0&&c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>r||((s>n||n!==n)&&(n=s),(o<r||r!==r)&&(r=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,r,s){ia.subVectors(t,e),Ss.subVectors(n,e),ra.crossVectors(ia,Ss);let o=this.direction.dot(ra),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bn.subVectors(this.origin,e);const c=a*this.direction.dot(Ss.crossVectors(Bn,Ss));if(c<0)return null;const l=a*this.direction.dot(ia.cross(Bn));if(l<0||c+l>o)return null;const h=-a*Bn.dot(ra);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,r,s,o,a,c,l,h,d,u,f,m,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ci.setFromMatrixColumn(e,0).length(),s=1/Ci.setFromMatrixColumn(e,1).length(),o=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*h,f=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,m=l*h,v=l*d;t[0]=u+v*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,m=l*h,v=l*d;t[0]=u-v*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*h,f=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zp,e,Jp)}lookAt(e,t,n){const r=this.elements;return At.subVectors(e,t),At.lengthSq()===0&&(At.z=1),At.normalize(),Un.crossVectors(n,At),Un.lengthSq()===0&&(Math.abs(n.z)===1?At.x+=1e-4:At.z+=1e-4,At.normalize(),Un.crossVectors(n,At)),Un.normalize(),Es.crossVectors(At,Un),r[0]=Un.x,r[4]=Es.x,r[8]=At.x,r[1]=Un.y,r[5]=Es.y,r[9]=At.y,r[2]=Un.z,r[6]=Es.z,r[10]=At.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],x=n[10],g=n[14],p=n[3],_=n[7],S=n[11],E=n[15],y=r[0],R=r[4],P=r[8],D=r[12],B=r[1],H=r[5],O=r[9],A=r[13],I=r[2],F=r[6],L=r[10],W=r[14],J=r[3],j=r[7],oe=r[11],ne=r[15];return s[0]=o*y+a*B+c*I+l*J,s[4]=o*R+a*H+c*F+l*j,s[8]=o*P+a*O+c*L+l*oe,s[12]=o*D+a*A+c*W+l*ne,s[1]=h*y+d*B+u*I+f*J,s[5]=h*R+d*H+u*F+f*j,s[9]=h*P+d*O+u*L+f*oe,s[13]=h*D+d*A+u*W+f*ne,s[2]=m*y+v*B+x*I+g*J,s[6]=m*R+v*H+x*F+g*j,s[10]=m*P+v*O+x*L+g*oe,s[14]=m*D+v*A+x*W+g*ne,s[3]=p*y+_*B+S*I+E*J,s[7]=p*R+_*H+S*F+E*j,s[11]=p*P+_*O+S*L+E*oe,s[15]=p*D+_*A+S*W+E*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],v=e[7],x=e[11],g=e[15];return m*(+s*c*d-r*l*d-s*a*u+n*l*u+r*a*f-n*c*f)+v*(+t*c*f-t*l*u+s*o*u-r*o*f+r*l*h-s*c*h)+x*(+t*l*d-t*a*f-s*o*d+n*o*f+s*a*h-n*l*h)+g*(-r*a*h-t*c*d+t*a*u+r*o*d-n*o*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],v=e[13],x=e[14],g=e[15],p=d*x*l-v*u*l+v*c*f-a*x*f-d*c*g+a*u*g,_=m*u*l-h*x*l-m*c*f+o*x*f+h*c*g-o*u*g,S=h*v*l-m*d*l+m*a*f-o*v*f-h*a*g+o*d*g,E=m*d*c-h*v*c-m*a*u+o*v*u+h*a*x-o*d*x,y=t*p+n*_+r*S+s*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/y;return e[0]=p*R,e[1]=(v*u*s-d*x*s-v*r*f+n*x*f+d*r*g-n*u*g)*R,e[2]=(a*x*s-v*c*s+v*r*l-n*x*l-a*r*g+n*c*g)*R,e[3]=(d*c*s-a*u*s-d*r*l+n*u*l+a*r*f-n*c*f)*R,e[4]=_*R,e[5]=(h*x*s-m*u*s+m*r*f-t*x*f-h*r*g+t*u*g)*R,e[6]=(m*c*s-o*x*s-m*r*l+t*x*l+o*r*g-t*c*g)*R,e[7]=(o*u*s-h*c*s+h*r*l-t*u*l-o*r*f+t*c*f)*R,e[8]=S*R,e[9]=(m*d*s-h*v*s-m*n*f+t*v*f+h*n*g-t*d*g)*R,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*g+t*a*g)*R,e[11]=(h*a*s-o*d*s-h*n*l+t*d*l+o*n*f-t*a*f)*R,e[12]=E*R,e[13]=(h*v*r-m*d*r+m*n*u-t*v*u-h*n*x+t*d*x)*R,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*x-t*a*x)*R,e[15]=(o*d*r-h*a*r+h*n*c-t*d*c-o*n*u+t*a*u)*R,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,m=s*d,v=o*h,x=o*d,g=a*d,p=c*l,_=c*h,S=c*d,E=n.x,y=n.y,R=n.z;return r[0]=(1-(v+g))*E,r[1]=(f+S)*E,r[2]=(m-_)*E,r[3]=0,r[4]=(f-S)*y,r[5]=(1-(u+g))*y,r[6]=(x+p)*y,r[7]=0,r[8]=(m+_)*R,r[9]=(x-p)*R,r[10]=(1-(u+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ci.set(r[0],r[1],r[2]).length();const o=Ci.set(r[4],r[5],r[6]).length(),a=Ci.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Wt.copy(this);const l=1/s,h=1/o,d=1/a;return Wt.elements[0]*=l,Wt.elements[1]*=l,Wt.elements[2]*=l,Wt.elements[4]*=h,Wt.elements[5]*=h,Wt.elements[6]*=h,Wt.elements[8]*=d,Wt.elements[9]*=d,Wt.elements[10]*=d,t.setFromRotationMatrix(Wt),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o){o===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,c=2*s/(t-e),l=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),u=-(o+s)/(o-s),f=-2*o*s/(o-s);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=l,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,r,s,o){const a=this.elements,c=1/(t-e),l=1/(n-r),h=1/(o-s),d=(t+e)*c,u=(n+r)*l,f=(o+s)*h;return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=-2*h,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}ae.prototype.isMatrix4=!0;const Ci=new b,Wt=new ae,Zp=new b(0,0,0),Jp=new b(1,1,1),Un=new b,Es=new b,At=new b,Uc=new ae,Oc=new rt;class nn{constructor(e=0,t=0,n=0,r=nn.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._order=r||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,n){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,n)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new b(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}nn.prototype.isEuler=!0;nn.DefaultOrder="XYZ";nn.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class $p{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}}let Qp=0;const Hc=new b,Ri=new rt,Sn=new ae,Ts=new b,Er=new b,Kp=new b,em=new rt,Gc=new b(1,0,0),Vc=new b(0,1,0),kc=new b(0,0,1),tm={type:"added"},Wc={type:"removed"};class Ne extends Mi{constructor(){super(),Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Qt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DefaultUp.clone();const e=new b,t=new nn,n=new rt,r=new b(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new ut}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Ne.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new $p,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(Gc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Er,Ts,this.up):Sn.lookAt(Ts,Er,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),Ri.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(tm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wc)),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Wc)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new b),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new rt),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Kp),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new b),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,em,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new b),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ne.DefaultUp=new b(0,1,0);Ne.DefaultMatrixAutoUpdate=!0;Ne.prototype.isObject3D=!0;const sa=new b,nm=new b,im=new ut;class hn{constructor(e=new b(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=sa.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new b),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new b);const n=e.delta(sa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(n).multiplyScalar(s).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new b),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||im.getNormalMatrix(e),r=this.coplanarPoint(sa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}hn.prototype.isPlane=!0;const qt=new b,En=new b,oa=new b,Tn=new b,Pi=new b,Ii=new b,qc=new b,aa=new b,la=new b,ca=new b;class nt{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),r=new b),r.subVectors(n,t),qt.subVectors(e,t),r.cross(qt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){qt.subVectors(r,t),En.subVectors(n,t),oa.subVectors(e,t);const o=qt.dot(qt),a=qt.dot(En),c=qt.dot(oa),l=En.dot(En),h=En.dot(oa),d=o*l-a*a;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new b),d===0)return s.set(-2,-1,-1);const u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Tn),Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getUV(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Tn),c.set(0,0),c.addScaledVector(s,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c}static isFrontFacing(e,t,n,r){return qt.subVectors(n,t),En.subVectors(e,t),qt.cross(En).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qt.subVectors(this.c,this.b),En.subVectors(this.a,this.b),qt.cross(En).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new b),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new hn),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nt.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return nt.getUV(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return nt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new b);const n=this.a,r=this.b,s=this.c;let o,a;Pi.subVectors(r,n),Ii.subVectors(s,n),aa.subVectors(e,n);const c=Pi.dot(aa),l=Ii.dot(aa);if(c<=0&&l<=0)return t.copy(n);la.subVectors(e,r);const h=Pi.dot(la),d=Ii.dot(la);if(h>=0&&d<=h)return t.copy(r);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Pi,o);ca.subVectors(e,s);const f=Pi.dot(ca),m=Ii.dot(ca);if(m>=0&&f<=m)return t.copy(s);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ii,a);const x=h*m-f*d;if(x<=0&&d-h>=0&&f-m>=0)return qc.subVectors(s,r),a=(d-h)/(d-h+(f-m)),t.copy(r).addScaledVector(qc,a);const g=1/(x+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(Pi,o).addScaledVector(Ii,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let rm=0;function lt(){Object.defineProperty(this,"id",{value:rm++}),this.uuid=Qt(),this.name="",this.type="Material",this.fog=!0,this.blending=qr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=uu,this.blendDst=du,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}lt.prototype=Object.assign(Object.create(Mi.prototype),{constructor:lt,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(i){if(i!==void 0)for(const e in i){const t=i[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===hu;continue}const n=this[e];if(n===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}n&&n.isColor?n.set(t):n&&n.isVector3&&t&&t.isVector3?n.copy(t):this[e]=t}},toJSON:function(i){const e=i===void 0||typeof i=="string";e&&(i={textures:{},images:{}});const t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(i).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(i).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(i).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(i).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(i).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(i).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(i).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(i).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(i).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(i).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(i).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(i).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(i).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(i).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(i).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(i).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(i).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(t.blending=this.blending),this.side!==us&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function n(r){const s=[];for(const o in r){const a=r[o];delete a.metadata,s.push(a)}return s}if(e){const r=n(i.textures),s=n(i.images);r.length>0&&(t.textures=r),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(i){this.name=i.name,this.fog=i.fog,this.blending=i.blending,this.side=i.side,this.vertexColors=i.vertexColors,this.opacity=i.opacity,this.transparent=i.transparent,this.blendSrc=i.blendSrc,this.blendDst=i.blendDst,this.blendEquation=i.blendEquation,this.blendSrcAlpha=i.blendSrcAlpha,this.blendDstAlpha=i.blendDstAlpha,this.blendEquationAlpha=i.blendEquationAlpha,this.depthFunc=i.depthFunc,this.depthTest=i.depthTest,this.depthWrite=i.depthWrite,this.stencilWriteMask=i.stencilWriteMask,this.stencilFunc=i.stencilFunc,this.stencilRef=i.stencilRef,this.stencilFuncMask=i.stencilFuncMask,this.stencilFail=i.stencilFail,this.stencilZFail=i.stencilZFail,this.stencilZPass=i.stencilZPass,this.stencilWrite=i.stencilWrite;const e=i.clippingPlanes;let t=null;if(e!==null){const n=e.length;t=new Array(n);for(let r=0;r!==n;++r)t[r]=e[r].clone()}return this.clippingPlanes=t,this.clipIntersection=i.clipIntersection,this.clipShadows=i.clipShadows,this.shadowSide=i.shadowSide,this.colorWrite=i.colorWrite,this.precision=i.precision,this.polygonOffset=i.polygonOffset,this.polygonOffsetFactor=i.polygonOffsetFactor,this.polygonOffsetUnits=i.polygonOffsetUnits,this.dithering=i.dithering,this.alphaTest=i.alphaTest,this.alphaToCoverage=i.alphaToCoverage,this.premultipliedAlpha=i.premultipliedAlpha,this.visible=i.visible,this.toneMapped=i.toneMapped,this.userData=JSON.parse(JSON.stringify(i.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(lt.prototype,"needsUpdate",{set:function(i){i===!0&&this.version++}});const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xt={h:0,s:0,l:0},As={h:0,s:0,l:0};function ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function ua(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}class le{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=Wp(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=ha(s,r,e+1/3),this.g=ha(s,r,e),this.b=ha(s,r,e-1/3)}return this}setStyle(e){function t(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,t(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,t(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const a=parseFloat(r[1])/360,c=parseInt(r[2],10)/100,l=parseInt(r[3],10)/100;return t(r[4]),this.setHSL(a,c,l)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],s=r.length;if(s===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){const t=Mu[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){const n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});const t=this.r,n=this.g,r=this.b,s=Math.max(t,n,r),o=Math.min(t,n,r);let a,c;const l=(o+s)/2;if(o===s)a=0,c=0;else{const h=s-o;switch(c=l<=.5?h/(s+o):h/(2-s-o),s){case t:a=(n-r)/h+(n<r?6:0);break;case n:a=(r-t)/h+2;break;case r:a=(t-n)/h+4;break}a/=6}return e.h=a,e.s=c,e.l=l,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(Xt),Xt.h+=e,Xt.s+=t,Xt.l+=n,this.setHSL(Xt.h,Xt.s,Xt.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xt),e.getHSL(As);const n=Zo(Xt.h,As.h,t),r=Zo(Xt.s,As.s,t),s=Zo(Xt.l,As.l,t);return this.setHSL(n,r,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}le.NAMES=Mu;le.prototype.isColor=!0;le.prototype.r=1;le.prototype.g=1;le.prototype.b=1;class is extends lt{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}}is.prototype.isMeshBasicMaterial=!0;const qe=new b,Ls=new X;class Ie{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=ns,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",r),o=new le),t[n++]=o.r,t[n++]=o.g,t[n++]=o.b}return this}copyVector2sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",r),o=new X),t[n++]=o.x,t[n++]=o.y}return this}copyVector3sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",r),o=new b),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z}return this}copyVector4sArray(e){const t=this.array;let n=0;for(let r=0,s=e.length;r<s;r++){let o=e[r];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",r),o=new Ge),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z,t[n++]=o.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qe.fromBufferAttribute(this,t),qe.applyMatrix3(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qe.x=this.getX(t),qe.y=this.getY(t),qe.z=this.getZ(t),qe.applyMatrix4(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qe.x=this.getX(t),qe.y=this.getY(t),qe.z=this.getZ(t),qe.applyNormalMatrix(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qe.x=this.getX(t),qe.y=this.getY(t),qe.z=this.getZ(t),qe.transformDirection(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ns&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}Ie.prototype.isBufferAttribute=!0;class bu extends Ie{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Su extends Ie{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class sm extends Ie{constructor(e,t,n){super(new Uint16Array(e),t,n)}}sm.prototype.isFloat16BufferAttribute=!0;class We extends Ie{constructor(e,t,n){super(new Float32Array(e),t,n)}}function Eu(i){if(i.length===0)return-1/0;let e=i[0];for(let t=1,n=i.length;t<n;++t)i[t]>e&&(e=i[t]);return e}let om=0;const ln=new ae,fa=new Ne,Di=new b,Lt=new Nt,Tr=new Nt,st=new b;class De extends Mi{constructor(){super(),Object.defineProperty(this,"id",{value:om++}),this.uuid=Qt(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eu(e)>65535?Su:bu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ut().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return fa.lookAt(e),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new We(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Lt.setFromBufferAttribute(s),this.morphTargetsRelative?(st.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(st),st.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(st)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new b,1/0);return}if(e){const n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(st.addVectors(Lt.min,Tr.min),Lt.expandByPoint(st),st.addVectors(Lt.max,Tr.max),Lt.expandByPoint(st)):(Lt.expandByPoint(Tr.min),Lt.expandByPoint(Tr.max))}Lt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)st.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(st));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)st.fromBufferAttribute(a,l),c&&(Di.fromBufferAttribute(e,l),st.add(Di)),r=Math.max(r,n.distanceToSquared(st))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;t.tangent===void 0&&this.setAttribute("tangent",new Ie(new Float32Array(4*a),4));const c=t.tangent.array,l=[],h=[];for(let B=0;B<a;B++)l[B]=new b,h[B]=new b;const d=new b,u=new b,f=new b,m=new X,v=new X,x=new X,g=new b,p=new b;function _(B,H,O){d.fromArray(r,B*3),u.fromArray(r,H*3),f.fromArray(r,O*3),m.fromArray(o,B*2),v.fromArray(o,H*2),x.fromArray(o,O*2),u.sub(d),f.sub(d),v.sub(m),x.sub(m);const A=1/(v.x*x.y-x.x*v.y);isFinite(A)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(A),p.copy(f).multiplyScalar(v.x).addScaledVector(u,-x.x).multiplyScalar(A),l[B].add(g),l[H].add(g),l[O].add(g),h[B].add(p),h[H].add(p),h[O].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let B=0,H=S.length;B<H;++B){const O=S[B],A=O.start,I=O.count;for(let F=A,L=A+I;F<L;F+=3)_(n[F+0],n[F+1],n[F+2])}const E=new b,y=new b,R=new b,P=new b;function D(B){R.fromArray(s,B*3),P.copy(R);const H=l[B];E.copy(H),E.sub(R.multiplyScalar(R.dot(H))).normalize(),y.crossVectors(P,H);const A=y.dot(h[B])<0?-1:1;c[B*4]=E.x,c[B*4+1]=E.y,c[B*4+2]=E.z,c[B*4+3]=A}for(let B=0,H=S.length;B<H;++B){const O=S[B],A=O.start,I=O.count;for(let F=A,L=A+I;F<L;F+=3)D(n[F+0]),D(n[F+1]),D(n[F+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const r=new b,s=new b,o=new b,a=new b,c=new b,l=new b,h=new b,d=new b;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),v=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const r in n){if(e.attributes[r]===void 0)continue;const o=n[r].array,a=e.attributes[r],c=a.array,l=a.itemSize*t,h=Math.min(c.length,o.length-l);for(let d=0,u=l;d<h;d++,u++)o[u]=c[d]}return this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)st.fromBufferAttribute(e,t),st.normalize(),e.setXYZ(t,st.x,st.y,st.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,x=c.length;v<x;v++){f=c[v]*h;for(let g=0;g<h;g++)u[m++]=l[f++]}return new Ie(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new De,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new De().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}De.prototype.isBufferGeometry=!0;const Xc=new ae,Fi=new fr,pa=new bi,On=new b,Hn=new b,Gn=new b,ma=new b,ga=new b,va=new b,Cs=new b,Rs=new b,Ps=new b,Is=new X,Ds=new X,Fs=new X,xa=new b,Ns=new b;class Qe extends Ne{constructor(e=new De,t=new is){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;if(r===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),e.ray.intersectsSphere(pa)===!1)||(Xc.copy(s).invert(),Fi.copy(e.ray).applyMatrix4(Xc),n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1))return;let o;if(n.isBufferGeometry){const a=n.index,c=n.attributes.position,l=n.morphAttributes.position,h=n.morphTargetsRelative,d=n.attributes.uv,u=n.attributes.uv2,f=n.groups,m=n.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=r[g.materialIndex],_=Math.max(g.start,m.start),S=Math.min(g.start+g.count,m.start+m.count);for(let E=_,y=S;E<y;E+=3){const R=a.getX(E),P=a.getX(E+1),D=a.getX(E+2);o=zs(this,p,e,Fi,c,l,h,d,u,R,P,D),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const _=a.getX(g),S=a.getX(g+1),E=a.getX(g+2);o=zs(this,r,e,Fi,c,l,h,d,u,_,S,E),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=r[g.materialIndex],_=Math.max(g.start,m.start),S=Math.min(g.start+g.count,m.start+m.count);for(let E=_,y=S;E<y;E+=3){const R=E,P=E+1,D=E+2;o=zs(this,p,e,Fi,c,l,h,d,u,R,P,D),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const _=g,S=g+1,E=g+2;o=zs(this,r,e,Fi,c,l,h,d,u,_,S,E),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}Qe.prototype.isMesh=!0;function am(i,e,t,n,r,s,o,a){let c;if(e.side===tt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side!==In,a),c===null)return null;Ns.copy(a),Ns.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ns);return l<t.near||l>t.far?null:{distance:l,point:Ns.clone(),object:i}}function zs(i,e,t,n,r,s,o,a,c,l,h,d){On.fromBufferAttribute(r,l),Hn.fromBufferAttribute(r,h),Gn.fromBufferAttribute(r,d);const u=i.morphTargetInfluences;if(e.morphTargets&&s&&u){Cs.set(0,0,0),Rs.set(0,0,0),Ps.set(0,0,0);for(let m=0,v=s.length;m<v;m++){const x=u[m],g=s[m];x!==0&&(ma.fromBufferAttribute(g,l),ga.fromBufferAttribute(g,h),va.fromBufferAttribute(g,d),o?(Cs.addScaledVector(ma,x),Rs.addScaledVector(ga,x),Ps.addScaledVector(va,x)):(Cs.addScaledVector(ma.sub(On),x),Rs.addScaledVector(ga.sub(Hn),x),Ps.addScaledVector(va.sub(Gn),x)))}On.add(Cs),Hn.add(Rs),Gn.add(Ps)}i.isSkinnedMesh&&e.skinning&&(i.boneTransform(l,On),i.boneTransform(h,Hn),i.boneTransform(d,Gn));const f=am(i,e,t,n,On,Hn,Gn,xa);if(f){a&&(Is.fromBufferAttribute(a,l),Ds.fromBufferAttribute(a,h),Fs.fromBufferAttribute(a,d),f.uv=nt.getUV(xa,On,Hn,Gn,Is,Ds,Fs,new X)),c&&(Is.fromBufferAttribute(c,l),Ds.fromBufferAttribute(c,h),Fs.fromBufferAttribute(c,d),f.uv2=nt.getUV(xa,On,Hn,Gn,Is,Ds,Fs,new X));const m={a:l,b:h,c:d,normal:new b,materialIndex:0};nt.getNormal(On,Hn,Gn,m.normal),f.face=m}return f}class _l extends De{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function m(v,x,g,p,_,S,E,y,R,P,D){const B=S/R,H=E/P,O=S/2,A=E/2,I=y/2,F=R+1,L=P+1;let W=0,J=0;const j=new b;for(let oe=0;oe<L;oe++){const ne=oe*H-A;for(let pe=0;pe<F;pe++){const me=pe*B-O;j[v]=me*p,j[x]=ne*_,j[g]=I,l.push(j.x,j.y,j.z),j[v]=0,j[x]=0,j[g]=y>0?1:-1,h.push(j.x,j.y,j.z),d.push(pe/R),d.push(1-oe/P),W+=1}}for(let oe=0;oe<P;oe++)for(let ne=0;ne<R;ne++){const pe=u+ne+F*oe,me=u+ne+F*(oe+1),V=u+(ne+1)+F*(oe+1),ze=u+(ne+1)+F*oe;c.push(pe,me,ze),c.push(me,V,ze),J+=6}a.addGroup(f,J,D),f+=J,u+=W}}}function sr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function mt(i){const e={};for(let t=0;t<i.length;t++){const n=sr(i[t]);for(const r in n)e[r]=n[r]}return e}const lm={clone:sr,merge:mt};var cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends lt{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}en.prototype.isShaderMaterial=!0;class wl extends Ne{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new b),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}wl.prototype.isCamera=!0;class _t extends wl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}_t.prototype.isPerspectiveCamera=!0;const Ni=90,zi=1;class Ml extends Ne{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;const r=new _t(Ni,zi,e,t);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new b(1,0,0)),this.add(r);const s=new _t(Ni,zi,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new b(-1,0,0)),this.add(s);const o=new _t(Ni,zi,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(new b(0,1,0)),this.add(o);const a=new _t(Ni,zi,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new b(0,-1,0)),this.add(a);const c=new _t(Ni,zi,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new b(0,0,1)),this.add(c);const l=new _t(Ni,zi,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new b(0,0,-1)),this.add(l)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[r,s,o,a,c,l]=this.children,h=e.xr.enabled,d=e.getRenderTarget();e.xr.enabled=!1;const u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,r),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,c),n.texture.generateMipmaps=u,e.setRenderTarget(n,5),e.render(t,l),e.setRenderTarget(d),e.xr.enabled=h}}class Ao extends pt{constructor(e,t,n,r,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:pl,a=a!==void 0?a:xi,super(e,t,n,r,s,o,a,c,l,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}Ao.prototype.isCubeTexture=!0;class Tu extends pn{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new Ao(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pt,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Dt,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _l(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tt,blending:jn});s.uniforms.tEquirect.value=t;const o=new Qe(r,s),a=t.minFilter;return t.minFilter===To&&(t.minFilter=Pt),new Ml(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}Tu.prototype.isWebGLCubeRenderTarget=!0;class bl extends pt{constructor(e,t,n,r,s,o,a,c,l,h,d,u){super(null,o,a,c,l,h,r,s,d,u),this.image={data:e||null,width:t||1,height:n||1},this.magFilter=l!==void 0?l:ht,this.minFilter=h!==void 0?h:ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}bl.prototype.isDataTexture=!0;const Bi=new bi,Bs=new b;class Lo{constructor(e=new hn,t=new hn,n=new hn,r=new hn,s=new hn,o=new hn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,r=n[0],s=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7],u=n[8],f=n[9],m=n[10],v=n[11],x=n[12],g=n[13],p=n[14],_=n[15];return t[0].setComponents(a-r,d-c,v-u,_-x).normalize(),t[1].setComponents(a+r,d+c,v+u,_+x).normalize(),t[2].setComponents(a+s,d+l,v+f,_+g).normalize(),t[3].setComponents(a-s,d-l,v-f,_-g).normalize(),t[4].setComponents(a-o,d-h,v-m,_-p).normalize(),t[5].setComponents(a+o,d+h,v+m,_+p).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Bs.x=r.normal.x>0?e.max.x:e.min.x,Bs.y=r.normal.y>0?e.max.y:e.min.y,Bs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Au(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function um(i,e){const t=e.isWebGL2,n=new WeakMap;function r(l,h){const d=l.array,u=l.usage,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,d,u),l.onUploadCallback();let m=5126;return d instanceof Float32Array?m=5126:d instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):d instanceof Uint16Array?l.isFloat16BufferAttribute?t?m=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):m=5123:d instanceof Int16Array?m=5122:d instanceof Uint32Array?m=5125:d instanceof Int32Array?m=5124:d instanceof Int8Array?m=5120:d instanceof Uint8Array&&(m=5121),{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version}}function s(l,h,d){const u=h.array,f=h.updateRange;i.bindBuffer(d,l),f.count===-1?i.bufferSubData(d,0,u):(t?i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):i.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1)}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const d=n.get(l);d===void 0?n.set(l,r(l,h)):d.version<l.version&&(s(d.buffer,l,h),d.version=l.version)}return{get:o,remove:a,update:c}}class Sl extends De{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,d=e/a,u=t/c,f=[],m=[],v=[],x=[];for(let g=0;g<h;g++){const p=g*u-o;for(let _=0;_<l;_++){const S=_*d-s;m.push(S,-p,0),v.push(0,0,1),x.push(_/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let p=0;p<a;p++){const _=p+l*g,S=p+l*(g+1),E=p+1+l*(g+1),y=p+1+l*g;f.push(_,S,y),f.push(S,E,y)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(x,2))}}var dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,mm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm="vec3 transformed = vec3( position );",xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Cm=`#define PI 3.141592653589793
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
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`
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
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`vec3 diffuse = vec3( 1.0 );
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
#endif`,$m=`uniform bool receiveShadow;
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
#endif`,Qm=`#if defined( USE_ENVMAP )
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,ig=`PhysicalMaterial material;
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
#endif`,rg=`struct PhysicalMaterial {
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
}`,sg=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,lg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dg=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,yg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Mg=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#ifdef USE_SHADOWMAP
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
#endif`,Ng=`#ifdef USE_SHADOWMAP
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
#endif`,zg=`#ifdef USE_SHADOWMAP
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
#endif`,Bg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,Yg=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,jg=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Zg=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Jg=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,$g=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Qg=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Kg=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`#include <envmap_common_pars_fragment>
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`#if DEPTH_PACKING == 3200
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
}`,o0=`#include <common>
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
}`,a0=`#define DISTANCE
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
}`,l0=`#define DISTANCE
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
}`,c0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,x0=`#define MATCAP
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
}`,y0=`#define TOON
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
}`,_0=`#define TOON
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
}`,w0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,b0=`#define STANDARD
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
}`,S0=`#define STANDARD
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
}`,E0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,A0=`uniform vec3 diffuse;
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
}`,L0=`uniform float size;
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
}`,C0=`uniform vec3 color;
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
}`,R0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`uniform float rotation;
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
}`;const Le={alphamap_fragment:dm,alphamap_pars_fragment:fm,alphatest_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,begin_vertex:vm,beginnormal_vertex:xm,bsdfs:ym,bumpmap_pars_fragment:_m,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Sm,color_fragment:Em,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Lm,common:Cm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Dm,emissivemap_fragment:Fm,emissivemap_pars_fragment:Nm,encodings_fragment:zm,encodings_pars_fragment:Bm,envmap_fragment:Um,envmap_common_pars_fragment:Om,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:km,fog_pars_vertex:Wm,fog_fragment:qm,fog_pars_fragment:Xm,gradientmap_pars_fragment:Ym,lightmap_fragment:jm,lightmap_pars_fragment:Zm,lights_lambert_vertex:Jm,lights_pars_begin:$m,lights_toon_fragment:Km,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:rg,lights_fragment_begin:sg,lights_fragment_maps:og,lights_fragment_end:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:vg,morphnormal_vertex:xg,morphtarget_pars_vertex:yg,morphtarget_vertex:_g,normal_fragment_begin:wg,normal_fragment_maps:Mg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Tg,packing:Ag,premultiplied_alpha_fragment:Lg,project_vertex:Cg,dithering_fragment:Rg,dithering_pars_fragment:Pg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Ng,shadowmap_vertex:zg,shadowmask_pars_fragment:Bg,skinbase_vertex:Ug,skinning_pars_vertex:Og,skinning_vertex:Hg,skinnormal_vertex:Gg,specularmap_fragment:Vg,specularmap_pars_fragment:kg,tonemapping_fragment:Wg,tonemapping_pars_fragment:qg,transmissionmap_fragment:Xg,transmissionmap_pars_fragment:Yg,uv_pars_fragment:jg,uv_pars_vertex:Zg,uv_vertex:Jg,uv2_pars_fragment:$g,uv2_pars_vertex:Qg,uv2_vertex:Kg,worldpos_vertex:e0,background_frag:t0,background_vert:n0,cube_frag:i0,cube_vert:r0,depth_frag:s0,depth_vert:o0,distanceRGBA_frag:a0,distanceRGBA_vert:l0,equirect_frag:c0,equirect_vert:h0,linedashed_frag:u0,linedashed_vert:d0,meshbasic_frag:f0,meshbasic_vert:p0,meshlambert_frag:m0,meshlambert_vert:g0,meshmatcap_frag:v0,meshmatcap_vert:x0,meshtoon_frag:y0,meshtoon_vert:_0,meshphong_frag:w0,meshphong_vert:M0,meshphysical_frag:b0,meshphysical_vert:S0,normal_frag:E0,normal_vert:T0,points_frag:A0,points_vert:L0,shadow_frag:C0,shadow_vert:R0,sprite_frag:P0,sprite_vert:I0},te={common:{diffuse:{value:new le(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new ut},uv2Transform:{value:new ut},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new ut}},sprite:{diffuse:{value:new le(15658734)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new ut}}},un={basic:{uniforms:mt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:mt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.fog,te.lights,{emissive:{value:new le(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:mt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:mt([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:mt([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new le(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:mt([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:mt([te.points,te.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:mt([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:mt([te.common,te.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:mt([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Le.normal_vert,fragmentShader:Le.normal_frag},sprite:{uniforms:mt([te.sprite,te.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},cube:{uniforms:mt([te.envmap,{opacity:{value:1}}]),vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:mt([te.common,te.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:mt([te.lights,te.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};un.physical={uniforms:mt([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new X(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new le(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};function D0(i,e,t,n,r){const s=new le(0);let o=0,a,c,l=null,h=0,d=null;function u(m,v,x,g){let p=v.isScene===!0?v.background:null;p&&p.isTexture&&(p=e.get(p));const _=i.xr,S=_.getSession&&_.getSession();S&&S.environmentBlendMode==="additive"&&(p=null),p===null?f(s,o):p&&p.isColor&&(f(p,1),g=!0),(i.autoClear||g)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),p&&(p.isCubeTexture||p.mapping===Eo)?(c===void 0&&(c=new Qe(new _l(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:sr(un.cube.uniforms),vertexShader:un.cube.vertexShader,fragmentShader:un.cube.fragmentShader,side:tt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p._needsFlipEnvMap?-1:1,(l!==p||h!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=p,h=p.version,d=i.toneMapping),m.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Qe(new Sl(2,2),new en({name:"BackgroundMaterial",uniforms:sr(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(l!==p||h!==p.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,l=p,h=p.version,d=i.toneMapping),m.unshift(a,a.geometry,a.material,0,0,null))}function f(m,v){t.buffers.color.setClear(m.r,m.g,m.b,v,r)}return{getClearColor:function(){return s},setClearColor:function(m,v=1){s.set(m),o=v,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,f(s,o)},render:u}}function F0(i,e,t,n){const r=i.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},c=v(null);let l=c;function h(A,I,F,L,W){let J=!1;if(o){const j=m(L,F,I);l!==j&&(l=j,u(l.object)),J=x(L,W),J&&g(L,W)}else{const j=I.wireframe===!0;(l.geometry!==L.id||l.program!==F.id||l.wireframe!==j)&&(l.geometry=L.id,l.program=F.id,l.wireframe=j,J=!0)}A.isInstancedMesh===!0&&(J=!0),W!==null&&t.update(W,34963),J&&(R(A,I,F,L),W!==null&&i.bindBuffer(34963,t.get(W).buffer))}function d(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function u(A){return n.isWebGL2?i.bindVertexArray(A):s.bindVertexArrayOES(A)}function f(A){return n.isWebGL2?i.deleteVertexArray(A):s.deleteVertexArrayOES(A)}function m(A,I,F){const L=F.wireframe===!0;let W=a[A.id];W===void 0&&(W={},a[A.id]=W);let J=W[I.id];J===void 0&&(J={},W[I.id]=J);let j=J[L];return j===void 0&&(j=v(d()),J[L]=j),j}function v(A){const I=[],F=[],L=[];for(let W=0;W<r;W++)I[W]=0,F[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:L,object:A,attributes:{},index:null}}function x(A,I){const F=l.attributes,L=A.attributes;let W=0;for(const J in L){const j=F[J],oe=L[J];if(j===void 0||j.attribute!==oe||j.data!==oe.data)return!0;W++}return l.attributesNum!==W||l.index!==I}function g(A,I){const F={},L=A.attributes;let W=0;for(const J in L){const j=L[J],oe={};oe.attribute=j,j.data&&(oe.data=j.data),F[J]=oe,W++}l.attributes=F,l.attributesNum=W,l.index=I}function p(){const A=l.newAttributes;for(let I=0,F=A.length;I<F;I++)A[I]=0}function _(A){S(A,0)}function S(A,I){const F=l.newAttributes,L=l.enabledAttributes,W=l.attributeDivisors;F[A]=1,L[A]===0&&(i.enableVertexAttribArray(A),L[A]=1),W[A]!==I&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,I),W[A]=I)}function E(){const A=l.newAttributes,I=l.enabledAttributes;for(let F=0,L=I.length;F<L;F++)I[F]!==A[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function y(A,I,F,L,W,J){n.isWebGL2===!0&&(F===5124||F===5125)?i.vertexAttribIPointer(A,I,F,W,J):i.vertexAttribPointer(A,I,F,L,W,J)}function R(A,I,F,L){if(n.isWebGL2===!1&&(A.isInstancedMesh||L.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;p();const W=L.attributes,J=F.getAttributes(),j=I.defaultAttributeValues;for(const oe in J){const ne=J[oe];if(ne>=0){const pe=W[oe];if(pe!==void 0){const me=pe.normalized,V=pe.itemSize,ze=t.get(pe);if(ze===void 0)continue;const Te=ze.buffer,fe=ze.type,ue=ze.bytesPerElement;if(pe.isInterleavedBufferAttribute){const Me=pe.data,Se=Me.stride,Ee=pe.offset;Me&&Me.isInstancedInterleavedBuffer?(S(ne,Me.meshPerAttribute),L._maxInstanceCount===void 0&&(L._maxInstanceCount=Me.meshPerAttribute*Me.count)):_(ne),i.bindBuffer(34962,Te),y(ne,V,fe,me,Se*ue,Ee*ue)}else pe.isInstancedBufferAttribute?(S(ne,pe.meshPerAttribute),L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)):_(ne),i.bindBuffer(34962,Te),y(ne,V,fe,me,0,0)}else if(oe==="instanceMatrix"){const me=t.get(A.instanceMatrix);if(me===void 0)continue;const V=me.buffer,ze=me.type;S(ne+0,1),S(ne+1,1),S(ne+2,1),S(ne+3,1),i.bindBuffer(34962,V),i.vertexAttribPointer(ne+0,4,ze,!1,64,0),i.vertexAttribPointer(ne+1,4,ze,!1,64,16),i.vertexAttribPointer(ne+2,4,ze,!1,64,32),i.vertexAttribPointer(ne+3,4,ze,!1,64,48)}else if(oe==="instanceColor"){const me=t.get(A.instanceColor);if(me===void 0)continue;const V=me.buffer,ze=me.type;S(ne,1),i.bindBuffer(34962,V),i.vertexAttribPointer(ne,3,ze,!1,12,0)}else if(j!==void 0){const me=j[oe];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(ne,me);break;case 3:i.vertexAttrib3fv(ne,me);break;case 4:i.vertexAttrib4fv(ne,me);break;default:i.vertexAttrib1fv(ne,me)}}}}E()}function P(){H();for(const A in a){const I=a[A];for(const F in I){const L=I[F];for(const W in L)f(L[W].object),delete L[W];delete I[F]}delete a[A]}}function D(A){if(a[A.id]===void 0)return;const I=a[A.id];for(const F in I){const L=I[F];for(const W in L)f(L[W].object),delete L[W];delete I[F]}delete a[A.id]}function B(A){for(const I in a){const F=a[I];if(F[A.id]===void 0)continue;const L=F[A.id];for(const W in L)f(L[W].object),delete L[W];delete F[A.id]}}function H(){O(),l!==c&&(l=c,u(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:H,resetDefaultState:O,dispose:P,releaseStatesOfGeometry:D,releaseStatesOfProgram:B,initAttributes:p,enableAttribute:_,disableUnusedAttributes:E}}function N0(i,e,t,n){const r=n.isWebGL2;let s;function o(l){s=l}function a(l,h){i.drawArrays(s,l,h),t.update(h,s,1)}function c(l,h,d){if(d===0)return;let u,f;if(r)u=i,f="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](s,l,h,d),t.update(h,s,d)}this.setMode=o,this.render=a,this.renderInstances=c}function z0(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(y){if(y==="highp"){if(i.getShaderPrecisionFormat(35633,36338).precision>0&&i.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(35633,36337).precision>0&&i.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&i instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const c=s(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=t.logarithmicDepthBuffer===!0,h=i.getParameter(34930),d=i.getParameter(35660),u=i.getParameter(3379),f=i.getParameter(34076),m=i.getParameter(34921),v=i.getParameter(36347),x=i.getParameter(36348),g=i.getParameter(36349),p=d>0,_=o||e.has("OES_texture_float"),S=p&&_,E=o?i.getParameter(36183):0;return{isWebGL2:o,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:p,floatFragmentTextures:_,floatVertexTextures:S,maxSamples:E}}function B0(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new hn,a=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u,f){const m=d.length!==0||u||n!==0||r;return r=u,t=h(d,f,0),n=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,l()},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,g=i.get(d);if(!r||m===null||m.length===0||s&&!x)s?h(null):l();else{const p=s?0:n,_=p*4;let S=g.clippingState||null;c.value=S,S=h(m,u,_,f);for(let E=0;E!==_;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=p}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let x=null;if(v!==0){if(x=c.value,m!==!0||x===null){const g=f+v*4,p=u.matrixWorldInverse;a.getNormalMatrix(p),(x===null||x.length<g)&&(x=new Float32Array(g));for(let _=0,S=f;_!==v;++_,S+=4)o.copy(d[_]).applyMatrix4(p,a),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function U0(i){let e=new WeakMap;function t(o,a){return a===yc?o.mapping=pl:a===_c&&(o.mapping=ml),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===yc||a===_c)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=i.getRenderTarget(),h=new Tu(c.height/2);return h.fromEquirectangularTexture(i,o),e.set(o,h),i.setRenderTarget(l),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function O0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){const r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function H0(i,e,t,n){const r={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const m in u)e.update(u[m],34962);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let x=0,g=v.length;x<g;x++)e.update(v[x],34962)}}function l(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const p=f.array;v=f.version;for(let _=0,S=p.length;_<S;_+=3){const E=p[_+0],y=p[_+1],R=p[_+2];u.push(E,y,y,R,R,E)}}else{const p=m.array;v=m.version;for(let _=0,S=p.length/3-1;_<S;_+=3){const E=_+0,y=_+1,R=_+2;u.push(E,y,y,R,R,E)}}const x=new(Eu(u)>65535?Su:bu)(u,1);x.version=v;const g=s.get(d);g&&e.remove(g),s.set(d,x)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function G0(i,e,t,n){const r=n.isWebGL2;let s;function o(u){s=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,f){i.drawElements(s,f,a,u*c),t.update(f,s,1)}function d(u,f,m){if(m===0)return;let v,x;if(r)v=i,x="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](s,f,a,u*c,m),t.update(f,s,m)}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d}function V0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function k0(i,e){return i[0]-e[0]}function W0(i,e){return Math.abs(e[1])-Math.abs(i[1])}function q0(i){const e={},t=new Float32Array(8),n=[];for(let s=0;s<8;s++)n[s]=[s,0];function r(s,o,a,c){const l=s.morphTargetInfluences,h=l===void 0?0:l.length;let d=e[o.id];if(d===void 0){d=[];for(let x=0;x<h;x++)d[x]=[x,0];e[o.id]=d}for(let x=0;x<h;x++){const g=d[x];g[0]=x,g[1]=l[x]}d.sort(W0);for(let x=0;x<8;x++)x<h&&d[x][1]?(n[x][0]=d[x][0],n[x][1]=d[x][1]):(n[x][0]=Number.MAX_SAFE_INTEGER,n[x][1]=0);n.sort(k0);const u=a.morphTargets&&o.morphAttributes.position,f=a.morphNormals&&o.morphAttributes.normal;let m=0;for(let x=0;x<8;x++){const g=n[x],p=g[0],_=g[1];p!==Number.MAX_SAFE_INTEGER&&_?(u&&o.getAttribute("morphTarget"+x)!==u[p]&&o.setAttribute("morphTarget"+x,u[p]),f&&o.getAttribute("morphNormal"+x)!==f[p]&&o.setAttribute("morphNormal"+x,f[p]),t[x]=_,m+=_):(u&&o.hasAttribute("morphTarget"+x)===!0&&o.deleteAttribute("morphTarget"+x),f&&o.hasAttribute("morphNormal"+x)===!0&&o.deleteAttribute("morphNormal"+x),t[x]=0)}const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",t)}return{update:r}}function X0(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);return r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),t.update(c.instanceMatrix,34962),c.instanceColor!==null&&t.update(c.instanceColor,34962)),d}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}class Lu extends pt{constructor(e=null,t=1,n=1,r=1){super(null),this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=Ut,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Lu.prototype.isDataTexture2DArray=!0;class Cu extends pt{constructor(e=null,t=1,n=1,r=1){super(null),this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=Ut,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Cu.prototype.isDataTexture3D=!0;const Ru=new pt,Y0=new Lu,j0=new Cu,Pu=new Ao,Yc=[],jc=[],Zc=new Float32Array(16),Jc=new Float32Array(9),$c=new Float32Array(4);function pr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Yc[r];if(s===void 0&&(s=new Float32Array(r),Yc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Iu(i,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function J0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function $0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function K0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;$c.set(n),i.uniformMatrix2fv(this.addr,!1,$c),vt(t,n)}}function ev(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),vt(t,n)}}function tv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),vt(t,n)}}function nv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iv(i,e){const t=this.cache;bt(t,e)||(i.uniform2iv(this.addr,e),vt(t,e))}function rv(i,e){const t=this.cache;bt(t,e)||(i.uniform3iv(this.addr,e),vt(t,e))}function sv(i,e){const t=this.cache;bt(t,e)||(i.uniform4iv(this.addr,e),vt(t,e))}function ov(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function av(i,e){const t=this.cache;bt(t,e)||(i.uniform2uiv(this.addr,e),vt(t,e))}function lv(i,e){const t=this.cache;bt(t,e)||(i.uniform3uiv(this.addr,e),vt(t,e))}function cv(i,e){const t=this.cache;bt(t,e)||(i.uniform4uiv(this.addr,e),vt(t,e))}function hv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.safeSetTexture2D(e||Ru,r)}function uv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||j0,r)}function dv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.safeSetTextureCube(e||Pu,r)}function fv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Y0,r)}function pv(i){switch(i){case 5126:return Z0;case 35664:return J0;case 35665:return $0;case 35666:return Q0;case 35674:return K0;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return rv;case 35669:case 35673:return sv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(i,e){i.uniform1fv(this.addr,e)}function gv(i,e){const t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function vv(i,e){const t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function xv(i,e){const t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function yv(i,e){const t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _v(i,e){const t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wv(i,e){const t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mv(i,e){i.uniform1iv(this.addr,e)}function bv(i,e){i.uniform2iv(this.addr,e)}function Sv(i,e){i.uniform3iv(this.addr,e)}function Ev(i,e){i.uniform4iv(this.addr,e)}function Tv(i,e){i.uniform1uiv(this.addr,e)}function Av(i,e){i.uniform2uiv(this.addr,e)}function Lv(i,e){i.uniform3uiv(this.addr,e)}function Cv(i,e){i.uniform4uiv(this.addr,e)}function Rv(i,e,t){const n=e.length,r=Iu(t,n);i.uniform1iv(this.addr,r);for(let s=0;s!==n;++s)t.safeSetTexture2D(e[s]||Ru,r[s])}function Pv(i,e,t){const n=e.length,r=Iu(t,n);i.uniform1iv(this.addr,r);for(let s=0;s!==n;++s)t.safeSetTextureCube(e[s]||Pu,r[s])}function Iv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return xv;case 35674:return yv;case 35675:return _v;case 35676:return wv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return Av;case 36295:return Lv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35680:case 36300:case 36308:case 36293:return Pv}}function Dv(i,e,t){this.id=i,this.addr=t,this.cache=[],this.setValue=pv(e.type)}function Du(i,e,t){this.id=i,this.addr=t,this.cache=[],this.size=e.size,this.setValue=Iv(e.type)}Du.prototype.updateCache=function(i){const e=this.cache;i instanceof Float32Array&&e.length!==i.length&&(this.cache=new Float32Array(i.length)),vt(e,i)};function Fu(i){this.id=i,this.seq=[],this.map={}}Fu.prototype.setValue=function(i,e,t){const n=this.seq;for(let r=0,s=n.length;r!==s;++r){const o=n[r];o.setValue(i,e[o.id],t)}};const ya=/(\w+)(\])?(\[|\.)?/g;function Qc(i,e){i.seq.push(e),i.map[e.id]=e}function Fv(i,e,t){const n=i.name,r=n.length;for(ya.lastIndex=0;;){const s=ya.exec(n),o=ya.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Qc(t,l===void 0?new Dv(a,i,e):new Du(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Fu(a),Qc(t,d)),t=d}}}function Zn(i,e){this.seq=[],this.map={};const t=i.getProgramParameter(e,35718);for(let n=0;n<t;++n){const r=i.getActiveUniform(e,n),s=i.getUniformLocation(e,r.name);Fv(r,s,this)}}Zn.prototype.setValue=function(i,e,t,n){const r=this.map[e];r!==void 0&&r.setValue(i,t,n)};Zn.prototype.setOptional=function(i,e,t){const n=e[t];n!==void 0&&this.setValue(i,t,n)};Zn.upload=function(i,e,t,n){for(let r=0,s=e.length;r!==s;++r){const o=e[r],a=t[o.id];a.needsUpdate!==!1&&o.setValue(i,a.value,n)}};Zn.seqWithValue=function(i,e){const t=[];for(let n=0,r=i.length;n!==r;++n){const s=i[n];s.id in e&&t.push(s)}return t};function Kc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}let Nv=0;function zv(i){const e=i.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function Nu(i){switch(i){case Tt:return["Linear","( value )"];case Dn:return["sRGB","( value )"];case yl:return["RGBE","( value )"];case vu:return["RGBM","( value, 7.0 )"];case xu:return["RGBM","( value, 16.0 )"];case yu:return["RGBD","( value, 256.0 )"];case xl:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case Hp:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",i),["Linear","( value )"]}}function eh(i,e,t){const n=i.getShaderParameter(e,35713),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=i.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+r+zv(s)}function Ar(i,e){const t=Nu(e);return"vec4 "+i+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function Bv(i,e){const t=Nu(e);return"vec4 "+i+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Uv(i,e){let t;switch(e){case Of:t="Linear";break;case Hf:t="Reinhard";break;case Gf:t="OptimizedCineon";break;case fu:t="ACESFilmic";break;case Vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ov(i){return[i.extensionDerivatives||i.envMapCubeUV||i.bumpMap||i.tangentSpaceNormalMap||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ur).join(`
`)}function Hv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gv(i,e){const t={},n=i.getProgramParameter(e,35721);for(let r=0;r<n;r++){const o=i.getActiveAttrib(e,r).name;t[o]=i.getAttribLocation(e,o)}return t}function Ur(i){return i!==""}function th(i,e){return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(i){return i.replace(Vv,kv)}function kv(i,e){const t=Le[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Xa(t)}const Wv=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(i){return i.replace(qv,zu).replace(Wv,Xv)}function Xv(i,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),zu(i,e,t,n)}function zu(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rh(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Yv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Br&&(e="SHADOWMAP_TYPE_VSM"),e}function jv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pl:case ml:e="ENVMAP_TYPE_CUBE";break;case Eo:case gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ml:case gl:e="ENVMAP_MODE_REFRACTION";break}return e}function Jv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case So:e="ENVMAP_BLENDING_MULTIPLY";break;case Bf:e="ENVMAP_BLENDING_MIX";break;case Uf:e="ENVMAP_BLENDING_ADD";break}return e}function $v(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Yv(t),l=jv(t),h=Zv(t),d=Jv(t),u=i.gammaFactor>0?i.gammaFactor:1,f=t.isWebGL2?"":Ov(t),m=Hv(s),v=r.createProgram();let x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=[m].filter(Ur).join(`
`),x.length>0&&(x+=`
`),g=[f,m].filter(Ur).join(`
`),g.length>0&&(g+=`
`)):(x=[rh(t),"#define SHADER_NAME "+t.shaderName,m,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+u,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),g=[f,rh(t),"#define SHADER_NAME "+t.shaderName,m,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Le.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",Le.encodings_pars_fragment,t.map?Ar("mapTexelToLinear",t.mapEncoding):"",t.matcap?Ar("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?Ar("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?Ar("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?Ar("lightMapTexelToLinear",t.lightMapEncoding):"",Bv("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),o=Xa(o),o=th(o,t),o=nh(o,t),a=Xa(a),a=th(a,t),a=nh(a,t),o=ih(o),a=ih(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Fc?"":"out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=p+x+o,S=p+g+a,E=Kc(r,35633,_),y=Kc(r,35632,S);if(r.attachShader(v,E),r.attachShader(v,y),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),i.debug.checkShaderErrors){const D=r.getProgramInfoLog(v).trim(),B=r.getShaderInfoLog(E).trim(),H=r.getShaderInfoLog(y).trim();let O=!0,A=!0;if(r.getProgramParameter(v,35714)===!1){O=!1;const I=eh(r,E,"vertex"),F=eh(r,y,"fragment");console.error("THREE.WebGLProgram: shader error: ",r.getError(),"35715",r.getProgramParameter(v,35715),"gl.getProgramInfoLog",D,I,F)}else D!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",D):(B===""||H==="")&&(A=!1);A&&(this.diagnostics={runnable:O,programLog:D,vertexShader:{log:B,prefix:x},fragmentShader:{log:H,prefix:g}})}r.deleteShader(E),r.deleteShader(y);let R;this.getUniforms=function(){return R===void 0&&(R=new Zn(r,v)),R};let P;return this.getAttributes=function(){return P===void 0&&(P=Gv(r,v)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.name=t.shaderName,this.id=Nv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=y,this}function Qv(i,e,t,n,r,s){const o=[],a=n.isWebGL2,c=n.logarithmicDepthBuffer,l=n.floatVertexTextures,h=n.maxVertexUniforms,d=n.vertexTextures;let u=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},m=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function v(y){const P=y.skeleton.bones;if(l)return 1024;{const B=Math.floor((h-20)/4),H=Math.min(B,P.length);return H<P.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+P.length+" bones. This GPU supports "+H+"."),0):H}}function x(y){let R;return y&&y.isTexture?R=y.encoding:y&&y.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),R=y.texture.encoding):R=Tt,R}function g(y,R,P,D,B){const H=D.fog,O=y.isMeshStandardMaterial?D.environment:null,A=e.get(y.envMap||O),I=f[y.type],F=B.isSkinnedMesh?v(B):0;y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let L,W;if(I){const oe=un[I];L=oe.vertexShader,W=oe.fragmentShader}else L=y.vertexShader,W=y.fragmentShader;const J=i.getRenderTarget();return{isWebGL2:a,shaderID:I,shaderName:y.type,vertexShader:L,fragmentShader:W,defines:y.defines,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,instancing:B.isInstancedMesh===!0,instancingColor:B.isInstancedMesh===!0&&B.instanceColor!==null,supportsVertexTextures:d,outputEncoding:J!==null?x(J.texture):i.outputEncoding,map:!!y.map,mapEncoding:x(y.map),matcap:!!y.matcap,matcapEncoding:x(y.matcap),envMap:!!A,envMapMode:A&&A.mapping,envMapEncoding:x(A),envMapCubeUV:!!A&&(A.mapping===Eo||A.mapping===gl),lightMap:!!y.lightMap,lightMapEncoding:x(y.lightMap),aoMap:!!y.aoMap,emissiveMap:!!y.emissiveMap,emissiveMapEncoding:x(y.emissiveMap),bumpMap:!!y.bumpMap,normalMap:!!y.normalMap,objectSpaceNormalMap:y.normalMapType===Vp,tangentSpaceNormalMap:y.normalMapType===ur,clearcoatMap:!!y.clearcoatMap,clearcoatRoughnessMap:!!y.clearcoatRoughnessMap,clearcoatNormalMap:!!y.clearcoatNormalMap,displacementMap:!!y.displacementMap,roughnessMap:!!y.roughnessMap,metalnessMap:!!y.metalnessMap,specularMap:!!y.specularMap,alphaMap:!!y.alphaMap,gradientMap:!!y.gradientMap,sheen:!!y.sheen,transmissionMap:!!y.transmissionMap,combine:y.combine,vertexTangents:y.normalMap&&y.vertexTangents,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&B.geometry&&B.geometry.attributes.color&&B.geometry.attributes.color.itemSize===4,vertexUvs:!!y.map||!!y.bumpMap||!!y.normalMap||!!y.specularMap||!!y.alphaMap||!!y.emissiveMap||!!y.roughnessMap||!!y.metalnessMap||!!y.clearcoatMap||!!y.clearcoatRoughnessMap||!!y.clearcoatNormalMap||!!y.displacementMap||!!y.transmissionMap,uvsVertexOnly:!(y.map||y.bumpMap||y.normalMap||y.specularMap||y.alphaMap||y.emissiveMap||y.roughnessMap||y.metalnessMap||y.clearcoatNormalMap||y.transmissionMap)&&!!y.displacementMap,fog:!!H,useFog:y.fog,fogExp2:H&&H.isFogExp2,flatShading:!!y.flatShading,sizeAttenuation:y.sizeAttenuation,logarithmicDepthBuffer:c,skinning:y.skinning&&F>0,maxBones:F,useVertexTexture:l,morphTargets:y.morphTargets,morphNormals:y.morphNormals,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:y.toneMapped?i.toneMapping:Ki,physicallyCorrectLights:i.physicallyCorrectLights,premultipliedAlpha:y.premultipliedAlpha,alphaTest:y.alphaTest,doubleSided:y.side===In,flipSided:y.side===tt,depthPacking:y.depthPacking!==void 0?y.depthPacking:!1,index0AttributeName:y.index0AttributeName,extensionDerivatives:y.extensions&&y.extensions.derivatives,extensionFragDepth:y.extensions&&y.extensions.fragDepth,extensionDrawBuffers:y.extensions&&y.extensions.drawBuffers,extensionShaderTextureLOD:y.extensions&&y.extensions.shaderTextureLOD,rendererExtensionFragDepth:a||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:a||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:a||t.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){const R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.fragmentShader),R.push(y.vertexShader)),y.defines!==void 0)for(const P in y.defines)R.push(P),R.push(y.defines[P]);if(y.isRawShaderMaterial===!1){for(let P=0;P<m.length;P++)R.push(y[m[P]]);R.push(i.outputEncoding),R.push(i.gammaFactor)}return R.push(y.customProgramCacheKey),R.join()}function _(y){const R=f[y.type];let P;if(R){const D=un[R];P=lm.clone(D.uniforms)}else P=y.uniforms;return P}function S(y,R){let P;for(let D=0,B=o.length;D<B;D++){const H=o[D];if(H.cacheKey===R){P=H,++P.usedTimes;break}}return P===void 0&&(P=new $v(i,R,y,r),o.push(P)),P}function E(y){if(--y.usedTimes===0){const R=o.indexOf(y);o[R]=o[o.length-1],o.pop(),y.destroy()}}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:E,programs:o}}function Kv(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function ex(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.program!==e.program?i.program.id-e.program.id:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function tx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sh(i){const e=[];let t=0;const n=[],r=[],s={id:-1};function o(){t=0,n.length=0,r.length=0}function a(u,f,m,v,x,g){let p=e[t];const _=i.get(m);return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,program:_.program||s,groupOrder:v,renderOrder:u.renderOrder,z:x,group:g},e[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.program=_.program||s,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function c(u,f,m,v,x,g){const p=a(u,f,m,v,x,g);(m.transparent===!0?r:n).push(p)}function l(u,f,m,v,x,g){const p=a(u,f,m,v,x,g);(m.transparent===!0?r:n).unshift(p)}function h(u,f){n.length>1&&n.sort(u||ex),r.length>1&&r.sort(f||tx)}function d(){for(let u=t,f=e.length;u<f;u++){const m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.program=null,m.group=null}}return{opaque:n,transparent:r,init:o,push:c,unshift:l,finish:d,sort:h}}function nx(i){let e=new WeakMap;function t(r,s){let o;return e.has(r)===!1?(o=new sh(i),e.set(r,[o])):s>=e.get(r).length?(o=new sh(i),e.get(r).push(o)):o=e.get(r)[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ix(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new le};break;case"SpotLight":t={position:new b,direction:new b,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new b,halfWidth:new b,halfHeight:new b};break}return i[e.id]=t,t}}}function rx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let sx=0;function ox(i,e){return(e.castShadow?1:0)-(i.castShadow?1:0)}function ax(i,e){const t=new ix,n=rx(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let h=0;h<9;h++)r.probe.push(new b);const s=new b,o=new ae,a=new ae;function c(h){let d=0,u=0,f=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let m=0,v=0,x=0,g=0,p=0,_=0,S=0,E=0;h.sort(ox);for(let R=0,P=h.length;R<P;R++){const D=h[R],B=D.color,H=D.intensity,O=D.distance,A=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=B.r*H,u+=B.g*H,f+=B.b*H;else if(D.isLightProbe)for(let I=0;I<9;I++)r.probe[I].addScaledVector(D.sh.coefficients[I],H);else if(D.isDirectionalLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const F=D.shadow,L=n.get(D);L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,r.directionalShadow[m]=L,r.directionalShadowMap[m]=A,r.directionalShadowMatrix[m]=D.shadow.matrix,_++}r.directional[m]=I,m++}else if(D.isSpotLight){const I=t.get(D);if(I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(B).multiplyScalar(H),I.distance=O,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,D.castShadow){const F=D.shadow,L=n.get(D);L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,r.spotShadow[x]=L,r.spotShadowMap[x]=A,r.spotShadowMatrix[x]=D.shadow.matrix,E++}r.spot[x]=I,x++}else if(D.isRectAreaLight){const I=t.get(D);I.color.copy(B).multiplyScalar(H),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),r.rectArea[g]=I,g++}else if(D.isPointLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),I.distance=D.distance,I.decay=D.decay,D.castShadow){const F=D.shadow,L=n.get(D);L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,L.shadowCameraNear=F.camera.near,L.shadowCameraFar=F.camera.far,r.pointShadow[v]=L,r.pointShadowMap[v]=A,r.pointShadowMatrix[v]=D.shadow.matrix,S++}r.point[v]=I,v++}else if(D.isHemisphereLight){const I=t.get(D);I.skyColor.copy(D.color).multiplyScalar(H),I.groundColor.copy(D.groundColor).multiplyScalar(H),r.hemi[p]=I,p++}}g>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=te.LTC_FLOAT_1,r.rectAreaLTC2=te.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=te.LTC_HALF_1,r.rectAreaLTC2=te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=u,r.ambient[2]=f;const y=r.hash;(y.directionalLength!==m||y.pointLength!==v||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==p||y.numDirectionalShadows!==_||y.numPointShadows!==S||y.numSpotShadows!==E)&&(r.directional.length=m,r.spot.length=x,r.rectArea.length=g,r.point.length=v,r.hemi.length=p,r.directionalShadow.length=_,r.directionalShadowMap.length=_,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=E,r.spotShadowMap.length=E,r.directionalShadowMatrix.length=_,r.pointShadowMatrix.length=S,r.spotShadowMatrix.length=E,y.directionalLength=m,y.pointLength=v,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=p,y.numDirectionalShadows=_,y.numPointShadows=S,y.numSpotShadows=E,r.version=sx++)}function l(h,d){let u=0,f=0,m=0,v=0,x=0;const g=d.matrixWorldInverse;for(let p=0,_=h.length;p<_;p++){const S=h[p];if(S.isDirectionalLight){const E=r.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(S.isSpotLight){const E=r.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const E=r.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),o.copy(S.matrixWorld),o.premultiply(g),a.extractRotation(o),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){const E=r.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const E=r.hemi[x];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),E.direction.normalize(),x++}}}return{setup:c,setupView:l,state:r}}function oh(i,e){const t=new ax(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function c(){t.setup(n)}function l(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function lx(i,e){let t=new WeakMap;function n(s,o=0){let a;return t.has(s)===!1?(a=new oh(i,e),t.set(s,[a])):o>=t.get(s).length?(a=new oh(i,e),t.get(s).push(a)):a=t.get(s)[o],a}function r(){t=new WeakMap}return{get:n,dispose:r}}class El extends lt{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=Gp,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}El.prototype.isMeshDepthMaterial=!0;class Bu extends lt{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new b,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}Bu.prototype.isMeshDistanceMaterial=!0;var cx=`uniform sampler2D shadow_pass;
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
}`,hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function Uu(i,e,t){let n=new Lo;const r=new X,s=new X,o=new Ge,a=[],c=[],l={},h=t.maxTextureSize,d={0:tt,1:us,2:In},u=new en({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:hx,fragmentShader:cx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new De;m.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qe(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl,this.render=function(y,R,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;const D=i.getRenderTarget(),B=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),O=i.state;O.setBlending(jn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);for(let A=0,I=y.length;A<I;A++){const F=y[A],L=F.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const W=L.getFrameExtents();if(r.multiply(W),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,L.mapSize.y=s.y)),L.map===null&&!L.isPointLightShadow&&this.type===Br){const j={minFilter:Pt,magFilter:Pt,format:Dt};L.map=new pn(r.x,r.y,j),L.map.texture.name=F.name+".shadowMap",L.mapPass=new pn(r.x,r.y,j),L.camera.updateProjectionMatrix()}if(L.map===null){const j={minFilter:ht,magFilter:ht,format:Dt};L.map=new pn(r.x,r.y,j),L.map.texture.name=F.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();const J=L.getViewportCount();for(let j=0;j<J;j++){const oe=L.getViewport(j);o.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),O.viewport(o),L.updateMatrices(F,j),n=L.getFrustum(),E(R,P,L.camera,F,this.type)}!L.isPointLightShadow&&this.type===Br&&g(L,P),L.needsUpdate=!1}x.needsUpdate=!1,i.setRenderTarget(D,B,H)};function g(y,R){const P=e.update(v);u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(R,null,P,u,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(R,null,P,f,v,null)}function p(y,R,P){const D=y<<0|R<<1|P<<2;let B=a[D];return B===void 0&&(B=new El({depthPacking:_u,morphTargets:y,skinning:R}),a[D]=B),B}function _(y,R,P){const D=y<<0|R<<1|P<<2;let B=c[D];return B===void 0&&(B=new Bu({morphTargets:y,skinning:R}),c[D]=B),B}function S(y,R,P,D,B,H,O){let A=null,I=p,F=y.customDepthMaterial;if(D.isPointLight===!0&&(I=_,F=y.customDistanceMaterial),F===void 0){let L=!1;P.morphTargets===!0&&(L=R.morphAttributes&&R.morphAttributes.position&&R.morphAttributes.position.length>0);let W=!1;y.isSkinnedMesh===!0&&(P.skinning===!0?W=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",y));const J=y.isInstancedMesh===!0;A=I(L,W,J)}else A=F;if(i.localClippingEnabled&&P.clipShadows===!0&&P.clippingPlanes.length!==0){const L=A.uuid,W=P.uuid;let J=l[L];J===void 0&&(J={},l[L]=J);let j=J[W];j===void 0&&(j=A.clone(),J[W]=j),A=j}return A.visible=P.visible,A.wireframe=P.wireframe,O===Br?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:d[P.side],A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,D.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(A.referencePosition.setFromMatrixPosition(D.matrixWorld),A.nearDistance=B,A.farDistance=H),A}function E(y,R,P,D,B){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&B===Br)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,y.matrixWorld);const A=e.update(y),I=y.material;if(Array.isArray(I)){const F=A.groups;for(let L=0,W=F.length;L<W;L++){const J=F[L],j=I[J.materialIndex];if(j&&j.visible){const oe=S(y,A,j,D,P.near,P.far,B);i.renderBufferDirect(P,null,A,oe,y,J)}}}else if(I.visible){const F=S(y,A,I,D,P.near,P.far,B);i.renderBufferDirect(P,null,A,F,y,null)}}const O=y.children;for(let A=0,I=O.length;A<I;A++)E(O[A],R,P,D,B)}}function ux(i,e,t){const n=t.isWebGL2;function r(){let C=!1;const Q=new Ge;let ee=null;const de=new Ge(0,0,0,0);return{setMask:function(Y){ee!==Y&&!C&&(i.colorMask(Y,Y,Y,Y),ee=Y)},setLocked:function(Y){C=Y},setClear:function(Y,ge,Be,Ke,ii){ii===!0&&(Y*=Ke,ge*=Ke,Be*=Ke),Q.set(Y,ge,Be,Ke),de.equals(Q)===!1&&(i.clearColor(Y,ge,Be,Ke),de.copy(Q))},reset:function(){C=!1,ee=null,de.set(-1,0,0,0)}}}function s(){let C=!1,Q=null,ee=null,de=null;return{setTest:function(Y){Y?pe(2929):me(2929)},setMask:function(Y){Q!==Y&&!C&&(i.depthMask(Y),Q=Y)},setFunc:function(Y){if(ee!==Y){if(Y)switch(Y){case Rf:i.depthFunc(512);break;case Pf:i.depthFunc(519);break;case If:i.depthFunc(513);break;case ka:i.depthFunc(515);break;case Df:i.depthFunc(514);break;case Ff:i.depthFunc(518);break;case Nf:i.depthFunc(516);break;case zf:i.depthFunc(517);break;default:i.depthFunc(515)}else i.depthFunc(515);ee=Y}},setLocked:function(Y){C=Y},setClear:function(Y){de!==Y&&(i.clearDepth(Y),de=Y)},reset:function(){C=!1,Q=null,ee=null,de=null}}}function o(){let C=!1,Q=null,ee=null,de=null,Y=null,ge=null,Be=null,Ke=null,ii=null;return{setTest:function(Je){C||(Je?pe(2960):me(2960))},setMask:function(Je){Q!==Je&&!C&&(i.stencilMask(Je),Q=Je)},setFunc:function(Je,_n,kt){(ee!==Je||de!==_n||Y!==kt)&&(i.stencilFunc(Je,_n,kt),ee=Je,de=_n,Y=kt)},setOp:function(Je,_n,kt){(ge!==Je||Be!==_n||Ke!==kt)&&(i.stencilOp(Je,_n,kt),ge=Je,Be=_n,Ke=kt)},setLocked:function(Je){C=Je},setClear:function(Je){ii!==Je&&(i.clearStencil(Je),ii=Je)},reset:function(){C=!1,Q=null,ee=null,de=null,Y=null,ge=null,Be=null,Ke=null,ii=null}}}const a=new r,c=new s,l=new o;let h={},d=null,u={},f=null,m=!1,v=null,x=null,g=null,p=null,_=null,S=null,E=null,y=!1,R=null,P=null,D=null,B=null,H=null;const O=i.getParameter(35661);let A=!1,I=0;const F=i.getParameter(7938);F.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(F)[1]),A=I>=1):F.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),A=I>=2);let L=null,W={};const J=new Ge(0,0,i.canvas.width,i.canvas.height),j=new Ge(0,0,i.canvas.width,i.canvas.height);function oe(C,Q,ee){const de=new Uint8Array(4),Y=i.createTexture();i.bindTexture(C,Y),i.texParameteri(C,10241,9728),i.texParameteri(C,10240,9728);for(let ge=0;ge<ee;ge++)i.texImage2D(Q+ge,0,6408,1,1,0,6408,5121,de);return Y}const ne={};ne[3553]=oe(3553,3553,1),ne[34067]=oe(34067,34069,6),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),pe(2929),c.setFunc(ka),Ee(!1),Z(pc),pe(2884),Me(jn);function pe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function me(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function V(C){C!==d&&(i.bindFramebuffer(36160,C),d=C)}function ze(C,Q){Q===null&&d!==null&&(Q=d),u[C]!==Q&&(i.bindFramebuffer(C,Q),u[C]=Q,n&&(C===36009&&(u[36160]=Q),C===36160&&(u[36009]=Q)))}function Te(C){return f!==C?(i.useProgram(C),f=C,!0):!1}const fe={[Xi]:32774,[yf]:32778,[_f]:32779};if(n)fe[vc]=32775,fe[xc]=32776;else{const C=e.get("EXT_blend_minmax");C!==null&&(fe[vc]=C.MIN_EXT,fe[xc]=C.MAX_EXT)}const ue={[wf]:0,[Mf]:1,[bf]:768,[uu]:770,[Cf]:776,[Af]:774,[Ef]:772,[Sf]:769,[du]:771,[Lf]:775,[Tf]:773};function Me(C,Q,ee,de,Y,ge,Be,Ke){if(C===jn){m===!0&&(me(3042),m=!1);return}if(m===!1&&(pe(3042),m=!0),C!==xf){if(C!==v||Ke!==y){if((x!==Xi||_!==Xi)&&(i.blendEquation(32774),x=Xi,_=Xi),Ke)switch(C){case qr:i.blendFuncSeparate(1,771,1,771);break;case co:i.blendFunc(1,1);break;case mc:i.blendFuncSeparate(0,0,769,771);break;case gc:i.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case qr:i.blendFuncSeparate(770,771,1,771);break;case co:i.blendFunc(770,1);break;case mc:i.blendFunc(0,769);break;case gc:i.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}g=null,p=null,S=null,E=null,v=C,y=Ke}return}Y=Y||Q,ge=ge||ee,Be=Be||de,(Q!==x||Y!==_)&&(i.blendEquationSeparate(fe[Q],fe[Y]),x=Q,_=Y),(ee!==g||de!==p||ge!==S||Be!==E)&&(i.blendFuncSeparate(ue[ee],ue[de],ue[ge],ue[Be]),g=ee,p=de,S=ge,E=Be),v=C,y=null}function Se(C,Q){C.side===In?me(2884):pe(2884);let ee=C.side===tt;Q&&(ee=!ee),Ee(ee),C.blending===qr&&C.transparent===!1?Me(jn):Me(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.premultipliedAlpha),c.setFunc(C.depthFunc),c.setTest(C.depthTest),c.setMask(C.depthWrite),a.setMask(C.colorWrite);const de=C.stencilWrite;l.setTest(de),de&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),K(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(32926):me(32926)}function Ee(C){R!==C&&(C?i.frontFace(2304):i.frontFace(2305),R=C)}function Z(C){C!==mf?(pe(2884),C!==P&&(C===pc?i.cullFace(1029):C===gf?i.cullFace(1028):i.cullFace(1032))):me(2884),P=C}function $(C){C!==D&&(A&&i.lineWidth(C),D=C)}function K(C,Q,ee){C?(pe(32823),(B!==Q||H!==ee)&&(i.polygonOffset(Q,ee),B=Q,H=ee)):me(32823)}function he(C){C?pe(3089):me(3089)}function re(C){C===void 0&&(C=33984+O-1),L!==C&&(i.activeTexture(C),L=C)}function T(C,Q){L===null&&re();let ee=W[L];ee===void 0&&(ee={type:void 0,texture:void 0},W[L]=ee),(ee.type!==C||ee.texture!==Q)&&(i.bindTexture(C,Q||ne[C]),ee.type=C,ee.texture=Q)}function M(){const C=W[L];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function k(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function q(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function se(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ce(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function Re(C){j.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),j.copy(C))}function xe(){i.disable(3042),i.disable(2884),i.disable(2929),i.disable(32823),i.disable(3089),i.disable(2960),i.disable(32926),i.blendEquation(32774),i.blendFunc(1,0),i.blendFuncSeparate(1,0,1,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(513),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(519,0,4294967295),i.stencilOp(7680,7680,7680),i.clearStencil(0),i.cullFace(1029),i.frontFace(2305),i.polygonOffset(0,0),i.activeTexture(33984),i.bindFramebuffer(36160,null),n===!0&&(i.bindFramebuffer(36009,null),i.bindFramebuffer(36008,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},L=null,W={},d=null,u={},f=null,m=!1,v=null,x=null,g=null,p=null,_=null,S=null,E=null,y=!1,R=null,P=null,D=null,B=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:pe,disable:me,bindFramebuffer:ze,bindXRFramebuffer:V,useProgram:Te,setBlending:Me,setMaterial:Se,setFlipSided:Ee,setCullFace:Z,setLineWidth:$,setPolygonOffset:K,setScissorTest:he,activeTexture:re,bindTexture:T,unbindTexture:M,compressedTexImage2D:k,texImage2D:q,texImage3D:se,scissor:ce,viewport:Re,reset:xe}}function dx(i,e,t,n,r,s,o){const a=r.isWebGL2,c=r.maxTextures,l=r.maxCubemapSize,h=r.maxTextureSize,d=r.maxSamples,u=new WeakMap;let f,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,M){return m?new OffscreenCanvas(T,M):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function x(T,M,k,q){let se=1;if((T.width>q||T.height>q)&&(se=q/Math.max(T.width,T.height)),se<1||M===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const ce=M?Xp:Math.floor,Re=ce(se*T.width),xe=ce(se*T.height);f===void 0&&(f=v(Re,xe));const C=k?v(Re,xe):f;return C.width=Re,C.height=xe,C.getContext("2d").drawImage(T,0,0,Re,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Re+"x"+xe+")."),C}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function g(T){return Nc(T.width)&&Nc(T.height)}function p(T){return a?!1:T.wrapS!==Ut||T.wrapT!==Ut||T.minFilter!==ht&&T.minFilter!==Pt}function _(T,M){return T.generateMipmaps&&M&&T.minFilter!==ht&&T.minFilter!==Pt}function S(T,M,k,q){i.generateMipmap(T);const se=n.get(M);se.__maxMipLevel=Math.log2(Math.max(k,q))}function E(T,M,k){if(a===!1)return M;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=M;return M===6403&&(k===5126&&(q=33326),k===5131&&(q=33325),k===5121&&(q=33321)),M===6407&&(k===5126&&(q=34837),k===5131&&(q=34843),k===5121&&(q=32849)),M===6408&&(k===5126&&(q=34836),k===5131&&(q=34842),k===5121&&(q=32856)),(q===33325||q===33326||q===34842||q===34836)&&e.get("EXT_color_buffer_float"),q}function y(T){return T===ht||T===wc||T===Mc?9728:9729}function R(T){const M=T.target;M.removeEventListener("dispose",R),D(M),M.isVideoTexture&&u.delete(M),o.memory.textures--}function P(T){const M=T.target;M.removeEventListener("dispose",P),B(M),o.memory.textures--}function D(T){const M=n.get(T);M.__webglInit!==void 0&&(i.deleteTexture(M.__webglTexture),n.remove(T))}function B(T){const M=T.texture,k=n.get(T),q=n.get(M);if(T){if(q.__webglTexture!==void 0&&i.deleteTexture(q.__webglTexture),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let se=0;se<6;se++)i.deleteFramebuffer(k.__webglFramebuffer[se]),k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer[se]);else i.deleteFramebuffer(k.__webglFramebuffer),k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&i.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer&&i.deleteRenderbuffer(k.__webglColorRenderbuffer),k.__webglDepthRenderbuffer&&i.deleteRenderbuffer(k.__webglDepthRenderbuffer);n.remove(M),n.remove(T)}}let H=0;function O(){H=0}function A(){const T=H;return T>=c&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+c),H+=1,T}function I(T,M){const k=n.get(T);if(T.isVideoTexture&&Z(T),T.version>0&&k.__version!==T.version){const q=T.image;if(q===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(k,T,M);return}}t.activeTexture(33984+M),t.bindTexture(3553,k.__webglTexture)}function F(T,M){const k=n.get(T);if(T.version>0&&k.__version!==T.version){pe(k,T,M);return}t.activeTexture(33984+M),t.bindTexture(35866,k.__webglTexture)}function L(T,M){const k=n.get(T);if(T.version>0&&k.__version!==T.version){pe(k,T,M);return}t.activeTexture(33984+M),t.bindTexture(32879,k.__webglTexture)}function W(T,M){const k=n.get(T);if(T.version>0&&k.__version!==T.version){me(k,T,M);return}t.activeTexture(33984+M),t.bindTexture(34067,k.__webglTexture)}const J={[es]:10497,[Ut]:33071,[Wa]:33648},j={[ht]:9728,[wc]:9984,[Mc]:9986,[Pt]:9729,[kf]:9985,[To]:9987};function oe(T,M,k){if(k?(i.texParameteri(T,10242,J[M.wrapS]),i.texParameteri(T,10243,J[M.wrapT]),(T===32879||T===35866)&&i.texParameteri(T,32882,J[M.wrapR]),i.texParameteri(T,10240,j[M.magFilter]),i.texParameteri(T,10241,j[M.minFilter])):(i.texParameteri(T,10242,33071),i.texParameteri(T,10243,33071),(T===32879||T===35866)&&i.texParameteri(T,32882,33071),(M.wrapS!==Ut||M.wrapT!==Ut)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,10240,y(M.magFilter)),i.texParameteri(T,10241,y(M.minFilter)),M.minFilter!==ht&&M.minFilter!==Pt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const q=e.get("EXT_texture_filter_anisotropic");if(M.type===qn&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===uo&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(T,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function ne(T,M){T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",R),T.__webglTexture=i.createTexture(),o.memory.textures++)}function pe(T,M,k){let q=3553;M.isDataTexture2DArray&&(q=35866),M.isDataTexture3D&&(q=32879),ne(T,M),t.activeTexture(33984+k),t.bindTexture(q,T.__webglTexture),i.pixelStorei(37440,M.flipY),i.pixelStorei(37441,M.premultiplyAlpha),i.pixelStorei(3317,M.unpackAlignment),i.pixelStorei(37443,0);const se=p(M)&&g(M.image)===!1,ce=x(M.image,se,!1,h),Re=g(ce)||a,xe=s.convert(M.format);let C=s.convert(M.type),Q=E(M.internalFormat,xe,C);oe(q,M,Re);let ee;const de=M.mipmaps;if(M.isDepthTexture)Q=6402,a?M.type===qn?Q=36012:M.type===ao?Q=33190:M.type===Xr?Q=35056:Q=33189:M.type===qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===er&&Q===6402&&M.type!==ho&&M.type!==ao&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ho,C=s.convert(M.type)),M.format===ts&&Q===6402&&(Q=34041,M.type!==Xr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Xr,C=s.convert(M.type))),t.texImage2D(3553,0,Q,ce.width,ce.height,0,xe,C,null);else if(M.isDataTexture)if(de.length>0&&Re){for(let Y=0,ge=de.length;Y<ge;Y++)ee=de[Y],t.texImage2D(3553,Y,Q,ee.width,ee.height,0,xe,C,ee.data);M.generateMipmaps=!1,T.__maxMipLevel=de.length-1}else t.texImage2D(3553,0,Q,ce.width,ce.height,0,xe,C,ce.data),T.__maxMipLevel=0;else if(M.isCompressedTexture){for(let Y=0,ge=de.length;Y<ge;Y++)ee=de[Y],M.format!==Dt&&M.format!==xi?xe!==null?t.compressedTexImage2D(3553,Y,Q,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,Y,Q,ee.width,ee.height,0,xe,C,ee.data);T.__maxMipLevel=de.length-1}else if(M.isDataTexture2DArray)t.texImage3D(35866,0,Q,ce.width,ce.height,ce.depth,0,xe,C,ce.data),T.__maxMipLevel=0;else if(M.isDataTexture3D)t.texImage3D(32879,0,Q,ce.width,ce.height,ce.depth,0,xe,C,ce.data),T.__maxMipLevel=0;else if(de.length>0&&Re){for(let Y=0,ge=de.length;Y<ge;Y++)ee=de[Y],t.texImage2D(3553,Y,Q,xe,C,ee);M.generateMipmaps=!1,T.__maxMipLevel=de.length-1}else t.texImage2D(3553,0,Q,xe,C,ce),T.__maxMipLevel=0;_(M,Re)&&S(q,M,ce.width,ce.height),T.__version=M.version,M.onUpdate&&M.onUpdate(M)}function me(T,M,k){if(M.image.length!==6)return;ne(T,M),t.activeTexture(33984+k),t.bindTexture(34067,T.__webglTexture),i.pixelStorei(37440,M.flipY),i.pixelStorei(37441,M.premultiplyAlpha),i.pixelStorei(3317,M.unpackAlignment),i.pixelStorei(37443,0);const q=M&&(M.isCompressedTexture||M.image[0].isCompressedTexture),se=M.image[0]&&M.image[0].isDataTexture,ce=[];for(let Y=0;Y<6;Y++)!q&&!se?ce[Y]=x(M.image[Y],!1,!0,l):ce[Y]=se?M.image[Y].image:M.image[Y];const Re=ce[0],xe=g(Re)||a,C=s.convert(M.format),Q=s.convert(M.type),ee=E(M.internalFormat,C,Q);oe(34067,M,xe);let de;if(q){for(let Y=0;Y<6;Y++){de=ce[Y].mipmaps;for(let ge=0;ge<de.length;ge++){const Be=de[ge];M.format!==Dt&&M.format!==xi?C!==null?t.compressedTexImage2D(34069+Y,ge,ee,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+Y,ge,ee,Be.width,Be.height,0,C,Q,Be.data)}}T.__maxMipLevel=de.length-1}else{de=M.mipmaps;for(let Y=0;Y<6;Y++)if(se){t.texImage2D(34069+Y,0,ee,ce[Y].width,ce[Y].height,0,C,Q,ce[Y].data);for(let ge=0;ge<de.length;ge++){const Ke=de[ge].image[Y].image;t.texImage2D(34069+Y,ge+1,ee,Ke.width,Ke.height,0,C,Q,Ke.data)}}else{t.texImage2D(34069+Y,0,ee,C,Q,ce[Y]);for(let ge=0;ge<de.length;ge++){const Be=de[ge];t.texImage2D(34069+Y,ge+1,ee,C,Q,Be.image[Y])}}T.__maxMipLevel=de.length}_(M,xe)&&S(34067,M,Re.width,Re.height),T.__version=M.version,M.onUpdate&&M.onUpdate(M)}function V(T,M,k,q){const se=M.texture,ce=s.convert(se.format),Re=s.convert(se.type),xe=E(se.internalFormat,ce,Re);q===32879||q===35866?t.texImage3D(q,0,xe,M.width,M.height,M.depth,0,ce,Re,null):t.texImage2D(q,0,xe,M.width,M.height,0,ce,Re,null),t.bindFramebuffer(36160,T),i.framebufferTexture2D(36160,k,q,n.get(se).__webglTexture,0),t.bindFramebuffer(36160,null)}function ze(T,M,k){if(i.bindRenderbuffer(36161,T),M.depthBuffer&&!M.stencilBuffer){let q=33189;if(k){const se=M.depthTexture;se&&se.isDepthTexture&&(se.type===qn?q=36012:se.type===ao&&(q=33190));const ce=Ee(M);i.renderbufferStorageMultisample(36161,ce,q,M.width,M.height)}else i.renderbufferStorage(36161,q,M.width,M.height);i.framebufferRenderbuffer(36160,36096,36161,T)}else if(M.depthBuffer&&M.stencilBuffer){if(k){const q=Ee(M);i.renderbufferStorageMultisample(36161,q,35056,M.width,M.height)}else i.renderbufferStorage(36161,34041,M.width,M.height);i.framebufferRenderbuffer(36160,33306,36161,T)}else{const q=M.texture,se=s.convert(q.format),ce=s.convert(q.type),Re=E(q.internalFormat,se,ce);if(k){const xe=Ee(M);i.renderbufferStorageMultisample(36161,xe,Re,M.width,M.height)}else i.renderbufferStorage(36161,Re,M.width,M.height)}i.bindRenderbuffer(36161,null)}function Te(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),I(M.depthTexture,0);const q=n.get(M.depthTexture).__webglTexture;if(M.depthTexture.format===er)i.framebufferTexture2D(36160,36096,3553,q,0);else if(M.depthTexture.format===ts)i.framebufferTexture2D(36160,33306,3553,q,0);else throw new Error("Unknown depthTexture format")}function fe(T){const M=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Te(M.__webglFramebuffer,T)}else if(k){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)t.bindFramebuffer(36160,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]=i.createRenderbuffer(),ze(M.__webglDepthbuffer[q],T,!1)}else t.bindFramebuffer(36160,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),ze(M.__webglDepthbuffer,T,!1);t.bindFramebuffer(36160,null)}function ue(T){const M=T.texture,k=n.get(T),q=n.get(M);T.addEventListener("dispose",P),q.__webglTexture=i.createTexture(),q.__version=M.version,o.memory.textures++;const se=T.isWebGLCubeRenderTarget===!0,ce=T.isWebGLMultisampleRenderTarget===!0,Re=M.isDataTexture3D||M.isDataTexture2DArray,xe=g(T)||a;if(a&&M.format===xi&&(M.type===qn||M.type===uo)&&(M.format=Dt,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),se){k.__webglFramebuffer=[];for(let C=0;C<6;C++)k.__webglFramebuffer[C]=i.createFramebuffer()}else if(k.__webglFramebuffer=i.createFramebuffer(),ce)if(a){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=i.createRenderbuffer(),i.bindRenderbuffer(36161,k.__webglColorRenderbuffer);const C=s.convert(M.format),Q=s.convert(M.type),ee=E(M.internalFormat,C,Q),de=Ee(T);i.renderbufferStorageMultisample(36161,de,ee,T.width,T.height),t.bindFramebuffer(36160,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064,36161,k.__webglColorRenderbuffer),i.bindRenderbuffer(36161,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(se){t.bindTexture(34067,q.__webglTexture),oe(34067,M,xe);for(let C=0;C<6;C++)V(k.__webglFramebuffer[C],T,36064,34069+C);_(M,xe)&&S(34067,M,T.width,T.height),t.bindTexture(34067,null)}else{let C=3553;Re&&(a?C=M.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(C,q.__webglTexture),oe(C,M,xe),V(k.__webglFramebuffer,T,36064,C),_(M,xe)&&S(3553,M,T.width,T.height),t.bindTexture(3553,null)}T.depthBuffer&&fe(T)}function Me(T){const M=T.texture,k=g(T)||a;if(_(M,k)){const q=T.isWebGLCubeRenderTarget?34067:3553,se=n.get(M).__webglTexture;t.bindTexture(q,se),S(q,M,T.width,T.height),t.bindTexture(q,null)}}function Se(T){if(T.isWebGLMultisampleRenderTarget)if(a){const M=T.width,k=T.height;let q=16384;T.depthBuffer&&(q|=256),T.stencilBuffer&&(q|=1024);const se=n.get(T);t.bindFramebuffer(36008,se.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,se.__webglFramebuffer),i.blitFramebuffer(0,0,M,k,0,0,M,k,q,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,se.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Ee(T){return a&&T.isWebGLMultisampleRenderTarget?Math.min(d,T.samples):0}function Z(T){const M=o.render.frame;u.get(T)!==M&&(u.set(T,M),T.update())}let $=!1,K=!1;function he(T,M){T&&T.isWebGLRenderTarget&&($===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),$=!0),T=T.texture),I(T,M)}function re(T,M){T&&T.isWebGLCubeRenderTarget&&(K===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),K=!0),T=T.texture),W(T,M)}this.allocateTextureUnit=A,this.resetTextureUnits=O,this.setTexture2D=I,this.setTexture2DArray=F,this.setTexture3D=L,this.setTextureCube=W,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Se,this.safeSetTexture2D=he,this.safeSetTextureCube=re}function fx(i,e,t){const n=t.isWebGL2;function r(s){let o;if(s===ds)return 5121;if(s===Yf)return 32819;if(s===jf)return 32820;if(s===Zf)return 33635;if(s===Wf)return 5120;if(s===qf)return 5122;if(s===ho)return 5123;if(s===Xf)return 5124;if(s===ao)return 5125;if(s===qn)return 5126;if(s===uo)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===Jf)return 6406;if(s===xi)return 6407;if(s===Dt)return 6408;if(s===$f)return 6409;if(s===Qf)return 6410;if(s===er)return 6402;if(s===ts)return 34041;if(s===ep)return 6403;if(s===tp)return 36244;if(s===np)return 33319;if(s===ip)return 33320;if(s===rp)return 36248;if(s===sp)return 36249;if(s===bc||s===Sc||s===Ec||s===Tc)if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===bc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Sc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ec)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ac||s===Lc||s===Cc||s===Rc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===Ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Lc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Cc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Rc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===op)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===Pc||s===Ic)&&(o=e.get("WEBGL_compressed_texture_etc"),o!==null)){if(s===Pc)return o.COMPRESSED_RGB8_ETC2;if(s===Ic)return o.COMPRESSED_RGBA8_ETC2_EAC}if(s===ap||s===lp||s===cp||s===hp||s===up||s===dp||s===fp||s===pp||s===mp||s===gp||s===vp||s===xp||s===yp||s===_p||s===Mp||s===bp||s===Sp||s===Ep||s===Tp||s===Ap||s===Lp||s===Cp||s===Rp||s===Pp||s===Ip||s===Dp||s===Fp||s===Np)return o=e.get("WEBGL_compressed_texture_astc"),o!==null?s:null;if(s===wp)return o=e.get("EXT_texture_compression_bptc"),o!==null?s:null;if(s===Xr)return n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:r}}class Ou extends _t{constructor(e=[]){super(),this.cameras=e}}Ou.prototype.isArrayCamera=!0;class Ji extends Ne{constructor(){super(),this.type="Group"}}Ji.prototype.isGroup=!0;const px={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(a!==null&&(r=t.getPose(e.targetRaySpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(px))),l&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n);if(l.joints[v.jointName]===void 0){const p=new Ji;p.matrixAutoUpdate=!1,p.visible=!1,l.joints[v.jointName]=p,l.add(p)}const g=l.joints[v.jointName];x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=x.radius),g.visible=x!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}}class mx extends Mi{constructor(e,t){super();const n=this,r=e.state;let s=null,o=1,a=null,c="local-floor",l=null;const h=[],d=new Map,u=new _t;u.layers.enable(1),u.viewport=new Ge;const f=new _t;f.layers.enable(2),f.viewport=new Ge;const m=[u,f],v=new Ou;v.layers.enable(1),v.layers.enable(2);let x=null,g=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let A=h[O];return A===void 0&&(A=new _a,h[O]=A),A.getTargetRaySpace()},this.getControllerGrip=function(O){let A=h[O];return A===void 0&&(A=new _a,h[O]=A),A.getGripSpace()},this.getHand=function(O){let A=h[O];return A===void 0&&(A=new _a,h[O]=A),A.getHandSpace()};function p(O){const A=d.get(O.inputSource);A&&A.dispatchEvent({type:O.type,data:O.inputSource})}function _(){d.forEach(function(O,A){O.disconnect(A)}),d.clear(),x=null,g=null,r.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),H.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){c=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){s.addEventListener("select",p),s.addEventListener("selectstart",p),s.addEventListener("selectend",p),s.addEventListener("squeeze",p),s.addEventListener("squeezestart",p),s.addEventListener("squeezeend",p),s.addEventListener("end",_),s.addEventListener("inputsourceschange",S);const A=t.getContextAttributes();A.xrCompatible!==!0&&await t.makeXRCompatible();const I={antialias:A.antialias,alpha:A.alpha,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o},F=new XRWebGLLayer(s,t,I);s.updateRenderState({baseLayer:F}),a=await s.requestReferenceSpace(c),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function S(O){const A=s.inputSources;for(let I=0;I<h.length;I++)d.set(A[I],h[I]);for(let I=0;I<O.removed.length;I++){const F=O.removed[I],L=d.get(F);L&&(L.dispatchEvent({type:"disconnected",data:F}),d.delete(F))}for(let I=0;I<O.added.length;I++){const F=O.added[I],L=d.get(F);L&&L.dispatchEvent({type:"connected",data:F})}}const E=new b,y=new b;function R(O,A,I){E.setFromMatrixPosition(A.matrixWorld),y.setFromMatrixPosition(I.matrixWorld);const F=E.distanceTo(y),L=A.projectionMatrix.elements,W=I.projectionMatrix.elements,J=L[14]/(L[10]-1),j=L[14]/(L[10]+1),oe=(L[9]+1)/L[5],ne=(L[9]-1)/L[5],pe=(L[8]-1)/L[0],me=(W[8]+1)/W[0],V=J*pe,ze=J*me,Te=F/(-pe+me),fe=Te*-pe;A.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(fe),O.translateZ(Te),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();const ue=J+Te,Me=j+Te,Se=V-fe,Ee=ze+(F-fe),Z=oe*j/Me*ue,$=ne*j/Me*ue;O.projectionMatrix.makePerspective(Se,Ee,Z,$,ue,Me)}function P(O,A){A===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(A.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.getCamera=function(O){v.near=f.near=u.near=O.near,v.far=f.far=u.far=O.far,(x!==v.near||g!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),x=v.near,g=v.far);const A=O.parent,I=v.cameras;P(v,A);for(let L=0;L<I.length;L++)P(I[L],A);O.matrixWorld.copy(v.matrixWorld),O.matrix.copy(v.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale);const F=O.children;for(let L=0,W=F.length;L<W;L++)F[L].updateMatrixWorld(!0);return I.length===2?R(v,u,f):v.projectionMatrix.copy(u.projectionMatrix),v};let D=null;function B(O,A){if(l=A.getViewerPose(a),l!==null){const F=l.views,L=s.renderState.baseLayer;r.bindXRFramebuffer(L.framebuffer);let W=!1;F.length!==v.cameras.length&&(v.cameras.length=0,W=!0);for(let J=0;J<F.length;J++){const j=F[J],oe=L.getViewport(j),ne=m[J];ne.matrix.fromArray(j.transform.matrix),ne.projectionMatrix.fromArray(j.projectionMatrix),ne.viewport.set(oe.x,oe.y,oe.width,oe.height),J===0&&v.matrix.copy(ne.matrix),W===!0&&v.cameras.push(ne)}}const I=s.inputSources;for(let F=0;F<h.length;F++){const L=h[F],W=I[F];L.update(W,A,a)}D&&D(O,A)}const H=new Au;H.setAnimationLoop(B),this.setAnimationLoop=function(O){D=O},this.dispose=function(){}}}function gx(i){function e(g,p){g.fogColor.value.copy(p.color),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function t(g,p,_,S){p.isMeshBasicMaterial?n(g,p):p.isMeshLambertMaterial?(n(g,p),c(g,p)):p.isMeshToonMaterial?(n(g,p),h(g,p)):p.isMeshPhongMaterial?(n(g,p),l(g,p)):p.isMeshStandardMaterial?(n(g,p),p.isMeshPhysicalMaterial?u(g,p):d(g,p)):p.isMeshMatcapMaterial?(n(g,p),f(g,p)):p.isMeshDepthMaterial?(n(g,p),m(g,p)):p.isMeshDistanceMaterial?(n(g,p),v(g,p)):p.isMeshNormalMaterial?(n(g,p),x(g,p)):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?o(g,p,_,S):p.isSpriteMaterial?a(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap),p.specularMap&&(g.specularMap.value=p.specularMap);const _=i.get(p).envMap;if(_){g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_._needsFlipEnvMap?-1:1,g.reflectivity.value=p.reflectivity,g.refractionRatio.value=p.refractionRatio;const y=i.get(_).__maxMipLevel;y!==void 0&&(g.maxMipLevel.value=y)}p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity);let S;p.map?S=p.map:p.specularMap?S=p.specularMap:p.displacementMap?S=p.displacementMap:p.normalMap?S=p.normalMap:p.bumpMap?S=p.bumpMap:p.roughnessMap?S=p.roughnessMap:p.metalnessMap?S=p.metalnessMap:p.alphaMap?S=p.alphaMap:p.emissiveMap?S=p.emissiveMap:p.clearcoatMap?S=p.clearcoatMap:p.clearcoatNormalMap?S=p.clearcoatNormalMap:p.clearcoatRoughnessMap&&(S=p.clearcoatRoughnessMap),S!==void 0&&(S.isWebGLRenderTarget&&(S=S.texture),S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uvTransform.value.copy(S.matrix));let E;p.aoMap?E=p.aoMap:p.lightMap&&(E=p.lightMap),E!==void 0&&(E.isWebGLRenderTarget&&(E=E.texture),E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uv2Transform.value.copy(E.matrix))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,_,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=S*.5,p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap);let E;p.map?E=p.map:p.alphaMap&&(E=p.alphaMap),E!==void 0&&(E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uvTransform.value.copy(E.matrix))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap);let _;p.map?_=p.map:p.alphaMap&&(_=p.alphaMap),_!==void 0&&(_.matrixAutoUpdate===!0&&_.updateMatrix(),g.uvTransform.value.copy(_.matrix))}function c(g,p){p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap)}function l(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===tt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===tt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===tt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===tt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function d(g,p){g.roughness.value=p.roughness,g.metalness.value=p.metalness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap),p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===tt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===tt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),i.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p){d(g,p),g.reflectivity.value=p.reflectivity,g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.sheen&&g.sheen.value.copy(p.sheen),p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap),p.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),g.clearcoatNormalMap.value=p.clearcoatNormalMap,p.side===tt&&g.clearcoatNormalScale.value.negate()),g.transmission.value=p.transmission,p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap)}function f(g,p){p.matcap&&(g.matcap.value=p.matcap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===tt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===tt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function m(g,p){p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function v(g,p){p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),g.referencePosition.value.copy(p.referencePosition),g.nearDistance.value=p.nearDistance,g.farDistance.value=p.farDistance}function x(g,p){p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===tt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===tt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function vx(){const i=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return i.style.display="block",i}function Ve(i){i=i||{};const e=i.canvas!==void 0?i.canvas:vx(),t=i.context!==void 0?i.context:null,n=i.alpha!==void 0?i.alpha:!1,r=i.depth!==void 0?i.depth:!0,s=i.stencil!==void 0?i.stencil:!0,o=i.antialias!==void 0?i.antialias:!1,a=i.premultipliedAlpha!==void 0?i.premultipliedAlpha:!0,c=i.preserveDrawingBuffer!==void 0?i.preserveDrawingBuffer:!1,l=i.powerPreference!==void 0?i.powerPreference:"default",h=i.failIfMajorPerformanceCaveat!==void 0?i.failIfMajorPerformanceCaveat:!1;let d=null,u=null;const f=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=Tt,this.physicallyCorrectLights=!1,this.toneMapping=Ki,this.toneMappingExposure=1;const v=this;let x=!1,g=0,p=0,_=null,S=-1,E=null;const y=new Ge,R=new Ge;let P=null,D=e.width,B=e.height,H=1,O=null,A=null;const I=new Ge(0,0,D,B),F=new Ge(0,0,D,B);let L=!1;const W=new Lo;let J=!1,j=!1;const oe=new ae,ne=new b,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function me(){return _===null?H:1}let V=t;function ze(w,U){for(let N=0;N<w.length;N++){const G=w[N],ie=e.getContext(G,U);if(ie!==null)return ie}return null}try{const w={alpha:n,depth:r,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",Be,!1),V===null){const U=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&U.shift(),V=ze(U,w),V===null)throw ze(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Te,fe,ue,Me,Se,Ee,Z,$,K,he,re,T,M,k,q,se,ce,Re,xe,C,Q,ee;function de(){Te=new O0(V),fe=new z0(V,Te,i),Te.init(fe),Q=new fx(V,Te,fe),ue=new ux(V,Te,fe),Me=new V0,Se=new Kv,Ee=new dx(V,Te,ue,Se,fe,Q,Me),Z=new U0(v),$=new um(V,fe),ee=new F0(V,Te,$,fe),K=new H0(V,$,Me,ee),he=new X0(V,K,$,Me),Re=new q0(V),q=new B0(Se),re=new Qv(v,Z,Te,fe,ee,q),T=new gx(Se),M=new nx(Se),k=new lx(Te,fe),ce=new D0(v,Z,ue,he,a),se=new Uu(v,he,fe),xe=new N0(V,Te,Me,fe),C=new G0(V,Te,Me,fe),Me.programs=re.programs,v.capabilities=fe,v.extensions=Te,v.properties=Se,v.renderLists=M,v.shadowMap=se,v.state=ue,v.info=Me}de();const Y=new mx(v,V);this.xr=Y,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const w=Te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(D,B,!1))},this.getSize=function(w){return w===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),w=new X),w.set(D,B)},this.setSize=function(w,U,N){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,B=U,e.width=Math.floor(w*H),e.height=Math.floor(U*H),N!==!1&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),w=new X),w.set(D*H,B*H).floor()},this.setDrawingBufferSize=function(w,U,N){D=w,B=U,H=N,e.width=Math.floor(w*N),e.height=Math.floor(U*N),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),w=new Ge),w.copy(y)},this.getViewport=function(w){return w.copy(I)},this.setViewport=function(w,U,N,G){w.isVector4?I.set(w.x,w.y,w.z,w.w):I.set(w,U,N,G),ue.viewport(y.copy(I).multiplyScalar(H).floor())},this.getScissor=function(w){return w.copy(F)},this.setScissor=function(w,U,N,G){w.isVector4?F.set(w.x,w.y,w.z,w.w):F.set(w,U,N,G),ue.scissor(R.copy(F).multiplyScalar(H).floor())},this.getScissorTest=function(){return L},this.setScissorTest=function(w){ue.setScissorTest(L=w)},this.setOpaqueSort=function(w){O=w},this.setTransparentSort=function(w){A=w},this.getClearColor=function(w){return w===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),w=new le),w.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(w,U,N){let G=0;(w===void 0||w)&&(G|=16384),(U===void 0||U)&&(G|=256),(N===void 0||N)&&(G|=1024),V.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Be,!1),M.dispose(),k.dispose(),Se.dispose(),Z.dispose(),he.dispose(),ee.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ac),Y.removeEventListener("sessionend",lc),ri.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const w=Me.autoReset,U=se.enabled,N=se.autoUpdate,G=se.needsUpdate,ie=se.type;de(),Me.autoReset=w,se.enabled=U,se.autoUpdate=N,se.needsUpdate=G,se.type=ie}function Ke(w){const U=w.target;U.removeEventListener("dispose",Ke),ii(U)}function ii(w){Je(w),Se.remove(w)}function Je(w){const U=Se.get(w).programs;U!==void 0&&U.forEach(function(N){re.releaseProgram(N)})}function _n(w,U){w.render(function(N){v.renderBufferImmediate(N,U)})}this.renderBufferImmediate=function(w,U){ee.initAttributes();const N=Se.get(w);w.hasPositions&&!N.position&&(N.position=V.createBuffer()),w.hasNormals&&!N.normal&&(N.normal=V.createBuffer()),w.hasUvs&&!N.uv&&(N.uv=V.createBuffer()),w.hasColors&&!N.color&&(N.color=V.createBuffer());const G=U.getAttributes();w.hasPositions&&(V.bindBuffer(34962,N.position),V.bufferData(34962,w.positionArray,35048),ee.enableAttribute(G.position),V.vertexAttribPointer(G.position,3,5126,!1,0,0)),w.hasNormals&&(V.bindBuffer(34962,N.normal),V.bufferData(34962,w.normalArray,35048),ee.enableAttribute(G.normal),V.vertexAttribPointer(G.normal,3,5126,!1,0,0)),w.hasUvs&&(V.bindBuffer(34962,N.uv),V.bufferData(34962,w.uvArray,35048),ee.enableAttribute(G.uv),V.vertexAttribPointer(G.uv,2,5126,!1,0,0)),w.hasColors&&(V.bindBuffer(34962,N.color),V.bufferData(34962,w.colorArray,35048),ee.enableAttribute(G.color),V.vertexAttribPointer(G.color,3,5126,!1,0,0)),ee.disableUnusedAttributes(),V.drawArrays(4,0,w.count),w.count=0},this.renderBufferDirect=function(w,U,N,G,ie,Ce){U===null&&(U=pe);const ye=ie.isMesh&&ie.matrixWorld.determinant()<0,be=fc(w,U,G,ie);ue.setMaterial(G,ye);let ke=N.index;const we=N.attributes.position;if(ke===null){if(we===void 0||we.count===0)return}else if(ke.count===0)return;let Pe=1;G.wireframe===!0&&(ke=K.getWireframeAttribute(N),Pe=2),(G.morphTargets||G.morphNormals)&&Re.update(ie,N,G,be),ee.setup(ie,G,be,N,ke);let _e,Ue=xe;ke!==null&&(_e=$.get(ke),Ue=C,Ue.setIndex(_e));const an=ke!==null?ke.count:we.count,xt=N.drawRange.start*Pe,si=N.drawRange.count*Pe,it=Ce!==null?Ce.start*Pe:0,oi=Ce!==null?Ce.count*Pe:1/0,et=Math.max(xt,it),Wo=Math.min(an,xt+si,it+oi)-1,St=Math.max(0,Wo-et+1);if(St!==0){if(ie.isMesh)G.wireframe===!0?(ue.setLineWidth(G.wireframeLinewidth*me()),Ue.setMode(1)):Ue.setMode(4);else if(ie.isLine){let wn=G.linewidth;wn===void 0&&(wn=1),ue.setLineWidth(wn*me()),ie.isLineSegments?Ue.setMode(1):ie.isLineLoop?Ue.setMode(2):Ue.setMode(3)}else ie.isPoints?Ue.setMode(0):ie.isSprite&&Ue.setMode(4);if(ie.isInstancedMesh)Ue.renderInstances(et,St,ie.count);else if(N.isInstancedBufferGeometry){const wn=Math.min(N.instanceCount,N._maxInstanceCount);Ue.renderInstances(et,St,wn)}else Ue.render(et,St)}},this.compile=function(w,U){u=k.get(w),u.init(),w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights(),w.traverse(function(N){const G=N.material;if(G)if(Array.isArray(G))for(let ie=0;ie<G.length;ie++){const Ce=G[ie];ko(Ce,w,N)}else ko(G,w,N)})};let kt=null;function cf(w){kt&&kt(w)}function ac(){ri.stop()}function lc(){ri.start()}const ri=new Au;ri.setAnimationLoop(cf),typeof window<"u"&&ri.setContext(window),this.setAnimationLoop=function(w){kt=w,Y.setAnimationLoop(w),w===null?ri.stop():ri.start()},Y.addEventListener("sessionstart",ac),Y.addEventListener("sessionend",lc),this.render=function(w,U){let N,G;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),N=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),G=arguments[3]),U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;w.autoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(U=Y.getCamera(U)),w.isScene===!0&&w.onBeforeRender(v,w,U,N||_),u=k.get(w,m.length),u.init(),m.push(u),oe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(oe),j=this.localClippingEnabled,J=q.init(this.clippingPlanes,j,U),d=M.get(w,f.length),d.init(),f.push(d),cc(w,U,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(O,A),J===!0&&q.beginShadows();const ie=u.state.shadowsArray;se.render(ie,w,U),u.setupLights(),u.setupLightsView(U),J===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset(),N!==void 0&&this.setRenderTarget(N),ce.render(d,w,U,G);const Ce=d.opaque,ye=d.transparent;Ce.length>0&&hc(Ce,w,U),ye.length>0&&hc(ye,w,U),_!==null&&(Ee.updateRenderTargetMipmap(_),Ee.updateMultisampleRenderTarget(_)),w.isScene===!0&&w.onAfterRender(v,w,U),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1),ee.resetDefaultState(),S=-1,E=null,m.pop(),m.length>0?u=m[m.length-1]:u=null,f.pop(),f.length>0?d=f[f.length-1]:d=null};function cc(w,U,N,G){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)N=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||W.intersectsSprite(w)){G&&ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe);const ye=he.update(w),be=w.material;be.visible&&d.push(w,ye,be,N,ne.z,null)}}else if(w.isImmediateRenderObject)G&&ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe),d.push(w,null,w.material,N,ne.z,null);else if((w.isMesh||w.isLine||w.isPoints)&&(w.isSkinnedMesh&&w.skeleton.frame!==Me.render.frame&&(w.skeleton.update(),w.skeleton.frame=Me.render.frame),!w.frustumCulled||W.intersectsObject(w))){G&&ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe);const ye=he.update(w),be=w.material;if(Array.isArray(be)){const ke=ye.groups;for(let we=0,Pe=ke.length;we<Pe;we++){const _e=ke[we],Ue=be[_e.materialIndex];Ue&&Ue.visible&&d.push(w,ye,Ue,N,ne.z,_e)}}else be.visible&&d.push(w,ye,be,N,ne.z,null)}}const Ce=w.children;for(let ye=0,be=Ce.length;ye<be;ye++)cc(Ce[ye],U,N,G)}function hc(w,U,N){const G=U.isScene===!0?U.overrideMaterial:null;for(let ie=0,Ce=w.length;ie<Ce;ie++){const ye=w[ie],be=ye.object,ke=ye.geometry,we=G===null?ye.material:G,Pe=ye.group;if(N.isArrayCamera){const _e=N.cameras;for(let Ue=0,an=_e.length;Ue<an;Ue++){const xt=_e[Ue];be.layers.test(xt.layers)&&(ue.viewport(y.copy(xt.viewport)),u.setupLightsView(xt),uc(be,U,xt,ke,we,Pe))}}else uc(be,U,N,ke,we,Pe)}}function uc(w,U,N,G,ie,Ce){if(w.onBeforeRender(v,U,N,G,ie,Ce),w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),w.isImmediateRenderObject){const ye=fc(N,U,ie,w);ue.setMaterial(ie),ee.reset(),_n(w,ye)}else v.renderBufferDirect(N,U,G,ie,w,Ce);w.onAfterRender(v,U,N,G,ie,Ce)}function ko(w,U,N){U.isScene!==!0&&(U=pe);const G=Se.get(w),ie=u.state.lights,Ce=u.state.shadowsArray,ye=ie.state.version,be=re.getParameters(w,ie.state,Ce,U,N),ke=re.getProgramCacheKey(be);let we=G.programs;G.environment=w.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=Z.get(w.envMap||G.environment),we===void 0&&(w.addEventListener("dispose",Ke),we=new Map,G.programs=we);let Pe=we.get(ke);if(Pe!==void 0){if(G.currentProgram===Pe&&G.lightsStateVersion===ye)return dc(w,be),Pe}else be.uniforms=re.getUniforms(w),w.onBuild(be,v),w.onBeforeCompile(be,v),Pe=re.acquireProgram(be,ke),we.set(ke,Pe),G.uniforms=be.uniforms;const _e=G.uniforms;(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_e.clippingPlanes=q.uniform),dc(w,be),G.needsLights=uf(w),G.lightsStateVersion=ye,G.needsLights&&(_e.ambientLightColor.value=ie.state.ambient,_e.lightProbe.value=ie.state.probe,_e.directionalLights.value=ie.state.directional,_e.directionalLightShadows.value=ie.state.directionalShadow,_e.spotLights.value=ie.state.spot,_e.spotLightShadows.value=ie.state.spotShadow,_e.rectAreaLights.value=ie.state.rectArea,_e.ltc_1.value=ie.state.rectAreaLTC1,_e.ltc_2.value=ie.state.rectAreaLTC2,_e.pointLights.value=ie.state.point,_e.pointLightShadows.value=ie.state.pointShadow,_e.hemisphereLights.value=ie.state.hemi,_e.directionalShadowMap.value=ie.state.directionalShadowMap,_e.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,_e.spotShadowMap.value=ie.state.spotShadowMap,_e.spotShadowMatrix.value=ie.state.spotShadowMatrix,_e.pointShadowMap.value=ie.state.pointShadowMap,_e.pointShadowMatrix.value=ie.state.pointShadowMatrix);const Ue=Pe.getUniforms(),an=Zn.seqWithValue(Ue.seq,_e);return G.currentProgram=Pe,G.uniformsList=an,Pe}function dc(w,U){const N=Se.get(w);N.outputEncoding=U.outputEncoding,N.instancing=U.instancing,N.numClippingPlanes=U.numClippingPlanes,N.numIntersection=U.numClipIntersection,N.vertexAlphas=U.vertexAlphas}function fc(w,U,N,G){U.isScene!==!0&&(U=pe),Ee.resetTextureUnits();const ie=U.fog,Ce=N.isMeshStandardMaterial?U.environment:null,ye=_===null?v.outputEncoding:_.texture.encoding,be=Z.get(N.envMap||Ce),ke=N.vertexColors===!0&&G.geometry&&G.geometry.attributes.color&&G.geometry.attributes.color.itemSize===4,we=Se.get(N),Pe=u.state.lights;if(J===!0&&(j===!0||w!==E)){const et=w===E&&N.id===S;q.setState(N,w,et)}let _e=!1;N.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Pe.state.version||we.outputEncoding!==ye||G.isInstancedMesh&&we.instancing===!1||!G.isInstancedMesh&&we.instancing===!0||we.envMap!==be||N.fog&&we.fog!==ie||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==q.numPlanes||we.numIntersection!==q.numIntersection)||we.vertexAlphas!==ke)&&(_e=!0):(_e=!0,we.__version=N.version);let Ue=we.currentProgram;_e===!0&&(Ue=ko(N,U,G));let an=!1,xt=!1,si=!1;const it=Ue.getUniforms(),oi=we.uniforms;if(ue.useProgram(Ue.program)&&(an=!0,xt=!0,si=!0),N.id!==S&&(S=N.id,xt=!0),an||E!==w){if(it.setValue(V,"projectionMatrix",w.projectionMatrix),fe.logarithmicDepthBuffer&&it.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),E!==w&&(E=w,xt=!0,si=!0),N.isShaderMaterial||N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshStandardMaterial||N.envMap){const et=it.map.cameraPosition;et!==void 0&&et.setValue(V,ne.setFromMatrixPosition(w.matrixWorld))}(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&it.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial||N.isShadowMaterial||N.skinning)&&it.setValue(V,"viewMatrix",w.matrixWorldInverse)}if(N.skinning){it.setOptional(V,G,"bindMatrix"),it.setOptional(V,G,"bindMatrixInverse");const et=G.skeleton;if(et){const Wo=et.bones;if(fe.floatVertexTextures){if(et.boneTexture===null){let St=Math.sqrt(Wo.length*4);St=qp(St),St=Math.max(St,4);const wn=new Float32Array(St*St*4);wn.set(et.boneMatrices);const df=new bl(wn,St,St,Dt,qn);et.boneMatrices=wn,et.boneTexture=df,et.boneTextureSize=St}it.setValue(V,"boneTexture",et.boneTexture,Ee),it.setValue(V,"boneTextureSize",et.boneTextureSize)}else it.setOptional(V,et,"boneMatrices")}}return(xt||we.receiveShadow!==G.receiveShadow)&&(we.receiveShadow=G.receiveShadow,it.setValue(V,"receiveShadow",G.receiveShadow)),xt&&(it.setValue(V,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&hf(oi,si),ie&&N.fog&&T.refreshFogUniforms(oi,ie),T.refreshMaterialUniforms(oi,N,H,B),Zn.upload(V,we.uniformsList,oi,Ee)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Zn.upload(V,we.uniformsList,oi,Ee),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&it.setValue(V,"center",G.center),it.setValue(V,"modelViewMatrix",G.modelViewMatrix),it.setValue(V,"normalMatrix",G.normalMatrix),it.setValue(V,"modelMatrix",G.matrixWorld),Ue}function hf(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function uf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return _},this.setRenderTarget=function(w,U=0,N=0){_=w,g=U,p=N,w&&Se.get(w).__webglFramebuffer===void 0&&Ee.setupRenderTarget(w);let G=null,ie=!1,Ce=!1;if(w){const ye=w.texture;(ye.isDataTexture3D||ye.isDataTexture2DArray)&&(Ce=!0);const be=Se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(G=be[U],ie=!0):w.isWebGLMultisampleRenderTarget?G=Se.get(w).__webglMultisampledFramebuffer:G=be,y.copy(w.viewport),R.copy(w.scissor),P=w.scissorTest}else y.copy(I).multiplyScalar(H).floor(),R.copy(F).multiplyScalar(H).floor(),P=L;if(ue.bindFramebuffer(36160,G),ue.viewport(y),ue.scissor(R),ue.setScissorTest(P),ie){const ye=Se.get(w.texture);V.framebufferTexture2D(36160,36064,34069+U,ye.__webglTexture,N)}else if(Ce){const ye=Se.get(w.texture),be=U||0;V.framebufferTextureLayer(36160,36064,ye.__webglTexture,N||0,be)}},this.readRenderTargetPixels=function(w,U,N,G,ie,Ce,ye){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(be=be[ye]),be){ue.bindFramebuffer(36160,be);try{const ke=w.texture,we=ke.format,Pe=ke.type;if(we!==Dt&&Q.convert(we)!==V.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const _e=Pe===uo&&(Te.has("EXT_color_buffer_half_float")||fe.isWebGL2&&Te.has("EXT_color_buffer_float"));if(Pe!==ds&&Q.convert(Pe)!==V.getParameter(35738)&&!(Pe===qn&&(fe.isWebGL2||Te.has("OES_texture_float")||Te.has("WEBGL_color_buffer_float")))&&!_e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V.checkFramebufferStatus(36160)===36053?U>=0&&U<=w.width-G&&N>=0&&N<=w.height-ie&&V.readPixels(U,N,G,ie,Q.convert(we),Q.convert(Pe),Ce):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const ke=_!==null?Se.get(_).__webglFramebuffer:null;ue.bindFramebuffer(36160,ke)}}},this.copyFramebufferToTexture=function(w,U,N=0){const G=Math.pow(2,-N),ie=Math.floor(U.image.width*G),Ce=Math.floor(U.image.height*G),ye=Q.convert(U.format);Ee.setTexture2D(U,0),V.copyTexImage2D(3553,N,ye,w.x,w.y,ie,Ce,0),ue.unbindTexture()},this.copyTextureToTexture=function(w,U,N,G=0){const ie=U.image.width,Ce=U.image.height,ye=Q.convert(N.format),be=Q.convert(N.type);Ee.setTexture2D(N,0),V.pixelStorei(37440,N.flipY),V.pixelStorei(37441,N.premultiplyAlpha),V.pixelStorei(3317,N.unpackAlignment),U.isDataTexture?V.texSubImage2D(3553,G,w.x,w.y,ie,Ce,ye,be,U.image.data):U.isCompressedTexture?V.compressedTexSubImage2D(3553,G,w.x,w.y,U.mipmaps[0].width,U.mipmaps[0].height,ye,U.mipmaps[0].data):V.texSubImage2D(3553,G,w.x,w.y,ye,be,U.image),G===0&&N.generateMipmaps&&V.generateMipmap(3553),ue.unbindTexture()},this.copyTextureToTexture3D=function(w,U,N,G,ie=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const{width:Ce,height:ye,data:be}=N.image,ke=Q.convert(G.format),we=Q.convert(G.type);let Pe;if(G.isDataTexture3D)Ee.setTexture3D(G,0),Pe=32879;else if(G.isDataTexture2DArray)Ee.setTexture2DArray(G,0),Pe=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(37440,G.flipY),V.pixelStorei(37441,G.premultiplyAlpha),V.pixelStorei(3317,G.unpackAlignment);const _e=V.getParameter(3314),Ue=V.getParameter(32878),an=V.getParameter(3316),xt=V.getParameter(3315),si=V.getParameter(32877);V.pixelStorei(3314,Ce),V.pixelStorei(32878,ye),V.pixelStorei(3316,w.min.x),V.pixelStorei(3315,w.min.y),V.pixelStorei(32877,w.min.z),V.texSubImage3D(Pe,ie,U.x,U.y,U.z,w.max.x-w.min.x+1,w.max.y-w.min.y+1,w.max.z-w.min.z+1,ke,we,be),V.pixelStorei(3314,_e),V.pixelStorei(32878,Ue),V.pixelStorei(3316,an),V.pixelStorei(3315,xt),V.pixelStorei(32877,si),ie===0&&G.generateMipmaps&&V.generateMipmap(Pe),ue.unbindTexture()},this.initTexture=function(w){Ee.setTexture2D(w,0),ue.unbindTexture()},this.resetState=function(){g=0,p=0,_=null,ue.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class xx extends Ve{}xx.prototype.isWebGL1Renderer=!0;class Co{constructor(e,t=25e-5){this.name="",this.color=new le(e),this.density=t}clone(){return new Co(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}Co.prototype.isFogExp2=!0;class fs extends Ne{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}}fs.prototype.isScene=!0;class ti{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ns,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Qt(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new ti(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}ti.prototype.isInterleavedBuffer=!0;const $e=new b;class or{constructor(e,t,n,r){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$e.x=this.getX(t),$e.y=this.getY(t),$e.z=this.getZ(t),$e.applyMatrix4(e),this.setXYZ(t,$e.x,$e.y,$e.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$e.x=this.getX(t),$e.y=this.getY(t),$e.z=this.getZ(t),$e.applyNormalMatrix(e),this.setXYZ(t,$e.x,$e.y,$e.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$e.x=this.getX(t),$e.y=this.getY(t),$e.z=this.getZ(t),$e.transformDirection(e),this.setXYZ(t,$e.x,$e.y,$e.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ie(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new or(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}or.prototype.isInterleavedBufferAttribute=!0;class Hu extends lt{constructor(e){super(),this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}}Hu.prototype.isSpriteMaterial=!0;let Ui;const Lr=new b,Oi=new b,Hi=new b,Gi=new X,Cr=new X,Gu=new ae,Us=new b,Rr=new b,Os=new b,ah=new X,wa=new X,lh=new X;class yx extends Ne{constructor(e){if(super(),this.type="Sprite",Ui===void 0){Ui=new De;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ti(t,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new or(n,3,0,!1)),Ui.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Ui,this.material=e!==void 0?e:new Hu,this.center=new X(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Gu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Hi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Hs(Us.set(-.5,-.5,0),Hi,o,Oi,r,s),Hs(Rr.set(.5,-.5,0),Hi,o,Oi,r,s),Hs(Os.set(.5,.5,0),Hi,o,Oi,r,s),ah.set(0,0),wa.set(1,0),lh.set(1,1);let a=e.ray.intersectTriangle(Us,Rr,Os,!1,Lr);if(a===null&&(Hs(Rr.set(-.5,.5,0),Hi,o,Oi,r,s),wa.set(0,1),a=e.ray.intersectTriangle(Us,Os,Rr,!1,Lr),a===null))return;const c=e.ray.origin.distanceTo(Lr);c<e.near||c>e.far||t.push({distance:c,point:Lr.clone(),uv:nt.getUV(Lr,Us,Rr,Os,ah,wa,lh,new X),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}yx.prototype.isSprite=!0;function Hs(i,e,t,n,r,s){Gi.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Cr.x=s*Gi.x-r*Gi.y,Cr.y=r*Gi.x+s*Gi.y):Cr.copy(Gi),i.copy(e),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(Gu)}const ch=new b,hh=new Ge,uh=new Ge,_x=new b,dh=new ae;class Tl extends Qe{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new ae,this.bindMatrixInverse=new ae}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ge,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){const n=this.skeleton,r=this.geometry;hh.fromBufferAttribute(r.attributes.skinIndex,e),uh.fromBufferAttribute(r.attributes.skinWeight,e),ch.fromBufferAttribute(r.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=uh.getComponent(s);if(o!==0){const a=hh.getComponent(s);dh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(_x.copy(ch).applyMatrix4(dh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}Tl.prototype.isSkinnedMesh=!0;class Al extends Ne{constructor(){super(),this.type="Bone"}}Al.prototype.isBone=!0;const fh=new ae,wx=new ae;class Ll{constructor(e=[],t=[]){this.uuid=Qt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:wx;fh.multiplyMatrices(a,t[s]),fh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Ll(this.bones,this.boneInverses)}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Al),this.bones.push(o),this.boneInverses.push(new ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}const ph=new ae,mh=new ae,Gs=[],Pr=new Qe;class Vu extends Qe{constructor(e,t,n){super(e,t),this.instanceMatrix=new Ie(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0)for(let s=0;s<r;s++){this.getMatrixAt(s,ph),mh.multiplyMatrices(n,ph),Pr.matrixWorld=mh,Pr.raycast(e,Gs);for(let o=0,a=Gs.length;o<a;o++){const c=Gs[o];c.instanceId=s,c.object=this,t.push(c)}Gs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ie(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}Vu.prototype.isInstancedMesh=!0;class ps extends lt{constructor(e){super(),this.type="LineBasicMaterial",this.color=new le(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}}ps.prototype.isLineBasicMaterial=!0;const gh=new b,vh=new b,xh=new ae,Ma=new fr,Vs=new bi;class Cl extends Ne{constructor(e=new De,t=new ps){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)gh.fromBufferAttribute(t,r-1),vh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=gh.distanceTo(vh);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(r),Vs.radius+=s,e.ray.intersectsSphere(Vs)===!1)return;xh.copy(r).invert(),Ma.copy(e.ray).applyMatrix4(xh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new b,h=new b,d=new b,u=new b,f=this.isLineSegments?2:1;if(n.isBufferGeometry){const m=n.index,x=n.attributes.position;if(m!==null){const g=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let _=g,S=p-1;_<S;_+=f){const E=m.getX(_),y=m.getX(_+1);if(l.fromBufferAttribute(x,E),h.fromBufferAttribute(x,y),Ma.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);const P=e.ray.origin.distanceTo(u);P<e.near||P>e.far||t.push({distance:P,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const g=Math.max(0,o.start),p=Math.min(x.count,o.start+o.count);for(let _=g,S=p-1;_<S;_+=f){if(l.fromBufferAttribute(x,_),h.fromBufferAttribute(x,_+1),Ma.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);const y=e.ray.origin.distanceTo(u);y<e.near||y>e.far||t.push({distance:y,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Cl.prototype.isLine=!0;const yh=new b,_h=new b;class Rl extends Cl{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)yh.fromBufferAttribute(t,r),_h.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+yh.distanceTo(_h);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}Rl.prototype.isLineSegments=!0;class Mx extends Cl{constructor(e,t){super(e,t),this.type="LineLoop"}}Mx.prototype.isLineLoop=!0;class ku extends lt{constructor(e){super(),this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}}ku.prototype.isPointsMaterial=!0;const wh=new ae,Ya=new fr,ks=new bi,Ws=new b;class Wu extends Ne{constructor(e=new De,t=new ku){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),ks.radius+=s,e.ray.intersectsSphere(ks)===!1)return;wh.copy(r).invert(),Ya.copy(e.ray).applyMatrix4(wh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a;if(n.isBufferGeometry){const l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,v=f;m<v;m++){const x=l.getX(m);Ws.fromBufferAttribute(d,x),Mh(Ws,x,c,r,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)Ws.fromBufferAttribute(d,m),Mh(Ws,m,c,r,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Wu.prototype.isPoints=!0;function Mh(i,e,t,n,r,s,o){const a=Ya.distanceSqToPoint(i);if(a<t){const c=new b;Ya.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}class bx extends pt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.format=a!==void 0?a:xi,this.minFilter=o!==void 0?o:Pt,this.magFilter=s!==void 0?s:Pt,this.generateMipmaps=!1;const h=this;function d(){h.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}bx.prototype.isVideoTexture=!0;class Sx extends pt{constructor(e,t,n,r,s,o,a,c,l,h,d,u){super(null,o,a,c,l,h,r,s,d,u),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}Sx.prototype.isCompressedTexture=!0;class qu extends pt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.needsUpdate=!0}}qu.prototype.isCanvasTexture=!0;class Ex extends pt{constructor(e,t,n,r,s,o,a,c,l,h){if(h=h!==void 0?h:er,h!==er&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===er&&(n=ho),n===void 0&&h===ts&&(n=Xr),super(null,r,s,o,a,c,h,n,l),this.image={width:e,height:t},this.magFilter=a!==void 0?a:ht,this.minFilter=c!==void 0?c:ht,this.flipY=!1,this.generateMipmaps=!1}}Ex.prototype.isDepthTexture=!0;class Tx extends De{constructor(e,t,n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const _=new b,S=new b,E=new b;for(let y=0;y<t.length;y+=3)f(t[y+0],_),f(t[y+1],S),f(t[y+2],E),c(_,S,E,p)}function c(p,_,S,E){const y=E+1,R=[];for(let P=0;P<=y;P++){R[P]=[];const D=p.clone().lerp(S,P/y),B=_.clone().lerp(S,P/y),H=y-P;for(let O=0;O<=H;O++)O===0&&P===y?R[P][O]=D:R[P][O]=D.clone().lerp(B,O/H)}for(let P=0;P<y;P++)for(let D=0;D<2*(y-P)-1;D++){const B=Math.floor(D/2);D%2===0?(u(R[P][B+1]),u(R[P+1][B]),u(R[P][B])):(u(R[P][B+1]),u(R[P+1][B+1]),u(R[P+1][B]))}}function l(p){const _=new b;for(let S=0;S<s.length;S+=3)_.x=s[S+0],_.y=s[S+1],_.z=s[S+2],_.normalize().multiplyScalar(p),s[S+0]=_.x,s[S+1]=_.y,s[S+2]=_.z}function h(){const p=new b;for(let _=0;_<s.length;_+=3){p.x=s[_+0],p.y=s[_+1],p.z=s[_+2];const S=x(p)/2/Math.PI+.5,E=g(p)/Math.PI+.5;o.push(S,1-E)}m(),d()}function d(){for(let p=0;p<o.length;p+=6){const _=o[p+0],S=o[p+2],E=o[p+4],y=Math.max(_,S,E),R=Math.min(_,S,E);y>.9&&R<.1&&(_<.2&&(o[p+0]+=1),S<.2&&(o[p+2]+=1),E<.2&&(o[p+4]+=1))}}function u(p){s.push(p.x,p.y,p.z)}function f(p,_){const S=p*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function m(){const p=new b,_=new b,S=new b,E=new b,y=new X,R=new X,P=new X;for(let D=0,B=0;D<s.length;D+=9,B+=6){p.set(s[D+0],s[D+1],s[D+2]),_.set(s[D+3],s[D+4],s[D+5]),S.set(s[D+6],s[D+7],s[D+8]),y.set(o[B+0],o[B+1]),R.set(o[B+2],o[B+3]),P.set(o[B+4],o[B+5]),E.copy(p).add(_).add(S).divideScalar(3);const H=x(E);v(y,B+0,p,H),v(R,B+2,_,H),v(P,B+4,S,H)}}function v(p,_,S,E){E<0&&p.x===1&&(o[_]=p.x-1),S.x===0&&S.z===0&&(o[_]=E/2/Math.PI+.5)}function x(p){return Math.atan2(p.z,-p.x)}function g(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}}const Ax={triangulate:function(i,e,t){t=t||2;const n=e&&e.length,r=n?e[0]*t:i.length;let s=Xu(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,d,u,f;if(n&&(s=Ix(i,e,s,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<r;m+=t)d=i[m],u=i[m+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?1/f:0}return rs(s,o,t,a,c,f),o}};function Xu(i,e,t,n,r){let s,o;if(r===kx(i,e,t,n)>0)for(s=e;s<t;s+=n)o=bh(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=bh(s,i[s],i[s+1],o);return o&&Ro(o,o.next)&&(os(o),o=o.next),o}function Qn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ro(t,t.next)||Ze(t.prev,t,t.next)===0)){if(os(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function rs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Bx(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Cx(i,n,r,s):Lx(i)){e.push(c.i/t),e.push(i.i/t),e.push(l.i/t),os(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Rx(Qn(i),e,t),rs(i,e,t,n,r,s,2)):o===2&&Px(i,e,t,n,r,s):rs(Qn(i),e,t,n,r,s,1);break}}}function Lx(i){const e=i.prev,t=i,n=i.next;if(Ze(e,t,n)>=0)return!1;let r=i.next.next;for(;r!==i.prev;){if($i(e.x,e.y,t.x,t.y,n.x,n.y,r.x,r.y)&&Ze(r.prev,r,r.next)>=0)return!1;r=r.next}return!0}function Cx(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Ze(r,s,o)>=0)return!1;const a=r.x<s.x?r.x<o.x?r.x:o.x:s.x<o.x?s.x:o.x,c=r.y<s.y?r.y<o.y?r.y:o.y:s.y<o.y?s.y:o.y,l=r.x>s.x?r.x>o.x?r.x:o.x:s.x>o.x?s.x:o.x,h=r.y>s.y?r.y>o.y?r.y:o.y:s.y>o.y?s.y:o.y,d=ja(a,c,e,t,n),u=ja(l,h,e,t,n);let f=i.prevZ,m=i.nextZ;for(;f&&f.z>=d&&m&&m.z<=u;){if(f!==i.prev&&f!==i.next&&$i(r.x,r.y,s.x,s.y,o.x,o.y,f.x,f.y)&&Ze(f.prev,f,f.next)>=0||(f=f.prevZ,m!==i.prev&&m!==i.next&&$i(r.x,r.y,s.x,s.y,o.x,o.y,m.x,m.y)&&Ze(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;f&&f.z>=d;){if(f!==i.prev&&f!==i.next&&$i(r.x,r.y,s.x,s.y,o.x,o.y,f.x,f.y)&&Ze(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;m&&m.z<=u;){if(m!==i.prev&&m!==i.next&&$i(r.x,r.y,s.x,s.y,o.x,o.y,m.x,m.y)&&Ze(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Rx(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!Ro(r,s)&&Yu(r,n,n.next,s)&&ss(r,s)&&ss(s,r)&&(e.push(r.i/t),e.push(n.i/t),e.push(s.i/t),os(n),os(n.next),n=i=s),n=n.next}while(n!==i);return Qn(n)}function Px(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hx(o,a)){let c=ju(o,a);o=Qn(o,o.next),c=Qn(c,c.next),rs(o,e,t,n,r,s),rs(c,e,t,n,r,s);return}a=a.next}o=o.next}while(o!==i)}function Ix(i,e,t,n){const r=[];let s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Xu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(Ox(l));for(r.sort(Dx),s=0;s<r.length;s++)Fx(r[s],t),t=Qn(t,t.next);return t}function Dx(i,e){return i.x-e.x}function Fx(i,e){if(e=Nx(i,e),e){const t=ju(e,i);Qn(e,e.next),Qn(t,t.next)}}function Nx(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s){if(s=u,u===n){if(r===t.y)return t;if(r===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(n===s)return o;const a=o,c=o.x,l=o.y;let h=1/0,d;t=o;do n>=t.x&&t.x>=c&&n!==t.x&&$i(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)&&(d=Math.abs(r-t.y)/(n-t.x),ss(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&zx(o,t)))&&(o=t,h=d)),t=t.next;while(t!==a);return o}function zx(i,e){return Ze(i.prev,i,e.prev)<0&&Ze(e.next,i,i.next)<0}function Bx(i,e,t,n){let r=i;do r.z===null&&(r.z=ja(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ux(r)}function Ux(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function ja(i,e,t,n,r){return i=32767*(i-t)*r,e=32767*(e-n)*r,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ox(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $i(i,e,t,n,r,s,o,a){return(r-o)*(e-a)-(i-o)*(s-a)>=0&&(i-o)*(n-a)-(t-o)*(e-a)>=0&&(t-o)*(s-a)-(r-o)*(n-a)>=0}function Hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gx(i,e)&&(ss(i,e)&&ss(e,i)&&Vx(i,e)&&(Ze(i.prev,i,e.prev)||Ze(i,e.prev,e))||Ro(i,e)&&Ze(i.prev,i,i.next)>0&&Ze(e.prev,e,e.next)>0)}function Ze(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ro(i,e){return i.x===e.x&&i.y===e.y}function Yu(i,e,t,n){const r=Xs(Ze(i,e,t)),s=Xs(Ze(i,e,n)),o=Xs(Ze(t,n,i)),a=Xs(Ze(t,n,e));return!!(r!==s&&o!==a||r===0&&qs(i,t,e)||s===0&&qs(i,n,e)||o===0&&qs(t,i,n)||a===0&&qs(t,e,n))}function qs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xs(i){return i>0?1:i<0?-1:0}function Gx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ss(i,e){return Ze(i.prev,i,i.next)<0?Ze(i,e,i.next)>=0&&Ze(i,i.prev,e)>=0:Ze(i,e,i.prev)<0||Ze(i,i.next,e)<0}function Vx(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ju(i,e){const t=new Za(i.i,i.x,i.y),n=new Za(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bh(i,e,t,n){const r=new Za(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Za(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kx(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Jn{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Jn.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Sh(e),Eh(n,e);let o=e.length;t.forEach(Sh);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Eh(n,t[c]);const a=Ax.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Sh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Eh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Po extends De{constructor(e,t){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1;let d=t.depth!==void 0?t.depth:100,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:6,m=t.bevelSize!==void 0?t.bevelSize:f-2,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Wx;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),d=t.amount);let _,S=!1,E,y,R,P;g&&(_=g.getSpacedPoints(h),S=!0,u=!1,E=g.computeFrenetFrames(h,!1),y=new b,R=new b,P=new b),u||(x=0,f=0,m=0,v=0);const D=a.extractPoints(l);let B=D.shape;const H=D.holes;if(!Jn.isClockWise(B)){B=B.reverse();for(let Z=0,$=H.length;Z<$;Z++){const K=H[Z];Jn.isClockWise(K)&&(H[Z]=K.reverse())}}const A=Jn.triangulateShape(B,H),I=B;for(let Z=0,$=H.length;Z<$;Z++){const K=H[Z];B=B.concat(K)}function F(Z,$,K){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().multiplyScalar(K).add(Z)}const L=B.length,W=A.length;function J(Z,$,K){let he,re,T;const M=Z.x-$.x,k=Z.y-$.y,q=K.x-Z.x,se=K.y-Z.y,ce=M*M+k*k,Re=M*se-k*q;if(Math.abs(Re)>Number.EPSILON){const xe=Math.sqrt(ce),C=Math.sqrt(q*q+se*se),Q=$.x-k/xe,ee=$.y+M/xe,de=K.x-se/C,Y=K.y+q/C,ge=((de-Q)*se-(Y-ee)*q)/(M*se-k*q);he=Q+M*ge-Z.x,re=ee+k*ge-Z.y;const Be=he*he+re*re;if(Be<=2)return new X(he,re);T=Math.sqrt(Be/2)}else{let xe=!1;M>Number.EPSILON?q>Number.EPSILON&&(xe=!0):M<-Number.EPSILON?q<-Number.EPSILON&&(xe=!0):Math.sign(k)===Math.sign(se)&&(xe=!0),xe?(he=-k,re=M,T=Math.sqrt(ce)):(he=M,re=k,T=Math.sqrt(ce/2))}return new X(he/T,re/T)}const j=[];for(let Z=0,$=I.length,K=$-1,he=Z+1;Z<$;Z++,K++,he++)K===$&&(K=0),he===$&&(he=0),j[Z]=J(I[Z],I[K],I[he]);const oe=[];let ne,pe=j.concat();for(let Z=0,$=H.length;Z<$;Z++){const K=H[Z];ne=[];for(let he=0,re=K.length,T=re-1,M=he+1;he<re;he++,T++,M++)T===re&&(T=0),M===re&&(M=0),ne[he]=J(K[he],K[T],K[M]);oe.push(ne),pe=pe.concat(ne)}for(let Z=0;Z<x;Z++){const $=Z/x,K=f*Math.cos($*Math.PI/2),he=m*Math.sin($*Math.PI/2)+v;for(let re=0,T=I.length;re<T;re++){const M=F(I[re],j[re],he);fe(M.x,M.y,-K)}for(let re=0,T=H.length;re<T;re++){const M=H[re];ne=oe[re];for(let k=0,q=M.length;k<q;k++){const se=F(M[k],ne[k],he);fe(se.x,se.y,-K)}}}const me=m+v;for(let Z=0;Z<L;Z++){const $=u?F(B[Z],pe[Z],me):B[Z];S?(R.copy(E.normals[0]).multiplyScalar($.x),y.copy(E.binormals[0]).multiplyScalar($.y),P.copy(_[0]).add(R).add(y),fe(P.x,P.y,P.z)):fe($.x,$.y,0)}for(let Z=1;Z<=h;Z++)for(let $=0;$<L;$++){const K=u?F(B[$],pe[$],me):B[$];S?(R.copy(E.normals[Z]).multiplyScalar(K.x),y.copy(E.binormals[Z]).multiplyScalar(K.y),P.copy(_[Z]).add(R).add(y),fe(P.x,P.y,P.z)):fe(K.x,K.y,d/h*Z)}for(let Z=x-1;Z>=0;Z--){const $=Z/x,K=f*Math.cos($*Math.PI/2),he=m*Math.sin($*Math.PI/2)+v;for(let re=0,T=I.length;re<T;re++){const M=F(I[re],j[re],he);fe(M.x,M.y,d+K)}for(let re=0,T=H.length;re<T;re++){const M=H[re];ne=oe[re];for(let k=0,q=M.length;k<q;k++){const se=F(M[k],ne[k],he);S?fe(se.x,se.y+_[h-1].y,_[h-1].x+K):fe(se.x,se.y,d+K)}}}V(),ze();function V(){const Z=r.length/3;if(u){let $=0,K=L*$;for(let he=0;he<W;he++){const re=A[he];ue(re[2]+K,re[1]+K,re[0]+K)}$=h+x*2,K=L*$;for(let he=0;he<W;he++){const re=A[he];ue(re[0]+K,re[1]+K,re[2]+K)}}else{for(let $=0;$<W;$++){const K=A[$];ue(K[2],K[1],K[0])}for(let $=0;$<W;$++){const K=A[$];ue(K[0]+L*h,K[1]+L*h,K[2]+L*h)}}n.addGroup(Z,r.length/3-Z,0)}function ze(){const Z=r.length/3;let $=0;Te(I,$),$+=I.length;for(let K=0,he=H.length;K<he;K++){const re=H[K];Te(re,$),$+=re.length}n.addGroup(Z,r.length/3-Z,1)}function Te(Z,$){let K=Z.length;for(;--K>=0;){const he=K;let re=K-1;re<0&&(re=Z.length-1);for(let T=0,M=h+x*2;T<M;T++){const k=L*T,q=L*(T+1),se=$+he+k,ce=$+re+k,Re=$+re+q,xe=$+he+q;Me(se,ce,Re,xe)}}}function fe(Z,$,K){c.push(Z),c.push($),c.push(K)}function ue(Z,$,K){Se(Z),Se($),Se(K);const he=r.length/3,re=p.generateTopUV(n,r,he-3,he-2,he-1);Ee(re[0]),Ee(re[1]),Ee(re[2])}function Me(Z,$,K,he){Se(Z),Se($),Se(he),Se($),Se(K),Se(he);const re=r.length/3,T=p.generateSideWallUV(n,r,re-6,re-3,re-2,re-1);Ee(T[0]),Ee(T[1]),Ee(T[3]),Ee(T[1]),Ee(T[2]),Ee(T[3])}function Se(Z){r.push(c[Z*3+0]),r.push(c[Z*3+1]),r.push(c[Z*3+2])}function Ee(Z){s.push(Z.x),s.push(Z.y)}}}toJSON(){const e=De.prototype.toJSON.call(this),t=this.parameters.shapes,n=this.parameters.options;return qx(t,n,e)}}const Wx={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new X(s,o),new X(a,c),new X(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[r*3],f=e[r*3+1],m=e[r*3+2],v=e[s*3],x=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<.01?[new X(o,1-c),new X(l,1-d),new X(u,1-m),new X(v,1-g)]:[new X(a,1-c),new X(h,1-d),new X(f,1-m),new X(x,1-g)]}};function qx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Xx extends Tx{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}}class Yx extends De{constructor(e,t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(s,3)),this.setAttribute("uv",new We(o,2));function l(h){const d=r.length/3,u=h.extractPoints(t);let f=u.shape;const m=u.holes;Jn.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=m.length;x<g;x++){const p=m[x];Jn.isClockWise(p)===!0&&(m[x]=p.reverse())}const v=Jn.triangulateShape(f,m);for(let x=0,g=m.length;x<g;x++){const p=m[x];f=f.concat(p)}for(let x=0,g=f.length;x<g;x++){const p=f[x];r.push(p.x,p.y,0),s.push(0,0,1),o.push(p.x,p.y)}for(let x=0,g=v.length;x<g;x++){const p=v[x],_=p[0]+d,S=p[1]+d,E=p[2]+d;n.push(_,S,E),c+=3}}}toJSON(){const e=De.prototype.toJSON.call(this),t=this.parameters.shapes;return jx(t,e)}}function jx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Pl extends De{constructor(e=1,t=8,n=6,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new b,u=new b,f=[],m=[],v=[],x=[];for(let g=0;g<=n;g++){const p=[],_=g/n;let S=0;g==0&&o==0?S=.5/t:g==n&&c==Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){const y=E/t;d.x=-e*Math.cos(r+y*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(r+y*s)*Math.sin(o+_*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),x.push(y+S,1-_),p.push(l++)}h.push(p)}for(let g=0;g<n;g++)for(let p=0;p<t;p++){const _=h[g][p+1],S=h[g][p],E=h[g+1][p],y=h[g+1][p+1];(g!==0||o>0)&&f.push(_,S,y),(g!==n-1||c<Math.PI)&&f.push(S,E,y)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(x,2))}}class Zx extends lt{constructor(e){super(),this.type="ShadowMaterial",this.color=new le(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}}Zx.prototype.isShadowMaterial=!0;class Io extends en{constructor(e){super(e),this.type="RawShaderMaterial"}}Io.prototype.isRawShaderMaterial=!0;class ms extends lt{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this}}ms.prototype.isMeshStandardMaterial=!0;class Jx extends ms{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new X(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=Rt(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new le).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this}}Jx.prototype.isMeshPhysicalMaterial=!0;class $x extends lt{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new le(16777215),this.specular=new le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}$x.prototype.isMeshPhongMaterial=!0;class Qx extends lt{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}Qx.prototype.isMeshToonMaterial=!0;class Kx extends lt{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}Kx.prototype.isMeshNormalMaterial=!0;class ey extends lt{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}ey.prototype.isMeshLambertMaterial=!0;class ty extends lt{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new le(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}ty.prototype.isMeshMatcapMaterial=!0;class ny extends ps{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}ny.prototype.isLineDashedMaterial=!0;const Ye={arraySlice:function(i,e,t){return Ye.isTypedArray(i)?new i.constructor(i.subarray(e,t!==void 0?t:i.length)):i.slice(e,t)},convertArray:function(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)},isTypedArray:function(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)},getKeyframeOrder:function(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n},sortedArray:function(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r},flattenJSON:function(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)},subclip:function(i,e,t,n,r=30){const s=i.clone();s.name=e;const o=[];for(let c=0;c<s.tracks.length;++c){const l=s.tracks[c],h=l.getValueSize(),d=[],u=[];for(let f=0;f<l.times.length;++f){const m=l.times[f]*r;if(!(m<t||m>=n)){d.push(l.times[f]);for(let v=0;v<h;++v)u.push(l.values[f*h+v])}}d.length!==0&&(l.times=Ye.convertArray(d,l.times.constructor),l.values=Ye.convertArray(u,l.values.constructor),o.push(l))}s.tracks=o;let a=1/0;for(let c=0;c<s.tracks.length;++c)a>s.tracks[c].times[0]&&(a=s.tracks[c].times[0]);for(let c=0;c<s.tracks.length;++c)s.tracks[c].shift(-1*a);return s.resetDuration(),s},makeClipAdditive:function(i,e=0,t=i,n=30){n<=0&&(n=30);const r=t.tracks.length,s=e/n;for(let o=0;o<r;++o){const a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;const l=i.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===c});if(l===void 0)continue;let h=0;const d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0;const f=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);const m=a.times.length-1;let v;if(s<=a.times[0]){const g=h,p=d-h;v=Ye.arraySlice(a.values,g,p)}else if(s>=a.times[m]){const g=m*d+h,p=g+d-h;v=Ye.arraySlice(a.values,g,p)}else{const g=a.createInterpolant(),p=h,_=d-h;g.evaluate(s),v=Ye.arraySlice(g.resultBuffer,p,_)}c==="quaternion"&&new rt().fromArray(v).normalize().conjugate().toArray(v);const x=l.times.length;for(let g=0;g<x;++g){const p=g*f+u;if(c==="quaternion")rt.multiplyQuaternionsFlat(l.values,p,v,0,l.values,p);else{const _=f-u*2;for(let S=0;S<_;++S)l.values[p+S]-=v[S]}}}return i.blendMode=mu,i}};class Kn{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,s)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,r);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,r);if(r===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,s,e)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}Kn.prototype.beforeStart_=Kn.prototype.copySampleValue_;Kn.prototype.afterEnd_=Kn.prototype.copySampleValue_;class iy extends Kn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ji,endingEnd:ji}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zi:s=e,a=2*t-n;break;case mo:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zi:o=e,c=2*n-t;break;case mo:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(r-t),v=m*m,x=v*m,g=-u*x+2*u*v-u*m,p=(1+u)*x+(-1.5-2*u)*v+(-.5+u)*m+1,_=(-1-f)*x+(1.5+f)*v+.5*m,S=f*x-f*v;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+p*o[l+E]+_*o[c+E]+S*o[d+E];return s}}class Zu extends Kn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}}class ry extends Kn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class yn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ye.convertArray(t,this.TimeBufferType),this.values=Ye.convertArray(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ye.convertArray(e.times,Array),values:Ye.convertArray(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ry(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iy(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=Ye.arraySlice(n,s,o),this.values=Ye.arraySlice(this.values,s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Ye.isTypedArray(r))for(let a=0,c=r.length;a!==c;++a){const l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=Ye.arraySlice(this.times),t=Ye.arraySlice(this.values),n=this.getValueSize(),r=this.getInterpolation()===Xo,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{const d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const v=t[d+m];if(v!==t[u+m]||v!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=Ye.arraySlice(e,0,o),this.values=Ye.arraySlice(t,0,o*n)):(this.times=e,this.values=t),this}clone(){const e=Ye.arraySlice(this.times,0),t=Ye.arraySlice(this.values,0),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=po;class mr extends yn{}mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=fo;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ju extends yn{}Ju.prototype.ValueTypeName="color";class vo extends yn{}vo.prototype.ValueTypeName="number";class sy extends Kn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t);let l=e*a;for(let h=l+a;l!==h;l+=4)rt.slerpFlat(s,0,o,l-a,o,l,c);return s}}class gs extends yn{InterpolantFactoryMethodLinear(e){return new sy(this.times,this.values,this.getValueSize(),e)}}gs.prototype.ValueTypeName="quaternion";gs.prototype.DefaultInterpolation=po;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class gr extends yn{}gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=fo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class xo extends yn{}xo.prototype.ValueTypeName="vector";class Th{constructor(e,t=-1,n,r=vl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Qt(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ay(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(yn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=Ye.getKeyframeOrder(c);c=Ye.sortedArray(c,1,h),l=Ye.sortedArray(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new vo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const d=h[1];let u=r[d];u||(r[d]=u=[]),u.push(l)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,v){if(f.length!==0){const x=[],g=[];Ye.flattenJSON(f,x,g,m),x.length!==0&&v.push(new d(u,x,g))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let v=0;v<u[m].morphTargets.length;v++)f[u[m].morphTargets[v]]=-1;for(const v in f){const x=[],g=[];for(let p=0;p!==u[m].morphTargets.length;++p){const _=u[m];x.push(_.time),g.push(_.morphTarget===v?1:0)}r.push(new vo(".morphTargetInfluence["+v+"]",x,g))}c=f.length*o}else{const f=".bones["+t[d].name+"]";n(xo,f+".position",u,"pos",r),n(gs,f+".quaternion",u,"rot",r),n(xo,f+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function oy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vo;case"vector":case"vector2":case"vector3":case"vector4":return xo;case"color":return Ju;case"quaternion":return gs;case"bool":case"boolean":return mr;case"string":return gr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ay(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=oy(i.type);if(i.times===void 0){const t=[],n=[];Ye.flattenJSON(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ar={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ly{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const cy=new ly;class ni{constructor(e){this.manager=e!==void 0?e:cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const Yt={};class hy extends ni{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ar.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;if(Yt[e]!==void 0){Yt[e].push({onLoad:t,onProgress:n,onError:r});return}const a=/^data:(.*?)(;base64)?,(.*)$/,c=e.match(a);let l;if(c){const h=c[1],d=!!c[2];let u=c[3];u=decodeURIComponent(u),d&&(u=atob(u));try{let f;const m=(this.responseType||"").toLowerCase();switch(m){case"arraybuffer":case"blob":const v=new Uint8Array(u.length);for(let g=0;g<u.length;g++)v[g]=u.charCodeAt(g);m==="blob"?f=new Blob([v.buffer],{type:h}):f=v.buffer;break;case"document":f=new DOMParser().parseFromString(u,h);break;case"json":f=JSON.parse(u);break;default:f=u;break}setTimeout(function(){t&&t(f),s.manager.itemEnd(e)},0)}catch(f){setTimeout(function(){r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)},0)}}else{Yt[e]=[],Yt[e].push({onLoad:t,onProgress:n,onError:r}),l=new XMLHttpRequest,l.open("GET",e,!0),l.addEventListener("load",function(h){const d=this.response,u=Yt[e];if(delete Yt[e],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),ar.add(e,d);for(let f=0,m=u.length;f<m;f++){const v=u[f];v.onLoad&&v.onLoad(d)}s.manager.itemEnd(e)}else{for(let f=0,m=u.length;f<m;f++){const v=u[f];v.onError&&v.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)}},!1),l.addEventListener("progress",function(h){const d=Yt[e];for(let u=0,f=d.length;u<f;u++){const m=d[u];m.onProgress&&m.onProgress(h)}},!1),l.addEventListener("error",function(h){const d=Yt[e];delete Yt[e];for(let u=0,f=d.length;u<f;u++){const m=d[u];m.onError&&m.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),l.addEventListener("abort",function(h){const d=Yt[e];delete Yt[e];for(let u=0,f=d.length;u<f;u++){const m=d[u];m.onError&&m.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),this.responseType!==void 0&&(l.responseType=this.responseType),this.withCredentials!==void 0&&(l.withCredentials=this.withCredentials),l.overrideMimeType&&l.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(const h in this.requestHeader)l.setRequestHeader(h,this.requestHeader[h]);l.send(null)}return s.manager.itemStart(e),l}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class $u extends ni{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ar.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=document.createElementNS("http://www.w3.org/1999/xhtml","img");function c(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1),ar.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class uy extends ni{constructor(e){super(e)}load(e,t,n,r){const s=new Ao,o=new $u(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(h){s.images[l]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,r)}for(let l=0;l<e.length;++l)c(l);return s}}class dy extends ni{constructor(e){super(e)}load(e,t,n,r){const s=new pt,o=new $u(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a;const c=e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0;s.format=c?xi:Dt,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Ht{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],u=n[r+1]-h,f=(o-h)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new X:new b);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new b,r=[],s=[],o=[],a=new b,c=new ae;for(let f=0;f<=e;f++){const m=f/e;r[f]=this.getTangentAt(m,new b),r[f].normalize()}s[0]=new b,o[0]=new b;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Rt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Rt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Do extends Ht{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const n=t||new X,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}Do.prototype.isEllipseCurve=!0;class Qu extends Do{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.type="ArcCurve"}}Qu.prototype.isArcCurve=!0;function Il(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,r(o,a,u,f)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Ys=new b,ba=new Il,Sa=new Il,Ea=new Il;class vs extends Ht{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new b){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Ys.subVectors(r[0],r[1]).add(r[0]),l=Ys);const d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Ys.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ys),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),ba.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,v,x),Sa.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,v,x),Ea.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,v,x)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Sa.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ea.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ba.calc(c),Sa.calc(c),Ea.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new b().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}vs.prototype.isCatmullRomCurve3=!0;function Ah(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function fy(i,e){const t=1-i;return t*t*e}function py(i,e){return 2*(1-i)*i*e}function my(i,e){return i*i*e}function Yr(i,e,t,n){return fy(i,e)+py(i,t)+my(i,n)}function gy(i,e){const t=1-i;return t*t*t*e}function vy(i,e){const t=1-i;return 3*t*t*i*e}function xy(i,e){return 3*(1-i)*i*i*e}function yy(i,e){return i*i*i*e}function jr(i,e,t,n,r){return gy(i,e)+vy(i,t)+xy(i,n)+yy(i,r)}class Dl extends Ht{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,r.x,s.x,o.x,a.x),jr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Dl.prototype.isCubicBezierCurve=!0;class Ku extends Ht{constructor(e=new b,t=new b,n=new b,r=new b){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new b){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,r.x,s.x,o.x,a.x),jr(e,r.y,s.y,o.y,a.y),jr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Ku.prototype.isCubicBezierCurve3=!0;class Fo extends Ht{constructor(e=new X,t=new X){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new X){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new X;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Fo.prototype.isLineCurve=!0;class _y extends Ht{constructor(e=new b,t=new b){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new b){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fl extends Ht{constructor(e=new X,t=new X,n=new X){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Yr(e,r.x,s.x,o.x),Yr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Fl.prototype.isQuadraticBezierCurve=!0;class ed extends Ht{constructor(e=new b,t=new b,n=new b){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new b){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Yr(e,r.x,s.x,o.x),Yr(e,r.y,s.y,o.y),Yr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}ed.prototype.isQuadraticBezierCurve3=!0;class vr extends Ht{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new X){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Ah(a,c.x,l.x,h.x,d.x),Ah(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new X().fromArray(r))}return this}}vr.prototype.isSplineCurve=!0;var wy=Object.freeze({__proto__:null,ArcCurve:Qu,CatmullRomCurve3:vs,CubicBezierCurve:Dl,CubicBezierCurve3:Ku,EllipseCurve:Do,LineCurve:Fo,LineCurve3:_y,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:ed,SplineCurve:vr});class My extends Ht{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new Fo(t,e))}getPoint(e){const t=e*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=t){const s=n[r]-t,o=this.curves[r],a=o.getLength(),c=a===0?0:1-s/a;return o.getPointAt(c)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o&&o.isEllipseCurve?e*2:o&&(o.isLineCurve||o.isLineCurve3)?1:o&&o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new wy[r.type]().fromJSON(r))}return this}}class Ja extends My{constructor(e){super(),this.type="Path",this.currentPoint=new X,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Fo(this.currentPoint.clone(),new X(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Fl(this.currentPoint.clone(),new X(e,t),new X(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Dl(this.currentPoint.clone(),new X(e,t),new X(n,r),new X(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new vr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new Do(e,t,n,r,s,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xs extends Ja{constructor(e){super(e),this.uuid=Qt(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Ja().fromJSON(r))}return this}}class gn extends Ne{constructor(e,t=1){super(),this.type="Light",this.color=new le(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}gn.prototype.isLight=!0;class by extends gn{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(Ne.DefaultUp),this.updateMatrix(),this.groundColor=new le(t)}copy(e){return gn.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}by.prototype.isHemisphereLight=!0;const Lh=new ae,Ch=new b,Rh=new b;class Nl{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new X(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class td extends Nl{constructor(){super(new _t(50,1,.5,500)),this.focus=1}updateMatrices(e){const t=this.camera,n=qa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}td.prototype.isSpotLightShadow=!0;class Sy extends gn{constructor(e,t,n=0,r=Math.PI/3,s=0,o=1){super(e,t),this.type="SpotLight",this.position.copy(Ne.DefaultUp),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.shadow=new td}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}Sy.prototype.isSpotLight=!0;const Ph=new ae,Ir=new b,Ta=new b;class nd extends Nl{constructor(){super(new _t(90,1,.5,500)),this._frameExtents=new X(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ir),Ta.copy(n.position),Ta.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ta),n.updateMatrixWorld(),r.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph)}}nd.prototype.isPointLightShadow=!0;class Ey extends gn{constructor(e,t,n=0,r=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}Ey.prototype.isPointLight=!0;class No extends wl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}No.prototype.isOrthographicCamera=!0;class id extends Nl{constructor(){super(new No(-5,5,5,-5,.5,500))}}id.prototype.isDirectionalLightShadow=!0;class rd extends gn{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Ne.DefaultUp),this.updateMatrix(),this.target=new Ne,this.shadow=new id}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}rd.prototype.isDirectionalLight=!0;class Ty extends gn{constructor(e,t){super(e,t),this.type="AmbientLight"}}Ty.prototype.isAmbientLight=!0;class Ay extends gn{constructor(e,t,n=10,r=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=r}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}Ay.prototype.isRectAreaLight=!0;class sd{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new b)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*r),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*r)),t.addScaledVector(o[5],1.092548*(r*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){const n=e.x,r=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*r),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*r),t.addScaledVector(o[5],2*.429043*r*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){const n=e.x,r=e.y,s=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-r*r)}}sd.prototype.isSphericalHarmonics3=!0;class zl extends gn{constructor(e=new sd,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}zl.prototype.isLightProbe=!0;class Ly{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}}class od extends De{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){const e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}od.prototype.isInstancedBufferGeometry=!0;class hi extends Ie{constructor(e,t,n,r){typeof n=="number"&&(r=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=r||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}hi.prototype.isInstancedBufferAttribute=!0;class Cy extends ni{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ar.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){ar.add(e,c),t&&t(c),s.manager.itemEnd(e)}).catch(function(c){r&&r(c),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}}Cy.prototype.isImageBitmapLoader=!0;let js;const Ry={getContext:function(){return js===void 0&&(js=new(window.AudioContext||window.webkitAudioContext)),js},setContext:function(i){js=i}};class Py extends ni{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new hy(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{const c=a.slice(0);Ry.getContext().decodeAudioData(c,function(h){t(h)})}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},n,r)}}class Iy extends zl{constructor(e,t,n=1){super(void 0,n);const r=new le().set(e),s=new le().set(t),o=new b(r.r,r.g,r.b),a=new b(s.r,s.g,s.b),c=Math.sqrt(Math.PI),l=c*Math.sqrt(.75);this.sh.coefficients[0].copy(o).add(a).multiplyScalar(c),this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(l)}}Iy.prototype.isHemisphereLightProbe=!0;class Dy extends zl{constructor(e,t=1){super(void 0,t);const n=new le().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}Dy.prototype.isAmbientLightProbe=!0;class Fy extends Ne{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}class Ny{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,r=this.valueSize,s=e*r+r;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=t*this._origIndex;this._mixBufferRegion(n,r,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,r);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){rt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){const o=this._workIndex*s;rt.multiplyQuaternionsFlat(e,o,e,t,e,n),rt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){const o=1-r;for(let a=0;a!==s;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*r}}}const Bl="\\[\\]\\.:\\/",zy=new RegExp("["+Bl+"]","g"),Ul="[^"+Bl+"]",By="[^"+Bl.replace("\\.","")+"]",Uy=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Oy=/(WCOD+)?/.source.replace("WCOD",By),Hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),Vy=new RegExp("^"+Uy+Oy+Hy+Gy+"$"),ky=["material","materials","bones"];class Wy{constructor(e,t,n){const r=n||Oe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Oe{constructor(e,t,n){this.path=t,this.parsedPath=n||Oe.parseTrackName(t),this.node=Oe.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Oe.Composite(e,t,n):new Oe(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zy,"")}static parseTrackName(e){const t=Vy.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);ky.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.node[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=Oe.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[r];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Oe.Composite=Wy;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class qy{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;const s=t.tracks,o=s.length,a=new Array(o),c={endingStart:ji,endingEnd:ji};for(let l=0;l!==o;++l){const h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Bp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const r=this._mixer,s=r.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const c=(e-s)*n;if(c<0||n===0)return;this._startTime=null,t=n*c}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case mu:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case vl:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let r=this.time+e,s=this._loopCount;const o=n===Up;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===zp){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){const a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){const r=this._interpolantSettings;n?(r.endingStart=Zi,r.endingEnd=Zi):(e?r.endingStart=this.zeroSlopeAtStart?Zi:ji:r.endingStart=mo,t?r.endingEnd=this.zeroSlopeAtEnd?Zi:ji:r.endingEnd=mo)}_scheduleFading(e,t,n){const r=this._mixer,s=r.time;let o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}}class Xy extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==s;++d){const u=r[d],f=u.name;let m=h[f];if(m!==void 0)o[d]=m;else{if(m=o[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}const v=t&&t._propertyBindings[d].binding.parsedPath;m=new Ny(Oe.create(n,f,v),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),o[d]=m}a[d].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const r=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const r=this._bindingsByRootAndName,s=this._bindings;let o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Zu(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const r=t||this._root,s=r.uuid;let o=typeof e=="string"?Th.findByName(r,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=vl),c!==void 0){const d=c.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new qy(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,r=n.uuid,s=typeof e=="string"?Th.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(r,e,s,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}Xy.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class Yy extends ti{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}Yy.prototype.isInstancedInterleavedBuffer=!0;const Ih=new X;class xr{constructor(e=new X(1/0,1/0),t=new X(-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ih.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return e===void 0&&(console.warn("THREE.Box2: .getCenter() target is now required"),e=new X),this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box2: .getSize() target is now required"),e=new X),this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box2: .getParameter() target is now required"),t=new X),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box2: .clampPoint() target is now required"),t=new X),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Ih.copy(e).clamp(this.min,this.max).sub(e).length()}intersect(e){return this.min.max(e.min),this.max.min(e.max),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}xr.prototype.isBox2=!0;class jy extends Ne{constructor(e){super(),this.material=e,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}}jy.prototype.isImmediateRenderObject=!0;const Vn=new b,Zs=new ae,Aa=new ae;class Zy extends Rl{constructor(e){const t=ad(e),n=new De,r=[],s=[],o=new le(0,0,1),a=new le(0,1,0);for(let l=0;l<t.length;l++){const h=t[l];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),s.push(o.r,o.g,o.b),s.push(a.r,a.g,a.b))}n.setAttribute("position",new We(r,3)),n.setAttribute("color",new We(s,3));const c=new ps({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,c),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,r=n.getAttribute("position");Aa.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){const a=t[s];a.parent&&a.parent.isBone&&(Zs.multiplyMatrices(Aa,a.matrixWorld),Vn.setFromMatrixPosition(Zs),r.setXYZ(o,Vn.x,Vn.y,Vn.z),Zs.multiplyMatrices(Aa,a.parent.matrixWorld),Vn.setFromMatrixPosition(Zs),r.setXYZ(o+1,Vn.x,Vn.y,Vn.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}}function ad(i){const e=[];i&&i.isBone&&e.push(i);for(let t=0;t<i.children.length;t++)e.push.apply(e,ad(i.children[t]));return e}class Jy extends Rl{constructor(e=10,t=10,n=4473924,r=8947848){n=new le(n),r=new le(r);const s=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,f=0,m=-a;u<=t;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);const v=u===s?n:r;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}const h=new De;h.setAttribute("position",new We(c,3)),h.setAttribute("color",new We(l,3));const d=new ps({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}}const $y=new Float32Array(1);new Int32Array($y.buffer);const tr=4,$n=8,cn=Math.pow(2,$n),ld=[.125,.215,.35,.446,.526,.582],cd=$n-tr+1+ld.length,Vi=20,fn={[Tt]:0,[Dn]:1,[yl]:2,[vu]:3,[xu]:4,[yu]:5,[xl]:6},ui=new is({side:tt,depthWrite:!1,depthTest:!1}),Qy=new Qe(new _l,ui),La=new No,{_lodPlanes:Dr,_sizeLods:Dh,_sigmas:Js}=t_(),Fh=new le;let Ca=null;const di=(1+Math.sqrt(5))/2,ki=1/di,Nh=[new b(1,1,1),new b(-1,1,1),new b(1,1,-1),new b(-1,1,-1),new b(0,di,ki),new b(0,di,-ki),new b(ki,0,di),new b(-ki,0,di),new b(di,ki,0),new b(-di,ki,0)];function zh(i){const e=Math.max(i.r,i.g,i.b),t=Math.min(Math.max(Math.ceil(Math.log2(e)),-128),127);return i.multiplyScalar(Math.pow(2,-t)),(t+128)/255}class Ky{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._blurMaterial=n_(Vi),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ca=this._renderer.getRenderTarget();const s=this._allocateTargets();return this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e){return this._fromTexture(e)}fromCubemap(e){return this._fromTexture(e)}compileCubemapShader(){this._cubemapShader===null&&(this._cubemapShader=Oh(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){this._equirectShader===null&&(this._equirectShader=Uh(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),this._cubemapShader!==null&&this._cubemapShader.dispose(),this._equirectShader!==null&&this._equirectShader.dispose();for(let e=0;e<Dr.length;e++)Dr[e].dispose()}_cleanup(e){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(Ca),e.scissorTest=!1,$s(e,0,0,e.width,e.height)}_fromTexture(e){Ca=this._renderer.getRenderTarget();const t=this._allocateTargets(e);return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(e){const t={magFilter:ht,minFilter:ht,generateMipmaps:!1,type:ds,format:Kf,encoding:e_(e)?e.encoding:yl,depthBuffer:!1},n=Bh(t);return n.depthBuffer=!e,this._pingPongRenderTarget=Bh(t),n}_compileMaterial(e){const t=new Qe(Dr[0],e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,n,r){const a=new _t(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.outputEncoding,f=h.toneMapping;h.getClearColor(Fh),h.toneMapping=Ki,h.outputEncoding=Tt,h.autoClear=!1;let m=!1;const v=e.background;if(v){if(v.isColor){ui.color.copy(v).convertSRGBToLinear(),e.background=null;const x=zh(ui.color);ui.opacity=x,m=!0}}else{ui.color.copy(Fh).convertSRGBToLinear();const x=zh(ui.color);ui.opacity=x,m=!0}for(let x=0;x<6;x++){const g=x%3;g==0?(a.up.set(0,c[x],0),a.lookAt(l[x],0,0)):g==1?(a.up.set(0,0,c[x]),a.lookAt(0,l[x],0)):(a.up.set(0,c[x],0),a.lookAt(0,0,l[x])),$s(r,g*cn,x>2?cn:0,cn,cn),h.setRenderTarget(r),m&&h.render(Qy,a),h.render(e,a)}h.toneMapping=f,h.outputEncoding=u,h.autoClear=d}_textureToCubeUV(e,t){const n=this._renderer;e.isCubeTexture?this._cubemapShader==null&&(this._cubemapShader=Oh()):this._equirectShader==null&&(this._equirectShader=Uh());const r=e.isCubeTexture?this._cubemapShader:this._equirectShader,s=new Qe(Dr[0],r),o=r.uniforms;o.envMap.value=e,e.isCubeTexture||o.texelSize.value.set(1/e.image.width,1/e.image.height),o.inputEncoding.value=fn[e.encoding],o.outputEncoding.value=fn[t.texture.encoding],$s(t,0,0,3*cn,2*cn),n.setRenderTarget(t),n.render(s,La)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<cd;r++){const s=Math.sqrt(Js[r]*Js[r]-Js[r-1]*Js[r-1]),o=Nh[(r-1)%Nh.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Qe(Dr[r],l),u=l.uniforms,f=Dh[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),v=s/m,x=isFinite(s)?1+Math.floor(h*v):Vi;x>Vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Vi}`);const g=[];let p=0;for(let y=0;y<Vi;++y){const R=y/v,P=Math.exp(-R*R/2);g.push(P),y==0?p+=P:y<x&&(p+=2*P)}for(let y=0;y<g.length;y++)g[y]=g[y]/p;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a),u.dTheta.value=m,u.mipInt.value=$n-n,u.inputEncoding.value=fn[e.texture.encoding],u.outputEncoding.value=fn[e.texture.encoding];const _=Dh[r],S=3*Math.max(0,cn-2*_),E=(r===0?0:2*cn)+2*_*(r>$n-tr?r-$n+tr:0);$s(t,S,E,3*_,2*_),c.setRenderTarget(t),c.render(d,La)}}function e_(i){return i===void 0||i.type!==ds?!1:i.encoding===Tt||i.encoding===Dn||i.encoding===xl}function t_(){const i=[],e=[],t=[];let n=$n;for(let r=0;r<cd;r++){const s=Math.pow(2,n);e.push(s);let o=1/s;r>$n-tr?o=ld[r-$n+tr-1]:r==0&&(o=0),t.push(o);const a=1/(s-1),c=-a/2,l=1+a/2,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,m=2,v=1,x=new Float32Array(f*u*d),g=new Float32Array(m*u*d),p=new Float32Array(v*u*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,y=S>2?0:-1,R=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];x.set(R,f*u*S),g.set(h,m*u*S);const P=[S,S,S,S,S,S];p.set(P,v*u*S)}const _=new De;_.setAttribute("position",new Ie(x,f)),_.setAttribute("uv",new Ie(g,m)),_.setAttribute("faceIndex",new Ie(p,v)),i.push(_),n>tr&&n--}return{_lodPlanes:i,_sizeLods:e,_sigmas:t}}function Bh(i){const e=new pn(3*cn,3*cn,i);return e.texture.mapping=Eo,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function $s(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function n_(i){const e=new Float32Array(i),t=new b(0,1,0);return new Io({name:"SphericalGaussianBlur",defines:{n:i},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t},inputEncoding:{value:fn[Tt]},outputEncoding:{value:fn[Tt]}},vertexShader:Ol(),fragmentShader:`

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

			${Hl()}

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Uh(){const i=new X(1,1);return new Io({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:i},inputEncoding:{value:fn[Tt]},outputEncoding:{value:fn[Tt]}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform vec2 texelSize;

			${Hl()}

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Oh(){return new Io({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:fn[Tt]},outputEncoding:{value:fn[Tt]}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			${Hl()}

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;
				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function Hl(){return`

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
	`}Ht.create=function(i,e){return console.log("THREE.Curve.create() has been deprecated"),i.prototype=Object.create(Ht.prototype),i.prototype.constructor=i,i.prototype.getPoint=e,i};Ja.prototype.fromPoints=function(i){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(i)};Jy.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};Zy.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};ni.prototype.extractUrlBase=function(i){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),Ly.extractUrlBase(i)};ni.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};xr.prototype.center=function(i){return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."),this.getCenter(i)};xr.prototype.empty=function(){return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."),this.isEmpty()};xr.prototype.isIntersectionBox=function(i){return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};xr.prototype.size=function(i){return console.warn("THREE.Box2: .size() has been renamed to .getSize()."),this.getSize(i)};Nt.prototype.center=function(i){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(i)};Nt.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Nt.prototype.isIntersectionBox=function(i){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};Nt.prototype.isIntersectionSphere=function(i){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(i)};Nt.prototype.size=function(i){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(i)};bi.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Lo.prototype.setFromMatrix=function(i){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(i)};ut.prototype.flattenToArrayOffset=function(i,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(i,e)};ut.prototype.multiplyVector3=function(i){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),i.applyMatrix3(this)};ut.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};ut.prototype.applyToBufferAttribute=function(i){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),i.applyMatrix3(this)};ut.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};ut.prototype.getInverse=function(i){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(i).invert()};ae.prototype.extractPosition=function(i){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(i)};ae.prototype.flattenToArrayOffset=function(i,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(i,e)};ae.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new b().setFromMatrixColumn(this,3)};ae.prototype.setRotationFromQuaternion=function(i){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(i)};ae.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};ae.prototype.multiplyVector3=function(i){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};ae.prototype.multiplyVector4=function(i){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};ae.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};ae.prototype.rotateAxis=function(i){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),i.transformDirection(this)};ae.prototype.crossVector=function(i){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};ae.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};ae.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};ae.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};ae.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};ae.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};ae.prototype.applyToBufferAttribute=function(i){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),i.applyMatrix4(this)};ae.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};ae.prototype.makeFrustum=function(i,e,t,n,r,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(i,e,n,t,r,s)};ae.prototype.getInverse=function(i){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(i).invert()};hn.prototype.isIntersectionLine=function(i){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(i)};rt.prototype.multiplyVector3=function(i){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),i.applyQuaternion(this)};rt.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};fr.prototype.isIntersectionBox=function(i){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(i)};fr.prototype.isIntersectionPlane=function(i){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(i)};fr.prototype.isIntersectionSphere=function(i){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(i)};nt.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};nt.prototype.barycoordFromPoint=function(i,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(i,e)};nt.prototype.midpoint=function(i){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(i)};nt.prototypenormal=function(i){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(i)};nt.prototype.plane=function(i){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(i)};nt.barycoordFromPoint=function(i,e,t,n,r){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),nt.getBarycoord(i,e,t,n,r)};nt.normal=function(i,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),nt.getNormal(i,e,t,n)};xs.prototype.extractAllPoints=function(i){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(i)};xs.prototype.extrude=function(i){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new Po(this,i)};xs.prototype.makeGeometry=function(i){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new Yx(this,i)};X.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};X.prototype.distanceToManhattan=function(i){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(i)};X.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};b.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};b.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};b.prototype.getPositionFromMatrix=function(i){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(i)};b.prototype.getScaleFromMatrix=function(i){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(i)};b.prototype.getColumnFromMatrix=function(i,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,i)};b.prototype.applyProjection=function(i){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(i)};b.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};b.prototype.distanceToManhattan=function(i){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(i)};b.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Ge.prototype.fromAttribute=function(i,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(i,e,t)};Ge.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Ne.prototype.getChildByName=function(i){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(i)};Ne.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};Ne.prototype.translate=function(i,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,i)};Ne.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};Ne.prototype.applyMatrix=function(i){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(i)};Object.defineProperties(Ne.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(i){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=i}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});Qe.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(Qe.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),gu},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});Tl.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};_t.prototype.setLens=function(i,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(i)};Object.defineProperties(gn.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(i){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=i}},shadowCameraLeft:{set:function(i){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=i}},shadowCameraRight:{set:function(i){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=i}},shadowCameraTop:{set:function(i){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=i}},shadowCameraBottom:{set:function(i){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=i}},shadowCameraNear:{set:function(i){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=i}},shadowCameraFar:{set:function(i){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=i}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(i){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=i}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(i){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=i}},shadowMapHeight:{set:function(i){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=i}}});Object.defineProperties(Ie.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===go},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(go)}}});Ie.prototype.setDynamic=function(i){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(i===!0?go:ns),this};Ie.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},Ie.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};De.prototype.addIndex=function(i){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(i)};De.prototype.addAttribute=function(i,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(i,new Ie(arguments[1],arguments[2]))):i==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(i,e)};De.prototype.addDrawCall=function(i,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(i,e)};De.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};De.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};De.prototype.removeAttribute=function(i){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(i)};De.prototype.applyMatrix=function(i){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(i)};Object.defineProperties(De.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});ti.prototype.setDynamic=function(i){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(i===!0?go:ns),this};ti.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Po.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};Po.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};Po.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};fs.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Object.defineProperties(lt.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new le}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(i){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=i===hu}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(i){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=i}}});Object.defineProperties(en.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(i){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=i}}});Ve.prototype.clearTarget=function(i,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(i),this.clear(e,t,n)};Ve.prototype.animate=function(i){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(i)};Ve.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};Ve.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};Ve.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};Ve.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};Ve.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};Ve.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};Ve.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};Ve.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};Ve.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};Ve.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};Ve.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};Ve.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};Ve.prototype.enableScissorTest=function(i){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(i)};Ve.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};Ve.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};Ve.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};Ve.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};Ve.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};Ve.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};Ve.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};Ve.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};Ve.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};Ve.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(Ve.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(i){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=i}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(i){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=i}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(i){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=i===!0?Dn:Tt}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(Uu.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(pn.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(i){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=i}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(i){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=i}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(i){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=i}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(i){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=i}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(i){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=i}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(i){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=i}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(i){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=i}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(i){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=i}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(i){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=i}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(i){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=i}}});Fy.prototype.load=function(i){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return new Py().load(i,function(n){e.setBuffer(n)}),this};Ml.prototype.updateCubeMap=function(i,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(i,e)};Ml.prototype.clear=function(i,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(i,e,t,n)};dr.crossOrigin=void 0;dr.loadTexture=function(i,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const r=new dy;r.setCrossOrigin(this.crossOrigin);const s=r.load(i,t,void 0,n);return e&&(s.mapping=e),s};dr.loadTextureCube=function(i,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const r=new uy;r.setCrossOrigin(this.crossOrigin);const s=r.load(i,t,void 0,n);return e&&(s.mapping=e),s};dr.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};dr.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cu);class i_{static computeTangents(e){e.computeTangents(),console.warn("THREE.BufferGeometryUtils: .computeTangents() has been removed. Use BufferGeometry.computeTangents() instead.")}static mergeBufferGeometries(e,t=!1){const n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),o={},a={},c=e[0].morphTargetsRelative,l=new De;let h=0;for(let d=0;d<e.length;++d){const u=e[d];let f=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.attributes[m]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(l.userData.mergedUserData=l.userData.mergedUserData||[],l.userData.mergedUserData.push(u.userData),t){let m;if(n)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,d),h+=m}}if(n){let d=0;const u=[];for(let f=0;f<e.length;++f){const m=e[f].index;for(let v=0;v<m.count;++v)u.push(m.getX(v)+d);d+=e[f].attributes.position.count}l.setIndex(u)}for(const d in o){const u=this.mergeBufferAttributes(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<u;++f){const m=[];for(let x=0;x<a[d].length;++x)m.push(a[d][x][f]);const v=this.mergeBufferAttributes(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(v)}}return l}static mergeBufferAttributes(e){let t,n,r,s=0;for(let c=0;c<e.length;++c){const l=e[c];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=l.itemSize),n!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=l.normalized),r!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;s+=l.array.length}const o=new t(s);let a=0;for(let c=0;c<e.length;++c)o.set(e[c].array,a),a+=e[c].array.length;return new Ie(o,n,r)}static interleaveAttributes(e){let t,n=0,r=0;for(let h=0,d=e.length;h<d;++h){const u=e[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;n+=u.array.length,r+=u.itemSize}const s=new ti(new t(n),r);let o=0;const a=[],c=["getX","getY","getZ","getW"],l=["setX","setY","setZ","setW"];for(let h=0,d=e.length;h<d;h++){const u=e[h],f=u.itemSize,m=u.count,v=new or(s,f,o,u.normalized);a.push(v),o+=f;for(let x=0;x<m;x++)for(let g=0;g<f;g++)v[l[g]](x,u[c[g]](x))}return a}static estimateBytesUsed(e){let t=0;for(const r in e.attributes){const s=e.getAttribute(r);t+=s.count*s.itemSize*s.array.BYTES_PER_ELEMENT}const n=e.getIndex();return t+=n?n.count*n.itemSize*n.array.BYTES_PER_ELEMENT:0,t}static mergeVertices(e,t=1e-4){t=Math.max(t,Number.EPSILON);const n={},r=e.getIndex(),s=e.getAttribute("position"),o=r?r.count:s.count;let a=0;const c=Object.keys(e.attributes),l={},h={},d=[],u=["getX","getY","getZ","getW"];for(let x=0,g=c.length;x<g;x++){const p=c[x];l[p]=[];const _=e.morphAttributes[p];_&&(h[p]=new Array(_.length).fill().map(()=>[]))}const f=Math.log10(1/t),m=Math.pow(10,f);for(let x=0;x<o;x++){const g=r?r.getX(x):x;let p="";for(let _=0,S=c.length;_<S;_++){const E=c[_],y=e.getAttribute(E),R=y.itemSize;for(let P=0;P<R;P++)p+=`${~~(y[u[P]](g)*m)},`}if(p in n)d.push(n[p]);else{for(let _=0,S=c.length;_<S;_++){const E=c[_],y=e.getAttribute(E),R=e.morphAttributes[E],P=y.itemSize,D=l[E],B=h[E];for(let H=0;H<P;H++){const O=u[H];if(D.push(y[O](g)),R)for(let A=0,I=R.length;A<I;A++)B[A].push(R[A][O](g))}}n[p]=a,d.push(a),a++}}const v=e.clone();for(let x=0,g=c.length;x<g;x++){const p=c[x],_=e.getAttribute(p),S=new _.array.constructor(l[p]),E=new Ie(S,_.itemSize,_.normalized);if(v.setAttribute(p,E),p in h)for(let y=0;y<h[p].length;y++){const R=e.morphAttributes[p][y],P=new R.array.constructor(h[p][y]),D=new Ie(P,R.itemSize,R.normalized);v.morphAttributes[p][y]=D}}return v.setIndex(d),v}static toTrianglesDrawMode(e,t){if(t===gu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Dc||t===Op){let n=e.getIndex();if(n===null){const a=[],c=e.getAttribute("position");if(c!==void 0){for(let l=0;l<c.count;l++)a.push(l);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const r=n.count-2,s=[];if(t===Dc)for(let a=1;a<=r;a++)s.push(n.getX(0)),s.push(n.getX(a)),s.push(n.getX(a+1));else for(let a=0;a<r;a++)a%2===0?(s.push(n.getX(a)),s.push(n.getX(a+1)),s.push(n.getX(a+2))):(s.push(n.getX(a+2)),s.push(n.getX(a+1)),s.push(n.getX(a)));s.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}static computeMorphedAttributes(e){if(e.geometry.isBufferGeometry!==!0)return console.error("THREE.BufferGeometryUtils: Geometry is not of type BufferGeometry."),null;const t=new b,n=new b,r=new b,s=new b,o=new b,a=new b,c=new b,l=new b,h=new b;function d(ne,pe,me,V,ze,Te,fe,ue,Me){t.fromBufferAttribute(me,Te),n.fromBufferAttribute(me,fe),r.fromBufferAttribute(me,ue);const Se=ne.morphTargetInfluences;if(pe.morphTargets&&V&&Se){c.set(0,0,0),l.set(0,0,0),h.set(0,0,0);for(let Ee=0,Z=V.length;Ee<Z;Ee++){const $=Se[Ee],K=V[Ee];$!==0&&(s.fromBufferAttribute(K,Te),o.fromBufferAttribute(K,fe),a.fromBufferAttribute(K,ue),ze?(c.addScaledVector(s,$),l.addScaledVector(o,$),h.addScaledVector(a,$)):(c.addScaledVector(s.sub(t),$),l.addScaledVector(o.sub(n),$),h.addScaledVector(a.sub(r),$)))}t.add(c),n.add(l),r.add(h)}ne.isSkinnedMesh&&(ne.boneTransform(Te,t),ne.boneTransform(fe,n),ne.boneTransform(ue,r)),Me[Te*3+0]=t.x,Me[Te*3+1]=t.y,Me[Te*3+2]=t.z,Me[fe*3+0]=n.x,Me[fe*3+1]=n.y,Me[fe*3+2]=n.z,Me[ue*3+0]=r.x,Me[ue*3+1]=r.y,Me[ue*3+2]=r.z}const u=e.geometry,f=e.material;let m,v,x;const g=u.index,p=u.attributes.position,_=u.morphAttributes.position,S=u.morphTargetsRelative,E=u.attributes.normal,y=u.morphAttributes.position,R=u.groups,P=u.drawRange;let D,B,H,O,A,I,F,L;const W=new Float32Array(p.count*p.itemSize),J=new Float32Array(E.count*E.itemSize);if(g!==null)if(Array.isArray(f))for(D=0,H=R.length;D<H;D++)for(A=R[D],I=f[A.materialIndex],F=Math.max(A.start,P.start),L=Math.min(A.start+A.count,P.start+P.count),B=F,O=L;B<O;B+=3)m=g.getX(B),v=g.getX(B+1),x=g.getX(B+2),d(e,I,p,_,S,m,v,x,W),d(e,I,E,y,S,m,v,x,J);else for(F=Math.max(0,P.start),L=Math.min(g.count,P.start+P.count),D=F,H=L;D<H;D+=3)m=g.getX(D),v=g.getX(D+1),x=g.getX(D+2),d(e,f,p,_,S,m,v,x,W),d(e,f,E,y,S,m,v,x,J);else if(p!==void 0)if(Array.isArray(f))for(D=0,H=R.length;D<H;D++)for(A=R[D],I=f[A.materialIndex],F=Math.max(A.start,P.start),L=Math.min(A.start+A.count,P.start+P.count),B=F,O=L;B<O;B+=3)m=B,v=B+1,x=B+2,d(e,I,p,_,S,m,v,x,W),d(e,I,E,y,S,m,v,x,J);else for(F=Math.max(0,P.start),L=Math.min(p.count,P.start+P.count),D=F,H=L;D<H;D+=3)m=D,v=D+1,x=D+2,d(e,f,p,_,S,m,v,x,W),d(e,f,E,y,S,m,v,x,J);const j=new We(W,3),oe=new We(J,3);return{positionAttribute:p,normalAttribute:E,morphedPositionAttribute:j,morphedNormalAttribute:oe}}}const He=Math.PI*2,lr=Math.PI*(3-Math.sqrt(5)),tn=[-1,1],z=(i=0,e=0,t=0)=>new b(i,e,t);function hd(i,e){const t=Math.sqrt(1-i*i);return z(t*Math.cos(e),i,t*Math.sin(e))}const Gt=(i,e,t)=>Math.max(e,Math.min(t,i)),Ae=(i,e,t)=>i+(e-i)*t,rn=i=>{const e=Gt(i,0,1);return e*e*(3-2*e)},ve=(i,e,t)=>rn((t-i)/(e-i)),dt=(i,e)=>Math.exp(-((i/e)**2)),Jt=(i,e)=>1-Math.exp(-e*i),ud=i=>Object.fromEntries(Object.entries(i).flatMap(([e,t])=>t?[[e,""]]:[])),r_=matchMedia("(prefers-reduced-motion: reduce)").matches,Xn=(i,e,t)=>[Ae(i[0],e[0],t),Ae(i[1],e[1],t),Ae(i[2],e[2],t)];function jt(i){const{h:e,s:t,l:n}=new le(i).getHSL({h:0,s:0,l:0});return{hue:e>.75?e-1:e,sat:t,light:n}}const _i=(i,e,t)=>({hue:Ae(i.hue,e.hue,t),sat:Ae(i.sat,e.sat,t),light:Ae(i.light,e.light,t)});function Vt(i){let e=i;const t=()=>(e=e*16807%2147483647,(e-1)/2147483646),n=(s,o)=>s+(o-s)*t();return{rnd:t,rr:n,dir:()=>hd(n(-1,1),t()*He),pick:s=>s[Math.floor(t()*s.length)]}}function Si(i,e,t,{closed:n=!1}={}){const r=n?e:e+1,s=new Float32Array((i+1)*r*3),o=new Float32Array((i+1)*r*2),a=[];for(let l=0;l<=i;l++)for(let h=0;h<r;h++){const d=l*r+h;t(l/i,h/e).toArray(s,d*3),o.set([l/i,h/e],d*2)}for(let l=0;l<i;l++)for(let h=0;h<e;h++){const d=l*r+h,u=l*r+(h+1)%r;a.push(d,d+r,u,d+r,u+r,u)}const c=new De;return c.setAttribute("position",new Ie(s,3)),n||c.setAttribute("uv",new Ie(o,2)),c.setIndex(a),c.computeVertexNormals(),n&&[0,i].forEach(l=>s_(c,l*r,r)),c}function s_(i,e,t){const{position:n,normal:r}=i.attributes,s=z().fromBufferAttribute(n,e),o=z();for(let a=e;a<e+t;a++){if(z().fromBufferAttribute(n,a).distanceTo(s)>1e-6)return;o.add(z().fromBufferAttribute(r,a))}o.normalize();for(let a=e;a<e+t;a++)r.setXYZ(a,o.x,o.y,o.z)}const It=(i,e,{rings:t=16,sides:n=14,section:r=()=>1}={})=>Si(t,n,(s,o)=>{const a=o*He,c=e(s)*r(a,s);return z(c*Math.cos(a),-c*Math.sin(a),s*i)},{closed:!0}),Zr=(i,e,t)=>It(i,e,t).rotateY(Math.PI/2);function Gl(i,e,{rings:t=32,sides:n=12,section:r=()=>1}={}){const{normals:s,binormals:o}=i.computeFrenetFrames(t,!1),a=i.getSpacedPoints(t);return Si(t,n,(c,l)=>{const h=Math.round(c*t),d=l*He,u=e(c)*r(d,c);return a[h].clone().addScaledVector(s[h],Math.cos(d)*u).addScaledVector(o[h],-Math.sin(d)*u)},{closed:!0})}const Mt=(i,e=.05,t=e)=>n=>{const r=n<e?1-n/e:n>1-t?1-(1-n)/t:0;return i(n)*Math.sqrt(Math.max(0,1-r*r))},$a=(i,e,t,n,r,s)=>({x:o,y:a,z:c})=>{const l=(o-i)/n,h=(a-e)/r,d=(c-t)/s,u=Math.hypot(l,h,d);return u*(u-1)/Math.max(Math.hypot(l/n,h/r,d/s),1e-6)};function o_(i,...e){return e.reduce((t,n)=>{const r=Gt(.5+.5*(n-t)/i,0,1);return n+(t-n)*r-i*r*(1-r)})}function dd(i,{centre:e,reach:t,rings:n,sides:r}){const s=z();return Si(n,r,(o,a)=>{const c=o*Math.PI,l=a*He,h=z(Math.sin(c)*Math.cos(l),Math.sin(c)*Math.sin(l),Math.cos(c));let d=t;for(let u=0;u<48;u++){const f=i(s.copy(e).addScaledVector(h,d));if(f<2e-4)break;d-=f*.8}return h.multiplyScalar(d).add(e)},{closed:!0})}function fd(i,e){const{position:t}=i.attributes,n=z();for(let r=0;r<t.count;r++)e(n.fromBufferAttribute(t,r)),t.setXYZ(r,n.x,n.y,n.z);return i.computeVertexNormals(),i}function Vl(i,e,{rnd:t},n=()=>!0){const{position:r,normal:s}=i.attributes,o=i.index,a=(u,f)=>z().fromBufferAttribute(u,o.getX(f)),c=new nt,l=[];let h=0;for(let u=0;u<o.count;u+=3)c.set(a(r,u),a(r,u+1),a(r,u+2)),l.push(h+=c.getArea());const d=[];for(let u=0;d.length<e&&u<e*20;u++){const f=t()*h;let m=0,v=l.length-1;for(;m<v;){const y=m+v>>1;l[y]<f?m=y+1:v=y}const x=Math.sqrt(t()),g=t(),p=[1-x,x*(1-g),x*g],_=y=>p.reduce((R,P,D)=>R.addScaledVector(a(y,m*3+D),P),z()),S=_(r),E=_(s).normalize();n(S,E)&&d.push({point:S,normal:E})}return d}const a_={hue:0,sat:0,light:.5,glow:0,rough:.5,coat:0,open:1,relief:1};function yr(i,e,t={}){const{position:n,normal:r}=i.attributes,s=new Uint8Array(n.count*4),o=new Uint8Array(n.count*4),a=z(),c=z(),l=h=>h.map(d=>Gt(d,0,1)*255);for(let h=0;h<n.count;h++){const d=typeof e=="function"?e(a.fromBufferAttribute(n,h),c.fromBufferAttribute(r,h)):e,u={...a_,...t,...d};s.set(l([(u.hue+.5)/2,u.sat,u.light,u.glow]),h*4),o.set(l([u.rough,u.coat,u.open,u.relief]),h*4)}return i.setAttribute("aColour",new Ie(s,4,!0)),i.setAttribute("aFinish",new Ie(o,4,!0)),i}const kl=i=>i_.mergeBufferGeometries(i);class ft{constructor(e={}){qo(this,"pieces",[]);this.base=e}add(e,t={},n){return yr(e,t,this.base),e.deleteAttribute("uv"),n instanceof ae?e.applyMatrix4(n):n&&e.translate(n.x,n.y,n.z),this.pieces.push(e),this}geometry(){return kl(this.pieces)}build(e,t){return ys(this.geometry(),t,e)}}function ys(i,e,t){const n=new Qe(i,e);return n.castShadow=n.receiveShadow=!0,t.add(n),n}function wt(i,e=z()){const t=new Ji;return t.position.copy(e),i.add(t),t}const vn=(i,e=i,t=i,n=16,r=20)=>dd($a(0,0,0,i,e,t),{centre:z(),reach:Math.max(i,e,t)*1.01,rings:n,sides:r}),cr=(i,e)=>new ae().compose(i,new rt().setFromUnitVectors(z(0,0,1),e.clone().normalize()),z(1,1,1));function _r(i,e,t,n,r){const s=new Vu(i,e,t.length);return t.forEach((o,a)=>s.setMatrixAt(a,o)),r==null||r.forEach((o,a)=>s.setColorAt(a,o)),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,n.add(s),s}const Wl=["lowest","low","medium","high","ultra"],l_=Wl.indexOf("medium"),pd=Wl.indexOf("high"),md=[{pixels:5e5,hair:.25,shadow:1024,glow:!1},{pixels:9e5,hair:.4,shadow:1024,glow:!1},{pixels:15e5,hair:.65,shadow:1024,glow:!0},{pixels:2e6,hair:1,shadow:1536,glow:!0},{pixels:32e5,hair:1,shadow:2048,glow:!0}],c_=2500,h_=1500,u_=250,d_=1e3/48,f_=1e3/56;function p_(){const{deviceMemory:i=8}=navigator;return i<=4||navigator.hardwareConcurrency<=4||matchMedia("(pointer: coarse)").matches?l_:pd}const Qa=Wl.indexOf(new URLSearchParams(location.search).get("quality")??"");let Yn=Qa>=0?Qa:p_();const gd=[];function zo(i){gd.push(i),i(md[Yn])}function Ra(i){Yn=i,gd.forEach(e=>e(md[Yn]))}let vd=Qa<0,Hh=c_,Qs=0,Pa=0,Ks=0,eo=0,Gh=6,Fr=null;function m_(i){if(!(!vd||i>u_)){if(Hh>0){Hh-=i;return}Qs+=i,Pa++,!(Qs<h_)&&(g_(Qs/Pa),Qs=Pa=0)}}function g_(i){Ks=i>d_?Ks+1:0,eo=i<f_?eo+1:0,Ks>=2?(Ks=0,Yn>0?(Fr??(Fr={level:Yn,ms:i}),Gh*=2,Ra(Yn-1)):Fr&&i>Fr.ms*.9&&(vd=!1,Ra(Fr.level))):eo>=Gh&&Yn<pd&&(eo=0,Fr=null,Ra(Yn+1))}const wi=document.getElementById("c"),at=new Ve({canvas:wi,depth:!1,stencil:!1,powerPreference:"high-performance"});at.outputEncoding=Dn;at.toneMapping=fu;at.toneMappingExposure=1.15;at.shadowMap.enabled=!0;at.shadowMap.type=fl;const v_=Math.min(4,at.capabilities.getMaxAnisotropy()),sn=new fs,yo={color:new le(1313828),density:.034};sn.fog=new Co(yo.color.getHex(),yo.density);const mi=new _t(44,1,.05,200),hr={value:0},ql={value:.001},x_=2;let xd=1/0;function yd(){const i=Math.sqrt(xd/(innerWidth*innerHeight));at.setPixelRatio(Math.min(devicePixelRatio,x_,i)),at.setSize(innerWidth,innerHeight),mi.fov=innerWidth<480?58:innerWidth<768?50:44,mi.aspect=innerWidth/innerHeight,mi.updateProjectionMatrix(),ql.value=2*Math.tan(mi.fov*Math.PI/360)/at.domElement.height}zo(i=>{xd=i.pixels,yd()});const Xl=.05,Bo=`
vec3 hueColour(float h, float s, float l) {
  vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return pow(clamp(l + s * (rgb - 0.5) * (1.0 - abs(2.0 * l - 1.0)), 0.0, 1.0), vec3(2.2));
}
`,y_=`
${Bo}
attribute vec4 aColour;
attribute vec4 aFinish;
varying vec3 vShape;
varying vec3 vShapeNormal;
varying vec4 vColour;
varying vec4 vFinish;
`,__=`#include <begin_vertex>
  vShape = position;
  vShapeNormal = objectNormal;
  vColour = vec4(aColour.x * 2.0 - 0.5, aColour.yzw);
#ifndef DRIFT
  vColour.rgb = hueColour(vColour.x, vColour.y, vColour.z);
#endif
  vFinish = aFinish;
`,w_=`
${Bo}
uniform float uTime;
varying vec3 vShape;
varying vec3 vShapeNormal;
varying vec4 vColour;
varying vec4 vFinish;
#ifdef RELIEF
  uniform sampler2D uRelief;
  uniform vec2 uReliefScale;
#endif
#ifdef BALL
  uniform sampler2D uBall;
#endif
#if defined(RELIEF) || defined(BALL)
  uniform mat3 normalMatrix;
#endif
`,M_=`
  float open = vFinish.z;
  float mottle = 0.5;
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
    normal = normalize(normalMatrix * (n + slope * uReliefScale.y * relief));
  #ifdef DOUBLE_SIDED
    normal *= float(gl_FrontFacing) * 2.0 - 1.0;
  #endif
    vec2 extra = w.x * rx.ba + w.y * ry.ba + w.z * rz.ba;
    open *= mix(1.0, 0.35 + 0.65 * smoothstep(0.1, 0.7, extra.x), relief);
    mottle = mix(0.5, extra.y, relief);
  }
#endif
#ifdef BALL
  {
    vec4 r = texture2D(uBall, vUv);
    normal = normalize(normalMatrix * (r.xyz * 2.0 - 1.0));
    open *= r.a;
  }
#endif
  vec3 own = vColour.rgb;
#ifdef DRIFT
  {
    float facing = saturate(abs(dot(normal, normalize(vViewPosition))));
    float hue = uTime * ${Xl} + vColour.x + (mottle - 0.5) * 0.1 + (1.0 - facing) * 0.4 * vColour.a;
    float light = vColour.z;
  #ifdef PUPIL
    light *= 1.0 - 0.75 * smoothstep(0.85, 0.985, dot(geometryNormal, normalize(vViewPosition)));
  #endif
    own = hueColour(hue, vColour.y, light);
    metalnessFactor = 0.55 * vColour.a;
    totalEmissiveRadiance += own * 0.1 * vColour.a * open * pow(1.0 - facing, 1.5);
  }
#endif
  diffuseColor.rgb *= own * (0.4 + 0.6 * open) * (0.6 + 0.8 * mottle);
  roughnessFactor = clamp(roughnessFactor + (mottle - 0.5) * 0.25 + (1.0 - open) * 0.2, 0.04, 1.0);`,b_=`
#define LACQUER_BLUR 6.0
  reflectedLight.directDiffuse *= 0.4 + 0.6 * open;
  reflectedLight.indirectDiffuse *= open;
  reflectedLight.indirectSpecular *= open;
#if defined(ENVMAP_TYPE_CUBE_UV) && !defined(MATTE)
  if (vFinish.y > 0.0) {
    vec3 smoothNormal = normalize(mix(geometryNormal, normal, 0.35));
    vec3 bounce = inverseTransformDirection(reflect(-geometry.viewDir, smoothNormal), viewMatrix);
    float grazing = pow(1.0 - saturate(dot(smoothNormal, geometry.viewDir)), 5.0);
    reflectedLight.indirectSpecular +=
      vFinish.y * open * (0.04 + 0.5 * grazing) * bilinearCubeUV(envMap, bounce, LACQUER_BLUR) * envMapIntensity;
  }
#endif
#ifndef DRIFT
  if (vColour.a > 0.0) {
    // Light that entered on the far side: wraps past the terminator, and shines through towards the viewer.
    vec3 deep = diffuseColor.rgb * sqrt(diffuseColor.rgb);
    vec3 toKey = directionalLights[0].direction;
    float lit = dot(normal, toKey);
    float wrap = saturate((lit + 0.7) / 1.7) - saturate(lit);
    float through = pow(saturate(-dot(geometry.viewDir, toKey)), 3.0);
    reflectedLight.directDiffuse += vColour.a * open * deep * directionalLights[0].color * (0.7 * wrap + 0.6 * through);
  }
#endif`,S_=`
  iblIrradiance += PI * mix(vec3(0.05, 0.035, 0.07), vec3(0.2, 0.22, 0.3), 0.5 + 0.5 * inverseTransformDirection(normal, viewMatrix).y);`;function on(i={}){var n,r,s;const e=new ms({metalness:0,envMapIntensity:i.env??1,side:i.side??us,map:i.map??i.ball??null,normalMap:i.mapRelief??null,skinning:!!i.skinning});Object.assign(e.defines,ud({RELIEF:i.relief,BALL:i.ball,MATTE:i.matte,DRIFT:i.drift,PUPIL:i.pupil}));const t={uTime:hr,uBall:{value:i.ball??null},uRelief:{value:((n=i.relief)==null?void 0:n.texture)??null},uReliefScale:{value:new X((r=i.relief)==null?void 0:r.scale,(s=i.relief)==null?void 0:s.strength)}};return e.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=y_+o.vertexShader.replace("#include <begin_vertex>",__),o.fragmentShader=w_+o.fragmentShader.replace("#include <map_fragment>",i.map?"#include <map_fragment>":"").replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>"+M_).replace("#include <lights_fragment_maps>",i.matte?S_:"#include <lights_fragment_maps>").replace("#include <aomap_fragment>",b_)},e.customProgramCacheKey=()=>`surface ${!!i.map}`,e}function E_(i,e,t){let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t+1,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const Ka=(i,e,t)=>Float32Array.from({length:i*e},(n,r)=>E_(r%i,Math.floor(r/i),t));function T_(i,e,t){const n=Ka(i,e,t);return(r,s)=>{const o=(r-Math.floor(r))*i,a=(s-Math.floor(s))*e,c=Math.min(i-1,o|0),l=Math.min(e-1,a|0),h=o-c,d=a-l,u=h*h*(3-2*h),f=d*d*(3-2*d),m=c+1===i?0:c+1,v=l*i,x=(l+1===e?0:l+1)*i,g=n[v+c]+(n[v+m]-n[v+c])*u,p=n[x+c]+(n[x+m]-n[x+c])*u;return g+(p-g)*f}}function Kt(i,e,t,n=0){const r=Array.from({length:t},(o,a)=>T_(i<<a,e<<a,n+a)),s=2-2**(1-t);return(o,a)=>{let c=0,l=1;for(const h of r)c+=l*h(o,a),l*=.5;return c/s}}const to=.15,Vh=.7;function as(i,e,t=0){const n=Ka(i,e,t),r=Ka(i,e,t+57);let s=0,o=0;const a=(l,h,d,u)=>{const f=(u+e)%e*i+(d+i)%i,m=d+to+Vh*n[f]-l,v=u+to+Vh*r[f]-h,x=m*m+v*v;x<s?(o=s,s=x):x<o&&(o=x)},c=(l,h,d)=>{const u=(l-Math.floor(l))*i,f=(h-Math.floor(h))*e,m=u|0,v=f|0;s=o=81,a(u,f,m,v);for(let x=-1;x<=1;x++){const g=x===0?0:to+(x<0?f-v:v+1-f);for(let p=-1;p<=1;p++){if(p===0&&x===0)continue;const _=p===0?0:to+(p<0?u-m:m+1-u);_*_+g*g<(d?o:s)&&a(u,f,m+p,v+x)}}};return{near:(l,h)=>(c(l,h,!1),Math.sqrt(s)),border:(l,h)=>(c(l,h,!0),Math.sqrt(o)-Math.sqrt(s))}}function wr(i,e,t){const n=new Uint8Array(i*e*4);for(let s=0,o=0;s<e;s++)for(let a=0;a<i;a++,o++){const c=t((a+.5)/i,(s+.5)/e,o);for(let l=0;l<4;l++)n[o*4+l]=Gt(c[l],0,1)*255+.5}const r=new bl(n,i,e,Dt);return r.wrapS=r.wrapT=es,r.minFilter=To,r.magFilter=Pt,r.generateMipmaps=!0,r.anisotropy=v_,r.needsUpdate=!0,r}function ls(i,e,t){const n=new Float32Array(i*e);for(let r=0,s=0;r<e;r++)for(let o=0;o<i;o++,s++)n[s]=t((o+.5)/i,(r+.5)/e,s);return n}function _s(i,e,t,n,r,s=()=>1){return wr(e,t,(o,a,c)=>{const l=c%e,h=c-l,d=(i[h+(l+1)%e]-i[h+(l+e-1)%e])*n,u=(i[(c+e)%i.length]-i[(c-e+i.length)%i.length])*n,f=1/Math.hypot(d,u,1);return[.5-d*f*.5,.5-u*f*.5,r?r(c):.5+f*.5,s(o,a)]})}function cs(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{willReadFrequently:!0})}function _d(i,e,t){const r=Kt(4,4,3,t),s=ls(512,512,i);return _s(s,512,512,e,o=>s[o],r)}function Yl(i){let e;return()=>e??(e=i())}const A_=Yl(()=>{const i=Kt(40,4,3,17),e=Kt(96,6,2,31),t=as(22,9,12);return _d((n,r)=>.6*i(n,r)+.4*e(n,r)+.25*ve(.2,.08,t.near(n,r)),2,33)}),L_=Yl(()=>{const i=as(24,24,3),e=Kt(32,32,2,5);return _d((t,n)=>.5*rn(i.border(t,n)/.3)+.3*e(t,n),1.6,9)}),el={along:26,across:40},tl=4,wd=Yl(()=>{const{along:e,across:t}=el,n=f=>{const m=Kt(e,t,1,f);return(v,x)=>m((v%e+e)%e/e,(x%t+t)%t/t)},[r,s,o,a]=[201,202,203,204].map(n),c=new Float32Array(1024*1024),l=new Int16Array(1024*1024*2);for(let f=0,m=0;f<1024;f++)for(let v=0;v<1024;v++,m++){const x=(v+.5)/1024*e,g=(f+.5)/1024*t;for(let p=2;p>=0;p--){const _=Math.floor(x)-p,S=(_&1)*.5,E=Math.floor(g-S),y=(g-S-E)*2-1,R=1.45+.35*a(_,E),P=(x-_)/R,D=1-.3*Math.abs(y)**2.6-.04*Math.abs(Math.sin(y*4.7));if(P>D&&p>0)continue;const B=.035*Math.cos(y*26);c[m]=.28+.6*Math.min(P,1)-.22*y*y+B,l.set([_,E],m*2);break}}const h=f=>[l[f*2]+.95,l[f*2+1]+(l[f*2]&1)*.5+.5],d=_s(c,1024,1024,2.6,f=>c[f],(f,m)=>{const v=Math.floor(m*1024)*1024+Math.floor(f*1024);return r(l[v*2],l[v*2+1])}),u=wr(1024,1024,(f,m,v)=>{const[x,g]=h(v),[p,_]=[l[v*2],l[v*2+1]];return[(x-f*e)/tl+.5,(g-m*t)/tl+.5,s(p,_),o(p,_)]});return{shape:d,place:u}});function C_(){const t=Kt(4,34,3,41),n=Kt(10,90,2,43),r=as(200,60,47),s=Kt(5,3,3,53),o=h=>dt(h-.34,.035)+dt(h-.66,.035),a=(h,d)=>{const u=(d+.012*(t(h,d)-.5))*15;return dt(u-Math.round(u),.13)*(.6+.4*t(h,d))},c=ls(1024,256,(h,d)=>.7*n(h,d)+.9*t(h,d)-2.2*o(d)-.7*a(h,d)+.35*rn(1-r.near(h,d))),l=wr(1024,256,(h,d)=>{let u=Xn([.36,.05,.22],[.72,.19,.5],ve(0,.3,h));return u=Xn(u,[.86,.42,.68],ve(.35,1,h)*.75),u=Xn(u,[.93,.6,.8],.45*ve(.45,.75,s(h,d))+.25*(t(h,d)-.4)),u=Xn(u,[.45,.07,.3],.55*a(h,d)+.4*o(d)),u=Xn(u,[.62,.34,.3],.6*ve(.97,1,h)),[...u,1]});return l.encoding=Dn,{colour:l,relief:_s(c,1024,256,1.1)}}function R_(){const t=d=>dt(d,.022),n=(d,u)=>{const f=(d-.28*Math.abs(u)**1.15)*9;return dt(f-Math.round(f),.04)*ve(1,.75,Math.abs(u))},r=as(70,36,4),s=Kt(7,5,4,23),o=Kt(30,16,2,7),a=as(9,5,77),c=ls(1024,512,(d,u)=>1-rn(r.border(d,u)/.22)),l=ls(1024,512,(d,u,f)=>{const m=u*2-1;return-1.2*t(m)-.8*n(d,m)-.22*c[f]+.2*o(d,u)}),h=wr(1024,512,(d,u,f)=>{const m=u*2-1,v=Math.max(t(m),.75*n(d,m),.3*c[f]),x=s(d,u);let g=Xn([.12,.25,.11],[.27,.45,.17],Gt(x*1.4-.2,0,1));g=Xn(g,[.58,.74,.42],v*.75);const p=a.near(d,u),_=ve(.2,.12,p)*ve(.52,.6,x)*ve(.12,.2,Math.abs(m)),S=Math.max(ve(.3,.17,p)*ve(.48,.58,x),ve(.93,1,Math.abs(m))*.5,ve(.95,1,d));return g=Xn(g,[.4,.25,.13],S*.8),[...g,1-_]});return h.encoding=Dn,{colour:h,relief:_s(l,1024,512,1.6)}}const ot=1024,nr=512,Md=Array.from({length:ot},(i,e)=>(e+.5)/ot*He),P_=Md.map(Math.cos),I_=Md.map(Math.sin),D_=(i,e)=>{const t=Math.PI*(1-e),n=i*He;return z(-Math.cos(n)*Math.sin(t),Math.cos(t),Math.sin(n)*Math.sin(t))};function F_(i,e,t){const n=Math.acos(Gt(i.y,-1,1)),r=Math.atan2(i.z,-i.x),s=Math.cos(e),o=l=>(1-l/Math.PI)*nr-.5,a=Math.max(0,Math.floor(o(n+e))),c=Math.min(nr-1,Math.ceil(o(n-e)));for(let l=a;l<=c;l++){const h=Math.PI*(1-(l+.5)/nr),d=Math.sin(h),u=Math.cos(h),f=Math.min(ot/2,Math.ceil(e*1.2/Math.max(d,.001)/He*ot)+1),m=Math.floor(r/He*ot);for(let v=-f;v<f;v++){const x=(m+v+ot*2)%ot,g=(I_[x]*i.z-P_[x]*i.x)*d+u*i.y;g>s&&t(l*ot+x,Math.acos(Math.min(g,1)))}}}function N_(i,e){const t=z(),n=z();return wr(ot,nr,(r,s,o)=>{const a=o%ot,c=o-a,l=Math.min(i.length-ot,c+ot)+a,h=Math.max(0,c-ot)+a,d=D_(r,s),u=Math.max(Math.sin(Math.PI*(1-s)),.02),f=r*He;t.set(Math.sin(f),0,Math.cos(f)),n.crossVectors(t,d);const m=(i[c+(a+1)%ot]-i[c+(a+ot-1)%ot])*ot/(2*He*u),v=(i[l]-i[h])*nr/(2*Math.PI);return n.y<0&&n.negate(),d.addScaledVector(t,-m).addScaledVector(n,-v).normalize(),[d.x*.5+.5,d.y*.5+.5,d.z*.5+.5,e(o)]})}function z_(i=20){const e=new Float32Array(ot*nr).fill(9),t=e.slice(),n=new Xx(1,i-1).attributes.position,r=new Map;for(let c=0;c<n.count;c++){const l=z().fromBufferAttribute(n,c).normalize();r.set([l.x,l.y,l.z].map(h=>Math.round(h*1e3)).join(),l)}const s=1.2/i;r.forEach(c=>F_(c,s*1.25,(l,h)=>{h<e[l]?(t[l]=e[l],e[l]=h):h<t[l]&&(t[l]=h)}));const o=c=>rn((t[c]-e[c])/(s*.35)),a=e.map((c,l)=>s*(.1*o(l)-.14*(c/s)**2));return N_(a,c=>.35+.65*o(c))}const gt=wt(sn);gt.scale.setScalar(.7);const ei=wt(gt),bd=wt(ei);bd.scale.x=-1;const jl=[ei,bd],Pn=wt(ei,z(0,.16,.84)),mn=on({drift:!0,relief:{texture:wd().shape,scale:-1.7,strength:-.5},env:1.1}),Sd=on({drift:!0,relief:{texture:L_(),scale:6,strength:.4},env:1.1}),Mr={drift:!0,curl:.22,rootShade:.25,coat:.72,shine:.2,sway:.1,thinFrom:1.8},{rnd:Wn,rr:yt,pick:Ia}=Vt(4021),yi=[{from:z(4,8,6),colour:new le(1,.94,.86),power:1.5},{from:z(-6,3,-4),colour:new le(.2,.75,1),power:.8},{from:z(6,.5,-4),colour:new le(1,.22,.65),power:.6}];function B_(){const t=cs(1024,512),n=t.createLinearGradient(0,0,0,512);[[0,"#2c2358"],[.28,"#1e1540"],[.48,"#140f2a"],[.62,"#0c0a18"],[1,"#05040a"]].forEach(([s,o])=>n.addColorStop(s,o)),t.fillStyle=n,t.fillRect(0,0,1024,512);const r=(s,o,a,c,l,h,d=1)=>[s,s-1024,s+1024].forEach(u=>{if(u+a<0||u-a>1024)return;const f=t.createRadialGradient(0,0,0,0,0,a);f.addColorStop(0,c),f.addColorStop(h,c),f.addColorStop(1,"rgba(0,0,0,0)"),t.save(),t.translate(u,o),t.scale(1,d),t.globalAlpha=l,t.fillStyle=f,t.fillRect(-a,-a,a*2,a*2),t.restore()});t.globalCompositeOperation="lighter";for(let s=0;s<60;s++)r(Wn()*1024,yt(.3,.8)*512,yt(40,130),Ia(["#0e3a30","#123a4a","#2c1a52","#3a1444","#17401f"]),yt(.12,.3),0);for(let s=0;s<14;s++)r(Wn()*1024,yt(.1,.35)*512,yt(90,190),Ia(["#3a2a80","#1c3f78","#5a1f68"]),yt(.15,.3),0);for(let s=0;s<34;s++){const[o,a,c]=[Wn()*1024,yt(.5,.68)*512,yt(5,13)],l=yt(.2,.42);for(let h=0;h<9;h++)r(o+h*.4,a+c*(1+h*.7),c*.3,"#1d4a2c",l*.4,0);r(o,a+c*.35,c*1.35,"#a02c74",l,.1,.75),r(o,a-c*.4,c*.75,"#c8601c",l,.3,.7)}for(let s=0;s<340;s++)r(Wn()*1024,(.12+.6*Wn())*512,yt(1.5,8),Ia(["#5a8fd8","#9a6ae0","#d86ab0","#58c0b0","#d8a860"]),.35*Wn()**2,.75);return t.canvas}const Uo=new qu(B_());Uo.encoding=Dn;Uo.wrapS=es;const Ed=new Pl(60,48,32),Zl=new Qe(Ed,new en({side:tt,depthWrite:!1,uniforms:{map:{value:Uo}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0);
      }`,fragmentShader:`
      uniform sampler2D map;
      varying vec2 vUv;
      vec3 tap(float x, float y) { return texture2D(map, vUv + vec2(x, y) / vec2(1024.0, 512.0)).rgb; }
      void main() {
        float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        gl_FragColor = vec4(0.25 * (tap(-0.5, -0.5) + tap(0.5, -0.5) + tap(-0.5, 0.5) + tap(0.5, 0.5)) + (noise - 0.5) / 255.0, 1.0);
      }`}));Zl.frustumCulled=!1;Zl.renderOrder=100;sn.add(Zl);function U_(){const i=new fs;i.add(new Qe(Ed,new is({map:Uo,side:tt,color:new le(2.4,2.4,2.4)})));const e=(a,c,l,h,d)=>{const u=new Qe(new Sl(c,l),new is({color:h.clone().multiplyScalar(d),side:In}));u.position.copy(a),u.lookAt(0,0,0),i.add(u)},[t,n,r]=yi;e(z(8,15,11),9,6,t.colour,7),e(z(-13,9,9),4,13,new le(.75,.85,1),2.6),e(z(-15,6,-10),6,14,n.colour,4.5),e(z(15,1,-9),6,11,r.colour,3.5),e(z(0,19,-8),16,4,new le(.75,.8,1),3.2),e(z(0,-16,4),16,16,new le(.5,.25,.8),.7);const s=new Ky(at),{texture:o}=s.fromScene(i,.02,.1,100);return s.dispose(),o}sn.environment=U_();const[nl]=yi,Fn=new rd(nl.colour,nl.power);Fn.position.copy(nl.from);sn.add(Fn);Fn.castShadow=!0;Object.assign(Fn.shadow.camera,{left:-4.6,right:4.6,top:4,bottom:-4,near:1,far:22});Fn.shadow.bias=-6e-4;Fn.shadow.normalBias=.02;Fn.shadow.radius=2.5;const _o=Fn.shadow;zo(i=>{var e;Fn.shadow.mapSize.set(i.shadow,i.shadow),(e=_o.map)==null||e.dispose(),_o.map=null});const kh={value:null},Wh={uniforms:{uShadowMap:kh,uShadowMatrix:{value:_o.matrix}},refresh:()=>{var i;return kh.value=((i=_o.map)==null?void 0:i.texture)??null}};function O_(i){const e=new Float32Array(i*4),t=new Float32Array(i*3);for(let s=0;s<i;s++)t.set([yt(-8,8),yt(-5,5),yt(-8,8)],s*3),e.set([Wn()*He,yt(.4,1.4),yt(.006,.018),Wn()],s*4);const n=new De;n.setAttribute("position",new Ie(t,3)),n.setAttribute("seed",new Ie(e,4));const r=new Wu(n,new en({transparent:!0,depthWrite:!1,blending:co,uniforms:{uTime:hr,uPixel:ql},vertexShader:`
        attribute vec4 seed;
        uniform float uTime, uPixel;
        varying vec4 vTint;
        void main() {
          float t = uTime * 0.12 * seed.y;
          vec3 p = position + vec3(sin(t + seed.x), 0.6 * sin(t * 0.7 + seed.x * 2.0), cos(t * 0.8 + seed.x)) * 0.8;
          vec4 view = modelViewMatrix * vec4(p, 1.0);
          float near = smoothstep(0.6, 1.8, -view.z);
          float blur = abs(-view.z - 8.0) * 0.005;
          float size = seed.z + blur;
          float twinkle = 0.6 + 0.4 * sin(uTime * seed.y * 1.6 + seed.x);
          vTint = vec4(mix(vec3(1.0, 0.86, 0.6), vec3(1.0, 0.6, 0.9), step(0.6, seed.w)), near * twinkle * 0.55 * min(1.0, 0.02 / size));
          gl_PointSize = clamp(2.0 * size / (-view.z * uPixel), 1.5, 64.0);
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        varying vec4 vTint;
        void main() {
          float r = length(gl_PointCoord - 0.5) * 2.0;
          gl_FragColor = vec4(vTint.rgb, vTint.a * smoothstep(1.0, 0.35, r));
        }`}));r.frustumCulled=!1,r.renderOrder=10,sn.add(r)}O_(260);const H_=i=>({uBend:{value:0},uTwist:{value:0},uSpan:{value:i}}),Td=`
uniform float uBend, uTwist, uSpan;
float flexLift(vec3 p) {
  float out01 = max(p.x, 0.0) / uSpan;
  return uBend * out01 * out01 * uSpan + uTwist * p.z * out01;
}
vec3 flexNormal(vec3 p, vec3 n) {
  float out01 = max(p.x, 0.0) / uSpan;
  return normalize(n - n.y * vec3(2.0 * uBend * out01 + uTwist * p.z / uSpan, 0.0, uTwist * out01));
}
`,{rr:no,dir:G_,rnd:qh}=Vt(90210),V_=.22;function k_(i){const e=[],t=[];for(let r=0;r<i;r++)e.push(-1,r/i,0,1,r/i,0);e.push(0,1,0);const n=i*2;for(let r=0;r<i-1;r++){const s=r*2;t.push(s,s+1,s+2,s+1,s+3,s+2)}return t.push(n-2,n-1,n),{position:new We(e,3),index:t}}const W_={uToLight:{value:yi.map(i=>i.from.clone().normalize())},uLightColour:{value:yi.map(i=>i.colour.clone().multiplyScalar(i.power))}},q_=`
${Bo}
#ifdef FLEX
${Td}
#endif
attribute vec3 aRoot;
attribute vec3 aDir;
attribute vec3 aCurl;
attribute vec2 aStrand; // radius, phase
uniform float uTime, uSway, uTaper, uWiden;
vec3 strandAt(float t) {
  vec3 drift = aCurl * sin(uTime * 1.7 + aStrand.y) + aCurl.yzx * cos(uTime * 1.1 + aStrand.y * 2.0);
  vec3 p = aRoot + aDir * t + (aCurl + drift * uSway) * t * t;
#ifdef FLEX
  p.y += flexLift(p);
#endif
  return p;
}
float strandRadius(float t) { return aStrand.x * uWiden * (1.0 - uTaper * pow(t, 1.6)); }
attribute vec3 aOut;
attribute vec3 aColour;
uniform float uPixel;
uniform mat4 uShadowMatrix;
uniform sampler2D uShadowMap;
varying vec3 vTangent, vAcross, vView, vOut, vColour;
varying float vFog, vSide, vAlong, vFade, vMoon;
#include <packing>
float moonAt(vec3 world) {
  vec4 s = uShadowMatrix * vec4(world, 1.0);
  if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
  float lit = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i < 2 ? -1.0 : 1.0, i == 0 || i == 2 ? -1.0 : 1.0) * 0.0009;
    lit += step(s.z - 0.0012, unpackRGBAToDepth(texture2D(uShadowMap, s.xy + o)));
  }
  return 0.25 * lit;
}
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
  float hue = aColour.x * 2.0 - 0.5;
#ifdef DRIFT
  hue += uTime * ${Xl} + 0.1 * t;
#endif
  vColour = hueColour(hue, aColour.y, aColour.z);
  vFog = -view.z;
#ifdef RECEIVE
  vMoon = moonAt((modelMatrix * vec4(p + aOut * 0.06, 1.0)).xyz);
#else
  vMoon = 1.0;
#endif
  gl_Position = projectionMatrix * view;
}`,X_=`
#include <common>
uniform float uRootShade, uCoat, uShine, uFogDensity;
uniform vec3 uToLight[${yi.length}];
uniform vec3 uLightColour[${yi.length}];
uniform vec3 uFogColour;
varying vec3 vTangent, vAcross, vView, vOut, vColour;
varying float vFog, vSide, vAlong, vFade, vMoon;
void main() {
  vec3 T = normalize(vTangent);
  vec3 V = normalize(vView);
  vec3 N = normalize(vAcross * vSide + V * sqrt(max(0.0, 1.0 - vSide * vSide)));
  vec3 O = normalize(vOut);
  float deep = mix(uRootShade, 1.0, smoothstep(0.0, 0.75, vAlong));
  vec3 colour = vColour * (0.8 + 0.35 * vAlong);
  float up = inverseTransformDirection(normalize(mix(N, O, uCoat)), viewMatrix).y;
  vec3 lit = colour * mix(vec3(0.15, 0.1, 0.17), vec3(0.34, 0.36, 0.46), 0.5 + 0.5 * up);
  for (int i = 0; i < ${yi.length}; i++) {
    vec3 L = normalize((viewMatrix * vec4(uToLight[i], 0.0)).xyz);
    float TL = dot(T, L);
    float across = sqrt(max(0.0, 1.0 - TL * TL));
    // The coat turns away from the light as a whole, softly, because light filters between strands.
    float faces = mix(0.35 + 0.65 * max(0.0, dot(N, L)), smoothstep(-0.45, 0.85, dot(O, L)), uCoat);
    vec3 H = normalize(L + V);
    float TH = dot(T, H) + 0.08;
    float sheen = pow(max(0.0, 1.0 - TH * TH), 48.0) * across * faces;
    float through = pow(max(0.0, -dot(V, L)), 3.0) * vAlong;
    float moon = i == 0 ? vMoon : 1.0;
    lit += uLightColour[i] * moon * (colour * (0.6 * across * faces + 0.45 * through) + (uShine * (0.35 + 0.65 * colour)) * sheen);
  }
  gl_FragColor = vec4(lit * deep, vFade);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogColour, 1.0 - exp(-uFogDensity * uFogDensity * vFog * vFog));
}`;function xn(i,e,t={}){const{curl:n=.18,droop:r=0,sway:s=.12,taper:o=.93,segments:a=4,thinFrom:c=6}=t,l=e.length,h=e.map(A=>({hair:A,key:qh()})).sort((A,I)=>A.key-I.key),d=new Float32Array(l*3),u=new Float32Array(l*3),f=new Float32Array(l*3),m=new Float32Array(l*2),v=new Int8Array(l*4),x=new Uint8Array(l*4),g=new Nt;let p=0;h.forEach(({hair:A},I)=>{const F=A.dir.clone().setLength(A.length),L=z().crossVectors(F,G_()).setLength(A.length*n*no(.3,1));L.y-=A.length*r*no(.5,1);const{hue:W,sat:J,light:j}=A.colour;A.root.toArray(d,I*3),F.toArray(u,I*3),L.toArray(f,I*3),m.set([A.radius*no(.75,1.2),qh()*6.28],I*2),v.set(A.out.clone().normalize().multiplyScalar(127).toArray(),I*4),x.set([(W+.5)/2,J,j*no(.82,1.12)].map(oe=>Gt(oe,0,1)*255),I*4),g.expandByPoint(A.root),p=Math.max(p,A.length)});const{position:_,index:S}=k_(a),E=new od;E.setIndex(S),E.setAttribute("position",_),E.setAttribute("aRoot",new hi(d,3)),E.setAttribute("aDir",new hi(u,3)),E.setAttribute("aCurl",new hi(f,3)),E.setAttribute("aStrand",new hi(m,2)),E.setAttribute("aOut",new hi(v,4,!0)),E.setAttribute("aColour",new hi(x,4,!0)),E.boundingSphere=g.expandByScalar(p*1.3).getBoundingSphere(new bi);const y={value:1},R=ud({RECEIVE:t.receiveShadow,DRIFT:t.drift,FLEX:t.flex}),P=new en({vertexShader:q_,fragmentShader:X_,defines:R,side:In,alphaToCoverage:!0,uniforms:{...t.flex,...W_,...Wh.uniforms,uTime:hr,uPixel:ql,uWiden:y,uSway:{value:s},uTaper:{value:o},uFogColour:{value:yo.color},uFogDensity:{value:yo.density},uRootShade:{value:t.rootShade??.35},uCoat:{value:t.coat??.7},uShine:{value:t.shine??.12}}});let D=l;zo(A=>D=E.instanceCount=Math.ceil(l*A.hair));const B=z(),{center:H,radius:O}=E.boundingSphere;[i].flat().forEach(A=>{const I=new Qe(E,P);I.onBeforeRender=(F,L,W)=>{Wh.refresh();const J=O*I.matrixWorld.getMaxScaleOnAxis(),j=B.copy(H).applyMatrix4(I.matrixWorld).distanceTo(W.position)-J;E.instanceCount=Math.ceil(D*Gt(c/Math.max(j,.01),V_,1)),y.value=Math.min(2.2,Math.sqrt(l/E.instanceCount)),P.uniformsNeedUpdate=!0},A.add(I)})}const{rnd:ir,rr:$t}=Vt(1357),Y_=i=>z(Math.sin(i.z*41+i.y*23),Math.sin(i.x*37+i.z*19),Math.sin(i.y*39+i.x*27)).multiplyScalar(.2),Ad=i=>z($t(-i,i),$t(-i,i),$t(-i,i)),Or={at:z(0,.12,.38),r:z(.235,.245,.39)},Hr={at:z(0,.14,.7),r:z(.155,.145,.1)},il=({at:i,r:e,count:t,length:n,comb:r})=>Array.from({length:t},(s,o)=>{const a=hd(1-2*(o+ir())/t,o*lr+$t(-.05,.05)),c=a.clone().multiply(e).add(i),l=a.clone().divide(e).normalize(),h=dt(Math.abs(a.x)-.4,.13)*ve(.1,.5,a.y),d=ir()<.15;return{root:c,out:l,dir:l.clone().add(r).add(Y_(c)).add(Ad(.16)),length:n*(d?$t(1,1.35):$t(.6,1))*Ae(.75,1,ve(-.7,.4,a.y)),radius:d?.0021:.0026,colour:{hue:.84+.13*ve(.1,.75,c.z)+.08*h+$t(-.04,.04),sat:Ae(.7,.5,h),light:Ae(ir()<.18?.55:$t(.24,.4),.68,h)}}});new ft({hue:.9,sat:.7,light:.16,glow:.3,rough:.7,open:.6}).add(vn(Or.r.x,Or.r.y,Or.r.z,24,28),{},Or.at).add(vn(Hr.r.x,Hr.r.y,Hr.r.z,14,22),{},Hr.at).build(ei,mn);xn(ei,[...il({...Or,count:15e3,length:.1,comb:z(0,.12,-.65)}),...il({...Hr,count:3600,length:.075,comb:z(0,.3,.35)})],{...Mr,receiveShadow:!0});const Yi={at:z(.155,.275,.48),r:z(.075,.034,.15),turn:-.25},j_=il({at:z(),r:Yi.r,count:1500,length:.06,comb:z(.25,.1,-1.1)}),Z_=jl.map(i=>{const e=wt(i,Yi.at);return e.rotation.y=Yi.turn,new ft({hue:.92,sat:.85,light:.36,glow:.7,rough:.45,coat:.4}).add(vn(Yi.r.x,Yi.r.y,Yi.r.z,14,20)).build(e,mn),e});xn(Z_,j_,Mr);const Jr=9,io=.15,J_=i=>Ae(.125,.05,Math.max(0,i)**1.35)+.042*dt(i-.26,.24);function $_(i,e){const t=l=>(e+l)/Jr,n=.3+.42*(e/(Jr-1)),r=e===Jr-1,s=l=>J_(t(l))*(r?Math.sqrt(Math.max(0,1-ve(.45,1,l)**2)):1)-.014*ve(.2,-.12,l)+.006*dt(l-.92,.2),o=Si(14,30,(l,h)=>{const d=Ae(-.12,1,l),u=s(d)-(l===1&&!r?.014:0);return z(Math.cos(h*He)*u,Math.sin(h*He)*u*.95,-d*io)},{closed:!0}),a=new ft({hue:n,sat:.85,glow:.8,rough:.36,coat:.5}).add(o,({x:l,y:h,z:d})=>{const u=-d/io,f=ve(.2,.9,h/Math.hypot(l,h)),m=ve(.68,.86,u);return{hue:n+.04*u-.1*ve(0,-.9,h/Math.hypot(l,h)),light:Ae(.46,.13,Math.max(m*.9,f*dt(l,.018)*.9)),open:1-.65*ve(.12,-.05,u),rough:Ae(.34,.5,m)}});tn.forEach(l=>a.add(vn(.007,.015,.02,8,12),{hue:.2,light:.05,glow:.2,rough:.2,relief:0},z(l*s(.45)*.985,-.015,-.45*io))),a.build(i,mn);const c=Array.from({length:620},()=>{const l=ir()*He,h=ir()<.34,d=h?$t(.84,.95):ir(),u=z(Math.cos(l),Math.sin(l),0);return{root:u.clone().multiplyScalar(s(d)*.99).setZ(-d*io),out:u,dir:u.clone().multiplyScalar(h?.3:.45).add(z(0,0,-1)).add(Ad(.12)),length:(h?.045:.036)*$t(.7,1.2),radius:.0021,colour:{hue:h?n+.1:n+$t(-.04,.04),sat:.6,light:h?.66:.42}}});xn(i,c,{...Mr,segments:3,thinFrom:1.4})}const Q_=wt(ei,z(0,.1,.05)),Jl=[];Array.from({length:Jr}).reduce((i,e,t)=>{const n=wt(i,z(0,0,t?-.138:0));return $_(n,t),Jl.push(n),n},Q_);const Ld=new ft({hue:.9,sat:.85,light:.3,glow:.6,rough:.4,coat:.6});tn.forEach(i=>Ld.add(It(.07,Mt(e=>.018*(1-e)+.003,.15,.1),{rings:10,sides:10}).rotateY(Math.PI+i*.25),{},z(i*.02,-.012,-.138*.75)));Ld.build(Jl[Jr-1],Sd);const $l=Vt(8642),{rnd:rl,rr:Qi}=$l,dn={at:z(.094,.018,.038),r:z(.082,.114,.11)},Cd=(()=>{const i=$a(0,0,-.005,.128,.13,.115),e=$a(0,-.03,.075,.062,.085,.062);return dd(t=>o_(.03,i(t),e(t)),{centre:z(),reach:.25,rings:36,sides:40})})();new ft({hue:.94,sat:.7,light:.18,glow:.4,rough:.6,open:.7}).add(Cd.clone()).build(Pn,mn);const K_=on({ball:z_(26),drift:!0,pupil:!0,env:1.6}),ew=yr(new Pl(1,40,28),({y:i,z:e})=>({hue:.62+.07*Math.sin(i*7+e*1.5),sat:.8,light:.15+.1*dt(Math.sin(i*5+e*1.4),.6),glow:1,rough:.16,coat:.9}));tn.forEach(i=>{const e=ys(ew,K_,Pn);e.position.set(i*dn.at.x,dn.at.y,dn.at.z),e.scale.copy(dn.r),e.rotation.y=i*.3});const tw=i=>tn.every(e=>Math.hypot((i.x-e*dn.at.x)/(dn.r.x*1.1),(i.y-dn.at.y)/(dn.r.y*1.03),(i.z-dn.at.z)/(dn.r.z*1.06))>1);xn(Pn,Vl(Cd,3600,$l,tw).map(({point:i,normal:e})=>{const t=ve(.03,.11,i.y);return{root:i,out:e,dir:e.clone().add(z(Qi(-.2,.2),Ae(-.1,.45,t)+Qi(-.2,.2),Ae(.3,-.1,t))),length:Ae(.042,.075,t)*Qi(.6,1.2),radius:.0021,colour:{hue:.87+Qi(-.04,.04)+.08*(1-t),sat:.62,light:rl()<.3?.6:.36}}}),{...Mr,thinFrom:1.4});tn.forEach(i=>{const e=new vs([z(i*.035,-.09,.09),z(i*.045,-.08,.17),z(i*.045,-.01,.215),z(i*.036,.085,.225)]),t=Mt(r=>.021*(1-.35*r),.08,.16);new ft({hue:.88,sat:.8,light:.28,glow:.6,rough:.55}).add(Gl(e,t,{rings:22,sides:12})).build(Pn,mn);const n=Array.from({length:900},()=>{const r=rl(),s=e.getTangentAt(r),o=$l.dir().projectOnPlane(s).normalize();return{root:e.getPointAt(r).addScaledVector(o,t(r)*.9),out:o,dir:o.clone().multiplyScalar(.8).addScaledVector(s,1),length:Qi(.022,.05)*(1.2-.5*r),radius:.0019,colour:{hue:.88+Qi(-.03,.05),sat:.65,light:rl()<.4?.62:.36}}});xn(Pn,n,{...Mr,segments:3,thinFrom:1.4})});const wo={length:.9,rings:120,sides:10,radius:.0105},nw=(i,e)=>wo.radius*(1-.4*i)*(1-.28*dt(Math.sin(e),.3))*(1+.05*Math.sin(i*380))*Math.sqrt(1-ve(.985,1,i)),Rd=yr(It(1,()=>1,{rings:wo.rings,sides:wo.sides}).deleteAttribute("uv"),({z:i})=>({hue:.02+.1*i,light:.42-.14*i,sat:.85,glow:.8,rough:.3,coat:.7,relief:.4})),Pd=ys(Rd,Sd,Pn);Pd.position.set(0,-.1,.12);Pd.frustumCulled=!1;let Xh=-1;function Id(i){if(Math.abs(i-Xh)<5e-4)return;Xh=i;const{position:e,normal:t}=Rd.attributes,{rings:n,sides:r,length:s}=wo,o=s/n,a=rn(i);let c=Ae(-.25,.8,i),l=0,h=0;for(let d=0;d<=n;d++){const u=d/n,[f,m]=[Math.sin(c),Math.cos(c)];for(let g=0;g<r;g++){const p=g/r*He,_=nw(u,p),S=Math.cos(p),E=-Math.sin(p),y=d*r+g;e.setXYZ(y,S*_,l+E*f*_,h+E*m*_),t.setXYZ(y,S,E*f,E*m)}const v=1/(.085*(1-.88*u)+.008),x=-7.4*dt(u-.27,.13)+.2;c+=Ae(v,x,a)*o,l-=m*o,h+=f*o}e.needsUpdate=t.needsUpdate=!0}Id(0);const iw=on({drift:!0,skinning:!0,env:1.1}),An=40,Da=.042,rw=i=>(.0098+rn((i-.72)/.2)*.02)*(1-.65*ve(.95,1,i));function sw(i){const e=wt(Pn,z(i*.04,.12,.08));e.quaternion.setFromUnitVectors(z(0,0,1),z(i*.32,.55,1).normalize()),new ft({hue:.88,sat:.8,light:.3,glow:.6,rough:.4,coat:.5}).add(vn(.019,.019,.016,10,14)).build(e,mn);const t=Array.from({length:An},()=>new Al);t.slice(1).forEach((d,u)=>{d.position.z=Da,t[u].add(d)});const n=t.map((d,u)=>({x:-.008+(u/(An-1)>.9?.06:0),y:i*.006})),r=5,s=An*Da,o=It(s,Mt(d=>rw(d)*(.86+.16*Math.sin(Math.PI*(d*An%1))**.7),.004,.012),{rings:An*r,sides:10});yr(o,({z:d})=>{const u=d/s,f=Math.floor(u*An),m=ve(.72,.86,u),v=f%2===0;return{hue:Ae(v?.88:.9,.95,m),sat:.85,light:Ae(v?.5:.14,.5-.3*ve(.93,1,u),m)*(.7+.3*Math.sin(Math.PI*(u*An%1))),glow:Ae(.6,1,m),rough:.38,coat:.5,relief:.5}});const{position:a}=o.attributes,c=new Uint16Array(a.count*4),l=new Float32Array(a.count*4);for(let d=0;d<a.count;d++){const u=a.getZ(d)/Da-.5,f=Math.min(An-1,Math.max(0,Math.floor(u))),m=Math.min(An-1,f+1),v=Math.min(1,Math.max(0,u-f));c.set([f,m,0,0],d*4),l.set([1-v,v,0,0],d*4)}o.setAttribute("skinIndex",new Ie(c,4)),o.setAttribute("skinWeight",new Ie(l,4));const h=new Tl(o,iw);return h.castShadow=!0,h.frustumCulled=!1,e.add(h),h.add(t[0]),h.bind(new Ll(t)),{joints:t,rest:n,side:i}}const ow=tn.map(sw),{rnd:Fa,rr:Nr}=Vt(7531),Na=.09,Ql=[{at:z(.1,-.05,.6),yaw:-.75,femur:.3,tibia:.28,tarsus:.24},{at:z(.13,-.08,.43),yaw:.05,femur:.34,tibia:.32,tarsus:.26},{at:z(.13,-.08,.25),yaw:.55,femur:.36,tibia:.36,tarsus:.28}],Mo={hue:.85,sat:.85,light:.42,glow:.7,rough:.4,coat:.4},Gr={hue:.8,sat:.85,light:.2,glow:.5,rough:.5,coat:.4},lo={hue:.8,sat:.4,light:.1,glow:.2,rough:.25,coat:1,relief:.3},za=i=>vn(i,i,i,10,12),$r=(i,e)=>Zr(i,Mt(t=>e*(1-t)+8e-4,.1,.02),{rings:7,sides:8}),Qr=(i,e,t)=>new ae().makeRotationFromEuler(new nn(0,e,t)).setPosition(i),Ba=(i,e,t,n,r)=>Array.from({length:t},()=>{const s=Fa()*He,o=z(0,Math.cos(s),Math.sin(s));return{root:o.clone().multiplyScalar(e*.92).setX(Fa()*i),out:o,dir:o.clone().multiplyScalar(.7).add(z(Nr(.6,1.1),Nr(-.15,.15),Nr(-.15,.15))),length:Nr(...n),radius:.0014,colour:{hue:.86+Nr(-.04,.04),sat:.6,light:Fa()<.25?r+.2:r}}}),Yh={...Mr,coat:.45,rootShade:.5,segments:3,thinFrom:1.3},jh=(i,e)=>({light:Mo.light-e*Math.max(0,i)**3}),Zh=Ql.map(({femur:i,tibia:e})=>({femur:[...Ba(i,.021,300,[.01,.022],.42),...Ba(i,.021,90,[.035,.06],.5).filter(({out:t})=>t.y<0)],tibia:Ba(e,.016,200,[.01,.024],.36)}));function aw(i,e){const t=new ft(Gr);[.34,.18,.16,.14,.18].reduce((n,r,s)=>{const o=.0125*(1-s*.08);return t.add(Zr(e*r*1.06,Mt(a=>o*(.7+.4*a),.12),{rings:9,sides:10}),{},z(n,0,0)),tn.forEach(a=>t.add($r(.02,.0028),lo,Qr(z(n+e*r*.92,-.007,a*.006),-a*.5,-.5))),n+e*r},0),tn.forEach(n=>{t.add($r(.026,.0052),lo,Qr(z(e,0,n*.006),-n*.45,-.4)),t.add($r(.022,.0036),lo,Qr(z(e+.02,-.008,n*.015),-n*.2,-1.35))}),t.add(vn(.01,.006,.009,8,10),{...Mo,relief:0},z(e+.005,-.006,0)),t.build(i,mn)}function lw(i,e){const t=wt(i,e.at);t.rotation.y=e.yaw;const n=wt(t),r=wt(n,z(Na,0,0)),s=wt(r,z(e.femur,0,0)),o=wt(s,z(e.tibia,0,0));new ft(Gr).add(Zr(Na*1.1,Mt(c=>.032*(.9+.2*Math.sin(Math.PI*c)),.15),{rings:10,sides:12})).add(za(.026),{},z(Na,0,0)).build(n,mn),new ft(Mo).add(Zr(e.femur,Mt(c=>.0235*(.78+.36*Math.sin(Math.PI*c**.75))*(1-.22*c),.04),{rings:18,sides:12}),({x:c})=>jh(c/e.femur,.24)).add(za(.0185),Gr,z(e.femur,0,0)).build(r,mn);const a=new ft(Mo).add(Zr(e.tibia,Mt(c=>.0145*(.95+.25*c),.05),{rings:16,sides:12}),({x:c})=>jh(c/e.tibia,.2)).add(za(.0145),Gr,z(e.tibia,0,0));for(let c=0;c<7;c++)tn.forEach(l=>a.add($r(.024,.003),lo,Qr(z(e.tibia*(.25+.1*c),-.01,l*.009),-l*.7,-.55)));return tn.forEach(c=>a.add($r(.055,.0055),Gr,Qr(z(e.tibia*.97,-.01,c*.012),c*.4,-.5))),a.build(s,mn),aw(o,e.tarsus),{coxa:n,femur:r,tibia:s,foot:o}}const sl=jl.map(i=>Ql.map(e=>lw(i,e)));Ql.forEach((i,e)=>{xn(sl.map(t=>t[e].femur),Zh[e].femur,Yh),xn(sl.map(t=>t[e].tibia),Zh[e].tibia,Yh)});const cw=sl.flatMap(i=>i.map(({coxa:e,femur:t,tibia:n,foot:r},s)=>({joints:[e,t,n,r],pair:s}))),Ua={tuck:[[-1.3,-.2,-1.9,.3],[-1.35,-.15,-2,.3],[-1.4,-.1,-2.1,.3]],stand:[[-1,.75,-1.45,.75],[-1.1,.8,-1.4,.7],[-1.1,.75,-1.35,.65]],yawTuck:[.55,.45,.35]},hw=.54,Dd=(i,e)=>{Object.assign(i.uniforms,e),i.vertexShader=Td+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
  objectNormal = flexNormal(position, objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.y += flexLift(position);`)},uw=`
uniform float uTime, uHue;
uniform vec2 uTiles;
uniform sampler2D uRelief, uShape, uPlace;
uniform mat3 normalMatrix;
varying vec3 vWingNormal;
${Bo}
/** The pattern jumps from scale to scale, so take its blur level from the smooth uv instead. */
vec4 patternAt(vec2 at) {
#if __VERSION__ >= 300
  return textureGrad(map, at, dFdx(vUv), dFdy(vUv));
#else
  return texture2D(map, at);
#endif
}
`,dw=`
  float cut = texture2D(map, vUv).a;
  // Sharpens the outline to one pixel, which coverage then smooths.
  diffuseColor.a = clamp((cut - 0.5) / max(fwidth(cut), 1e-4) + 0.5, 0.0, 1.0);
  if (diffuseColor.a < 0.02) discard;
  vec2 tile = vUv * uTiles;
  vec4 place = texture2D(uPlace, tile);
  vec4 plate = texture2D(uShape, tile);
  vec2 middle = vUv + (place.rg - 0.5) * ${tl.toFixed(1)} / (vec2(${el.along}.0, ${el.across}.0) * uTiles);
  vec4 pat = patternAt(middle);
  vec4 veins = texture2D(uRelief, vUv);
  float bare = veins.b;`,fw=`
  float under = gl_FrontFacing ? 0.0 : 1.0;
  {
    // Slopes run along x and z of the wing.
    vec2 slope = (veins.rg * 2.0 - 1.0) * 1.5 + (1.0 - bare) * ((plate.rg * 2.0 - 1.0) * 0.55 + (place.ba - 0.5) * 0.22);
    vec3 n = normalize(vWingNormal) + vec3(slope.x, 0.0, slope.y);
    normal = normalize(normalMatrix * n) * (1.0 - 2.0 * under);
  }
  float facing = saturate(abs(dot(normal, normalize(vViewPosition))));
  // The underside is duller and paler: camouflage for when the wings are closed.
  float shimmer = pat.b * mix(1.0, 0.45, under);
  float hue = uTime * ${Xl} + uHue + pat.g + (1.0 - facing) * 0.45 * shimmer + (place.b - 0.5) * 0.07 + under * 0.05;
  float light = clamp(0.95 * pat.r, 0.0, 0.8);
  light = mix(light, light * 0.8 + 0.07, under) * (0.72 + 0.42 * plate.a) * (0.62 + 0.5 * plate.b) * (1.0 - 0.45 * veins.a);
  light = mix(light, 0.035, bare);
  vec3 scales = hueColour(hue, 0.9 * (0.35 + 0.65 * pat.b) * mix(1.0, 0.8, under), light);
  diffuseColor.rgb = scales;
  float dark = 1.0 - smoothstep(0.06, 0.3, light);
  metalnessFactor = 0.35 * shimmer * (1.0 - dark);
  roughnessFactor = mix(mix(0.6, 0.34, shimmer), 0.62, dark);
  // A little light of their own keeps the colours alive on the side away from the moon.
  totalEmissiveRadiance += scales * (0.2 + 0.15 * shimmer * pow(1.0 - facing, 1.5));`,pw=`
  reflectedLight.directDiffuse *= 0.62;
  // Shine takes the colour of the scale, so a wing seen edge-on glows instead of whiting out.
  vec3 gleam = mix(vec3(0.12), min(scales * 2.2 + 0.06, 1.0), 1.0 - dark);
  reflectedLight.directSpecular *= 0.7 * gleam;
  reflectedLight.indirectSpecular *= 1.2 * gleam;
  {
    float behind = saturate(-dot(normal, directionalLights[0].direction));
    vec3 stained = scales * (0.35 + scales);
    reflectedLight.directDiffuse += stained * directionalLights[0].color * behind * 0.75 * (1.0 - bare);
    // Fill in where the moon does not reach, so a turned or shaded wing stays as vivid as a lit one.
    float lit = max(reflectedLight.directDiffuse.r, max(reflectedLight.directDiffuse.g, reflectedLight.directDiffuse.b));
    totalEmissiveRadiance += scales * 0.38 * exp(-6.0 * lit);
  }`;function mw({pattern:i,relief:e,size:t,hue:n,flex:r}){const s=new ms({map:i,side:In,alphaToCoverage:!0,envMapIntensity:1.1}),{shape:o,place:a}=wd(),c={uTime:hr,uHue:{value:n},uTiles:{value:t.clone().divideScalar(hw)},uRelief:{value:e},uShape:{value:o},uPlace:{value:a}};return s.onBeforeCompile=l=>{Object.assign(l.uniforms,c),Dd(l,r),l.vertexShader=`varying vec3 vWingNormal;
`+l.vertexShader.replace("#include <defaultnormal_vertex>",`vWingNormal = objectNormal;
#include <defaultnormal_vertex>`),l.fragmentShader=l.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+uw).replace("#include <map_fragment>",dw).replace("#include <normal_fragment_maps>",fw).replace("#include <aomap_fragment>",pw)},s.customProgramCacheKey=()=>"wing",s}function gw(i,e){const t=new El({depthPacking:_u,map:i,alphaTest:.5});return t.onBeforeCompile=n=>Dd(n,e),t.customProgramCacheKey=()=>"wingShadow",t}const vw=.03,fi=420,ci=([i,e,t],n=1)=>`rgba(${[i,e,t].map(r=>Math.round(Gt(r,0,1)*255)).join()},${n})`;function Fd({shape:i,margin:e},t){const n=e.flatMap((r,s)=>{const o=i.curves[r];return o.getSpacedPoints(Math.max(2,Math.round(o.getLength()/t))).slice(s?1:0)});return n.map((r,s)=>{const o=n[Math.min(s+1,n.length-1)].clone().sub(n[Math.max(s-1,0)]).normalize();return{at:r,out:new X(-o.y,o.x)}})}class xw{constructor(e,t,n){qo(this,"margin");this.g=e,this.plan=t,this.rng=n,this.margin=Fd(t,.02)}fill(e){this.g.fillStyle=ci(e),this.g.fillRect(-10,-10,20,20)}glow([e,t],n,r,s=1){const o=this.g.createRadialGradient(e,t,0,e,t,n);o.addColorStop(0,ci(r,s)),o.addColorStop(.5,ci(r,s*.6)),o.addColorStop(1,ci(r,0)),this.g.fillStyle=o,this.g.fillRect(e-n,t-n,n*2,n*2)}oval([e,t],n,r,s,o){this.g.fillStyle=ci(o),this.g.beginPath(),this.g.ellipse(e,t,n,r,s,0,He),this.g.fill()}dot(e,t,n){this.oval(e,t,t,0,n)}line(e,t,n,r=1){const{g:s}=this;s.strokeStyle=ci(n,r),s.lineWidth=t,s.lineCap=s.lineJoin="round",s.beginPath(),new vr(e.map(([o,a])=>new X(o,a))).getPoints(e.length*8).forEach(({x:o,y:a})=>s.lineTo(o,a)),s.stroke()}softLine(e,t,n,r=1){for(let o=1;o<=7;o++)this.line(e,t*o/7,n,r*1.6/7)}besideVeins(e,t,n){this.plan.veins.forEach(({path:r})=>this.softLine(r,e,t,n))}border(e,t){this.line(this.margin.filter((n,r)=>r%6===0).map(({at:n})=>[n.x,n.y]),e*2,t)}dust(e,t,n,r,s=()=>!0){const{rnd:o,rr:a,pick:c}=this.rng;this.g.fillStyle=ci(r);for(let l=0;l<n;l++){const{at:h,out:d}=c(this.margin),u=Ae(e,t,(o()+o())/2),f=[h.x-d.x*u,h.y-d.y*u];s(f)&&this.g.fillRect(f[0],f[1],a(.018,.03),a(.012,.018))}}betweenVeins(e,t){const{margin:n}=this,r=({path:o})=>{const a=new X(...o[o.length-1]);let c=0;return n.forEach(({at:l},h)=>{l.distanceToSquared(a)<n[c].at.distanceToSquared(a)&&(c=h)}),n[c].at.distanceTo(a)<.25?[c]:[]},s=[...new Set([0,...this.plan.veins.flatMap(r),n.length-1])].sort((o,a)=>o-a);s.slice(1).forEach((o,a)=>{const c=s[a];if(o-c<5)return;const{at:l,out:h}=n[c+o>>1];t([l.x-h.x*e,l.y-h.y*e],Math.atan2(h.y,h.x)+Math.PI/2,a)})}}function Jh(i,e,t,n,r){const s=cs(Math.ceil(t/r),Math.ceil(n/r));i(s,1/r),s.fillStyle="#fff",e.forEach(({path:c,width:l})=>{const h=new vr(c.map(([u,f])=>new X(u,f))),d=Math.ceil(h.getLength()*fi/r/1.2)+2;for(let u=0;u<=d;u++){const{x:f,y:m}=h.getPoint(u/d);s.beginPath(),s.arc(f,m,Ae(l[0],l[1],u/d)/2*Math.sqrt(r),0,He),s.fill()}});const o=cs(t,n);o.imageSmoothingQuality="high",o.drawImage(s.canvas,0,0,t,n);const{data:a}=o.getImageData(0,0,t,n);return Float32Array.from({length:t*n},(c,l)=>a[l*4+3]/255)}function yw(i,e){const t=i.shape.getPoints(60),n=new xr().setFromPoints(t).expandByScalar(vw),r=n.getSize(new X),s=Math.round(r.x*fi),o=Math.round(r.y*fi),a=(p,_)=>p.setTransform(fi*_,0,0,fi*_,-n.min.x*fi*_,-n.min.y*fi*_),c=cs(s,o);a(c,1),i.paint(new xw(c,i,e));const l=c.getImageData(0,0,s,o).data,h=cs(s,o);a(h,1),h.beginPath(),t.forEach(({x:p,y:_})=>h.lineTo(p,_)),h.fill();const d=h.getImageData(0,0,s,o).data,u=wr(s,o,(p,_,S)=>[l[S*4]/255,l[S*4+1]/255,l[S*4+2]/255,d[S*4+3]/255]),f=Jh(a,i.veins,s,o,1),m=Jh(a,i.veins,s,o,12),v=Kt(14,12,3,6),x=ls(s,o,(p,_,S)=>1.1*f[S]+1.6*m[S]+.5*v(p,_)),g=_s(x,s,o,.9,p=>ve(.35,.9,f[p]),(p,_)=>m[Math.floor(_*o)*s+Math.floor(p*s)]);return[u,g].forEach(p=>p.wrapS=p.wrapT=Ut),{pattern:u,relief:g,box:n,size:r}}const _w=i=>Fd(i,.0045),Nd=Vt(5150),{rnd:$h,rr:zt}=Nd,Xe=(i,...e)=>({path:e,width:[i,i*.6]}),Ct=[.05,.12,.24],bo=[.2,.06,.6],zd=[.44,.1,1],Bd=[.7,.24,1],Qh=[.76,.55,.6];function ww(){const i=new xs;return i.moveTo(0,.12),i.bezierCurveTo(.6,.42,1.6,.64,2.5,.58),i.bezierCurveTo(2.72,.56,2.82,.42,2.76,.26),i.bezierCurveTo(2.6,-.05,2.3,-.45,1.88,-.74),i.bezierCurveTo(1.3,-.7,.55,-.42,.05,-.18),i.lineTo(0,.12),i}const Mw={shape:ww(),margin:[1,2],veins:[Xe(.032,[0,.1],[.7,.37],[1.5,.56],[2.5,.57]),Xe(.024,[.02,.05],[.6,.26],[1.22,.36],[1.55,.42]),Xe(.022,[.02,0],[.6,-.1],[1.14,-.17]),Xe(.016,[1.4,.4],[1.3,.24],[1.22,.06],[1.14,-.17]),Xe(.015,[.95,.32],[1.4,.47],[1.95,.6]),Xe(.015,[1.22,.36],[1.7,.5],[2.3,.6]),Xe(.015,[1.55,.42],[2.1,.52],[2.62,.58]),Xe(.015,[1.55,.42],[2.15,.44],[2.8,.43]),Xe(.015,[1.4,.4],[2.1,.32],[2.82,.23]),Xe(.016,[1.31,.25],[1.95,.14],[2.68,0]),Xe(.016,[1.22,.06],[1.8,-.08],[2.5,-.27]),Xe(.016,[1.14,-.17],[1.7,-.3],[2.28,-.52]),Xe(.016,[.88,-.14],[1.45,-.36],[2.02,-.74]),Xe(.018,[.05,-.07],[.9,-.34],[1.8,-.74])],paint(i){i.fill(zd),i.glow([0,0],1.25,bo),i.softLine([[1.35,.6],[1.3,.1],[1.12,-.6]],1.05,Bd),i.softLine([[1.45,.5],[1.4,.05],[1.3,-.5]],.4,[.82,.3,.95],.7),i.besideVeins(.11,bo,.45),i.glow([2.85,.5],.7,Ct),i.border(.25,Ct),i.dust(.2,.44,4200,Ct),i.dust(.3,.62,700,Ct),i.softLine([[.1,.24],[1,.5],[2,.62],[2.6,.58]],.13,Ct),i.softLine([[1.36,.36],[1.26,.12],[1.16,-.12]],.13,Ct,1),i.softLine([[.86,.24],[.84,.08],[.8,-.06]],.09,Ct,.8),i.dust(.13,.27,900,[.5,.42,1]),i.betweenVeins(.1,(e,t)=>i.oval(e,.058,.03,t,Qh)),i.betweenVeins(.235,(e,t,n)=>{n<7&&i.oval(e,.05,.024+.01*(n%2),t,[.85,.36,.3])}),[[2.06,.47,.05],[2.27,.43,.055],[2.42,.34,.045],[2.46,.22,.036]].forEach(([e,t,n])=>i.oval([e,t],n*1.5,n*.75,.1,Qh))}};function bw(){const i=new xs;return i.moveTo(0,.16),i.bezierCurveTo(.7,.38,1.5,.38,1.96,.06),i.bezierCurveTo(2.22,-.14,2.18,-.54,1.98,-.8),i.bezierCurveTo(1.88,-.94,1.78,-1,1.7,-1.05),i.bezierCurveTo(1.74,-1.4,1.66,-1.76,1.52,-1.98),i.bezierCurveTo(1.45,-2.03,1.37,-1.97,1.4,-1.84),i.bezierCurveTo(1.43,-1.52,1.45,-1.27,1.34,-1.12),i.bezierCurveTo(1.1,-1.06,.86,-.97,.7,-.82),i.bezierCurveTo(.45,-.56,.2,-.2,0,.16),i}const zr=[1.1,-.86],Sw={shape:bw(),margin:[1,2,3,4,5,6],veins:[Xe(.022,[.02,.12],[.5,.21],[1,.18]),Xe(.022,[.02,.05],[.45,-.12],[.92,-.28]),Xe(.015,[1,.18],[1.02,-.04],[.92,-.28]),Xe(.018,[.1,.14],[.8,.31],[1.62,.26]),Xe(.016,[1,.18],[1.5,.18],[2.05,.02]),Xe(.016,[1.02,.03],[1.6,-.08],[2.16,-.3]),Xe(.016,[.99,-.12],[1.5,-.34],[2.05,-.68]),Xe(.018,[.92,-.28],[1.38,-.72],[1.56,-1.2],[1.48,-1.95]),Xe(.016,[.78,-.23],[1.1,-.68],[1.32,-1.1]),Xe(.016,[.56,-.16],[.8,-.62],[.98,-1.02]),Xe(.016,[.06,.08],[.38,-.36],[.72,-.82])],paint(i){const e=([,r])=>r<-1.12;i.fill(zd),i.glow([0,.1],1.05,bo),i.glow([.98,-.12],.8,Bd),i.glow([1.1,-.1],.45,[.82,.3,.95],.7),i.besideVeins(.1,bo,.45),i.border(.29,Ct),i.dust(.24,.48,4600,Ct,r=>!e(r)),i.softLine([[1.56,-1.05],[1.55,-1.5],[1.47,-1.95]],.5,Ct,1.4),i.dust(.17,.4,3400,[.62,.42,1],r=>!e(r)),i.betweenVeins(.12,(r,s)=>{e(r)||i.oval(r,.075,.032,s,[.86,.56,.9])}),i.softLine([[1.5,-1.25],[1.52,-1.55],[1.47,-1.86]],.05,[.86,.18,.3],1.2),i.softLine([[.03,.12],[.22,-.24],[.46,-.58],[.7,-.84]],.24,[.62,.68,.35],.9);const[t,n]=zr;i.dot(zr,.175,Ct),i.dot(zr,.148,[.86,.42,.55]),i.dot(zr,.108,[.62,.36,.8]),i.dot(zr,.088,Ct),i.dot([t+.012,n+.03],.056,[.78,.62,1]),i.dot([t+.006,n+.012],.05,Ct),i.dot([t-.025,n+.036],.017,[1,.1,0])}},Kh=22;function Ud(i,e,t){const{pattern:n,relief:r,box:s,size:o}=yw(i,Nd),a=H_(s.max.x),{min:c}=s,l=(v,x)=>.05*rn(v/.8)*dt(x-.35,.5)-.006*v*v,h=Si(Math.round(o.y*Kh),Math.round(o.x*Kh),(v,x)=>{const[g,p]=[c.x+x*o.x,c.y+v*o.y];return z(g,l(g,p),p)}),{uv:d}=h.attributes;for(let v=0;v<d.count;v++)d.setXY(v,d.getY(v),d.getX(v));let u=0,f=!0;const m=_w(i).flatMap(({at:v,out:x})=>(++u>16&&(u=0,f=!f),[0,1].map(()=>({root:z(v.x-x.x*.012,l(v.x,v.y),v.y-x.y*.012),dir:z(x.x+zt(-.22,.22),zt(-.18,.18),x.y+zt(-.22,.22)),out:z(0,1,0),length:t*zt(.65,1.1),radius:.0042,colour:f?{hue:e+.12,sat:.35,light:.72}:{hue:e+.1,sat:.4,light:.07}}))));return{shape:h,flex:a,hairs:m,skin:mw({pattern:n,relief:r,size:o,hue:e,flex:a}),shadow:gw(n,a)}}const Od=(i,e,t)=>{const n=new vr(i.map(([r,s])=>new X(r,s)));return Array.from({length:t},()=>{const r=$h()**1.3,{x:s,y:o}=n.getPoint(r),a=$h()<.6?1:-1;return{root:z(s+zt(-.03,.06),a*.004,o+zt(-.03,.03)),dir:z(zt(.9,1.3),a*zt(.12,.4),zt(-1.1,-.6)),out:z(0,a,0),length:(.12-.06*r)*zt(.5,1.1),radius:.0021,colour:{hue:e+zt(-.03,.03),sat:.55,light:zt(.34,.6)}}})},Kl=Ud(Mw,.05,.06),ec=Ud(Sw,.52,.055);Kl.hairs.push(...Od([[.08,.05],[.16,-.08],[.4,-.25]],.92,500));ec.hairs.push(...Od([[.03,.12],[.2,-.24],[.44,-.56],[.66,-.8]],.86,2e3));const ro={fore:Kl.flex,hind:ec.flex};function eu({shape:i,skin:e,shadow:t,hairs:n,flex:r},s){const o=jl.map(a=>{const c=wt(a,s),l=new Qe(i,e);return l.castShadow=l.receiveShadow=!0,l.customDepthMaterial=t,l.frustumCulled=!1,c.add(l),c});return xn(o,n,{flex:r,drift:!0,curl:.12,sway:.05,taper:.7,segments:2,rootShade:.75,coat:.85,thinFrom:5}),o}const tu={fore:eu(Kl,z(.1,.24,.46)),hind:eu(ec,z(.09,.19,.22))},Ft=wt(sn,z(0,-.6,0)),Ot={radius:.55,height:.3,base:-.3},Oo=i=>Ot.base+Ot.height*Math.sqrt(Math.max(0,1-(i/Ot.radius)**2)),Hd=on({relief:{texture:A_(),scale:2.2,strength:.5},env:.8}),Gd=[z(0,-.3,0),z(.04,-2,.02),z(.2,-5,.1),z(.45,-11,.25)],{rnd:hs,rr:Zt}=Vt(2024),Vd=640,Vr={from:.42,to:.9};function Ew(i){const e=Math.sqrt((i+.5)/Vd),t=i*lr,n=z(Math.cos(t)*e*.53,0,Math.sin(t)*e*.53);n.y=Oo(e*.53);const r=z(n.x/Ot.radius,(n.y-Ot.base)/Ot.height**2*Ot.radius,n.z/Ot.radius).normalize();return{r:e,angle:t,at:n,out:r.lerp(z(0,1,0),.35).normalize()}}const tc=(i,e,t,n)=>cr(i,e).multiply(new ae().makeRotationZ(t)).scale(n);new ft({...jt(2756620),rough:.9,open:.35}).add(new Pl(Ot.radius,40,14,0,He,0,Math.PI/2).scale(1,Ot.height/Ot.radius,1).translate(0,Ot.base,0)).build(Ft,Hd);const[Tw,Aw,Lw]=[3804948,12731407,16756794].map(jt),Cw=new ft({rough:.36,coat:.7,glow:.35}).add(fd(It(.125,Mt(i=>.0215*(1-i)**.62*(.75+.5*Math.sin(Math.PI*Math.min(1,i*1.5)))+8e-4,.04,.02),{rings:10,sides:7,section:i=>1+.16*Math.cos(i*2)}),i=>{i.y+=11.2*i.z**3}),({z:i})=>{const e=i/.125;return{..._i(_i(Tw,Aw,ve(.05,.45,e)),Lw,ve(.5,1,e)),open:Ae(.3,1,ve(0,.5,e))}}).geometry(),Rw=on({env:.9}),ol=Array.from({length:Vd},(i,e)=>Ew(e));_r(Cw,Rw,ol.map(({r:i,at:e,out:t})=>{const n=ve(.34,.08,i);return tc(e,t.clone().add(z(Zt(-.06,.06),0,Zt(-.06,.06))),hs()*He,z(1,1,Ae(1,.62,n)*Zt(.86,1.14)))}),Ft,ol.map(({r:i})=>{const e=ve(.36,.14,i+Zt(-.05,.05)),t=Zt(.75,1.15);return new le(Ae(1,.42,e)*t,Ae(Zt(.85,1.1),1.25,e)*t,Ae(1,.55,e)*t)}));const Pw=(()=>{const i=new ft({rough:.5,glow:.4});i.add(It(.075,e=>.0075+.004*e**3,{rings:3,sides:8}),({z:e})=>_i(jt(4853800),jt(11546716),e/.075));for(let e=0;e<5;e++){const t=new ae().makeRotationZ(e/5*He);i.add(It(.024,Mt(n=>.0055*(1-.6*n),.2),{rings:4,sides:5}).scale(1,.4,1),jt(14708888),t.multiply(cr(z(0,.0095,.072),z(0,.9,.55))))}i.add(It(.034,Mt(()=>.0052,.12),{rings:4,sides:6}),jt(3806256),z(0,0,.066)),tn.forEach(e=>i.add(It(.022,Mt(t=>.0032*(1-.4*t),.15),{rings:4,sides:5}),{...jt(16765514),glow:.7},cr(z(0,0,.096),z(e*.75,0,1))));for(let e=0;e<9;e++){const t=e*lr;i.add(vn(.0034,.0034,.0034,3,5),{...jt(16762910),rough:.9,glow:.6},z(Math.cos(t)*.006,Math.sin(t)*.006,.074+.026*(e/8)))}return i.geometry()})(),Iw=ol.filter(({r:i})=>hs()<.8*ve(Vr.from,Vr.from+.08,i)*ve(Vr.to,Vr.to-.06,i)).map(({r:i,angle:e,out:t})=>{const[n,r]=[e+.05/i,(i+.018)*.53],s=z(Math.cos(n)*r,Oo(r)+.008,Math.sin(n)*r);return tc(s,t.clone().add(z(Zt(-.12,.12),0,Zt(-.12,.12))),hs()*He,z(1,1,Zt(.85,1.15)))});_r(Pw,on({env:.8}),Iw,Ft).castShadow=!1;const Dw=new ft({...jt(16761370),rough:.95,glow:.7}).add(vn(1,1,1,4,6)).geometry(),Fw=Array.from({length:700},()=>{const i=Ae(Vr.from,1,hs()**.8)*.54,e=hs()*He;return tc(z(Math.cos(e)*i,Oo(i)+Zt(.03,.1),Math.sin(e)*i),z(0,1,0),0,z(1,1,1).multiplyScalar(Zt(.0028,.0058)))});_r(Dw,on({env:.5}),Fw,Ft).castShadow=!1;const{rnd:Nw,rr:pi}=Vt(616),zw=(i,e)=>({length:pi(1.32,1.55),width:pi(.165,.2),droop:pi(.8,1.08),sweep:pi(-.1,.1),roll:pi(-.35,.35),phase:Nw()*He,rows:i,columns:e});function Bw({length:i,width:e,droop:t,sweep:n,roll:r,phase:s,rows:o,columns:a}){const c=[z()];for(let l=1;l<=o;l++){const h=-.2-t*(l/o)**2;c.push(c[l-1].clone().add(z(Math.cos(h)*i/o,Math.sin(h)*i/o)))}return Si(o,a,(l,h)=>{const d=Math.round(l*o),u=1-h*2,f=e*Ae(.34,1,ve(0,.38,l))*Math.sqrt(1-.72*ve(.8,1,l)**2)*(1-.12*l),m=ve(.86,1,l)*(.05*Math.sin(u*Math.PI*1.5)**2-.07*u*u),v=-.2-t*l*l,x=u*f,g=.013*(dt(u-.33,.17)+dt(u+.33,.17))*ve(0,.2,l),p=.05*u*u*(1-.6*l)-g+.016*Math.sin(l*15+s+u)*u*u*ve(.1,.5,l)+x*Math.sin(r*l),_=c[d].clone();return _.x+=Math.cos(v)*m-Math.sin(v)*p,_.y+=Math.sin(v)*m+Math.cos(v)*p,_.z=x*Math.cos(r*l)+n*l*l,_})}function kd(i,e,t){const n=Array.from({length:i},(r,s)=>{const o=s%2,a=new ae().makeRotationY(s/i*He+pi(-.05,.05)).multiply(new ae().makeTranslation(.41,-.2-.028*o,0)),c=pi(.86,1);return yr(Bw(zw(e,t)),({x:l})=>({light:c,glow:.62,rough:.5,coat:.12,open:Ae(.45,1,ve(0,.35,l))})).applyMatrix4(a)});return kl(n)}const{colour:Uw,relief:Ow}=C_(),Wd=on({map:Uw,mapRelief:Ow,side:In,env:.7}),Oa={petals:17,rows:44,columns:14},qd=kd(Oa.petals,Oa.rows,Oa.columns);ys(qd,Wd,Ft);const al=Vt(3131),{rnd:ll,rr:kr}=al,[nc,Xd,Hw]=[3101218,6130236,5907510].map(jt),ic=new vs(Gd),Yd=i=>.054+.012*i+.06*dt(i,.02),Ho=new ft({rough:.55,coat:.25,glow:.15});Ho.add(Gl(ic,Yd,{rings:90,sides:22,section:i=>1+.045*Math.cos(i*9)}),({x:i,y:e,z:t})=>{const n=.5+.5*Math.sin(Math.atan2(t,i)*9+e*1.5);return{..._i(_i(nc,Xd,n*.6),Hw,.5*ve(.75,1,Math.sin(e*2.1+i*30))*n),open:Ae(.35,1,ve(-.35,-.75,e))}});const Gw=42;for(let i=0;i<Gw;i++){const e=i%3,t=.2+.05*e,n=fd(It(t,Mt(s=>.034*(1-s)**.7+.002,.05,.02),{rings:10,sides:8}).scale(1,.28,1),s=>{s.y-=2.4*s.z**2*(.6+.4*e)}),r=new ae().makeRotationY(i*lr).multiply(cr(z(.13+.05*e,-.36+.028*e,0),z(1,.05,0)));Ho.add(n,({z:s})=>({..._i(nc,Xd,s/t),glow:.25,open:Ae(.4,1,s/t)}),r)}Ho.add(It(.2,Mt(i=>.07+.23*i**.8,.02,.1),{rings:12,sides:24}).rotateX(-Math.PI/2).translate(0,-.5,0),{...nc,open:.5});const Vw=[{t:.215,turn:.6,size:.95},{t:.33,turn:3.4,size:1.15},{t:.44,turn:1.9,size:1.3},{t:.56,turn:5,size:1.4}],nu=R_(),jd=on({map:nu.colour,mapRelief:nu.relief,side:In,env:.7});jd.alphaTest=.5;const kw=(i,e)=>Si(i,e,(t,n)=>{const r=1-n*2,s=Math.abs(r),o=1+.07*(1-t*15%1)*ve(.12,.25,t)*ve(.95,.8,t)*s**6,a=.3*Math.max(0,Math.sin(Math.PI*t**.75))**.85*o+.012,c=.32*s*a+.02*Math.sin(t*19+r*2)*s*s;return z(t*1.9,.55*t-.85*t*t+c-.012*dt(r,.05),r*a)}),rc=kl(Vw.map(({t:i,turn:e,size:t})=>{const n=new ae().compose(ic.getPointAt(i),new rt().setFromEuler(new nn(0,e,.12)),z(t,t,t));return yr(kw(72,18),{light:.95,glow:.5,rough:.5,coat:.2}).applyMatrix4(n)}));ys(rc,jd,Ft);Ho.build(Ft,Hd);const Ww=Array.from({length:3800},()=>{const i=.02+.6*ll()**1.7,e=ll()*He,t=z(Math.cos(e),0,Math.sin(e));return{root:ic.getPointAt(i).addScaledVector(t,Yd(i)*.97),out:t,dir:t.clone().add(z(kr(-.3,.3),kr(-.5,.2),kr(-.3,.3))),length:kr(.025,.07),radius:.0017,colour:{hue:.24,sat:.18,light:.72}}}),qw=Vl(rc,2600,al).map(({point:i,normal:e})=>{const t=e.clone().multiplyScalar(ll()<.5?1:-1);return{root:i,out:t,dir:t.clone().add(al.dir().multiplyScalar(.4)),length:kr(.012,.028),radius:.0012,colour:{hue:.24,sat:.2,light:.6}}});xn(Ft,[...Ww,...qw],{curl:.2,rootShade:.7,coat:.3,shine:.25,sway:.03,segments:3,thinFrom:2.6});const Zd=Vt(808),{rnd:Xw}=Zd,Jd=new ms({color:14206184,roughness:.03,transparent:!0,depthWrite:!1,envMapIntensity:1.5});Jd.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("gl_FragColor = vec4( outgoingLight, diffuseColor.a );",`float edge = 1.0 - saturate(dot(normal, geometry.viewDir));
    vec3 shine = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
    float gathered = pow(saturate(-dot(normal, directionalLights[0].direction) + 0.25), 2.0);
    vec3 body = diffuseColor.rgb * (0.05 + 0.9 * gathered) + shine * 1.6;
    float cover = saturate(0.1 + 0.5 * edge * edge + 0.5 * gathered + max(shine.r, max(shine.g, shine.b)));
    gl_FragColor = vec4(body, cover);`)};const iu=(i,e,t)=>Vl(i,e,Zd,(n,r)=>Math.abs(r.y)>.3).map(({point:n,normal:r})=>{const s=r.y<0?r.negate():r,o=.005+t*Xw()**3;return cr(n,s).scale(z(o,o,o*.72))});_r(vn(1,1,1,8,14),Jd,[...iu(qd,130,.026),...iu(rc,110,.034)],Ft).castShadow=!1;const{rnd:cl,rr:Ln}=Vt(4477),Yw=[{at:z(-2.7,-2.5,-1.7),size:.85},{at:z(2.5,-3,-2.6),size:.95},{at:z(-1.5,-3.5,2.6),size:.8},{at:z(3.3,-2.3,1.2),size:.75},{at:z(-4.4,-3.3,1),size:.9},{at:z(.6,-2.7,-4.6),size:.9},{at:z(5.2,-3.4,-1.2),size:.85},{at:z(-4.2,-2.4,-4.6),size:.8}],$d=Yw.map(({at:i,size:e})=>new ae().compose(i,new rt().setFromEuler(new nn(Ln(-.16,.16),cl()*He,Ln(-.16,.16))),z(e,e,e))),jw=on({matte:!0}),[Zw,Jw,Qd]=[5904912,14711332,2507807].map(jt),Go=new ft({rough:.6});for(let i=0;i<190;i++){const e=Math.sqrt((i+.5)/190)*.53,t=z(Math.cos(i*lr)*e,Oo(e)-.01,Math.sin(i*lr)*e);Go.add(It(.12,n=>.034*(1-n),{rings:2,sides:4}),({z:n})=>_i(Zw,Jw,n/.12),cr(t,z(t.x,.45,t.z)))}Go.add(Gl(new vs(Gd),()=>.06,{rings:20,sides:7}),Qd);Go.add(It(.2,Mt(i=>.07+.3*i,.02,.1),{rings:4,sides:12}).rotateX(-Math.PI/2).translate(0,-.5,0),Qd);_r(Go.geometry(),jw,$d,sn).castShadow=!1;_r(kd(15,12,6),Wd,$d,sn).castShadow=!1;const $w=Array.from({length:900},()=>{const i=cl()*He,e=Ae(.8,8,Math.sqrt(cl())),t=z(Math.cos(i),.3,Math.sin(i));return{root:z(Math.cos(i)*e,-7.5,Math.sin(i)*e),out:t,dir:z(Ln(-.28,.28),1,Ln(-.28,.28)),length:Ln(2.4,4.9),radius:Ln(.02,.04),colour:{hue:Ln(.28,.42),sat:Ln(.3,.5),light:Ln(.12,.26)}}});xn(sn,$w,{curl:.24,droop:.12,sway:.05,taper:.96,rootShade:.05,coat:.2,shine:.1,segments:8,thinFrom:40});const{rr}=Vt(228363641);Ft.updateMatrixWorld();const sc=()=>Ft.localToWorld(z(0,.05,0)),Qw=()=>sc().add(z(0,.7,0)).lerp(gt.position,.5);function Wr(i){const e=i*.42,t=3.1+.8*Math.sin(i*.33);return z(Math.cos(e)*t+.3*Math.sin(i*2.3),1.3+.9*Math.sin(i*.7)+.35*Math.sin(i*1.9),Math.sin(e)*t+.3*Math.cos(i*1.7)).add(sc())}const Kd=(i,e,t=0)=>new rt().setFromEuler(new nn(i,e,t,"YXZ")),Ha=()=>sc().add(z(-.28*Math.sin(Fe.yaw),.37,-.28*Math.cos(Fe.yaw))),ef=()=>Kd(-.06,Fe.yaw),Fe={mode:"fly",t:0,duration:rr(7,11),yaw:0};let Wi=0;const Bt={from:z(),leave:z(),arrive:z(),to:z()};function so(i,e){Fe.mode=i,Fe.t=0,Fe.duration=e}function ru(i){const e=1-i;gt.position.set(0,0,0).addScaledVector(Bt.from,e*e*e).addScaledVector(Bt.leave,3*e*e*i).addScaledVector(Bt.arrive,3*e*i*i).addScaledVector(Bt.to,i*i*i)}const Kw={swing:1.05,middle:.35,rate:3.6},eM={swing:.04,middle:.2,rate:3.6},tM={swing:.18,middle:.25,rate:.55},nM={swing:.03,middle:1.42,rate:.8},iM={swing:1.25,middle:.4,rate:4.6};function tf(i,e){let t=0;return{reset:n=>t=n,active(n){return t-=n,t<-rr(...e)&&(t=rr(...i)),t>0}}}const rM=tf([.4,.9],[1.5,4]),su=tf([2.5,4],[2.5,5]),Rn=z(),nf={fly:{move(i){Wi+=i,gt.position.copy(Wr(Wi)),!(Fe.t<=Fe.duration)&&(so("approach",2.8),Bt.from.copy(gt.position),Bt.leave.copy(gt.position).addScaledVector(Rn,1.1),Fe.yaw=Math.atan2(Rn.x,Rn.z)+rr(-.6,.6),Bt.arrive.copy(Ha()).add(z(0,1.1,0)))},stroke:i=>rM.active(i)?eM:Kw},approach:{move(i,e){Bt.to.copy(Ha()),ru(Math.min(1,Fe.t/Fe.duration)),e&&(so("perch",rr(8,12)),su.reset(-1))},stroke(){const i=Fe.t/Fe.duration,e=Math.max(0,(i-.82)/.18);return{swing:e?Ae(.5,0,e):Ae(1,.5,i),middle:Ae(.35,1.45,e),rate:Ae(3.6,4.4,i)}}},perch:{move(i,e){if(gt.position.copy(Ha()),gt.quaternion.slerp(ef(),Jt(3,i)),!e)return;so("takeoff",1.8),Wi+=2.2,Bt.from.copy(gt.position),Bt.leave.copy(gt.position).add(z(0,1.3,0));const t=Wr(Wi);Bt.arrive.copy(t).sub(Wr(Wi+.15)).multiplyScalar(6).add(t)},stroke:i=>su.active(i)?tM:nM},takeoff:{move(i,e){Bt.to.copy(Wr(Wi)),ru(rn(Fe.t/Fe.duration)),e&&so("fly",rr(8,13))},stroke:()=>iM}};let Ga=0;const hl=Wr(0);gt.position.copy(hl);function sM(i){if(Rn.lerp(gt.position.clone().sub(hl).divideScalar(Math.max(i,1e-4)),Jt(4,i)),hl.copy(gt.position),Fe.mode==="perch")return;const e=Math.hypot(Rn.x,Rn.z),t=Math.atan2(Rn.x,Rn.z),n=-.38-Math.atan2(Rn.y,e+.2)*.45,r=new nn().setFromQuaternion(gt.quaternion,"YXZ").y,s=Math.atan2(Math.sin(t-r),Math.cos(t-r));Ga+=(Gt(-s*1.4,-.5,.5)-Ga)*Jt(3,i);const o=Kd(n,t,Ga),a=Fe.mode==="approach";a&&o.slerp(ef(),rn((Fe.t/Fe.duration-.55)/.45)),(a||e>.05)&&gt.quaternion.slerp(o,Jt(a?4:3,i))}const Cn={swing:1,middle:.35,rate:3.6};let Et=0;const gi={stand:0,sip:0};function oM(i,e){const t=nf[Fe.mode].stroke(i),n=Fe.mode!=="perch";Cn.swing+=(t.swing-Cn.swing)*Jt(4,i),Cn.middle+=(t.middle-Cn.middle)*Jt(n?5:1.6,i),Cn.rate+=(t.rate-Cn.rate)*Jt(4,i),Et+=Cn.rate*i*He;const r=!n||Fe.mode==="approach"&&Fe.t/Fe.duration>.6,s=!n&&Fe.t>1&&Fe.t<Fe.duration-1.2;return gi.stand+=((r?1:0)-gi.stand)*Jt(4,i),gi.sip+=((s?1:0)-gi.sip)*Jt(1.6,i),{t:e,airborne:n,sipping:s}}function aM(){const{swing:i,middle:e}=Cn;tu.fore.forEach(t=>t.rotation.set(.05*i*Math.sin(Et-.3),-.18+.1*i*Math.cos(Et),e+i*Math.sin(Et))),tu.hind.forEach(t=>t.rotation.set(.04*i*Math.sin(Et-.6),.22+.06*i*Math.cos(Et),e+.92*i*Math.sin(Et-.38))),ro.fore.uBend.value=-.22*i*Math.cos(Et),ro.fore.uTwist.value=.2*i*Math.cos(Et+.3),ro.hind.uBend.value=-.26*i*Math.cos(Et-.38),ro.hind.uTwist.value=.16*i*Math.cos(Et-.1)}function lM({t:i,airborne:e}){const t=e?Cn.swing:0;ei.position.y=.12*t*Math.cos(Et),ei.rotation.x=.06*t*Math.sin(Et+.5),Jl.forEach((n,r)=>{const s=r?.01:e?.12:-.05;n.rotation.x=s+.05*t*Math.sin(Et-.4-r*.25)+.03*Math.sin(i*1.3-r*.4)})}function cM({t:i}){const e=rn(gi.stand);cw.forEach(({joints:t,pair:n})=>{t.forEach((r,s)=>r.rotation.z=Ae(Ua.tuck[n][s],Ua.stand[n][s],e)),t[2].rotation.z+=.04*Math.sin(i*2+n),t[0].rotation.y=Ae(Ua.yawTuck[n],0,e)})}function hM({t:i,airborne:e,sipping:t}){Id(gi.sip+(t?.02*Math.sin(i*3):0)),Pn.rotation.x=.22*gi.sip+.03*Math.sin(i*1.3),Pn.rotation.y=.04*Math.sin(i*.65),ow.forEach(({joints:n,rest:r,side:s})=>n.forEach((o,a)=>{const c=a/n.length;o.rotation.x=r[a].x+Math.sin(i*2.2-a*.35)*.012*c+(e?.004:0),o.rotation.y=r[a].y+Math.sin(i*1.7-a*.3+s*1.3)*.016*c}))}function uM(i,e){Ft.rotation.z=.025*Math.sin(e*.6)+.012*Math.sin(e*1.7),Ft.rotation.x=.02*Math.sin(e*.45),Fe.t+=i,nf[Fe.mode].move(i,Fe.t>=Fe.duration),sM(i);const t=oM(i,e);aM(),lM(t),cM(t),hM(t)}const ou={near:3,far:18},au={low:-.9,high:1.3},dM=.08,fM=480,je={dist:8,yaw:.6,pitch:.28,tDist:8,tYaw:.6,tPitch:.28,auto:0};let qi=null;const vi=new Map;let Kr=0;const rf=i=>je.tDist=Gt(je.tDist+i,ou.near,ou.far);wi.addEventListener("pointerdown",i=>{vi.set(i.pointerId,{x:i.clientX,y:i.clientY}),wi.setPointerCapture(i.pointerId),Kr=0});wi.addEventListener("pointermove",i=>{const e=vi.get(i.pointerId);if(e){if(vi.set(i.pointerId,{x:i.clientX,y:i.clientY}),vi.size===2){const[t,n]=[...vi.values()],r=Math.hypot(t.x-n.x,t.y-n.y);Kr&&rf((Kr-r)*.02),Kr=r;return}je.tYaw-=(i.clientX-e.x)*.006,je.tPitch=Gt(je.tPitch+(i.clientY-e.y)*.005,au.low,au.high)}});const sf=i=>{vi.delete(i.pointerId),Kr=0};wi.addEventListener("pointerup",sf);wi.addEventListener("pointercancel",sf);wi.addEventListener("wheel",i=>{i.preventDefault(),rf(i.deltaY*.007)},{passive:!1});function of(){yd(),innerWidth<fM&&(je.tDist=Math.max(je.tDist,10))}addEventListener("resize",of);of();function pM(i,e){qi??(qi=e.clone()),qi.lerp(e,Jt(1.5,i)),!vi.size&&!r_&&(je.auto+=i*dM);const t=Jt(5,i);je.yaw+=(je.tYaw-je.yaw)*t,je.pitch+=(je.tPitch-je.pitch)*t,je.dist+=(je.tDist-je.dist)*t;const n=je.yaw+je.auto,r=Math.cos(je.pitch)*je.dist;mi.position.set(qi.x+Math.sin(n)*r,qi.y+Math.sin(je.pitch)*je.dist,qi.z+Math.cos(n)*r),mi.lookAt(qi)}const ul=4,af=new fs,mM=new No(-1,1,1,-1,0,1),oc=new Qe(new Sl(2,2));oc.frustumCulled=!1;af.add(oc);const Vo=(i,e={})=>new en({depthTest:!1,depthWrite:!1,...e,uniforms:{source:{value:null},texel:{value:new X},frame:{value:null},glow:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source, frame; uniform vec2 texel; uniform float glow; varying vec2 vUv;
      vec3 tap(float x, float y) { return texture2D(source, vUv + texel * vec2(x, y)).rgb; }
      vec3 box(float r) { return 0.25 * (tap(-r, -r) + tap(r, -r) + tap(-r, r) + tap(r, r)); }
      void main() { ${i} }`}),gM=Vo(`
  vec3 c = box(1.0);
  gl_FragColor = vec4(c * smoothstep(0.72, 1.0, max(c.r, max(c.g, c.b))), 1.0);`),vM=Vo("gl_FragColor = vec4(box(1.0), 1.0);"),xM=Vo("gl_FragColor = vec4(0.72 * box(0.75), 1.0);",{blending:co,transparent:!0}),Va=Vo(`
  vec2 d = vUv - 0.5;
  vec3 c = texture2D(frame, vUv).rgb * (1.0 - 0.55 * smoothstep(0.12, 0.62, dot(d, d)));
  if (glow > 0.0) c += glow * box(0.75);
  gl_FragColor = vec4(c, 1.0);`);let kn=null,dl=0;zo(i=>dl=i.glow?.3:0);function yM({width:i,height:e}){if(kn&&kn.frame.width===i&&kn.frame.height===e)return kn;kn&&[kn.frame,...kn.glow].forEach(s=>s.dispose());const t=at.capabilities.isWebGL2?wu:pn,n=new t(i,e,{encoding:Dn}),r=Array.from({length:ul},(s,o)=>{const a=c=>Math.max(1,c>>o+2);return new pn(a(i),a(e),{depthBuffer:!1})});return kn={frame:n,glow:r}}function oo(i,e,t){i.uniforms.source.value=e.texture,i.uniforms.texel.value.set(1/e.width,1/e.height),oc.material=i,at.setRenderTarget(t),at.render(af,mM)}function _M(){const{frame:i,glow:e}=yM(at.domElement);if(at.autoClear=!0,at.setRenderTarget(i),at.render(sn,mi),i.depthBuffer=!1,at.autoClear=!1,dl>0){oo(gM,i,e[0]);for(let t=1;t<ul;t++)oo(vM,e[t-1],e[t]);for(let t=ul-1;t>0;t--)oo(xM,e[t],e[t-1])}Va.uniforms.frame.value=i.texture,Va.uniforms.glow.value=dl,oo(Va,e[0],null)}const wM=1/20;let lu=performance.now();function lf(){requestAnimationFrame(lf);const i=performance.now(),e=i-lu;lu=i,m_(e);const t=Math.min(e/1e3,wM);hr.value+=t,uM(t,hr.value),pM(t,Qw()),_M()}lf();
