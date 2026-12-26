var ep=Object.defineProperty;var tp=(r,e,t)=>e in r?ep(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var wt=(r,e,t)=>tp(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Au="128",np=0,Tc=1,ip=2,Sl=1,rp=2,Hr=3,Fo=0,ht=1,ei=2,Lu=1,Vn=0,Yr=1,rl=2,Ac=3,Lc=4,Ru=5,Ui=100,sp=101,op=102,Rc=103,Cc=104,ap=200,Cu=201,lp=202,cp=203,Pu=204,El=205,hp=206,up=207,dp=208,fp=209,pp=210,mp=0,gp=1,vp=2,sl=3,xp=4,yp=5,_p=6,Mp=7,No=0,wp=1,bp=2,Ji=0,Sp=1,Ep=2,Tp=3,Ap=4,Lp=5,Du=300,Tl=301,Al=302,Pc=303,Dc=304,zo=306,Ll=307,xo=1e3,Kt=1001,ol=1002,mt=1003,Ic=1004,Fc=1005,Bt=1006,Rp=1007,Bo=1008,ds=1009,Cp=1010,Pp=1011,yo=1012,Dp=1013,jr=1014,wn=1015,es=1016,Ip=1017,Fp=1018,Np=1019,Zr=1020,zp=1021,pi=1022,Pt=1023,Bp=1024,Op=1025,kp=Pt,$i=1026,ts=1027,Up=1028,Hp=1029,Vp=1030,Gp=1031,Wp=1032,qp=1033,Nc=33776,zc=33777,Bc=33778,Oc=33779,kc=35840,Uc=35841,Hc=35842,Vc=35843,Xp=36196,Gc=37492,Wc=37496,Yp=37808,jp=37809,Zp=37810,Jp=37811,$p=37812,Qp=37813,Kp=37814,em=37815,tm=37816,nm=37817,im=37818,rm=37819,sm=37820,om=37821,am=36492,lm=37840,cm=37841,hm=37842,um=37843,dm=37844,fm=37845,pm=37846,mm=37847,gm=37848,vm=37849,xm=37850,ym=37851,_m=37852,Mm=37853,wm=2200,bm=2201,Sm=2202,_o=2300,Mo=2301,ca=2302,Wi=2400,qi=2401,wo=2402,Rl=2500,Iu=2501,Fu=0,Em=1,qc=2,It=3e3,Oo=3001,Cl=3007,Pl=3002,Tm=3003,Nu=3004,zu=3005,Bu=3006,Am=3200,Ou=3201,dr=0,Lm=1,ha=7680,Rm=519,ns=35044,nr=35048,Xc="300 es";class vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const pt=[];for(let r=0;r<256;r++)pt[r]=(r<16?"0":"")+r.toString(16);const ua=Math.PI/180,al=180/Math.PI;function hn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pt[r&255]+pt[r>>8&255]+pt[r>>16&255]+pt[r>>24&255]+"-"+pt[e&255]+pt[e>>8&255]+"-"+pt[e>>16&15|64]+pt[e>>24&255]+"-"+pt[t&63|128]+pt[t>>8&255]+"-"+pt[t>>16&255]+pt[t>>24&255]+pt[n&255]+pt[n>>8&255]+pt[n>>16&255]+pt[n>>24&255]).toUpperCase()}function zt(r,e,t){return Math.max(e,Math.min(t,r))}function Cm(r,e){return(r%e+e)%e}function da(r,e,t){return(1-t)*r+t*e}function Yc(r){return(r&r-1)===0&&r!==0}function Pm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Dm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}class J{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}J.prototype.isVector2=!0;class gt{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=i[0],x=i[3],g=i[6],p=i[1],b=i[4],T=i[7],S=i[2],y=i[5],C=i[8];return s[0]=o*v+a*p+l*S,s[3]=o*x+a*b+l*y,s[6]=o*g+a*T+l*C,s[1]=c*v+h*p+u*S,s[4]=c*x+h*b+u*y,s[7]=c*g+h*T+u*C,s[2]=d*v+f*p+m*S,s[5]=d*x+f*b+m*y,s[8]=d*g+f*T+m*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){const t=Math.cos(e),n=Math.sin(e),i=this.elements,s=i[0],o=i[3],a=i[6],l=i[1],c=i[4],h=i[7];return i[0]=t*s+n*l,i[3]=t*o+n*c,i[6]=t*a+n*h,i[1]=-n*s+t*l,i[4]=-n*o+t*c,i[7]=-n*a+t*h,this}translate(e,t){const n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}gt.prototype.isMatrix3=!0;let yi;class fr{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),yi.width=e.width,yi.height=e.height;const n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}}let Im=0;class vt extends vi{constructor(e=vt.DEFAULT_IMAGE,t=vt.DEFAULT_MAPPING,n=Kt,i=Kt,s=Bt,o=Bo,a=Pt,l=ds,c=1,h=It){super(),Object.defineProperty(this,"id",{value:Im++}),this.uuid=hn(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){const i=this.image;if(i.uuid===void 0&&(i.uuid=hn()),!t&&e.images[i.uuid]===void 0){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(fa(i[o].image)):s.push(fa(i[o]))}else s=fa(i);e.images[i.uuid]={uuid:i.uuid,url:s}}n.image=i.uuid}return t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xo:e.x=e.x-Math.floor(e.x);break;case Kt:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xo:e.y=e.y-Math.floor(e.y);break;case Kt:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}}vt.DEFAULT_IMAGE=void 0;vt.DEFAULT_MAPPING=Du;vt.prototype.isTexture=!0;function fa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fr.getDataURL(r):r.data?{data:Array.prototype.slice.call(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class ke{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,T=(f+1)/2,S=(g+1)/2,y=(h+d)/4,C=(u+v)/4,I=(m+x)/4;return b>T&&b>S?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=y/n,s=C/n):T>S?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=y/i,s=I/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=C/s,i=I/s),this.set(n,i,s,t),this}let p=Math.sqrt((x-m)*(x-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(p)<.001&&(p=1),this.x=(x-m)/p,this.y=(u-v)/p,this.z=(d-h)/p,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}ke.prototype.isVector4=!0;class En extends vi{constructor(e,t,n){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new ke(0,0,e,t),this.scissorTest=!1,this.viewport=new ke(0,0,e,t),n=n||{},this.texture=new vt(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Bt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}En.prototype.isWebGLRenderTarget=!0;class ku extends En{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}}ku.prototype.isWebGLMultisampleRenderTarget=!0;class rt{constructor(e=0,t=0,n=0,i=1){this._x=e,this._y=t,this._z=n,this._w=i}static slerp(e,t,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,i)}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let x=1-a;const g=l*d+c*f+h*m+u*v,p=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){const S=Math.sqrt(b),y=Math.atan2(S,g*p);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S}const T=a*p;if(l=l*x+d*T,c=c*x+f*T,h=h*x+m*T,u=u*x+v*T,x===1-a){const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}rt.prototype.isQuaternion=!0;class w{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,h=l*n+a*t-s*i,u=l*i+s*n-o*t,d=-s*t-o*n-a*i;return this.x=c*l+d*-s+h*-a-u*-o,this.y=h*l+d*-o+u*-s-c*-a,this.z=u*l+d*-a+c*-o-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}w.prototype.isVector3=!0;const pa=new w,jc=new rt;class qt{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const h=e[l],u=e[l+1],d=e[l+2];h<t&&(t=h),u<n&&(n=u),d<i&&(i=d),h>s&&(s=h),u>o&&(o=u),d>a&&(a=d)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const h=e.getX(l),u=e.getY(l),d=e.getZ(l);h<t&&(t=h),u<n&&(n=u),d<i&&(i=d),h>s&&(s=h),u>o&&(o=u),d>a&&(a=d)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Sr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new w),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new w),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);const t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox),ma.applyMatrix4(e.matrixWorld),this.union(ma));const n=e.children;for(let i=0,s=n.length;i<s;i++)this.expandByObject(n[i]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new w),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Sr),Sr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),ws.subVectors(this.max,Er),_i.subVectors(e.a,Er),Mi.subVectors(e.b,Er),wi.subVectors(e.c,Er),Pn.subVectors(Mi,_i),Dn.subVectors(wi,Mi),li.subVectors(_i,wi);let t=[0,-Pn.z,Pn.y,0,-Dn.z,Dn.y,0,-li.z,li.y,Pn.z,0,-Pn.x,Dn.z,0,-Dn.x,li.z,0,-li.x,-Pn.y,Pn.x,0,-Dn.y,Dn.x,0,-li.y,li.x,0];return!ga(t,_i,Mi,wi,ws)||(t=[1,0,0,0,1,0,0,0,1],!ga(t,_i,Mi,wi,ws))?!1:(bs.crossVectors(Pn,Dn),t=[bs.x,bs.y,bs.z],ga(t,_i,Mi,wi,ws))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new w),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Sr.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(Sr).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}qt.prototype.isBox3=!0;const gn=[new w,new w,new w,new w,new w,new w,new w,new w],Sr=new w,ma=new qt,_i=new w,Mi=new w,wi=new w,Pn=new w,Dn=new w,li=new w,Er=new w,ws=new w,bs=new w,ci=new w;function ga(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ci.fromArray(r,s);const a=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=e.dot(ci),c=t.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fm=new qt,Zc=new w,va=new w,xa=new w;class pr{constructor(e=new w,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Fm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new w),t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new qt),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){xa.subVectors(e,this.center);const t=xa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.add(xa.multiplyScalar(i/n)),this.radius+=i}return this}union(e){return va.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(Zc.copy(e.center).add(va)),this.expandByPoint(Zc.copy(e.center).sub(va)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vn=new w,ya=new w,Ss=new w,In=new w,_a=new w,Es=new w,Ma=new w;class mr{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new w),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new w),t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.direction).multiplyScalar(t).add(this.origin),vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ya.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),In.copy(this.origin).sub(ya);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ss),a=In.dot(this.direction),l=-In.dot(Ss),c=In.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=s*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(u).add(this.origin),i&&i.copy(Ss).multiplyScalar(d).add(ya),f}intersectSphere(e,t){vn.subVectors(e.center,this.origin);const n=vn.dot(this.direction),i=vn.dot(vn)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||n!==n)&&(n=s),(o<i||i!==i)&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,n,i,s){_a.subVectors(t,e),Es.subVectors(n,e),Ma.crossVectors(_a,Es);let o=this.direction.dot(Ma),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;In.subVectors(this.origin,e);const l=a*this.direction.dot(Es.crossVectors(In,Es));if(l<0)return null;const c=a*this.direction.dot(_a.cross(In));if(c<0||l+c>o)return null;const h=-a*In.dot(Ma);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,s,o,a,l,c,h,u,d,f,m,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),o=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,zm)}lookAt(e,t,n){const i=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Fn.crossVectors(n,Ft),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Fn.crossVectors(n,Ft)),Fn.normalize(),Ts.crossVectors(Ft,Fn),i[0]=Fn.x,i[4]=Ts.x,i[8]=Ft.x,i[1]=Fn.y,i[5]=Ts.y,i[9]=Ft.y,i[2]=Fn.z,i[6]=Ts.z,i[10]=Ft.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],x=n[10],g=n[14],p=n[3],b=n[7],T=n[11],S=n[15],y=i[0],C=i[4],I=i[8],N=i[12],O=i[1],U=i[5],k=i[9],A=i[13],P=i[2],D=i[6],R=i[10],q=i[14],$=i[3],j=i[7],oe=i[11],ne=i[15];return s[0]=o*y+a*O+l*P+c*$,s[4]=o*C+a*U+l*D+c*j,s[8]=o*I+a*k+l*R+c*oe,s[12]=o*N+a*A+l*q+c*ne,s[1]=h*y+u*O+d*P+f*$,s[5]=h*C+u*U+d*D+f*j,s[9]=h*I+u*k+d*R+f*oe,s[13]=h*N+u*A+d*q+f*ne,s[2]=m*y+v*O+x*P+g*$,s[6]=m*C+v*U+x*D+g*j,s[10]=m*I+v*k+x*R+g*oe,s[14]=m*N+v*A+x*q+g*ne,s[3]=p*y+b*O+T*P+S*$,s[7]=p*C+b*U+T*D+S*j,s[11]=p*I+b*k+T*R+S*oe,s[15]=p*N+b*A+T*q+S*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],x=e[11],g=e[15];return m*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+x*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+g*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],x=e[14],g=e[15],p=u*x*c-v*d*c+v*l*f-a*x*f-u*l*g+a*d*g,b=m*d*c-h*x*c-m*l*f+o*x*f+h*l*g-o*d*g,T=h*v*c-m*u*c+m*a*f-o*v*f-h*a*g+o*u*g,S=m*u*l-h*v*l-m*a*d+o*v*d+h*a*x-o*u*x,y=t*p+n*b+i*T+s*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/y;return e[0]=p*C,e[1]=(v*d*s-u*x*s-v*i*f+n*x*f+u*i*g-n*d*g)*C,e[2]=(a*x*s-v*l*s+v*i*c-n*x*c-a*i*g+n*l*g)*C,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*C,e[4]=b*C,e[5]=(h*x*s-m*d*s+m*i*f-t*x*f-h*i*g+t*d*g)*C,e[6]=(m*l*s-o*x*s-m*i*c+t*x*c+o*i*g-t*l*g)*C,e[7]=(o*d*s-h*l*s+h*i*c-t*d*c-o*i*f+t*l*f)*C,e[8]=T*C,e[9]=(m*u*s-h*v*s-m*n*f+t*v*f+h*n*g-t*u*g)*C,e[10]=(o*v*s-m*a*s+m*n*c-t*v*c-o*n*g+t*a*g)*C,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*C,e[12]=S*C,e[13]=(h*v*i-m*u*i+m*n*d-t*v*d-h*n*x+t*u*x)*C,e[14]=(m*a*i-o*v*i-m*n*l+t*v*l+o*n*x-t*a*x)*C,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,m=s*u,v=o*h,x=o*u,g=a*u,p=l*c,b=l*h,T=l*u,S=n.x,y=n.y,C=n.z;return i[0]=(1-(v+g))*S,i[1]=(f+T)*S,i[2]=(m-b)*S,i[3]=0,i[4]=(f-T)*y,i[5]=(1-(d+g))*y,i[6]=(x+p)*y,i[7]=0,i[8]=(m+b)*C,i[9]=(x-p)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=bi.set(i[0],i[1],i[2]).length();const o=bi.set(i[4],i[5],i[6]).length(),a=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],jt.copy(this);const c=1/s,h=1/o,u=1/a;return jt.elements[0]*=c,jt.elements[1]*=c,jt.elements[2]*=c,jt.elements[4]*=h,jt.elements[5]*=h,jt.elements[6]*=h,jt.elements[8]*=u,jt.elements[9]*=u,jt.elements[10]*=u,t.setFromRotationMatrix(jt),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o){o===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,l=2*s/(t-e),c=2*s/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),d=-(o+s)/(o-s),f=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=c,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,s,o){const a=this.elements,l=1/(t-e),c=1/(n-i),h=1/(o-s),u=(t+e)*l,d=(n+i)*c,f=(o+s)*h;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=-2*h,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}he.prototype.isMatrix4=!0;const bi=new w,jt=new he,Nm=new w(0,0,0),zm=new w(1,1,1),Fn=new w,Ts=new w,Ft=new w,Jc=new he,$c=new rt;class Ln{constructor(e=0,t=0,n=0,i=Ln.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._order=i||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,n){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,n)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new w(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}Ln.prototype.isEuler=!0;Ln.DefaultOrder="XYZ";Ln.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class Bm{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}}let Om=0;const Qc=new w,Si=new rt,xn=new he,As=new w,Tr=new w,km=new w,Um=new rt,Kc=new w(1,0,0),eh=new w(0,1,0),th=new w(0,0,1),Hm={type:"added"},nh={type:"removed"};class Ue extends vi{constructor(){super(),Object.defineProperty(this,"id",{value:Om++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DefaultUp.clone();const e=new w,t=new Ln,n=new rt,i=new w(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new gt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ue.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new Bm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.multiply(Si),this}rotateOnWorldAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.premultiply(Si),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?As.copy(e):As.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Tr,As,this.up):xn.lookAt(As,Tr,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),Si.setFromRotationMatrix(xn),this.quaternion.premultiply(Si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Hm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nh)),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(nh)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new w),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new rt),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,km),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new w),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Um,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new w),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Ue.DefaultUp=new w(0,1,0);Ue.DefaultMatrixAutoUpdate=!0;Ue.prototype.isObject3D=!0;const wa=new w,Vm=new w,Gm=new gt;class on{constructor(e=new w(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=wa.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new w),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new w);const n=e.delta(wa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(n).multiplyScalar(s).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new w),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gm.getNormalMatrix(e),i=this.coplanarPoint(wa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}on.prototype.isPlane=!0;const Zt=new w,yn=new w,ba=new w,_n=new w,Ei=new w,Ti=new w,ih=new w,Sa=new w,Ea=new w,Ta=new w;class ut{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),i=new w),i.subVectors(n,t),Zt.subVectors(e,t),i.cross(Zt);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Zt.subVectors(i,t),yn.subVectors(n,t),ba.subVectors(e,t);const o=Zt.dot(Zt),a=Zt.dot(yn),l=Zt.dot(ba),c=yn.dot(yn),h=yn.dot(ba),u=o*c-a*a;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new w),u===0)return s.set(-2,-1,-1);const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_n),_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getUV(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,_n),l.set(0,0),l.addScaledVector(s,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(a,_n.z),l}static isFrontFacing(e,t,n,i){return Zt.subVectors(n,t),yn.subVectors(e,t),Zt.cross(yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zt.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Zt.cross(yn).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new w),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ut.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new on),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ut.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return ut.getUV(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ut.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ut.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new w);const n=this.a,i=this.b,s=this.c;let o,a;Ei.subVectors(i,n),Ti.subVectors(s,n),Sa.subVectors(e,n);const l=Ei.dot(Sa),c=Ti.dot(Sa);if(l<=0&&c<=0)return t.copy(n);Ea.subVectors(e,i);const h=Ei.dot(Ea),u=Ti.dot(Ea);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ei,o);Ta.subVectors(e,s);const f=Ei.dot(Ta),m=Ti.dot(Ta);if(m>=0&&f<=m)return t.copy(s);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ti,a);const x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return ih.subVectors(s,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(ih,a);const g=1/(x+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Ei,o).addScaledVector(Ti,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let Wm=0;function ft(){Object.defineProperty(this,"id",{value:Wm++}),this.uuid=hn(),this.name="",this.type="Material",this.fog=!0,this.blending=Yr,this.side=Fo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Pu,this.blendDst=El,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=sl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}ft.prototype=Object.assign(Object.create(vi.prototype),{constructor:ft,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(r){if(r!==void 0)for(const e in r){const t=r[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===Lu;continue}const n=this[e];if(n===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}n&&n.isColor?n.set(t):n&&n.isVector3&&t&&t.isVector3?n.copy(t):this[e]=t}},toJSON:function(r){const e=r===void 0||typeof r=="string";e&&(r={textures:{},images:{}});const t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(r).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(r).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(r).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(r).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(r).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(r).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(r).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(r).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(r).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(r).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(r).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(r).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(r).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(r).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(r).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(r).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(r).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(t.blending=this.blending),this.side!==Fo&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function n(i){const s=[];for(const o in i){const a=i[o];delete a.metadata,s.push(a)}return s}if(e){const i=n(r.textures),s=n(r.images);i.length>0&&(t.textures=i),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(r){this.name=r.name,this.fog=r.fog,this.blending=r.blending,this.side=r.side,this.vertexColors=r.vertexColors,this.opacity=r.opacity,this.transparent=r.transparent,this.blendSrc=r.blendSrc,this.blendDst=r.blendDst,this.blendEquation=r.blendEquation,this.blendSrcAlpha=r.blendSrcAlpha,this.blendDstAlpha=r.blendDstAlpha,this.blendEquationAlpha=r.blendEquationAlpha,this.depthFunc=r.depthFunc,this.depthTest=r.depthTest,this.depthWrite=r.depthWrite,this.stencilWriteMask=r.stencilWriteMask,this.stencilFunc=r.stencilFunc,this.stencilRef=r.stencilRef,this.stencilFuncMask=r.stencilFuncMask,this.stencilFail=r.stencilFail,this.stencilZFail=r.stencilZFail,this.stencilZPass=r.stencilZPass,this.stencilWrite=r.stencilWrite;const e=r.clippingPlanes;let t=null;if(e!==null){const n=e.length;t=new Array(n);for(let i=0;i!==n;++i)t[i]=e[i].clone()}return this.clippingPlanes=t,this.clipIntersection=r.clipIntersection,this.clipShadows=r.clipShadows,this.shadowSide=r.shadowSide,this.colorWrite=r.colorWrite,this.precision=r.precision,this.polygonOffset=r.polygonOffset,this.polygonOffsetFactor=r.polygonOffsetFactor,this.polygonOffsetUnits=r.polygonOffsetUnits,this.dithering=r.dithering,this.alphaTest=r.alphaTest,this.alphaToCoverage=r.alphaToCoverage,this.premultipliedAlpha=r.premultipliedAlpha,this.visible=r.visible,this.toneMapped=r.toneMapped,this.userData=JSON.parse(JSON.stringify(r.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(ft.prototype,"needsUpdate",{set:function(r){r===!0&&this.version++}});const Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jt={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Aa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function La(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ra(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}class ae{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=Cm(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+t):n+t-n*t,s=2*n-i;this.r=Aa(s,i,e+1/3),this.g=Aa(s,i,e),this.b=Aa(s,i,e-1/3)}return this}setStyle(e){function t(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let i;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(i[1],10))/255,this.g=Math.min(255,parseInt(i[2],10))/255,this.b=Math.min(255,parseInt(i[3],10))/255,t(i[4]),this;if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(i[1],10))/100,this.g=Math.min(100,parseInt(i[2],10))/100,this.b=Math.min(100,parseInt(i[3],10))/100,t(i[4]),this;break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const a=parseFloat(i[1])/360,l=parseInt(i[2],10)/100,c=parseInt(i[3],10)/100;return t(i[4]),this.setHSL(a,l,c)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const i=n[1],s=i.length;if(s===3)return this.r=parseInt(i.charAt(0)+i.charAt(0),16)/255,this.g=parseInt(i.charAt(1)+i.charAt(1),16)/255,this.b=parseInt(i.charAt(2)+i.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(i.charAt(0)+i.charAt(1),16)/255,this.g=parseInt(i.charAt(2)+i.charAt(3),16)/255,this.b=parseInt(i.charAt(4)+i.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){const t=Uu[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){const n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});const t=this.r,n=this.g,i=this.b,s=Math.max(t,n,i),o=Math.min(t,n,i);let a,l;const c=(o+s)/2;if(o===s)a=0,l=0;else{const h=s-o;switch(l=c<=.5?h/(s+o):h/(2-s-o),s){case t:a=(n-i)/h+(n<i?6:0);break;case n:a=(i-t)/h+2;break;case i:a=(t-n)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(Jt),Jt.h+=e,Jt.s+=t,Jt.l+=n,this.setHSL(Jt.h,Jt.s,Jt.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jt),e.getHSL(Ls);const n=da(Jt.h,Ls.h,t),i=da(Jt.s,Ls.s,t),s=da(Jt.l,Ls.l,t);return this.setHSL(n,i,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}ae.NAMES=Uu;ae.prototype.isColor=!0;ae.prototype.r=1;ae.prototype.g=1;ae.prototype.b=1;class fs extends ft{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}}fs.prototype.isMeshBasicMaterial=!0;const Je=new w,Rs=new J;class qe{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=ns,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){const t=this.array;let n=0;for(let i=0,s=e.length;i<s;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),o=new ae),t[n++]=o.r,t[n++]=o.g,t[n++]=o.b}return this}copyVector2sArray(e){const t=this.array;let n=0;for(let i=0,s=e.length;i<s;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),o=new J),t[n++]=o.x,t[n++]=o.y}return this}copyVector3sArray(e){const t=this.array;let n=0;for(let i=0,s=e.length;i<s;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),o=new w),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z}return this}copyVector4sArray(e){const t=this.array;let n=0;for(let i=0,s=e.length;i<s;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),o=new ke),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z,t[n++]=o.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Je.fromBufferAttribute(this,t),Je.applyMatrix3(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Je.x=this.getX(t),Je.y=this.getY(t),Je.z=this.getZ(t),Je.applyMatrix4(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Je.x=this.getX(t),Je.y=this.getY(t),Je.z=this.getZ(t),Je.applyNormalMatrix(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Je.x=this.getX(t),Je.y=this.getY(t),Je.z=this.getZ(t),Je.transformDirection(e),this.setXYZ(t,Je.x,Je.y,Je.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ns&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}qe.prototype.isBufferAttribute=!0;class rh extends qe{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class Hu extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vu extends qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qm extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}}qm.prototype.isFloat16BufferAttribute=!0;class Fe extends qe{constructor(e,t,n){super(new Float32Array(e),t,n)}}function Gu(r){if(r.length===0)return-1/0;let e=r[0];for(let t=1,n=r.length;t<n;++t)r[t]>e&&(e=r[t]);return e}let Xm=0;const rn=new he,Ca=new Ue,Ai=new w,Nt=new qt,Ar=new qt,dt=new w;class Pe extends vi{constructor(){super(),Object.defineProperty(this,"id",{value:Xm++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gu(e)>65535?Vu:Hu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new gt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return Ca.lookAt(e),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Fe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Nt.setFromBufferAttribute(s),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(e){const n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(dt.addVectors(Nt.min,Ar.min),Nt.expandByPoint(dt),dt.addVectors(Nt.max,Ar.max),Nt.expandByPoint(dt)):(Nt.expandByPoint(Ar.min),Nt.expandByPoint(Ar.max))}Nt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)dt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(dt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dt.fromBufferAttribute(a,c),l&&(Ai.fromBufferAttribute(e,c),dt.add(Ai)),i=Math.max(i,n.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,s=t.normal.array,o=t.uv.array,a=i.length/3;t.tangent===void 0&&this.setAttribute("tangent",new qe(new Float32Array(4*a),4));const l=t.tangent.array,c=[],h=[];for(let O=0;O<a;O++)c[O]=new w,h[O]=new w;const u=new w,d=new w,f=new w,m=new J,v=new J,x=new J,g=new w,p=new w;function b(O,U,k){u.fromArray(i,O*3),d.fromArray(i,U*3),f.fromArray(i,k*3),m.fromArray(o,O*2),v.fromArray(o,U*2),x.fromArray(o,k*2),d.sub(u),f.sub(u),v.sub(m),x.sub(m);const A=1/(v.x*x.y-x.x*v.y);isFinite(A)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(A),p.copy(f).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(A),c[O].add(g),c[U].add(g),c[k].add(g),h[O].add(p),h[U].add(p),h[k].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let O=0,U=T.length;O<U;++O){const k=T[O],A=k.start,P=k.count;for(let D=A,R=A+P;D<R;D+=3)b(n[D+0],n[D+1],n[D+2])}const S=new w,y=new w,C=new w,I=new w;function N(O){C.fromArray(s,O*3),I.copy(C);const U=c[O];S.copy(U),S.sub(C.multiplyScalar(C.dot(U))).normalize(),y.crossVectors(I,U);const A=y.dot(h[O])<0?-1:1;l[O*4]=S.x,l[O*4+1]=S.y,l[O*4+2]=S.z,l[O*4+3]=A}for(let O=0,U=T.length;O<U;++O){const k=T[O],A=k.start,P=k.count;for(let D=A,R=A+P;D<R;D+=3)N(n[D+0]),N(n[D+1]),N(n[D+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new w,s=new w,o=new w,a=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const i in n){if(e.attributes[i]===void 0)continue;const o=n[i].array,a=e.attributes[i],l=a.array,c=a.itemSize*t,h=Math.min(l.length,o.length-c);for(let u=0,d=c;u<h;u++,d++)o[d]=l[u]}return this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,x=l.length;v<x;v++){f=l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new Pe().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}Pe.prototype.isBufferGeometry=!0;const sh=new he,Li=new mr,Pa=new pr,Nn=new w,zn=new w,Bn=new w,Da=new w,Ia=new w,Fa=new w,Cs=new w,Ps=new w,Ds=new w,Is=new J,Fs=new J,Ns=new J,Na=new w,zs=new w;class Qe extends Ue{constructor(e=new Pe,t=new fs){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),e.ray.intersectsSphere(Pa)===!1)||(sh.copy(s).invert(),Li.copy(e.ray).applyMatrix4(sh),n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1))return;let o;if(n.isBufferGeometry){const a=n.index,l=n.attributes.position,c=n.morphAttributes.position,h=n.morphTargetsRelative,u=n.attributes.uv,d=n.attributes.uv2,f=n.groups,m=n.drawRange;if(a!==null)if(Array.isArray(i))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=i[g.materialIndex],b=Math.max(g.start,m.start),T=Math.min(g.start+g.count,m.start+m.count);for(let S=b,y=T;S<y;S+=3){const C=a.getX(S),I=a.getX(S+1),N=a.getX(S+2);o=Bs(this,p,e,Li,l,c,h,u,d,C,I,N),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const b=a.getX(g),T=a.getX(g+1),S=a.getX(g+2);o=Bs(this,i,e,Li,l,c,h,u,d,b,T,S),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=i[g.materialIndex],b=Math.max(g.start,m.start),T=Math.min(g.start+g.count,m.start+m.count);for(let S=b,y=T;S<y;S+=3){const C=S,I=S+1,N=S+2;o=Bs(this,p,e,Li,l,c,h,u,d,C,I,N),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const b=g,T=g+1,S=g+2;o=Bs(this,i,e,Li,l,c,h,u,d,b,T,S),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}Qe.prototype.isMesh=!0;function Ym(r,e,t,n,i,s,o,a){let l;if(e.side===ht?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side!==ei,a),l===null)return null;zs.copy(a),zs.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(zs);return c<t.near||c>t.far?null:{distance:c,point:zs.clone(),object:r}}function Bs(r,e,t,n,i,s,o,a,l,c,h,u){Nn.fromBufferAttribute(i,c),zn.fromBufferAttribute(i,h),Bn.fromBufferAttribute(i,u);const d=r.morphTargetInfluences;if(e.morphTargets&&s&&d){Cs.set(0,0,0),Ps.set(0,0,0),Ds.set(0,0,0);for(let m=0,v=s.length;m<v;m++){const x=d[m],g=s[m];x!==0&&(Da.fromBufferAttribute(g,c),Ia.fromBufferAttribute(g,h),Fa.fromBufferAttribute(g,u),o?(Cs.addScaledVector(Da,x),Ps.addScaledVector(Ia,x),Ds.addScaledVector(Fa,x)):(Cs.addScaledVector(Da.sub(Nn),x),Ps.addScaledVector(Ia.sub(zn),x),Ds.addScaledVector(Fa.sub(Bn),x)))}Nn.add(Cs),zn.add(Ps),Bn.add(Ds)}r.isSkinnedMesh&&e.skinning&&(r.boneTransform(c,Nn),r.boneTransform(h,zn),r.boneTransform(u,Bn));const f=Ym(r,e,t,n,Nn,zn,Bn,Na);if(f){a&&(Is.fromBufferAttribute(a,c),Fs.fromBufferAttribute(a,h),Ns.fromBufferAttribute(a,u),f.uv=ut.getUV(Na,Nn,zn,Bn,Is,Fs,Ns,new J)),l&&(Is.fromBufferAttribute(l,c),Fs.fromBufferAttribute(l,h),Ns.fromBufferAttribute(l,u),f.uv2=ut.getUV(Na,Nn,zn,Bn,Is,Fs,Ns,new J));const m={a:c,b:h,c:u,normal:new w,materialIndex:0};ut.getNormal(Nn,zn,Bn,m.normal),f.face=m}return f}class Dl extends Pe{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function m(v,x,g,p,b,T,S,y,C,I,N){const O=T/C,U=S/I,k=T/2,A=S/2,P=y/2,D=C+1,R=I+1;let q=0,$=0;const j=new w;for(let oe=0;oe<R;oe++){const ne=oe*U-A;for(let me=0;me<D;me++){const ge=me*O-k;j[v]=ge*p,j[x]=ne*b,j[g]=P,c.push(j.x,j.y,j.z),j[v]=0,j[x]=0,j[g]=y>0?1:-1,h.push(j.x,j.y,j.z),u.push(me/C),u.push(1-oe/I),q+=1}}for(let oe=0;oe<I;oe++)for(let ne=0;ne<C;ne++){const me=d+ne+D*oe,ge=d+ne+D*(oe+1),V=d+(ne+1)+D*(oe+1),He=d+(ne+1)+D*oe;l.push(me,ge,He),l.push(ge,V,He),$+=6}a.addGroup(f,$,N),f+=$,d+=q}}}function ir(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function xt(r){const e={};for(let t=0;t<r.length;t++){const n=ir(r[t]);for(const i in n)e[i]=n[i]}return e}const jm={clone:ir,merge:xt};var Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gt extends ft{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}Gt.prototype.isShaderMaterial=!0;class Il extends Ue{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new w),this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}Il.prototype.isCamera=!0;class St extends Il{constructor(e=50,t=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return al*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}St.prototype.isPerspectiveCamera=!0;const Ri=90,Ci=1;class Fl extends Ue{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;const i=new St(Ri,Ci,e,t);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new w(1,0,0)),this.add(i);const s=new St(Ri,Ci,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new w(-1,0,0)),this.add(s);const o=new St(Ri,Ci,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(new w(0,1,0)),this.add(o);const a=new St(Ri,Ci,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new w(0,-1,0)),this.add(a);const l=new St(Ri,Ci,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new w(0,0,1)),this.add(l);const c=new St(Ri,Ci,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new w(0,0,-1)),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,s,o,a,l,c]=this.children,h=e.xr.enabled,u=e.getRenderTarget();e.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=d,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(u),e.xr.enabled=h}}class ko extends vt{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Tl,a=a!==void 0?a:pi,super(e,t,n,i,s,o,a,l,c,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}ko.prototype.isCubeTexture=!0;class Wu extends En{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new ko(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bt,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Pt,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dl(5,5,5),s=new Gt({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ht,blending:Vn});s.uniforms.tEquirect.value=t;const o=new Qe(i,s),a=t.minFilter;return t.minFilter===Bo&&(t.minFilter=Bt),new Fl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}Wu.prototype.isWebGLCubeRenderTarget=!0;class Uo extends vt{constructor(e,t,n,i,s,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,s,u,d),this.image={data:e||null,width:t||1,height:n||1},this.magFilter=c!==void 0?c:mt,this.minFilter=h!==void 0?h:mt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Uo.prototype.isDataTexture=!0;const Pi=new pr,Os=new w;class Ho{constructor(e=new on,t=new on,n=new on,i=new on,s=new on,o=new on){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7],d=n[8],f=n[9],m=n[10],v=n[11],x=n[12],g=n[13],p=n[14],b=n[15];return t[0].setComponents(a-i,u-l,v-d,b-x).normalize(),t[1].setComponents(a+i,u+l,v+d,b+x).normalize(),t[2].setComponents(a+s,u+c,v+f,b+g).normalize(),t[3].setComponents(a-s,u-c,v-f,b-g).normalize(),t[4].setComponents(a-o,u-h,v-m,b-p).normalize(),t[5].setComponents(a+o,u+h,v+m,b+p).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Os.x=i.normal.x>0?e.max.x:e.min.x,Os.y=i.normal.y>0?e.max.y:e.min.y,Os.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Os)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qu(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function $m(r,e){const t=e.isWebGL2,n=new WeakMap;function i(c,h){const u=c.array,d=c.usage,f=r.createBuffer();r.bindBuffer(h,f),r.bufferData(h,u,d),c.onUploadCallback();let m=5126;return u instanceof Float32Array?m=5126:u instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):u instanceof Uint16Array?c.isFloat16BufferAttribute?t?m=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):m=5123:u instanceof Int16Array?m=5122:u instanceof Uint32Array?m=5125:u instanceof Int32Array?m=5124:u instanceof Int8Array?m=5120:u instanceof Uint8Array&&(m=5121),{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version}}function s(c,h,u){const d=h.array,f=h.updateRange;r.bindBuffer(u,c),f.count===-1?r.bufferSubData(u,0,d):(t?r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1)}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(r.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u===void 0?n.set(c,i(c,h)):u.version<c.version&&(s(u.buffer,c,h),u.version=c.version)}return{get:o,remove:a,update:l}}class Vo extends Pe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],v=[],x=[];for(let g=0;g<h;g++){const p=g*d-o;for(let b=0;b<c;b++){const T=b*u-s;m.push(T,-p,0),v.push(0,0,1),x.push(b/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let p=0;p<a;p++){const b=p+c*g,T=p+c*(g+1),S=p+1+c*(g+1),y=p+1+c*g;f.push(b,T,y),f.push(T,S,y)}this.setIndex(f),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(x,2))}}var Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,tg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig="vec3 transformed = vec3( position );",rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,mg=`#define PI 3.141592653589793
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
}`,gg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`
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
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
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
}`,Fg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,Ng=`#ifdef USE_LIGHTMAP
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
#endif`,Bg=`uniform bool receiveShadow;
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
#endif`,Og=`#if defined( USE_ENVMAP )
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
#endif`,kg=`ToonMaterial material;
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
#define Material_LightProbeLOD( material )	(0)`,Hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,Gg=`PhysicalMaterial material;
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
#endif`,Wg=`struct PhysicalMaterial {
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
}`,qg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,jg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Qg=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,s0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,l0=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#ifdef USE_SHADOWMAP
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
#endif`,M0=`#ifdef USE_SHADOWMAP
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
#endif`,w0=`#ifdef USE_SHADOWMAP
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
#endif`,b0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,I0=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,F0=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,N0=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,z0=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,B0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,O0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,k0=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`#include <envmap_common_pars_fragment>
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#include <common>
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
}`,Y0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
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
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform vec3 diffuse;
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
}`,Q0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,sv=`#define TOON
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
}`,ov=`#define TOON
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
}`,av=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,cv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
}`,uv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 color;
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
}`,gv=`#include <common>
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
}`,vv=`uniform vec3 diffuse;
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
}`,xv=`uniform float rotation;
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
}`;const Le={alphamap_fragment:Qm,alphamap_pars_fragment:Km,alphatest_fragment:eg,aomap_fragment:tg,aomap_pars_fragment:ng,begin_vertex:ig,beginnormal_vertex:rg,bsdfs:sg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,cube_uv_reflection_fragment:gg,defaultnormal_vertex:vg,displacementmap_pars_vertex:xg,displacementmap_vertex:yg,emissivemap_fragment:_g,emissivemap_pars_fragment:Mg,encodings_fragment:wg,encodings_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:Eg,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Og,envmap_vertex:Lg,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Pg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ig,lightmap_fragment:Fg,lightmap_pars_fragment:Ng,lights_lambert_vertex:zg,lights_pars_begin:Bg,lights_toon_fragment:kg,lights_toon_pars_fragment:Ug,lights_phong_fragment:Hg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Wg,lights_fragment_begin:qg,lights_fragment_maps:Xg,lights_fragment_end:Yg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:$g,map_fragment:Qg,map_pars_fragment:Kg,map_particle_fragment:e0,map_particle_pars_fragment:t0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphnormal_vertex:r0,morphtarget_pars_vertex:s0,morphtarget_vertex:o0,normal_fragment_begin:a0,normal_fragment_maps:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:d0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:v0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:M0,shadowmap_vertex:w0,shadowmask_pars_fragment:b0,skinbase_vertex:S0,skinning_pars_vertex:E0,skinning_vertex:T0,skinnormal_vertex:A0,specularmap_fragment:L0,specularmap_pars_fragment:R0,tonemapping_fragment:C0,tonemapping_pars_fragment:P0,transmissionmap_fragment:D0,transmissionmap_pars_fragment:I0,uv_pars_fragment:F0,uv_pars_vertex:N0,uv_vertex:z0,uv2_pars_fragment:B0,uv2_pars_vertex:O0,uv2_vertex:k0,worldpos_vertex:U0,background_frag:H0,background_vert:V0,cube_frag:G0,cube_vert:W0,depth_frag:q0,depth_vert:X0,distanceRGBA_frag:Y0,distanceRGBA_vert:j0,equirect_frag:Z0,equirect_vert:J0,linedashed_frag:$0,linedashed_vert:Q0,meshbasic_frag:K0,meshbasic_vert:ev,meshlambert_frag:tv,meshlambert_vert:nv,meshmatcap_frag:iv,meshmatcap_vert:rv,meshtoon_frag:sv,meshtoon_vert:ov,meshphong_frag:av,meshphong_vert:lv,meshphysical_frag:cv,meshphysical_vert:hv,normal_frag:uv,normal_vert:dv,points_frag:fv,points_vert:pv,shadow_frag:mv,shadow_vert:gv,sprite_frag:vv,sprite_vert:xv},te={common:{diffuse:{value:new ae(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new gt},uv2Transform:{value:new gt},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new gt}},sprite:{diffuse:{value:new ae(15658734)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new gt}}},an={basic:{uniforms:xt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:xt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.fog,te.lights,{emissive:{value:new ae(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:xt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:xt([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:xt([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new ae(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:xt([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:xt([te.points,te.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:xt([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:xt([te.common,te.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:xt([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Le.normal_vert,fragmentShader:Le.normal_frag},sprite:{uniforms:xt([te.sprite,te.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},cube:{uniforms:xt([te.envmap,{opacity:{value:1}}]),vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:xt([te.common,te.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:xt([te.lights,te.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};an.physical={uniforms:xt([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new J(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new ae(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};function yv(r,e,t,n,i){const s=new ae(0);let o=0,a,l,c=null,h=0,u=null;function d(m,v,x,g){let p=v.isScene===!0?v.background:null;p&&p.isTexture&&(p=e.get(p));const b=r.xr,T=b.getSession&&b.getSession();T&&T.environmentBlendMode==="additive"&&(p=null),p===null?f(s,o):p&&p.isColor&&(f(p,1),g=!0),(r.autoClear||g)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),p&&(p.isCubeTexture||p.mapping===zo)?(l===void 0&&(l=new Qe(new Dl(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:ir(an.cube.uniforms),vertexShader:an.cube.vertexShader,fragmentShader:an.cube.fragmentShader,side:ht,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,y,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p._needsFlipEnvMap?-1:1,(c!==p||h!==p.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,c=p,h=p.version,u=r.toneMapping),m.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Qe(new Vo(2,2),new Gt({name:"BackgroundMaterial",uniforms:ir(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Fo,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||h!==p.version||u!==r.toneMapping)&&(a.material.needsUpdate=!0,c=p,h=p.version,u=r.toneMapping),m.unshift(a,a.geometry,a.material,0,0,null))}function f(m,v){t.buffers.color.setClear(m.r,m.g,m.b,v,i)}return{getClearColor:function(){return s},setClearColor:function(m,v=1){s.set(m),o=v,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,f(s,o)},render:d}}function _v(r,e,t,n){const i=r.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=v(null);let c=l;function h(A,P,D,R,q){let $=!1;if(o){const j=m(R,D,P);c!==j&&(c=j,d(c.object)),$=x(R,q),$&&g(R,q)}else{const j=P.wireframe===!0;(c.geometry!==R.id||c.program!==D.id||c.wireframe!==j)&&(c.geometry=R.id,c.program=D.id,c.wireframe=j,$=!0)}A.isInstancedMesh===!0&&($=!0),q!==null&&t.update(q,34963),$&&(C(A,P,D,R),q!==null&&r.bindBuffer(34963,t.get(q).buffer))}function u(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function d(A){return n.isWebGL2?r.bindVertexArray(A):s.bindVertexArrayOES(A)}function f(A){return n.isWebGL2?r.deleteVertexArray(A):s.deleteVertexArrayOES(A)}function m(A,P,D){const R=D.wireframe===!0;let q=a[A.id];q===void 0&&(q={},a[A.id]=q);let $=q[P.id];$===void 0&&($={},q[P.id]=$);let j=$[R];return j===void 0&&(j=v(u()),$[R]=j),j}function v(A){const P=[],D=[],R=[];for(let q=0;q<i;q++)P[q]=0,D[q]=0,R[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:R,object:A,attributes:{},index:null}}function x(A,P){const D=c.attributes,R=A.attributes;let q=0;for(const $ in R){const j=D[$],oe=R[$];if(j===void 0||j.attribute!==oe||j.data!==oe.data)return!0;q++}return c.attributesNum!==q||c.index!==P}function g(A,P){const D={},R=A.attributes;let q=0;for(const $ in R){const j=R[$],oe={};oe.attribute=j,j.data&&(oe.data=j.data),D[$]=oe,q++}c.attributes=D,c.attributesNum=q,c.index=P}function p(){const A=c.newAttributes;for(let P=0,D=A.length;P<D;P++)A[P]=0}function b(A){T(A,0)}function T(A,P){const D=c.newAttributes,R=c.enabledAttributes,q=c.attributeDivisors;D[A]=1,R[A]===0&&(r.enableVertexAttribArray(A),R[A]=1),q[A]!==P&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,P),q[A]=P)}function S(){const A=c.newAttributes,P=c.enabledAttributes;for(let D=0,R=P.length;D<R;D++)P[D]!==A[D]&&(r.disableVertexAttribArray(D),P[D]=0)}function y(A,P,D,R,q,$){n.isWebGL2===!0&&(D===5124||D===5125)?r.vertexAttribIPointer(A,P,D,q,$):r.vertexAttribPointer(A,P,D,R,q,$)}function C(A,P,D,R){if(n.isWebGL2===!1&&(A.isInstancedMesh||R.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;p();const q=R.attributes,$=D.getAttributes(),j=P.defaultAttributeValues;for(const oe in $){const ne=$[oe];if(ne>=0){const me=q[oe];if(me!==void 0){const ge=me.normalized,V=me.itemSize,He=t.get(me);if(He===void 0)continue;const Ae=He.buffer,pe=He.type,de=He.bytesPerElement;if(me.isInterleavedBufferAttribute){const be=me.data,Ee=be.stride,Te=me.offset;be&&be.isInstancedInterleavedBuffer?(T(ne,be.meshPerAttribute),R._maxInstanceCount===void 0&&(R._maxInstanceCount=be.meshPerAttribute*be.count)):b(ne),r.bindBuffer(34962,Ae),y(ne,V,pe,ge,Ee*de,Te*de)}else me.isInstancedBufferAttribute?(T(ne,me.meshPerAttribute),R._maxInstanceCount===void 0&&(R._maxInstanceCount=me.meshPerAttribute*me.count)):b(ne),r.bindBuffer(34962,Ae),y(ne,V,pe,ge,0,0)}else if(oe==="instanceMatrix"){const ge=t.get(A.instanceMatrix);if(ge===void 0)continue;const V=ge.buffer,He=ge.type;T(ne+0,1),T(ne+1,1),T(ne+2,1),T(ne+3,1),r.bindBuffer(34962,V),r.vertexAttribPointer(ne+0,4,He,!1,64,0),r.vertexAttribPointer(ne+1,4,He,!1,64,16),r.vertexAttribPointer(ne+2,4,He,!1,64,32),r.vertexAttribPointer(ne+3,4,He,!1,64,48)}else if(oe==="instanceColor"){const ge=t.get(A.instanceColor);if(ge===void 0)continue;const V=ge.buffer,He=ge.type;T(ne,1),r.bindBuffer(34962,V),r.vertexAttribPointer(ne,3,He,!1,12,0)}else if(j!==void 0){const ge=j[oe];if(ge!==void 0)switch(ge.length){case 2:r.vertexAttrib2fv(ne,ge);break;case 3:r.vertexAttrib3fv(ne,ge);break;case 4:r.vertexAttrib4fv(ne,ge);break;default:r.vertexAttrib1fv(ne,ge)}}}}S()}function I(){U();for(const A in a){const P=a[A];for(const D in P){const R=P[D];for(const q in R)f(R[q].object),delete R[q];delete P[D]}delete a[A]}}function N(A){if(a[A.id]===void 0)return;const P=a[A.id];for(const D in P){const R=P[D];for(const q in R)f(R[q].object),delete R[q];delete P[D]}delete a[A.id]}function O(A){for(const P in a){const D=a[P];if(D[A.id]===void 0)continue;const R=D[A.id];for(const q in R)f(R[q].object),delete R[q];delete D[A.id]}}function U(){k(),c!==l&&(c=l,d(c.object))}function k(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:U,resetDefaultState:k,dispose:I,releaseStatesOfGeometry:N,releaseStatesOfProgram:O,initAttributes:p,enableAttribute:b,disableUnusedAttributes:S}}function Mv(r,e,t,n){const i=n.isWebGL2;let s;function o(c){s=c}function a(c,h){r.drawArrays(s,c,h),t.update(h,s,1)}function l(c,h,u){if(u===0)return;let d,f;if(i)d=r,f="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[f](s,c,h,u),t.update(h,s,u)}this.setMode=o,this.render=a,this.renderInstances=l}function wv(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(y){if(y==="highp"){if(r.getShaderPrecisionFormat(35633,36338).precision>0&&r.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(35633,36337).precision>0&&r.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&r instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=t.logarithmicDepthBuffer===!0,h=r.getParameter(34930),u=r.getParameter(35660),d=r.getParameter(3379),f=r.getParameter(34076),m=r.getParameter(34921),v=r.getParameter(36347),x=r.getParameter(36348),g=r.getParameter(36349),p=u>0,b=o||e.has("OES_texture_float"),T=p&&b,S=o?r.getParameter(36183):0;return{isWebGL2:o,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:p,floatFragmentTextures:b,floatVertexTextures:T,maxSamples:S}}function bv(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new on,a=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d,f){const m=u.length!==0||d||n!==0||i;return i=d,t=h(u,f,0),n=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,c()},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,g=r.get(u);if(!i||m===null||m.length===0||s&&!x)s?h(null):c();else{const p=s?0:n,b=p*4;let T=g.clippingState||null;l.value=T,T=h(m,d,b,f);for(let S=0;S!==b;++S)T[S]=t[S];g.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let x=null;if(v!==0){if(x=l.value,m!==!0||x===null){const g=f+v*4,p=d.matrixWorldInverse;a.getNormalMatrix(p),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,T=f;b!==v;++b,T+=4)o.copy(u[b]).applyMatrix4(p,a),o.normal.toArray(x,T),x[T+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function Sv(r){let e=new WeakMap;function t(o,a){return a===Pc?o.mapping=Tl:a===Dc&&(o.mapping=Al),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Pc||a===Dc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=r.getRenderTarget(),h=new Wu(l.height/2);return h.fromEquirectangularTexture(r,o),e.set(o,h),r.setRenderTarget(c),o.addEventListener("dispose",i),t(h.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Ev(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Tv(r,e,t,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)e.update(d[m],34962);const f=u.morphAttributes;for(const m in f){const v=f[m];for(let x=0,g=v.length;x<g;x++)e.update(v[x],34962)}}function c(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const p=f.array;v=f.version;for(let b=0,T=p.length;b<T;b+=3){const S=p[b+0],y=p[b+1],C=p[b+2];d.push(S,y,y,C,C,S)}}else{const p=m.array;v=m.version;for(let b=0,T=p.length/3-1;b<T;b+=3){const S=b+0,y=b+1,C=b+2;d.push(S,y,y,C,C,S)}}const x=new(Gu(d)>65535?Vu:Hu)(d,1);x.version=v;const g=s.get(u);g&&e.remove(g),s.set(u,x)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Av(r,e,t,n){const i=n.isWebGL2;let s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,f){r.drawElements(s,f,a,d*l),t.update(f,s,1)}function u(d,f,m){if(m===0)return;let v,x;if(i)v=r,x="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](s,f,a,d*l,m),t.update(f,s,m)}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u}function Lv(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Rv(r,e){return r[0]-e[0]}function Cv(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Pv(r){const e={},t=new Float32Array(8),n=[];for(let s=0;s<8;s++)n[s]=[s,0];function i(s,o,a,l){const c=s.morphTargetInfluences,h=c===void 0?0:c.length;let u=e[o.id];if(u===void 0){u=[];for(let x=0;x<h;x++)u[x]=[x,0];e[o.id]=u}for(let x=0;x<h;x++){const g=u[x];g[0]=x,g[1]=c[x]}u.sort(Cv);for(let x=0;x<8;x++)x<h&&u[x][1]?(n[x][0]=u[x][0],n[x][1]=u[x][1]):(n[x][0]=Number.MAX_SAFE_INTEGER,n[x][1]=0);n.sort(Rv);const d=a.morphTargets&&o.morphAttributes.position,f=a.morphNormals&&o.morphAttributes.normal;let m=0;for(let x=0;x<8;x++){const g=n[x],p=g[0],b=g[1];p!==Number.MAX_SAFE_INTEGER&&b?(d&&o.getAttribute("morphTarget"+x)!==d[p]&&o.setAttribute("morphTarget"+x,d[p]),f&&o.getAttribute("morphNormal"+x)!==f[p]&&o.setAttribute("morphNormal"+x,f[p]),t[x]=b,m+=b):(d&&o.hasAttribute("morphTarget"+x)===!0&&o.deleteAttribute("morphTarget"+x),f&&o.hasAttribute("morphNormal"+x)===!0&&o.deleteAttribute("morphNormal"+x),t[x]=0)}const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",t)}return{update:i}}function Dv(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);return i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Xu extends vt{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=mt,this.minFilter=mt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Xu.prototype.isDataTexture2DArray=!0;class Yu extends vt{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=mt,this.minFilter=mt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Yu.prototype.isDataTexture3D=!0;const ju=new vt,Iv=new Xu,Fv=new Yu,Zu=new ko,oh=[],ah=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function gr(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=oh[i];if(s===void 0&&(s=new Float32Array(i),oh[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Tt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function _t(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ju(r,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Nv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function zv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2fv(this.addr,e),_t(t,e)}}function Bv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;r.uniform3fv(this.addr,e),_t(t,e)}}function Ov(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4fv(this.addr,e),_t(t,e)}}function kv(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(Tt(t,n))return;hh.set(n),r.uniformMatrix2fv(this.addr,!1,hh),_t(t,n)}}function Uv(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(Tt(t,n))return;ch.set(n),r.uniformMatrix3fv(this.addr,!1,ch),_t(t,n)}}function Hv(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(Tt(t,n))return;lh.set(n),r.uniformMatrix4fv(this.addr,!1,lh),_t(t,n)}}function Vv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Gv(r,e){const t=this.cache;Tt(t,e)||(r.uniform2iv(this.addr,e),_t(t,e))}function Wv(r,e){const t=this.cache;Tt(t,e)||(r.uniform3iv(this.addr,e),_t(t,e))}function qv(r,e){const t=this.cache;Tt(t,e)||(r.uniform4iv(this.addr,e),_t(t,e))}function Xv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Yv(r,e){const t=this.cache;Tt(t,e)||(r.uniform2uiv(this.addr,e),_t(t,e))}function jv(r,e){const t=this.cache;Tt(t,e)||(r.uniform3uiv(this.addr,e),_t(t,e))}function Zv(r,e){const t=this.cache;Tt(t,e)||(r.uniform4uiv(this.addr,e),_t(t,e))}function Jv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.safeSetTexture2D(e||ju,i)}function $v(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fv,i)}function Qv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.safeSetTextureCube(e||Zu,i)}function Kv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Iv,i)}function ex(r){switch(r){case 5126:return Nv;case 35664:return zv;case 35665:return Bv;case 35666:return Ov;case 35674:return kv;case 35675:return Uv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return qv;case 5125:return Xv;case 36294:return Yv;case 36295:return jv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return Kv}}function tx(r,e){r.uniform1fv(this.addr,e)}function nx(r,e){const t=gr(e,this.size,2);r.uniform2fv(this.addr,t)}function ix(r,e){const t=gr(e,this.size,3);r.uniform3fv(this.addr,t)}function rx(r,e){const t=gr(e,this.size,4);r.uniform4fv(this.addr,t)}function sx(r,e){const t=gr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ox(r,e){const t=gr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ax(r,e){const t=gr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function lx(r,e){r.uniform1iv(this.addr,e)}function cx(r,e){r.uniform2iv(this.addr,e)}function hx(r,e){r.uniform3iv(this.addr,e)}function ux(r,e){r.uniform4iv(this.addr,e)}function dx(r,e){r.uniform1uiv(this.addr,e)}function fx(r,e){r.uniform2uiv(this.addr,e)}function px(r,e){r.uniform3uiv(this.addr,e)}function mx(r,e){r.uniform4uiv(this.addr,e)}function gx(r,e,t){const n=e.length,i=Ju(t,n);r.uniform1iv(this.addr,i);for(let s=0;s!==n;++s)t.safeSetTexture2D(e[s]||ju,i[s])}function vx(r,e,t){const n=e.length,i=Ju(t,n);r.uniform1iv(this.addr,i);for(let s=0;s!==n;++s)t.safeSetTextureCube(e[s]||Zu,i[s])}function xx(r){switch(r){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return rx;case 35674:return sx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return dx;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35680:case 36300:case 36308:case 36293:return vx}}function yx(r,e,t){this.id=r,this.addr=t,this.cache=[],this.setValue=ex(e.type)}function $u(r,e,t){this.id=r,this.addr=t,this.cache=[],this.size=e.size,this.setValue=xx(e.type)}$u.prototype.updateCache=function(r){const e=this.cache;r instanceof Float32Array&&e.length!==r.length&&(this.cache=new Float32Array(r.length)),_t(e,r)};function Qu(r){this.id=r,this.seq=[],this.map={}}Qu.prototype.setValue=function(r,e,t){const n=this.seq;for(let i=0,s=n.length;i!==s;++i){const o=n[i];o.setValue(r,e[o.id],t)}};const za=/(\w+)(\])?(\[|\.)?/g;function uh(r,e){r.seq.push(e),r.map[e.id]=e}function _x(r,e,t){const n=r.name,i=n.length;for(za.lastIndex=0;;){const s=za.exec(n),o=za.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){uh(t,c===void 0?new yx(a,r,e):new $u(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Qu(a),uh(t,u)),t=u}}}function Gn(r,e){this.seq=[],this.map={};const t=r.getProgramParameter(e,35718);for(let n=0;n<t;++n){const i=r.getActiveUniform(e,n),s=r.getUniformLocation(e,i.name);_x(i,s,this)}}Gn.prototype.setValue=function(r,e,t,n){const i=this.map[e];i!==void 0&&i.setValue(r,t,n)};Gn.prototype.setOptional=function(r,e,t){const n=e[t];n!==void 0&&this.setValue(r,t,n)};Gn.upload=function(r,e,t,n){for(let i=0,s=e.length;i!==s;++i){const o=e[i],a=t[o.id];a.needsUpdate!==!1&&o.setValue(r,a.value,n)}};Gn.seqWithValue=function(r,e){const t=[];for(let n=0,i=r.length;n!==i;++n){const s=r[n];s.id in e&&t.push(s)}return t};function dh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}let Mx=0;function wx(r){const e=r.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function Ku(r){switch(r){case It:return["Linear","( value )"];case Oo:return["sRGB","( value )"];case Pl:return["RGBE","( value )"];case Nu:return["RGBM","( value, 7.0 )"];case zu:return["RGBM","( value, 16.0 )"];case Bu:return["RGBD","( value, 256.0 )"];case Cl:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case Tm:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function fh(r,e,t){const n=r.getShaderParameter(e,35713),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=r.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+i+wx(s)}function Lr(r,e){const t=Ku(e);return"vec4 "+r+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function bx(r,e){const t=Ku(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Sx(r,e){let t;switch(e){case Sp:t="Linear";break;case Ep:t="Reinhard";break;case Tp:t="OptimizedCineon";break;case Ap:t="ACESFilmic";break;case Lp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ex(r){return[r.extensionDerivatives||r.envMapCubeUV||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Vr).join(`
`)}function Tx(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ax(r,e){const t={},n=r.getProgramParameter(e,35721);for(let i=0;i<n;i++){const o=r.getActiveAttrib(e,i).name;t[o]=r.getAttribLocation(e,o)}return t}function Vr(r){return r!==""}function ph(r,e){return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(r){return r.replace(Lx,Rx)}function Rx(r,e){const t=Le[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return ll(t)}const Cx=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(r){return r.replace(Px,ed).replace(Cx,Dx)}function Dx(r,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),ed(r,e,t,n)}function ed(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function vh(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ix(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===rp?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Hr&&(e="SHADOWMAP_TYPE_VSM"),e}function Fx(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Tl:case Al:e="ENVMAP_TYPE_CUBE";break;case zo:case Ll:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nx(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Al:case Ll:e="ENVMAP_MODE_REFRACTION";break}return e}function zx(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case No:e="ENVMAP_BLENDING_MULTIPLY";break;case wp:e="ENVMAP_BLENDING_MIX";break;case bp:e="ENVMAP_BLENDING_ADD";break}return e}function Bx(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Ix(t),c=Fx(t),h=Nx(t),u=zx(t),d=r.gammaFactor>0?r.gammaFactor:1,f=t.isWebGL2?"":Ex(t),m=Tx(s),v=i.createProgram();let x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=[m].filter(Vr).join(`
`),x.length>0&&(x+=`
`),g=[f,m].filter(Vr).join(`
`),g.length>0&&(g+=`
`)):(x=[vh(t),"#define SHADER_NAME "+t.shaderName,m,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+d,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),g=[f,vh(t),"#define SHADER_NAME "+t.shaderName,m,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Le.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",Le.encodings_pars_fragment,t.map?Lr("mapTexelToLinear",t.mapEncoding):"",t.matcap?Lr("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?Lr("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?Lr("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?Lr("lightMapTexelToLinear",t.lightMapEncoding):"",bx("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),o=ll(o),o=ph(o,t),o=mh(o,t),a=ll(a),a=ph(a,t),a=mh(a,t),o=gh(o),a=gh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Xc?"":"out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=p+x+o,T=p+g+a,S=dh(i,35633,b),y=dh(i,35632,T);if(i.attachShader(v,S),i.attachShader(v,y),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),r.debug.checkShaderErrors){const N=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(S).trim(),U=i.getShaderInfoLog(y).trim();let k=!0,A=!0;if(i.getProgramParameter(v,35714)===!1){k=!1;const P=fh(i,S,"vertex"),D=fh(i,y,"fragment");console.error("THREE.WebGLProgram: shader error: ",i.getError(),"35715",i.getProgramParameter(v,35715),"gl.getProgramInfoLog",N,P,D)}else N!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",N):(O===""||U==="")&&(A=!1);A&&(this.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:x},fragmentShader:{log:U,prefix:g}})}i.deleteShader(S),i.deleteShader(y);let C;this.getUniforms=function(){return C===void 0&&(C=new Gn(i,v)),C};let I;return this.getAttributes=function(){return I===void 0&&(I=Ax(i,v)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=y,this}function Ox(r,e,t,n,i,s){const o=[],a=n.isWebGL2,l=n.logarithmicDepthBuffer,c=n.floatVertexTextures,h=n.maxVertexUniforms,u=n.vertexTextures;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},m=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function v(y){const I=y.skeleton.bones;if(c)return 1024;{const O=Math.floor((h-20)/4),U=Math.min(O,I.length);return U<I.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+I.length+" bones. This GPU supports "+U+"."),0):U}}function x(y){let C;return y&&y.isTexture?C=y.encoding:y&&y.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),C=y.texture.encoding):C=It,C}function g(y,C,I,N,O){const U=N.fog,k=y.isMeshStandardMaterial?N.environment:null,A=e.get(y.envMap||k),P=f[y.type],D=O.isSkinnedMesh?v(O):0;y.precision!==null&&(d=n.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let R,q;if(P){const oe=an[P];R=oe.vertexShader,q=oe.fragmentShader}else R=y.vertexShader,q=y.fragmentShader;const $=r.getRenderTarget();return{isWebGL2:a,shaderID:P,shaderName:y.type,vertexShader:R,fragmentShader:q,defines:y.defines,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,instancing:O.isInstancedMesh===!0,instancingColor:O.isInstancedMesh===!0&&O.instanceColor!==null,supportsVertexTextures:u,outputEncoding:$!==null?x($.texture):r.outputEncoding,map:!!y.map,mapEncoding:x(y.map),matcap:!!y.matcap,matcapEncoding:x(y.matcap),envMap:!!A,envMapMode:A&&A.mapping,envMapEncoding:x(A),envMapCubeUV:!!A&&(A.mapping===zo||A.mapping===Ll),lightMap:!!y.lightMap,lightMapEncoding:x(y.lightMap),aoMap:!!y.aoMap,emissiveMap:!!y.emissiveMap,emissiveMapEncoding:x(y.emissiveMap),bumpMap:!!y.bumpMap,normalMap:!!y.normalMap,objectSpaceNormalMap:y.normalMapType===Lm,tangentSpaceNormalMap:y.normalMapType===dr,clearcoatMap:!!y.clearcoatMap,clearcoatRoughnessMap:!!y.clearcoatRoughnessMap,clearcoatNormalMap:!!y.clearcoatNormalMap,displacementMap:!!y.displacementMap,roughnessMap:!!y.roughnessMap,metalnessMap:!!y.metalnessMap,specularMap:!!y.specularMap,alphaMap:!!y.alphaMap,gradientMap:!!y.gradientMap,sheen:!!y.sheen,transmissionMap:!!y.transmissionMap,combine:y.combine,vertexTangents:y.normalMap&&y.vertexTangents,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&O.geometry&&O.geometry.attributes.color&&O.geometry.attributes.color.itemSize===4,vertexUvs:!!y.map||!!y.bumpMap||!!y.normalMap||!!y.specularMap||!!y.alphaMap||!!y.emissiveMap||!!y.roughnessMap||!!y.metalnessMap||!!y.clearcoatMap||!!y.clearcoatRoughnessMap||!!y.clearcoatNormalMap||!!y.displacementMap||!!y.transmissionMap,uvsVertexOnly:!(y.map||y.bumpMap||y.normalMap||y.specularMap||y.alphaMap||y.emissiveMap||y.roughnessMap||y.metalnessMap||y.clearcoatNormalMap||y.transmissionMap)&&!!y.displacementMap,fog:!!U,useFog:y.fog,fogExp2:U&&U.isFogExp2,flatShading:!!y.flatShading,sizeAttenuation:y.sizeAttenuation,logarithmicDepthBuffer:l,skinning:y.skinning&&D>0,maxBones:D,useVertexTexture:c,morphTargets:y.morphTargets,morphNormals:y.morphNormals,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:y.toneMapped?r.toneMapping:Ji,physicallyCorrectLights:r.physicallyCorrectLights,premultipliedAlpha:y.premultipliedAlpha,alphaTest:y.alphaTest,doubleSided:y.side===ei,flipSided:y.side===ht,depthPacking:y.depthPacking!==void 0?y.depthPacking:!1,index0AttributeName:y.index0AttributeName,extensionDerivatives:y.extensions&&y.extensions.derivatives,extensionFragDepth:y.extensions&&y.extensions.fragDepth,extensionDrawBuffers:y.extensions&&y.extensions.drawBuffers,extensionShaderTextureLOD:y.extensions&&y.extensions.shaderTextureLOD,rendererExtensionFragDepth:a||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:a||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:a||t.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){const C=[];if(y.shaderID?C.push(y.shaderID):(C.push(y.fragmentShader),C.push(y.vertexShader)),y.defines!==void 0)for(const I in y.defines)C.push(I),C.push(y.defines[I]);if(y.isRawShaderMaterial===!1){for(let I=0;I<m.length;I++)C.push(y[m[I]]);C.push(r.outputEncoding),C.push(r.gammaFactor)}return C.push(y.customProgramCacheKey),C.join()}function b(y){const C=f[y.type];let I;if(C){const N=an[C];I=jm.clone(N.uniforms)}else I=y.uniforms;return I}function T(y,C){let I;for(let N=0,O=o.length;N<O;N++){const U=o[N];if(U.cacheKey===C){I=U,++I.usedTimes;break}}return I===void 0&&(I=new Bx(r,C,y,i),o.push(I)),I}function S(y){if(--y.usedTimes===0){const C=o.indexOf(y);o[C]=o[o.length-1],o.pop(),y.destroy()}}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:S,programs:o}}function kx(){let r=new WeakMap;function e(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function t(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Ux(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.program!==e.program?r.program.id-e.program.id:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Hx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function xh(r){const e=[];let t=0;const n=[],i=[],s={id:-1};function o(){t=0,n.length=0,i.length=0}function a(d,f,m,v,x,g){let p=e[t];const b=r.get(m);return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,program:b.program||s,groupOrder:v,renderOrder:d.renderOrder,z:x,group:g},e[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.program=b.program||s,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function l(d,f,m,v,x,g){const p=a(d,f,m,v,x,g);(m.transparent===!0?i:n).push(p)}function c(d,f,m,v,x,g){const p=a(d,f,m,v,x,g);(m.transparent===!0?i:n).unshift(p)}function h(d,f){n.length>1&&n.sort(d||Ux),i.length>1&&i.sort(f||Hx)}function u(){for(let d=t,f=e.length;d<f;d++){const m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.program=null,m.group=null}}return{opaque:n,transparent:i,init:o,push:l,unshift:c,finish:u,sort:h}}function Vx(r){let e=new WeakMap;function t(i,s){let o;return e.has(i)===!1?(o=new xh(r),e.set(i,[o])):s>=e.get(i).length?(o=new xh(r),e.get(i).push(o)):o=e.get(i)[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new ae};break;case"SpotLight":t={position:new w,direction:new w,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new w,halfWidth:new w,halfHeight:new w};break}return r[e.id]=t,t}}}function Wx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let qx=0;function Xx(r,e){return(e.castShadow?1:0)-(r.castShadow?1:0)}function Yx(r,e){const t=new Gx,n=Wx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let h=0;h<9;h++)i.probe.push(new w);const s=new w,o=new he,a=new he;function l(h){let u=0,d=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let m=0,v=0,x=0,g=0,p=0,b=0,T=0,S=0;h.sort(Xx);for(let C=0,I=h.length;C<I;C++){const N=h[C],O=N.color,U=N.intensity,k=N.distance,A=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=O.r*U,d+=O.g*U,f+=O.b*U;else if(N.isLightProbe)for(let P=0;P<9;P++)i.probe[P].addScaledVector(N.sh.coefficients[P],U);else if(N.isDirectionalLight){const P=t.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const D=N.shadow,R=n.get(N);R.shadowBias=D.bias,R.shadowNormalBias=D.normalBias,R.shadowRadius=D.radius,R.shadowMapSize=D.mapSize,i.directionalShadow[m]=R,i.directionalShadowMap[m]=A,i.directionalShadowMatrix[m]=N.shadow.matrix,b++}i.directional[m]=P,m++}else if(N.isSpotLight){const P=t.get(N);if(P.position.setFromMatrixPosition(N.matrixWorld),P.color.copy(O).multiplyScalar(U),P.distance=k,P.coneCos=Math.cos(N.angle),P.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),P.decay=N.decay,N.castShadow){const D=N.shadow,R=n.get(N);R.shadowBias=D.bias,R.shadowNormalBias=D.normalBias,R.shadowRadius=D.radius,R.shadowMapSize=D.mapSize,i.spotShadow[x]=R,i.spotShadowMap[x]=A,i.spotShadowMatrix[x]=N.shadow.matrix,S++}i.spot[x]=P,x++}else if(N.isRectAreaLight){const P=t.get(N);P.color.copy(O).multiplyScalar(U),P.halfWidth.set(N.width*.5,0,0),P.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=P,g++}else if(N.isPointLight){const P=t.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),P.distance=N.distance,P.decay=N.decay,N.castShadow){const D=N.shadow,R=n.get(N);R.shadowBias=D.bias,R.shadowNormalBias=D.normalBias,R.shadowRadius=D.radius,R.shadowMapSize=D.mapSize,R.shadowCameraNear=D.camera.near,R.shadowCameraFar=D.camera.far,i.pointShadow[v]=R,i.pointShadowMap[v]=A,i.pointShadowMatrix[v]=N.shadow.matrix,T++}i.point[v]=P,v++}else if(N.isHemisphereLight){const P=t.get(N);P.skyColor.copy(N.color).multiplyScalar(U),P.groundColor.copy(N.groundColor).multiplyScalar(U),i.hemi[p]=P,p++}}g>0&&(e.isWebGL2||r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=te.LTC_FLOAT_1,i.rectAreaLTC2=te.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=te.LTC_HALF_1,i.rectAreaLTC2=te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const y=i.hash;(y.directionalLength!==m||y.pointLength!==v||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==p||y.numDirectionalShadows!==b||y.numPointShadows!==T||y.numSpotShadows!==S)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=T,i.spotShadowMatrix.length=S,y.directionalLength=m,y.pointLength=v,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=p,y.numDirectionalShadows=b,y.numPointShadows=T,y.numSpotShadows=S,i.version=qx++)}function c(h,u){let d=0,f=0,m=0,v=0,x=0;const g=u.matrixWorldInverse;for(let p=0,b=h.length;p<b;p++){const T=h[p];if(T.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(T.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(T.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(g),a.identity(),o.copy(T.matrixWorld),o.premultiply(g),a.extractRotation(o),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(g),S.direction.normalize(),x++}}}return{setup:l,setupView:c,state:i}}function yh(r,e){const t=new Yx(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(){t.setup(n)}function c(u){t.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jx(r,e){let t=new WeakMap;function n(s,o=0){let a;return t.has(s)===!1?(a=new yh(r,e),t.set(s,[a])):o>=t.get(s).length?(a=new yh(r,e),t.get(s).push(a)):a=t.get(s)[o],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class Nl extends ft{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=Am,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}Nl.prototype.isMeshDepthMaterial=!0;class td extends ft{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new w,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}td.prototype.isMeshDistanceMaterial=!0;var Zx=`uniform sampler2D shadow_pass;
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
}`,Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function nd(r,e,t){let n=new Ho;const i=new J,s=new J,o=new ke,a=[],l=[],c={},h=t.maxTextureSize,u={0:ht,1:Fo,2:ei},d=new Gt({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:Jx,fragmentShader:Zx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Pe;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qe(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl,this.render=function(y,C,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;const N=r.getRenderTarget(),O=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Vn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);for(let A=0,P=y.length;A<P;A++){const D=y[A],R=D.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);const q=R.getFrameExtents();if(i.multiply(q),s.copy(R.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/q.x),i.x=s.x*q.x,R.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/q.y),i.y=s.y*q.y,R.mapSize.y=s.y)),R.map===null&&!R.isPointLightShadow&&this.type===Hr){const j={minFilter:Bt,magFilter:Bt,format:Pt};R.map=new En(i.x,i.y,j),R.map.texture.name=D.name+".shadowMap",R.mapPass=new En(i.x,i.y,j),R.camera.updateProjectionMatrix()}if(R.map===null){const j={minFilter:mt,magFilter:mt,format:Pt};R.map=new En(i.x,i.y,j),R.map.texture.name=D.name+".shadowMap",R.camera.updateProjectionMatrix()}r.setRenderTarget(R.map),r.clear();const $=R.getViewportCount();for(let j=0;j<$;j++){const oe=R.getViewport(j);o.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),k.viewport(o),R.updateMatrices(D,j),n=R.getFrustum(),S(C,I,R.camera,D,this.type)}!R.isPointLightShadow&&this.type===Hr&&g(R,I),R.needsUpdate=!1}x.needsUpdate=!1,r.setRenderTarget(N,O,U)};function g(y,C){const I=e.update(v);d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,r.setRenderTarget(y.mapPass),r.clear(),r.renderBufferDirect(C,null,I,d,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,r.setRenderTarget(y.map),r.clear(),r.renderBufferDirect(C,null,I,f,v,null)}function p(y,C,I){const N=y<<0|C<<1|I<<2;let O=a[N];return O===void 0&&(O=new Nl({depthPacking:Ou,morphTargets:y,skinning:C}),a[N]=O),O}function b(y,C,I){const N=y<<0|C<<1|I<<2;let O=l[N];return O===void 0&&(O=new td({morphTargets:y,skinning:C}),l[N]=O),O}function T(y,C,I,N,O,U,k){let A=null,P=p,D=y.customDepthMaterial;if(N.isPointLight===!0&&(P=b,D=y.customDistanceMaterial),D===void 0){let R=!1;I.morphTargets===!0&&(R=C.morphAttributes&&C.morphAttributes.position&&C.morphAttributes.position.length>0);let q=!1;y.isSkinnedMesh===!0&&(I.skinning===!0?q=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",y));const $=y.isInstancedMesh===!0;A=P(R,q,$)}else A=D;if(r.localClippingEnabled&&I.clipShadows===!0&&I.clippingPlanes.length!==0){const R=A.uuid,q=I.uuid;let $=c[R];$===void 0&&($={},c[R]=$);let j=$[q];j===void 0&&(j=A.clone(),$[q]=j),A=j}return A.visible=I.visible,A.wireframe=I.wireframe,k===Hr?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:u[I.side],A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,N.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(A.referencePosition.setFromMatrixPosition(N.matrixWorld),A.nearDistance=O,A.farDistance=U),A}function S(y,C,I,N,O){if(y.visible===!1)return;if(y.layers.test(C.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&O===Hr)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);const A=e.update(y),P=y.material;if(Array.isArray(P)){const D=A.groups;for(let R=0,q=D.length;R<q;R++){const $=D[R],j=P[$.materialIndex];if(j&&j.visible){const oe=T(y,A,j,N,I.near,I.far,O);r.renderBufferDirect(I,null,A,oe,y,$)}}}else if(P.visible){const D=T(y,A,P,N,I.near,I.far,O);r.renderBufferDirect(I,null,A,D,y,null)}}const k=y.children;for(let A=0,P=k.length;A<P;A++)S(k[A],C,I,N,O)}}function $x(r,e,t){const n=t.isWebGL2;function i(){let L=!1;const Q=new ke;let ee=null;const fe=new ke(0,0,0,0);return{setMask:function(X){ee!==X&&!L&&(r.colorMask(X,X,X,X),ee=X)},setLocked:function(X){L=X},setClear:function(X,ve,Ve,st,ri){ri===!0&&(X*=st,ve*=st,Ve*=st),Q.set(X,ve,Ve,st),fe.equals(Q)===!1&&(r.clearColor(X,ve,Ve,st),fe.copy(Q))},reset:function(){L=!1,ee=null,fe.set(-1,0,0,0)}}}function s(){let L=!1,Q=null,ee=null,fe=null;return{setTest:function(X){X?me(2929):ge(2929)},setMask:function(X){Q!==X&&!L&&(r.depthMask(X),Q=X)},setFunc:function(X){if(ee!==X){if(X)switch(X){case mp:r.depthFunc(512);break;case gp:r.depthFunc(519);break;case vp:r.depthFunc(513);break;case sl:r.depthFunc(515);break;case xp:r.depthFunc(514);break;case yp:r.depthFunc(518);break;case _p:r.depthFunc(516);break;case Mp:r.depthFunc(517);break;default:r.depthFunc(515)}else r.depthFunc(515);ee=X}},setLocked:function(X){L=X},setClear:function(X){fe!==X&&(r.clearDepth(X),fe=X)},reset:function(){L=!1,Q=null,ee=null,fe=null}}}function o(){let L=!1,Q=null,ee=null,fe=null,X=null,ve=null,Ve=null,st=null,ri=null;return{setTest:function(tt){L||(tt?me(2960):ge(2960))},setMask:function(tt){Q!==tt&&!L&&(r.stencilMask(tt),Q=tt)},setFunc:function(tt,pn,Yt){(ee!==tt||fe!==pn||X!==Yt)&&(r.stencilFunc(tt,pn,Yt),ee=tt,fe=pn,X=Yt)},setOp:function(tt,pn,Yt){(ve!==tt||Ve!==pn||st!==Yt)&&(r.stencilOp(tt,pn,Yt),ve=tt,Ve=pn,st=Yt)},setLocked:function(tt){L=tt},setClear:function(tt){ri!==tt&&(r.clearStencil(tt),ri=tt)},reset:function(){L=!1,Q=null,ee=null,fe=null,X=null,ve=null,Ve=null,st=null,ri=null}}}const a=new i,l=new s,c=new o;let h={},u=null,d={},f=null,m=!1,v=null,x=null,g=null,p=null,b=null,T=null,S=null,y=!1,C=null,I=null,N=null,O=null,U=null;const k=r.getParameter(35661);let A=!1,P=0;const D=r.getParameter(7938);D.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(D)[1]),A=P>=1):D.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),A=P>=2);let R=null,q={};const $=new ke(0,0,r.canvas.width,r.canvas.height),j=new ke(0,0,r.canvas.width,r.canvas.height);function oe(L,Q,ee){const fe=new Uint8Array(4),X=r.createTexture();r.bindTexture(L,X),r.texParameteri(L,10241,9728),r.texParameteri(L,10240,9728);for(let ve=0;ve<ee;ve++)r.texImage2D(Q+ve,0,6408,1,1,0,6408,5121,fe);return X}const ne={};ne[3553]=oe(3553,3553,1),ne[34067]=oe(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),me(2929),l.setFunc(sl),Te(!1),Y(Tc),me(2884),be(Vn);function me(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function ge(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function V(L){L!==u&&(r.bindFramebuffer(36160,L),u=L)}function He(L,Q){Q===null&&u!==null&&(Q=u),d[L]!==Q&&(r.bindFramebuffer(L,Q),d[L]=Q,n&&(L===36009&&(d[36160]=Q),L===36160&&(d[36009]=Q)))}function Ae(L){return f!==L?(r.useProgram(L),f=L,!0):!1}const pe={[Ui]:32774,[sp]:32778,[op]:32779};if(n)pe[Rc]=32775,pe[Cc]=32776;else{const L=e.get("EXT_blend_minmax");L!==null&&(pe[Rc]=L.MIN_EXT,pe[Cc]=L.MAX_EXT)}const de={[ap]:0,[Cu]:1,[lp]:768,[Pu]:770,[pp]:776,[dp]:774,[hp]:772,[cp]:769,[El]:771,[fp]:775,[up]:773};function be(L,Q,ee,fe,X,ve,Ve,st){if(L===Vn){m===!0&&(ge(3042),m=!1);return}if(m===!1&&(me(3042),m=!0),L!==Ru){if(L!==v||st!==y){if((x!==Ui||b!==Ui)&&(r.blendEquation(32774),x=Ui,b=Ui),st)switch(L){case Yr:r.blendFuncSeparate(1,771,1,771);break;case rl:r.blendFunc(1,1);break;case Ac:r.blendFuncSeparate(0,0,769,771);break;case Lc:r.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Yr:r.blendFuncSeparate(770,771,1,771);break;case rl:r.blendFunc(770,1);break;case Ac:r.blendFunc(0,769);break;case Lc:r.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}g=null,p=null,T=null,S=null,v=L,y=st}return}X=X||Q,ve=ve||ee,Ve=Ve||fe,(Q!==x||X!==b)&&(r.blendEquationSeparate(pe[Q],pe[X]),x=Q,b=X),(ee!==g||fe!==p||ve!==T||Ve!==S)&&(r.blendFuncSeparate(de[ee],de[fe],de[ve],de[Ve]),g=ee,p=fe,T=ve,S=Ve),v=L,y=null}function Ee(L,Q){L.side===ei?ge(2884):me(2884);let ee=L.side===ht;Q&&(ee=!ee),Te(ee),L.blending===Yr&&L.transparent===!1?be(Vn):be(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),a.setMask(L.colorWrite);const fe=L.stencilWrite;c.setTest(fe),fe&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),K(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(32926):ge(32926)}function Te(L){C!==L&&(L?r.frontFace(2304):r.frontFace(2305),C=L)}function Y(L){L!==np?(me(2884),L!==I&&(L===Tc?r.cullFace(1029):L===ip?r.cullFace(1028):r.cullFace(1032))):ge(2884),I=L}function Z(L){L!==N&&(A&&r.lineWidth(L),N=L)}function K(L,Q,ee){L?(me(32823),(O!==Q||U!==ee)&&(r.polygonOffset(Q,ee),O=Q,U=ee)):ge(32823)}function ue(L){L?me(3089):ge(3089)}function re(L){L===void 0&&(L=33984+k-1),R!==L&&(r.activeTexture(L),R=L)}function E(L,Q){R===null&&re();let ee=q[R];ee===void 0&&(ee={type:void 0,texture:void 0},q[R]=ee),(ee.type!==L||ee.texture!==Q)&&(r.bindTexture(L,Q||ne[L]),ee.type=L,ee.texture=Q)}function M(){const L=q[R];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function G(){try{r.compressedTexImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{r.texImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{r.texImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(L){$.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function Ne(L){j.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function ye(){r.disable(3042),r.disable(2884),r.disable(2929),r.disable(32823),r.disable(3089),r.disable(2960),r.disable(32926),r.blendEquation(32774),r.blendFunc(1,0),r.blendFuncSeparate(1,0,1,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(513),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(519,0,4294967295),r.stencilOp(7680,7680,7680),r.clearStencil(0),r.cullFace(1029),r.frontFace(2305),r.polygonOffset(0,0),r.activeTexture(33984),r.bindFramebuffer(36160,null),n===!0&&(r.bindFramebuffer(36009,null),r.bindFramebuffer(36008,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},R=null,q={},u=null,d={},f=null,m=!1,v=null,x=null,g=null,p=null,b=null,T=null,S=null,y=!1,C=null,I=null,N=null,O=null,U=null,$.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:me,disable:ge,bindFramebuffer:He,bindXRFramebuffer:V,useProgram:Ae,setBlending:be,setMaterial:Ee,setFlipSided:Te,setCullFace:Y,setLineWidth:Z,setPolygonOffset:K,setScissorTest:ue,activeTexture:re,bindTexture:E,unbindTexture:M,compressedTexImage2D:G,texImage2D:W,texImage3D:se,scissor:le,viewport:Ne,reset:ye}}function Qx(r,e,t,n,i,s,o){const a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,h=i.maxTextureSize,u=i.maxSamples,d=new WeakMap;let f,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,M){return m?new OffscreenCanvas(E,M):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function x(E,M,G,W){let se=1;if((E.width>W||E.height>W)&&(se=W/Math.max(E.width,E.height)),se<1||M===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){const le=M?Dm:Math.floor,Ne=le(se*E.width),ye=le(se*E.height);f===void 0&&(f=v(Ne,ye));const L=G?v(Ne,ye):f;return L.width=Ne,L.height=ye,L.getContext("2d").drawImage(E,0,0,Ne,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Ne+"x"+ye+")."),L}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function g(E){return Yc(E.width)&&Yc(E.height)}function p(E){return a?!1:E.wrapS!==Kt||E.wrapT!==Kt||E.minFilter!==mt&&E.minFilter!==Bt}function b(E,M){return E.generateMipmaps&&M&&E.minFilter!==mt&&E.minFilter!==Bt}function T(E,M,G,W){r.generateMipmap(E);const se=n.get(M);se.__maxMipLevel=Math.log2(Math.max(G,W))}function S(E,M,G){if(a===!1)return M;if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let W=M;return M===6403&&(G===5126&&(W=33326),G===5131&&(W=33325),G===5121&&(W=33321)),M===6407&&(G===5126&&(W=34837),G===5131&&(W=34843),G===5121&&(W=32849)),M===6408&&(G===5126&&(W=34836),G===5131&&(W=34842),G===5121&&(W=32856)),(W===33325||W===33326||W===34842||W===34836)&&e.get("EXT_color_buffer_float"),W}function y(E){return E===mt||E===Ic||E===Fc?9728:9729}function C(E){const M=E.target;M.removeEventListener("dispose",C),N(M),M.isVideoTexture&&d.delete(M),o.memory.textures--}function I(E){const M=E.target;M.removeEventListener("dispose",I),O(M),o.memory.textures--}function N(E){const M=n.get(E);M.__webglInit!==void 0&&(r.deleteTexture(M.__webglTexture),n.remove(E))}function O(E){const M=E.texture,G=n.get(E),W=n.get(M);if(E){if(W.__webglTexture!==void 0&&r.deleteTexture(W.__webglTexture),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++)r.deleteFramebuffer(G.__webglFramebuffer[se]),G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer[se]);else r.deleteFramebuffer(G.__webglFramebuffer),G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&r.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer&&r.deleteRenderbuffer(G.__webglColorRenderbuffer),G.__webglDepthRenderbuffer&&r.deleteRenderbuffer(G.__webglDepthRenderbuffer);n.remove(M),n.remove(E)}}let U=0;function k(){U=0}function A(){const E=U;return E>=l&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+l),U+=1,E}function P(E,M){const G=n.get(E);if(E.isVideoTexture&&Y(E),E.version>0&&G.__version!==E.version){const W=E.image;if(W===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(G,E,M);return}}t.activeTexture(33984+M),t.bindTexture(3553,G.__webglTexture)}function D(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){me(G,E,M);return}t.activeTexture(33984+M),t.bindTexture(35866,G.__webglTexture)}function R(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){me(G,E,M);return}t.activeTexture(33984+M),t.bindTexture(32879,G.__webglTexture)}function q(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){ge(G,E,M);return}t.activeTexture(33984+M),t.bindTexture(34067,G.__webglTexture)}const $={[xo]:10497,[Kt]:33071,[ol]:33648},j={[mt]:9728,[Ic]:9984,[Fc]:9986,[Bt]:9729,[Rp]:9985,[Bo]:9987};function oe(E,M,G){if(G?(r.texParameteri(E,10242,$[M.wrapS]),r.texParameteri(E,10243,$[M.wrapT]),(E===32879||E===35866)&&r.texParameteri(E,32882,$[M.wrapR]),r.texParameteri(E,10240,j[M.magFilter]),r.texParameteri(E,10241,j[M.minFilter])):(r.texParameteri(E,10242,33071),r.texParameteri(E,10243,33071),(E===32879||E===35866)&&r.texParameteri(E,32882,33071),(M.wrapS!==Kt||M.wrapT!==Kt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(E,10240,y(M.magFilter)),r.texParameteri(E,10241,y(M.minFilter)),M.minFilter!==mt&&M.minFilter!==Bt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const W=e.get("EXT_texture_filter_anisotropic");if(M.type===wn&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===es&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(r.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function ne(E,M){E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",C),E.__webglTexture=r.createTexture(),o.memory.textures++)}function me(E,M,G){let W=3553;M.isDataTexture2DArray&&(W=35866),M.isDataTexture3D&&(W=32879),ne(E,M),t.activeTexture(33984+G),t.bindTexture(W,E.__webglTexture),r.pixelStorei(37440,M.flipY),r.pixelStorei(37441,M.premultiplyAlpha),r.pixelStorei(3317,M.unpackAlignment),r.pixelStorei(37443,0);const se=p(M)&&g(M.image)===!1,le=x(M.image,se,!1,h),Ne=g(le)||a,ye=s.convert(M.format);let L=s.convert(M.type),Q=S(M.internalFormat,ye,L);oe(W,M,Ne);let ee;const fe=M.mipmaps;if(M.isDepthTexture)Q=6402,a?M.type===wn?Q=36012:M.type===jr?Q=33190:M.type===Zr?Q=35056:Q=33189:M.type===wn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===$i&&Q===6402&&M.type!==yo&&M.type!==jr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=yo,L=s.convert(M.type)),M.format===ts&&Q===6402&&(Q=34041,M.type!==Zr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Zr,L=s.convert(M.type))),t.texImage2D(3553,0,Q,le.width,le.height,0,ye,L,null);else if(M.isDataTexture)if(fe.length>0&&Ne){for(let X=0,ve=fe.length;X<ve;X++)ee=fe[X],t.texImage2D(3553,X,Q,ee.width,ee.height,0,ye,L,ee.data);M.generateMipmaps=!1,E.__maxMipLevel=fe.length-1}else t.texImage2D(3553,0,Q,le.width,le.height,0,ye,L,le.data),E.__maxMipLevel=0;else if(M.isCompressedTexture){for(let X=0,ve=fe.length;X<ve;X++)ee=fe[X],M.format!==Pt&&M.format!==pi?ye!==null?t.compressedTexImage2D(3553,X,Q,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,X,Q,ee.width,ee.height,0,ye,L,ee.data);E.__maxMipLevel=fe.length-1}else if(M.isDataTexture2DArray)t.texImage3D(35866,0,Q,le.width,le.height,le.depth,0,ye,L,le.data),E.__maxMipLevel=0;else if(M.isDataTexture3D)t.texImage3D(32879,0,Q,le.width,le.height,le.depth,0,ye,L,le.data),E.__maxMipLevel=0;else if(fe.length>0&&Ne){for(let X=0,ve=fe.length;X<ve;X++)ee=fe[X],t.texImage2D(3553,X,Q,ye,L,ee);M.generateMipmaps=!1,E.__maxMipLevel=fe.length-1}else t.texImage2D(3553,0,Q,ye,L,le),E.__maxMipLevel=0;b(M,Ne)&&T(W,M,le.width,le.height),E.__version=M.version,M.onUpdate&&M.onUpdate(M)}function ge(E,M,G){if(M.image.length!==6)return;ne(E,M),t.activeTexture(33984+G),t.bindTexture(34067,E.__webglTexture),r.pixelStorei(37440,M.flipY),r.pixelStorei(37441,M.premultiplyAlpha),r.pixelStorei(3317,M.unpackAlignment),r.pixelStorei(37443,0);const W=M&&(M.isCompressedTexture||M.image[0].isCompressedTexture),se=M.image[0]&&M.image[0].isDataTexture,le=[];for(let X=0;X<6;X++)!W&&!se?le[X]=x(M.image[X],!1,!0,c):le[X]=se?M.image[X].image:M.image[X];const Ne=le[0],ye=g(Ne)||a,L=s.convert(M.format),Q=s.convert(M.type),ee=S(M.internalFormat,L,Q);oe(34067,M,ye);let fe;if(W){for(let X=0;X<6;X++){fe=le[X].mipmaps;for(let ve=0;ve<fe.length;ve++){const Ve=fe[ve];M.format!==Pt&&M.format!==pi?L!==null?t.compressedTexImage2D(34069+X,ve,ee,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+X,ve,ee,Ve.width,Ve.height,0,L,Q,Ve.data)}}E.__maxMipLevel=fe.length-1}else{fe=M.mipmaps;for(let X=0;X<6;X++)if(se){t.texImage2D(34069+X,0,ee,le[X].width,le[X].height,0,L,Q,le[X].data);for(let ve=0;ve<fe.length;ve++){const st=fe[ve].image[X].image;t.texImage2D(34069+X,ve+1,ee,st.width,st.height,0,L,Q,st.data)}}else{t.texImage2D(34069+X,0,ee,L,Q,le[X]);for(let ve=0;ve<fe.length;ve++){const Ve=fe[ve];t.texImage2D(34069+X,ve+1,ee,L,Q,Ve.image[X])}}E.__maxMipLevel=fe.length}b(M,ye)&&T(34067,M,Ne.width,Ne.height),E.__version=M.version,M.onUpdate&&M.onUpdate(M)}function V(E,M,G,W){const se=M.texture,le=s.convert(se.format),Ne=s.convert(se.type),ye=S(se.internalFormat,le,Ne);W===32879||W===35866?t.texImage3D(W,0,ye,M.width,M.height,M.depth,0,le,Ne,null):t.texImage2D(W,0,ye,M.width,M.height,0,le,Ne,null),t.bindFramebuffer(36160,E),r.framebufferTexture2D(36160,G,W,n.get(se).__webglTexture,0),t.bindFramebuffer(36160,null)}function He(E,M,G){if(r.bindRenderbuffer(36161,E),M.depthBuffer&&!M.stencilBuffer){let W=33189;if(G){const se=M.depthTexture;se&&se.isDepthTexture&&(se.type===wn?W=36012:se.type===jr&&(W=33190));const le=Te(M);r.renderbufferStorageMultisample(36161,le,W,M.width,M.height)}else r.renderbufferStorage(36161,W,M.width,M.height);r.framebufferRenderbuffer(36160,36096,36161,E)}else if(M.depthBuffer&&M.stencilBuffer){if(G){const W=Te(M);r.renderbufferStorageMultisample(36161,W,35056,M.width,M.height)}else r.renderbufferStorage(36161,34041,M.width,M.height);r.framebufferRenderbuffer(36160,33306,36161,E)}else{const W=M.texture,se=s.convert(W.format),le=s.convert(W.type),Ne=S(W.internalFormat,se,le);if(G){const ye=Te(M);r.renderbufferStorageMultisample(36161,ye,Ne,M.width,M.height)}else r.renderbufferStorage(36161,Ne,M.width,M.height)}r.bindRenderbuffer(36161,null)}function Ae(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),P(M.depthTexture,0);const W=n.get(M.depthTexture).__webglTexture;if(M.depthTexture.format===$i)r.framebufferTexture2D(36160,36096,3553,W,0);else if(M.depthTexture.format===ts)r.framebufferTexture2D(36160,33306,3553,W,0);else throw new Error("Unknown depthTexture format")}function pe(E){const M=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ae(M.__webglFramebuffer,E)}else if(G){M.__webglDepthbuffer=[];for(let W=0;W<6;W++)t.bindFramebuffer(36160,M.__webglFramebuffer[W]),M.__webglDepthbuffer[W]=r.createRenderbuffer(),He(M.__webglDepthbuffer[W],E,!1)}else t.bindFramebuffer(36160,M.__webglFramebuffer),M.__webglDepthbuffer=r.createRenderbuffer(),He(M.__webglDepthbuffer,E,!1);t.bindFramebuffer(36160,null)}function de(E){const M=E.texture,G=n.get(E),W=n.get(M);E.addEventListener("dispose",I),W.__webglTexture=r.createTexture(),W.__version=M.version,o.memory.textures++;const se=E.isWebGLCubeRenderTarget===!0,le=E.isWebGLMultisampleRenderTarget===!0,Ne=M.isDataTexture3D||M.isDataTexture2DArray,ye=g(E)||a;if(a&&M.format===pi&&(M.type===wn||M.type===es)&&(M.format=Pt,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),se){G.__webglFramebuffer=[];for(let L=0;L<6;L++)G.__webglFramebuffer[L]=r.createFramebuffer()}else if(G.__webglFramebuffer=r.createFramebuffer(),le)if(a){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=r.createRenderbuffer(),r.bindRenderbuffer(36161,G.__webglColorRenderbuffer);const L=s.convert(M.format),Q=s.convert(M.type),ee=S(M.internalFormat,L,Q),fe=Te(E);r.renderbufferStorageMultisample(36161,fe,ee,E.width,E.height),t.bindFramebuffer(36160,G.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064,36161,G.__webglColorRenderbuffer),r.bindRenderbuffer(36161,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),He(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(se){t.bindTexture(34067,W.__webglTexture),oe(34067,M,ye);for(let L=0;L<6;L++)V(G.__webglFramebuffer[L],E,36064,34069+L);b(M,ye)&&T(34067,M,E.width,E.height),t.bindTexture(34067,null)}else{let L=3553;Ne&&(a?L=M.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(L,W.__webglTexture),oe(L,M,ye),V(G.__webglFramebuffer,E,36064,L),b(M,ye)&&T(3553,M,E.width,E.height),t.bindTexture(3553,null)}E.depthBuffer&&pe(E)}function be(E){const M=E.texture,G=g(E)||a;if(b(M,G)){const W=E.isWebGLCubeRenderTarget?34067:3553,se=n.get(M).__webglTexture;t.bindTexture(W,se),T(W,M,E.width,E.height),t.bindTexture(W,null)}}function Ee(E){if(E.isWebGLMultisampleRenderTarget)if(a){const M=E.width,G=E.height;let W=16384;E.depthBuffer&&(W|=256),E.stencilBuffer&&(W|=1024);const se=n.get(E);t.bindFramebuffer(36008,se.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,se.__webglFramebuffer),r.blitFramebuffer(0,0,M,G,0,0,M,G,W,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,se.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Te(E){return a&&E.isWebGLMultisampleRenderTarget?Math.min(u,E.samples):0}function Y(E){const M=o.render.frame;d.get(E)!==M&&(d.set(E,M),E.update())}let Z=!1,K=!1;function ue(E,M){E&&E.isWebGLRenderTarget&&(Z===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),Z=!0),E=E.texture),P(E,M)}function re(E,M){E&&E.isWebGLCubeRenderTarget&&(K===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),K=!0),E=E.texture),q(E,M)}this.allocateTextureUnit=A,this.resetTextureUnits=k,this.setTexture2D=P,this.setTexture2DArray=D,this.setTexture3D=R,this.setTextureCube=q,this.setupRenderTarget=de,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Ee,this.safeSetTexture2D=ue,this.safeSetTextureCube=re}function Kx(r,e,t){const n=t.isWebGL2;function i(s){let o;if(s===ds)return 5121;if(s===Ip)return 32819;if(s===Fp)return 32820;if(s===Np)return 33635;if(s===Cp)return 5120;if(s===Pp)return 5122;if(s===yo)return 5123;if(s===Dp)return 5124;if(s===jr)return 5125;if(s===wn)return 5126;if(s===es)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===zp)return 6406;if(s===pi)return 6407;if(s===Pt)return 6408;if(s===Bp)return 6409;if(s===Op)return 6410;if(s===$i)return 6402;if(s===ts)return 34041;if(s===Up)return 6403;if(s===Hp)return 36244;if(s===Vp)return 33319;if(s===Gp)return 33320;if(s===Wp)return 36248;if(s===qp)return 36249;if(s===Nc||s===zc||s===Bc||s===Oc)if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Nc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===zc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Bc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Oc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===kc||s===Uc||s===Hc||s===Vc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===kc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Uc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Hc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Vc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Xp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===Gc||s===Wc)&&(o=e.get("WEBGL_compressed_texture_etc"),o!==null)){if(s===Gc)return o.COMPRESSED_RGB8_ETC2;if(s===Wc)return o.COMPRESSED_RGBA8_ETC2_EAC}if(s===Yp||s===jp||s===Zp||s===Jp||s===$p||s===Qp||s===Kp||s===em||s===tm||s===nm||s===im||s===rm||s===sm||s===om||s===lm||s===cm||s===hm||s===um||s===dm||s===fm||s===pm||s===mm||s===gm||s===vm||s===xm||s===ym||s===_m||s===Mm)return o=e.get("WEBGL_compressed_texture_astc"),o!==null?s:null;if(s===am)return o=e.get("EXT_texture_compression_bptc"),o!==null?s:null;if(s===Zr)return n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:i}}class id extends St{constructor(e=[]){super(),this.cameras=e}}id.prototype.isArrayCamera=!0;class fi extends Ue{constructor(){super(),this.type="Group"}}fi.prototype.isGroup=!0;const ey={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(a!==null&&(i=t.getPose(e.targetRaySpace,n),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ey))),c&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n);if(c.joints[v.jointName]===void 0){const p=new fi;p.matrixAutoUpdate=!1,p.visible=!1,c.joints[v.jointName]=p,c.add(p)}const g=c.joints[v.jointName];x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=x.radius),g.visible=x!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}}class ty extends vi{constructor(e,t){super();const n=this,i=e.state;let s=null,o=1,a=null,l="local-floor",c=null;const h=[],u=new Map,d=new St;d.layers.enable(1),d.viewport=new ke;const f=new St;f.layers.enable(2),f.viewport=new ke;const m=[d,f],v=new id;v.layers.enable(1),v.layers.enable(2);let x=null,g=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let A=h[k];return A===void 0&&(A=new Ba,h[k]=A),A.getTargetRaySpace()},this.getControllerGrip=function(k){let A=h[k];return A===void 0&&(A=new Ba,h[k]=A),A.getGripSpace()},this.getHand=function(k){let A=h[k];return A===void 0&&(A=new Ba,h[k]=A),A.getHandSpace()};function p(k){const A=u.get(k.inputSource);A&&A.dispatchEvent({type:k.type,data:k.inputSource})}function b(){u.forEach(function(k,A){k.disconnect(A)}),u.clear(),x=null,g=null,i.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),U.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){s.addEventListener("select",p),s.addEventListener("selectstart",p),s.addEventListener("selectend",p),s.addEventListener("squeeze",p),s.addEventListener("squeezestart",p),s.addEventListener("squeezeend",p),s.addEventListener("end",b),s.addEventListener("inputsourceschange",T);const A=t.getContextAttributes();A.xrCompatible!==!0&&await t.makeXRCompatible();const P={antialias:A.antialias,alpha:A.alpha,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o},D=new XRWebGLLayer(s,t,P);s.updateRenderState({baseLayer:D}),a=await s.requestReferenceSpace(l),U.setContext(s),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function T(k){const A=s.inputSources;for(let P=0;P<h.length;P++)u.set(A[P],h[P]);for(let P=0;P<k.removed.length;P++){const D=k.removed[P],R=u.get(D);R&&(R.dispatchEvent({type:"disconnected",data:D}),u.delete(D))}for(let P=0;P<k.added.length;P++){const D=k.added[P],R=u.get(D);R&&R.dispatchEvent({type:"connected",data:D})}}const S=new w,y=new w;function C(k,A,P){S.setFromMatrixPosition(A.matrixWorld),y.setFromMatrixPosition(P.matrixWorld);const D=S.distanceTo(y),R=A.projectionMatrix.elements,q=P.projectionMatrix.elements,$=R[14]/(R[10]-1),j=R[14]/(R[10]+1),oe=(R[9]+1)/R[5],ne=(R[9]-1)/R[5],me=(R[8]-1)/R[0],ge=(q[8]+1)/q[0],V=$*me,He=$*ge,Ae=D/(-me+ge),pe=Ae*-me;A.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(pe),k.translateZ(Ae),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();const de=$+Ae,be=j+Ae,Ee=V-pe,Te=He+(D-pe),Y=oe*j/be*de,Z=ne*j/be*de;k.projectionMatrix.makePerspective(Ee,Te,Y,Z,de,be)}function I(k,A){A===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(A.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.getCamera=function(k){v.near=f.near=d.near=k.near,v.far=f.far=d.far=k.far,(x!==v.near||g!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),x=v.near,g=v.far);const A=k.parent,P=v.cameras;I(v,A);for(let R=0;R<P.length;R++)I(P[R],A);k.matrixWorld.copy(v.matrixWorld),k.matrix.copy(v.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);const D=k.children;for(let R=0,q=D.length;R<q;R++)D[R].updateMatrixWorld(!0);return P.length===2?C(v,d,f):v.projectionMatrix.copy(d.projectionMatrix),v};let N=null;function O(k,A){if(c=A.getViewerPose(a),c!==null){const D=c.views,R=s.renderState.baseLayer;i.bindXRFramebuffer(R.framebuffer);let q=!1;D.length!==v.cameras.length&&(v.cameras.length=0,q=!0);for(let $=0;$<D.length;$++){const j=D[$],oe=R.getViewport(j),ne=m[$];ne.matrix.fromArray(j.transform.matrix),ne.projectionMatrix.fromArray(j.projectionMatrix),ne.viewport.set(oe.x,oe.y,oe.width,oe.height),$===0&&v.matrix.copy(ne.matrix),q===!0&&v.cameras.push(ne)}}const P=s.inputSources;for(let D=0;D<h.length;D++){const R=h[D],q=P[D];R.update(q,A,a)}N&&N(k,A)}const U=new qu;U.setAnimationLoop(O),this.setAnimationLoop=function(k){N=k},this.dispose=function(){}}}function ny(r){function e(g,p){g.fogColor.value.copy(p.color),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function t(g,p,b,T){p.isMeshBasicMaterial?n(g,p):p.isMeshLambertMaterial?(n(g,p),l(g,p)):p.isMeshToonMaterial?(n(g,p),h(g,p)):p.isMeshPhongMaterial?(n(g,p),c(g,p)):p.isMeshStandardMaterial?(n(g,p),p.isMeshPhysicalMaterial?d(g,p):u(g,p)):p.isMeshMatcapMaterial?(n(g,p),f(g,p)):p.isMeshDepthMaterial?(n(g,p),m(g,p)):p.isMeshDistanceMaterial?(n(g,p),v(g,p)):p.isMeshNormalMaterial?(n(g,p),x(g,p)):p.isLineBasicMaterial?(i(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?o(g,p,b,T):p.isSpriteMaterial?a(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap),p.specularMap&&(g.specularMap.value=p.specularMap);const b=r.get(p).envMap;if(b){g.envMap.value=b,g.flipEnvMap.value=b.isCubeTexture&&b._needsFlipEnvMap?-1:1,g.reflectivity.value=p.reflectivity,g.refractionRatio.value=p.refractionRatio;const y=r.get(b).__maxMipLevel;y!==void 0&&(g.maxMipLevel.value=y)}p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity);let T;p.map?T=p.map:p.specularMap?T=p.specularMap:p.displacementMap?T=p.displacementMap:p.normalMap?T=p.normalMap:p.bumpMap?T=p.bumpMap:p.roughnessMap?T=p.roughnessMap:p.metalnessMap?T=p.metalnessMap:p.alphaMap?T=p.alphaMap:p.emissiveMap?T=p.emissiveMap:p.clearcoatMap?T=p.clearcoatMap:p.clearcoatNormalMap?T=p.clearcoatNormalMap:p.clearcoatRoughnessMap&&(T=p.clearcoatRoughnessMap),T!==void 0&&(T.isWebGLRenderTarget&&(T=T.texture),T.matrixAutoUpdate===!0&&T.updateMatrix(),g.uvTransform.value.copy(T.matrix));let S;p.aoMap?S=p.aoMap:p.lightMap&&(S=p.lightMap),S!==void 0&&(S.isWebGLRenderTarget&&(S=S.texture),S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uv2Transform.value.copy(S.matrix))}function i(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,b,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=T*.5,p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap);let S;p.map?S=p.map:p.alphaMap&&(S=p.alphaMap),S!==void 0&&(S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uvTransform.value.copy(S.matrix))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap);let b;p.map?b=p.map:p.alphaMap&&(b=p.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),g.uvTransform.value.copy(b.matrix))}function l(g,p){p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===ht&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===ht&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===ht&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===ht&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function u(g,p){g.roughness.value=p.roughness,g.metalness.value=p.metalness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap),p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===ht&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===ht&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),r.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p){u(g,p),g.reflectivity.value=p.reflectivity,g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.sheen&&g.sheen.value.copy(p.sheen),p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap),p.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),g.clearcoatNormalMap.value=p.clearcoatNormalMap,p.side===ht&&g.clearcoatNormalScale.value.negate()),g.transmission.value=p.transmission,p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap)}function f(g,p){p.matcap&&(g.matcap.value=p.matcap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===ht&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===ht&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function m(g,p){p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function v(g,p){p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),g.referencePosition.value.copy(p.referencePosition),g.nearDistance.value=p.nearDistance,g.farDistance.value=p.farDistance}function x(g,p){p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===ht&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===ht&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function iy(){const r=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return r.style.display="block",r}function Xe(r){r=r||{};const e=r.canvas!==void 0?r.canvas:iy(),t=r.context!==void 0?r.context:null,n=r.alpha!==void 0?r.alpha:!1,i=r.depth!==void 0?r.depth:!0,s=r.stencil!==void 0?r.stencil:!0,o=r.antialias!==void 0?r.antialias:!1,a=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,l=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,c=r.powerPreference!==void 0?r.powerPreference:"default",h=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1;let u=null,d=null;const f=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=It,this.physicallyCorrectLights=!1,this.toneMapping=Ji,this.toneMappingExposure=1;const v=this;let x=!1,g=0,p=0,b=null,T=-1,S=null;const y=new ke,C=new ke;let I=null,N=e.width,O=e.height,U=1,k=null,A=null;const P=new ke(0,0,N,O),D=new ke(0,0,N,O);let R=!1;const q=new Ho;let $=!1,j=!1;const oe=new he,ne=new w,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ge(){return b===null?U:1}let V=t;function He(_,B){for(let F=0;F<_.length;F++){const H=_[F],ie=e.getContext(H,B);if(ie!==null)return ie}return null}try{const _={alpha:n,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",Ve,!1),V===null){const B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),V=He(B,_),V===null)throw He(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ae,pe,de,be,Ee,Te,Y,Z,K,ue,re,E,M,G,W,se,le,Ne,ye,L,Q,ee;function fe(){Ae=new Ev(V),pe=new wv(V,Ae,r),Ae.init(pe),Q=new Kx(V,Ae,pe),de=new $x(V,Ae,pe),be=new Lv,Ee=new kx,Te=new Qx(V,Ae,de,Ee,pe,Q,be),Y=new Sv(v),Z=new $m(V,pe),ee=new _v(V,Ae,Z,pe),K=new Tv(V,Z,be,ee),ue=new Dv(V,K,Z,be),Ne=new Pv(V),W=new bv(Ee),re=new Ox(v,Y,Ae,pe,ee,W),E=new ny(Ee),M=new Vx(Ee),G=new jx(Ae,pe),le=new yv(v,Y,de,ue,a),se=new nd(v,ue,pe),ye=new Mv(V,Ae,be,pe),L=new Av(V,Ae,be,pe),be.programs=re.programs,v.capabilities=pe,v.extensions=Ae,v.properties=Ee,v.renderLists=M,v.shadowMap=se,v.state=de,v.info=be}fe();const X=new ty(v,V);this.xr=X,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const _=Ae.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ae.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(_){_!==void 0&&(U=_,this.setSize(N,O,!1))},this.getSize=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),_=new J),_.set(N,O)},this.setSize=function(_,B,F){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=_,O=B,e.width=Math.floor(_*U),e.height=Math.floor(B*U),F!==!1&&(e.style.width=_+"px",e.style.height=B+"px"),this.setViewport(0,0,_,B)},this.getDrawingBufferSize=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),_=new J),_.set(N*U,O*U).floor()},this.setDrawingBufferSize=function(_,B,F){N=_,O=B,U=F,e.width=Math.floor(_*F),e.height=Math.floor(B*F),this.setViewport(0,0,_,B)},this.getCurrentViewport=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),_=new ke),_.copy(y)},this.getViewport=function(_){return _.copy(P)},this.setViewport=function(_,B,F,H){_.isVector4?P.set(_.x,_.y,_.z,_.w):P.set(_,B,F,H),de.viewport(y.copy(P).multiplyScalar(U).floor())},this.getScissor=function(_){return _.copy(D)},this.setScissor=function(_,B,F,H){_.isVector4?D.set(_.x,_.y,_.z,_.w):D.set(_,B,F,H),de.scissor(C.copy(D).multiplyScalar(U).floor())},this.getScissorTest=function(){return R},this.setScissorTest=function(_){de.setScissorTest(R=_)},this.setOpaqueSort=function(_){k=_},this.setTransparentSort=function(_){A=_},this.getClearColor=function(_){return _===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),_=new ae),_.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(_,B,F){let H=0;(_===void 0||_)&&(H|=16384),(B===void 0||B)&&(H|=256),(F===void 0||F)&&(H|=1024),V.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Ve,!1),M.dispose(),G.dispose(),Ee.dispose(),Y.dispose(),ue.dispose(),ee.dispose(),X.dispose(),X.removeEventListener("sessionstart",yc),X.removeEventListener("sessionend",_c),si.stop()};function ve(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const _=be.autoReset,B=se.enabled,F=se.autoUpdate,H=se.needsUpdate,ie=se.type;fe(),be.autoReset=_,se.enabled=B,se.autoUpdate=F,se.needsUpdate=H,se.type=ie}function st(_){const B=_.target;B.removeEventListener("dispose",st),ri(B)}function ri(_){tt(_),Ee.remove(_)}function tt(_){const B=Ee.get(_).programs;B!==void 0&&B.forEach(function(F){re.releaseProgram(F)})}function pn(_,B){_.render(function(F){v.renderBufferImmediate(F,B)})}this.renderBufferImmediate=function(_,B){ee.initAttributes();const F=Ee.get(_);_.hasPositions&&!F.position&&(F.position=V.createBuffer()),_.hasNormals&&!F.normal&&(F.normal=V.createBuffer()),_.hasUvs&&!F.uv&&(F.uv=V.createBuffer()),_.hasColors&&!F.color&&(F.color=V.createBuffer());const H=B.getAttributes();_.hasPositions&&(V.bindBuffer(34962,F.position),V.bufferData(34962,_.positionArray,35048),ee.enableAttribute(H.position),V.vertexAttribPointer(H.position,3,5126,!1,0,0)),_.hasNormals&&(V.bindBuffer(34962,F.normal),V.bufferData(34962,_.normalArray,35048),ee.enableAttribute(H.normal),V.vertexAttribPointer(H.normal,3,5126,!1,0,0)),_.hasUvs&&(V.bindBuffer(34962,F.uv),V.bufferData(34962,_.uvArray,35048),ee.enableAttribute(H.uv),V.vertexAttribPointer(H.uv,2,5126,!1,0,0)),_.hasColors&&(V.bindBuffer(34962,F.color),V.bufferData(34962,_.colorArray,35048),ee.enableAttribute(H.color),V.vertexAttribPointer(H.color,3,5126,!1,0,0)),ee.disableUnusedAttributes(),V.drawArrays(4,0,_.count),_.count=0},this.renderBufferDirect=function(_,B,F,H,ie,Ie){B===null&&(B=me);const _e=ie.isMesh&&ie.matrixWorld.determinant()<0,Se=Ec(_,B,H,ie);de.setMaterial(H,_e);let Ye=F.index;const we=F.attributes.position;if(Ye===null){if(we===void 0||we.count===0)return}else if(Ye.count===0)return;let ze=1;H.wireframe===!0&&(Ye=K.getWireframeAttribute(F),ze=2),(H.morphTargets||H.morphNormals)&&Ne.update(ie,F,H,Se),ee.setup(ie,H,Se,F,Ye);let Me,Ge=ye;Ye!==null&&(Me=Z.get(Ye),Ge=L,Ge.setIndex(Me));const nn=Ye!==null?Ye.count:we.count,Mt=F.drawRange.start*ze,oi=F.drawRange.count*ze,ct=Ie!==null?Ie.start*ze:0,ai=Ie!==null?Ie.count*ze:1/0,ot=Math.max(Mt,ct),la=Math.min(nn,Mt+oi,ct+ai)-1,At=Math.max(0,la-ot+1);if(At!==0){if(ie.isMesh)H.wireframe===!0?(de.setLineWidth(H.wireframeLinewidth*ge()),Ge.setMode(1)):Ge.setMode(4);else if(ie.isLine){let mn=H.linewidth;mn===void 0&&(mn=1),de.setLineWidth(mn*ge()),ie.isLineSegments?Ge.setMode(1):ie.isLineLoop?Ge.setMode(2):Ge.setMode(3)}else ie.isPoints?Ge.setMode(0):ie.isSprite&&Ge.setMode(4);if(ie.isInstancedMesh)Ge.renderInstances(ot,At,ie.count);else if(F.isInstancedBufferGeometry){const mn=Math.min(F.instanceCount,F._maxInstanceCount);Ge.renderInstances(ot,At,mn)}else Ge.render(ot,At)}},this.compile=function(_,B){d=G.get(_),d.init(),_.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights(),_.traverse(function(F){const H=F.material;if(H)if(Array.isArray(H))for(let ie=0;ie<H.length;ie++){const Ie=H[ie];aa(Ie,_,F)}else aa(H,_,F)})};let Yt=null;function Jf(_){Yt&&Yt(_)}function yc(){si.stop()}function _c(){si.start()}const si=new qu;si.setAnimationLoop(Jf),typeof window<"u"&&si.setContext(window),this.setAnimationLoop=function(_){Yt=_,X.setAnimationLoop(_),_===null?si.stop():si.start()},X.addEventListener("sessionstart",yc),X.addEventListener("sessionend",_c),this.render=function(_,B){let F,H;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),F=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),H=arguments[3]),B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;_.autoUpdate===!0&&_.updateMatrixWorld(),B.parent===null&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(B=X.getCamera(B)),_.isScene===!0&&_.onBeforeRender(v,_,B,F||b),d=G.get(_,m.length),d.init(),m.push(d),oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(oe),j=this.localClippingEnabled,$=W.init(this.clippingPlanes,j,B),u=M.get(_,f.length),u.init(),f.push(u),Mc(_,B,0,v.sortObjects),u.finish(),v.sortObjects===!0&&u.sort(k,A),$===!0&&W.beginShadows();const ie=d.state.shadowsArray;se.render(ie,_,B),d.setupLights(),d.setupLightsView(B),$===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset(),F!==void 0&&this.setRenderTarget(F),le.render(u,_,B,H);const Ie=u.opaque,_e=u.transparent;Ie.length>0&&wc(Ie,_,B),_e.length>0&&wc(_e,_,B),b!==null&&(Te.updateRenderTargetMipmap(b),Te.updateMultisampleRenderTarget(b)),_.isScene===!0&&_.onAfterRender(v,_,B),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1),ee.resetDefaultState(),T=-1,S=null,m.pop(),m.length>0?d=m[m.length-1]:d=null,f.pop(),f.length>0?u=f[f.length-1]:u=null};function Mc(_,B,F,H){if(_.visible===!1)return;if(_.layers.test(B.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(B);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||q.intersectsSprite(_)){H&&ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(oe);const _e=ue.update(_),Se=_.material;Se.visible&&u.push(_,_e,Se,F,ne.z,null)}}else if(_.isImmediateRenderObject)H&&ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(oe),u.push(_,null,_.material,F,ne.z,null);else if((_.isMesh||_.isLine||_.isPoints)&&(_.isSkinnedMesh&&_.skeleton.frame!==be.render.frame&&(_.skeleton.update(),_.skeleton.frame=be.render.frame),!_.frustumCulled||q.intersectsObject(_))){H&&ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(oe);const _e=ue.update(_),Se=_.material;if(Array.isArray(Se)){const Ye=_e.groups;for(let we=0,ze=Ye.length;we<ze;we++){const Me=Ye[we],Ge=Se[Me.materialIndex];Ge&&Ge.visible&&u.push(_,_e,Ge,F,ne.z,Me)}}else Se.visible&&u.push(_,_e,Se,F,ne.z,null)}}const Ie=_.children;for(let _e=0,Se=Ie.length;_e<Se;_e++)Mc(Ie[_e],B,F,H)}function wc(_,B,F){const H=B.isScene===!0?B.overrideMaterial:null;for(let ie=0,Ie=_.length;ie<Ie;ie++){const _e=_[ie],Se=_e.object,Ye=_e.geometry,we=H===null?_e.material:H,ze=_e.group;if(F.isArrayCamera){const Me=F.cameras;for(let Ge=0,nn=Me.length;Ge<nn;Ge++){const Mt=Me[Ge];Se.layers.test(Mt.layers)&&(de.viewport(y.copy(Mt.viewport)),d.setupLightsView(Mt),bc(Se,B,Mt,Ye,we,ze))}}else bc(Se,B,F,Ye,we,ze)}}function bc(_,B,F,H,ie,Ie){if(_.onBeforeRender(v,B,F,H,ie,Ie),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),_.isImmediateRenderObject){const _e=Ec(F,B,ie,_);de.setMaterial(ie),ee.reset(),pn(_,_e)}else v.renderBufferDirect(F,B,H,ie,_,Ie);_.onAfterRender(v,B,F,H,ie,Ie)}function aa(_,B,F){B.isScene!==!0&&(B=me);const H=Ee.get(_),ie=d.state.lights,Ie=d.state.shadowsArray,_e=ie.state.version,Se=re.getParameters(_,ie.state,Ie,B,F),Ye=re.getProgramCacheKey(Se);let we=H.programs;H.environment=_.isMeshStandardMaterial?B.environment:null,H.fog=B.fog,H.envMap=Y.get(_.envMap||H.environment),we===void 0&&(_.addEventListener("dispose",st),we=new Map,H.programs=we);let ze=we.get(Ye);if(ze!==void 0){if(H.currentProgram===ze&&H.lightsStateVersion===_e)return Sc(_,Se),ze}else Se.uniforms=re.getUniforms(_),_.onBuild(Se,v),_.onBeforeCompile(Se,v),ze=re.acquireProgram(Se,Ye),we.set(Ye,ze),H.uniforms=Se.uniforms;const Me=H.uniforms;(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Me.clippingPlanes=W.uniform),Sc(_,Se),H.needsLights=Qf(_),H.lightsStateVersion=_e,H.needsLights&&(Me.ambientLightColor.value=ie.state.ambient,Me.lightProbe.value=ie.state.probe,Me.directionalLights.value=ie.state.directional,Me.directionalLightShadows.value=ie.state.directionalShadow,Me.spotLights.value=ie.state.spot,Me.spotLightShadows.value=ie.state.spotShadow,Me.rectAreaLights.value=ie.state.rectArea,Me.ltc_1.value=ie.state.rectAreaLTC1,Me.ltc_2.value=ie.state.rectAreaLTC2,Me.pointLights.value=ie.state.point,Me.pointLightShadows.value=ie.state.pointShadow,Me.hemisphereLights.value=ie.state.hemi,Me.directionalShadowMap.value=ie.state.directionalShadowMap,Me.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Me.spotShadowMap.value=ie.state.spotShadowMap,Me.spotShadowMatrix.value=ie.state.spotShadowMatrix,Me.pointShadowMap.value=ie.state.pointShadowMap,Me.pointShadowMatrix.value=ie.state.pointShadowMatrix);const Ge=ze.getUniforms(),nn=Gn.seqWithValue(Ge.seq,Me);return H.currentProgram=ze,H.uniformsList=nn,ze}function Sc(_,B){const F=Ee.get(_);F.outputEncoding=B.outputEncoding,F.instancing=B.instancing,F.numClippingPlanes=B.numClippingPlanes,F.numIntersection=B.numClipIntersection,F.vertexAlphas=B.vertexAlphas}function Ec(_,B,F,H){B.isScene!==!0&&(B=me),Te.resetTextureUnits();const ie=B.fog,Ie=F.isMeshStandardMaterial?B.environment:null,_e=b===null?v.outputEncoding:b.texture.encoding,Se=Y.get(F.envMap||Ie),Ye=F.vertexColors===!0&&H.geometry&&H.geometry.attributes.color&&H.geometry.attributes.color.itemSize===4,we=Ee.get(F),ze=d.state.lights;if($===!0&&(j===!0||_!==S)){const ot=_===S&&F.id===T;W.setState(F,_,ot)}let Me=!1;F.version===we.__version?(we.needsLights&&we.lightsStateVersion!==ze.state.version||we.outputEncoding!==_e||H.isInstancedMesh&&we.instancing===!1||!H.isInstancedMesh&&we.instancing===!0||we.envMap!==Se||F.fog&&we.fog!==ie||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==W.numPlanes||we.numIntersection!==W.numIntersection)||we.vertexAlphas!==Ye)&&(Me=!0):(Me=!0,we.__version=F.version);let Ge=we.currentProgram;Me===!0&&(Ge=aa(F,B,H));let nn=!1,Mt=!1,oi=!1;const ct=Ge.getUniforms(),ai=we.uniforms;if(de.useProgram(Ge.program)&&(nn=!0,Mt=!0,oi=!0),F.id!==T&&(T=F.id,Mt=!0),nn||S!==_){if(ct.setValue(V,"projectionMatrix",_.projectionMatrix),pe.logarithmicDepthBuffer&&ct.setValue(V,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),S!==_&&(S=_,Mt=!0,oi=!0),F.isShaderMaterial||F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshStandardMaterial||F.envMap){const ot=ct.map.cameraPosition;ot!==void 0&&ot.setValue(V,ne.setFromMatrixPosition(_.matrixWorld))}(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ct.setValue(V,"isOrthographic",_.isOrthographicCamera===!0),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial||F.isShadowMaterial||F.skinning)&&ct.setValue(V,"viewMatrix",_.matrixWorldInverse)}if(F.skinning){ct.setOptional(V,H,"bindMatrix"),ct.setOptional(V,H,"bindMatrixInverse");const ot=H.skeleton;if(ot){const la=ot.bones;if(pe.floatVertexTextures){if(ot.boneTexture===null){let At=Math.sqrt(la.length*4);At=Pm(At),At=Math.max(At,4);const mn=new Float32Array(At*At*4);mn.set(ot.boneMatrices);const Kf=new Uo(mn,At,At,Pt,wn);ot.boneMatrices=mn,ot.boneTexture=Kf,ot.boneTextureSize=At}ct.setValue(V,"boneTexture",ot.boneTexture,Te),ct.setValue(V,"boneTextureSize",ot.boneTextureSize)}else ct.setOptional(V,ot,"boneMatrices")}}return(Mt||we.receiveShadow!==H.receiveShadow)&&(we.receiveShadow=H.receiveShadow,ct.setValue(V,"receiveShadow",H.receiveShadow)),Mt&&(ct.setValue(V,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&$f(ai,oi),ie&&F.fog&&E.refreshFogUniforms(ai,ie),E.refreshMaterialUniforms(ai,F,U,O),Gn.upload(V,we.uniformsList,ai,Te)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Gn.upload(V,we.uniformsList,ai,Te),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ct.setValue(V,"center",H.center),ct.setValue(V,"modelViewMatrix",H.modelViewMatrix),ct.setValue(V,"normalMatrix",H.normalMatrix),ct.setValue(V,"modelMatrix",H.matrixWorld),Ge}function $f(_,B){_.ambientLightColor.needsUpdate=B,_.lightProbe.needsUpdate=B,_.directionalLights.needsUpdate=B,_.directionalLightShadows.needsUpdate=B,_.pointLights.needsUpdate=B,_.pointLightShadows.needsUpdate=B,_.spotLights.needsUpdate=B,_.spotLightShadows.needsUpdate=B,_.rectAreaLights.needsUpdate=B,_.hemisphereLights.needsUpdate=B}function Qf(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return b},this.setRenderTarget=function(_,B=0,F=0){b=_,g=B,p=F,_&&Ee.get(_).__webglFramebuffer===void 0&&Te.setupRenderTarget(_);let H=null,ie=!1,Ie=!1;if(_){const _e=_.texture;(_e.isDataTexture3D||_e.isDataTexture2DArray)&&(Ie=!0);const Se=Ee.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(H=Se[B],ie=!0):_.isWebGLMultisampleRenderTarget?H=Ee.get(_).__webglMultisampledFramebuffer:H=Se,y.copy(_.viewport),C.copy(_.scissor),I=_.scissorTest}else y.copy(P).multiplyScalar(U).floor(),C.copy(D).multiplyScalar(U).floor(),I=R;if(de.bindFramebuffer(36160,H),de.viewport(y),de.scissor(C),de.setScissorTest(I),ie){const _e=Ee.get(_.texture);V.framebufferTexture2D(36160,36064,34069+B,_e.__webglTexture,F)}else if(Ie){const _e=Ee.get(_.texture),Se=B||0;V.framebufferTextureLayer(36160,36064,_e.__webglTexture,F||0,Se)}},this.readRenderTargetPixels=function(_,B,F,H,ie,Ie,_e){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){de.bindFramebuffer(36160,Se);try{const Ye=_.texture,we=Ye.format,ze=Ye.type;if(we!==Pt&&Q.convert(we)!==V.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Me=ze===es&&(Ae.has("EXT_color_buffer_half_float")||pe.isWebGL2&&Ae.has("EXT_color_buffer_float"));if(ze!==ds&&Q.convert(ze)!==V.getParameter(35738)&&!(ze===wn&&(pe.isWebGL2||Ae.has("OES_texture_float")||Ae.has("WEBGL_color_buffer_float")))&&!Me){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V.checkFramebufferStatus(36160)===36053?B>=0&&B<=_.width-H&&F>=0&&F<=_.height-ie&&V.readPixels(B,F,H,ie,Q.convert(we),Q.convert(ze),Ie):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const Ye=b!==null?Ee.get(b).__webglFramebuffer:null;de.bindFramebuffer(36160,Ye)}}},this.copyFramebufferToTexture=function(_,B,F=0){const H=Math.pow(2,-F),ie=Math.floor(B.image.width*H),Ie=Math.floor(B.image.height*H),_e=Q.convert(B.format);Te.setTexture2D(B,0),V.copyTexImage2D(3553,F,_e,_.x,_.y,ie,Ie,0),de.unbindTexture()},this.copyTextureToTexture=function(_,B,F,H=0){const ie=B.image.width,Ie=B.image.height,_e=Q.convert(F.format),Se=Q.convert(F.type);Te.setTexture2D(F,0),V.pixelStorei(37440,F.flipY),V.pixelStorei(37441,F.premultiplyAlpha),V.pixelStorei(3317,F.unpackAlignment),B.isDataTexture?V.texSubImage2D(3553,H,_.x,_.y,ie,Ie,_e,Se,B.image.data):B.isCompressedTexture?V.compressedTexSubImage2D(3553,H,_.x,_.y,B.mipmaps[0].width,B.mipmaps[0].height,_e,B.mipmaps[0].data):V.texSubImage2D(3553,H,_.x,_.y,_e,Se,B.image),H===0&&F.generateMipmaps&&V.generateMipmap(3553),de.unbindTexture()},this.copyTextureToTexture3D=function(_,B,F,H,ie=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const{width:Ie,height:_e,data:Se}=F.image,Ye=Q.convert(H.format),we=Q.convert(H.type);let ze;if(H.isDataTexture3D)Te.setTexture3D(H,0),ze=32879;else if(H.isDataTexture2DArray)Te.setTexture2DArray(H,0),ze=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(37440,H.flipY),V.pixelStorei(37441,H.premultiplyAlpha),V.pixelStorei(3317,H.unpackAlignment);const Me=V.getParameter(3314),Ge=V.getParameter(32878),nn=V.getParameter(3316),Mt=V.getParameter(3315),oi=V.getParameter(32877);V.pixelStorei(3314,Ie),V.pixelStorei(32878,_e),V.pixelStorei(3316,_.min.x),V.pixelStorei(3315,_.min.y),V.pixelStorei(32877,_.min.z),V.texSubImage3D(ze,ie,B.x,B.y,B.z,_.max.x-_.min.x+1,_.max.y-_.min.y+1,_.max.z-_.min.z+1,Ye,we,Se),V.pixelStorei(3314,Me),V.pixelStorei(32878,Ge),V.pixelStorei(3316,nn),V.pixelStorei(3315,Mt),V.pixelStorei(32877,oi),ie===0&&H.generateMipmaps&&V.generateMipmap(ze),de.unbindTexture()},this.initTexture=function(_){Te.setTexture2D(_,0),de.unbindTexture()},this.resetState=function(){g=0,p=0,b=null,de.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class ry extends Xe{}ry.prototype.isWebGL1Renderer=!0;class vr extends Ue{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}}vr.prototype.isScene=!0;class ti{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ns,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=hn(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new ti(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}ti.prototype.isInterleavedBuffer=!0;const nt=new w;class rr{constructor(e,t,n,i){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nt.x=this.getX(t),nt.y=this.getY(t),nt.z=this.getZ(t),nt.applyMatrix4(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nt.x=this.getX(t),nt.y=this.getY(t),nt.z=this.getZ(t),nt.applyNormalMatrix(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nt.x=this.getX(t),nt.y=this.getY(t),nt.z=this.getZ(t),nt.transformDirection(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new rr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}rr.prototype.isInterleavedBufferAttribute=!0;class rd extends ft{constructor(e){super(),this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}}rd.prototype.isSpriteMaterial=!0;let Di;const Rr=new w,Ii=new w,Fi=new w,Ni=new J,Cr=new J,sd=new he,ks=new w,Pr=new w,Us=new w,_h=new J,Oa=new J,Mh=new J;class sy extends Ue{constructor(e){if(super(),this.type="Sprite",Di===void 0){Di=new Pe;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ti(t,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new rr(n,3,0,!1)),Di.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=Di,this.material=e!==void 0?e:new rd,this.center=new J(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ii.setFromMatrixScale(this.matrixWorld),sd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ii.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Hs(ks.set(-.5,-.5,0),Fi,o,Ii,i,s),Hs(Pr.set(.5,-.5,0),Fi,o,Ii,i,s),Hs(Us.set(.5,.5,0),Fi,o,Ii,i,s),_h.set(0,0),Oa.set(1,0),Mh.set(1,1);let a=e.ray.intersectTriangle(ks,Pr,Us,!1,Rr);if(a===null&&(Hs(Pr.set(-.5,.5,0),Fi,o,Ii,i,s),Oa.set(0,1),a=e.ray.intersectTriangle(ks,Us,Pr,!1,Rr),a===null))return;const l=e.ray.origin.distanceTo(Rr);l<e.near||l>e.far||t.push({distance:l,point:Rr.clone(),uv:ut.getUV(Rr,ks,Pr,Us,_h,Oa,Mh,new J),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}sy.prototype.isSprite=!0;function Hs(r,e,t,n,i,s){Ni.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Cr.x=s*Ni.x-i*Ni.y,Cr.y=i*Ni.x+s*Ni.y):Cr.copy(Ni),r.copy(e),r.x+=Cr.x,r.y+=Cr.y,r.applyMatrix4(sd)}const wh=new w,bh=new ke,Sh=new ke,oy=new w,Eh=new he;class od extends Qe{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new he,this.bindMatrixInverse=new he}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ke,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){const n=this.skeleton,i=this.geometry;bh.fromBufferAttribute(i.attributes.skinIndex,e),Sh.fromBufferAttribute(i.attributes.skinWeight,e),wh.fromBufferAttribute(i.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Sh.getComponent(s);if(o!==0){const a=bh.getComponent(s);Eh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(oy.copy(wh).applyMatrix4(Eh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}od.prototype.isSkinnedMesh=!0;class ay extends Ue{constructor(){super(),this.type="Bone"}}ay.prototype.isBone=!0;const Th=new he,Ah=new he,Vs=[],Dr=new Qe;class ad extends Qe{constructor(e,t,n){super(e,t),this.instanceMatrix=new qe(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0)for(let s=0;s<i;s++){this.getMatrixAt(s,Th),Ah.multiplyMatrices(n,Th),Dr.matrixWorld=Ah,Dr.raycast(e,Vs);for(let o=0,a=Vs.length;o<a;o++){const l=Vs[o];l.instanceId=s,l.object=this,t.push(l)}Vs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qe(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}ad.prototype.isInstancedMesh=!0;class ps extends ft{constructor(e){super(),this.type="LineBasicMaterial",this.color=new ae(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}}ps.prototype.isLineBasicMaterial=!0;const Lh=new w,Rh=new w,Ch=new he,ka=new mr,Gs=new pr;class zl extends Ue{constructor(e=new Pe,t=new ps){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Lh.fromBufferAttribute(t,i-1),Rh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lh.distanceTo(Rh);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(i),Gs.radius+=s,e.ray.intersectsSphere(Gs)===!1)return;Ch.copy(i).invert(),ka.copy(e.ray).applyMatrix4(Ch);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new w,h=new w,u=new w,d=new w,f=this.isLineSegments?2:1;if(n.isBufferGeometry){const m=n.index,x=n.attributes.position;if(m!==null){const g=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let b=g,T=p-1;b<T;b+=f){const S=m.getX(b),y=m.getX(b+1);if(c.fromBufferAttribute(x,S),h.fromBufferAttribute(x,y),ka.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const I=e.ray.origin.distanceTo(d);I<e.near||I>e.far||t.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:b,face:null,faceIndex:null,object:this})}}else{const g=Math.max(0,o.start),p=Math.min(x.count,o.start+o.count);for(let b=g,T=p-1;b<T;b+=f){if(c.fromBufferAttribute(x,b),h.fromBufferAttribute(x,b+1),ka.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const y=e.ray.origin.distanceTo(d);y<e.near||y>e.far||t.push({distance:y,point:u.clone().applyMatrix4(this.matrixWorld),index:b,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}zl.prototype.isLine=!0;const Ph=new w,Dh=new w;class Bl extends zl{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ph.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ph.distanceTo(Dh);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}Bl.prototype.isLineSegments=!0;class ly extends zl{constructor(e,t){super(e,t),this.type="LineLoop"}}ly.prototype.isLineLoop=!0;class ld extends ft{constructor(e){super(),this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}}ld.prototype.isPointsMaterial=!0;const Ih=new he,cl=new mr,Ws=new pr,qs=new w;class cy extends Ue{constructor(e=new Pe,t=new ld){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(i),Ws.radius+=s,e.ray.intersectsSphere(Ws)===!1)return;Ih.copy(i).invert(),cl.copy(e.ray).applyMatrix4(Ih);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a;if(n.isBufferGeometry){const c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){const x=c.getX(m);qs.fromBufferAttribute(u,x),Fh(qs,x,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)qs.fromBufferAttribute(u,m),Fh(qs,m,l,i,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}cy.prototype.isPoints=!0;function Fh(r,e,t,n,i,s,o){const a=cl.distanceSqToPoint(r);if(a<t){const l=new w;cl.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class hy extends vt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.format=a!==void 0?a:pi,this.minFilter=o!==void 0?o:Bt,this.magFilter=s!==void 0?s:Bt,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}hy.prototype.isVideoTexture=!0;class uy extends vt{constructor(e,t,n,i,s,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,s,u,d),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}uy.prototype.isCompressedTexture=!0;class dy extends vt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.needsUpdate=!0}}dy.prototype.isCanvasTexture=!0;class cd extends vt{constructor(e,t,n,i,s,o,a,l,c,h){if(h=h!==void 0?h:$i,h!==$i&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=yo),n===void 0&&h===ts&&(n=Zr),super(null,i,s,o,a,l,h,n,c),this.image={width:e,height:t},this.magFilter=a!==void 0?a:mt,this.minFilter=l!==void 0?l:mt,this.flipY=!1,this.generateMipmaps=!1}}cd.prototype.isDepthTexture=!0;const fy={triangulate:function(r,e,t){t=t||2;const n=e&&e.length,i=n?e[0]*t:r.length;let s=hd(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=xy(r,e,s,t)),r.length>80*t){a=c=r[0],l=h=r[1];for(let m=t;m<i;m+=t)u=r[m],d=r[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?1/f:0}return is(s,o,t,a,l,f),o}};function hd(r,e,t,n,i){let s,o;if(i===Ry(r,e,t,n)>0)for(s=e;s<t;s+=n)o=Nh(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=Nh(s,r[s],r[s+1],o);return o&&Go(o,o.next)&&(ss(o),o=o.next),o}function Zn(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Go(t,t.next)||et(t.prev,t,t.next)===0)){if(ss(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function is(r,e,t,n,i,s,o){if(!r)return;!o&&s&&by(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?my(r,n,i,s):py(r)){e.push(l.i/t),e.push(r.i/t),e.push(c.i/t),ss(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=gy(Zn(r),e,t),is(r,e,t,n,i,s,2)):o===2&&vy(r,e,t,n,i,s):is(Zn(r),e,t,n,i,s,1);break}}}function py(r){const e=r.prev,t=r,n=r.next;if(et(e,t,n)>=0)return!1;let i=r.next.next;for(;i!==r.prev;){if(Xi(e.x,e.y,t.x,t.y,n.x,n.y,i.x,i.y)&&et(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function my(r,e,t,n){const i=r.prev,s=r,o=r.next;if(et(i,s,o)>=0)return!1;const a=i.x<s.x?i.x<o.x?i.x:o.x:s.x<o.x?s.x:o.x,l=i.y<s.y?i.y<o.y?i.y:o.y:s.y<o.y?s.y:o.y,c=i.x>s.x?i.x>o.x?i.x:o.x:s.x>o.x?s.x:o.x,h=i.y>s.y?i.y>o.y?i.y:o.y:s.y>o.y?s.y:o.y,u=hl(a,l,e,t,n),d=hl(c,h,e,t,n);let f=r.prevZ,m=r.nextZ;for(;f&&f.z>=u&&m&&m.z<=d;){if(f!==r.prev&&f!==r.next&&Xi(i.x,i.y,s.x,s.y,o.x,o.y,f.x,f.y)&&et(f.prev,f,f.next)>=0||(f=f.prevZ,m!==r.prev&&m!==r.next&&Xi(i.x,i.y,s.x,s.y,o.x,o.y,m.x,m.y)&&et(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;f&&f.z>=u;){if(f!==r.prev&&f!==r.next&&Xi(i.x,i.y,s.x,s.y,o.x,o.y,f.x,f.y)&&et(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;m&&m.z<=d;){if(m!==r.prev&&m!==r.next&&Xi(i.x,i.y,s.x,s.y,o.x,o.y,m.x,m.y)&&et(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function gy(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!Go(i,s)&&ud(i,n,n.next,s)&&rs(i,s)&&rs(s,i)&&(e.push(i.i/t),e.push(n.i/t),e.push(s.i/t),ss(n),ss(n.next),n=r=s),n=n.next}while(n!==r);return Zn(n)}function vy(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ty(o,a)){let l=dd(o,a);o=Zn(o,o.next),l=Zn(l,l.next),is(o,e,t,n,i,s),is(l,e,t,n,i,s);return}a=a.next}o=o.next}while(o!==r)}function xy(r,e,t,n){const i=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=hd(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Ey(c));for(i.sort(yy),s=0;s<i.length;s++)_y(i[s],t),t=Zn(t,t.next);return t}function yy(r,e){return r.x-e.x}function _y(r,e){if(e=My(r,e),e){const t=dd(e,r);Zn(e,e.next),Zn(t,t.next)}}function My(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,o;do{if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s){if(s=d,d===n){if(i===t.y)return t;if(i===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(n===s)return o;const a=o,l=o.x,c=o.y;let h=1/0,u;t=o;do n>=t.x&&t.x>=l&&n!==t.x&&Xi(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)&&(u=Math.abs(i-t.y)/(n-t.x),rs(t,r)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&wy(o,t)))&&(o=t,h=u)),t=t.next;while(t!==a);return o}function wy(r,e){return et(r.prev,r,e.prev)<0&&et(e.next,r,r.next)<0}function by(r,e,t,n){let i=r;do i.z===null&&(i.z=hl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Sy(i)}function Sy(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function hl(r,e,t,n,i){return r=32767*(r-t)*i,e=32767*(e-n)*i,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Ey(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Xi(r,e,t,n,i,s,o,a){return(i-o)*(e-a)-(r-o)*(s-a)>=0&&(r-o)*(n-a)-(t-o)*(e-a)>=0&&(t-o)*(s-a)-(i-o)*(n-a)>=0}function Ty(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Ay(r,e)&&(rs(r,e)&&rs(e,r)&&Ly(r,e)&&(et(r.prev,r,e.prev)||et(r,e.prev,e))||Go(r,e)&&et(r.prev,r,r.next)>0&&et(e.prev,e,e.next)>0)}function et(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Go(r,e){return r.x===e.x&&r.y===e.y}function ud(r,e,t,n){const i=Ys(et(r,e,t)),s=Ys(et(r,e,n)),o=Ys(et(t,n,r)),a=Ys(et(t,n,e));return!!(i!==s&&o!==a||i===0&&Xs(r,t,e)||s===0&&Xs(r,n,e)||o===0&&Xs(t,r,n)||a===0&&Xs(t,e,n))}function Xs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ys(r){return r>0?1:r<0?-1:0}function Ay(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&ud(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function rs(r,e){return et(r.prev,r,r.next)<0?et(r,e,r.next)>=0&&et(r,r.prev,e)>=0:et(r,e,r.prev)<0||et(r,r.next,e)<0}function Ly(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function dd(r,e){const t=new ul(r.i,r.x,r.y),n=new ul(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nh(r,e,t,n){const i=new ul(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ss(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ul(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ry(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Wn{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return Wn.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];zh(e),Bh(n,e);let o=e.length;t.forEach(zh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Bh(n,t[l]);const a=fy.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function zh(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Bh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Wo extends Pe{constructor(e,t){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Fe(i,3)),this.setAttribute("uv",new Fe(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1;let u=t.depth!==void 0?t.depth:100,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:6,m=t.bevelSize!==void 0?t.bevelSize:f-2,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Cy;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),u=t.amount);let b,T=!1,S,y,C,I;g&&(b=g.getSpacedPoints(h),T=!0,d=!1,S=g.computeFrenetFrames(h,!1),y=new w,C=new w,I=new w),d||(x=0,f=0,m=0,v=0);const N=a.extractPoints(c);let O=N.shape;const U=N.holes;if(!Wn.isClockWise(O)){O=O.reverse();for(let Y=0,Z=U.length;Y<Z;Y++){const K=U[Y];Wn.isClockWise(K)&&(U[Y]=K.reverse())}}const A=Wn.triangulateShape(O,U),P=O;for(let Y=0,Z=U.length;Y<Z;Y++){const K=U[Y];O=O.concat(K)}function D(Y,Z,K){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().multiplyScalar(K).add(Y)}const R=O.length,q=A.length;function $(Y,Z,K){let ue,re,E;const M=Y.x-Z.x,G=Y.y-Z.y,W=K.x-Y.x,se=K.y-Y.y,le=M*M+G*G,Ne=M*se-G*W;if(Math.abs(Ne)>Number.EPSILON){const ye=Math.sqrt(le),L=Math.sqrt(W*W+se*se),Q=Z.x-G/ye,ee=Z.y+M/ye,fe=K.x-se/L,X=K.y+W/L,ve=((fe-Q)*se-(X-ee)*W)/(M*se-G*W);ue=Q+M*ve-Y.x,re=ee+G*ve-Y.y;const Ve=ue*ue+re*re;if(Ve<=2)return new J(ue,re);E=Math.sqrt(Ve/2)}else{let ye=!1;M>Number.EPSILON?W>Number.EPSILON&&(ye=!0):M<-Number.EPSILON?W<-Number.EPSILON&&(ye=!0):Math.sign(G)===Math.sign(se)&&(ye=!0),ye?(ue=-G,re=M,E=Math.sqrt(le)):(ue=M,re=G,E=Math.sqrt(le/2))}return new J(ue/E,re/E)}const j=[];for(let Y=0,Z=P.length,K=Z-1,ue=Y+1;Y<Z;Y++,K++,ue++)K===Z&&(K=0),ue===Z&&(ue=0),j[Y]=$(P[Y],P[K],P[ue]);const oe=[];let ne,me=j.concat();for(let Y=0,Z=U.length;Y<Z;Y++){const K=U[Y];ne=[];for(let ue=0,re=K.length,E=re-1,M=ue+1;ue<re;ue++,E++,M++)E===re&&(E=0),M===re&&(M=0),ne[ue]=$(K[ue],K[E],K[M]);oe.push(ne),me=me.concat(ne)}for(let Y=0;Y<x;Y++){const Z=Y/x,K=f*Math.cos(Z*Math.PI/2),ue=m*Math.sin(Z*Math.PI/2)+v;for(let re=0,E=P.length;re<E;re++){const M=D(P[re],j[re],ue);pe(M.x,M.y,-K)}for(let re=0,E=U.length;re<E;re++){const M=U[re];ne=oe[re];for(let G=0,W=M.length;G<W;G++){const se=D(M[G],ne[G],ue);pe(se.x,se.y,-K)}}}const ge=m+v;for(let Y=0;Y<R;Y++){const Z=d?D(O[Y],me[Y],ge):O[Y];T?(C.copy(S.normals[0]).multiplyScalar(Z.x),y.copy(S.binormals[0]).multiplyScalar(Z.y),I.copy(b[0]).add(C).add(y),pe(I.x,I.y,I.z)):pe(Z.x,Z.y,0)}for(let Y=1;Y<=h;Y++)for(let Z=0;Z<R;Z++){const K=d?D(O[Z],me[Z],ge):O[Z];T?(C.copy(S.normals[Y]).multiplyScalar(K.x),y.copy(S.binormals[Y]).multiplyScalar(K.y),I.copy(b[Y]).add(C).add(y),pe(I.x,I.y,I.z)):pe(K.x,K.y,u/h*Y)}for(let Y=x-1;Y>=0;Y--){const Z=Y/x,K=f*Math.cos(Z*Math.PI/2),ue=m*Math.sin(Z*Math.PI/2)+v;for(let re=0,E=P.length;re<E;re++){const M=D(P[re],j[re],ue);pe(M.x,M.y,u+K)}for(let re=0,E=U.length;re<E;re++){const M=U[re];ne=oe[re];for(let G=0,W=M.length;G<W;G++){const se=D(M[G],ne[G],ue);T?pe(se.x,se.y+b[h-1].y,b[h-1].x+K):pe(se.x,se.y,u+K)}}}V(),He();function V(){const Y=i.length/3;if(d){let Z=0,K=R*Z;for(let ue=0;ue<q;ue++){const re=A[ue];de(re[2]+K,re[1]+K,re[0]+K)}Z=h+x*2,K=R*Z;for(let ue=0;ue<q;ue++){const re=A[ue];de(re[0]+K,re[1]+K,re[2]+K)}}else{for(let Z=0;Z<q;Z++){const K=A[Z];de(K[2],K[1],K[0])}for(let Z=0;Z<q;Z++){const K=A[Z];de(K[0]+R*h,K[1]+R*h,K[2]+R*h)}}n.addGroup(Y,i.length/3-Y,0)}function He(){const Y=i.length/3;let Z=0;Ae(P,Z),Z+=P.length;for(let K=0,ue=U.length;K<ue;K++){const re=U[K];Ae(re,Z),Z+=re.length}n.addGroup(Y,i.length/3-Y,1)}function Ae(Y,Z){let K=Y.length;for(;--K>=0;){const ue=K;let re=K-1;re<0&&(re=Y.length-1);for(let E=0,M=h+x*2;E<M;E++){const G=R*E,W=R*(E+1),se=Z+ue+G,le=Z+re+G,Ne=Z+re+W,ye=Z+ue+W;be(se,le,Ne,ye)}}}function pe(Y,Z,K){l.push(Y),l.push(Z),l.push(K)}function de(Y,Z,K){Ee(Y),Ee(Z),Ee(K);const ue=i.length/3,re=p.generateTopUV(n,i,ue-3,ue-2,ue-1);Te(re[0]),Te(re[1]),Te(re[2])}function be(Y,Z,K,ue){Ee(Y),Ee(Z),Ee(ue),Ee(Z),Ee(K),Ee(ue);const re=i.length/3,E=p.generateSideWallUV(n,i,re-6,re-3,re-2,re-1);Te(E[0]),Te(E[1]),Te(E[3]),Te(E[1]),Te(E[2]),Te(E[3])}function Ee(Y){i.push(l[Y*3+0]),i.push(l[Y*3+1]),i.push(l[Y*3+2])}function Te(Y){s.push(Y.x),s.push(Y.y)}}}toJSON(){const e=Pe.prototype.toJSON.call(this),t=this.parameters.shapes,n=this.parameters.options;return Py(t,n,e)}}const Cy={generateTopUV:function(r,e,t,n,i){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new J(s,o),new J(a,l),new J(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],v=e[s*3],x=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<.01?[new J(o,1-l),new J(c,1-u),new J(d,1-m),new J(v,1-g)]:[new J(a,1-l),new J(h,1-u),new J(f,1-m),new J(x,1-g)]}};function Py(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Dy extends Pe{constructor(e,t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Fe(i,3)),this.setAttribute("normal",new Fe(s,3)),this.setAttribute("uv",new Fe(o,2));function c(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const m=d.holes;Wn.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=m.length;x<g;x++){const p=m[x];Wn.isClockWise(p)===!0&&(m[x]=p.reverse())}const v=Wn.triangulateShape(f,m);for(let x=0,g=m.length;x<g;x++){const p=m[x];f=f.concat(p)}for(let x=0,g=f.length;x<g;x++){const p=f[x];i.push(p.x,p.y,0),s.push(0,0,1),o.push(p.x,p.y)}for(let x=0,g=v.length;x<g;x++){const p=v[x],b=p[0]+u,T=p[1]+u,S=p[2]+u;n.push(b,T,S),l+=3}}}toJSON(){const e=Pe.prototype.toJSON.call(this),t=this.parameters.shapes;return Iy(t,e)}}function Iy(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class Fy extends Pe{constructor(e=1,t=8,n=6,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new w,d=new w,f=[],m=[],v=[],x=[];for(let g=0;g<=n;g++){const p=[],b=g/n;let T=0;g==0&&o==0?T=.5/t:g==n&&l==Math.PI&&(T=-.5/t);for(let S=0;S<=t;S++){const y=S/t;u.x=-e*Math.cos(i+y*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(i+y*s)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),x.push(y+T,1-b),p.push(c++)}h.push(p)}for(let g=0;g<n;g++)for(let p=0;p<t;p++){const b=h[g][p+1],T=h[g][p],S=h[g+1][p],y=h[g+1][p+1];(g!==0||o>0)&&f.push(b,T,y),(g!==n-1||l<Math.PI)&&f.push(T,S,y)}this.setIndex(f),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(x,2))}}class Ny extends ft{constructor(e){super(),this.type="ShadowMaterial",this.color=new ae(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}}Ny.prototype.isShadowMaterial=!0;class qo extends Gt{constructor(e){super(e),this.type="RawShaderMaterial"}}qo.prototype.isRawShaderMaterial=!0;class xi extends ft{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dr,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this}}xi.prototype.isMeshStandardMaterial=!0;class zy extends xi{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=zt(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new ae).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this}}zy.prototype.isMeshPhysicalMaterial=!0;class By extends ft{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new ae(16777215),this.specular=new ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dr,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}By.prototype.isMeshPhongMaterial=!0;class Oy extends ft{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ae(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dr,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}Oy.prototype.isMeshToonMaterial=!0;class ky extends ft{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dr,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}ky.prototype.isMeshNormalMaterial=!0;class Uy extends ft{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}}Uy.prototype.isMeshLambertMaterial=!0;class Hy extends ft{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ae(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dr,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}}Hy.prototype.isMeshMatcapMaterial=!0;class Vy extends ps{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}Vy.prototype.isLineDashedMaterial=!0;const Ke={arraySlice:function(r,e,t){return Ke.isTypedArray(r)?new r.constructor(r.subarray(e,t!==void 0?t:r.length)):r.slice(e,t)},convertArray:function(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)},isTypedArray:function(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)},getKeyframeOrder:function(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n},sortedArray:function(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i},flattenJSON:function(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)},subclip:function(r,e,t,n,i=30){const s=r.clone();s.name=e;const o=[];for(let l=0;l<s.tracks.length;++l){const c=s.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){const m=c.times[f]*i;if(!(m<t||m>=n)){u.push(c.times[f]);for(let v=0;v<h;++v)d.push(c.values[f*h+v])}}u.length!==0&&(c.times=Ke.convertArray(u,c.times.constructor),c.values=Ke.convertArray(d,c.values.constructor),o.push(c))}s.tracks=o;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s},makeClipAdditive:function(r,e=0,t=r,n=30){n<=0&&(n=30);const i=t.tracks.length,s=e/n;for(let o=0;o<i;++o){const a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=r.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0;const u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const m=a.times.length-1;let v;if(s<=a.times[0]){const g=h,p=u-h;v=Ke.arraySlice(a.values,g,p)}else if(s>=a.times[m]){const g=m*u+h,p=g+u-h;v=Ke.arraySlice(a.values,g,p)}else{const g=a.createInterpolant(),p=h,b=u-h;g.evaluate(s),v=Ke.arraySlice(g.resultBuffer,p,b)}l==="quaternion"&&new rt().fromArray(v).normalize().conjugate().toArray(v);const x=c.times.length;for(let g=0;g<x;++g){const p=g*f+d;if(l==="quaternion")rt.multiplyQuaternionsFlat(c.values,p,v,0,c.values,p);else{const b=f-d*2;for(let T=0;T<b;++T)c.values[p+T]-=v[T]}}}return r.blendMode=Iu,r}};class Jn{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,s)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(i===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,s,e)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}Jn.prototype.beforeStart_=Jn.prototype.copySampleValue_;Jn.prototype.afterEnd_=Jn.prototype.copySampleValue_;class Gy extends Jn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wi,endingEnd:Wi}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case qi:s=e,a=2*t-n;break;case wo:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qi:o=e,l=2*n-t;break;case wo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),v=m*m,x=v*m,g=-d*x+2*d*v-d*m,p=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*m+1,b=(-1-f)*x+(1.5+f)*v+.5*m,T=f*x-f*v;for(let S=0;S!==a;++S)s[S]=g*o[h+S]+p*o[c+S]+b*o[l+S]+T*o[u+S];return s}}class fd extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}}class Wy extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class dn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ke.convertArray(t,this.TimeBufferType),this.values=Ke.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ke.convertArray(e.times,Array),values:Ke.convertArray(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gy(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=Ke.arraySlice(n,s,o),this.values=Ke.arraySlice(this.values,s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Ke.isTypedArray(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=Ke.arraySlice(this.times),t=Ke.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===ca,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=Ke.arraySlice(e,0,o),this.values=Ke.arraySlice(t,0,o*n)):(this.times=e,this.values=t),this}clone(){const e=Ke.arraySlice(this.times,0),t=Ke.arraySlice(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Mo;class xr extends dn{}xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=_o;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;class pd extends dn{}pd.prototype.ValueTypeName="color";class bo extends dn{}bo.prototype.ValueTypeName="number";class qy extends Jn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)rt.slerpFlat(s,0,o,c-a,o,c,l);return s}}class ms extends dn{InterpolantFactoryMethodLinear(e){return new qy(this.times,this.values,this.getValueSize(),e)}}ms.prototype.ValueTypeName="quaternion";ms.prototype.DefaultInterpolation=Mo;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class yr extends dn{}yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=_o;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends dn{}So.prototype.ValueTypeName="vector";class Oh{constructor(e,t=-1,n,i=Rl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Yy(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(dn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Ke.getKeyframeOrder(l);l=Ke.sortedArray(l,1,h),c=Ke.sortedArray(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new bo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,v){if(f.length!==0){const x=[],g=[];Ke.flattenJSON(f,x,g,m),x.length!==0&&v.push(new u(d,x,g))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(const v in f){const x=[],g=[];for(let p=0;p!==d[m].morphTargets.length;++p){const b=d[m];x.push(b.time),g.push(b.morphTarget===v?1:0)}i.push(new bo(".morphTargetInfluence["+v+"]",x,g))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(So,f+".position",d,"pos",i),n(ms,f+".quaternion",d,"rot",i),n(So,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Xy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bo;case"vector":case"vector2":case"vector3":case"vector4":return So;case"color":return pd;case"quaternion":return ms;case"bool":case"boolean":return xr;case"string":return yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Yy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Xy(r.type);if(r.times===void 0){const t=[],n=[];Ke.flattenJSON(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const sr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class jy{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const Zy=new jy;class ni{constructor(e){this.manager=e!==void 0?e:Zy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const $t={};class Jy extends ni{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=sr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;if($t[e]!==void 0){$t[e].push({onLoad:t,onProgress:n,onError:i});return}const a=/^data:(.*?)(;base64)?,(.*)$/,l=e.match(a);let c;if(l){const h=l[1],u=!!l[2];let d=l[3];d=decodeURIComponent(d),u&&(d=atob(d));try{let f;const m=(this.responseType||"").toLowerCase();switch(m){case"arraybuffer":case"blob":const v=new Uint8Array(d.length);for(let g=0;g<d.length;g++)v[g]=d.charCodeAt(g);m==="blob"?f=new Blob([v.buffer],{type:h}):f=v.buffer;break;case"document":f=new DOMParser().parseFromString(d,h);break;case"json":f=JSON.parse(d);break;default:f=d;break}setTimeout(function(){t&&t(f),s.manager.itemEnd(e)},0)}catch(f){setTimeout(function(){i&&i(f),s.manager.itemError(e),s.manager.itemEnd(e)},0)}}else{$t[e]=[],$t[e].push({onLoad:t,onProgress:n,onError:i}),c=new XMLHttpRequest,c.open("GET",e,!0),c.addEventListener("load",function(h){const u=this.response,d=$t[e];if(delete $t[e],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),sr.add(e,u);for(let f=0,m=d.length;f<m;f++){const v=d[f];v.onLoad&&v.onLoad(u)}s.manager.itemEnd(e)}else{for(let f=0,m=d.length;f<m;f++){const v=d[f];v.onError&&v.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)}},!1),c.addEventListener("progress",function(h){const u=$t[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onProgress&&m.onProgress(h)}},!1),c.addEventListener("error",function(h){const u=$t[e];delete $t[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onError&&m.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),c.addEventListener("abort",function(h){const u=$t[e];delete $t[e];for(let d=0,f=u.length;d<f;d++){const m=u[d];m.onError&&m.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),this.responseType!==void 0&&(c.responseType=this.responseType),this.withCredentials!==void 0&&(c.withCredentials=this.withCredentials),c.overrideMimeType&&c.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(const h in this.requestHeader)c.setRequestHeader(h,this.requestHeader[h]);c.send(null)}return s.manager.itemStart(e),c}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class md extends ni{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=sr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=document.createElementNS("http://www.w3.org/1999/xhtml","img");function l(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1),sr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class $y extends ni{constructor(e){super(e)}load(e,t,n,i){const s=new ko,o=new md(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return s}}class Qy extends ni{constructor(e){super(e)}load(e,t,n,i){const s=new vt,o=new md(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a;const l=e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0;s.format=l?pi:Pt,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Wt{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new J:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new w,i=[],s=[],o=[],a=new w,l=new he;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new w),i[f].normalize()}s[0]=new w,o[0]=new w;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(zt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(zt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xo extends Wt{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new J,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}Xo.prototype.isEllipseCurve=!0;class gd extends Xo{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.type="ArcCurve"}}gd.prototype.isArcCurve=!0;function Ol(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+e*s+t*o+n*a}}}const js=new w,Ua=new Ol,Ha=new Ol,Va=new Ol;class kl extends Wt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(js.subVectors(i[0],i[1]).add(i[0]),c=js);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(js.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),Ua.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,x),Ha.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,x),Va.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,x)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ha.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Va.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ua.calc(l),Ha.calc(l),Va.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}kl.prototype.isCatmullRomCurve3=!0;function kh(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function Ky(r,e){const t=1-r;return t*t*e}function e_(r,e){return 2*(1-r)*r*e}function t_(r,e){return r*r*e}function Jr(r,e,t,n){return Ky(r,e)+e_(r,t)+t_(r,n)}function n_(r,e){const t=1-r;return t*t*t*e}function i_(r,e){const t=1-r;return 3*t*t*r*e}function r_(r,e){return 3*(1-r)*r*r*e}function s_(r,e){return r*r*r*e}function $r(r,e,t,n,i){return n_(r,e)+i_(r,t)+r_(r,n)+s_(r,i)}class Ul extends Wt{constructor(e=new J,t=new J,n=new J,i=new J){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new J){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set($r(e,i.x,s.x,o.x,a.x),$r(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Ul.prototype.isCubicBezierCurve=!0;class vd extends Wt{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){const n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set($r(e,i.x,s.x,o.x,a.x),$r(e,i.y,s.y,o.y,a.y),$r(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}vd.prototype.isCubicBezierCurve3=!0;class Yo extends Wt{constructor(e=new J,t=new J){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new J){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new J;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Yo.prototype.isLineCurve=!0;class o_ extends Wt{constructor(e=new w,t=new w){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new w){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hl extends Wt{constructor(e=new J,t=new J,n=new J){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Jr(e,i.x,s.x,o.x),Jr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Hl.prototype.isQuadraticBezierCurve=!0;class xd extends Wt{constructor(e=new w,t=new w,n=new w){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Jr(e,i.x,s.x,o.x),Jr(e,i.y,s.y,o.y),Jr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}xd.prototype.isQuadraticBezierCurve3=!0;class Vl extends Wt{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new J){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(kh(a,l.x,c.x,h.x,u.x),kh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new J().fromArray(i))}return this}}Vl.prototype.isSplineCurve=!0;var a_=Object.freeze({__proto__:null,ArcCurve:gd,CatmullRomCurve3:kl,CubicBezierCurve:Ul,CubicBezierCurve3:vd,EllipseCurve:Xo,LineCurve:Yo,LineCurve3:o_,QuadraticBezierCurve:Hl,QuadraticBezierCurve3:xd,SplineCurve:Vl});class l_ extends Wt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new Yo(t,e))}getPoint(e){const t=e*this.getLength(),n=this.getCurveLengths();let i=0;for(;i<n.length;){if(n[i]>=t){const s=n[i]-t,o=this.curves[i],a=o.getLength(),l=a===0?0:1-s/a;return o.getPointAt(l)}i++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o&&o.isEllipseCurve?e*2:o&&(o.isLineCurve||o.isLineCurve3)?1:o&&o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new a_[i.type]().fromJSON(i))}return this}}class dl extends l_{constructor(e){super(),this.type="Path",this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yo(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Hl(this.currentPoint.clone(),new J(e,t),new J(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const a=new Ul(this.currentPoint.clone(),new J(e,t),new J(n,i),new J(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Vl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){const c=new Xo(e,t,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gl extends dl{constructor(e){super(e),this.uuid=hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new dl().fromJSON(i))}return this}}class un extends Ue{constructor(e,t=1){super(),this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}un.prototype.isLight=!0;class yd extends un{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(Ue.DefaultUp),this.updateMatrix(),this.groundColor=new ae(t)}copy(e){return un.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}yd.prototype.isHemisphereLight=!0;const Uh=new he,Hh=new w,Vh=new w;class Wl{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new J(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class _d extends Wl{constructor(){super(new St(50,1,.5,500)),this.focus=1}updateMatrices(e){const t=this.camera,n=al*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}_d.prototype.isSpotLightShadow=!0;class c_ extends un{constructor(e,t,n=0,i=Math.PI/3,s=0,o=1){super(e,t),this.type="SpotLight",this.position.copy(Ue.DefaultUp),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.shadow=new _d}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}c_.prototype.isSpotLight=!0;const Gh=new he,Ir=new w,Ga=new w;class Md extends Wl{constructor(){super(new St(90,1,.5,500)),this._frameExtents=new J(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ir),Ga.copy(n.position),Ga.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ga),n.updateMatrixWorld(),i.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh)}}Md.prototype.isPointLightShadow=!0;class wd extends un{constructor(e,t,n=0,i=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Md}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}wd.prototype.isPointLight=!0;class jo extends Il{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}jo.prototype.isOrthographicCamera=!0;class bd extends Wl{constructor(){super(new jo(-5,5,5,-5,.5,500))}}bd.prototype.isDirectionalLightShadow=!0;class Sd extends un{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Ue.DefaultUp),this.updateMatrix(),this.target=new Ue,this.shadow=new bd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}Sd.prototype.isDirectionalLight=!0;class h_ extends un{constructor(e,t){super(e,t),this.type="AmbientLight"}}h_.prototype.isAmbientLight=!0;class u_ extends un{constructor(e,t,n=10,i=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=i}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}u_.prototype.isRectAreaLight=!0;class Ed{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new w)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}}Ed.prototype.isSphericalHarmonics3=!0;class ql extends un{constructor(e=new Ed,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}ql.prototype.isLightProbe=!0;class d_{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}}class Td extends Pe{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){const e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}Td.prototype.isInstancedBufferGeometry=!0;class Ad extends qe{constructor(e,t,n,i){typeof n=="number"&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=i||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}Ad.prototype.isInstancedBufferAttribute=!0;class f_ extends ni{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=sr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){sr.add(e,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){i&&i(l),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}}f_.prototype.isImageBitmapLoader=!0;let Zs;const p_={getContext:function(){return Zs===void 0&&(Zs=new(window.AudioContext||window.webkitAudioContext)),Zs},setContext:function(r){Zs=r}};class m_ extends ni{constructor(e){super(e)}load(e,t,n,i){const s=this,o=new Jy(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{const l=a.slice(0);p_.getContext().decodeAudioData(l,function(h){t(h)})}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}}class g_ extends ql{constructor(e,t,n=1){super(void 0,n);const i=new ae().set(e),s=new ae().set(t),o=new w(i.r,i.g,i.b),a=new w(s.r,s.g,s.b),l=Math.sqrt(Math.PI),c=l*Math.sqrt(.75);this.sh.coefficients[0].copy(o).add(a).multiplyScalar(l),this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(c)}}g_.prototype.isHemisphereLightProbe=!0;class v_ extends ql{constructor(e,t=1){super(void 0,t);const n=new ae().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}v_.prototype.isAmbientLightProbe=!0;class x_ extends Ue{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}class y_{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){rt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;rt.multiplyQuaternionsFlat(e,o,e,t,e,n),rt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Xl="\\[\\]\\.:\\/",__=new RegExp("["+Xl+"]","g"),Yl="[^"+Xl+"]",M_="[^"+Xl.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",Yl),b_=/(WCOD+)?/.source.replace("WCOD",M_),S_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),T_=new RegExp("^"+w_+b_+S_+E_+"$"),A_=["material","materials","bones"];class L_{constructor(e,t,n){const i=n||We.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class We{constructor(e,t,n){this.path=t,this.parsedPath=n||We.parseTrackName(t),this.node=We.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new We.Composite(e,t,n):new We(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(__,"")}static parseTrackName(e){const t=T_.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);A_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.node[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=We.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}We.Composite=L_;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class R_{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Wi,endingEnd:Wi};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=bm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;if(l<0||n===0)return;this._startTime=null,t=n*l}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Iu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Rl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===Sm;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===wm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=qi,i.endingEnd=qi):(e?i.endingStart=this.zeroSlopeAtStart?qi:Wi:i.endingStart=wo,t?i.endingEnd=this.zeroSlopeAtEnd?qi:Wi:i.endingEnd=wo)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}class C_ extends vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let m=h[f];if(m!==void 0)o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}const v=t&&t._propertyBindings[u].binding.parsedPath;m=new y_(We.create(n,f,v),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new fd(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?Oh.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Rl),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new R_(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?Oh.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}C_.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class P_ extends ti{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}P_.prototype.isInstancedInterleavedBuffer=!0;class D_ extends Ue{constructor(e){super(),this.material=e,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}}D_.prototype.isImmediateRenderObject=!0;const On=new w,Js=new he,Wa=new he;class I_ extends Bl{constructor(e){const t=Ld(e),n=new Pe,i=[],s=[],o=new ae(0,0,1),a=new ae(0,1,0);for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(o.r,o.g,o.b),s.push(a.r,a.g,a.b))}n.setAttribute("position",new Fe(i,3)),n.setAttribute("color",new Fe(s,3));const l=new ps({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");Wa.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){const a=t[s];a.parent&&a.parent.isBone&&(Js.multiplyMatrices(Wa,a.matrixWorld),On.setFromMatrixPosition(Js),i.setXYZ(o,On.x,On.y,On.z),Js.multiplyMatrices(Wa,a.parent.matrixWorld),On.setFromMatrixPosition(Js),i.setXYZ(o+1,On.x,On.y,On.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}}function Ld(r){const e=[];r&&r.isBone&&e.push(r);for(let t=0;t<r.children.length;t++)e.push.apply(e,Ld(r.children[t]));return e}class F_ extends Bl{constructor(e=10,t=10,n=4473924,i=8947848){n=new ae(n),i=new ae(i);const s=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,m=-a;d<=t;d++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);const v=d===s?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new Pe;h.setAttribute("position",new Fe(l,3)),h.setAttribute("color",new Fe(c,3));const u=new ps({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}}const N_=new Float32Array(1);new Int32Array(N_.buffer);const Qi=4,qn=8,sn=Math.pow(2,qn),Rd=[.125,.215,.35,.446,.526,.582],Cd=qn-Qi+1+Rd.length,zi=20,cn={[It]:0,[Oo]:1,[Pl]:2,[Nu]:3,[zu]:4,[Bu]:5,[Cl]:6},hi=new fs({side:ht,depthWrite:!1,depthTest:!1}),z_=new Qe(new Dl,hi),qa=new jo,{_lodPlanes:Fr,_sizeLods:Wh,_sigmas:$s}=k_(),qh=new ae;let Xa=null;const ui=(1+Math.sqrt(5))/2,Bi=1/ui,Xh=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,ui,Bi),new w(0,ui,-Bi),new w(Bi,0,ui),new w(-Bi,0,ui),new w(ui,Bi,0),new w(-ui,Bi,0)];function Yh(r){const e=Math.max(r.r,r.g,r.b),t=Math.min(Math.max(Math.ceil(Math.log2(e)),-128),127);return r.multiplyScalar(Math.pow(2,-t)),(t+128)/255}class B_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._blurMaterial=U_(zi),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Xa=this._renderer.getRenderTarget();const s=this._allocateTargets();return this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e){return this._fromTexture(e)}fromCubemap(e){return this._fromTexture(e)}compileCubemapShader(){this._cubemapShader===null&&(this._cubemapShader=Jh(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){this._equirectShader===null&&(this._equirectShader=Zh(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),this._cubemapShader!==null&&this._cubemapShader.dispose(),this._equirectShader!==null&&this._equirectShader.dispose();for(let e=0;e<Fr.length;e++)Fr[e].dispose()}_cleanup(e){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(Xa),e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e){Xa=this._renderer.getRenderTarget();const t=this._allocateTargets(e);return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(e){const t={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:ds,format:kp,encoding:O_(e)?e.encoding:Pl,depthBuffer:!1},n=jh(t);return n.depthBuffer=!e,this._pingPongRenderTarget=jh(t),n}_compileMaterial(e){const t=new Qe(Fr[0],e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,n,i){const a=new St(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.outputEncoding,f=h.toneMapping;h.getClearColor(qh),h.toneMapping=Ji,h.outputEncoding=It,h.autoClear=!1;let m=!1;const v=e.background;if(v){if(v.isColor){hi.color.copy(v).convertSRGBToLinear(),e.background=null;const x=Yh(hi.color);hi.opacity=x,m=!0}}else{hi.color.copy(qh).convertSRGBToLinear();const x=Yh(hi.color);hi.opacity=x,m=!0}for(let x=0;x<6;x++){const g=x%3;g==0?(a.up.set(0,l[x],0),a.lookAt(c[x],0,0)):g==1?(a.up.set(0,0,l[x]),a.lookAt(0,c[x],0)):(a.up.set(0,l[x],0),a.lookAt(0,0,c[x])),Qs(i,g*sn,x>2?sn:0,sn,sn),h.setRenderTarget(i),m&&h.render(z_,a),h.render(e,a)}h.toneMapping=f,h.outputEncoding=d,h.autoClear=u}_textureToCubeUV(e,t){const n=this._renderer;e.isCubeTexture?this._cubemapShader==null&&(this._cubemapShader=Jh()):this._equirectShader==null&&(this._equirectShader=Zh());const i=e.isCubeTexture?this._cubemapShader:this._equirectShader,s=new Qe(Fr[0],i),o=i.uniforms;o.envMap.value=e,e.isCubeTexture||o.texelSize.value.set(1/e.image.width,1/e.image.height),o.inputEncoding.value=cn[e.encoding],o.outputEncoding.value=cn[t.texture.encoding],Qs(t,0,0,3*sn,2*sn),n.setRenderTarget(t),n.render(s,qa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<Cd;i++){const s=Math.sqrt($s[i]*$s[i]-$s[i-1]*$s[i-1]),o=Xh[(i-1)%Xh.length];this._blur(e,i-1,i,s,o)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qe(Fr[i],c),d=c.uniforms,f=Wh[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*zi-1),v=s/m,x=isFinite(s)?1+Math.floor(h*v):zi;x>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${zi}`);const g=[];let p=0;for(let y=0;y<zi;++y){const C=y/v,I=Math.exp(-C*C/2);g.push(I),y==0?p+=I:y<x&&(p+=2*I)}for(let y=0;y<g.length;y++)g[y]=g[y]/p;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a),d.dTheta.value=m,d.mipInt.value=qn-n,d.inputEncoding.value=cn[e.texture.encoding],d.outputEncoding.value=cn[e.texture.encoding];const b=Wh[i],T=3*Math.max(0,sn-2*b),S=(i===0?0:2*sn)+2*b*(i>qn-Qi?i-qn+Qi:0);Qs(t,T,S,3*b,2*b),l.setRenderTarget(t),l.render(u,qa)}}function O_(r){return r===void 0||r.type!==ds?!1:r.encoding===It||r.encoding===Oo||r.encoding===Cl}function k_(){const r=[],e=[],t=[];let n=qn;for(let i=0;i<Cd;i++){const s=Math.pow(2,n);e.push(s);let o=1/s;i>qn-Qi?o=Rd[i-qn+Qi-1]:i==0&&(o=0),t.push(o);const a=1/(s-1),l=-a/2,c=1+a/2,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,m=2,v=1,x=new Float32Array(f*d*u),g=new Float32Array(m*d*u),p=new Float32Array(v*d*u);for(let T=0;T<u;T++){const S=T%3*2/3-1,y=T>2?0:-1,C=[S,y,0,S+2/3,y,0,S+2/3,y+1,0,S,y,0,S+2/3,y+1,0,S,y+1,0];x.set(C,f*d*T),g.set(h,m*d*T);const I=[T,T,T,T,T,T];p.set(I,v*d*T)}const b=new Pe;b.setAttribute("position",new qe(x,f)),b.setAttribute("uv",new qe(g,m)),b.setAttribute("faceIndex",new qe(p,v)),r.push(b),n>Qi&&n--}return{_lodPlanes:r,_sizeLods:e,_sigmas:t}}function jh(r){const e=new En(3*sn,3*sn,r);return e.texture.mapping=zo,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function Qs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function U_(r){const e=new Float32Array(r),t=new w(0,1,0);return new qo({name:"SphericalGaussianBlur",defines:{n:r},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t},inputEncoding:{value:cn[It]},outputEncoding:{value:cn[It]}},vertexShader:jl(),fragmentShader:`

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

			${Zl()}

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Zh(){const r=new J(1,1);return new qo({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:r},inputEncoding:{value:cn[It]},outputEncoding:{value:cn[It]}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform vec2 texelSize;

			${Zl()}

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Jh(){return new qo({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:cn[It]},outputEncoding:{value:cn[It]}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			${Zl()}

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;
				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function jl(){return`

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
	`}function Zl(){return`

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
	`}Wt.create=function(r,e){return console.log("THREE.Curve.create() has been deprecated"),r.prototype=Object.create(Wt.prototype),r.prototype.constructor=r,r.prototype.getPoint=e,r};dl.prototype.fromPoints=function(r){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(r)};F_.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};I_.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};ni.prototype.extractUrlBase=function(r){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),d_.extractUrlBase(r)};ni.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};qt.prototype.center=function(r){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(r)};qt.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};qt.prototype.isIntersectionBox=function(r){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};qt.prototype.isIntersectionSphere=function(r){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(r)};qt.prototype.size=function(r){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(r)};pr.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Ho.prototype.setFromMatrix=function(r){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(r)};gt.prototype.flattenToArrayOffset=function(r,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(r,e)};gt.prototype.multiplyVector3=function(r){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),r.applyMatrix3(this)};gt.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};gt.prototype.applyToBufferAttribute=function(r){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),r.applyMatrix3(this)};gt.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};gt.prototype.getInverse=function(r){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(r).invert()};he.prototype.extractPosition=function(r){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(r)};he.prototype.flattenToArrayOffset=function(r,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(r,e)};he.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new w().setFromMatrixColumn(this,3)};he.prototype.setRotationFromQuaternion=function(r){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(r)};he.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};he.prototype.multiplyVector3=function(r){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};he.prototype.multiplyVector4=function(r){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};he.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};he.prototype.rotateAxis=function(r){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),r.transformDirection(this)};he.prototype.crossVector=function(r){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};he.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};he.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};he.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};he.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};he.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};he.prototype.applyToBufferAttribute=function(r){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};he.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};he.prototype.makeFrustum=function(r,e,t,n,i,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(r,e,n,t,i,s)};he.prototype.getInverse=function(r){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(r).invert()};on.prototype.isIntersectionLine=function(r){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(r)};rt.prototype.multiplyVector3=function(r){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),r.applyQuaternion(this)};rt.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};mr.prototype.isIntersectionBox=function(r){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};mr.prototype.isIntersectionPlane=function(r){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(r)};mr.prototype.isIntersectionSphere=function(r){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(r)};ut.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};ut.prototype.barycoordFromPoint=function(r,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(r,e)};ut.prototype.midpoint=function(r){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(r)};ut.prototypenormal=function(r){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(r)};ut.prototype.plane=function(r){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(r)};ut.barycoordFromPoint=function(r,e,t,n,i){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),ut.getBarycoord(r,e,t,n,i)};ut.normal=function(r,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),ut.getNormal(r,e,t,n)};Gl.prototype.extractAllPoints=function(r){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(r)};Gl.prototype.extrude=function(r){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new Wo(this,r)};Gl.prototype.makeGeometry=function(r){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new Dy(this,r)};J.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};J.prototype.distanceToManhattan=function(r){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(r)};J.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};w.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};w.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};w.prototype.getPositionFromMatrix=function(r){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(r)};w.prototype.getScaleFromMatrix=function(r){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(r)};w.prototype.getColumnFromMatrix=function(r,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,r)};w.prototype.applyProjection=function(r){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(r)};w.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};w.prototype.distanceToManhattan=function(r){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(r)};w.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};ke.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};ke.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Ue.prototype.getChildByName=function(r){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(r)};Ue.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};Ue.prototype.translate=function(r,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,r)};Ue.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};Ue.prototype.applyMatrix=function(r){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(r)};Object.defineProperties(Ue.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(r){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=r}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});Qe.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(Qe.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),Fu},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});od.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};St.prototype.setLens=function(r,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(r)};Object.defineProperties(un.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(r){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=r}},shadowCameraLeft:{set:function(r){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=r}},shadowCameraRight:{set:function(r){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=r}},shadowCameraTop:{set:function(r){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=r}},shadowCameraBottom:{set:function(r){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=r}},shadowCameraNear:{set:function(r){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=r}},shadowCameraFar:{set:function(r){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=r}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(r){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=r}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(r){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=r}},shadowMapHeight:{set:function(r){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=r}}});Object.defineProperties(qe.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===nr},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(nr)}}});qe.prototype.setDynamic=function(r){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(r===!0?nr:ns),this};qe.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},qe.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Pe.prototype.addIndex=function(r){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(r)};Pe.prototype.addAttribute=function(r,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(r,new qe(arguments[1],arguments[2]))):r==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(r,e)};Pe.prototype.addDrawCall=function(r,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(r,e)};Pe.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};Pe.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};Pe.prototype.removeAttribute=function(r){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(r)};Pe.prototype.applyMatrix=function(r){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(r)};Object.defineProperties(Pe.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});ti.prototype.setDynamic=function(r){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(r===!0?nr:ns),this};ti.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Wo.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};Wo.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};Wo.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};vr.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Object.defineProperties(ft.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new ae}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(r){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=r===Lu}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(r){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=r}}});Object.defineProperties(Gt.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(r){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=r}}});Xe.prototype.clearTarget=function(r,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(r),this.clear(e,t,n)};Xe.prototype.animate=function(r){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(r)};Xe.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};Xe.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};Xe.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};Xe.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};Xe.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};Xe.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};Xe.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};Xe.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};Xe.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};Xe.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};Xe.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};Xe.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};Xe.prototype.enableScissorTest=function(r){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(r)};Xe.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};Xe.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};Xe.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};Xe.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};Xe.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};Xe.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};Xe.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};Xe.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};Xe.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};Xe.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(Xe.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(r){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=r}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(r){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=r}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(r){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=r===!0?Oo:It}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(nd.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(En.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(r){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=r}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(r){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=r}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(r){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=r}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(r){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=r}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(r){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=r}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(r){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=r}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(r){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=r}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(r){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=r}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(r){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=r}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(r){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=r}}});x_.prototype.load=function(r){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return new m_().load(r,function(n){e.setBuffer(n)}),this};Fl.prototype.updateCubeMap=function(r,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(r,e)};Fl.prototype.clear=function(r,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(r,e,t,n)};fr.crossOrigin=void 0;fr.loadTexture=function(r,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const i=new Qy;i.setCrossOrigin(this.crossOrigin);const s=i.load(r,t,void 0,n);return e&&(s.mapping=e),s};fr.loadTextureCube=function(r,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const i=new $y;i.setCrossOrigin(this.crossOrigin);const s=i.load(r,t,void 0,n);return e&&(s.mapping=e),s};fr.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};fr.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Au);const Jl=["lowest","low","medium","high","ultra"],H_=Jl.indexOf("medium"),Pd=Jl.indexOf("high"),Dd=[{pixels:5e5,cloudSteps:14,fine:!1,grass:.3,shadow:1024,glow:!1},{pixels:9e5,cloudSteps:18,fine:!1,grass:.5,shadow:1024,glow:!1},{pixels:15e5,cloudSteps:24,fine:!0,grass:.75,shadow:1024,glow:!0},{pixels:2e6,cloudSteps:32,fine:!0,grass:1,shadow:2048,glow:!0},{pixels:32e5,cloudSteps:44,fine:!0,grass:1,shadow:2048,glow:!0}],V_=2500,G_=1500,W_=250,q_=1e3/48,X_=1e3/56;function Y_(){const{deviceMemory:r=8}=navigator;return r<=4||navigator.hardwareConcurrency<=4||matchMedia("(pointer: coarse)").matches?H_:Pd}const fl=Jl.indexOf(new URLSearchParams(location.search).get("quality")??"");let kn=fl>=0?fl:Y_();const Id=[];function _r(r){Id.push(r),r(Dd[kn])}function Ya(r){kn=r,Id.forEach(e=>e(Dd[kn]))}let Fd=fl<0,$h=V_,Ks=0,ja=0,eo=0,to=0,Qh=6,Nr=null;function j_(r){if(!(!Fd||r>W_)){if($h>0){$h-=r;return}Ks+=r,ja++,!(Ks<G_)&&(Z_(Ks/ja),Ks=ja=0)}}function Z_(r){eo=r>q_?eo+1:0,to=r<X_?to+1:0,eo>=2?(eo=0,kn>0?(Nr??(Nr={level:kn,ms:r}),Qh*=2,Ya(kn-1)):Nr&&r>Nr.ms*.9&&(Fd=!1,Ya(Nr.level))):to>=Qh&&kn<Pd&&(to=0,Nr=null,Ya(kn+1))}const Be=Math.PI*2,Zo=Be/360,fn=[-1,1],$n=new w(0,1,0),z=(r=0,e=0,t=0)=>new w(r,e,t),De=(r,e,t)=>Math.max(e,Math.min(t,r)),ce=(r,e,t)=>r+(e-r)*t,mi=r=>{const e=De(r,0,1);return e*e*(3-2*e)},$e=(r,e,t)=>mi((t-r)/(e-r)),xe=(r,e)=>Math.exp(-((r/e)**2)),Qn=r=>Math.asin(De(Math.sin(r),-1,1))/Zo,Ze=(r,e)=>1-Math.exp(-e*r);function ii(...r){const e=r.length-1,t=r.map((n,i)=>{const[s,o]=[r[Math.max(0,i-1)],r[Math.min(e,i+1)]];return(o[1]-s[1])/(o[0]-s[0])});return n=>{if(n<=r[0][0])return r[0][1];if(n>=r[e][0])return r[e][1];let i=0;for(;n>r[i+1][0];)i++;const[[s,o],[a,l]]=[r[i],r[i+1]],c=a-s,h=(n-s)/c,[u,d]=[h*h,h*h*h];return(2*d-3*u+1)*o+(d-2*u+h)*c*t[i]+(3*u-2*d)*l+(d-u)*c*t[i+1]}}const Nd=matchMedia("(prefers-reduced-motion: reduce)").matches;function Rn(r){let e=r;const t=()=>(e=e*16807%2147483647,(e-1)/2147483646);return{rnd:t,rr:(n,i)=>ce(n,i,t())}}const gi=document.getElementById("c"),Rt=new Xe({canvas:gi,depth:!1,stencil:!1,powerPreference:"high-performance"});Rt.shadowMap.enabled=!0;Rt.shadowMap.type=Sl;const J_=Math.min(4,Rt.capabilities.getMaxAnisotropy()),Xt=new vr,Ct=new St(45,1,.2,900),tn={value:0},Jo=z(-.78,.16,-.6).normalize(),$_=2;let zd=1/0;function Bd(){const r=Math.sqrt(zd/(innerWidth*innerHeight));Rt.setPixelRatio(Math.min(devicePixelRatio,$_,r)),Rt.setSize(innerWidth,innerHeight),Ct.fov=innerWidth<480?62:innerWidth<768?52:45,Ct.aspect=innerWidth/innerHeight,Ct.updateProjectionMatrix()}_r(r=>{zd=r.pixels,Bd()});const gs={film:.7,rough:.34,metal:.42,open:1,grain:.35},Ht={...gs,hue:0,sat:.86,light:.46},Xn={...gs,hue:0,sat:.7,light:.16,film:.4,rough:.6,metal:.1,open:.5,grain:1},fo={...gs,hue:.09,sat:.62,light:.62,film:.45,rough:.36,metal:.25,grain:.3},bn={...gs,hue:.58,sat:.85,light:.44,film:.9,rough:.38,metal:.3},Kh={...gs,hue:.46,sat:.8,light:.4,film:.8,rough:.36,metal:.35,grain:.7},Eo={hue:.095,sat:.32,light:.62,film:.12,rough:.38,metal:0,open:1,grain:.35},Od={hue:.12,sat:.35,light:.83,film:0,rough:.22,metal:0,open:1,grain:.1},kd={hue:.7,sat:.3,light:.17,film:.3,rough:.2,metal:.3,open:1,grain:.15},po={hue:.985,sat:.6,light:.3,film:0,rough:.28,metal:0,open:.75,grain:.7},Q_={hue:.98,sat:.55,light:.46,film:0,rough:.3,metal:0,open:.9,grain:.9},or=512,Gr=new Float32Array(or*3*4),Ud=new Uo(Gr,or,3,Pt,wn),$l={value:Ud};let no=0;function Yn(r){const e={first:no,count:r};if(no+=r,no>or)throw new Error(`The rig holds ${or} frames, not ${no}`);return e}const os=(r,e)=>r.first+De(e,0,1)*(r.count-1);function ar(r,e,t,n,i=1){e.toArray(Gr,r*4),Gr[r*4+3]=i,t.toArray(Gr,(or+r)*4),n.toArray(Gr,(or*2+r)*4)}const K_=()=>Ud.needsUpdate=!0,Hd=`
uniform highp sampler2D uRig;
attribute float aFrame;
void rigFrame(out vec4 at, out mat3 axes) {
  int i = int(aFrame);
  float k = aFrame - float(i);
  at = mix(texelFetch(uRig, ivec2(i, 0), 0), texelFetch(uRig, ivec2(i + 1, 0), 0), k);
  vec3 side = mix(texelFetch(uRig, ivec2(i, 1), 0), texelFetch(uRig, ivec2(i + 1, 1), 0), k).xyz;
  vec3 up = mix(texelFetch(uRig, ivec2(i, 2), 0), texelFetch(uRig, ivec2(i + 1, 2), 0), k).xyz;
  axes = mat3(side, up, cross(side, up));
}
`,Vd="vec3 transformed = rigAt.xyz + rigAxes * position * rigAt.w;",Gd="vec4 rigAt; mat3 rigAxes; rigFrame(rigAt, rigAxes);",Wd=r=>Hd+r.replace("#include <beginnormal_vertex>",`${Gd}
  vec3 objectNormal = normalize(rigAxes * normal);`).replace("#include <begin_vertex>",Vd);function eM(){const r=new Nl({depthPacking:Ou});return r.onBeforeCompile=e=>{e.uniforms.uRig=$l,e.vertexShader=Hd+e.vertexShader.replace("#include <begin_vertex>",`${Gd}
  ${Vd}`)},r}const qd=(r,e=.05)=>Math.sqrt(Math.max(.0025,1-Math.max(0,1-r/e)**2)),lt=(r,e,t=1)=>({...r,open:r.open*e,light:r.light*t}),To=(r,e,t)=>(n,i,s)=>{const o=De(n,0,1),a=t(o,i)+s;return{frame:os(r,o),x:Math.cos(i)*a,y:Math.sin(i)*a,z:0,rest:-n*e}};function pl(r,e,t,n=1){const i=new kl(e),s=48,{tangents:o,normals:a}=i.computeFrenetFrames(s,!1),l=i.getSpacedPoints(s),c=o[0],h=z(0,1,0).addScaledVector(c,-c.y);h.lengthSq()<.05&&h.set(0,0,1).addScaledVector(c,-c.z),h.normalize();const u=Math.atan2(z().crossVectors(c,a[0]).dot(h),a[0].dot(h)),d=a.map((g,p)=>g.clone().applyAxisAngle(o[p],u)),f=d.map((g,p)=>z().crossVectors(o[p],g)),[m,v,x]=[z(),z(),z()];return(g,p,b)=>{const T=De(g,0,1)*s,S=Math.min(s-1,Math.floor(T)),y=T-S,C=t(T/s,p)+b;return m.lerpVectors(l[S],l[S+1],y).addScaledVector(v.lerpVectors(f[S],f[S+1],y),Math.cos(p)*C*n).addScaledVector(x.lerpVectors(d[S],d[S+1],y),Math.sin(p)*C),{frame:r,x:m.x,y:m.y,z:m.z,rest:0}}}const tM=[.72,.98,1,.78,.1];class nM{constructor(e){wt(this,"position",[]);wt(this,"frame",[]);wt(this,"uv",[]);wt(this,"colour",[]);wt(this,"finish",[]);wt(this,"index",[]);wt(this,"coarse",[]);wt(this,"rest",[]);wt(this,"seams",[]);this.rng=e}add(e,t,n,i){this.position.push(e.x,e.y,e.z),this.rest.push(e.rest),this.frame.push(e.frame),this.uv.push(t,n);const s=i.hue-Math.floor(i.hue);this.colour.push(s*255,De(i.sat,0,1)*255,De(i.light,0,1)*255,De(i.film,0,1)*255),this.finish.push(De(i.rough,0,1)*255,De(i.metal,0,1)*255,De(i.open,0,1)*255,De(i.grain,0,1)*255)}grid(e,t,n,i=!1){for(let a=0;a<=e;a++)for(let l=0;l<=t;l++){const{spot:c,paint:h,uv:u=[a/e,l/t]}=n(a/e,l/t);this.add(c,u[0],u[1],h)}const s=this.frame.length-(e+1)*(t+1),o=(a,l)=>{for(let c=l;c<=e;c+=l)for(let h=l;h<=t;h+=l){const u=s+c*(t+1)+h,[d,f,m]=[u-l*(t+1)-l,u-l*(t+1),u-l];i?a.push(d,f,m,f,u,m):a.push(d,m,f,f,m,u)}};o(this.index,1),o(this.coarse,e%2||t%2?1:2)}skin(e,t,n,i,s,o=0){const a=this.frame.length;for(let l=0;l<=t;l++)this.seams.push([a+l*(n+1),a+l*(n+1)+n]);this.grid(t,n,(l,c)=>{const h=c*Be;return{spot:e(l,h,-o),paint:s(l,h),uv:[l*i[0],c*i[1]]}})}scales(e,t){const{around:n,pitch:i,long:s,wide:o,lift:a,keel:l,paint:c,from:h=0,to:u=1,facets:d=4}=t,{rr:f}=this.rng,m=Be/n/2*o;for(let v=h,x=0;v<u;v+=i(v),x++)for(let g=0;g<n;g++){const p=(g+x%2/2)/n*Be,b=c(v,p);if(!b)continue;const[T,S,y,C]=[f(.92,1.08),a(v)*f(.7,1.35),f(.8,1.18),f(-.022,.022)],I={...b,hue:b.hue+C,light:b.light*y},N=i(v)*s*T,O=f(-.08,.08)*m;this.grid(d,d,(U,k)=>{const A=k*2-1,P=1-Math.abs(A),D=S*(U*1.25-.25)-S*.55*A*A+l*S*P*P*(.4+.6*U);return{spot:e(v+U*N,p+O+A*m*tM[U*4],D),paint:lt(I,.22+.78*Math.min(1,U*1.9),.72+.3*U+.16*Math.abs(A)*U),uv:[v*8+U*.12,p+A*.1]}})}}sheet(e,t,n,i){this.grid(e,t,(s,o)=>i(s,o,n/2)),this.grid(e,t,(s,o)=>i(s,o,-n/2),!0)}spike(e,t,n,i,s={}){const{rings:o=0,flatten:a=1,nt:l=10,na:c=8}=s,h=d=>o?1-.13*Math.pow(Math.abs(Math.sin(d*o*Math.PI)),6)*(1-d):1,u=pl(e,t,d=>n(d)*h(d),a);this.skin(u,l,c,[.6,.3],d=>lt(i(d),o?.45+.55*((h(d)-.87)/.13):1))}geometry(){const e=new Pe,t=new Fe(this.position,3);e.setIndex(this.index),e.setAttribute("position",this.stretched()),e.computeVertexNormals(),this.closeSeams(e.attributes.normal),e.setAttribute("normal",iM(e.attributes.normal)),e.setAttribute("position",t),e.setAttribute("uv",new Fe(this.uv,2)),e.setAttribute("aFrame",new Fe(this.frame,1)),e.setAttribute("aColour",new rh(this.colour,4,!0)),e.setAttribute("aFinish",new rh(this.finish,4,!0));const n=new Pe;return Object.assign(n.attributes,e.attributes),n.setIndex(this.coarse),{fine:e,coarse:n}}stretched(){const e=Float32Array.from(this.position);return this.rest.forEach((t,n)=>e[n*3+2]+=t),new qe(e,3)}closeSeams(e){const[t,n]=[z(),z()];for(const[i,s]of this.seams)t.fromBufferAttribute(e,i).add(n.fromBufferAttribute(e,s)).normalize(),e.setXYZ(i,t.x,t.y,t.z),e.setXYZ(s,t.x,t.y,t.z)}}function iM(r){const e=new Int8Array(r.count*4);for(let t=0;t<r.count;t++)e.set([r.getX(t)*127,r.getY(t)*127,r.getZ(t)*127],t*4);return new qe(e,4,!0)}const en=new fi,Ce={perched:0,undulation:1,turn:0,climb:0,breath:0,crouch:0,neckLift:0,tailSway:0,jaw:0},Xd=fn.map(r=>({side:-r,fold:0,raise:0,lag:0,billow:0,pitch:0})),Mr=[!0,!1].flatMap(r=>fn.map(e=>({front:r,side:e,plant:z(),standing:0,grip:0}))),wr=8.4,yt=96,Yi=.3,lr=Yn(yt+1),io=()=>Array.from({length:yt+1},()=>z()),[Wr,qr,ml,Hi]=[io(),io(),io(),io()],gl=new Float32Array(yt+1);function Kn(r){const e=.24+.44*xe(r-.34,.17),t=r<.05?.75+.25*mi(r/.05):1,n=r<.52?1:Math.pow(Math.max(0,1-(r-.52)/.48),.95);return Math.max(.03,e*t*n)}const ro=r=>Math.max(0,r);function rM(r,e,t,n){const i=Ce.undulation*Math.sin(e*2.2-r*6.5)*(.03+.55*r*r)-Ce.turn*1.6*ro(r-.3)**2+Ce.turn*.7*ro(.3-r)**2,s=.3*xe(r-.05,.13)-.35*ro(r-.55)**2+.1*Math.sin(e*1.6-r*5)*r-Ce.climb*.6*ro(r-.4)**2;return n.set(i,s,t)}function sM(r,e,t,n){const i=Ce.crouch*(r>.25&&r<.55?1:.6);if(r<Yi){const a=(Yi-r)/Yi,l=.25*Math.sin(a*Math.PI);return n.set(0,(2.1+Ce.neckLift)*Math.pow(Math.sin(a*Math.PI/2),1.3)-l-i,t*(1-.42*a)+l)}if(r<.52)return n.set(0,-.38*(r-Yi)/.22-i,t);const s=(r-.52)/.48,o=1.5*Math.sin(s*2.3)*s+Ce.tailSway*.4*Math.sin(e*.9+s*3)*s;return n.set(o,-.38-4.6*Math.pow(s,1.45)-i,t*(1-.32*s))}const oM=z();function aM(r,e,t){const n=(Yi-r)*wr;return rM(r,e,n,t).lerp(sM(r,e,n,oM),Ce.perched)}function lM(r){const e=i=>1+Ce.breath*.04*xe(i-.34,.12);for(let i=0;i<=yt;i++)aM(i/yt,r,Wr[i]),gl[i]=Kn(i/yt)*e(i/yt);for(let i=0;i<=yt;i++)qr[i].subVectors(Wr[Math.max(0,i-1)],Wr[Math.min(yt,i+1)]).normalize();const t=Math.round(Yi*yt),n=(i,s)=>Hi[i].copy(s).addScaledVector(qr[i],-s.dot(qr[i])).normalize();n(t,$n);for(let i=t-1;i>=0;i--)n(i,Hi[i+1]);for(let i=t+1;i<=yt;i++)n(i,Hi[i-1]);for(let i=0;i<=yt;i++)ml[i].crossVectors(Hi[i],qr[i]).normalize(),ar(lr.first+i,Wr[i],ml[i],Hi[i],e(i/yt))}function Ao(r){const e=De(r*yt,0,yt),t=Math.floor(Math.min(e,yt-1)),n=e-t,i=s=>z().lerpVectors(s[t],s[t+1],n);return{at:i(Wr),ahead:i(qr).normalize(),side:i(ml).normalize(),up:i(Hi).normalize(),radius:ce(gl[t],gl[t+1],n)}}const Yd=47;function vl(r,e){const t=Math.sin(e),n=t>0?1.08:.9,i=Qn(e),s=.07*xe(r-.235,.035)*xe(i-35,30)+.1*xe(r-.3,.04)*xe(i+18,32)+.16*xe(r-.5,.05)*xe(i+8,36)-.06*xe(r-.42,.04)*xe(i+30,40)+.05*xe(i-90,14)-.05*xe(i-62,14)*$e(.2,.3,r);return Kn(r)/Math.hypot(Math.cos(e),t/n)*(1+s)}const $o=To(lr,wr,vl);function cM(r,e){const t=Qn(e);if(t<-90+Yd)return null;const n=$e(10,85,t),i=.5+.5*Math.sin(r*74+1.4*Math.sin(r*31));return{...Ht,hue:Ht.hue+.13*r-.05*n+.05*(1-$e(-45,0,t)),light:Ht.light*(1.12-.42*n-.3*i*$e(-10,40,t)),sat:Ht.sat*(1-.15*n)}}function hM(r){const e=(t,n,i,s)=>r.scales($o,{around:t,from:n,to:i,facets:s,pitch:o=>Math.max(.0022,.72*Be*Kn(o)/t/wr),long:1.95,wide:1.12,lift:o=>.012+.055*Kn(o),keel:.75,paint:cM});e(44,0,.6,4),e(32,.597,.8,4),e(22,.797,.985,2)}function uM(r){for(let e=.004;e<.93;){const t=De(Kn(e)*.2,.034,.12)/wr,n=e,i=.94+.12*Math.abs(Math.sin(n*911));r.grid(5,18,(s,o)=>{const a=o*2-1,l=Kn(n)*.05*(s*1.3-.15)-(s>.9?.012:0)-.02*Math.abs(a)**6;return{spot:$o(n+s*t*1.28,-Be/4+a*(Yd+9)*Zo,l),paint:lt({...fo,hue:fo.hue+.1*n,light:fo.light*i},(.3+.7*mi(s*2.2))*(1-.4*Math.abs(a)**5),.86+.18*s),uv:[n*7+s*.1,a*.4]}}),e+=t}}const mo=52,eu=r=>.06+.86*r/(mo-1),tu=r=>Math.max(.06,Kn(r)*.9)*(r<.6?1:.75);function dM(r){for(let t=0;t<mo;t++){const n=eu(t),i=tu(n)*(t%2?.7:1),s=vl(n,Be/4),o=[z(0,s-.03,i*.12),z(0,s+i*.42,-i*.06),z(0,s+i*.82,-i*.4),z(0,s+i*1.02,-i*.86)],a={...bn,hue:bn.hue+.12*n};r.spike(os(lr,n),o,l=>i*.2*Math.pow(1-l,.8)+.002,l=>lt(a,.5+.5*mi(l*3),.55+.75*l),{rings:5,flatten:.42,nt:12})}r.sheet((mo-1)*5,5,.012,(t,n,i)=>{const s=t*(mo-1),o=eu(s),a=1-.38*Math.sin(s%1*Math.PI),l=tu(o)*.62*a*n;return{spot:{frame:os(lr,o),x:i*(1-.7*n),y:vl(o,Be/4)-.02+l,z:-l*.42,rest:-o*wr},paint:lt({...bn,hue:bn.hue+.1+.12*o,film:1},.45+.55*n,.62+.6*n),uv:[o*9,n*.4]}})}function fM(r){for(const e of fn)for(let t=0;t<40;t++){const n=ce(.05,.86,t/39),i=.05+.14*Kn(n),s=Be/4+e*34*Zo,o=(l,c)=>{const h=$o(n,s,l);return z(h.x,h.y,-c)},a=[o(-.02,0),o(i*.45,i*.35),o(i*.62,i*1.1)];r.spike(os(lr,n),a,l=>i*.24*(1-l)+.002,l=>lt({...Eo,film:.3},.5+.5*l,.75+.35*l),{nt:6,na:6})}}function pM(r){const e=os(lr,1);r.sheet(26,20,2,(t,n,i)=>{const s=n*2-1,o=.56*Math.pow(1-t,.72)*(.35+.65*$e(0,.16,t)),a=.62*Math.abs(s)**1.7*(1-t)**2,l=.045*xe(s,.16)*(1-.7*t)+.02*(1-s*s),c=.006*Math.sin((t*1.4+Math.abs(s)*.6)*38)*Math.abs(s);return{spot:{frame:e,x:s*o,y:Math.sign(i)*(l+c+.003),z:.2-.95*t+a,rest:0},paint:lt({...bn,hue:bn.hue+.02},.75+.25*Math.abs(s),.7+.6*Math.abs(s)),uv:[t*.9,s*.5]}})}function mM(r){r.skin($o,190,44,[wr,2],(e,t)=>({...Xn,hue:Xn.hue+.13*e,light:Qn(t)<-40?.3:Xn.light}),.012),hM(r),uM(r),dM(r),fM(r),pM(r)}function gM(r,e,t){let n=Math.imul(r,374761393)^Math.imul(e,668265263)^Math.imul(t+1,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}const xl=(r,e,t)=>Float32Array.from({length:r*e},(n,i)=>gM(i%r,Math.floor(i/r),t));function vM(r,e,t){const n=xl(r,e,t);return(i,s)=>{const o=(i-Math.floor(i))*r,a=(s-Math.floor(s))*e,l=Math.min(r-1,o|0),c=Math.min(e-1,a|0),h=o-l,u=a-c,d=h*h*(3-2*h),f=u*u*(3-2*u),m=l+1===r?0:l+1,v=c*r,x=(c+1===e?0:c+1)*r,g=n[v+l]+(n[v+m]-n[v+l])*d,p=n[x+l]+(n[x+m]-n[x+l])*d;return g+(p-g)*f}}function Dt(r,e,t,n=0){const i=Array.from({length:t},(o,a)=>vM(r<<a,e<<a,n+a)),s=2-2**(1-t);return(o,a)=>{let l=0,c=1;for(const h of i)l+=c*h(o,a),c*=.5;return l/s}}const so=.15,nu=.7;function Ut(r,e,t=0){const n=xl(r,e,t),i=xl(r,e,t+57);let s=0,o=0;const a=(c,h,u,d)=>{const f=(d+e)%e*r+(u+r)%r,m=u+so+nu*n[f]-c,v=d+so+nu*i[f]-h,x=m*m+v*v;x<s?(o=s,s=x):x<o&&(o=x)},l=(c,h,u)=>{const d=(c-Math.floor(c))*r,f=(h-Math.floor(h))*e,m=d|0,v=f|0;s=o=81,a(d,f,m,v);for(let x=-1;x<=1;x++){const g=x===0?0:so+(x<0?f-v:v+1-f);for(let p=-1;p<=1;p++){if(p===0&&x===0)continue;const b=p===0?0:so+(p<0?d-m:m+1-d);b*b+g*g<(u?o:s)&&a(d,f,m+p,v+x)}}};return{near:(c,h)=>(l(c,h,!1),Math.sqrt(s)),border:(c,h)=>(l(c,h,!0),Math.sqrt(o)-Math.sqrt(s))}}function jd(r,e){const t=new Uo(e,r,r,Pt);return t.wrapS=t.wrapT=xo,t.magFilter=Bt,t.minFilter=Bo,t.generateMipmaps=!0,t.anisotropy=J_,t.needsUpdate=!0,t}const Xr=r=>De(Math.round(r*255),0,255);function xM(r,...e){const t=new Uint8Array(r*r*4);for(let n=0,i=0;n<r;n++)for(let s=0;s<r;s++)for(const o of e)t[i++]=Xr(o(s/r,n/r));return jd(r,t)}function Ql(r,e,t,n,i){const s=new Float32Array(r*r);for(let c=0;c<r;c++)for(let h=0;h<r;h++)s[c*r+h]=t(h/r,c/r);const o=(c,h)=>s[(h+r)%r*r+(c+r)%r],a=new Uint8Array(r*r*4),l=[2,5,9];for(let c=0,h=0;c<r;c++)for(let u=0;u<r;u++){const d=o(u,c);let f=0;if(!i)for(const m of l)f+=o(u-m,c)+o(u+m,c)+o(u,c-m)+o(u,c+m);a[h++]=Xr(.5+(o(u-1,c)-o(u+1,c))*e),a[h++]=Xr(.5+(o(u,c-1)-o(u,c+1))*e),a[h++]=Xr(i?i(u/r,c/r):.8+(d-f/(4*l.length))*2.2),a[h++]=Xr(n(u/r,c/r))}return jd(r,a)}function yM(){const r=Dt(5,5,6,11),e=Ut(7,7,23),t=Ut(19,19,31),n=Dt(6,6,3,47),i=Dt(4,4,6,59);return Ql(512,4.5,(s,o)=>{const a=(n(s,o)-.5)*.14,l=$e(0,.09,e.border(s+a,o-a)),c=$e(0,.35,t.border(s-a,o+a));return r(s,o)*.75+l*.16+c*.09},(s,o)=>$e(.25,.75,i(s,o)))}function _M(){const r=Ut(20,20,5),e=Ut(61,61,9),t=Dt(5,5,5,71);return Ql(512,5,(n,i)=>.5*$e(0,.45,r.border(n,i))+.12*$e(0,.5,e.border(n,i)),(n,i)=>$e(.2,.8,t(n,i)))}function MM(){const[r,e,t]=[Ut(5,5,3),Ut(11,11,13),Ut(23,23,29)],[n,i]=[Ut(16,16,37),Ut(37,37,41)],s=Dt(4,4,4,53),o=Dt(8,8,6,61),a=Dt(3,3,3,67),l=c=>1-Math.min(1,c*c*1.3);return xM(512,(c,h)=>{const u=(s(c,h)-.5)*.16;return .58*l(r.near(c+u,h-u))+.28*l(e.near(c-u,h))+.14*l(t.near(c,h+u))},(c,h)=>.65*l(n.near(c,h))+.35*l(i.near(c,h)),(c,h)=>ce(-.2,1.2,o(c,h)),(c,h)=>$e(.2,.8,a(c,h)))}const Kl=`
uniform vec3 uSun;
vec3 skyBase(vec3 d) {
  float up = max(d.y, 0.0);
  float side = 0.5 + 0.5 * dot(normalize(d.xz + 1e-5), normalize(uSun.xz));
  vec3 horizon = mix(vec3(0.42, 0.2, 0.3), vec3(1.12, 0.4, 0.13), side * side);
  vec3 middle = mix(vec3(0.15, 0.12, 0.34), vec3(0.46, 0.2, 0.3), side);
  vec3 c = mix(horizon, middle, smoothstep(0.0, 0.24, up));
  return mix(c, vec3(0.03, 0.055, 0.19), smoothstep(0.1, 0.8, up));
}
vec3 skyColour(vec3 d) {
  float s = max(dot(d, uSun), 0.0);
  return skyBase(d) + vec3(1.2, 0.42, 0.11) * pow(s, 9.0) * 0.4 + vec3(2.4, 1.1, 0.38) * pow(s, 90.0);
}
/** What distance fades to: the sky at the horizon, so there is no line where they meet. */
vec3 hazeColour(vec3 d) { return skyColour(normalize(vec3(d.x, 0.0, d.z))); }
`,wM=Le.lights_fragment_begin,iu="getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );",Zd=r=>r.replace("#include <lights_fragment_begin>",wM.replace(iu,`${iu}
 directLight.color *= smoothstep(0.0, 0.14, dot(geometryNormal, directLight.direction));`)),ec={value:Jo},tc={value:MM()},Jd=new Fy(1,48,32),$d=r=>new Gt({side:ht,depthWrite:!1,uniforms:{uSun:ec,uShapes:tc,uTime:tn},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w * 0.999999;
      }`,fragmentShader:`
      ${Kl}
      uniform sampler2D uShapes;
      uniform float uTime;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        vec3 c = d.y > 0.0 ? skyColour(d) : mix(hazeColour(d), vec3(0.3, 0.15, 0.2), smoothstep(0.0, -0.6, d.y));
        ${r}
        // Alpha 0 marks open sky: the view uses it to smooth outlines against the clouds.
        gl_FragColor = vec4(c, 0.0);
        #include <encodings_fragment>
      }`}),nc=new Qe(Jd,$d(`
        if (d.y > 0.0) {
          vec2 p = d.xz / (d.y + 0.16);
          p = mat2(0.79, 0.61, -0.61, 0.79) * p;
          vec2 drift = vec2(uTime * 0.0006, 0.0);
          float torn = texture2D(uShapes, p * vec2(0.09, 0.3) + drift).b;
          float fine = texture2D(uShapes, p * vec2(0.31, 1.1) - drift).b;
          float bank = texture2D(uShapes, p * 0.045 + drift).a;
          float veil = smoothstep(0.5, 1.05, torn * 0.7 + fine * 0.35 + bank * 0.25) * smoothstep(0.02, 0.2, d.y);
          float s = max(dot(d, uSun), 0.0);
          vec3 lit = mix(vec3(0.62, 0.27, 0.34), vec3(1.9, 0.85, 0.42), 0.25 + 0.75 * pow(s, 3.0));
          c = mix(c, lit, veil * 0.75);
        }
        c += vec3(14.0, 9.0, 5.0) * smoothstep(0.99955, 0.9998, dot(d, uSun));`));nc.frustumCulled=!1;nc.renderOrder=100;Xt.add(nc);function bM(){const r=new vr,e=new Qe(Jd,$d("c = min(c, vec3(5.0));"));e.scale.setScalar(50),r.add(e);const t=(s,o,a,l)=>{const c=new Qe(new Vo(o,a),new fs({color:l,side:ei}));c.position.copy(s),c.lookAt(0,0,0),r.add(c)};t(z(14,9,14),13,9,new ae(1.9,1.6,1.7)),t(z(-15,8,12),7,16,new ae(.25,1.7,2.4)),t(z(17,3,-10),8,14,new ae(2.4,.4,1.4)),t(z(0,20,-4),18,6,new ae(.7,.8,1.7));const n=new B_(Rt),{texture:i}=n.fromScene(r,.015,.1,100);return n.dispose(),i}Xt.environment=bM();const Cn=new Sd(new ae(1,.66,.4),3.4);Cn.position.copy(Jo).multiplyScalar(40);Xt.add(Cn);Xt.add(new yd(new ae(.5,.45,.75),new ae(.75,.42,.4),.55));Cn.castShadow=!0;Object.assign(Cn.shadow.camera,{left:-15,right:15,top:13,bottom:-9,near:5,far:75});Cn.shadow.bias=-4e-4;Cn.shadow.normalBias=.025;Cn.shadow.radius=1.6;const ru=Cn.shadow;_r(r=>{var e;Cn.shadow.mapSize.set(r.shadow,r.shadow),(e=ru.map)==null||e.dispose(),ru.map=null});const SM=.05,ic=`
vec3 hueColour(float h, float s, float l) {
  vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return pow(clamp(l + s * (rgb - 0.5) * (1.0 - abs(2.0 * l - 1.0)), 0.0, 1.0), vec3(2.2));
}
#define HUE_NOW (uTime * ${SM})
`,Qd=`
vec3 tilt(vec3 n, vec2 uv, vec2 slope) {
  vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
  vec2 tx = dFdx(uv), ty = dFdy(uv);
  vec3 across = cross(py, n), along = cross(n, px);
  vec3 u = across * tx.x + along * ty.x;
  vec3 v = across * tx.y + along * ty.y;
  float size = inversesqrt(max(max(dot(u, u), dot(v, v)), 1e-20));
  return normalize(n + (u * slope.x + v * slope.y) * size);
}
`,Kd={value:_M()},EM=`attribute vec4 aColour, aFinish; varying vec4 vColour, vFinish; varying vec2 vSkin;
`,TM=`
${ic}${Qd}
uniform float uTime;
uniform sampler2D uSkin;
varying vec4 vColour, vFinish;
varying vec2 vSkin;
`,AM=`
  vec4 skin = texture2D(uSkin, vSkin * 1.6);
  float grain = vFinish.w;
  normal = tilt(normal, vSkin, (skin.xy * 2.0 - 1.0) * 0.85 * grain);
  float facing = saturate(dot(normal, normalize(vViewPosition)));
  float film = vColour.a;
  float mottle = mix(0.5, skin.a, 0.7);
  float open = vFinish.z * mix(1.0, smoothstep(0.2, 0.85, skin.b), grain * 0.8);
  float hue = vColour.x + (film > 0.0 ? HUE_NOW + (mottle - 0.5) * 0.09 : 0.0) + (1.0 - facing) * 0.34 * film;
  vec3 own = hueColour(hue, vColour.y, vColour.z * (0.78 + 0.44 * mottle));
  // Polished edges: thin plates catch a second colour at a glancing angle.
  vec3 edge = hueColour(hue + 0.16, 0.9, 0.55);
  float rim = pow(1.0 - facing, 3.0) * film;
  diffuseColor.rgb = own * (0.3 + 0.7 * open);
  metalnessFactor = vFinish.y;
  roughnessFactor = clamp(vFinish.x + (mottle - 0.5) * 0.22 + (1.0 - open) * 0.25, 0.06, 1.0);
  totalEmissiveRadiance += (own * 0.05 * film + edge * rim * 0.22) * open;`,LM=`
  reflectedLight.directDiffuse *= 0.35 + 0.65 * open;
  // Capped, or a rim lit from behind breaks up into sparks too bright for antialiasing to smooth.
  reflectedLight.directSpecular = min(reflectedLight.directSpecular * open, vec3(1.6));
  reflectedLight.indirectDiffuse *= open;
  reflectedLight.indirectSpecular *= open;
  float glaze = film * open * (0.04 + 0.6 * pow(1.0 - saturate(dot(geometryNormal, geometry.viewDir)), 5.0));
  vec3 bounce = inverseTransformDirection(reflect(-geometry.viewDir, normalize(mix(geometryNormal, normal, 0.4))), viewMatrix);
  reflectedLight.indirectSpecular += min(glaze * bilinearCubeUV(envMap, bounce, 6.0) * envMapIntensity, vec3(1.2));`;function RM(){const r=new xi({envMapIntensity:1.15});return r.onBeforeCompile=e=>{Object.assign(e.uniforms,{uRig:$l,uSkin:Kd,uTime:tn}),e.vertexShader=EM+Wd(e.vertexShader).replace("#include <uv_vertex>",`#include <uv_vertex>
  vColour = aColour; vFinish = aFinish; vSkin = uv;`),e.fragmentShader=Zd(e.fragmentShader).replace("void main() {",`${TM}
void main() {`).replace("#include <normal_fragment_maps>",AM).replace("#include <aomap_fragment>",LM)},r.customProgramCacheKey=()=>"hide",r}function CM(){const r=new xi({roughness:.06,metalness:0,envMapIntensity:1.6});return r.onBeforeCompile=e=>{Object.assign(e.uniforms,{uRig:$l,uSkin:Kd,uTime:tn}),e.vertexShader=`varying vec2 vEye;
`+Wd(e.vertexShader).replace("#include <uv_vertex>",`#include <uv_vertex>
  vEye = uv;`),e.fragmentShader=e.fragmentShader.replace("void main() {",`${ic}
uniform float uTime; uniform sampler2D uSkin; varying vec2 vEye;
void main() {`).replace("#include <normal_fragment_maps>",`
  float r = length(vEye);
  float around = atan(vEye.y, vEye.x);
  float fibres = texture2D(uSkin, vec2(around * 0.8, r * 0.35)).a * 0.6 + texture2D(uSkin, vec2(around * 2.9, r * 0.2)).b * 0.6;
  float slit = 0.13 * sqrt(max(0.0, 1.0 - vEye.y * vEye.y / 0.62)) + 0.004;
  float pupil = smoothstep(slit, slit + 0.035, abs(vEye.x));
  float iris = 1.0 - smoothstep(0.84, 0.92, r);
  vec3 inner = vec3(1.0, 0.62, 0.08), outer = vec3(0.85, 0.1, 0.01);
  vec3 c = mix(inner, outer, smoothstep(0.12, 0.8, r)) * (0.35 + 1.1 * fibres);
  c *= pupil * iris;
  diffuseColor.rgb = c * 0.6 + vec3(0.012, 0.006, 0.004);
  // The iris catches and holds light, as a cat's does.
  totalEmissiveRadiance += c * 0.75 * smoothstep(0.95, 0.2, r);`)},r.customProgramCacheKey=()=>"eye",r}const PM=z(0,-.12,1.15),DM=z(0,-.02,1),IM=fn.map(r=>z(r*.11,.09,1.1)),ef=Yn(2),An=ef.first,vs=ef.first+1,su=z(0,-.12,-.05),xs=1.25,ys=-.52,rc=ii([ys,.16],[-.3,.27],[0,.325],[.2,.31],[.4,.235],[.6,.185],[.85,.165],[1.05,.165],[1.17,.145],[1.225,.1],[xs,.03]),tf=ii([ys,.1],[-.3,.24],[0,.29],[.25,.26],[.45,.185],[.7,.125],[.95,.12],[1.1,.12],[1.19,.085],[1.23,.035],[xs,-.03]),Qo=ii([ys,-.12],[-.25,-.2],[0,-.17],[.25,-.12],[.6,-.1],[1.1,-.12],[1.2,-.115],[xs,-.055]),Ko=ii([-.24,.16],[0,.255],[.25,.215],[.55,.155],[.9,.135],[1.06,.1],[1.15,.02]),sc=ii([-.24,-.06],[0,-.13],[.3,-.125],[.9,-.125],[1.15,-.13]),nf=ii([-.24,-.16],[0,-.27],[.3,-.25],[.7,-.205],[1,-.2],[1.15,-.15]),ln={x:.245,y:.125,z:.31,r:.1};function FM(r,e,t){const n=Math.hypot((e-ln.z)*.85,r-ln.y);return .075*xe(e-.24,.2)*xe(t-52,13)+.028*xe(n-.098,.022)-.05*xe(n,.06)+.045*xe(e+.06,.17)*xe(t+12,26)+.02*xe(e-.62,.16)*xe(t-8,16)+.022*xe(t-90,13)*$e(.2,.6,e)+.042*xe(e-1.08,.075)*xe(t-42,20)-.06*xe(e-1.11,.026)*xe(t-36,9)+.017*xe(t+40,9)*$e(-.05,.15,e)*(1+.45*Math.sin(e*46))}function rf(r,e,t,n,i,s,o){const a=l=>Math.sign(l)*Math.abs(l)**.84;return(l,c,h)=>{const u=ce(e,t,De(l,0,1)),[d,f]=[Math.cos(c),Math.sin(c)],[m,v]=[i(u),s(u)],x=(m+v)/2+(m-v)/2*a(f),g=o(x,u,Qn(c))+h;return{frame:r,x:n(u)*a(d)+d*g,y:x+f*g,z:u,rest:0}}}const sf=rf(An,xs,ys,rc,tf,Qo,FM),of=rf(vs,1.15,-.24,Ko,sc,nf,(r,e,t)=>.014*xe(t-38,10)*(1+.4*Math.sin(e*46))+.02*xe(t+30,25)*xe(e,.15)),af=r=>ce(xs,ys,r),lf=r=>ce(1.15,-.24,r);function Lo(r,e){const t=$e(15,80,e);return{...Ht,hue:Ht.hue+.02-.07*t+.1*$e(.4,1.2,r),light:Ht.light*(1.1-.45*t),film:.65}}function NM(r){r.skin(sf,150,88,[1.8,1.6],(e,t)=>{const[n,i]=[af(e),Qn(t)];if(i<-52&&n>-.02)return lt(po,.8,.8+.25*Math.sin(n*60));const s=xe(n-1.11,.03)*xe(i-36,11),o=xe(i+42,8)*$e(0,.1,n),a={...Xn,...Lo(n,i),light:ce(.24,.13,o),grain:1,rough:.5};return lt(a,1-.95*s)}),r.skin(of,96,64,[1.4,1.2],(e,t)=>{const[n,i]=[lf(e),Qn(t)];return i>48?lt(po,.8):{...Xn,...Lo(n,-20),light:i<-35?.42:.22,grain:1,rough:.5}});for(const e of fn)r.sheet(10,8,.012,(t,n,i)=>{const s=ce(-.12,.2,t),o=.05*Math.sin(n*Math.PI),a=ce(rc(s)*.93,Ko(s)*.95,n)-o+i*e;return{spot:{frame:An+n,x:a*e,y:ce(Qo(s)+.05,sc(s)-.04,n),z:s-.1*o,rest:0},paint:lt(po,.6+.4*t,.7),uv:[t*.3,n*.3]}})}function zM(r){r.scales(sf,{around:46,pitch:e=>.011+.008*$e(.15,.6,e),from:.035,to:.96,long:1.8,wide:1.08,lift:e=>.007+.008*e,keel:.7,paint:(e,t)=>{const[n,i]=[af(e),Qn(t)],s=ce(Qo(n),tf(n),(Math.sin(t)+1)/2),o=Math.hypot((n-ln.z)*.85,s-ln.y)<.1&&i>-20&&i<60,a=Math.abs(n-1.11)<.045&&Math.abs(i-36)<17;return i<-34||o||a?null:Lo(n,i)}}),r.scales(of,{around:34,pitch:e=>.017+.008*e,from:.05,to:.95,long:1.8,wide:1.08,lift:()=>.009,keel:.5,paint:(e,t)=>{const n=Qn(t);if(n>26)return null;const i=$e(-20,-55,n);return{...Lo(lf(e),-20),light:ce(.46,.62,i),sat:ce(.85,.6,i)}}})}function BM(r){const e=(n,i,s,o,a,l)=>{const c=[z(i,s-l*.02,o),z(i*1.03,s+l*a*.5,o+a*.04),z(i*1,s+l*a,o-a*.28)];r.spike(n,c,h=>(.011+a*.1)*Math.pow(1-h,.7)+.001,h=>lt({...Od,hue:ce(.07,.13,h)},.5+.5*h,ce(.62,1.05,h)),{nt:7,na:7}),r.spike(n,[z(i,s-l*.03,o),z(i,s+l*.005,o),z(i,s+l*.018,o)],h=>(.022+a*.08)*Math.sqrt(1-h*h*.9),()=>po,{nt:4,na:7})},t=[.6,1.5,1.75,1,.7];for(const n of fn){for(let i=0;i<15;i++){const s=ce(1.14,.2,i/14);e(An,n*rc(s)*.83,Qo(s)+.012,s,.085*(t[i]??(i%3===1?.95:.6)),-1)}for(let i=0;i<13;i++){const s=ce(1.07,.24,i/12);e(vs,n*Ko(s)*.8,sc(s)-.004,s,.075*([.7,1.5,.8][i]??(i%3===2?.95:.6)),1)}}}function OM(r){const e=(t,n,i)=>r.spike(vs,t,s=>ce(n,i,s),s=>lt(Q_,.7+.3*s),{nt:14,na:12,flatten:2.3});e([z(0,-.12,0),z(0,-.085,.35),z(0,-.09,.7)],.05,.02);for(const t of fn)e([z(t*.008,-.09,.66),z(t*.025,-.075,.8),z(t*.07,-.05,.93)],.016,.003)}function kM(r){const e=(t,n,i,s=An)=>fn.forEach(o=>r.spike(s,t.map(([a,l,c])=>z(o*a,l,c)),a=>n*Math.pow(1-a,.85)+.003,a=>lt({...Eo,light:ce(.4,.7,Math.min(1,a*1.6))*(a>.85?.7:1)},1),{rings:i,nt:i*4+8,na:14}));e([[.17,.17,-.06],[.3,.44,-.42],[.38,.55,-.95],[.3,.42,-1.45],[.18,.48,-1.78]],.115,20),e([[.08,.2,-.22],[.13,.36,-.5],[.15,.4,-.86]],.055,9),e([[.26,.1,-.22],[.42,.22,-.5],[.47,.24,-.82]],.055,9),e([[.27,-.04,-.12],[.5,-0,-.4],[.6,.1,-.72]],.055,9);for(let t=0;t<4;t++)e([[.2-t*.012,.24+.015*t,.36-t*.11],[.225,.31+.02*t,.32-t*.12],[.24,.35+.03*t,.22-t*.14]],.02+.004*t,3);for(let t=0;t<5;t++){const n=.1+t*.15,[i,s]=[Ko(n)*.62,nf(n)+.045];e([[i,s,n],[i+.03,s-.07,n-.05],[i+.045,s-.14+t*.012,n-.15]],.026-.002*t,3,vs)}r.spike(An,[z(0,.1,.98),z(0,.2,.97),z(0,.27,.9)],t=>.034*(1-t)+.002,()=>Eo,{rings:4,nt:14})}function UM(r){const t=(i,s,o,a)=>{const l=ce(-62,48,s)*Zo,c=.62+.12*Math.sin(s*Math.PI);return z(i*(.24+o*c*.62+a*.8),-.02+.12*s+Math.sin(l)*o,-.2-Math.cos(l)*o*.78+a*.6)},n=i=>.44+.14*Math.sin(i*Math.PI);for(const i of fn){r.sheet(30,10,.01,(s,o,a)=>{const l=Math.abs(Math.sin(s*5*Math.PI)),c=t(i,s,.04+o*n(s)*(1-.2*l),a*i+.02*l*o);return{spot:{frame:An,x:c.x,y:c.y,z:c.z,rest:0},paint:lt({...bn,hue:bn.hue-.08+.2*o,film:1},.55+.45*o,.6+.6*o),uv:[s*1.2,o*.7]}});for(let s=0;s<6;s++){const o=s/5,a=[.02,.4,.8,1.12].map(l=>t(i,o,l*n(o),0));r.spike(An,a,l=>.017*(1-l)+.002,l=>lt({...Eo,film:.3},1,.8+.3*l),{nt:10,na:6})}}}function HM(r){const e=z(),[t,n]=[z(),z()];for(const i of fn)r.grid(22,32,(s,o)=>{const a=s*1.65,l=o*Be;e.set(i*.86,.12,.5).normalize(),t.crossVectors($n,e).normalize(),n.crossVectors(e,t);const[c,h]=[Math.sin(a)*Math.cos(l),Math.sin(a)*Math.sin(l)],u=z(i*(ln.x-.03),ln.y,ln.z).addScaledVector(e,Math.cos(a)*ln.r).addScaledVector(t,c*ln.r).addScaledVector(n,h*ln.r);return{spot:{frame:An,x:u.x,y:u.y,z:u.z,rest:0},paint:Od,uv:[c,h]}})}function VM(r){NM(r),zM(r),BM(r),OM(r),kM(r),UM(r)}const at=new fi;en.add(at);const kt={yaw:0,pitch:0,aim:0,target:z()},GM=new he,WM=new rt,[Ki,Qr,jn]=[z(),z(),z()];function ou(r,e){return Ki.crossVectors(r,jn).normalize(),Qr.crossVectors(jn,Ki),e.setFromRotationMatrix(GM.makeBasis(Ki,Qr,jn))}function qM(){const{at:r,ahead:e,up:t}=Ao(0);jn.copy(e),ou(t,at.quaternion),at.position.copy(r).addScaledVector(e,.15),at.rotateY(kt.yaw),at.rotateX(Math.asin(De(e.y,-1,1))+.12*Ce.perched+kt.pitch),at.scale.setScalar(1.05),kt.aim>.001&&(en.updateMatrixWorld(!0),jn.copy(kt.target),en.worldToLocal(jn).sub(at.position).normalize(),at.quaternion.slerp(ou($n,WM),kt.aim)),at.updateMatrixWorld(!0),YM()}const oo=new rt,XM=z(1,0,0);function YM(){const r=e=>{Ki.set(1,0,0).applyQuaternion(e),Qr.set(0,1,0).applyQuaternion(e)};r(at.quaternion),ar(An,at.position,Ki,Qr,at.scale.x),oo.setFromAxisAngle(XM,Ce.jaw),jn.copy(su).applyQuaternion(oo).negate().add(su).multiplyScalar(at.scale.x).applyQuaternion(at.quaternion).add(at.position),oo.premultiply(at.quaternion),r(oo),ar(vs,jn,Ki,Qr,at.scale.x)}function Za({points:r,knots:e},t,n){let i=0;for(;i<e.length-2&&t>e[i+1];)i++;return n.lerpVectors(r[i],r[i+1],(t-e[i])/(e[i+1]-e[i]))}const[au,lu]=[z(),z()];function er(r,e,t){const{points:n,knots:i,round:s}=r;for(let o=1;o<i.length-1;o++){const a=(e-i[o]+s)/(2*s);if(!(a<=0||a>=1))return Za(r,i[o]-s,au),Za(r,i[o]+s,lu),t.copy(au).multiplyScalar((1-a)**2).addScaledVector(n[o],2*a*(1-a)).addScaledVector(lu,a*a)}return Za(r,e,t)}const[cu,ao,jM,Ja,ZM]=[z(),z(),z(),z(),z()];function yl(r,e,t){for(let i=0;i<r.count;i++){const s=i/(r.count-1);er(e,s,cu),er(e,De(s-.01,0,1),ao),ao.sub(er(e,De(s+.01,0,1),jM)).normalize(),Ja.crossVectors(t,ao).normalize(),ar(r.first+i,cu,Ja,ZM.crossVectors(ao,Ja))}}const JM={thigh:.85,shin:.8,foot:.38,girth:1,hipT:.31},$M={thigh:1,shin:.95,foot:.5,girth:1.2,hipT:.5},cf=r=>r.front?JM:$M,QM=[0,.45,.86,1],hf=[-.45,0,.45,Math.PI],uf=3,df=Mr.map(r=>({leg:r,chain:Yn(28),foot:Yn(1),toes:hf.map(()=>Yn(1)),knee:z(),ankle:z(),footAt:z()})),$a=ii([0,.27],[.14,.28],[.3,.2],[.42,.14],[.48,.138],[.6,.128],[.74,.088],[.86,.082],[.95,.1],[1,.1]);function KM(r,{leg:e,chain:t,foot:n,toes:i}){const{thigh:s,shin:o,girth:a}=cf(e),l=s+o+.2,c=To(t,l,(u,d)=>{const f=Math.sin(d),m=.2*xe(u-.18,.12)*f**2+.22*xe(u-.58,.08)*Math.max(0,-f)+.16*xe(u-.45,.035)*Math.max(0,f);return $a(u)*a*(1+m)*qd(u,.13)}),h=Ht.hue+(e.front?.04:.09);r.skin(c,40,20,[l,.9],()=>({...Xn,hue:h}),.008),r.scales(c,{around:19,pitch:u=>Math.max(.014,.74*Be*$a(u)*a/19/l),from:.01,to:.99,long:1.9,wide:1.12,lift:u=>.008+.05*$a(u),keel:.7,paint:(u,d)=>({...Ht,hue:h+.06*u,light:Ht.light*(1.02-.3*Math.max(0,Math.sin(d))-.22*u)})}),e1(r,n.first,i.map(u=>u.first),a,h+.07)}function e1(r,e,t,n,i){const s={...Xn,hue:i,light:.4,open:.85},o=pl(e,[z(0,.06,-.12),z(0,.015,0),z(0,-.045,.16)],a=>n*.115*Math.pow(Math.sin(Math.PI*De(.08+.86*a,0,1)),.5));r.skin(o,14,16,[.4,.6],()=>s),r.scales(o,{around:13,pitch:()=>.1,from:.08,to:.9,long:1.8,wide:1.1,lift:()=>.012,keel:.5,facets:2,paint:()=>({...Ht,hue:i,light:.38})}),t.forEach((a,l)=>{const c=n*(l===uf?.68:1),h=[z(0,0,.02),z(0,.035,.15),z(0,-.025,.26),z(0,-.105,.36),z(0,-.11,.42)].map(f=>f.multiplyScalar(c)),u=pl(a,h,(f,m)=>c*(.066-.018*f+.014*(xe(f-.36,.08)+xe(f-.7,.07))-.03*xe(f-1,.06))*(1+.1*Math.max(0,-Math.sin(m))*Math.sin(f*22)));r.skin(u,26,12,[.45,.35],()=>s);for(let f=0;f<9;f++)r.grid(3,6,(m,v)=>({spot:u(.06+f*.1+m*.13,Be/4+(v*2-1)*1.15,c*(.003+.013*m-.012*(v*2-1)**4)),paint:lt({...fo,hue:i+.03,light:.42},.35+.65*m,.85+.2*m)}));const d=[z(0,-.085,.37),z(0,-.04,.47),z(0,-.09,.575),z(0,-.2,.6)].map(f=>f.multiplyScalar(c));r.spike(a,d,f=>c*.047*Math.pow(1-f,.8)+.002,f=>lt(kd,.7+.3*f,1.5-.7*f),{nt:14,na:10,flatten:.72})})}const t1=r=>df.forEach(e=>KM(r,e));function n1(r,e,t,n,i,s,o){const a=z().subVectors(e,r),l=De(a.length(),Math.abs(t-n)+.01,(t+n)*.995);a.normalize();const c=i.addScaledVector(a,-i.dot(a)).normalize(),h=Math.acos(De((t*t+l*l-n*n)/(2*t*l),-1,1));return s.copy(r).addScaledVector(a,t*Math.cos(h)).addScaledVector(c,t*Math.sin(h)),o.copy(r).addScaledVector(a,l),c}const i1=new he,[lo,Qa]=[new rt,new rt],hu=new Ln,[go,_l,zr]=[z(),z(),z()];function uu(r,e,t){ar(r,e,go.set(1,0,0).applyQuaternion(t),_l.set(0,1,0).applyQuaternion(t))}function r1(r){const{leg:e,knee:t,ankle:n,footAt:i}=r,{front:s,side:o,standing:a}=e,{thigh:l,shin:c,foot:h,hipT:u}=cf(e),{at:d,ahead:f,side:m,up:v,radius:x}=Ao(u),g=d.addScaledVector(m,o*x*.62).addScaledVector(v,-x*.35),p=g.clone().addScaledVector(f,s?-.75:-1.25).addScaledVector(v,s?-.25:-.15).lerp(en.worldToLocal(e.plant.clone()),a),b=p.clone().addScaledVector(v,h*ce(.35,.9,a)).addScaledVector(f,ce(-.25,0,a)*(s?1:-.2)),T=n1(g,b,l,c,f.clone().multiplyScalar(s?-1:1).addScaledVector(v,.2),t,n);i.copy(n).lerp(p,.5),yl(r.chain,{points:[g,t,n,i],knots:QM,round:.09},T),s1(r,f,v)}function s1({leg:r,foot:e,toes:t,footAt:n},i,s){const{standing:o,grip:a}=r,l=o>.5;zr.copy(i),l&&zr.setY(0).normalize(),go.crossVectors(l?$n:s.clone().addScaledVector(i,.6).normalize(),zr).normalize(),_l.crossVectors(zr,go),lo.setFromRotationMatrix(i1.makeBasis(go,_l,zr)),l||lo.multiply(Qa.setFromEuler(hu.set(.9*(1-o),0,0))),uu(e.first,n,lo),t.forEach((c,h)=>{const u=h===uf?-.3:ce(.5,-.12+a*.18,o);Qa.setFromEuler(hu.set(u,hf[h],0)).premultiply(lo),uu(c.first,n,Qa)})}const o1=()=>df.forEach(r1),Lt=1024;function a1(){const{rr:r,rnd:e}=Rn(3307),t=Object.assign(document.createElement("canvas"),{width:Lt,height:Lt}).getContext("2d");t.lineCap="round",t.strokeStyle="#fff";const n=(i,s,o,a,l)=>{let[c,h,u,d]=[i,s,o,a];for(;d>.9&&c<Lt&&h>-20&&h<Lt+20;){u+=r(-.2,.2)-(u-l)*.06;const[f,m]=[c+Math.cos(u)*16,h+Math.sin(u)*16];if(t.globalAlpha=De(.35+d*.09,0,1),t.lineWidth=d,t.beginPath(),t.moveTo(c,h),t.lineTo(f,m),t.stroke(),[c,h]=[f,m],d*=.985,e()<.11&&d>1.6){const v=e()<.5?-1:1;n(c,h,u+v*r(.35,.8),d*.62,l+v*.35),d*=.88}}};for(let i=0;i<9;i++)n(r(0,.9)*Lt,0,r(.5,.9),r(5,8),.3),n(r(0,.9)*Lt,Lt,r(-.9,-.5),r(5,8),-.3);for(let i=0;i<4;i++)n(0,r(.2,.8)*Lt,0,r(6,9),0);return t.getImageData(0,0,Lt,Lt).data}function l1(){const r=a1(),e=Dt(9,40,3,201),t=Dt(5,5,4,211),n=(i,s)=>r[(Math.floor(s*Lt)*Lt+Math.floor(i*Lt))*4+3]/255;return Ql(Lt,1.6,(i,s)=>n(i,s)*.55+e(i,s)*.35,t,n)}const c1={value:l1()};function h1(){const r=new xi({side:ei,roughness:.42,metalness:.12,envMapIntensity:.9});return r.onBeforeCompile=e=>{Object.assign(e.uniforms,{uVeins:c1,uTime:tn}),e.vertexShader=`varying vec2 vSheet;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vSheet = uv;`),e.fragmentShader=e.fragmentShader.replace("void main() {",`${ic}${Qd}
uniform float uTime; uniform sampler2D uVeins; varying vec2 vSheet;
void main() {`).replace("#include <normal_fragment_maps>",`
  vec4 sheet = texture2D(uVeins, vSheet);
  normal = tilt(normal, vSheet, (sheet.xy * 2.0 - 1.0) * 0.8);
  float facing = saturate(dot(normal, normalize(vViewPosition)));
  // Thick near the bones and along the veins, thinnest at the trailing edge.
  float bone = smoothstep(0.13, 0.0, min(vSheet.y, 1.0 - vSheet.y)) * (1.0 - 0.5 * vSheet.x);
  float thick = clamp(0.28 + 0.6 * sheet.b + 0.45 * bone + 0.25 * (sheet.a - 0.5) - 0.12 * vSheet.x, 0.0, 1.0);
  float hue = HUE_NOW + ${bn.hue.toFixed(3)} + 0.2 * vSheet.x + (sheet.a - 0.5) * 0.1 + (1.0 - facing) * 0.3;
  vec3 own = hueColour(hue - 0.07 * sheet.b, 0.86, 0.56 - 0.34 * thick);
  diffuseColor.rgb = own;
  roughnessFactor = 0.34 + 0.25 * sheet.a;
  totalEmissiveRadiance += hueColour(hue + 0.15, 0.9, 0.5) * pow(1.0 - facing, 3.0) * 0.1;`).replace("#include <aomap_fragment>",`
  // Light from behind: the low sun, and the sky's own glow, tinted by the skin and stopped by the veins.
  vec3 glowing = hueColour(hue + 0.06, 0.95, 0.52);
  float thin = (1.0 - thick) * (1.0 - thick);
  vec3 toSun = directionalLights[0].direction;
  float behind = saturate(-dot(normal, toSun));
  float straight = pow(saturate(-dot(geometry.viewDir, toSun)), 6.0);
  vec3 through = glowing * directionalLights[0].color * behind * (0.34 + 1.3 * straight) * thin;
  // Capped, keeping its colour, so a wing across the sun glows rather than bleaching white.
  reflectedLight.directDiffuse += through * min(1.0, 1.5 / max(1e-4, max(through.r, max(through.g, through.b))));
  reflectedLight.directSpecular = min(reflectedLight.directSpecular, vec3(0.6));
  GeometricContext reverse = geometry;
  reverse.normal = -normal;
  reflectedLight.indirectDiffuse += glowing * getLightProbeIndirectIrradiance(reverse, 8) * thin * 0.3;`)},r.customProgramCacheKey=()=>"membrane",r}const oc=1.35,ac=1.75,as=[2.7,3,2.7,2.2],ls=.42,u1=oc+ac+as[1],d1=.45,f1=[.2,-.22,-.72,-1.22],p1=[-1.48,-1.56,-1.64,-1.72],lc=Xd.map(r=>({wing:r,arm:Yn(22),fingers:as.map(()=>Yn(12)),thumb:Yn(1)})),Ka=ii([0,.17],[.12,.185],[.3,.115],[.42,.098],[.47,.112],[.58,.108],[.8,.068],[.93,.066],[1,.082]);function m1(r,{arm:e,fingers:t,thumb:n}){const i=oc+ac,s=To(e,i,(a,l)=>Ka(a)*(1+.18*xe(a-.17,.09)*Math.abs(Math.sin(l)))*qd(a)),o=Kh.hue;r.skin(s,44,16,[i,.6],()=>({...Xn,hue:o-.2}),.006),r.scales(s,{around:15,pitch:a=>Math.max(.009,.76*Be*Ka(a)/15/i),long:1.9,wide:1.12,lift:a=>.007+.05*Ka(a),keel:.7,paint:(a,l)=>({...Ht,hue:ce(.12,o,a),light:.44*(1-.22*Math.max(0,Math.sin(l)))})}),t.forEach((a,l)=>{const c=.062-.007*l,h=To(a,as[l],u=>c*(1.05-.86*Math.pow(u,.8))+.016*xe(u-ls,.022)+.018*xe(u,.03));r.skin(h,48,10,[as[l],.3],u=>lt({...Kh,hue:o+.12*u},1,1-.25*xe(u-ls,.03)))}),r.spike(n.first,[z(0,0,0),z(0,.03,.14),z(0,0,.28),z(0,-.12,.36)],a=>.052*Math.pow(1-a,.75)+.002,a=>lt(kd,1,1.5-.6*a),{nt:14,na:10,flatten:.75})}const g1=r=>lc.forEach(e=>m1(r,e));function v1(r){const{fold:e}=r,t=Ao(.24),n=t.side.multiplyScalar(r.side),{up:i,ahead:s}=t,o=t.at.addScaledVector(n,t.radius*.55).addScaledVector(i,t.radius*.6),a=(g,p)=>{const b=Math.hypot(g,p)/u1,T=r.raise+r.lag*b*b+ce(0,-1.05,e)*b*.9;return o.clone().addScaledVector(n,g*Math.cos(T)).addScaledVector(i,g*Math.sin(T)+r.pitch*p).addScaledVector(s,p)},l=([g,p],b,T)=>[g+b*Math.cos(T),p+b*Math.sin(T)],c=g=>a(g[0],g[1]),h=ce(-.35,-1.45,e),u=ce(.4,1.42,e),d=l([0,0],oc,h),f=l(d,ac,u),m=c(f),v=as.map((g,p)=>{const b=ce(f1[p],p1[p],e),T=l(f,g*ls,b),S=l(T,g*(1-ls),b-(.12+.05*p)*(1-e));return{knuckle:c(T),tip:c(S)}}),x=Ao(.44);return{shoulder:o,elbow:c(d),wrist:m,fingers:v,thumb:c(l(f,.25,u+.6)),flank:x.at.addScaledVector(x.side,r.side*x.radius*.62).addScaledVector(x.up,x.radius*.4),up:i}}function x1({shoulder:r,elbow:e,wrist:t,fingers:n}){return{arm:{points:[r,e,t],knots:[0,d1,1],round:.07},fingers:n.map(({knuckle:s,tip:o})=>({points:[t,s,o],knots:[0,ls,1],round:.12}))}}const[el,tl]=[z(),z()];function y1({arm:r,fingers:e,thumb:t},n,i){yl(r,i.arm,n.up),e.forEach((s,o)=>yl(s,i.fingers[o],n.up)),el.subVectors(n.thumb,n.wrist).normalize(),tl.crossVectors(n.up,el).normalize(),ar(t.first,n.wrist,tl,z().crossVectors(el,tl))}function _1({shoulder:r,wrist:e,flank:t},{arm:n,fingers:i}){const s=a=>(l,c)=>er(i[a],l,c),o=z();return[{a:(a,l)=>er(n,a,l),b:(a,l)=>l.lerpVectors(r,e,a),scallop:0,slack:0},...[0,1,2].map(a=>({a:s(a),b:s(a+1),scallop:.16,slack:1})),{a:s(3),b:(a,l)=>l.lerpVectors(r,t,a),scallop:.24,slack:1,hem:(a,l)=>er(n,1-a,l).sub(o.lerpVectors(e,r,a))}]}const ff=[[18,4],[30,14],[30,14],[30,14],[34,28]];function M1(){const r=[],e=[];for(const[s,o]of ff)for(let a=0;a<=s;a++)for(let l=0;l<=o;l++){const c=r.length/2;r.push(a/s,l/o),a&&l&&e.push(c-o-2,c-1,c-o-1,c-o-1,c-1,c)}const t=new Pe,n=new qe(new Float32Array(r.length/2*3),3).setUsage(nr);t.setAttribute("position",n),t.setAttribute("uv",new Fe(r,2)),t.setIndex(e);const i=new Qe(t,h1());return i.castShadow=!0,i.frustumCulled=!1,i}const pf=lc.map(M1),[Oi,w1,b1]=[z(),z(),z()];function S1(r,e,t,n,i){const s=r.geometry.attributes.position;let o=0;n.forEach(({a,b:l,scallop:c,slack:h,hem:u},d)=>{const[f,m]=ff[d];for(let v=0;v<=f;v++){const x=v/f;for(let g=0;g<=m;g++){const p=g/m,b=Math.sin(Math.PI*p),T=x*(1-c*b*x*x);a(T,Oi).lerp(l(T,w1),p),u&&Oi.addScaledVector(u(p,b1),1-x);const S=e.billow*b*x*.9,y=.018*x*x*b*Math.sin(i*17+p*9+d*2-x*7)*(1-e.fold),C=.045*e.fold*b*x*Math.sin(p*Be*2);Oi.addScaledVector(t.up,-h*(S+y+C)),s.setXYZ(o++,Oi.x,Oi.y,Oi.z)}}}),s.needsUpdate=!0,r.geometry.computeVertexNormals()}function E1(r){lc.forEach((e,t)=>{const n=v1(e.wing),i=x1(n);y1(e,n,i),S1(pf[t],e.wing,n,_1(n,i),r)})}function mf(...r){const e=new nM(Rn(7177));return r.forEach(t=>t(e)),e.geometry()}function cc(r,e){const t=new Qe(r,e);return t.frustumCulled=!1,en.add(t),t}function T1(r){const e=new Pe;return Object.assign(e.attributes,r.attributes),e.setIndex(r.index)}const{fine:gf,coarse:vf}=mf(mM,VM,t1,g1),xf=cc(gf,RM());xf.receiveShadow=!0;_r(r=>xf.geometry=r.fine?gf:vf);const cr=cc(T1(vf),new fs);cr.castShadow=!0;cr.customDepthMaterial=eM();cr.onBeforeRender=()=>cr.geometry.setDrawRange(0,0);cr.onAfterRender=()=>cr.geometry.setDrawRange(0,1/0);cc(mf(HM).fine,CM());en.add(...pf);Xt.add(en);function A1(r){lM(r),qM(),E1(r),o1(),K_()}const hc=-15,L1=hc+6.5,R1=hc-9,Ro=new Gt({depthTest:!1,depthWrite:!1,defines:{STEPS:32},uniforms:{uSun:ec,uShapes:tc,uTime:tn,depths:{value:null},unproject:{value:new he},eye:{value:new w}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    ${Kl}
    #define TOP ${L1.toFixed(1)}
    #define FLOOR ${R1.toFixed(1)}
    #define FARTHEST 760.0
    uniform sampler2D uShapes, depths;
    uniform mat4 unproject;
    uniform vec3 eye;
    uniform float uTime;
    varying vec2 vUv;

    /** Height of the cloud tops here. A bank of mist climbs the pinnacle. */
    float topAt(vec2 p, float blur) {
      vec2 drift = vec2(uTime * 0.0009, uTime * 0.0004);
      vec4 broad = textureLod(uShapes, p * 0.0074 + drift, blur);
      float billow = textureLod(uShapes, p * 0.026 + drift * 2.2, blur + 1.6).r;
      float bank = 2.6 * exp(-max(length(p) - 5.0, 0.0) * 0.2);
      return FLOOR + 1.0 + broad.a * 4.0 + broad.r * 8.4 + billow * 2.4 + bank * broad.b;
    }
    float densityAt(vec3 p, float top, float blur) {
      vec2 q = p.xz * 0.075 + vec2(p.y * 0.05, -p.y * 0.04) + uTime * 0.0035;
      float torn = textureLod(uShapes, q, blur + 2.6).g;
      return clamp((top - p.y) * 0.75 - (0.72 - torn) * 1.9, 0.0, 1.0);
    }

    void main() {
      vec4 far = unproject * vec4(vUv * 2.0 - 1.0, texture2D(depths, vUv).r * 2.0 - 1.0, 1.0);
      vec3 ray = far.xyz / far.w - eye;
      float solid = length(ray);
      ray /= solid;
      gl_FragColor = vec4(0.0);

      // Where the line of sight enters and leaves the layer.
      float toTop = (TOP - eye.y) / ray.y;
      float toFloor = (FLOOR - eye.y) / ray.y;
      float enter = eye.y > TOP ? toTop : 0.0;
      if (eye.y > TOP && ray.y >= 0.0) return;
      float leave = min(ray.y < 0.0 ? toFloor : toTop, FARTHEST);
      float end = min(leave, solid);
      if (enter >= end) return;

      float towards = max(dot(ray, uSun), 0.0);
      vec3 sunlight = vec3(1.5, 0.62, 0.3) * (0.6 + 1.1 * pow(towards, 6.0));
      vec3 haze = hazeColour(ray);
      float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float t = enter + grain * (0.5 + enter * 0.012);
      float clear = 1.0;
      vec3 light = vec3(0.0);
      for (int i = 0; i < STEPS; i++) {
        if (t > end || clear < 0.02) break;
        vec3 p = eye + ray * t;
        float blur = max(0.0, log2(t * 0.012));
        float top = topAt(p.xz, blur);
        float above = p.y - top;
        float stride = max(above * 0.85, 0.0) + 0.42 + t * 0.013;
        if (above < 1.6) {
          float density = densityAt(p, top, blur);
          if (density > 0.0) {
            // How much cloud stands between here and the sun.
            vec3 q = p + uSun * (3.0 + t * 0.01);
            vec3 r = p + uSun * (11.0 + t * 0.02);
            float shade = max(topAt(q.xz, blur + 0.5) - q.y, 0.0) * 0.55 + max(topAt(r.xz, blur + 1.0) - r.y, 0.0) * 0.3;
            float depth = clamp((TOP - p.y) / (TOP - FLOOR), 0.0, 1.0);
            vec3 c = sunlight * exp(-shade * 0.75) * (0.35 + 0.65 * exp(-density * 0.6));
            c += mix(vec3(0.25, 0.17, 0.35), vec3(0.055, 0.035, 0.09), smoothstep(0.1, 0.85, depth));
            c = mix(haze, c, exp(-t * 0.0052));
            float cover = 1.0 - exp(-density * stride * 0.85);
            light += clear * cover * c;
            clear *= 1.0 - cover;
          }
        }
        t += stride;
      }
      // Whatever lies beyond the last step is more cloud, unless something solid stopped the view.
      if (solid > leave || t < end) {
        float seen = min(t, leave);
        // Out of steps among the tops, which are lit; or through to the floor, which is not. Far off, only tops show.
        float tops = t < end ? 1.0 : smoothstep(40.0, 160.0, seen);
        vec3 rest = mix(vec3(0.12, 0.07, 0.14), sunlight * 0.3 + vec3(0.1, 0.09, 0.17), tops);
        light += clear * mix(haze, rest, exp(-seen * 0.0052));
        clear = 0.0;
      }
      gl_FragColor = vec4(light, 1.0 - clear);
    }`});_r(r=>{Ro.defines.STEPS=r.cloudSteps,Ro.needsUpdate=!0});const Ml=5,yf=new vr,Co={depths:{value:null},range:{value:new J(Ct.near,Ct.far)},pixel:{value:new J}},_f=`
uniform sampler2D depths;
uniform vec2 range, pixel;
float distanceAt(vec2 uv) {
  float d = texture2D(depths, uv).r;
  return range.x * range.y / (range.y - d * (range.y - range.x));
}
`,Mf=new vr,C1=new jo(-1,1,1,-1,0,1),uc=new Qe(new Vo(2,2));uc.frustumCulled=!1;Mf.add(uc);const _s=(r,e={},t="")=>new Gt({depthTest:!1,depthWrite:!1,...e,uniforms:{...Co,source:{value:null},texel:{value:new J},frame:{value:null},vapour:{value:null},shafts:{value:null},glow:{value:0},sun:{value:new w}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${_f}
      uniform sampler2D source, frame, vapour, shafts; uniform vec2 texel; uniform float glow; uniform vec3 sun; varying vec2 vUv;
      vec3 tap(float x, float y) { return texture2D(source, vUv + texel * vec2(x, y)).rgb; }
      vec3 box(float r) { return 0.25 * (tap(-r, -r) + tap(r, -r) + tap(-r, r) + tap(r, r)); }
      ${t}
      void main() { ${r} }`}),P1=`
vec4 vapourAt(float here) {
  vec2 at = vUv / pixel - 0.5;
  vec2 base = floor(at), f = at - base;
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 corner = vec2(float(i & 1), float(i >> 1));
    vec2 uv = (base + corner + 0.5) * pixel;
    vec2 w = mix(1.0 - f, f, corner);
    float weight = (w.x * w.y + 0.002) / (0.02 + abs(distanceAt(uv) - here) / here);
    sum += weight * texture2D(vapour, uv);
    total += weight;
  }
  return sum / total;
}
/** Averaged over the pattern of the dither used to make them. */
vec3 shaftsHere() {
  vec2 r = pixel * 2.0;
  return 0.25 * (texture2D(shafts, vUv - r).rgb + texture2D(shafts, vUv + r).rgb + texture2D(shafts, vUv + vec2(r.x, -r.y)).rgb + texture2D(shafts, vUv + vec2(-r.x, r.y)).rgb);
}
vec3 joined() {
  vec4 solid = texture2D(frame, vUv);
  float here = distanceAt(vUv);
  if (solid.a < 0.01 || solid.a > 0.99) {
    vec4 v = vapourAt(here);
    return solid.rgb * (1.0 - v.a) + v.rgb;
  }
  vec4 sky = solid;
  for (int i = 0; i < 4; i++) {
    float side = float(i & 1) * 2.0 - 1.0;
    vec2 uv = vUv + (i < 2 ? vec2(side, 0.0) : vec2(0.0, side)) * 0.5 * pixel;
    vec4 beside = texture2D(frame, uv);
    if (beside.a < sky.a) sky = beside;
    here = min(here, distanceAt(uv));
  }
  vec4 before = vapourAt(here), behind = vapourAt(range.y);
  vec3 front = max(solid.rgb - (1.0 - solid.a) * sky.rgb, 0.0);
  return front * (1.0 - before.a) + solid.a * before.rgb + (1.0 - solid.a) * (sky.rgb * (1.0 - behind.a) + behind.rgb);
}
vec3 film(vec3 c) {
  c = mat3(0.59719, 0.076, 0.0284, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c;
  c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081);
  return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0);
}
`,du=_s(`
  vec4 v = texture2D(vapour, vUv);
  vec3 c = min(box(1.0), vec3(12.0)) * (1.0 - v.a) + v.rgb;
  float peak = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(1.4, 4.5, peak), 1.0);`),D1=_s("gl_FragColor = vec4(box(1.0), 1.0);"),I1=_s("gl_FragColor = vec4(0.8 * box(0.75), 1.0);",{blending:rl,transparent:!0}),wf=_s(`
  vec2 stride = (sun.xy - vUv) * 0.055;
  vec2 at = vUv + stride * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec3 sum = vec3(0.0);
  float strength = 1.0;
  for (int i = 0; i < 16; i++) {
    sum += strength * min(texture2D(source, at).rgb, vec3(3.0));
    strength *= 0.93;
    at += stride;
  }
  gl_FragColor = vec4(sum * sun.z / 16.0, 1.0);`),Br=_s(`
  vec2 d = vUv - 0.5;
  vec3 c = joined();
  if (glow > 0.0) c += glow * box(0.75) + 0.34 * shaftsHere();
  c *= 1.0 - 0.45 * smoothstep(0.14, 0.62, dot(d, d));
  c = film(c * 1.12);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor = vec4(c + (noise - 0.5) / 255.0, 1.0);`,{},P1),fu={type:es,depthBuffer:!1};function F1(r,e){const t=s=>[Math.max(1,Math.ceil(r/s)),Math.max(1,Math.ceil(e/s))],n=s=>new En(...t(s),fu),i=new ku(r,e,{...fu,depthBuffer:!0});return i.depthTexture=new cd(r,e,jr),{frame:i,vapour:n(2),shafts:n(4),glow:Array.from({length:Ml},(s,o)=>n(4<<o))}}let Qt=null;function N1({width:r,height:e}){return Qt&&Qt.frame.width===r&&Qt.frame.height===e?Qt:(Qt&&(Qt.frame.depthTexture.dispose(),[Qt.frame,Qt.vapour,Qt.shafts,...Qt.glow].forEach(t=>t.dispose())),Qt=F1(r,e))}let wl=0;_r(r=>wl=r.glow?.16:0);function ji(r,e,t){e&&(r.uniforms.source.value=e.texture,r.uniforms.texel.value.set(1/e.width,1/e.height)),uc.material=r,Rt.setRenderTarget(t),Rt.render(Mf,C1)}function z1({frame:r,vapour:e}){Co.depths.value=r.depthTexture,Co.pixel.value.set(1/e.width,1/e.height);const{depths:t,unproject:n,eye:i}=Ro.uniforms;t.value=r.depthTexture,n.value.multiplyMatrices(Ct.matrixWorld,Ct.projectionMatrixInverse),i.value.copy(Ct.position),ji(Ro,null,e),Rt.render(yf,Ct)}const ki=new w;function B1(){ki.copy(Ct.position).addScaledVector(Jo,100).project(Ct);const r=ki.z<1?1:0,e=Math.max(Math.abs(ki.x),Math.abs(ki.y));wf.uniforms.sun.value.set(ki.x/2+.5,ki.y/2+.5,r*Math.max(0,Math.min(1,1.6-e)))}function O1({frame:r,vapour:e,shafts:t,glow:n}){du.uniforms.vapour.value=e.texture,ji(du,r,n[0]),B1(),ji(wf,n[0],t);for(let i=1;i<Ml;i++)ji(D1,n[i-1],n[i]);for(let i=Ml-1;i>0;i--)ji(I1,n[i],n[i-1])}function k1(){const r=N1(Rt.domElement);Rt.autoClear=!0,Rt.setRenderTarget(r.frame),Rt.render(Xt,Ct),Rt.autoClear=!1,z1(r),wl>0&&O1(r),Br.uniforms.frame.value=r.frame.texture,Br.uniforms.vapour.value=r.vapour.texture,Br.uniforms.shafts.value=r.shafts.texture,Br.uniforms.glow.value=wl,ji(Br,r.glow[0],null)}const bf={value:new ke},U1=`
attribute vec4 aPlace, aMotion, aLook;
varying vec2 vCard;
varying vec4 vLook;
varying float vAge, vSeed, vDistance, vSize;
varying vec3 vToFire;
uniform vec4 uFire;
void main() {
  vCard = position.xy * 2.0;
  vLook = aLook;
  vAge = aMotion.w;
  vSeed = fract(aPlace.w * 91.7 + float(gl_InstanceID) * 0.618);
  vec4 view = viewMatrix * vec4(aPlace.xyz, 1.0);
  vec2 along = (viewMatrix * vec4(aMotion.xyz, 0.0)).xy;
  float speed = length(along);
#ifdef STREAK
  along = speed > 0.01 ? along / speed : vec2(0.0, 1.0);
  float stretch = 1.0 + min(speed * STREAK, 2.4);
  vec2 corner = (along * vCard.y * stretch + vec2(along.y, -along.x) * vCard.x) * 0.5;
#else
  float turn = vSeed * 6.283 + vAge * (vSeed - 0.5) * 2.0;
  vec2 corner = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vCard * 0.5;
  vCard = corner * 2.0;
#endif
  vSize = aPlace.w;
  view.xy += corner * aPlace.w;
  vToFire = (viewMatrix * vec4(uFire.xyz, 1.0)).xyz - view.xyz;
  vDistance = -view.z;
  gl_Position = projectionMatrix * view;
}`,H1=`
${_f}
uniform sampler2D uShapes;
uniform vec3 uSunView;
uniform vec4 uFire;
uniform float uTime;
varying vec2 vCard;
varying vec4 vLook;
varying float vAge, vSeed, vDistance, vSize;
varying vec3 vToFire;
`,dc="float fade = clamp((distanceAt(gl_FragCoord.xy * pixel) - vDistance) / (0.25 * vSize + 0.02), 0.0, 1.0) * smoothstep(0.3, 1.2, vDistance);",Sf=`
  float r = length(vCard);
  if (r > 1.0) discard;
  ${dc}
  vec2 q = vCard * 0.13 + vec2(vSeed, vSeed * 3.7) + vec2(0.0, -uTime * 0.012);
  float billow = texture2D(uShapes, q).g * 0.65 + texture2D(uShapes, q * 2.3).g * 0.35;
  float body = smoothstep(0.0, 0.75, (1.0 - r * r) - (1.0 - billow) * (0.5 + 0.5 * vAge));
  float a = vLook.a * body * fade;
  vec3 n = normalize(vec3(vCard + (billow - 0.5) * 0.9, 0.55 + billow * 0.5));
  float sun = 0.5 + 0.5 * dot(n, uSunView);
  vec3 light = vec3(1.7, 0.8, 0.42) * sun * sun + vec3(0.3, 0.25, 0.42) * (0.55 + 0.45 * n.y);
  float d2 = dot(vToFire, vToFire);
  light += vec3(6.0, 1.7, 0.35) * uFire.w * (0.35 + 0.65 * max(0.0, dot(n, vToFire * inversesqrt(d2 + 1e-4)))) / (1.0 + d2 * 1.6);
  gl_FragColor = vec4(vLook.rgb * light * (0.55 + 0.6 * billow) * a, a);`,V1=`
  float r = length(vCard);
  if (r > 1.0) discard;
  ${dc}
  vec2 q = vCard * vec2(0.13, 0.1) + vec2(vSeed * 5.1, vSeed * 2.3 - uTime * 0.16);
  float lick = texture2D(uShapes, q).g * 0.6 + texture2D(uShapes, q * 2.2 + 0.3).b * 0.55;
  float body = clamp((1.0 - r * r) * 1.5 - (1.05 - lick) * (0.55 + 1.25 * vAge), 0.0, 1.0);
  // Hottest in the middle and when new: white-gold, then orange, then a sooty red.
  float heat = body * (1.15 - vAge);
  vec3 c = vec3(3.6, 0.5, 0.05) * smoothstep(0.02, 0.4, heat) + vec3(2.6, 1.9, 0.25) * smoothstep(0.25, 0.75, heat) + vec3(1.2, 1.6, 1.5) * smoothstep(0.6, 1.0, heat);
  float a = body * vLook.a * fade;
  gl_FragColor = vec4(c * a * 0.34, a * 0.3);`,G1=`
  float r = length(vCard);
  if (r > 1.0) discard;
  ${dc}
  float cool = vAge * vAge;
  vec3 c = mix(vec3(14.0, 6.0, 1.4), vec3(5.0, 0.5, 0.03), cool) * (0.6 + 0.4 * sin(uTime * 30.0 + vSeed * 60.0));
  gl_FragColor = vec4(c * smoothstep(1.0, 0.0, r) * (1.0 - cool) * fade, 0.0);`,pu={value:z()};class ea{constructor(e,t,n=0){wt(this,"particles",[]);wt(this,"place");wt(this,"motion");wt(this,"look");wt(this,"geometry",new Td);this.capacity=e;const i=()=>new Ad(new Float32Array(e*4),4).setUsage(nr);[this.place,this.motion,this.look]=[i(),i(),i()];const s=new Vo(1,1);this.geometry.setIndex(s.index),this.geometry.setAttribute("position",s.attributes.position),this.geometry.setAttribute("aPlace",this.place),this.geometry.setAttribute("aMotion",this.motion),this.geometry.setAttribute("aLook",this.look);const o=new Qe(this.geometry,new Gt({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ru,blendSrc:Cu,blendDst:El,side:ei,defines:n?{STREAK:n.toFixed(3)}:{},uniforms:{...Co,uShapes:tc,uTime:tn,uFire:bf,uSunView:pu},vertexShader:U1,fragmentShader:`${H1}
void main() {${t}}`}));o.frustumCulled=!1,o.onBeforeRender=(a,l,c)=>pu.value.copy(Jo).transformDirection(c.matrixWorldInverse),yf.add(o)}emit(e,t,n,i,s=[1,1,1]){this.particles.length>=this.capacity&&this.particles.shift(),this.particles.push({at:e.clone(),velocity:t.clone(),size:n,age:0,life:i,opacity:0,colour:s,seed:Math.random(),struck:!1})}update(e,t){let n=0;for(const i of this.particles)i.age+=e/i.life,!(i.age>=1)&&(t(i,e),i.at.addScaledVector(i.velocity,e),this.place.setXYZW(n,i.at.x,i.at.y,i.at.z,i.size),this.motion.setXYZW(n,i.velocity.x,i.velocity.y,i.velocity.z,i.age),this.look.setXYZW(n,...i.colour,i.opacity),this.particles[n++]=i);this.particles.length=n,this.geometry.instanceCount=n,[this.place,this.motion,this.look].forEach(i=>i.needsUpdate=!0)}}const fc=new ea(700,Sf),ta=new ea(500,Sf),Ef=new ea(900,V1,.11),pc=new ea(260,G1,.5),Po=(r,e,t,n)=>{r.velocity.x*=1-e*t,r.velocity.z*=1-e*t,r.velocity.y*=1-e*n},mu=(r,e,t)=>ce(e,0,r)*Math.min(1,r*t);class Tf{static computeTangents(e){e.computeTangents(),console.warn("THREE.BufferGeometryUtils: .computeTangents() has been removed. Use BufferGeometry.computeTangents() instead.")}static mergeBufferGeometries(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),o={},a={},l=e[0].morphTargetsRelative,c=new Pe;let h=0;for(let u=0;u<e.length;++u){const d=e[u];let f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(c.userData.mergedUserData=c.userData.mergedUserData||[],c.userData.mergedUserData.push(d.userData),t){let m;if(n)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,u),h+=m}}if(n){let u=0;const d=[];for(let f=0;f<e.length;++f){const m=e[f].index;for(let v=0;v<m.count;++v)d.push(m.getX(v)+u);u+=e[f].attributes.position.count}c.setIndex(d)}for(const u in o){const d=this.mergeBufferAttributes(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const m=[];for(let x=0;x<a[u].length;++x)m.push(a[u][x][f]);const v=this.mergeBufferAttributes(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}static mergeBufferAttributes(e){let t,n,i,s=0;for(let l=0;l<e.length;++l){const c=e[l];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;s+=c.array.length}const o=new t(s);let a=0;for(let l=0;l<e.length;++l)o.set(e[l].array,a),a+=e[l].array.length;return new qe(o,n,i)}static interleaveAttributes(e){let t,n=0,i=0;for(let h=0,u=e.length;h<u;++h){const d=e[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;n+=d.array.length,i+=d.itemSize}const s=new ti(new t(n),i);let o=0;const a=[],l=["getX","getY","getZ","getW"],c=["setX","setY","setZ","setW"];for(let h=0,u=e.length;h<u;h++){const d=e[h],f=d.itemSize,m=d.count,v=new rr(s,f,o,d.normalized);a.push(v),o+=f;for(let x=0;x<m;x++)for(let g=0;g<f;g++)v[c[g]](x,d[l[g]](x))}return a}static estimateBytesUsed(e){let t=0;for(const i in e.attributes){const s=e.getAttribute(i);t+=s.count*s.itemSize*s.array.BYTES_PER_ELEMENT}const n=e.getIndex();return t+=n?n.count*n.itemSize*n.array.BYTES_PER_ELEMENT:0,t}static mergeVertices(e,t=1e-4){t=Math.max(t,Number.EPSILON);const n={},i=e.getIndex(),s=e.getAttribute("position"),o=i?i.count:s.count;let a=0;const l=Object.keys(e.attributes),c={},h={},u=[],d=["getX","getY","getZ","getW"];for(let x=0,g=l.length;x<g;x++){const p=l[x];c[p]=[];const b=e.morphAttributes[p];b&&(h[p]=new Array(b.length).fill().map(()=>[]))}const f=Math.log10(1/t),m=Math.pow(10,f);for(let x=0;x<o;x++){const g=i?i.getX(x):x;let p="";for(let b=0,T=l.length;b<T;b++){const S=l[b],y=e.getAttribute(S),C=y.itemSize;for(let I=0;I<C;I++)p+=`${~~(y[d[I]](g)*m)},`}if(p in n)u.push(n[p]);else{for(let b=0,T=l.length;b<T;b++){const S=l[b],y=e.getAttribute(S),C=e.morphAttributes[S],I=y.itemSize,N=c[S],O=h[S];for(let U=0;U<I;U++){const k=d[U];if(N.push(y[k](g)),C)for(let A=0,P=C.length;A<P;A++)O[A].push(C[A][k](g))}}n[p]=a,u.push(a),a++}}const v=e.clone();for(let x=0,g=l.length;x<g;x++){const p=l[x],b=e.getAttribute(p),T=new b.array.constructor(c[p]),S=new qe(T,b.itemSize,b.normalized);if(v.setAttribute(p,S),p in h)for(let y=0;y<h[p].length;y++){const C=e.morphAttributes[p][y],I=new C.array.constructor(h[p][y]),N=new qe(I,C.itemSize,C.normalized);v.morphAttributes[p][y]=N}}return v.setIndex(u),v}static toTrianglesDrawMode(e,t){if(t===Fu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===qc||t===Em){let n=e.getIndex();if(n===null){const a=[],l=e.getAttribute("position");if(l!==void 0){for(let c=0;c<l.count;c++)a.push(c);e.setIndex(a),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=n.count-2,s=[];if(t===qc)for(let a=1;a<=i;a++)s.push(n.getX(0)),s.push(n.getX(a)),s.push(n.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(n.getX(a)),s.push(n.getX(a+1)),s.push(n.getX(a+2))):(s.push(n.getX(a+2)),s.push(n.getX(a+1)),s.push(n.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=e.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}static computeMorphedAttributes(e){if(e.geometry.isBufferGeometry!==!0)return console.error("THREE.BufferGeometryUtils: Geometry is not of type BufferGeometry."),null;const t=new w,n=new w,i=new w,s=new w,o=new w,a=new w,l=new w,c=new w,h=new w;function u(ne,me,ge,V,He,Ae,pe,de,be){t.fromBufferAttribute(ge,Ae),n.fromBufferAttribute(ge,pe),i.fromBufferAttribute(ge,de);const Ee=ne.morphTargetInfluences;if(me.morphTargets&&V&&Ee){l.set(0,0,0),c.set(0,0,0),h.set(0,0,0);for(let Te=0,Y=V.length;Te<Y;Te++){const Z=Ee[Te],K=V[Te];Z!==0&&(s.fromBufferAttribute(K,Ae),o.fromBufferAttribute(K,pe),a.fromBufferAttribute(K,de),He?(l.addScaledVector(s,Z),c.addScaledVector(o,Z),h.addScaledVector(a,Z)):(l.addScaledVector(s.sub(t),Z),c.addScaledVector(o.sub(n),Z),h.addScaledVector(a.sub(i),Z)))}t.add(l),n.add(c),i.add(h)}ne.isSkinnedMesh&&(ne.boneTransform(Ae,t),ne.boneTransform(pe,n),ne.boneTransform(de,i)),be[Ae*3+0]=t.x,be[Ae*3+1]=t.y,be[Ae*3+2]=t.z,be[pe*3+0]=n.x,be[pe*3+1]=n.y,be[pe*3+2]=n.z,be[de*3+0]=i.x,be[de*3+1]=i.y,be[de*3+2]=i.z}const d=e.geometry,f=e.material;let m,v,x;const g=d.index,p=d.attributes.position,b=d.morphAttributes.position,T=d.morphTargetsRelative,S=d.attributes.normal,y=d.morphAttributes.position,C=d.groups,I=d.drawRange;let N,O,U,k,A,P,D,R;const q=new Float32Array(p.count*p.itemSize),$=new Float32Array(S.count*S.itemSize);if(g!==null)if(Array.isArray(f))for(N=0,U=C.length;N<U;N++)for(A=C[N],P=f[A.materialIndex],D=Math.max(A.start,I.start),R=Math.min(A.start+A.count,I.start+I.count),O=D,k=R;O<k;O+=3)m=g.getX(O),v=g.getX(O+1),x=g.getX(O+2),u(e,P,p,b,T,m,v,x,q),u(e,P,S,y,T,m,v,x,$);else for(D=Math.max(0,I.start),R=Math.min(g.count,I.start+I.count),N=D,U=R;N<U;N+=3)m=g.getX(N),v=g.getX(N+1),x=g.getX(N+2),u(e,f,p,b,T,m,v,x,q),u(e,f,S,y,T,m,v,x,$);else if(p!==void 0)if(Array.isArray(f))for(N=0,U=C.length;N<U;N++)for(A=C[N],P=f[A.materialIndex],D=Math.max(A.start,I.start),R=Math.min(A.start+A.count,I.start+I.count),O=D,k=R;O<k;O+=3)m=O,v=O+1,x=O+2,u(e,P,p,b,T,m,v,x,q),u(e,P,S,y,T,m,v,x,$);else for(D=Math.max(0,I.start),R=Math.min(p.count,I.start+I.count),N=D,U=R;N<U;N+=3)m=N,v=N+1,x=N+2,u(e,f,p,b,T,m,v,x,q),u(e,f,S,y,T,m,v,x,$);const j=new Fe(q,3),oe=new Fe($,3);return{positionAttribute:p,normalAttribute:S,morphedPositionAttribute:j,morphedNormalAttribute:oe}}}const W1=yM(),cs={value:0},Af=`
uniform sampler2D uRelief;
/** Slope across the surface in rgb of the result, and openness and mottling in \`extra\`. */
vec3 reliefAt(vec3 p, vec3 w, out vec2 extra) {
  vec4 rx = texture2D(uRelief, p.zy);
  vec4 ry = texture2D(uRelief, p.xz + 0.37);
  vec4 rz = texture2D(uRelief, p.xy + 0.71);
  extra = w.x * rx.ba + w.y * ry.ba + w.z * rz.ba;
  vec3 slope = w.x * vec3(0.0, rx.yx * 2.0 - 1.0) + w.z * vec3(rz.xy * 2.0 - 1.0, 0.0);
  slope.xz += w.y * (ry.xy * 2.0 - 1.0);
  return slope;
}
vec3 sides(vec3 n) {
  vec3 w = n * n;
  w *= w;
  return w / (w.x + w.y + w.z);
}
`,Lf={value:W1};function mc({hot:r=!1}={}){const e=new xi({roughness:.88,metalness:0,envMapIntensity:1.1});return r&&(e.defines.HOT=""),e.onBeforeCompile=t=>{Object.assign(t.uniforms,{uRelief:Lf,uHeat:cs}),t.vertexShader=`attribute float aOpen; varying float vOpen; varying vec3 vRock, vRockNormal;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vOpen = aOpen;
        vRock = (modelMatrix * vec4(position, 1.0)).xyz;
        vRockNormal = mat3(modelMatrix) * normal;
      #ifdef USE_INSTANCING
        // Carried with the stone, so the pattern does not slide as it tumbles.
        vRock = position * length(instanceMatrix[0].xyz) + float(gl_InstanceID) * vec3(1.7, 0.9, 2.3);
        vRockNormal = normal;
      #endif`),t.fragmentShader=Af+`uniform float uHeat; uniform mat3 normalMatrix; varying float vOpen; varying vec3 vRock, vRockNormal;
`+Zd(t.fragmentShader).replace("#include <normal_fragment_maps>",`
        vec3 facing = normalize(vRockNormal);
        vec3 w = sides(facing);
        vec2 broad, fine;
        vec3 slope = reliefAt(vRock * vec3(0.24, 0.3, 0.24), w, broad) * 1.5;
        slope += reliefAt(vRock * 1.25, w, fine) * 0.75;
        vec3 bumped = normalize(facing + slope);
        normal = normalize(normal + mat3(viewMatrix) * (bumped - facing));
        float open = vOpen * smoothstep(0.1, 0.85, broad.x) * (0.45 + 0.55 * smoothstep(0.35, 0.85, fine.x));

        float y = vRock.y + (broad.y - 0.5) * 0.7;
        float band = texture2D(uRelief, vec2(y * 0.13, 0.37)).a;
        float vein = texture2D(uRelief, vec2(y * 0.41, 0.71)).a;
        vec3 stone = mix(vec3(0.115, 0.082, 0.072), vec3(0.4, 0.27, 0.19), smoothstep(0.15, 0.85, band));
        stone = mix(stone, vec3(0.32, 0.12, 0.065), 0.65 * smoothstep(0.6, 0.85, vein));
        stone = mix(stone, vec3(0.5, 0.4, 0.31), 0.5 * smoothstep(0.35, 0.12, vein));
        stone *= 0.5 + 0.55 * fine.y + 0.45 * broad.y;

        // Lichen: crusts of ochre and grey-green on faces open to the sky.
        float sky = smoothstep(-0.05, 0.75, bumped.y);
        float patch1 = smoothstep(0.68, 0.76, broad.y * 0.6 + fine.y * 0.55 + sky * 0.18 - 0.05);
        float patch2 = smoothstep(0.66, 0.74, (1.0 - broad.y) * 0.62 + fine.y * 0.5 + sky * 0.2 - 0.08);
        stone = mix(stone, vec3(0.42, 0.235, 0.035) * (0.6 + 0.8 * fine.x), patch1 * sky * 0.6);
        stone = mix(stone, vec3(0.2, 0.235, 0.13) * (0.6 + 0.8 * fine.x), patch2 * sky * 0.55);
        diffuseColor.rgb = stone * (0.35 + 0.65 * open);
        roughnessFactor = mix(0.72, 0.95, fine.y);
      #ifdef HOT
        float crack = 1.0 - smoothstep(0.35, 0.8, min(broad.x, fine.x + 0.12));
        float hot = uHeat * uHeat * 0.4 + uHeat * crack;
        totalEmissiveRadiance += vec3(5.0, 1.1 * hot, 0.22 * hot * hot) * hot;
        diffuseColor.rgb *= 1.0 - 0.6 * uHeat;
      #endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= open; reflectedLight.indirectSpecular *= open; reflectedLight.directDiffuse *= 0.55 + 0.45 * open;")},e.customProgramCacheKey=()=>"rock",e}const br=(r,e)=>3+Math.max(0,-r)*.17+.38*Math.sin(3*e+r*.3)+.22*Math.sin(7*e-r*.45)+.1*Math.sin(13*e+r*1.1)+.12*Math.sin(r*1.7+e*2),Ot=(r,e)=>.16*Math.sin(r*1.6+.4)*Math.sin(e*1.3)+.09*Math.sin(r*3.1-e*2.7)+.05*Math.sin(r*6.3+e*5.1)-.6*Math.pow(De(Math.hypot(r,e)/br(0,Math.atan2(e,r)),0,1.2),6),hs=Math.atan2(.55,.83);function na(r,e,t){const n=new Float32Array((r+1)*(e+1)*3),i=[];for(let o=0,a=0;o<=r;o++)for(let l=0;l<=e;l++,a+=3){if(n.set(t(o/r,l/e),a),o===r||l===e)continue;const c=o*(e+1)+l,h=c+e+1;i.push(c,c+1,h,h,c+1,h+1)}const s=new Pe;return s.setAttribute("position",new qe(n,3)),s.setIndex(i),s.computeVertexNormals(),q1(s,r,e),s}function q1(r,e,t){const n=r.attributes.position,i=r.attributes.normal,[s,o]=[z(),z()];for(let a=0;a<=e;a++){const l=a*(t+1),c=l+t;s.fromBufferAttribute(n,l).distanceToSquared(o.fromBufferAttribute(n,c))>1e-8||(s.fromBufferAttribute(i,l).add(o.fromBufferAttribute(i,c)).normalize(),i.setXYZ(l,s.x,s.y,s.z),i.setXYZ(c,s.x,s.y,s.z))}}function ia(r,e,t){const n=Array.from({length:13},()=>{const o=r()*2-1,a=r()*Be,l=Math.sqrt(1-o*o);return{n:z(Math.cos(a)*l,o,Math.sin(a)*l),d:.66+.24*r()}}),i=z(),s=na(t,e,(o,a)=>{const l=o*Math.PI,c=a*Be;i.set(Math.sin(l)*Math.cos(c),Math.cos(l),Math.sin(l)*Math.sin(c));for(const h of n){const u=i.dot(h.n)-h.d;u>0&&i.addScaledVector(h.n,-u*.92)}return[i.x,i.y,i.z]});return s.setAttribute("aOpen",new Fe(new Float32Array(s.attributes.position.count).fill(1),1)),s}const{rnd:Zi,rr:Do}=Rn(9041),Rf=288,X1=210,Y1=-27,j1=14,gu=Dt(9,7,6,101),Z1=Dt(3,24,3,111),J1=Ut(11,13,121),$1=Ut(17,4,131);function Q1(r,e){const t=e/Be,n=r/j1,i=r*1.15+(gu(t,n)-.5)*1.5,s=i-Math.floor(i),o=(1-$e(.55,1,s))*$e(0,.12,s)*(.1+.3*Z1(t,Math.floor(i)/24)),a=.2*(1-$e(0,.16,J1.border(t,n)))+.3*(1-$e(0,.1,$1.border(t,n))),l=(.62-gu(t*2,n*2))*.3;return De(o+a+l,-.06,.6)*$e(0,.7,-r)}function K1(){const r=[],e=na(X1,Rf,(t,n)=>{const i=n*Be,s=Y1*Math.pow(t,1.12),o=br(s,i),a=Q1(s,i),l=o*.999-a,c=Ot(Math.cos(i)*o*.999,Math.sin(i)*o*.999);return r.push(De(1.05-a*1.7,.25,1)),[Math.cos(i)*l,s+Math.min(0,c),Math.sin(i)*l]});return e.setAttribute("aOpen",new Fe(r,1)),e}const ew=Dt(7,7,6,141),tw=Ut(9,9,151);function nw(){const r=[],e=na(110,Rf,(t,n)=>{const i=n*Be,s=t*br(0,i)*.999,[o,a]=[Math.cos(i)*s,Math.sin(i)*s],l=1-$e(.9,1,t),c=1-$e(0,.13,tw.border(o/8,a/8));return r.push(1-.65*c*l),[o,Ot(o,a)-(.11*c+.09*(ew(o/8,a/8)-.45))*l,a]});return e.setAttribute("aOpen",new Fe(r,1)),e}function Cf(r,e,t,n,i){const[s,o]=[Math.cos(e)*t,Math.sin(e)*t],a=new rt().setFromEuler(new Ln(Do(-.3,.3),Zi()*Be,Do(-.3,.3))),l=z(s,Ot(s,o)+n.y*i,o);return r.applyMatrix4(new he().compose(l,a,n))}function iw(){return[{turn:-1.9,r:2.1,s:.5,tall:.6},{turn:2.4,r:2.3,s:.42,tall:.7},{turn:-.9,r:2.6,s:.3,tall:.8},{turn:2.9,r:2.45,s:.24,tall:.7}].map(({turn:r,r:e,s:t,tall:n})=>Cf(ia(Zi,40,28),hs+r,e,z(t,t*n,t*1.1),.5))}function rw(){return Array.from({length:420},()=>{const r=.012+.06*Zi()**3;return Cf(ia(Zi,9,6),Zi()*Be,ce(.4,2.85,Math.sqrt(Zi())),z(r,r*Do(.5,.9),r*Do(.8,1.3)),.25)})}const sw=Tf.mergeBufferGeometries([K1(),nw(),...iw(),...rw()]),bl=new Qe(sw,mc());bl.castShadow=bl.receiveShadow=!0;Xt.add(bl);const ow=r=>xe(r-2.55,.45),{rnd:vu,rr:Or}=Rn(2203),Pf=15,aw=-30,lw=Dt(5,3,6,171),cw=Dt(16,9,5,181),xu=r=>1-Math.abs(2*r-1);function hw(r){const e=(r+Or(-.35,.35))/Pf*Be,t=Or(165,330),n=Or(62,118),i=Or(26,48),[s,o,a]=[vu(),Or(0,.16),vu()*Be];return na(44,88,(c,h)=>{const u=h*Be,d=xu(lw(h,c*.5+s)),f=xu(cw(h,c+s)),m=i*(.02+Math.pow(c,1.12))*(.42+.85*d*d+.22*f),v=n*(1-c)*(.8+.2*d)+(f-.5)*9*c,x=o*v;return[Math.cos(u)*m+Math.cos(a)*x,v,Math.sin(u)*m+Math.sin(a)*x]}).translate(Math.cos(e)*t,aw,Math.sin(e)*t)}const uw=new Gt({uniforms:{uSun:ec,uRelief:Lf},vertexShader:`
    varying vec3 vAt, vFacing;
    void main() {
      vAt = position;
      vFacing = normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    ${Kl}
    ${Af}
    varying vec3 vAt, vFacing;
    void main() {
      vec3 n = normalize(vFacing);
      vec3 w = sides(n);
      vec2 broad, fine;
      vec3 slope = reliefAt(vAt * vec3(0.016, 0.022, 0.016), w, broad) * 0.9 + reliefAt(vAt * 0.07, w, fine) * 0.6;
      vec3 bumped = normalize(n + slope);
      float band = texture2D(uRelief, vec2((vAt.y + broad.y * 5.0) * 0.021, 0.2)).a;
      vec3 stone = mix(vec3(0.1, 0.07, 0.075), vec3(0.32, 0.2, 0.16), band) * (0.5 + 0.5 * fine.y + 0.4 * broad.y);
      float open = smoothstep(0.15, 0.9, broad.x) * (0.5 + 0.5 * fine.x);
      // Old snow lies on the high ledges.
      float snow = smoothstep(0.5, 0.64, bumped.y + 0.25 * fine.y) * smoothstep(8.0, 38.0, vAt.y);
      stone = mix(stone, vec3(0.78, 0.76, 0.82), snow);
      float lit = clamp(dot(bumped, uSun), 0.0, 1.0) * smoothstep(-0.15, 0.2, dot(n, uSun));
      vec3 c = stone * (vec3(3.4, 1.9, 1.05) * lit * (0.4 + 0.6 * open) + mix(vec3(0.3, 0.2, 0.26), vec3(0.42, 0.36, 0.62), 0.5 + 0.5 * bumped.y) * open);
      vec3 ray = vAt - cameraPosition;
      float t = length(ray);
      float thick = 0.0034 + 0.004 * exp(-max(vAt.y + 12.0, 0.0) * 0.05);
      gl_FragColor = vec4(mix(hazeColour(ray / t), c, exp(-t * thick)), 1.0);
    }`}),dw=Tf.mergeBufferGeometries(Array.from({length:Pf},(r,e)=>hw(e)));Xt.add(new Qe(dw,uw));const Df=z(.6,.45,.66),yu=hs+.75,[_u,Mu]=[Math.cos(yu)*2.4,Math.sin(yu)*2.4],ra=z(_u,Ot(_u,Mu)+Df.y*.55,Mu),hr=new Qe(ia(Rn(611).rnd,72,48),mc({hot:!0}));hr.position.copy(ra);hr.scale.copy(Df);hr.rotation.y=2.2;hr.castShadow=hr.receiveShadow=!0;Xt.add(hr);const{rnd:Kr,rr:Vi}=Rn(5501),If=110,Ff=34,Gi=4,fw=(Gi-1)*6+3,Nf={value:new ke(0,0,0,-99)},pw=(r,e,t)=>Nf.value.set(r,e,t,tn.value);function mw(){for(;;){const r=Kr()*Be,e=Vi(.8,br(0,r)*.96);if(Kr()<ow(e))return[Math.cos(r)*e,Math.sin(r)*e]}}function gw(){const r=[],e=[],t=[],n=[];for(let s=0;s<If;s++){const[o,a]=mw(),[l,c,h]=[Vi(.12,.3),Kr(),Vi(.04,.12)];for(let u=0;u<Ff;u++){const d=Kr()*Be,f=h*Math.sqrt(Kr()),[m,v]=[o+Math.cos(d)*f,a+Math.sin(d)*f],x=Ot(m,v)-.05,[g,p,b]=[l*Vi(.55,1.2),d+Vi(-.9,.9),Vi(.7,1.2)],T=r.length/3;for(let S=0;S<=Gi;S++){const y=S<Gi?[-1,1]:[0];for(const I of y)r.push(m,x,v),e.push(S/Gi,I,g,p),t.push(b*(.36-.2*c),b*(.235-.03*c),b*.07);const C=T+S*2;S<Gi-1?n.push(C,C+1,C+2,C+2,C+1,C+3):S===Gi-1&&n.push(C,C+1,C+2)}}}const i=new Pe;return i.setAttribute("position",new Fe(r,3)),i.setAttribute("aBlade",new Fe(e,4)),i.setAttribute("color",new Fe(t,3)),i.setIndex(n),i}const zf=new xi({vertexColors:!0,roughness:.7,side:ei,envMapIntensity:.5});zf.onBeforeCompile=r=>{Object.assign(r.uniforms,{uTime:tn,uGust:Nf}),r.vertexShader=`attribute vec4 aBlade; uniform float uTime; uniform vec4 uGust; varying float vUp;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`
      vUp = aBlade.x;
      vec2 out2 = vec2(cos(aBlade.w), sin(aBlade.w));
      float breeze = 0.3 + 0.16 * sin(uTime * 2.1 + position.x * 2.3 + position.z * 1.7) + 0.07 * sin(uTime * 5.3 + aBlade.w * 3.0);
      vec2 away = position.xz - uGust.xy;
      float age = uTime - uGust.w;
      float blast = uGust.z * exp(-age * 1.6) * (0.8 + 0.4 * sin(age * 22.0 + aBlade.w * 5.0));
      vec2 lean = out2 * 0.55 + vec2(0.62, 0.3) * breeze + normalize(away + 1e-4) * blast * 2.2;
      float bend = length(lean);
      float reach = aBlade.x * aBlade.z;
      vec3 along = normalize(vec3(lean.x * aBlade.x * 1.4, 1.0, lean.y * aBlade.x * 1.4));
      vec3 side3 = vec3(-out2.y, 0.0, out2.x);
      vec3 objectNormal = normalize(cross(side3, along) + vec3(0.0, 0.5, 0.0));`).replace("#include <begin_vertex>",`vec3 transformed = position + side3 * aBlade.y * 0.0045 * (1.0 - 0.6 * aBlade.x);
      transformed.xz += lean * reach * aBlade.x * 0.75;
      transformed.y += reach / sqrt(1.0 + bend * bend * aBlade.x * aBlade.x);`),r.fragmentShader=`varying float vUp;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= 0.25 + 0.9 * vUp;`).replace("#include <aomap_fragment>",`// Low sunlight shines through the blades.
        float through = pow(saturate(-dot(geometry.viewDir, directionalLights[0].direction)), 4.0);
        reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * through * vUp * 1.6;`)};const gc=new Qe(gw(),zf);gc.receiveShadow=!0;Xt.add(gc);_r(r=>gc.geometry.setDrawRange(0,Math.floor(If*Ff*r.grass)*fw));const{rnd:tr,rr:Un}=Rn(3719),Bf=26,vw=9.8,Of=r=>r*.6,kf=Array.from({length:Bf},()=>{const r=tr()*Be,e=Un(1.2,2.7),t=Un(.06,.16),[n,i]=[Math.cos(r)*e,Math.sin(r)*e],s=z(n,Ot(n,i)+Of(t),i);return{size:t,home:s,at:s.clone(),velocity:z(),spin:z(),turn:new Ln(tr()*Be,tr()*Be,0),state:"resting",wait:0,grown:1}}),ur=new ad(ia(tr,20,14),mc(),Bf);ur.castShadow=ur.receiveShadow=!0;ur.frustumCulled=!1;Xt.add(ur);const Uf=z();function xw(r,e){for(const t of kf){if(t.state!=="resting")continue;const[n,i]=[t.at.x-r.x,t.at.z-r.z],s=Math.hypot(n,i);s>=4.2||tr()>=.55*e||(t.state="tumbling",t.velocity.set(n/s,0,i/s).multiplyScalar(Un(2.5,5.5)*e).setY(Un(1,3)),t.spin.set(Un(-8,8),Un(-8,8),Un(-8,8)))}}function yw(r){const{at:e,velocity:t,size:n}=r,i=Math.hypot(e.x,e.z),s=Math.atan2(e.z,e.x),o=br(Math.min(0,e.y),s);if(i>=o)return;const a=Ot(e.x,e.z)+Of(n);if(e.y<0&&e.y<a-.3){const[l,c]=[Math.cos(s),Math.sin(s)];e.x=l*(o+n),e.z=c*(o+n),t.x=l*(Math.abs(t.x)*.5+.6),t.z=c*(Math.abs(t.z)*.5+.6),tr()<.2&&fc.emit(e,Uf.set(0,.2,0),.3,1.2,[.55,.43,.34])}else e.y<a&&(e.y=a,t.set(t.x*.75,Math.abs(t.y)*.35,t.z*.75),t.lengthSq()<.05&&i<o-.3&&(r.state="resting",r.home.copy(e)))}function _w(r,e){const{at:t,velocity:n,spin:i,turn:s}=r;n.y-=vw*e,t.addScaledVector(n,e),yw(r),s.set(s.x+i.x*e,s.y+i.y*e,s.z+i.z*e),t.y<hc-4&&Object.assign(r,{state:"gone",wait:Un(8,20),grown:0})}function Mw(r,e){r.wait-=e,!(r.wait>0)&&(r.state="resting",r.at.copy(r.home))}const ww=new he,bw=new rt;function Sw(r){kf.forEach((e,t)=>{e.state==="tumbling"?_w(e,r):e.state==="gone"?Mw(e,r):e.grown=Math.min(1,e.grown+r*.5),ur.setMatrixAt(t,ww.compose(e.at,bw.setFromEuler(e.turn),Uf.setScalar(Math.max(1e-4,e.size*e.grown))))}),ur.instanceMatrix.needsUpdate=!0}const{rnd:vc,rr:je}=Rn(8117),Ew=840,Tw=55,Aw=.75,Lw=[.62,.46,.36],Hf=[.2,.18,.18],Rw=[.34,.32,.32],[sa,Tn,xc,co,vo]=[z(),z(),z(),z(),z()],Mn=new wd(16747056,0,22,1.6);Xt.add(Mn);function Vf(r){let e=0;return t=>{e+=t*r;const n=Math.floor(e);return e-=n,n}}const Cw=Vf(Ew),Pw=Vf(Tw);function oa(r,e){for(let t=0;t<Math.round(60*e);t++){const n=vc()*Be,i=je(.3,3.2),[s,o]=[r.x+Math.cos(n)*i,r.z+Math.sin(n)*i];Math.hypot(s,o)>br(0,Math.atan2(o,s))||(Tn.set(Math.cos(n),0,Math.sin(n)).multiplyScalar(je(2,5)*e).setY(je(.3,1.6)),fc.emit(sa.set(s,Ot(s,o)+.1,o),Tn,je(.35,.8),je(1.5,3),Lw))}xw(r,e),pw(r.x,r.z,e)}function Dw(r,e){if(at.localToWorld(co.copy(PM)),vo.copy(DM).transformDirection(at.matrixWorld),e){const t=n=>Tn.copy(vo).add(xc.set(je(-n,n),je(-n,n),je(-n,n))).normalize();for(let n=Cw(r);n>0;n--)t(.1).multiplyScalar(je(8,11)),Ef.emit(sa.copy(co).addScaledVector(Tn,vc()*r),Tn,je(.25,.45),je(.45,.7));for(let n=Pw(r);n>0;n--)pc.emit(co,t(.22).multiplyScalar(je(6,12)),je(.02,.05),je(.6,1.8));Mn.position.copy(co).addScaledVector(vo,1.5)}Mn.intensity=e?ce(Mn.intensity,7+Math.random()*3,Ze(40,r)):ce(Mn.intensity,0,Ze(6,r)),bf.value.set(Mn.position.x,Mn.position.y,Mn.position.z,Mn.intensity/8)}function Iw({at:r,velocity:e}){const t=xc.subVectors(r,ra),n=t.length();return n>=Aw?!1:(t.divideScalar(n),e.addScaledVector(t,-1.6*e.dot(t)),e.set(e.x*.35,Math.abs(e.y)*.3+1.2,e.z*.35),cs.value=Math.min(1,cs.value+.004),vc()<.05&&pc.emit(r,Tn.copy(t).multiplyScalar(je(1,4)).setY(je(1.5,4.5)),je(.015,.04),je(.7,1.9)),!0)}function Fw(r,e){const{at:t,velocity:n}=r;r.size+=e*1.6,r.struck||(r.struck=Iw(r)),t.y<Ot(t.x,t.z)+.05&&Math.hypot(t.x,t.z)<3&&n.set(n.x*.6,Math.abs(n.y)*.2+.8,n.z*.6),n.y+=e*2.2,Po(r,e,1.2,.6),r.opacity=(1-r.age)*.9,r.age>.9&&Math.random()<Ze(5,e)&&ta.emit(t,Tn.set(n.x*.3,1.2,n.z*.3),.45,2.2,Hf)}function Nw(r,e){r.velocity.y-=e*2.6,r.velocity.x+=Math.sin(r.seed*40+r.age*9)*e*3,Po(r,e,1.1,.5);const t=Ot(r.at.x,r.at.z);r.at.y<t&&r.at.y>t-.3&&Math.hypot(r.at.x,r.at.z)<3&&(r.velocity.y=Math.abs(r.velocity.y)*.4)}function zw(r){const e=cs.value;cs.value=Math.max(0,e-r*.025),e>.2&&Math.random()<r*e*10&&ta.emit(sa.copy(ra).add(xc.set(je(-.4,.4),.5,je(-.4,.4))),Tn.set(je(-.2,.2),je(.6,1.2),je(-.2,.2)),je(.4,.8),3,Hf)}let nl=0;function Bw(r,e){if(e&&(nl=4),!(nl<=0)&&(nl-=r,!(Math.random()>=r*8)))for(const t of IM)ta.emit(at.localToWorld(sa.copy(t)),Tn.set(je(-.1,.1),je(.4,.8),je(-.1,.1)).addScaledVector(vo,.3),.18,2.2,Rw)}function Ow(r,e){Dw(r,e.fire),Ef.update(r,Fw),pc.update(r,Nw),zw(r),Bw(r,e.smoulder),ta.update(r,t=>{t.size+=r*.9,Po(t,r,.5,0),t.velocity.x+=r*.3,t.opacity=mu(t.age,.42,6)}),fc.update(r,t=>{t.size+=r*.8,t.velocity.y-=r*.4,Po(t,r,1.4,1),t.opacity=mu(t.age,.5,8)})}const{rnd:kw,rr:Gf}=Rn(4409),Uw={glide:{rate:.25,size:.06},cruise:{rate:1,size:.75},power:{rate:1.55,size:.95}},Sn=z(Math.cos(hs),0,Math.sin(hs)),Vt=Sn.clone().multiplyScalar(.35);Vt.y=Ot(Vt.x,Vt.z)+1.6;const Re={mode:"soar",t:0,duration:Gf(14,18),at:z(),velocity:z(),heading:z(0,0,1),bank:0,bearing:0},it={beat:"glide",fold:0,look:null,fire:!1,smoulder:!1},Wf=()=>Re.mode==="perch"||Re.mode==="land",Hw=it;function Ms(r,e){Object.assign(Re,{mode:r,t:0,duration:e})}function us(r,e){const t=11.5+2.2*Math.sin(r*.5);return e.set(Math.cos(r)*t,4.2+2.4*Math.sin(r*.7+1),Math.sin(r)*t)}us(0,Re.at);const Et={from:z(),leaving:z(),to:z(),arriving:z(),seconds:5};function qf(){const{from:r,leaving:e,to:t,arriving:n,seconds:i}=Et,s=De(Re.t/i,0,1),o=s*s,a=o*s;return Re.at.copy(r).multiplyScalar(2*a-3*o+1).addScaledVector(e,(a-2*o+s)*i).addScaledVector(t,-2*a+3*o).addScaledVector(n,(a-o)*i),Re.velocity.copy(r).multiplyScalar((6*o-6*s)/i).addScaledVector(e,3*o-4*s+1).addScaledVector(t,(-6*o+6*s)/i).addScaledVector(n,3*o-2*s),s}const[di,Io]=[z(),z()];function Vw(r){const{at:e,velocity:t}=Re;Re.bearing+=r*.36,us(Re.bearing,di),us(Re.bearing+.01,Io),t.subVectors(Io,di).normalize().multiplyScalar(.36*Math.hypot(di.x,di.z)),e.lerp(di,Ze(2,r)),it.beat=t.y>-.25?"cruise":"glide",Ce.perched=ce(Ce.perched,0,Ze(1.5,r)),!(Re.t<=Re.duration||Nd)&&(Et.from.copy(e),Et.leaving.copy(t),Et.to.copy(Vt).addScaledVector($n,.25),Et.arriving.set(0,-.5,0).addScaledVector(Sn,.4),Et.seconds=De(e.distanceTo(Vt)/3.6,4,6.5),Gw(),Ms("approach",Et.seconds))}function Gw(){for(const r of Mr){const e=r.front?1.1:-1.1,t=r.side*(r.front?.78:.9),n=Vt.x+Sn.x*e+Sn.z*t,i=Vt.z+Sn.z*e-Sn.x*t;r.plant.set(n,Ot(n,i)+.05,i)}}function Ww(r){const e=qf();if(it.beat=e>.62?"power":"cruise",e>.7)for(const t of Mr)t.standing=ce(t.standing,1,Ze(3,r));e<1||(Ms("land",.9),oa(Vt,1))}function qw(r){Re.at.lerp(Vt,Ze(5,r)),Re.velocity.set(0,0,0),it.beat=Re.t<.5?"power":"glide",Ce.perched=ce(Ce.perched,1,Ze(4,r));for(const e of Mr)e.standing=1,e.grip=ce(e.grip,1,r*3);Re.t>=Re.duration&&Ms("perch",17)}const Xw=[{until:5,act:r=>it.look=[.5*Math.sin(r*.7),.1]},{until:6.6,act:()=>{it.look=[0,-.45],it.fold=.35,Xf.start()}},{until:11,act:r=>{it.look="boulder",it.fire=r>7.2&&r<10.6}},{until:14.5,act:r=>{it.look=[.4*Math.sin(r*.5),.05],it.smoulder=!0}},{until:1/0,act:(r,e)=>{it.look=[0,.1],it.fold=0,Ce.crouch=ce(Ce.crouch,.35,Ze(3,e))}}];function Yw(r){const{at:e,t}=Re;e.lerp(di.copy(Vt).addScaledVector($n,-Ce.crouch*.4),Ze(3,r)),Ce.perched=1;for(const n of Mr)n.standing=n.grip=1;it.fold=1,Xw.find(({until:n})=>t<n).act(t,r),t>=Re.duration&&jw()}function jw(){const r=hs+.4;Et.from.copy(Re.at),Et.leaving.set(0,7,0).addScaledVector(Sn,3),us(r+.5,Et.to),us(r+.51,Io),Et.arriving.subVectors(Io,Et.to).normalize().multiplyScalar(4.5),Et.seconds=2.4,Re.bearing=r+.5,Ms("takeoff",2.4),oa(Vt,1.2)}function Zw(r){const e=qf();it.beat="power",Ce.crouch=ce(Ce.crouch,0,Ze(6,r)),Ce.perched=ce(Ce.perched,0,Ze(2,r));for(const t of Mr)t.standing=ce(t.standing,0,Ze(Re.t>.3?3:0,r)),t.grip=0;Re.t>.25&&Re.t<.75&&kw()<r*6&&oa(Vt,.5),e>=1&&Ms("soar",Gf(14,20))}const Jw={soar:Vw,approach:Ww,land:qw,perch:Yw,takeoff:Zw},[kr,ho,wu,$w]=[z(),z(),z(),z()],[il,bu,uo]=[z(),z(),z()],Qw=new he;function Kw(r){return r==="approach"?mi((Re.t/Et.seconds-.6)/.4)*.55:r==="takeoff"?(1-mi(Re.t/1.2))*.7:0}function eb(r,e,t,n,i){const{velocity:s,heading:o}=Re;kr.copy(s),(kr.lengthSq()<.04||n)&&kr.copy(Sn);const a=Re.t/Et.seconds;t==="approach"&&a>.65&&kr.normalize().lerp(Sn,mi((a-.65)/.35)),ho.copy(o),o.lerp(kr.normalize(),Ze(n?3:2.2,r)).normalize();const l=Math.atan2(ho.x*o.z-ho.z*o.x,ho.dot(o))/Math.max(r,1e-4);Re.bank=ce(Re.bank,n?0:De(-l*.9,-.8,.8),Ze(2,r)),Ce.turn=ce(Ce.turn,n?0:De(l*.8,-1,1),Ze(2,r)),Ce.climb=n?0:De(s.y*.25,-1,1),Ce.undulation=n?0:ce(Ce.undulation,1,r),Ce.tailSway=n?1:0,Ce.breath=Math.sin(e*1.3),wu.set(o.x,0,o.z).normalize(),uo.copy(o).applyAxisAngle($w.crossVectors($n,wu).normalize().negate(),i),il.crossVectors($n,uo).normalize(),bu.crossVectors(uo,il),en.quaternion.setFromRotationMatrix(Qw.makeBasis(il,bu,uo)),en.rotateZ(-Re.bank),en.position.copy(Re.at),en.updateMatrixWorld(!0)}const bt={phase:0,rate:.9,size:.1,fold:0,rising:0};function tb(r){const e=it.beat==="power",{rate:t,size:n}=Uw[it.beat];bt.rate=ce(bt.rate,t,Ze(3,r)),bt.size=ce(bt.size,n,Ze(3,r)),bt.phase+=r*bt.rate*Be,bt.fold=ce(bt.fold,it.fold,Ze(2.2,r));const i=1-bt.fold,s=bt.size*i,[o,a]=[Math.sin(bt.phase),Math.cos(bt.phase)];for(const h of Xd)h.fold=bt.fold,h.raise=.14+s*o,h.lag=-.55*s*a,h.billow=-.45*s*a*i+.05,h.pitch=(e?.35:0)*i*(o<0?1:.3);const{at:l}=Re,c=l.y-Ot(l.x,l.z)<5.5&&Math.hypot(l.x,l.z)<4.5;a<0&&bt.rising>0&&e&&c&&oa(di.set(l.x,0,l.z),.45),bt.rising=a}const Xf={t:null,start(){this.t??(this.t=0)},step(r){if(this.t===null)return 0;this.t+=r;const e=.75*Math.sin(Math.PI*De(this.t/1.6,0,1));return this.t>1.7&&(this.t=null),e}};kt.target.copy(ra).add(z(0,.25,0));function nb(r,e,t){const{look:n}=it,i=n==="boulder",[s,o]=i?[0,0]:n??[.15*Math.sin(e*.4),-.1*t];kt.aim=ce(kt.aim,i?1:0,Ze(3,r)),kt.yaw=ce(kt.yaw,s,Ze(2.5,r)),kt.pitch=ce(kt.pitch,o,Ze(2.5,r)),Ce.neckLift=ce(Ce.neckLift,n&&o<-.3?.35:0,Ze(2,r)),Ce.jaw=Math.max(.05+.03*Math.sin(e*1.1),Xf.step(r),it.fire?.55+.05*Math.sin(e*20):0)}function ib(r,e){Re.t+=r;const{mode:t}=Re,n=Wf();Object.assign(it,{beat:"glide",fold:0,look:null,fire:!1,smoulder:!1}),Jw[t](r),(t==="soar"||t==="takeoff")&&(Ce.crouch=ce(Ce.crouch,0,Ze(4,r)));const i=Kw(t);eb(r,e,t,n,i),tb(r),nb(r,e,i)}const Oe={yaw:.9,yawTo:.9,pitch:.2,pitchTo:.2,distance:20,zoom:1,zoomTo:1,framing:20,orbit:0},rb=3.2,sb=60,ob=-7,Ur=z(0,2,0),Su=z(),ab=z(0,1.5,0),Yf=r=>Oe.zoomTo=De(Oe.zoomTo*r,rb/Oe.framing,sb/Oe.framing);function lb(r,e,t){const n=Hn.size>0,i=t?15:21;n||(Oe.framing=ce(Oe.framing,innerWidth<480?Math.max(i,26):i,r*.4)),!n&&!Nd&&(Oe.orbit+=r*.035);const s=Ze(5,r);Oe.yaw=ce(Oe.yaw,Oe.yawTo,s),Oe.pitch=ce(Oe.pitch,Oe.pitchTo,s),Oe.zoom=ce(Oe.zoom,Oe.zoomTo,Ze(3.7,r)),Oe.distance=Oe.framing*Oe.zoom,Su.copy(e).lerp(ab,(t?.35:.45)*Math.min(1,Oe.zoom)),Ur.lerp(Su,Ze(1.3/Math.min(1,Oe.zoom),r));const o=Oe.yaw+Oe.orbit,a=Math.cos(Oe.pitch)*Oe.distance;Ct.position.set(Ur.x+Math.sin(o)*a,Math.max(ob,Ur.y+Math.sin(Oe.pitch)*Oe.distance),Ur.z+Math.cos(o)*a),Ct.lookAt(Ur)}const Hn=new Map,Eu=()=>{const[r,e]=[...Hn.values()];return Math.hypot(r.x-e.x,r.y-e.y)};gi.addEventListener("pointerdown",r=>{Hn.set(r.pointerId,{x:r.clientX,y:r.clientY}),gi.setPointerCapture(r.pointerId)});gi.addEventListener("pointermove",r=>{const e=Hn.get(r.pointerId);if(!e)return;const t=Hn.size===2?Eu():0;if(Hn.set(r.pointerId,{x:r.clientX,y:r.clientY}),Hn.size===2){Yf(t/Math.max(1,Eu()));return}Oe.yawTo-=(r.clientX-e.x)*.006,Oe.pitchTo=De(Oe.pitchTo+(r.clientY-e.y)*.005,-.4,1.35)});const jf=r=>Hn.delete(r.pointerId);gi.addEventListener("pointerup",jf);gi.addEventListener("pointercancel",jf);gi.addEventListener("wheel",r=>{r.preventDefault(),Yf(Math.exp(r.deltaY*.0011))},{passive:!1});addEventListener("resize",Bd);const cb=1/30;let Tu=performance.now();function Zf(){requestAnimationFrame(Zf);const r=performance.now(),e=r-Tu;Tu=r,j_(e);const t=Math.min(e/1e3,cb);tn.value+=t,ib(t,tn.value),A1(tn.value),Ow(t,Hw),Sw(t),lb(t,Re.at,Wf()),k1()}Zf();
