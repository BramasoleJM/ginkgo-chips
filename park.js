/*
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{function sh(i){let t=document.getElementById("bootScreen");t&&(t.hidden=!0);let e=document.getElementById("fault");e&&(e.hidden=!1,e.textContent=i)}function hr(){sh(document.documentElement.lang==="en"?"The graphics display stopped. Reopen the park in an updated browser or app.":"\u56FE\u5F62\u753B\u9762\u5DF2\u6682\u505C\u3002\u8BF7\u7528\u6700\u65B0\u7248\u6D4F\u89C8\u5668\u6216\u5C0F\u7EA2\u4E66\u91CD\u65B0\u6253\u5F00\u516C\u56ED\u3002")}window.addEventListener("error",i=>sh(i.message));window.addEventListener("unhandledrejection",i=>sh(String(i.reason)));function bf(i,t,e,n){let s=n<2;return Math.min(i||1,s?1:1.5,Math.sqrt((s?1e6:2e6)/Math.max(1,t*e)))}var za=class{constructor(){this.tier=2,this.reset()}reset(){this.frames=0,this.total=0,this.slow=0,this.warmup=1e3}sample(t){return this.tier===0||t<=0?!1:this.warmup>0?(this.warmup-=t,!1):(this.total+=t,++this.frames<30||(this.slow=this.total/30>38?this.slow+1:0,this.frames=0,this.total=0,this.slow<3)?!1:(this.tier--,this.reset(),!0))}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ld=0,Hh=1,cd=2;var Xs=1,hd=2,Kr=3,Ss=0,bn=1,dn=2,qs=0,Jr=1,Ys=2,Vh=3,Wh=4,ud=5;var Zs=100,fd=101,dd=102,pd=103,md=104,gd=200,xd=201,_d=202,yd=203,Xh=204,qh=205,vd=206,Md=207,bd=208,Sd=209,wd=210,Td=211,Ad=212,Ed=213,Cd=214,xl=0,_l=1,yl=2,Pr=3,vl=4,Ml=5,bl=6,Sl=7,Yh=0,Rd=1,Pd=2,Ni=0,Zh=1,Kh=2,Jh=3,aa=4,jh=5,$h=6,Qh=7;var tu=300,Ks=301,jr=302,$r=303,Ql=304,Ir=1e3,Ci=1001,wl=1002,un=1003,Id=1004;var la=1005;var Nn=1006,tc=1007;var is=1008;var zn=1009,eu=1010,nu=1011,Qr=1012,ec=1013,Si=1014,li=1015,Kn=1016,nc=1017,ic=1018,Js=1020,iu=35902,su=35899,ru=1021,ou=1022,Jn=1023,ji=1026,ss=1027,sc=1028,rc=1029,ws=1030,oc=1031;var ac=1033,ca=33776,ha=33777,ua=33778,fa=33779,lc=35840,cc=35841,hc=35842,uc=35843,fc=36196,dc=37492,pc=37496,mc=37488,gc=37489,da=37490,xc=37491,_c=37808,yc=37809,vc=37810,Mc=37811,bc=37812,Sc=37813,wc=37814,Tc=37815,Ac=37816,Ec=37817,Cc=37818,Rc=37819,Pc=37820,Ic=37821,Lc=36492,Dc=36494,Nc=36495,Uc=36283,Fc=36284,pa=36285,Oc=36286;var Ao=2300,Tl=2301,ml=2302,Ph=2303,Ih=2400,Lh=2401,Dh=2402;var Ld=3200;var ma=0,Dd=1,Fn="",Sn="srgb",Eo="srgb-linear",Co="linear",Fe="srgb";var gl=7680;var Nd=519,Ud=512,Fd=513,Od=514,au=515,Bd=516,kd=517,lu=518,cu=519,hu=35044,uu=35048;var fu="300 es",oi=2e3,Lr=2001;function Rm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=Ro("canvas");return i.style.display="block",i}var Sf={},Dr=null;function Po(...i){let t="THREE."+i.shift();Dr?Dr("log",t,...i):console.log(t,...i)}function Gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Gd(i);let t="THREE."+i.shift();if(Dr)Dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Gd(i);let t="THREE."+i.shift();if(Dr)Dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Us(...i){let t=i.join(" ");t in Sf||(Sf[t]=!0,oe(...i))}function Hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vd={[xl]:xl,[yl]:bl,[vl]:vl,[Pr]:Ml,[_l]:_l,[bl]:yl,[Sl]:Sl,[Ml]:Pr},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,bo=Math.PI/180,Nr=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function du(i,t){return(i%t+t)%t}function Im(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lm(i,t,e){return i!==t?(e-i)/(t-i):0}function So(i,t,e){return(1-e)*i+e*t}function Dm(i,t,e,n){return So(i,t,1-Math.exp(-e*n))}function Nm(i,t=1){return t-Math.abs(du(i,t*2)-t)}function Um(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Om(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bm(i,t){return i+Math.random()*(t-i)}function km(i){return i*(.5-Math.random())}function zm(i){i!==void 0&&(wf=i);let t=wf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gm(i){return i*bo}function Hm(i){return i*Nr}function Vm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(i,t){if(t.constructor===Float32Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gu(i,t){if(t.constructor===Float32Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ie={DEG2RAD:bo,RAD2DEG:Nr,generateUUID:rs,clamp:_e,euclideanModulo:du,mapLinear:Im,inverseLerp:Lm,lerp:So,damp:Dm,pingpong:Nm,smoothstep:Um,smootherstep:Fm,randInt:Om,randFloat:Bm,randFloatSpread:km,seededRandom:zm,degToRad:Gm,radToDeg:Hm,isPowerOfTwo:Vm,ceilPowerOfTwo:Wm,floorPowerOfTwo:pu,setQuaternionFromProperEuler:Xm,normalize:gu,denormalize:mu},bu=class bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bu.prototype.isVector2=!0;var _t=bu,fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==p||h!==g){let d=l*u+c*p+h*g+f*y;d<0&&(u=-u,p=-p,g=-g,y=-y,d=-d);let m=1-a;if(d<.9995){let v=Math.acos(d),b=Math.sin(v);m=Math.sin(m*v)/b,a=Math.sin(a*v)/b,l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,f=f*m+y*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,f=f*m+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-a*p,t[e+2]=c*g+h*p+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Su=class Su{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Su.prototype.isVector3=!0;var N=Su,rh=new N,Tf=new fn,wu=class wu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],y=s[0],d=s[3],m=s[6],v=s[1],b=s[4],x=s[7],w=s[2],S=s[5],_=s[8];return r[0]=o*y+a*v+l*w,r[3]=o*d+a*b+l*S,r[6]=o*m+a*x+l*_,r[1]=c*y+h*v+f*w,r[4]=c*d+h*b+f*S,r[7]=c*m+h*x+f*_,r[2]=u*y+p*v+g*w,r[5]=u*d+p*b+g*S,r[8]=u*m+p*x+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(t,e)),this}rotate(t){return Us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return Us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;var de=wu,oh=new de,Af=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let i={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Eo]:{primaries:t,whitePoint:n,transfer:Co,toXYZ:Af,fromXYZ:Ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Af,fromXYZ:Ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var we=qm();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,Al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=Ro("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ym=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ah(s[o].image)):r.push(ah(s[o]))}else r=ah(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ah(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Zm=0,lh=new N,Un=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Nn,o=is,a=Jn,l=zn,c=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=rs(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=tu;Un.DEFAULT_ANISOTROPY=1;var Tu=class Tu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],y=l[2],d=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,x=(p+1)/2,w=(m+1)/2,S=(h+u)/4,_=(f+y)/4,M=(g+d)/4;return b>x&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=_/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tu.prototype.isVector4=!0;var Ke=Tu,El=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends El{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $l=class $l{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,g,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,y,d)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,y,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=y,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $l().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,y=c*f;e[0]=u+y*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,Jm)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),hs.crossVectors(n,Wn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),hs.crossVectors(n,Wn)),hs.normalize(),Ga.crossVectors(Wn,hs),s[0]=hs.x,s[4]=Ga.x,s[8]=Wn.x,s[1]=hs.y,s[5]=Ga.y,s[9]=Wn.y,s[2]=hs.z,s[6]=Ga.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],y=n[6],d=n[10],m=n[14],v=n[3],b=n[7],x=n[11],w=n[15],S=s[0],_=s[4],M=s[8],D=s[12],E=s[1],P=s[5],U=s[9],L=s[13],F=s[2],X=s[6],rt=s[10],Z=s[14],ot=s[3],j=s[7],gt=s[11],V=s[15];return r[0]=o*S+a*E+l*F+c*ot,r[4]=o*_+a*P+l*X+c*j,r[8]=o*M+a*U+l*rt+c*gt,r[12]=o*D+a*L+l*Z+c*V,r[1]=h*S+f*E+u*F+p*ot,r[5]=h*_+f*P+u*X+p*j,r[9]=h*M+f*U+u*rt+p*gt,r[13]=h*D+f*L+u*Z+p*V,r[2]=g*S+y*E+d*F+m*ot,r[6]=g*_+y*P+d*X+m*j,r[10]=g*M+y*U+d*rt+m*gt,r[14]=g*D+y*L+d*Z+m*V,r[3]=v*S+b*E+x*F+w*ot,r[7]=v*_+b*P+x*X+w*j,r[11]=v*M+b*U+x*rt+w*gt,r[15]=v*D+b*L+x*Z+w*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],y=t[7],d=t[11],m=t[15],v=l*p-c*u,b=a*p-c*f,x=a*u-l*f,w=o*p-c*h,S=o*u-l*h,_=o*f-a*h;return e*(y*v-d*b+m*x)-n*(g*v-d*w+m*S)+s*(g*b-y*w+m*_)-r*(g*x-y*S+d*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],y=t[13],d=t[14],m=t[15],v=e*a-n*o,b=e*l-s*o,x=e*c-r*o,w=n*l-s*a,S=n*c-r*a,_=s*c-r*l,M=h*y-f*g,D=h*d-u*g,E=h*m-p*g,P=f*d-u*y,U=f*m-p*y,L=u*m-p*d,F=v*L-b*U+x*P+w*E-S*D+_*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/F;return t[0]=(a*L-l*U+c*P)*X,t[1]=(s*U-n*L-r*P)*X,t[2]=(y*_-d*S+m*w)*X,t[3]=(u*S-f*_-p*w)*X,t[4]=(l*E-o*L-c*D)*X,t[5]=(e*L-s*E+r*D)*X,t[6]=(d*x-g*_-m*b)*X,t[7]=(h*_-u*x+p*b)*X,t[8]=(o*U-a*E+c*M)*X,t[9]=(n*E-e*U-r*M)*X,t[10]=(g*S-y*x+m*v)*X,t[11]=(f*x-h*S-p*v)*X,t[12]=(a*D-o*P-l*M)*X,t[13]=(e*P-n*D+s*M)*X,t[14]=(y*b-g*w-d*v)*X,t[15]=(h*w-f*b+u*v)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,g=r*f,y=o*h,d=o*f,m=a*f,v=l*c,b=l*h,x=l*f,w=n.x,S=n.y,_=n.z;return s[0]=(1-(y+m))*w,s[1]=(p+x)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(p-x)*S,s[5]=(1-(u+m))*S,s[6]=(d+v)*S,s[7]=0,s[8]=(g+b)*_,s[9]=(d-v)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pi.copy(this);let c=1/o,h=1/a,f=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===oi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Lr)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===oi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Lr)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$l.prototype.isMatrix4=!0;var be=$l,fr=new N,pi=new be,Km=new N(0,0,0),Jm=new N(1,1,1),hs=new N,Ga=new N,Wn=new N,Cf=new be,Rf=new fn,_i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jm=0,Pf=new N,dr=new fn,Vi=new be,Ha=new N,ho=new N,$m=new N,Qm=new fn,If=new N(1,0,0),Lf=new N(0,1,0),Df=new N(0,0,1),Nf={type:"added"},tg={type:"removed"},pr={type:"childadded",child:null},ch={type:"childremoved",child:null},Je=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new _i,n=new fn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new de}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(If,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Df,t)}translateOnAxis(t,e){return Pf.copy(t).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(If,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ho,Ha,this.up):Vi.lookAt(Ha,ho,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Vi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nf),pr.child=t,this.dispatchEvent(pr),pr.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nf),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,$m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Je.DEFAULT_UP=new N(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let d=e.getJointPose(y,n),m=this._getHandJoint(c,y);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Va={h:0,s:0,l:0};function hh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=du(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hh(o,r,t+1/3),this.g=hh(o,r,t),this.b=hh(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return we.workingToColorSpace(En.copy(this),t),Math.round(_e(En.r*255,0,255))*65536+Math.round(_e(En.g*255,0,255))*256+Math.round(_e(En.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Sn){we.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(Va);let n=So(us.h,Va.h,e),s=So(us.s,Va.s,e),r=So(us.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new jt;jt.NAMES=Wd;var Fs=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new N,Wi=new N,uh=new N,Xi=new N,mr=new N,gr=new N,Uf=new N,fh=new N,dh=new N,ph=new N,mh=new Ke,gh=new Ke,xh=new Ke,Zi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),Wi.subVectors(n,e),uh.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Wi),l=mi.dot(uh),c=Wi.dot(Wi),h=Wi.dot(uh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,n),xh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mh,r.x),o.addScaledVector(gh,r.y),o.addScaledVector(xh,r.z),o}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),Wi.subVectors(t,e),mi.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;mr.subVectors(s,n),gr.subVectors(r,n),fh.subVectors(t,n);let l=mr.dot(fh),c=gr.dot(fh);if(l<=0&&c<=0)return e.copy(n);dh.subVectors(t,s);let h=mr.dot(dh),f=gr.dot(dh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(mr,o);ph.subVectors(t,r);let p=mr.dot(ph),g=gr.dot(ph);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(gr,a);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return Uf.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Uf,a);let m=1/(d+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(mr,o).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(uo),Xa.subVectors(this.max,uo),xr.subVectors(t.a,uo),_r.subVectors(t.b,uo),yr.subVectors(t.c,uo),fs.subVectors(_r,xr),ds.subVectors(yr,_r),Is.subVectors(xr,yr);let e=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Is.z,Is.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Is.z,0,-Is.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Is.y,Is.x,0];return!_h(e,xr,_r,yr,Xa)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,xr,_r,yr,Xa))?!1:(qa.crossVectors(fs,ds),e=[qa.x,qa.y,qa.z],_h(e,xr,_r,yr,Xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,Wa=new on,xr=new N,_r=new N,yr=new N,fs=new N,ds=new N,Is=new N,uo=new N,Xa=new N,qa=new N,Ls=new N;function _h(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ki=ng();function ng(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ig(i){Math.abs(i)>65504&&oe("DataUtils.toHalfFloat(): Value out of range."),i=_e(i,-65504,65504),Ki.floatView[0]=i;let t=Ki.uint32View[0],e=t>>23&511;return Ki.baseTable[e]+((t&8388607)>>Ki.shiftTable[e])}function sg(i){let t=i>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[t]+(i&1023)]+Ki.exponentTable[t],Ki.floatView[0]}var Lo=class{static toHalfFloat(t){return ig(t)}static fromHalfFloat(t){return sg(t)}},hn=new N,Ya=new _t,rg=0,kn=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gu(t,this.array)}};var Do=class extends kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var No=class extends kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends kn{constructor(t,e,n){super(new Float32Array(t),e,n)}},og=new on,fo=new N,yh=new N,yi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):og.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);let e=fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(yh)),this.expandByPoint(fo.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ag=0,ri=new be,vh=new Je,vr=new N,Xn=new on,po=new on,Mn=new N,Ie=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rm(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Xn.min,po.min),Xn.expandByPoint(Mn),Mn.addVectors(Xn.max,po.max),Xn.expandByPoint(Mn)):(Xn.expandByPoint(po.min),Xn.expandByPoint(po.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(t,c),Mn.add(vr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new N,l[D]=new N;let h=new N,f=new N,u=new N,p=new _t,g=new _t,y=new _t,d=new N,m=new N;function v(D,E,P){c[D]=c[E]=c[P]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,D),g.fromBufferAttribute(r,E),y.fromBufferAttribute(r,P),f.sub(h),u.sub(h),g.sub(p),y.sub(p);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(d.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(U),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(U),a[D].add(d),a[E].add(d),a[P].add(d),l[D].add(m),l[E].add(m),l[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,E=b.length;D<E;++D){let P=b[D],U=P.start,L=P.count;for(let F=U,X=U+L;F<X;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new N,w=new N,S=new N,_=new N;function M(D){S.fromBufferAttribute(s,D),_.copy(S);let E=a[D];x.copy(E),x.sub(S.multiplyScalar(S.dot(E))).normalize(),w.crossVectors(_,E);let U=w.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,U)}for(let D=0,E=n.count;D<E;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),y=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let y=0,d=l.length;y<d;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new kn(u,h,f)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ff(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var In=new N,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gu(t,this.data.array)}},Mh=new N,lg=new N,cg=new de,Ln=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mh.subVectors(n,e).cross(lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cg.getNormalMatrix(t),s=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hg=0,ai=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Jr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Os=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mr,mo=new N,br=new N,Sr=new N,wr=new _t,go=new _t,Xd=new be,Za=new N,xo=new N,Ka=new N,Of=new _t,bh=new _t,Bf=new _t,kr=class extends Je{constructor(t=new Os){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uo(e,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Br(n,3,0,!1)),Mr.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Mr,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),Xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Sr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ja(Za.set(-.5,-.5,0),Sr,o,br,s,r),Ja(xo.set(.5,-.5,0),Sr,o,br,s,r),Ja(Ka.set(.5,.5,0),Sr,o,br,s,r),Of.set(0,0),bh.set(1,0),Bf.set(1,1);let a=t.ray.intersectTriangle(Za,xo,Ka,!1,mo);if(a===null&&(Ja(xo.set(-.5,.5,0),Sr,o,br,s,r),bh.set(0,1),a=t.ray.intersectTriangle(Za,Ka,xo,!1,mo),a===null))return;let l=t.ray.origin.distanceTo(mo);l<t.near||l>t.far||e.push({distance:l,point:mo.clone(),uv:Zi.getInterpolation(mo,Za,xo,Ka,Of,bh,Bf,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ja(i,t,e,n,s,r){wr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(go.x=r*wr.x-s*wr.y,go.y=s*wr.x+r*wr.y):go.copy(wr),i.copy(t),i.x+=go.x,i.y+=go.y,i.applyMatrix4(Xd)}var Yi=new N,Sh=new N,ja=new N,$a=new N,Pi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sh.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=$a.dot(this.direction),l=-$a.dot(ja),c=$a.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sh).addScaledVector(ja,u),p}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,y=e.y-o.y,d=e.z-o.z,m=n.x-o.x,v=n.y-o.y,b=n.z-o.z,x=Math.abs(l),w=Math.abs(c),S=Math.abs(h),_,M,D,E,P,U,L,F,X,rt,Z,ot;if(x>=w&&x>=S?(D=l,U=f,X=g,ot=m,l>=0?(_=c,M=h,E=u,P=p,L=y,F=d,rt=v,Z=b):(_=h,M=c,E=p,P=u,L=d,F=y,rt=b,Z=v)):w>=S?(D=c,U=u,X=y,ot=v,c>=0?(_=h,M=l,E=p,P=f,L=d,F=g,rt=b,Z=m):(_=l,M=h,E=f,P=p,L=g,F=d,rt=m,Z=b)):(D=h,U=p,X=d,ot=b,h>=0?(_=l,M=c,E=f,P=u,L=g,F=y,rt=m,Z=v):(_=c,M=l,E=u,P=f,L=y,F=g,rt=v,Z=m)),D===0)return null;let j=_/D,gt=M/D,V=1/D,Ot=E-j*U,zt=P-gt*U,at=L-j*X,it=F-gt*X,ft=rt-j*ot,bt=Z-gt*ot,ht=ft*it-bt*at,vt=Ot*bt-zt*ft,qt=at*zt-it*Ot;if(s){if(ht<0||vt<0||qt<0)return null}else if((ht<0||vt<0||qt<0)&&(ht>0||vt>0||qt>0))return null;let yt=ht+vt+qt;if(yt===0)return null;let Ft=V*(ht*U+vt*X+qt*ot);return(yt>0?Ft<0:Ft>0)?null:this.at(Ft/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kf=new be,Ds=new Pi,Qa=new yi,zf=new N,tl=new N,el=new N,nl=new N,wh=new N,il=new N,Gf=new N,sl=new N,He=class extends Je{constructor(t=new Ie,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(wh.fromBufferAttribute(f,t),o?il.addScaledVector(wh,h):il.addScaledVector(wh.sub(e),h))}e.add(il)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(Qa.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Qa,zf)===null||Ds.origin.distanceToSquared(zf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let d=u[g],m=o[d.materialIndex],v=Math.max(d.start,p.start),b=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let x=v,w=b;x<w;x+=3){let S=a.getX(x),_=a.getX(x+1),M=a.getX(x+2);s=rl(this,m,t,n,c,h,f,S,_,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let d=g,m=y;d<m;d+=3){let v=a.getX(d),b=a.getX(d+1),x=a.getX(d+2);s=rl(this,o,t,n,c,h,f,v,b,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let d=u[g],m=o[d.materialIndex],v=Math.max(d.start,p.start),b=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let x=v,w=b;x<w;x+=3){let S=x,_=x+1,M=x+2;s=rl(this,m,t,n,c,h,f,S,_,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let d=g,m=y;d<m;d+=3){let v=d,b=d+1,x=d+2;s=rl(this,o,t,n,c,h,f,v,b,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function ug(i,t,e,n,s,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ss,a),l===null)return null;sl.copy(a),sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sl);return c<e.near||c>e.far?null:{distance:c,point:sl.clone(),object:i}}function rl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,tl),i.getVertexPosition(l,el),i.getVertexPosition(c,nl);let h=ug(i,t,e,n,tl,el,nl,Gf);if(h){let f=new N;Zi.getBarycoord(Gf,tl,el,nl,f),s&&(h.uv=Zi.getInterpolatedAttribute(s,a,l,c,f,new _t)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,a,l,c,f,new _t)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Zi.getNormal(tl,el,nl,u.normal),h.face=u,h.barycoord=f}return h}var $i=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=un,h=un,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new be,Hf=new be,ol=[],Vf=new on,fg=new be,_o=new He,yo=new yi,vi=class extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Vf.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),yo.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),t.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Hf.multiplyMatrices(n,Tr),_o.matrixWorld=Hf,_o.raycast(t,ol);for(let o=0,a=ol.length;o<a;o++){let l=ol[o];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,sc,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new yi,dg=new _t(.5,.5),al=new N,ms=class{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],y=r[9],d=r[10],m=r[11],v=r[12],b=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,m-g,w-v).normalize(),s[1].setComponents(c+o,p+h,m+g,w+v).normalize(),s[2].setComponents(c+a,p+f,m+y,w+b).normalize(),s[3].setComponents(c-a,p-f,m-y,w-b).normalize(),n)s[4].setComponents(l,u,d,x).normalize(),s[5].setComponents(c-l,p-u,m-d,w-x).normalize();else if(s[4].setComponents(c-l,p-u,m-d,w-x).normalize(),e===oi)s[5].setComponents(c+l,p+u,m+d,w+x).normalize();else if(e===Lr)s[5].setComponents(l,u,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=dg.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wf=new be,Rl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(Wf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Gr=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pl=new N,Il=new N,Xf=new be,vo=new Pi,ll=new yi,Th=new N,qf=new N,Ll=class extends Je{constructor(t=new Ie,e=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);t.setAttribute("lineDistance",new ne(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;Xf.copy(s).invert(),vo.copy(t.ray).applyMatrix4(Xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=p,d=g-1;y<d;y+=c){let m=h.getX(y),v=h.getX(y+1),b=cl(this,t,vo,l,m,v,y);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(g-1),d=h.getX(p),m=cl(this,t,vo,l,y,d,g-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,d=g-1;y<d;y+=c){let m=cl(this,t,vo,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=cl(this,t,vo,l,g-1,p,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Pl.fromBufferAttribute(a,s),Il.fromBufferAttribute(a,r),e.distanceSqToSegment(Pl,Il,Th,qf)>n)return;Th.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Th);if(!(c<t.near||c>t.far))return{distance:c,point:qf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fo=class extends Ll{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}};var Oo=class extends Un{constructor(t=[],e=Ks,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bo=class extends Un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Un{constructor(t,e,n=Si,s,r,o,a=un,l=un,c,h=ji,f=1){if(h!==ji&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ko=class extends Qi{constructor(t,e=Si,n=Ks,s,r,o=un,a=un,l,c=ji){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zo=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ii=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function g(y,d,m,v,b,x,w,S,_,M,D){let E=x/_,P=w/M,U=x/2,L=w/2,F=S/2,X=_+1,rt=M+1,Z=0,ot=0,j=new N;for(let gt=0;gt<rt;gt++){let V=gt*P-L;for(let Ot=0;Ot<X;Ot++){let zt=Ot*E-U;j[y]=zt*v,j[d]=V*b,j[m]=F,c.push(j.x,j.y,j.z),j[y]=0,j[d]=0,j[m]=S>0?1:-1,h.push(j.x,j.y,j.z),f.push(Ot/_),f.push(1-gt/M),Z+=1}}for(let gt=0;gt<M;gt++)for(let V=0;V<_;V++){let Ot=u+V+X*gt,zt=u+V+X*(gt+1),at=u+(V+1)+X*(gt+1),it=u+(V+1)+X*gt;l.push(Ot,zt,it),l.push(zt,at,it),ot+=6}a.addGroup(p,ot,D),p+=ot,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hr=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,y=[],d=n/2,m=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(p,2));function v(){let x=new N,w=new N,S=0,_=(e-t)/n;for(let M=0;M<=r;M++){let D=[],E=M/r,P=E*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,F=L*l+a,X=Math.sin(F),rt=Math.cos(F);w.x=P*X,w.y=-E*n+d,w.z=P*rt,f.push(w.x,w.y,w.z),x.set(X,_,rt).normalize(),u.push(x.x,x.y,x.z),p.push(L,1-E),D.push(g++)}y.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let E=y[D][M],P=y[D+1][M],U=y[D+1][M+1],L=y[D][M+1];(t>0||D!==0)&&(h.push(E,P,L),S+=3),(e>0||D!==r-1)&&(h.push(P,U,L),S+=3)}c.addGroup(m,S,0),m+=S}function b(x){let w=g,S=new _t,_=new N,M=0,D=x===!0?t:e,E=x===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,d*E,0),u.push(0,E,0),p.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let F=U/s*l+a,X=Math.cos(F),rt=Math.sin(F);_.x=D*rt,_.y=d*E,_.z=D*X,f.push(_.x,_.y,_.z),u.push(0,E,0),S.x=X*.5+.5,S.y=rt*.5*E+.5,p.push(S.x,S.y),g++}for(let U=0;U<s;U++){let L=w+U,F=P+U;x===!0?h.push(F,F+1,L):h.push(F+1,F,L),M+=3}c.addGroup(m,M,x===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Li=class i extends Hr{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Go=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new N,x=new N,w=new N;for(let S=0;S<e.length;S+=3)p(e[S+0],b),p(e[S+1],x),p(e[S+2],w),l(b,x,w,v)}function l(v,b,x,w){let S=w+1,_=[];for(let M=0;M<=S;M++){_[M]=[];let D=v.clone().lerp(x,M/S),E=b.clone().lerp(x,M/S),P=S-M;for(let U=0;U<=P;U++)U===0&&M===S?_[M][U]=D:_[M][U]=D.clone().lerp(E,U/P)}for(let M=0;M<S;M++)for(let D=0;D<2*(S-M)-1;D++){let E=Math.floor(D/2);D%2===0?(u(_[M][E+1]),u(_[M+1][E]),u(_[M][E])):(u(_[M][E+1]),u(_[M+1][E+1]),u(_[M+1][E]))}}function c(v){let b=new N;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(v),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){let v=new N;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let x=d(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;o.push(x,1-w)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],x=o[v+2],w=o[v+4],S=Math.max(b,x,w),_=Math.min(b,x,w);S>.9&&_<.1&&(b<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,b){let x=v*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function g(){let v=new N,b=new N,x=new N,w=new N,S=new _t,_=new _t,M=new _t;for(let D=0,E=0;D<r.length;D+=9,E+=6){v.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),x.set(r[D+6],r[D+7],r[D+8]),S.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),M.set(o[E+4],o[E+5]),w.copy(v).add(b).add(x).divideScalar(3);let P=d(w);y(S,E+0,v,P),y(_,E+2,b,P),y(M,E+4,x,P)}}function y(v,b,x,w){w<0&&v.x===1&&(o[b]=v.x-1),x.x===0&&x.z===0&&(o[b]=w/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new be;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(_e(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends Vr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Yf=new N,Zf=new N,Ah=new xu,Eh=new xu,Ch=new xu,Bs=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Zf.subVectors(s[0],s[1]).add(s[0]),c=Zf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),Ah.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,d),Eh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,d),Ch.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,d)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Eh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ch.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ah.calc(l),Eh.calc(l),Ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function pg(i,t){let e=1-i;return e*e*t}function mg(i,t){return 2*(1-i)*i*t}function gg(i,t){return i*i*t}function wo(i,t,e,n){return pg(i,t)+mg(i,e)+gg(i,n)}function xg(i,t){let e=1-i;return e*e*e*t}function _g(i,t){let e=1-i;return 3*e*e*i*t}function yg(i,t){return 3*(1-i)*i*i*t}function vg(i,t){return i*i*i*t}function To(i,t,e,n,s){return xg(i,t)+_g(i,e)+yg(i,n)+vg(i,s)}var Ho=class extends Yn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends Yn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y),To(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends Yn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Yn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Yn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y),wo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Kf(a,l.x,c.x,h.x,f.x),Kf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Bs,CubicBezierCurve:Ho,CubicBezierCurve3:Nl,EllipseCurve:Vr,LineCurve:Vo,LineCurve3:Ul,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:Xo,SplineCurve:qo}),Ol=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yo=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vo(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wo(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ho(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Vr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mi=class extends Yo{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}};function Mg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ag(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Zo(r,o,e,a,l,c,0),o}function qd(i,t,e,n,s){let r;if(s===Og(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jf(o/n|0,i[o],i[o+1],r);return r&&Wr(r,r.next)&&(Jo(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||$e(e.prev,e,e.next)===0)){if(Jo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ig(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sg(i,n,s,r):bg(i)){t.push(l.i,i.i,c.i),Jo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wg(ks(i),t),Zo(i,t,e,n,s,r,2)):o===2&&Tg(i,t,e,n,s,r):Zo(ks(i),t,e,n,s,r,1);break}}}function bg(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&Mo(s,a,r,l,o,c,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sg(i,t,e,n){let s=i.prev,r=i,o=i.next;if($e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),g=Math.min(h,f,u),y=Math.max(a,l,c),d=Math.max(h,f,u),m=Nh(p,g,t,e,n),v=Nh(y,d,t,e,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=m&&x&&x.z<=v;){if(b.x>=p&&b.x<=y&&b.y>=g&&b.y<=d&&b!==s&&b!==o&&Mo(a,h,l,f,c,u,b.x,b.y)&&$e(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=p&&x.x<=y&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&Mo(a,h,l,f,c,u,x.x,x.y)&&$e(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=m;){if(b.x>=p&&b.x<=y&&b.y>=g&&b.y<=d&&b!==s&&b!==o&&Mo(a,h,l,f,c,u,b.x,b.y)&&$e(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&Mo(a,h,l,f,c,u,x.x,x.y)&&$e(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wr(n,s)&&Zd(n,e,e.next,s)&&Ko(n,s)&&Ko(s,n)&&(t.push(n.i,e.i,s.i),Jo(e),Jo(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function Tg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ng(o,a)){let l=Kd(o,a);o=ks(o,o.next),l=ks(l,l.next),Zo(o,t,e,n,s,r,0),Zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ag(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=qd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dg(c))}s.sort(Eg);for(let r=0;r<s.length;r++)e=Cg(s[r],e);return e}function Eg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Cg(i,t){let e=Rg(i,t);if(!e)return t;let n=Kd(e,i);return ks(n,n.next),ks(e,e.next)}function Rg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Wr(i,e))return e;do{if(Wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ko(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Pg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Pg(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function Ig(i,t,e,n){let s=i;do s.z===0&&(s.z=Nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lg(s)}function Lg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Mo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Yd(i,t,e,n,s,r,o,a)}function Ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ug(i,t)&&(Ko(i,t)&&Ko(t,i)&&Fg(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Wr(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function Zd(i,t,e,n){let s=ul($e(i,t,e)),r=ul($e(i,t,n)),o=ul($e(e,n,i)),a=ul($e(e,n,t));return!!(s!==r&&o!==a||s===0&&hl(i,e,t)||r===0&&hl(i,n,t)||o===0&&hl(e,i,n)||a===0&&hl(e,t,n))}function hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ul(i){return i>0?1:i<0?-1:0}function Ug(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ko(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function Fg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kd(i,t){let e=Uh(i.i,i.x,i.y),n=Uh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jf(i,t,e,n){let s=Uh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Og(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fh=class{static triangulate(t,e,n=2){return Mg(t,e,n)}},Ri=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jf(t),$f(n,t);let o=t.length;e.forEach(jf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$f(n,e[l]);let a=Fh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $f(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xr=class i extends Ie{constructor(t=new Mi([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Bg,b,x=!1,w,S,_,M;if(m){b=m.getSpacedPoints(h),x=!0,u=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,nt),S=new N,_=new N,M=new N}u||(d=0,p=0,g=0,y=0);let D=a.extractPoints(c),E=D.shape,P=D.holes;if(!Ri.isClockWise(E)){E=E.reverse();for(let nt=0,mt=P.length;nt<mt;nt++){let tt=P[nt];Ri.isClockWise(tt)&&(P[nt]=tt.reverse())}}function L(nt){let tt=10000000000000001e-36,St=nt[0];for(let Mt=1;Mt<=nt.length;Mt++){let Jt=Mt%nt.length,B=nt[Jt],Kt=B.x-St.x,Wt=B.y-St.y,re=Kt*Kt+Wt*Wt,k=Math.max(Math.abs(B.x),Math.abs(B.y),Math.abs(St.x),Math.abs(St.y)),Ae=tt*k*k;if(re<=Ae){nt.splice(Jt,1),Mt--;continue}St=B}}L(E),P.forEach(L);let F=P.length,X=E;for(let nt=0;nt<F;nt++){let mt=P[nt];E=E.concat(mt)}function rt(nt,mt,tt){return mt||ce("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,tt)}let Z=E.length;function ot(nt,mt,tt){let St,Mt,Jt,B=nt.x-mt.x,Kt=nt.y-mt.y,Wt=tt.x-nt.x,re=tt.y-nt.y,k=B*B+Kt*Kt,Ae=B*re-Kt*Wt;if(Math.abs(Ae)>Number.EPSILON){let pe=Math.sqrt(k),Ee=Math.sqrt(Wt*Wt+re*re),Bt=mt.x-Kt/pe,Pe=mt.y+B/pe,Qt=tt.x-re/Ee,ae=tt.y+Wt/Ee,C=((Qt-Bt)*re-(ae-Pe)*Wt)/(B*re-Kt*Wt);St=Bt+B*C-nt.x,Mt=Pe+Kt*C-nt.y;let T=St*St+Mt*Mt;if(T<=2)return new _t(St,Mt);Jt=Math.sqrt(T/2)}else{let pe=!1;B>Number.EPSILON?Wt>Number.EPSILON&&(pe=!0):B<-Number.EPSILON?Wt<-Number.EPSILON&&(pe=!0):Math.sign(Kt)===Math.sign(re)&&(pe=!0),pe?(St=-Kt,Mt=B,Jt=Math.sqrt(k)):(St=B,Mt=Kt,Jt=Math.sqrt(k/2))}return new _t(St/Jt,Mt/Jt)}let j=[];for(let nt=0,mt=X.length,tt=mt-1,St=nt+1;nt<mt;nt++,tt++,St++)tt===mt&&(tt=0),St===mt&&(St=0),j[nt]=ot(X[nt],X[tt],X[St]);let gt=[],V,Ot=j.concat();for(let nt=0,mt=F;nt<mt;nt++){let tt=P[nt];V=[];for(let St=0,Mt=tt.length,Jt=Mt-1,B=St+1;St<Mt;St++,Jt++,B++)Jt===Mt&&(Jt=0),B===Mt&&(B=0),V[St]=ot(tt[St],tt[Jt],tt[B]);gt.push(V),Ot=Ot.concat(V)}let zt;if(d===0)zt=Ri.triangulateShape(X,P);else{let nt=[],mt=[];for(let tt=0;tt<d;tt++){let St=tt/d,Mt=p*Math.cos(St*Math.PI/2),Jt=g*Math.sin(St*Math.PI/2)+y;for(let B=0,Kt=X.length;B<Kt;B++){let Wt=rt(X[B],j[B],Jt);vt(Wt.x,Wt.y,-Mt),St===0&&nt.push(Wt)}for(let B=0,Kt=F;B<Kt;B++){let Wt=P[B];V=gt[B];let re=[];for(let k=0,Ae=Wt.length;k<Ae;k++){let pe=rt(Wt[k],V[k],Jt);vt(pe.x,pe.y,-Mt),St===0&&re.push(pe)}St===0&&mt.push(re)}}zt=Ri.triangulateShape(nt,mt)}let at=zt.length,it=g+y;for(let nt=0;nt<Z;nt++){let mt=u?rt(E[nt],Ot[nt],it):E[nt];x?(_.copy(w.normals[0]).multiplyScalar(mt.x),S.copy(w.binormals[0]).multiplyScalar(mt.y),M.copy(b[0]).add(_).add(S),vt(M.x,M.y,M.z)):vt(mt.x,mt.y,0)}for(let nt=1;nt<=h;nt++)for(let mt=0;mt<Z;mt++){let tt=u?rt(E[mt],Ot[mt],it):E[mt];x?(_.copy(w.normals[nt]).multiplyScalar(tt.x),S.copy(w.binormals[nt]).multiplyScalar(tt.y),M.copy(b[nt]).add(_).add(S),vt(M.x,M.y,M.z)):vt(tt.x,tt.y,f/h*nt)}for(let nt=d-1;nt>=0;nt--){let mt=nt/d,tt=p*Math.cos(mt*Math.PI/2),St=g*Math.sin(mt*Math.PI/2)+y;for(let Mt=0,Jt=X.length;Mt<Jt;Mt++){let B=rt(X[Mt],j[Mt],St);vt(B.x,B.y,f+tt)}for(let Mt=0,Jt=P.length;Mt<Jt;Mt++){let B=P[Mt];V=gt[Mt];for(let Kt=0,Wt=B.length;Kt<Wt;Kt++){let re=rt(B[Kt],V[Kt],St);x?vt(re.x,re.y+b[h-1].y,b[h-1].x+tt):vt(re.x,re.y,f+tt)}}}ft(),bt();function ft(){let nt=s.length/3;if(u){let mt=0,tt=Z*mt;for(let St=0;St<at;St++){let Mt=zt[St];qt(Mt[2]+tt,Mt[1]+tt,Mt[0]+tt)}mt=h+d*2,tt=Z*mt;for(let St=0;St<at;St++){let Mt=zt[St];qt(Mt[0]+tt,Mt[1]+tt,Mt[2]+tt)}}else{for(let mt=0;mt<at;mt++){let tt=zt[mt];qt(tt[2],tt[1],tt[0])}for(let mt=0;mt<at;mt++){let tt=zt[mt];qt(tt[0]+Z*h,tt[1]+Z*h,tt[2]+Z*h)}}n.addGroup(nt,s.length/3-nt,0)}function bt(){let nt=s.length/3,mt=0;ht(X,mt),mt+=X.length;for(let tt=0,St=P.length;tt<St;tt++){let Mt=P[tt];ht(Mt,mt),mt+=Mt.length}n.addGroup(nt,s.length/3-nt,1)}function ht(nt,mt){let tt=nt.length;for(;--tt>=0;){let St=tt,Mt=tt-1;Mt<0&&(Mt=nt.length-1);for(let Jt=0,B=h+d*2;Jt<B;Jt++){let Kt=Z*Jt,Wt=Z*(Jt+1),re=mt+St+Kt,k=mt+Mt+Kt,Ae=mt+Mt+Wt,pe=mt+St+Wt;yt(re,k,Ae,pe)}}}function vt(nt,mt,tt){l.push(nt),l.push(mt),l.push(tt)}function qt(nt,mt,tt){Ft(nt),Ft(mt),Ft(tt);let St=s.length/3,Mt=v.generateTopUV(n,s,St-3,St-2,St-1);Vt(Mt[0]),Vt(Mt[1]),Vt(Mt[2])}function yt(nt,mt,tt,St){Ft(nt),Ft(mt),Ft(St),Ft(mt),Ft(tt),Ft(St);let Mt=s.length/3,Jt=v.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);Vt(Jt[0]),Vt(Jt[1]),Vt(Jt[3]),Vt(Jt[1]),Vt(Jt[2]),Vt(Jt[3])}function Ft(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Vt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,t.options)}},Bg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],y=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-f),new _t(u,1-g),new _t(y,1-m)]:[new _t(a,1-l),new _t(h,1-f),new _t(p,1-g),new _t(d,1-m)]}};function kg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zs=class i extends Go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},jo=class i extends Ie{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new N,u=new _t,p=new N,g=new N,y=new N,d=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-d,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let v=0;v<=e;v++){let b=n+v*h*s,x=Math.sin(b),w=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*x,f.y=t[S].y,f.z=t[S].x*w,o.push(f.x,f.y,f.z),u.x=v/e,u.y=S/(t.length-1),a.push(u.x,u.y);let _=l[3*S+0]*x,M=l[3*S+1],D=l[3*S+0]*w;c.push(_,M,D)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let x=b+v*t.length,w=x,S=x+t.length,_=x+t.length+1,M=x+1;r.push(w,S,M),r.push(_,M,S)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Gs=class i extends Go{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},pn=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],g=[],y=[],d=[];for(let m=0;m<h;m++){let v=m*u-o;for(let b=0;b<c;b++){let x=b*f-r;g.push(x,-v,0),y.push(0,0,1),d.push(b/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let b=v+c*m,x=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;p.push(b,x,S),p.push(x,w,S)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hs=class i extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new N,g=new _t;for(let y=0;y<=s;y++){for(let d=0;d<=n;d++){let m=r+d/n*o;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let y=0;y<s;y++){let d=y*(n+1);for(let m=0;m<n;m++){let v=m+d,b=v,x=v+n+1,w=v+n+2,S=v+1;a.push(b,x,S),a.push(x,w,S)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gs=class i extends Ie{constructor(t=new Mi([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;Ri.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=g.length;d<m;d++){let v=g[d];Ri.isClockWise(v)===!0&&(g[d]=v.reverse())}let y=Ri.triangulateShape(p,g);for(let d=0,m=g.length;d<m;d++){let v=g[d];p=p.concat(v)}for(let d=0,m=p.length;d<m;d++){let v=p[d];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let d=0,m=y.length;d<m;d++){let v=y[d],b=v[0]+f,x=v[1]+f,w=v[2]+f;n.push(b,x,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function zg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ts=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,u=new N,p=[],g=[],y=[],d=[];for(let m=0;m<=n;m++){let v=[],b=m/n,x=o+b*a,w=t*Math.cos(x),S=Math.sqrt(t*t-w*w),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let D=M/e,E=s+D*r;f.x=-S*Math.cos(E),f.y=w,f.z=S*Math.sin(E),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),d.push(D+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let b=h[m][v+1],x=h[m][v],w=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&p.push(b,x,S),(m!==n-1||l<Math.PI)&&p.push(x,w,S)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $o=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,p=new N,g=new N;for(let y=0;y<=n;y++){let d=o+y/n*a;for(let m=0;m<=s;m++){let v=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(v),p.y=(t+e*Math.cos(d))*Math.sin(v),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let d=1;d<=s;d++){let m=(s+1)*y+d-1,v=(s+1)*(y-1)+d-1,b=(s+1)*(y-1)+d,x=(s+1)*y+d;l.push(m,v,x),l.push(v,b,x)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Qo=class i extends Ie{constructor(t=new Xo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new _t,h=new N,f=[],u=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(p,2));function y(){for(let b=0;b<e;b++)d(b);d(r===!1?e:0),v(),m()}function d(b){h=t.getPointAt(b/e,h);let x=o.normals[b],w=o.binormals[b];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,M=Math.sin(_),D=-Math.cos(_);l.x=D*x.x+M*w.x,l.y=D*x.y+M*w.y,l.z=D*x.z+M*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let x=1;x<=s;x++){let w=(s+1)*(b-1)+(x-1),S=(s+1)*b+(x-1),_=(s+1)*b+x,M=(s+1)*(b-1)+x;g.push(w,S,M),g.push(S,_,M)}}function v(){for(let b=0;b<=e;b++)for(let x=0;x<=s;x++)c.x=b/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ta=class extends ai{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qf(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function Qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Jd={clone:js,merge:Rn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bl=class extends Di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bi=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},es=class extends bi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Us('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Us('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ea=class extends ai{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new jt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var kl=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zl=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,a=2*e-n;break;case Dh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:o=t,l=2*n-e;break;case Dh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,d=y*g,m=-u*d+2*u*y-u*g,v=(1+u)*d+(-1.5-2*u)*y+(-.5+u)*g+1,b=(-1-p)*d+(1.5+p)*y+.5*g,x=p*d-p*y;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+v*o[c+w]+b*o[l+w]+x*o[f+w];return r}},Hl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Vl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),y=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*y+o[l+d]*g;return r}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let y=o[c+g],d=o[l+g],m=p*u+g*2,v=f[m],b=f[m+1],x=t*u+g*2,w=h[x],S=h[x+1],_=Xg(n,e,v,w,s);r[g]=jd(_,y,b,S,d)}return r}};function jd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Wg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Xg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=jd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fl(t.settings)&&(n.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fl(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fl(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Pm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Tl;var _s=class extends Zn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ao;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="color";var ql=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="number";var Yl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},na=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Zn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Ao;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$d=new Kl,Jl=class{constructor(t){this.manager=t!==void 0?t:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vs=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rh=new be,nd=new N,id=new N,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(nd),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new N,pl=new fn,Ei=new N,sa=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,pl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(dl,pl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new N,sd=new _t,rd=new _t,Cn=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,sd,rd),e.subVectors(rd,sd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Oh=class extends ia{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},ra=class extends qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ns=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends ia{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Er=-90,Cr=1,Yr=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Er,Cr,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Er,Cr,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Er,Cr,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Er,Cr,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Er,Cr,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Er,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jl=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",qg=new RegExp("["+yu+"]","g"),vu="[^"+yu+"]",Yg="[^"+yu.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",vu),Kg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),$g=new RegExp("^"+Zg+Kg+Jg+jg+"$"),Qg=["material","materials","bones","map"],kh=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=kh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w1=new Float32Array(1);var od=new be,Ws=class{constructor(t,e,n=0,s=1/0){this.ray=new Pi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return od.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(od),this}intersectObject(t,e=!0,n=[]){return zh(t,this,n,e),n.sort(ad),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)zh(t[s],this,n,e);return n.sort(ad),n}};function ad(i,t){return i.distance-t.distance}function zh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zh(r[o],t,e,!0)}}var Zr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Au=class Au{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Au.prototype.isMatrix2=!0;var Gh=Au;var oa=class extends xi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Mu(i,t,e,n){let s=t0(n);switch(e){case ru:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case ws:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case dc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:case da:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pa:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(i){switch(i){case zn:case eu:return{byteLength:1,components:1};case Qr:case nu:case Kn:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Si:case ec:case li:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function r0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let y=f[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,y0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,v0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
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
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,P0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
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
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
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
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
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
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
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
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ix=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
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
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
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
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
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
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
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
}`,f_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,d_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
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
}`,p_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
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
}`,b_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,w_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,A_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,E_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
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
}`,C_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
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
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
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
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,P_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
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
}`,L_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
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
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,B_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ye={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:y0,bumpmap_pars_fragment:v0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:E0,color_vertex:C0,common:R0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:k0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:j0,envmap_vertex:G0,fog_vertex:H0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:K0,lights_pars_begin:J0,lights_toon_fragment:$0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tx,lights_phong_pars_fragment:ex,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,lightprobes_pars_fragment:ax,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:xx,morphinstance_vertex:_x,morphcolor_vertex:yx,morphnormal_vertex:vx,morphtarget_pars_vertex:Mx,morphtarget_vertex:bx,normal_fragment_begin:Sx,normal_fragment_maps:wx,normal_pars_fragment:Tx,normal_pars_vertex:Ax,normal_vertex:Ex,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Nx,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Hx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:Kx,specularmap_pars_fragment:Jx,tonemapping_fragment:jx,tonemapping_pars_fragment:$x,transmission_fragment:Qx,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distance_vert:d_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:x_,linedashed_frag:__,meshbasic_vert:y_,meshbasic_frag:v_,meshlambert_vert:M_,meshlambert_frag:b_,meshmatcap_vert:S_,meshmatcap_frag:w_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:E_,meshphong_frag:C_,meshphysical_vert:R_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},Xt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Fi={basic:{uniforms:Rn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Rn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Rn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Rn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Rn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Rn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Rn([Xt.points,Xt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Rn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Rn([Xt.common,Xt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Rn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Rn([Xt.sprite,Xt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Rn([Xt.common,Xt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Rn([Xt.lights,Xt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Fi.physical={uniforms:Rn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var kc={r:0,b:0,g:0},k_=new be,Mp=new de;Mp.set(-1,0,0,0,1,0,0,0,1);function z_(i,t,e,n,s,r){let o=new jt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let x=v.backgroundBlurriness>0;b=t.get(b,x)}return b}function g(v){let b=!1,x=p(v);x===null?d(o,a):x&&x.isColor&&(d(x,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,b){let x=p(b);x&&x.isCubeTexture?(c===void 0&&(c=new He(new Ii(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:js(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=we.getTransfer(x.colorSpace)!==Fe,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new He(new pn(2,2),new Di({name:"BackgroundMaterial",uniforms:js(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=we.getTransfer(x.colorSpace)!==Fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,b){v.getRGB(kc,_u(i)),e.buffers.color.setClear(kc.r,kc.g,kc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,d(o,a)},render:g,addToRenderList:y,dispose:m}}function G_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(P,U,L,F,X){let rt=!1,Z=f(P,F,L,U);r!==Z&&(r=Z,c(r.object)),rt=p(P,F,L,X),rt&&g(P,F,L,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,x(P,U,L,F),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,U,L,F){let X=F.wireframe===!0,rt=n[U.id];rt===void 0&&(rt={},n[U.id]=rt);let Z=P.isInstancedMesh===!0?P.id:0,ot=rt[Z];ot===void 0&&(ot={},rt[Z]=ot);let j=ot[L.id];j===void 0&&(j={},ot[L.id]=j);let gt=j[X];return gt===void 0&&(gt=u(l()),j[X]=gt),gt}function u(P){let U=[],L=[],F=[];for(let X=0;X<e;X++)U[X]=0,L[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:F,object:P,attributes:{},index:null}}function p(P,U,L,F){let X=r.attributes,rt=U.attributes,Z=0,ot=L.getAttributes();for(let j in ot)if(ot[j].location>=0){let V=X[j],Ot=rt[j];if(Ot===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(Ot=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(Ot=P.instanceColor)),V===void 0||V.attribute!==Ot||Ot&&V.data!==Ot.data)return!0;Z++}return r.attributesNum!==Z||r.index!==F}function g(P,U,L,F){let X={},rt=U.attributes,Z=0,ot=L.getAttributes();for(let j in ot)if(ot[j].location>=0){let V=rt[j];V===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(V=P.instanceColor));let Ot={};Ot.attribute=V,V&&V.data&&(Ot.data=V.data),X[j]=Ot,Z++}r.attributes=X,r.attributesNum=Z,r.index=F}function y(){let P=r.newAttributes;for(let U=0,L=P.length;U<L;U++)P[U]=0}function d(P){m(P,0)}function m(P,U){let L=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;L[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),X[P]!==U&&(i.vertexAttribDivisor(P,U),X[P]=U)}function v(){let P=r.newAttributes,U=r.enabledAttributes;for(let L=0,F=U.length;L<F;L++)U[L]!==P[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function b(P,U,L,F,X,rt,Z){Z===!0?i.vertexAttribIPointer(P,U,L,X,rt):i.vertexAttribPointer(P,U,L,F,X,rt)}function x(P,U,L,F){y();let X=F.attributes,rt=L.getAttributes(),Z=U.defaultAttributeValues;for(let ot in rt){let j=rt[ot];if(j.location>=0){let gt=X[ot];if(gt===void 0&&(ot==="instanceMatrix"&&P.instanceMatrix&&(gt=P.instanceMatrix),ot==="instanceColor"&&P.instanceColor&&(gt=P.instanceColor)),gt!==void 0){let V=gt.normalized,Ot=gt.itemSize,zt=t.get(gt);if(zt===void 0)continue;let at=zt.buffer,it=zt.type,ft=zt.bytesPerElement,bt=it===i.INT||it===i.UNSIGNED_INT||gt.gpuType===ec;if(gt.isInterleavedBufferAttribute){let ht=gt.data,vt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,qt=gt.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let yt=0;yt<j.locationSize;yt++)m(j.location+yt,ht.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let yt=0;yt<j.locationSize;yt++)d(j.location+yt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let yt=0;yt<j.locationSize;yt++)b(j.location+yt,Ot/j.locationSize,it,V,vt*ft,(qt+Ot/j.locationSize*yt)*ft,bt)}else{if(gt.isInstancedBufferAttribute){for(let ht=0;ht<j.locationSize;ht++)m(j.location+ht,gt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ht=0;ht<j.locationSize;ht++)d(j.location+ht);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ht=0;ht<j.locationSize;ht++)b(j.location+ht,Ot/j.locationSize,it,V,Ot*ft,Ot/j.locationSize*ht*ft,bt)}}else if(Z!==void 0){let V=Z[ot];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(j.location,V);break;case 3:i.vertexAttrib3fv(j.location,V);break;case 4:i.vertexAttrib4fv(j.location,V);break;default:i.vertexAttrib1fv(j.location,V)}}}}v()}function w(){D();for(let P in n){let U=n[P];for(let L in U){let F=U[L];for(let X in F){let rt=F[X];for(let Z in rt)h(rt[Z].object),delete rt[Z];delete F[X]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let L in U){let F=U[L];for(let X in F){let rt=F[X];for(let Z in rt)h(rt[Z].object),delete rt[Z];delete F[X]}}delete n[P.id]}function _(P){for(let U in n){let L=n[U];for(let F in L){let X=L[F];if(X[P.id]===void 0)continue;let rt=X[P.id];for(let Z in rt)h(rt[Z].object),delete rt[Z];delete X[P.id]}}}function M(P){for(let U in n){let L=n[U],F=P.isInstancedMesh===!0?P.id:0,X=L[F];if(X!==void 0){for(let rt in X){let Z=X[rt];for(let ot in Z)h(Z[ot].object),delete Z[ot];delete X[rt]}delete L[F],Object.keys(L).length===0&&delete n[U]}}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:d,disableUnusedAttributes:v}}function H_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function V_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==zn&&_!==li&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:x,maxSamples:w,samples:S}}function W_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ln,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,y=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let v=r?0:n,b=v*4,x=m.clippingState||null;l.value=x,x=h(g,u,b,p);for(let w=0;w!==b;++w)x[w]=e[w];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let y=f!==null?f.length:0,d=null;if(y!==0){if(d=l.value,g!==!0||d===null){let m=p+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let b=0,x=p;b!==y;++b,x+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(d,x),d[x+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,d}}var _a=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:qs});r.uniforms.tEquirect.value=e;let o=new He(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=Nn),new Yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qd=256,X_=3,q_=20,bp=256,Sp=16,Y_=3,Z_=new N,K_=new jt,eo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new He(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(K_));let d=new Yr(n,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qd,pu(t))}_fromTexture(t,e){t.mapping===Ks||t.mapping===jr?this._setSize(t.image.length===0?Qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tp(t,!1,!1),n=Math.log2(t)-X_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ks||t.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J_(),this._integrationMaterial=j_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Y_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(bp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function tp(i,t,e){return new _a(i,{minFilter:is,generateMipmaps:t,type:Kn,colorSpace:Eo,depthBuffer:e})}function va(i,t,e){return new Di({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:bn,blending:qs,depthTest:!1,depthWrite:!1})}function J_(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function j_(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $_(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ep(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function np(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===$r||p===Ql)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new _a(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===$r||p===Ql,y=p===Ks||p===jr;if(g||y){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new eo(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let v=u.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new eo(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,p){return p===$r?u.mapping=Ks:p===Ql&&(u.mapping=jr),u}function l(u){let p=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ty(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Us("WebGLRenderer: "+n+" extension not supported."),s}}}function ey(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let d in y)t.update(y[d],i.ARRAY_BUFFER)}function f(g){let y=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let v=y!==null?y.array.length:d.array.length/3-1,b=d.count>=65535?No:Do,x=new b(Math.ceil(v/3)*6,1),w=x.array;if(y!==null){let _=y.array;m=y.version;for(let M=0,D=0;M<v;M+=3){let E=_[M+0],P=_[M+1],U=_[M+2];w[D++]=E,w[D++]=P,w[D++]=P,w[D++]=U,w[D++]=U,w[D++]=E}}else{m=d.version;for(let _=0,M=0;_<v;_+=3){let D=_+0,E=_+1,P=_+2;w[M++]=D,w[M++]=E,w[M++]=E,w[M++]=P,w[M++]=P,w[M++]=D}}x.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,x)}function u(g){let y=r.get(g);if(y){let d=g.index;d!==null&&y.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function ny(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let y=0;for(let d=0;d<p;d++)y+=u[d];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sy(i,t,e){let n=new WeakMap,s=new Ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let x=a.attributes.position.count*b,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*w*4*f),_=new Io(S,x,w,f);_.type=li,_.needsUpdate=!0;let M=b*4;for(let E=0;E<f;E++){let P=d[E],U=m[E],L=v[E],F=x*w*4*E;for(let X=0;X<P.count;X++){let rt=X*M;p===!0&&(s.fromBufferAttribute(P,X),S[F+rt+0]=s.x,S[F+rt+1]=s.y,S[F+rt+2]=s.z,S[F+rt+3]=0),g===!0&&(s.fromBufferAttribute(U,X),S[F+rt+4]=s.x,S[F+rt+5]=s.y,S[F+rt+6]=s.z,S[F+rt+7]=0),y===!0&&(s.fromBufferAttribute(L,X),S[F+rt+8]=s.x,S[F+rt+9]=s.y,S[F+rt+10]=s.z,S[F+rt+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new _t(x,w)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ry(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var oy={[Zh]:"LINEAR_TONE_MAPPING",[Kh]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[aa]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function ay(i,t,e,n,s,r){let o=new qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ie;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let f=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,f),p=new ns(-1,1,1,-1,0,1),g=null,y=null,d=!1,m,v=null,b=[],x=!1;this.setSize=function(w,S){o.setSize(w,S),a!==null&&a.setSize(w,S),l!==null&&l.setSize(w,S);for(let _=0;_<b.length;_++){let M=b[_];M.setSize&&M.setSize(w,S)}},this.setEffects=function(w){b=w,x=b.length>0&&b[0].isRenderPass===!0;let S=o.width,_=o.height;b.length>0&&a===null&&(a=new qn(S,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new qn(S,_,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(D=>D.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Qi(S,_),r===!0&&(c.format=ss,c.type=Js)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let D=0;D<b.length;D++){let E=b[D];E.setSize&&E.setSize(S,_),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,S){if(d||w.toneMapping===Ni&&b.length===0)return!1;if(v=S,S!==null){let _=S.width,M=S.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return x===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Ni,!0},this.hasRenderPass=function(){return x},this.end=function(w,S){w.toneMapping=m,d=!0;let _=o,M=a;for(let D=0;D<b.length;D++){let E=b[D];E.enabled!==!1&&(E.render(w,M,_,S),E.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,f.defines={},we.getTransfer(g)===Fe&&(f.defines.SRGB_TRANSFER="");let D=oy[y];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(v),w.render(u,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var wp=new Un,Tp=new Qi(1,1),Ap=new ko(1),Ep=new Io,Cp=new Cl,Rp=new Oo,ip=[],sp=[],rp=new Float32Array(16),op=new Float32Array(9),ap=new Float32Array(4);function no(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gc(i,t){let e=sp[t];e===void 0&&(e=new Int32Array(t),sp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;ap.set(n),i.uniformMatrix2fv(this.addr,!1,ap),gn(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;op.set(n),i.uniformMatrix3fv(this.addr,!1,op),gn(e,n)}}function py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;rp.set(n),i.uniformMatrix4fv(this.addr,!1,rp),gn(e,n)}}function my(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function yy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function Hc(i){return i.version===0&&(i.compareFunction=cu,i.needsUpdate=!0),i}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hc(Tp):r=wp,e.setTexture2D(t||r,s)}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cp,s)}function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hc(Ap):r=Rp,e.setTextureCube(t||r,s)}function Ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ep,s)}function Ey(i){switch(i){case 5126:return ly;case 35664:return cy;case 35665:return hy;case 35666:return uy;case 35674:return fy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return _y;case 5125:return yy;case 36294:return vy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(i,t){i.uniform1fv(this.addr,t)}function Ry(i,t){let e=no(t,this.size,2);i.uniform2fv(this.addr,e)}function Py(i,t){let e=no(t,this.size,3);i.uniform3fv(this.addr,e)}function Iy(i,t){let e=no(t,this.size,4);i.uniform4fv(this.addr,e)}function Ly(i,t){let e=no(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dy(i,t){let e=no(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ny(i,t){let e=no(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Uy(i,t){i.uniform1iv(this.addr,t)}function Fy(i,t){i.uniform2iv(this.addr,t)}function Oy(i,t){i.uniform3iv(this.addr,t)}function By(i,t){i.uniform4iv(this.addr,t)}function ky(i,t){i.uniform1uiv(this.addr,t)}function zy(i,t){i.uniform2uiv(this.addr,t)}function Gy(i,t){i.uniform3uiv(this.addr,t)}function Hy(i,t){i.uniform4uiv(this.addr,t)}function Vy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hc(Tp):o=wp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Wy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cp,r[o])}function Xy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Hc(Ap):o=Rp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ep,r[o])}function Yy(i){switch(i){case 5126:return Cy;case 35664:return Ry;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Ny;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return By;case 5125:return ky;case 36294:return zy;case 36295:return Gy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}var Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ey(e.type)}},Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yy(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function lp(i,t){i.seq.push(t),i.map[t.id]=t}function Zy(i,t,e){let n=i.name,s=n.length;for(Eu.lastIndex=0;;){let r=Eu.exec(n),o=Eu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lp(e,c===void 0?new Ru(a,i,t):new Pu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Iu(a),lp(e,f)),e=f}}}var to=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ky=37297,Jy=0;function jy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hp=new de;function $y(i){we._getMatrix(hp,we.workingColorSpace,i);let t=`mat3( ${hp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Co:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+jy(i.getShaderSource(t),a)}else return r}function Qy(i,t){let e=$y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tv={[Zh]:"Linear",[Kh]:"Reinhard",[Jh]:"Cineon",[aa]:"ACESFilmic",[$h]:"AgX",[Qh]:"Neutral",[jh]:"Custom"};function ev(i,t){let e=tv[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new N;function nv(){we.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function sv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xa(i){return i!==""}function fp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(ov,av)}function av(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lu(e)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(i){return i.replace(lv,cv)}function cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hv={[Xs]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function uv(i){return hv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[jr]:"ENVMAP_MODE_REFRACTION"};function dv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pv={[Yh]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pv[i.combine]||"ENVMAP_BLENDING_NONE"}function gv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=uv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dv(e),f=mv(e),u=iv(e),p=sv(r),g=s.createProgram(),y,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xa).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xa).join(`
`),d.length>0&&(d+=`
`)):(y=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),d=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ni?ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=Lu(o),o=fp(o,e),o=dp(o,e),a=Lu(a),a=fp(a,e),a=dp(a,e),o=pp(o),a=pp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+y+o,b=m+d+a,x=cp(s,s.VERTEX_SHADER,v),w=cp(s,s.FRAGMENT_SHADER,b);s.attachShader(g,x),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(w)||"",F=P.trim(),X=U.trim(),rt=L.trim(),Z=!0,ot=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,w);else{let j=up(s,x,"vertex"),gt=up(s,w,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+j+`
`+gt)}else F!==""?oe("WebGLProgram: Program Info Log:",F):(X===""||rt==="")&&(ot=!1);ot&&(E.diagnostics={runnable:Z,programLog:F,vertexShader:{log:X,prefix:y},fragmentShader:{log:rt,prefix:d}})}s.deleteShader(x),s.deleteShader(w),_=new to(s,g),M=rv(s,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Ky)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}var xv=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nu(t),e.set(t,n)),n}},Nu=class{constructor(t){this.id=xv++,this.code=t,this.usedTimes=0}};function _v(i){return i===ws||i===da||i===pa}function yv(i,t,e,n,s,r){let o=new Fr,a=new Du,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,D,E,P,U){let L=E.fog,F=P.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,rt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=t.get(_.envMap||X,rt),ot=u[_.type],j=n.precision;_.precision!==null&&(j=n.getMaxPrecision(_.precision),j!==_.precision&&oe("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,V=gt!==void 0?gt.length:0,Ot=0;F.morphAttributes.position!==void 0&&(Ot=1),F.morphAttributes.normal!==void 0&&(Ot=2),F.morphAttributes.color!==void 0&&(Ot=3);let zt,at,it,ft;if(ot){let Gt=Fi[ot];zt=Gt.vertexShader,at=Gt.fragmentShader}else{zt=_.vertexShader,at=_.fragmentShader;let Gt=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,Gt,he),it=Gt.id,ft=he.id}let bt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),vt=P.isInstancedMesh===!0,qt=P.isBatchedMesh===!0,yt=!!_.map,Ft=!!_.matcap,Vt=!!Z,nt=Vt&&Z.isPMREMTexture===!0,mt=!!_.aoMap,tt=!!_.lightMap,St=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,Jt=!!_.displacementMap,B=!!_.emissiveMap,Kt=!!_.metalnessMap,Wt=!!_.roughnessMap,re=_.anisotropy>0,k=_.clearcoat>0,Ae=_.diffuseRoughness>0,pe=_.dispersion>0,Ee=_.retroreflectivity>0,Bt=_.iridescence>0,Pe=_.sheen>0,Qt=_.transmission>0,ae=re&&!!_.anisotropyMap,C=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,q=k&&!!_.clearcoatRoughnessMap,wt=Ae&&!!_.diffuseRoughnessMap,xt=Bt&&!!_.iridescenceMap,Nt=Bt&&!!_.iridescenceThicknessMap,At=Pe&&!!_.sheenColorMap,et=Pe&&!!_.sheenRoughnessMap,pt=!!_.specularMap,Lt=!!_.specularColorMap,O=!!_.specularIntensityMap,lt=Qt&&!!_.transmissionMap,ct=Qt&&!!_.thicknessMap,Pt=!!_.gradientMap,Tt=!!_.alphaMap,Rt=_.alphaTest>0,Yt=!!_.alphaHash,fe=!!_.extensions,Et=Ni;_.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Et=i.toneMapping);let $t=nt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,me={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:zt,fragmentShader:at,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:qt,batchingColor:qt&&P._colorsTexture!==null,instancing:vt,instancingColor:vt&&P.instanceColor!==null,instancingMorph:vt&&P.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:yt,matcap:Ft,envMap:Vt,envMapMode:Vt&&Z.mapping,envMapPMREM:nt,envMapMaxLod:nt?$t.length-1:null,envMapSize:nt?$t[0].width:null,aoMap:mt,lightMap:tt,bumpMap:St,normalMap:Mt,displacementMap:Jt,emissiveMap:B,normalMapObjectSpace:Mt&&_.normalMapType===Dd,normalMapTangentSpace:Mt&&_.normalMapType===ma,packedNormalMap:Mt&&_.normalMapType===ma&&_v(_.normalMap.format),metalnessMap:Kt,roughnessMap:Wt,anisotropy:re,anisotropyMap:ae,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Ae,diffuseRoughnessMap:wt,dispersion:pe,retroreflection:Ee,iridescence:Bt,iridescenceMap:xt,iridescenceThicknessMap:Nt,sheen:Pe,sheenColorMap:At,sheenRoughnessMap:et,specularMap:pt,specularColorMap:Lt,specularIntensityMap:O,transmission:Qt,transmissionMap:lt,thicknessMap:ct,gradientMap:Pt,opaque:_.transparent===!1&&_.blending===Jr&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Rt,alphaHash:Yt,combine:_.combine,mapUv:yt&&p(_.map.channel),aoMapUv:mt&&p(_.aoMap.channel),lightMapUv:tt&&p(_.lightMap.channel),bumpMapUv:St&&p(_.bumpMap.channel),normalMapUv:Mt&&p(_.normalMap.channel),displacementMapUv:Jt&&p(_.displacementMap.channel),emissiveMapUv:B&&p(_.emissiveMap.channel),metalnessMapUv:Kt&&p(_.metalnessMap.channel),roughnessMapUv:Wt&&p(_.roughnessMap.channel),anisotropyMapUv:ae&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(_.sheenRoughnessMap.channel),specularMapUv:pt&&p(_.specularMap.channel),specularColorMapUv:Lt&&p(_.specularColorMap.channel),specularIntensityMapUv:O&&p(_.specularIntensityMap.channel),transmissionMapUv:lt&&p(_.transmissionMap.channel),thicknessMapUv:ct&&p(_.thicknessMap.channel),alphaMapUv:Tt&&p(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Mt||re),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(yt||Tt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Ot,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:yt&&_.map.isVideoTexture===!0&&we.getTransfer(_.map.colorSpace)===Fe,decodeVideoTextureEmissive:B&&_.emissiveMap.isVideoTexture===!0&&we.getTransfer(_.emissiveMap.colorSpace)===Fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===dn,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:fe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&_.extensions.multiDraw===!0||qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)M.push(D),M.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(d(M,_),m(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function d(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let M=u[_.type],D;if(M){let E=Fi[M];D=Jd.clone(E.uniforms)}else D=_.uniforms;return D}function b(_,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new gv(i,M,_,s),c.push(D),h.set(M,D)),D}function x(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:S}}function vv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,y,d,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:d,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=d,v.group=m),t++,v}function l(u,p,g,y,d,m,v){v.reversedDepth===!0&&(d=-d);let b=a(u,p,g,y,d,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,p,g,y,d,m){let v=a(u,p,g,y,d,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||Mv),n.length>1&&n.sort(p||gp),s.length>1&&s.sort(p||gp)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function bv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new xp,i.set(n,[o])):s>=r.length?(o=new xp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new jt};break;case"SpotLight":e={position:new N,direction:new N,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tv=0;function Av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ev(i){let t=new Sv,e=wv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new be,o=new be;function a(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,g=0,y=0,d=0,m=0,v=0,b=0,x=0,w=0,S=0,_=0,M=0,D=0,E=0;c.sort(Av);for(let U=0,L=c.length;U<L;U++){let F=c[U],X=F.color,rt=F.intensity,Z=F.distance,ot=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ws?ot=F.shadow.map.texture:ot=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=X.r*rt,f+=X.g*rt,u+=X.b*rt;else if(F.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(F.sh.coefficients[j],rt);E++}else if(F.isSunLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let gt=F.shadow,V=e.get(F);V.shadowIntensity=gt.intensity,V.shadowBias=gt.bias,V.shadowNormalBias=gt.normalBias,V.shadowRadius=gt.radius,V.shadowMapSize.copy(gt.mapSize).multiply(gt.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=ot;let Ot=gt.getViewportCount();for(let zt=0;zt<Ot;zt++)n.sunShadowMatrix[y+zt]=gt.getMatrix(zt),n.sunShadowCascade[y+zt]=gt._cascadeData[zt];y+=Ot,g++}n.sun[p]=j,p++}else if(F.isDirectionalLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let gt=F.shadow,V=e.get(F);V.shadowIntensity=gt.intensity,V.shadowBias=gt.bias,V.shadowNormalBias=gt.normalBias,V.shadowRadius=gt.radius,V.shadowMapSize=gt.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=ot,n.directionalShadowMatrix[d]=F.shadow.matrix,w++}n.directional[d]=j,d++}else if(F.isSpotLight){let j=t.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(X).multiplyScalar(rt),j.distance=Z,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,n.spot[v]=j;let gt=F.shadow;if(F.map&&(n.spotLightMap[M]=F.map,M++,gt.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[v]=gt.matrix,F.castShadow){let V=e.get(F);V.shadowIntensity=gt.intensity,V.shadowBias=gt.bias,V.shadowNormalBias=gt.normalBias,V.shadowRadius=gt.radius,V.shadowMapSize=gt.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=ot,_++}v++}else if(F.isRectAreaLight){let j=t.get(F);j.color.copy(X).multiplyScalar(rt),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),n.rectArea[b]=j,b++}else if(F.isPointLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){let gt=F.shadow,V=e.get(F);V.shadowIntensity=gt.intensity,V.shadowBias=gt.bias,V.shadowNormalBias=gt.normalBias,V.shadowRadius=gt.radius,V.shadowMapSize=gt.mapSize,V.shadowCameraNear=gt.camera.near,V.shadowCameraFar=gt.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=ot,n.pointShadowMatrix[m]=F.shadow.matrix,S++}n.point[m]=j,m++}else if(F.isHemisphereLight){let j=t.get(F);j.skyColor.copy(F.color).multiplyScalar(rt),j.groundColor.copy(F.groundColor).multiplyScalar(rt),n.hemi[x]=j,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==d||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==b||P.hemiLength!==x||P.numSunShadows!==g||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=d,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=E,P.sunLength=p,P.directionalLength=d,P.pointLength=m,P.spotLength=v,P.rectAreaLength=b,P.hemiLength=x,P.numSunShadows=g,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=E,n.version=Tv++)}function l(c,h){let f=0,u=0,p=0,g=0,y=0,d=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let x=c[v];if(x.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(x.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:n}}function _p(i){let t=new Ev(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _p(i),t.set(s,[a])):r>=o.length?(a=new _p(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Iv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Lv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],yp=new be,ga=new N,Cu=new N;function Dv(i,t,e){let n=new ms,s=new _t,r=new _t,o=new Ke,a=new kl,l=new zl,c={},h=e.maxTextureSize,f={[Ss]:bn,[bn]:Ss,[dn]:dn},u=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Rv,fragmentShader:Pv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let m=this.type;this.render=function(S,_,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===hd&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let D=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(qs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(X=>X.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,X=S.length;F<X;F++){let rt=S[F],Z=rt.shadow;if(Z===void 0){oe("WebGLShadowMap:",rt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ot=Z.getFrameExtents();s.multiply(ot),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,Z.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=j,Z.map===null||L===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Kr){if(rt.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new qn(s.x,s.y,{format:ws,type:Kn,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),Z.map.texture.name=rt.name+".shadowMap",Z.map.depthTexture=new Qi(s.x,s.y,li),Z.map.depthTexture.name=rt.name+".shadowMapDepth",Z.map.depthTexture.format=ji,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=un,Z.map.depthTexture.magFilter=un}else rt.isPointLight?(Z.map=new _a(s.x),Z.map.depthTexture=new ko(s.x,Si)):(Z.map=new qn(s.x,s.y),Z.map.depthTexture=new Qi(s.x,s.y,Si)),Z.map.depthTexture.name=rt.name+".shadowMap",Z.map.depthTexture.format=ji,this.type===Xs?(Z.map.depthTexture.compareFunction=j?lu:au,Z.map.depthTexture.minFilter=Nn,Z.map.depthTexture.magFilter=Nn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=un,Z.map.depthTexture.magFilter=un);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let gt=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();rt.isPointLight!==!0&&Z.updateMatrices(rt,M);let V=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:M.layers;for(let Ot=0;Ot<gt;Ot++){let zt=Z.getCamera(Ot);if(rt.isPointLight){let at=Z.camera,it=Z.matrix,ft=rt.distance||at.far;ft!==at.far&&(at.far=ft,at.updateProjectionMatrix()),ga.setFromMatrixPosition(rt.matrixWorld),at.position.copy(ga),Cu.copy(at.position),Cu.add(Iv[Ot]),at.up.copy(Lv[Ot]),at.lookAt(Cu),at.updateMatrixWorld(),it.makeTranslation(-ga.x,-ga.y,-ga.z),yp.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(yp,at.coordinateSystem,at.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Ot),i.clear();else{Ot===0&&(i.setRenderTarget(Z.map),i.clear());let at=Z.getViewport(Ot);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),U.viewport(o)}n=Z.getFrustum(Ot),x(_,M,zt,rt,V,this.type)}Z.isPointLightShadow!==!0&&this.type===Kr&&v(Z,M),Z.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(D,E,P)};function v(S,_){let M=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new qn(s.x,s.y,{format:ws,type:Kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,M,p,y,null)}function b(S,_,M,D){let E=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=E.uuid,L=_.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let X=F[L];X===void 0&&(X=E.clone(),F[L]=X,_.addEventListener("dispose",w)),E=X}if(E.visible=_.visible,E.wireframe=_.wireframe,D===Kr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:f[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=M}return E}function x(S,_,M,D,E,P){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Kr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=t.update(S),X=S.material;if(Array.isArray(X)){let rt=F.groups;for(let Z=0,ot=rt.length;Z<ot;Z++){let j=rt[Z],gt=X[j.materialIndex];if(gt&&gt.visible){let V=b(S,gt,D,P);S.onBeforeShadow(i,S,_,M,F,V,j),i.renderBufferDirect(M,null,F,V,S,j),S.onAfterShadow(i,S,_,M,F,V,j)}}}else if(X.visible){let rt=b(S,X,D,P);S.onBeforeShadow(i,S,_,M,F,rt,null),i.renderBufferDirect(M,null,F,rt,S,null),S.onAfterShadow(i,S,_,M,F,rt,null)}}let L=S.children;for(let F=0,X=L.length;F<X;F++)x(L[F],_,M,D,E,P)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let D=c[M],E=S.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function Nv(i,t){function e(){let O=!1,lt=new Ke,ct=null,Pt=new Ke(0,0,0,0);return{setMask:function(Tt){ct!==Tt&&!O&&(i.colorMask(Tt,Tt,Tt,Tt),ct=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,Rt,Yt,fe,Et){Et===!0&&(Tt*=fe,Rt*=fe,Yt*=fe),lt.set(Tt,Rt,Yt,fe),Pt.equals(lt)===!1&&(i.clearColor(Tt,Rt,Yt,fe),Pt.copy(lt))},reset:function(){O=!1,ct=null,Pt.set(-1,0,0,0)}}}function n(){let O=!1,lt=!1,ct=null,Pt=null,Tt=null;return{setReversed:function(Rt){if(lt!==Rt){let Yt=t.get("EXT_clip_control");Rt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),lt=Rt;let fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return lt},setTest:function(Rt){Rt?ht(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Rt){ct!==Rt&&!O&&(i.depthMask(Rt),ct=Rt)},setFunc:function(Rt){if(lt&&(Rt=Vd[Rt]),Pt!==Rt){switch(Rt){case xl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Rt}},setLocked:function(Rt){O=Rt},setClear:function(Rt){Tt!==Rt&&(Tt=Rt,lt&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){O=!1,ct=null,Pt=null,Tt=null,lt=!1}}}function s(){let O=!1,lt=null,ct=null,Pt=null,Tt=null,Rt=null,Yt=null,fe=null,Et=null;return{setTest:function($t){O||($t?ht(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function($t){lt!==$t&&!O&&(i.stencilMask($t),lt=$t)},setFunc:function($t,me,Gt){(ct!==$t||Pt!==me||Tt!==Gt)&&(i.stencilFunc($t,me,Gt),ct=$t,Pt=me,Tt=Gt)},setOp:function($t,me,Gt){(Rt!==$t||Yt!==me||fe!==Gt)&&(i.stencilOp($t,me,Gt),Rt=$t,Yt=me,fe=Gt)},setLocked:function($t){O=$t},setClear:function($t){Et!==$t&&(i.clearStencil($t),Et=$t)},reset:function(){O=!1,lt=null,ct=null,Pt=null,Tt=null,Rt=null,Yt=null,fe=null,Et=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],y=null,d=!1,m=null,v=null,b=null,x=null,w=null,S=null,_=null,M=new jt(0,0,0),D=0,E=!1,P=null,U=null,L=null,F=null,X=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ot=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=ot>=2);let gt=null,V={},Ot=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),at=new Ke().fromArray(Ot),it=new Ke().fromArray(zt);function ft(O,lt,ct,Pt){let Tt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(O,Rt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<ct;Yt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(lt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Rt}let bt={};bt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Pr),St(!1),Mt(Hh),ht(i.CULL_FACE),mt(qs);function ht(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function vt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function qt(O,lt){return u[O]!==lt?(i.bindFramebuffer(O,lt),u[O]=lt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function yt(O,lt){let ct=g,Pt=!1;if(O){ct=p.get(lt),ct===void 0&&(ct=[],p.set(lt,ct));let Tt=O.textures;if(ct.length!==Tt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Yt=Tt.length;Rt<Yt;Rt++)ct[Rt]=i.COLOR_ATTACHMENT0+Rt;ct.length=Tt.length,Pt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(ct)}function Ft(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let Vt={[Zs]:i.FUNC_ADD,[fd]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};Vt[pd]=i.MIN,Vt[md]=i.MAX;let nt={[gd]:i.ZERO,[xd]:i.ONE,[_d]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[vd]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[qh]:i.ONE_MINUS_SRC_ALPHA,[Sd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(O,lt,ct,Pt,Tt,Rt,Yt,fe,Et,$t){if(O===qs){d===!0&&(vt(i.BLEND),d=!1);return}if(d===!1&&(ht(i.BLEND),d=!0),O!==ud){if(O!==m||$t!==E){if((v!==Zs||w!==Zs)&&(i.blendEquation(i.FUNC_ADD),v=Zs,w=Zs),$t)switch(O){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",O);break}else switch(O){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",O);break}b=null,x=null,S=null,_=null,M.set(0,0,0),D=0,m=O,E=$t}return}Tt=Tt||lt,Rt=Rt||ct,Yt=Yt||Pt,(lt!==v||Tt!==w)&&(i.blendEquationSeparate(Vt[lt],Vt[Tt]),v=lt,w=Tt),(ct!==b||Pt!==x||Rt!==S||Yt!==_)&&(i.blendFuncSeparate(nt[ct],nt[Pt],nt[Rt],nt[Yt]),b=ct,x=Pt,S=Rt,_=Yt),(fe.equals(M)===!1||Et!==D)&&(i.blendColor(fe.r,fe.g,fe.b,Et),M.copy(fe),D=Et),m=O,E=!1}function tt(O,lt){O.side===dn?vt(i.CULL_FACE):ht(i.CULL_FACE);let ct=O.side===bn;lt&&(ct=!ct),St(ct),O.blending===Jr&&O.transparent===!1?mt(qs):mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Pt=O.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),B(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function Mt(O){O!==ld?(ht(i.CULL_FACE),O!==U&&(O===Hh?i.cullFace(i.BACK):O===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),U=O}function Jt(O){O!==L&&(Z&&i.lineWidth(O),L=O)}function B(O,lt,ct){O?(ht(i.POLYGON_OFFSET_FILL),(F!==lt||X!==ct)&&(F=lt,X=ct,o.getReversed()&&(lt=-lt,ct=-ct),i.polygonOffset(lt,ct))):vt(i.POLYGON_OFFSET_FILL)}function Kt(O){O?ht(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Wt(O){O===void 0&&(O=i.TEXTURE0+rt-1),gt!==O&&(i.activeTexture(O),gt=O)}function re(O,lt,ct){ct===void 0&&(gt===null?ct=i.TEXTURE0+rt-1:ct=gt);let Pt=V[ct];Pt===void 0&&(Pt={type:void 0,texture:void 0},V[ct]=Pt),(Pt.type!==O||Pt.texture!==lt)&&(gt!==ct&&(i.activeTexture(ct),gt=ct),i.bindTexture(O,lt||bt[O]),Pt.type=O,Pt.texture=lt)}function k(){let O=V[gt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function ae(){try{i.texStorage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function C(){try{i.texStorage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function T(){try{i.texImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function q(){try{i.texImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function wt(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function xt(O,lt){f[O]!==lt&&(i.pixelStorei(O,lt),f[O]=lt)}function Nt(O){at.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),at.copy(O))}function At(O){it.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),it.copy(O))}function et(O,lt){let ct=c.get(lt);ct===void 0&&(ct=new WeakMap,c.set(lt,ct));let Pt=ct.get(O);Pt===void 0&&(Pt=i.getUniformBlockIndex(lt,O.name),i.uniformBlockBinding(lt,Pt,Pt),ct.set(O,Pt))}function pt(O,lt,ct){let Tt=c.get(lt).get(O);l[Tt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,ct),l[Tt]=ct)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},gt=null,V={},u={},l={},p=new WeakMap,g=[],y=null,d=!1,m=null,v=null,b=null,x=null,w=null,S=null,_=null,M=new jt(0,0,0),D=0,E=!1,P=null,U=null,L=null,F=null,X=null,at.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:vt,bindFramebuffer:qt,drawBuffers:yt,useProgram:Ft,setBlending:mt,setMaterial:tt,setFlipSided:St,setCullFace:Mt,setLineWidth:Jt,setPolygonOffset:B,setScissorTest:Kt,activeTexture:Wt,bindTexture:re,unbindTexture:k,compressedTexImage2D:Ae,compressedTexImage3D:pe,texImage2D:T,texImage3D:q,pixelStorei:xt,getParameter:wt,updateUBOMapping:et,uniformBlockBinding:pt,texStorage2D:ae,texStorage3D:C,texSubImage2D:Ee,texSubImage3D:Bt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Qt,scissor:Nt,viewport:At,reset:Lt}}function Uv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return d?new OffscreenCanvas(C,T):Ro("canvas")}function v(C,T,q){let wt=1,xt=ae(C);if((xt.width>q||xt.height>q)&&(wt=q/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let Nt=Math.floor(wt*xt.width),At=Math.floor(wt*xt.height);u===void 0&&(u=m(Nt,At));let et=T?m(Nt,At):u;return et.width=Nt,et.height=At,et.getContext("2d").drawImage(C,0,0,Nt,At),oe("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Nt+"x"+At+")."),et}else return"data"in C&&oe("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),C;return C}function b(C){return C.generateMipmaps}function x(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,T,q,wt,xt,Nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let At;wt&&(At=t.get("EXT_texture_norm16"),At||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&At&&(et=At.R16_EXT),q===i.SHORT&&At&&(et=At.R16_SNORM_EXT)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),T===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&At&&(et=At.RG16_EXT),q===i.SHORT&&At&&(et=At.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_SHORT&&At&&(et=At.RGB16_EXT),q===i.SHORT&&At&&(et=At.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),T===i.RGBA){let pt=Nt?Co:we.getTransfer(xt);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=pt===Fe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&At&&(et=At.RGBA16_EXT),q===i.SHORT&&At&&(et=At.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(C,T){let q;return C?T===null||T===Si||T===Js?q=i.DEPTH24_STENCIL8:T===li?q=i.DEPTH32F_STENCIL8:T===Qr&&(q=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===Js?q=i.DEPTH_COMPONENT24:T===li?q=i.DEPTH_COMPONENT32F:T===Qr&&(q=i.DEPTH_COMPONENT16),q}function M(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Nn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function D(C){let T=new WeakRef(C);n.get(C).__ref=T,g.add(T),y.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function P(C){L(C.target)}function U(C){F(C.target)}function L(C){C.removeEventListener("dispose",P),E(C),rt(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function F(C){C.removeEventListener("dispose",U),E(C),ot(C)}function X(){for(let C of g){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):L(T))}g.clear(),f.clear()}function rt(C){let T=n.get(C);if(T.__webglInit===void 0)return;let q=C.source,wt=p.get(q);if(wt){let xt=wt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&Z(C),Object.keys(wt).length===0&&p.delete(q)}n.remove(C)}function Z(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let q=C.source,wt=p.get(q);delete wt[T.__cacheKey],o.memory.textures--}function ot(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&L(q),C.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Nt=0;Nt<T.__webglFramebuffer[xt].length;Nt++)i.deleteFramebuffer(T.__webglFramebuffer[xt][Nt]);else i.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[xt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let wt=C.textures;for(let xt=0,Nt=wt.length;xt<Nt;xt++){let At=n.get(wt[xt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(wt[xt])}n.remove(C)}let j=0;function gt(){j=0}function V(){return j}function Ot(C){j=C}function zt(){let C=j;return C>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function at(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function it(C,T){let q=n.get(C);if(C.isVideoTexture&&Pe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let wt=C.image;if(wt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(q,C,T);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function ft(C,T){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){tt(q,C,T);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function bt(C,T){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){tt(q,C,T);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function ht(C,T){let q=n.get(C);if(C.version>0&&q.__version!==C.version){St(q,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let vt={[Ir]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},qt={[un]:i.NEAREST,[Id]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},yt={[Ud]:i.NEVER,[cu]:i.ALWAYS,[Fd]:i.LESS,[au]:i.LEQUAL,[Od]:i.EQUAL,[lu]:i.GEQUAL,[Bd]:i.GREATER,[kd]:i.NOTEQUAL};function Ft(C,T){if(T.type===li&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Nn||T.magFilter===tc||T.magFilter===la||T.magFilter===is||T.minFilter===Nn||T.minFilter===tc||T.minFilter===la||T.minFilter===is)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,vt[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,vt[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,vt[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,qt[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,qt[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==la&&T.minFilter!==is||T.type===li&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Vt(C,T){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),D(T));let wt=T.source,xt=p.get(wt);xt===void 0&&(xt={},p.set(wt,xt));let Nt=at(T);if(Nt!==C.__cacheKey){xt[Nt]===void 0&&(xt[Nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),xt[Nt].usedTimes++;let At=xt[C.__cacheKey];At!==void 0&&(xt[C.__cacheKey].usedTimes--,At.usedTimes===0&&Z(T)),C.__cacheKey=Nt,C.__webglTexture=xt[Nt].texture}return q}function nt(C,T,q){return Math.floor(Math.floor(C/q)/T)}function mt(C,T,q,wt){let Nt=C.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,wt,T.data);else{Nt.sort((O,lt)=>O.start-lt.start);let At=0;for(let O=1;O<Nt.length;O++){let lt=Nt[At],ct=Nt[O],Pt=lt.start+lt.count,Tt=nt(ct.start,T.width,4),Rt=nt(lt.start,T.width,4);ct.start<=Pt+1&&Tt===Rt&&nt(ct.start+ct.count-1,T.width,4)===Tt?lt.count=Math.max(lt.count,ct.start+ct.count-lt.start):(++At,Nt[At]=ct)}Nt.length=At+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let O=0,lt=Nt.length;O<lt;O++){let ct=Nt[O],Pt=Math.floor(ct.start/4),Tt=Math.ceil(ct.count/4),Rt=Pt%T.width,Yt=Math.floor(Pt/T.width),fe=Tt,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Yt,fe,Et,q,wt,T.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function tt(C,T,q){let wt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(wt=i.TEXTURE_3D);let xt=Vt(C,T),Nt=T.source;e.bindTexture(wt,C.__webglTexture,i.TEXTURE0+q);let At=n.get(Nt);if(Nt.version!==At.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let Et=we.getPrimaries(we.workingColorSpace),$t=T.colorSpace===Fn?null:we.getPrimaries(T.colorSpace),me=T.colorSpace===Fn||Et===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pt=v(T.image,!1,s.maxTextureSize);pt=Qt(T,pt);let Lt=r.convert(T.format,T.colorSpace),O=r.convert(T.type),lt=S(T.internalFormat,Lt,O,T.normalized,T.colorSpace,T.isVideoTexture);Ft(wt,T);let ct,Pt=T.mipmaps,Tt=T.isVideoTexture!==!0,Rt=At.__version===void 0||xt===!0,Yt=Nt.dataReady,fe=M(T,pt);if(T.isDepthTexture)lt=_(T.format===ss,T.type),Rt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,lt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,lt,pt.width,pt.height,0,Lt,O,null));else if(T.isDataTexture)if(Pt.length>0){Tt&&Rt&&e.texStorage2D(i.TEXTURE_2D,fe,lt,Pt[0].width,Pt[0].height);for(let Et=0,$t=Pt.length;Et<$t;Et++)ct=Pt[Et],Tt?Yt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,ct.width,ct.height,Lt,O,ct.data):e.texImage2D(i.TEXTURE_2D,Et,lt,ct.width,ct.height,0,Lt,O,ct.data);T.generateMipmaps=!1}else Tt?(Rt&&e.texStorage2D(i.TEXTURE_2D,fe,lt,pt.width,pt.height),Yt&&mt(T,pt,Lt,O)):e.texImage2D(i.TEXTURE_2D,0,lt,pt.width,pt.height,0,Lt,O,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Tt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,lt,Pt[0].width,Pt[0].height,pt.depth);for(let Et=0,$t=Pt.length;Et<$t;Et++)if(ct=Pt[Et],T.format!==Jn)if(Lt!==null)if(Tt){if(Yt)if(T.layerUpdates.size>0){let me=Mu(ct.width,ct.height,T.format,T.type);for(let Gt of T.layerUpdates){let he=ct.data.subarray(Gt*me/ct.data.BYTES_PER_ELEMENT,(Gt+1)*me/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,Gt,ct.width,ct.height,1,Lt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,ct.width,ct.height,pt.depth,Lt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,lt,ct.width,ct.height,pt.depth,0,ct.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,ct.width,ct.height,pt.depth,Lt,O,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,lt,ct.width,ct.height,pt.depth,0,Lt,O,ct.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Tt&&Rt&&e.texStorage2D(i.TEXTURE_2D,fe,lt,Pt[0].width,Pt[0].height);for(let Et=0,$t=Pt.length;Et<$t;Et++)ct=Pt[Et],T.format!==Jn?Lt!==null?Tt?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,ct.width,ct.height,Lt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,lt,ct.width,ct.height,0,ct.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Yt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,ct.width,ct.height,Lt,O,ct.data):e.texImage2D(i.TEXTURE_2D,Et,lt,ct.width,ct.height,0,Lt,O,ct.data)}else if(T.isDataArrayTexture)if(Tt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,lt,pt.width,pt.height,pt.depth),Yt)if(T.layerUpdates.size>0){let Et=Mu(pt.width,pt.height,T.format,T.type);for(let $t of T.layerUpdates){let me=pt.data.subarray($t*Et/pt.data.BYTES_PER_ELEMENT,($t+1)*Et/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,pt.width,pt.height,1,Lt,O,me)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Lt,O,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,pt.width,pt.height,pt.depth,0,Lt,O,pt.data);else if(T.isData3DTexture)Tt?(Rt&&e.texStorage3D(i.TEXTURE_3D,fe,lt,pt.width,pt.height,pt.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Lt,O,pt.data)):e.texImage3D(i.TEXTURE_3D,0,lt,pt.width,pt.height,pt.depth,0,Lt,O,pt.data);else if(T.isFramebufferTexture){if(Rt)if(Tt)e.texStorage2D(i.TEXTURE_2D,fe,lt,pt.width,pt.height);else{let Et=pt.width,$t=pt.height;for(let me=0;me<fe;me++)e.texImage2D(i.TEXTURE_2D,me,lt,Et,$t,0,Lt,O,null),Et>>=1,$t>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),pt.parentNode!==Et){Et.appendChild(pt),f.add(T),Et.onpaint=$t=>{let me=$t.changedElements;for(let Gt of f)me.includes(Gt.image)&&(Gt.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pt);else{let me=i.RGBA,Gt=i.RGBA,he=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,me,Gt,he,pt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(Tt&&Rt){let Et=ae(Pt[0]);e.texStorage2D(i.TEXTURE_2D,fe,lt,Et.width,Et.height)}for(let Et=0,$t=Pt.length;Et<$t;Et++)ct=Pt[Et],Tt?Yt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Lt,O,ct):e.texImage2D(i.TEXTURE_2D,Et,lt,Lt,O,ct);T.generateMipmaps=!1}else if(Tt){if(Rt){let Et=ae(pt);e.texStorage2D(i.TEXTURE_2D,fe,lt,Et.width,Et.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,O,pt)}else e.texImage2D(i.TEXTURE_2D,0,lt,Lt,O,pt);b(T)&&T.mipmapsAutoUpdate===!0&&x(wt),At.__version=Nt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function St(C,T,q){if(T.image.length!==6)return;let wt=Vt(C,T),xt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let Nt=n.get(xt);if(xt.version!==Nt.__version||wt===!0){e.activeTexture(i.TEXTURE0+q);let At=we.getPrimaries(we.workingColorSpace),et=T.colorSpace===Fn?null:we.getPrimaries(T.colorSpace),pt=T.colorSpace===Fn||At===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Lt=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,lt=[];for(let Gt=0;Gt<6;Gt++)!Lt&&!O?lt[Gt]=v(T.image[Gt],!0,s.maxCubemapSize):lt[Gt]=O?T.image[Gt].image:T.image[Gt],lt[Gt]=Qt(T,lt[Gt]);let ct=lt[0],Pt=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),Rt=S(T.internalFormat,Pt,Tt,T.normalized,T.colorSpace),Yt=T.isVideoTexture!==!0,fe=Nt.__version===void 0||wt===!0,Et=xt.dataReady,$t=M(T,ct);Ft(i.TEXTURE_CUBE_MAP,T);let me;if(T.isDepthTexture){if(Rt=_(T.format===ss,T.type),fe)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,ct.width,ct.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Rt,ct.width,ct.height,0,Pt,Tt,null)}else if(Lt){Yt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Rt,ct.width,ct.height);for(let Gt=0;Gt<6;Gt++){me=lt[Gt].mipmaps;for(let he=0;he<me.length;he++){let Me=me[he];T.format!==Jn?Pt!==null?Yt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,0,0,Me.width,Me.height,Pt,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,Rt,Me.width,Me.height,0,Me.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,0,0,Me.width,Me.height,Pt,Tt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he,Rt,Me.width,Me.height,0,Pt,Tt,Me.data)}}}else{if(me=T.mipmaps,Yt&&fe){me.length>0&&$t++;let Gt=ae(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Rt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(O){Yt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,lt[Gt].width,lt[Gt].height,Pt,Tt,lt[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Rt,lt[Gt].width,lt[Gt].height,0,Pt,Tt,lt[Gt].data);for(let he=0;he<me.length;he++){let We=me[he].image[Gt].image;Yt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,0,0,We.width,We.height,Pt,Tt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,Rt,We.width,We.height,0,Pt,Tt,We.data)}}else{Yt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Pt,Tt,lt[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Rt,Pt,Tt,lt[Gt]);for(let he=0;he<me.length;he++){let Me=me[he];Yt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,0,0,Pt,Tt,Me.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,he+1,Rt,Pt,Tt,Me.image[Gt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Nt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Mt(C,T,q,wt,xt,Nt){let At=r.convert(q.format,q.colorSpace),et=r.convert(q.type),pt=S(q.internalFormat,At,et,q.normalized,q.colorSpace),Lt=n.get(T),O=n.get(q);if(O.__renderTarget=T,!Lt.__hasExternalTextures){let lt=Math.max(1,T.width>>Nt),ct=Math.max(1,T.height>>Nt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Nt,pt,lt,ct,T.depth,0,At,et,null):e.texImage2D(xt,Nt,pt,lt,ct,0,At,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,O.__webglTexture,0,Ee(T)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,O.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let wt=T.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Nt=_(T.stencilBuffer,xt),At=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(T),Nt,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(T),Nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{let wt=T.textures;for(let xt=0;xt<wt.length;xt++){let Nt=wt[xt],At=r.convert(Nt.format,Nt.colorSpace),et=r.convert(Nt.type),pt=S(Nt.internalFormat,At,et,Nt.normalized,Nt.colorSpace);Bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(T),pt,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(T),pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(C,T,q){let wt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(T.depthTexture);xt.__renderTarget=T;let Nt=wt?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Nt.width!==T.width||Nt.height!==T.height)&&(Nt.width=T.width,Nt.height=T.height,T.depthTexture.needsUpdate=!0),wt?ht(T.depthTexture,0):it(T.depthTexture,0);let At=xt.__webglTexture,et=Ee(T),pt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Lt=T.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ji)Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,pt,At,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,pt,At,0);else if(T.depthTexture.format===ss)Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,pt,At,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,pt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(C){let T=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let wt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),wt){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=wt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let wt=0;wt<6;wt++)B(T.__webglFramebuffer[wt],C,wt);else C.texture.mipmaps.length>0?B(T.__webglFramebuffer[0],C,0):B(T.__webglFramebuffer,C,0);else if(q){T.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[wt]),T.__webglDepthbuffer[wt]===void 0)T.__webglDepthbuffer[wt]=i.createRenderbuffer(),Jt(T.__webglDepthbuffer[wt],C,!1);else{let xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Nt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Jt(T.__webglDepthbuffer,C,!1);else{let xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(C,T,q){let wt=n.get(C);T!==void 0&&Mt(wt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Kt(C)}function re(C){let T=C.texture,q=n.get(C),wt=n.get(T);C.addEventListener("dispose",U),D(C);let xt=C.textures,Nt=C.isWebGLCubeRenderTarget===!0,At=xt.length>1;if(At||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=T.version,o.memory.textures++),Nt){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let pt=0;pt<T.mipmaps.length;pt++)q.__webglFramebuffer[et][pt]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(At)for(let et=0,pt=xt.length;et<pt;et++){let Lt=n.get(xt[et]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Bt(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<xt.length;et++){let pt=xt[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let Lt=r.convert(pt.format,pt.colorSpace),O=r.convert(pt.type),lt=S(pt.internalFormat,Lt,O,pt.normalized,pt.colorSpace,C.isXRRenderTarget===!0),ct=Ee(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Mt(q.__webglFramebuffer[et][pt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt);else Mt(q.__webglFramebuffer[et],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);b(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(At){for(let et=0,pt=xt.length;et<pt;et++){let Lt=xt[et],O=n.get(Lt),lt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,O.__webglTexture),Ft(lt,Lt),Mt(q.__webglFramebuffer,C,Lt,i.COLOR_ATTACHMENT0+et,lt,0),b(Lt)&&x(lt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,wt.__webglTexture),Ft(et,T),T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Mt(q.__webglFramebuffer[pt],C,T,i.COLOR_ATTACHMENT0,et,pt);else Mt(q.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,et,0);b(T)?x(et):T.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Kt(C)}function k(C){let T=C.textures;for(let q=0,wt=T.length;q<wt;q++){let xt=T[q];if(b(xt)&&xt.mipmapsAutoUpdate===!0){let Nt=w(C),At=n.get(xt).__webglTexture;e.bindTexture(Nt,At),x(Nt),e.unbindTexture()}}}let Ae=[];function pe(C){if(C.samples>0){if(Bt(C)===!1){let T=C.textures,q=C.width,wt=C.height,xt=i.COLOR_BUFFER_BIT,Nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),et=T.length>1;if(et)for(let Lt=0;Lt<T.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Lt=0;Lt<T.length;Lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Lt]);let O=n.get(T[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,q,wt,0,0,q,wt,xt,i.NEAREST),l===!0&&(Ae.length=0,Ae.push(i.COLOR_ATTACHMENT0+Lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ae.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Lt=0;Lt<T.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Lt]);let O=n.get(T[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ee(C){return Math.min(s.maxSamples,C.samples)}function Bt(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Qt(C,T){let q=C.colorSpace,wt=C.format,xt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Eo&&q!==Fn&&(we.getTransfer(q)===Fe?(wt!==Jn||xt!==zn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",q)),T}function ae(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=gt,this.getTextureUnits=V,this.setTextureUnits=Ot,this.setTexture2D=it,this.setTexture2DArray=ft,this.setTexture3D=bt,this.setTextureCube=ht,this.rebindTextures=Wt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Bt,this.dispose=X}function Fv(i,t){function e(n,s=Fn){let r,o=we.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return i.BYTE;if(n===nu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===Jn)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===fa)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===da||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===yc||n===vc||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===pa||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Di({vertexShader:Ov,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,y=typeof XRWebGLBinding!="undefined",d=new Uu,m={},v=e.getContextAttributes(),b=null,x=null,w=[],S=[],_=new _t,M=null,D=null,E=new Cn;E.viewport=new Ke;let P=new Cn;P.viewport=new Ke;let U=[E,P],L=new jl,F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let it=w[at];return it===void 0&&(it=new Or,w[at]=it),it.getTargetRaySpace()},this.getControllerGrip=function(at){let it=w[at];return it===void 0&&(it=new Or,w[at]=it),it.getGripSpace()},this.getHand=function(at){let it=w[at];return it===void 0&&(it=new Or,w[at]=it),it.getHandSpace()};function rt(at){let it=S.indexOf(at.inputSource);if(it===-1)return;let ft=w[it];ft!==void 0&&(ft.update(at.inputSource,at.frame,c||o),ft.dispatchEvent({type:at.type,data:at.inputSource}))}function Z(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ot);for(let at=0;at<w.length;at++){let it=S[at];it!==null&&(S[at]=null,w[at].disconnect(it))}F=null,X=null,d.reset();for(let at in m)delete m[at];if(t.setRenderTarget(b),p=null,u=null,f=null,s=null,x=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),D!==null){let at=D.camera;at.fov=D.fov,at.zoom=D.zoom,at.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,bt=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=v.stencil?ss:ji,bt=v.stencil?Js:Si);let vt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new qn(u.textureWidth,u.textureHeight,{format:Jn,type:zn,depthTexture:new Qi(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new qn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ot(at){for(let it=0;it<at.removed.length;it++){let ft=at.removed[it],bt=S.indexOf(ft);bt>=0&&(S[bt]=null,w[bt].disconnect(ft))}for(let it=0;it<at.added.length;it++){let ft=at.added[it],bt=S.indexOf(ft);if(bt===-1){for(let vt=0;vt<w.length;vt++)if(vt>=S.length){S.push(ft),bt=vt;break}else if(S[vt]===null){S[vt]=ft,bt=vt;break}if(bt===-1)break}let ht=w[bt];ht&&ht.connect(ft)}}function j(at,it){it===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(it.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let it=at.near,ft=at.far;d.texture!==null&&(d.depthNear>0&&(it=d.depthNear),d.depthFar>0&&(ft=d.depthFar)),L.near=P.near=E.near=it,L.far=P.far=E.far=ft,(F!==L.near||X!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,X=L.far),L.layers.mask=at.layers.mask|6,E.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let bt=at.parent,ht=L.cameras;j(L,bt);for(let vt=0;vt<ht.length;vt++)j(ht[vt],bt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&at.isPerspectiveCamera&&(D={camera:at,fov:at.fov,zoom:at.zoom}),gt(at,L,bt)};function gt(at,it,ft){ft===null?at.matrix.copy(it.matrixWorld):(at.matrix.copy(ft.matrixWorld),at.matrix.invert(),at.matrix.multiply(it.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(it.projectionMatrix),at.projectionMatrixInverse.copy(it.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Nr*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=at)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(at){return m[at]};let V=null;function Ot(at,it){if(h=it.getViewerPose(c||o),g=it,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let bt=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,bt=!0);for(let yt=0;yt<ft.length;yt++){let Ft=ft[yt],Vt=null;if(p!==null)Vt=p.getViewport(Ft);else{let mt=f.getViewSubImage(u,Ft);Vt=mt.viewport,yt===0&&(t.setRenderTargetTextures(x,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(x))}let nt=U[yt];nt===void 0&&(nt=new Cn,nt.layers.enable(yt),nt.viewport=new Ke,U[yt]=nt),nt.matrix.fromArray(Ft.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ft.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),yt===0&&(L.matrix.copy(nt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),bt===!0&&L.cameras.push(nt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let yt=f.getDepthInformation(ft[0]);yt&&yt.isValid&&yt.texture&&d.init(yt,s.renderState)}if(ht&&ht.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let yt=0;yt<ft.length;yt++){let Ft=ft[yt].camera;if(Ft){let Vt=m[Ft];Vt||(Vt=new zo,m[Ft]=Vt);let nt=f.getCameraImage(Ft);Vt.sourceTexture=nt}}}}for(let ft=0;ft<w.length;ft++){let bt=S[ft],ht=w[ft];bt!==null&&ht!==void 0&&ht.update(bt,it,c||o)}V&&V(at,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let zt=new vp;zt.setAnimationLoop(Ot),this.setAnimationLoop=function(at){V=at},this.dispose=function(){}}},kv=new be,Pp=new de;Pp.set(-1,0,0,0,1,0,0,0,1);function zv(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,_u(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,b,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,x)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),y(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,v,b):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===bn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===bn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,x=v.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Pp),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,b){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=b*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function y(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,t,e,n){let s={},r={};function o(v,b){let x=b.program;n.uniformBlockBinding(v,x,s[v.id])}function a(v,b){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",d));let w=b.program;n.updateUBOMapping(v,w);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=i.createBuffer(),x=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],x=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,_=x.length;S<_;S++){let M=x[S];if(Array.isArray(M))for(let D=0,E=M.length;D<E;D++)h(M[D],S,D,w);else h(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,x,w){if(u(v,b,x,w)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let D=0;D<_.length;D++){let E=_[D],P=y(E,!0);f(E,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,b,x){typeof v=="number"||typeof v=="boolean"?b[x]=v:v.isMatrix3?(b[x]=v.elements[0],b[x+1]=v.elements[1],b[x+2]=v.elements[2],b[x+3]=0,b[x+4]=v.elements[3],b[x+5]=v.elements[4],b[x+6]=v.elements[5],b[x+7]=0,b[x+8]=v.elements[6],b[x+9]=v.elements[7],b[x+10]=v.elements[8],b[x+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-x),x):v.toArray(b,x)}function u(v,b,x,w){let S=v.value,_=b+"_"+x;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let M=w[_],D=!1;for(let E=0;E<S.length;E++)p(S[E],M,E)===!0&&(D=!0);return D}return p(S,w,_)}function p(v,b,x){if(b[x]===void 0)return typeof v=="number"||typeof v=="boolean"?b[x]=v:ArrayBuffer.isView(v)?b[x]=v.slice():b[x]=v.clone(),!0;{let w=b[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let b=v.uniforms,x=0,w=16;for(let _=0,M=b.length;_<M;_++){let D=Array.isArray(b[_])?b[_]:[b[_]];for(let E=0,P=D.length;E<P;E++){let U=D[E],L=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(b[_])||Array.isArray(U.value),X=x;for(let Z=0,ot=L.length;Z<ot;Z++){let j=L[Z],gt=y(j,F),V=x%w,Ot=V%gt.boundary,zt=V+Ot;x+=Ot,zt!==0&&w-zt<gt.storage&&(x+=w-zt),Z===0&&(X=x),x+=gt.storage}let rt=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new rt((x-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}let S=x%w;return S>0&&(x+=w-S),v.__size=x,v.__cache={},this}function y(v,b){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function d(v){let b=v.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Vv(){return Ui===null&&(Ui=new $i(Hv,16,16,ws,Kn),Ui.name="DFG_LUT",Ui.minFilter=Nn,Ui.magFilter=Nn,Ui.wrapS=Ci,Ui.wrapT=Ci,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var ya=class{constructor(t={}){let{canvas:e=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=zn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=p,d=new Set([ac,oc,rc]),m=new Set([zn,Si,Qr,Js,nc,ic]),v=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,S=null,_=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,U=null,L=null,F=null,X=null;this._outputColorSpace=Sn;let rt=0,Z=0,ot=null,j=-1,gt=null,V=new Ke,Ot=new Ke,zt=null,at=new jt(0),it=0,ft=e.width,bt=e.height,ht=1,vt=null,qt=null,yt=new Ke(0,0,ft,bt),Ft=new Ke(0,0,ft,bt),Vt=!1,nt=new ms,mt=new Rl,tt=!1,St=!1,Mt=new be,Jt=new N,B=new Ke,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function re(){return ot===null?ht:1}let k=n;function Ae(A,G){return e.getContext(A,G)}let pe,Ee,Bt,Pe,Qt,ae,C,T,q,wt,xt,Nt,At,et,pt,Lt,O,lt,ct,Pt,Tt,Rt,Yt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),k===null){let G="webgl2";if(k=Ae(G,A),k===null)throw Ae(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(A){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),ce("WebGLRenderer: "+A.message),A}function fe(){pe=new ty(k),pe.init(),Tt=new Fv(k,pe),Ee=new V_(k,pe,t,Tt),Bt=new Nv(k,pe),Ee.reversedDepthBuffer&&u&&Bt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),F=k.createFramebuffer(),X=k.createFramebuffer(),Pe=new iy(k),Qt=new vv,ae=new Uv(k,pe,Bt,Qt,Ee,Tt,Pe),C=new Q_(E),T=new r0(k),Rt=new G_(k,T),q=new ey(k,T,Pe,Rt),wt=new ry(k,q,T,Rt,Pe),lt=new sy(k,Ee,ae),pt=new W_(Qt),xt=new yv(E,C,pe,Ee,Rt,pt),Nt=new zv(E,Qt),At=new bv,et=new Cv(pe),O=new z_(E,C,Bt,wt,g,l),Lt=new Dv(E,wt,Ee),Yt=new Gv(k,Pe,Ee,Bt),ct=new H_(k,pe,Pe),Pt=new ny(k,pe,Pe),Pe.programs=xt.programs,E.capabilities=Ee,E.extensions=pe,E.properties=Qt,E.renderLists=At,E.shadowMap=Lt,E.state=Bt,E.info=Pe}y!==zn&&(D=new ay(y,e.width,e.height,a,s,r));let Et=new Fu(E,k);this.xr=Et,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A!==void 0&&(ht=A,this.setSize(ft,bt,!1))},this.getSize=function(A){return A.set(ft,bt)},this.setSize=function(A,G,$=!0){if(Et.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=A,bt=G,e.width=Math.floor(A*ht),e.height=Math.floor(G*ht),$===!0&&(e.style.width=A+"px",e.style.height=G+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ft*ht,bt*ht).floor()},this.setDrawingBufferSize=function(A,G,$){ft=A,bt=G,ht=$,e.width=Math.floor(A*$),e.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(y===zn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(yt)},this.setViewport=function(A,G,$,Y){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,G,$,Y),Bt.viewport(V.copy(yt).multiplyScalar(re()).round())},this.getScissor=function(A){return A.copy(Ft)},this.setScissor=function(A,G,$,Y){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,G,$,Y),Bt.scissor(Ot.copy(Ft).multiplyScalar(re()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(A){Bt.setScissorTest(Vt=A)},this.setOpaqueSort=function(A){vt=A},this.setTransparentSort=function(A){qt=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,$=!0){let Y=0;if(A){let W=!1;if(ot!==null){let R=ot.texture.format;W=d.has(R)}if(W){let R=ot.texture.type,z=m.has(R),H=O.getClearColor(),K=O.getClearAlpha(),J=H.r,ut=H.g,Dt=H.b;z?(v[0]=J,v[1]=ut,v[2]=Dt,v[3]=K,k.clearBufferuiv(k.COLOR,0,v)):(b[0]=J,b[1]=ut,b[2]=Dt,b[3]=K,k.clearBufferiv(k.COLOR,0,b))}else Y|=k.COLOR_BUFFER_BIT}G&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),O.dispose(),At.dispose(),et.dispose(),ae.dispose(),Qt.dispose(),C.dispose(),wt.dispose(),q.dispose(),Rt.dispose(),Yt.dispose(),xt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",ui),Et.removeEventListener("sessionend",Bn),Be.stop()};function $t(A){A.preventDefault(),Po("WebGLRenderer: Context Lost."),P=!0}function me(){Po("WebGLRenderer: Context Restored."),P=!1;let A=Pe.autoReset,G=Lt.enabled,$=Lt.autoUpdate,Y=Lt.needsUpdate,W=Lt.type;fe(),Pe.autoReset=A,Lt.enabled=G,Lt.autoUpdate=$,Lt.needsUpdate=Y,Lt.type=W}function Gt(A){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function he(A){let G=A.target;G.removeEventListener("dispose",he),Me(G)}function Me(A){We(A),Qt.remove(A)}function We(A){let G=Qt.get(A).programs;G!==void 0&&(G.forEach(function($){xt.releaseProgram($)}),A.isShaderMaterial&&xt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,$,Y,W,R){G===null&&(G=Kt);let z=W.isMesh&&W.matrixWorld.determinantAffine()<0,H=di(A,G,$,Y,W);Bt.setMaterial(Y,z);let K=$.index,J=1;if(Y.wireframe===!0){if(K=q.getWireframeAttribute($),K===void 0)return;J=2}let ut=$.drawRange,Dt=$.attributes.position,st=ut.start*J,Ct=(ut.start+ut.count)*J;R!==null&&(st=Math.max(st,R.start*J),Ct=Math.min(Ct,(R.start+R.count)*J)),K!==null?(st=Math.max(st,0),Ct=Math.min(Ct,K.count)):Dt!=null&&(st=Math.max(st,0),Ct=Math.min(Ct,Dt.count));let Zt=Ct-st;if(Zt<0||Zt===1/0)return;Rt.setup(W,Y,H,$,K);let te,le=ct;if(K!==null&&(te=T.get(K),le=Pt,le.setIndex(te)),W.isMesh)Y.wireframe===!0?(Bt.setLineWidth(Y.wireframeLinewidth*re()),le.setMode(k.LINES)):le.setMode(k.TRIANGLES);else if(W.isLine){let Se=Y.linewidth;Se===void 0&&(Se=1),Bt.setLineWidth(Se*re()),W.isLineSegments?le.setMode(k.LINES):W.isLineLoop?le.setMode(k.LINE_LOOP):le.setMode(k.LINE_STRIP)}else W.isPoints?le.setMode(k.POINTS):W.isSprite&&le.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))le.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Se=W._multiDrawStarts,kt=W._multiDrawCounts,Ce=W._multiDrawCount,ge=K?T.get(K).bytesPerElement:1,De=Qt.get(Y).currentProgram.getUniforms();for(let Ne=0;Ne<Ce;Ne++)De.setValue(k,"_gl_DrawID",Ne),le.render(Se[Ne]/ge,kt[Ne])}else if(W.isInstancedMesh)le.renderInstances(st,Zt,W.count);else if($.isInstancedBufferGeometry){let Se=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,kt=Math.min($.instanceCount,Se);le.renderInstances(st,Zt,kt)}else le.render(st,Zt)};function wi(A,G,$,Y){U!==null&&A.isNodeMaterial&&U.setObject(Y,A),tt===!0&&pt.setState(A,$,!1),A.transparent===!0&&A.side===dn&&A.forceSinglePass===!1?(A.side=bn,A.needsUpdate=!0,ni(A,G,Y),A.side=Ss,A.needsUpdate=!0,ni(A,G,Y),A.side=dn):ni(A,G,Y)}this.compile=function(A,G,$=null){$===null&&($=A),U!==null&&U.renderStart(A,G,$),S=et.get($),S.init(G),M.push(S),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),A!==$&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),St=this.localClippingEnabled,tt=pt.init(this.clippingPlanes,St),tt===!0&&pt.setGlobalState(this.clippingPlanes,G),U!==null&&Lt.render(S.state.shadowsArray,$,G);let Y=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let R=W.material;if(R)if(Array.isArray(R))for(let z=0;z<R.length;z++){let H=R[z];wi(H,$,G,W),Y.add(H)}else wi(R,$,G,W),Y.add(R)}),S=M.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(A,G,$=null){let Y=this.compile(A,G,$);return new Promise(W=>{function R(){if(Y.forEach(function(z){let K=Qt.get(z).currentProgram;(K===void 0||K.isReady())&&Y.delete(z)}),Y.size===0){W(A);return}setTimeout(R,10)}pe.get("KHR_parallel_shader_compile")!==null?R():setTimeout(R,10)})};let Ti=null;function Rs(A){Ti&&Ti(A)}function ui(){Be.stop()}function Bn(){Be.start()}let Be=new vp;Be.setAnimationLoop(Rs),typeof self!="undefined"&&Be.setContext(self),this.setAnimationLoop=function(A){Ti=A,Et.setAnimationLoop(A),A===null?Be.stop():Be.start()},Et.addEventListener("sessionstart",ui),Et.addEventListener("sessionend",Bn),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(A,G);let $=Et.enabled===!0&&Et.isPresenting===!0,Y=D!==null&&(ot===null||$)&&D.begin(E,ot);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(G),G=Et.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,G,ot),S=et.get(A,M.length),S.init(G),S.state.textureUnits=ae.getTextureUnits(),M.push(S),Mt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?mt.setFromArrayCamera(G):nt.setFromProjectionMatrix(Mt,oi,G.reversedDepth),St=this.localClippingEnabled,tt=pt.init(this.clippingPlanes,St),w=At.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let z=E.xr.getDepthSensingMesh();z!==null&&yn(z,G,-1/0,E.sortObjects)}yn(A,G,0,E.sortObjects),w.finish(),U!==null&&U.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(vt,qt),Wt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Wt&&O.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),tt===!0&&pt.beginShadows();let W=S.state.shadowsArray;if(Lt.render(W,A,G),tt===!0&&pt.endShadows(),(Y&&D.hasRenderPass())===!1){let z=w.opaque,H=w.transmissive;if(S.setupLights(),G.isArrayCamera){let K=G.cameras;if(H.length>0)for(let J=0,ut=K.length;J<ut;J++){let Dt=K[J];zi(z,H,A,Dt)}Wt&&O.render(A);for(let J=0,ut=K.length;J<ut;J++){let Dt=K[J];Hn(w,A,Dt,Dt.viewport)}}else H.length>0&&zi(z,H,A,G),Wt&&O.render(A),Hn(w,A,G)}ot!==null&&Z===0&&(ae.updateMultisampleRenderTarget(ot),ae.updateRenderTargetMipmap(ot)),Y&&D.end(E),A.isScene===!0&&A.onAfterRender(E,A,G),Rt.resetDefaultState(),j=-1,gt=null,M.pop(),M.length>0?(S=M[M.length-1],ae.setTextureUnits(S.state.textureUnits),tt===!0&&pt.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function yn(A,G,$,Y){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let z=G.isArrayCamera?mt:nt;if(!A.frustumCulled||A.intersectsFrustum(z)){Y&&B.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Mt);let H=wt.update(A),K=A.material;K.visible&&w.push(A,H,K,$,B.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let z=G.isArrayCamera?mt:nt;if(!A.frustumCulled||A.intersectsFrustum(z)){let H=wt.update(A),K=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),B.copy(A.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),B.copy(H.boundingSphere.center)),B.applyMatrix4(A.matrixWorld).applyMatrix4(Mt)),Array.isArray(K)){let J=H.groups;for(let ut=0,Dt=J.length;ut<Dt;ut++){let st=J[ut],Ct=K[st.materialIndex];Ct&&Ct.visible&&w.push(A,H,Ct,$,B.z,st,G)}}else K.visible&&w.push(A,H,K,$,B.z,null,G)}}}let R=A.children;for(let z=0,H=R.length;z<H;z++)yn(R[z],G,$,Y)}function Hn(A,G,$,Y){let{opaque:W,transmissive:R,transparent:z}=A;S.setupLightsView($),tt===!0&&pt.setGlobalState(E.clippingPlanes,$),Y&&Bt.viewport(V.copy(Y)),W.length>0&&ti(W,G,$),R.length>0&&ti(R,G,$),z.length>0&&ti(z,G,$),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function zi(A,G,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let st=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new qn(1,1,{generateMipmaps:!0,type:st?Kn:zn,minFilter:is,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let R=S.state.transmissionRenderTarget[Y.id],z=Y.viewport||V;R.setSize(z.z*E.transmissionResolutionScale,z.w*E.transmissionResolutionScale);let H=E.getRenderTarget(),K=E.getActiveCubeFace(),J=E.getActiveMipmapLevel();E.setRenderTarget(R),E.getClearColor(at),it=E.getClearAlpha(),it<1&&E.setClearColor(16777215,.5),E.clear(),Wt&&O.render($);let ut=E.toneMapping;E.toneMapping=Ni;let Dt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),tt===!0&&pt.setGlobalState(E.clippingPlanes,Y),ti(A,$,Y),ae.updateMultisampleRenderTarget(R),ae.updateRenderTargetMipmap(R),pe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Ct=0,Zt=G.length;Ct<Zt;Ct++){let te=G[Ct],{object:le,geometry:Se,material:kt,group:Ce}=te;if(kt.side===dn&&le.layers.test(Y.layers)){let ge=kt.side;kt.side=bn,kt.needsUpdate=!0,fi(le,$,Y,Se,kt,Ce),kt.side=ge,kt.needsUpdate=!0,st=!0}}st===!0&&(ae.updateMultisampleRenderTarget(R),ae.updateRenderTargetMipmap(R))}E.setRenderTarget(H,K,J),E.setClearColor(at,it),Dt!==void 0&&(Y.viewport=Dt),E.toneMapping=ut}function ti(A,G,$){let Y=G.isScene===!0?G.overrideMaterial:null;for(let W=0,R=A.length;W<R;W++){let z=A[W],{object:H,geometry:K,group:J}=z,ut=z.material;ut.allowOverride===!0&&Y!==null&&(ut=Y),H.layers.test($.layers)&&fi(H,G,$,K,ut,J)}}function fi(A,G,$,Y,W,R){U!==null&&W.isNodeMaterial&&U.setObject(A,W),A.onBeforeRender(E,G,$,Y,W,R),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(E,G,$,Y,A,R),W.transparent===!0&&W.side===dn&&W.forceSinglePass===!1?(W.side=bn,W.needsUpdate=!0,E.renderBufferDirect($,G,Y,W,A,R),W.side=Ss,W.needsUpdate=!0,E.renderBufferDirect($,G,Y,W,A,R),W.side=dn):E.renderBufferDirect($,G,Y,W,A,R),A.onAfterRender(E,G,$,Y,W,R)}function ei(A){let G=0;for(let $ of A)$.texture!==null&&G++;return G}function ni(A,G,$){G.isScene!==!0&&(G=Kt);let Y=Qt.get(A),W=S.state.lights,R=S.state.shadowsArray,z=W.state.version,H=xt.getParameters(A,W.state,R,G,$,S.state.lightProbeGridArray),K=xt.getProgramCacheKey(H),J=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let ut=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=C.get(A.envMap||Y.environment,ut),Y.envMapRotation=Y.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,J===void 0&&(A.addEventListener("dispose",he),J=new Map,Y.programs=J,Y.programVariants=new Map);let Dt=J.get(K);if(Dt!==void 0){if(Y.currentProgram===Dt&&Y.lightsStateVersion===z)return ls(A,H),Dt}else H.uniforms=xt.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,$,H),A.onBeforeCompile(H,E),Dt=xt.acquireProgram(H,K),J.set(K,Dt),Y.uniforms=H.uniforms;let st=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(st.clippingPlanes=pt.uniform),ls(A,H),Y.needsLights=lr(A),Y.lightsStateVersion=z,Y.needsLights&&(st.ambientLightColor.value=W.state.ambient,st.lightProbe.value=W.state.probe,st.sunLights.value=W.state.sun,st.sunLightShadows.value=W.state.sunShadow,st.directionalLights.value=W.state.directional,st.directionalLightShadows.value=W.state.directionalShadow,st.spotLights.value=W.state.spot,st.spotLightShadows.value=W.state.spotShadow,st.rectAreaLights.value=W.state.rectArea,st.ltc_1.value=W.state.rectAreaLTC1,st.ltc_2.value=W.state.rectAreaLTC2,st.pointLights.value=W.state.point,st.pointLightShadows.value=W.state.pointShadow,st.hemisphereLights.value=W.state.hemi,st.sunShadowMatrix.value=W.state.sunShadowMatrix,st.sunShadowCascade.value=W.state.sunShadowCascade,st.directionalShadowMatrix.value=W.state.directionalShadowMatrix,st.spotLightMatrix.value=W.state.spotLightMatrix,st.spotLightMap.value=W.state.spotLightMap,st.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.numLightProbeGrids=ei(S.state.lightProbeGridArray),Y.currentProgram=Dt,Y.uniformsList=null,Dt}function ar(A,G,$,Y,W){let R=Qt.get(A),z=R.currentProgram.id+","+Y+","+W,H=R.programVariants.get(z);return H===void 0?(H=ni(A,G,$),R.programVariants.set(z,H)):(R.currentProgram=H,R.uniformsList=null,R.outputColorSpace=Y,R.toneMapping=W),H}function Gi(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=to.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function ls(A,G){let $=Qt.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function di(A,G,$,Y,W){G.isScene!==!0&&(G=Kt),ae.resetTextureUnits();let R=G.fog,z=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,H=ot===null?E.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:we.workingColorSpace,K=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,J=C.get(Y.envMap||z,K),ut=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Dt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),st=!!$.morphAttributes.position,Ct=!!$.morphAttributes.normal,Zt=!!$.morphAttributes.color,te=Ni;Y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(te=E.toneMapping);let le=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Se=le!==void 0?le.length:0,kt=Qt.get(Y),Ce=S.state.lights;if(tt===!0&&(St===!0||A!==gt)){let Ge=A===gt&&Y.id===j;pt.setState(Y,A,Ge)}let ge=!1,De=!1;Y.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Ce.state.version||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==J||Y.fog===!0&&kt.fog!==R||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==pt.numPlanes||kt.numIntersection!==pt.numIntersection)||kt.vertexAlphas!==ut||kt.vertexTangents!==Dt||kt.morphTargets!==st||kt.morphNormals!==Ct||kt.morphColors!==Zt||kt.morphTargetsCount!==Se||kt.numLightProbeGrids!==ei(S.state.lightProbeGridArray)?ge=!0:(kt.outputColorSpace!==H||kt.toneMapping!==te)&&(De=!0):(ge=!0,kt.__version=Y.version);let Ne=kt.currentProgram;(ge===!0||De===!0)&&(Ne=De===!0?ar(Y,G,W,H,te):ni(Y,G,W),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,Ne,kt));let ii=!1,vn=!1,tn=!1,ue=Ne.getUniforms(),en=kt.uniforms;if(Bt.useProgram(Ne.program)&&(ii=!0,vn=!0,tn=!0),Y.id!==j&&(j=Y.id,vn=!0),ii||gt!==A){Bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ue.setValue(k,"projectionMatrix",A.projectionMatrix),ue.setValue(k,"viewMatrix",A.matrixWorldInverse);let rn=ue.map.cameraPosition;rn!==void 0&&rn.setValue(k,Jt.setFromMatrixPosition(A.matrixWorld)),Ee.logarithmicDepthBuffer&&ue.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ue.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),gt!==A&&(gt=A,vn=!0,tn=!0)}if(kt.needsLights&&(Ce.state.sunShadowMap.length>0&&ue.setValue(k,"sunShadowMap",Ce.state.sunShadowMap,ae),Ce.state.directionalShadowMap.length>0&&ue.setValue(k,"directionalShadowMap",Ce.state.directionalShadowMap,ae),Ce.state.spotShadowMap.length>0&&ue.setValue(k,"spotShadowMap",Ce.state.spotShadowMap,ae),Ce.state.pointShadowMap.length>0&&ue.setValue(k,"pointShadowMap",Ce.state.pointShadowMap,ae)),W.isSkinnedMesh){ue.setOptional(k,W,"bindMatrix"),ue.setOptional(k,W,"bindMatrixInverse");let Ge=W.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ue.setValue(k,"boneTexture",Ge.boneTexture,ae))}W.isBatchedMesh&&(ue.setOptional(k,W,"batchingTexture"),ue.setValue(k,"batchingTexture",W._matricesTexture,ae),ue.setOptional(k,W,"batchingIdTexture"),ue.setValue(k,"batchingIdTexture",W._indirectTexture,ae),ue.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&ue.setValue(k,"batchingColorTexture",W._colorsTexture,ae));let Vn=$.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&lt.update(W,$,Ne),(vn||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,ue.setValue(k,"receiveShadow",W.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(en.envMapIntensity.value=G.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Vv()),vn){if(ue.setValue(k,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&cs(en,tn),R&&Y.fog===!0&&Nt.refreshFogUniforms(en,R),Nt.refreshMaterialUniforms(en,Y,ht,bt,S.state.transmissionRenderTarget[A.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ge=x,rn=0;for(let si of S.state.lightProbeGridArray)si.texture!==null&&(Ge.textures[rn]=si.texture,Ge.min[rn]=si.boundingBox.min,Ge.max[rn]=si.boundingBox.max,Ge.resolution[rn]=si.resolution,rn++);for(let si in Ge)Ge[si].length=rn;en.probesSH.value=Ge.textures,en.probesMin.value=Ge.min,en.probesMax.value=Ge.max,en.probesResolution.value=Ge.resolution}to.upload(k,Gi(kt),en,ae)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(to.upload(k,Gi(kt),en,ae),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ue.setValue(k,"center",W.center),ue.setValue(k,"modelViewMatrix",W.modelViewMatrix),ue.setValue(k,"normalMatrix",W.normalMatrix),ue.setValue(k,"modelMatrix",W.matrixWorld),Y.uniformsGroups!==void 0){let Ge=Y.uniformsGroups;for(let rn=0,si=Ge.length;rn<si;rn++){let I=Ge[rn];Yt.update(I,Ne),Yt.bind(I,Ne)}}return Ne}function cs(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function lr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(A,G,$){let Y=Qt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Qt.get(A.texture).__webglTexture=G,Qt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let $=Qt.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,$=0){ot=A,rt=G,Z=$;let Y=null,W=!1,R=!1;if(A){let H=Qt.get(A);if(H.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(k.FRAMEBUFFER,H.__webglFramebuffer),V.copy(A.viewport),Ot.copy(A.scissor),zt=A.scissorTest,Bt.viewport(V),Bt.scissor(Ot),Bt.setScissorTest(zt),j=-1;return}else if(H.__webglFramebuffer===void 0)ae.setupRenderTarget(A);else if(H.__hasExternalTextures)ae.rebindTextures(A,Qt.get(A.texture).__webglTexture,Qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ut=A.depthTexture;if(H.__boundDepthTexture!==ut){if(ut!==null&&Qt.has(ut)&&(A.width!==ut.image.width||A.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(A)}}let K=A.texture;(K.isData3DTexture||K.isDataArrayTexture||K.isCompressedArrayTexture)&&(R=!0);let J=Qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(J[G])?Y=J[G][$]:Y=J[G],W=!0):A.samples>0&&ae.useMultisampledRTT(A)===!1?Y=Qt.get(A).__webglMultisampledFramebuffer:Array.isArray(J)?Y=J[$]:Y=J,V.copy(A.viewport),Ot.copy(A.scissor),zt=A.scissorTest}else V.copy(yt).multiplyScalar(ht).floor(),Ot.copy(Ft).multiplyScalar(ht).floor(),zt=Vt;if($!==0&&(Y=L),Bt.bindFramebuffer(k.FRAMEBUFFER,Y)&&Bt.drawBuffers(A,Y),Bt.viewport(V),Bt.scissor(Ot),Bt.setScissorTest(zt),W){let H=Qt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,H.__webglTexture,$)}else if(R){let H=G;for(let K=0;K<A.textures.length;K++){let J=Qt.get(A.textures[K]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+K,J.__webglTexture,$,H)}}else if(A!==null&&$!==0){let H=Qt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,H.__webglTexture,$)}j=-1};function Ps(A){let G=Qt.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Ee.textureFormatReadable(A.format),G.__typeReadable=Ee.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,$,Y,W,R,z,H=0){if(!(A&&A.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let K=Qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&z!==void 0&&(K=K[z],Array.isArray(K)&&(K=K[0])),K){Bt.bindFramebuffer(k.FRAMEBUFFER,K);try{let J=A.textures[H],ut=J.format,Dt=J.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+H);let st=Ps(J);if(st.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Y&&$>=0&&$<=A.height-W&&k.readPixels(G,$,Y,W,Tt.convert(ut),Tt.convert(Dt),R)}finally{let J=ot!==null?Qt.get(ot).__webglFramebuffer:null;Bt.bindFramebuffer(k.FRAMEBUFFER,J)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,Y,W,R,z,H=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let K=Qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&z!==void 0&&(K=K[z],Array.isArray(K)&&(K=K[0])),K)if(G>=0&&G<=A.width-Y&&$>=0&&$<=A.height-W){Bt.bindFramebuffer(k.FRAMEBUFFER,K);let J=A.textures[H],ut=J.format,Dt=J.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+H);let st=Ps(J);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ct),k.bufferData(k.PIXEL_PACK_BUFFER,R.byteLength,k.STREAM_READ),k.readPixels(G,$,Y,W,Tt.convert(ut),Tt.convert(Dt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Zt=ot!==null?Qt.get(ot).__webglFramebuffer:null;Bt.bindFramebuffer(k.FRAMEBUFFER,Zt);let te=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hd(k,te,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ct),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,R),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ct),k.deleteSync(te),R}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,$=0){let Y=Math.pow(2,-$),W=Math.floor(A.image.width*Y),R=Math.floor(A.image.height*Y),z=G!==null?G.x:0,H=G!==null?G.y:0;ae.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,z,H,W,R),Bt.unbindTexture()},this.copyTextureToTexture=function(A,G,$=null,Y=null,W=0,R=0){let z,H,K,J,ut,Dt,st,Ct,Zt,te=A.isCompressedTexture?A.mipmaps[R]:A.image;if($!==null)z=$.max.x-$.min.x,H=$.max.y-$.min.y,K=$.isBox3?$.max.z-$.min.z:1,J=$.min.x,ut=$.min.y,Dt=$.isBox3?$.min.z:0;else{let ue=Math.pow(2,-W);z=Math.floor(te.width*ue),H=Math.floor(te.height*ue),A.isDataArrayTexture?K=te.depth:A.isData3DTexture?K=Math.floor(te.depth*ue):K=1,J=0,ut=0,Dt=0}Y!==null?(st=Y.x,Ct=Y.y,Zt=Y.z):(st=0,Ct=0,Zt=0);let le=Tt.convert(G.format),Se=Tt.convert(G.type),kt;G.isData3DTexture?(ae.setTexture3D(G,0),kt=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ae.setTexture2DArray(G,0),kt=k.TEXTURE_2D_ARRAY):(ae.setTexture2D(G,0),kt=k.TEXTURE_2D),Bt.activeTexture(k.TEXTURE0),Bt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),Bt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Bt.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let Ce=Bt.getParameter(k.UNPACK_ROW_LENGTH),ge=Bt.getParameter(k.UNPACK_IMAGE_HEIGHT),De=Bt.getParameter(k.UNPACK_SKIP_PIXELS),Ne=Bt.getParameter(k.UNPACK_SKIP_ROWS),ii=Bt.getParameter(k.UNPACK_SKIP_IMAGES);Bt.pixelStorei(k.UNPACK_ROW_LENGTH,te.width),Bt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,te.height),Bt.pixelStorei(k.UNPACK_SKIP_PIXELS,J),Bt.pixelStorei(k.UNPACK_SKIP_ROWS,ut),Bt.pixelStorei(k.UNPACK_SKIP_IMAGES,Dt);let vn=A.isDataArrayTexture||A.isData3DTexture,tn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let ue=Qt.get(A),en=Qt.get(G),Vn=Qt.get(ue.__renderTarget),Ge=Qt.get(en.__renderTarget);Bt.bindFramebuffer(k.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let rn=0;rn<K;rn++)vn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qt.get(A).__webglTexture,W,Dt+rn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qt.get(G).__webglTexture,R,Zt+rn)),k.blitFramebuffer(J,ut,J+z,ut+H,st,Ct,st+z,Ct+H,k.DEPTH_BUFFER_BIT,k.NEAREST);Bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Qt.has(A)){let ue=Qt.get(A),en=Qt.get(G);Bt.bindFramebuffer(k.READ_FRAMEBUFFER,F),Bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let Vn=0;Vn<K;Vn++)vn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ue.__webglTexture,W,Dt+Vn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ue.__webglTexture,W),tn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,en.__webglTexture,R,Zt+Vn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,en.__webglTexture,R),W!==0?k.blitFramebuffer(J,ut,J+z,ut+H,st,Ct,st+z,Ct+H,k.COLOR_BUFFER_BIT,k.NEAREST):tn?k.copyTexSubImage3D(kt,R,st,Ct,Zt+Vn,J,ut,z,H):k.copyTexSubImage2D(kt,R,st,Ct,J,ut,z,H);Bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else tn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(kt,R,st,Ct,Zt,z,H,K,le,Se,te.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(kt,R,st,Ct,Zt,z,H,K,le,te.data):k.texSubImage3D(kt,R,st,Ct,Zt,z,H,K,le,Se,te):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,R,st,Ct,z,H,le,Se,te.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,R,st,Ct,te.width,te.height,le,te.data):k.texSubImage2D(k.TEXTURE_2D,R,st,Ct,z,H,le,Se,te);Bt.pixelStorei(k.UNPACK_ROW_LENGTH,Ce),Bt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ge),Bt.pixelStorei(k.UNPACK_SKIP_PIXELS,De),Bt.pixelStorei(k.UNPACK_SKIP_ROWS,Ne),Bt.pixelStorei(k.UNPACK_SKIP_IMAGES,ii),R===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(kt),Bt.unbindTexture()},this.initRenderTarget=function(A){Qt.get(A).__webglFramebuffer===void 0&&ae.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ae.setTextureCube(A,0):A.isData3DTexture?ae.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ae.setTexture2DArray(A,0):ae.setTexture2D(A,0),Bt.unbindTexture()},this.resetState=function(){rt=0,Z=0,ot=null,Bt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Ip={type:"change"},Bu={type:"start"},Dp={type:"end"},Vc=new Pi,Lp=new Ln,Wv=Math.cos(70*ie.DEG2RAD),xn=new N,Gn=2*Math.PI,Le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ou=1e-6,Wc=class extends oa{constructor(t,e=null){super(t,e),this.state=Le.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new fn,this._lastTargetPosition=new N,this._quat=new fn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zr,this._sphericalDelta=new Zr,this._scale=1,this._panOffset=new N,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new N,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qv.bind(this),this._onPointerDown=Xv.bind(this),this._onPointerUp=Yv.bind(this),this._onContextMenu=t1.bind(this),this._onMouseWheel=Jv.bind(this),this._onKeyDown=jv.bind(this),this._onTouchStart=$v.bind(this),this._onTouchMove=Qv.bind(this),this._onMouseDown=Zv.bind(this),this._onMouseMove=Kv.bind(this),this._interceptControlDown=e1.bind(this),this._interceptControlUp=n1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Le.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ip),this.update(),this.state=Le.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;xn.copy(e).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=xn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Vc.origin.copy(this.object.position),Vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vc.direction))<Wv?this.object.lookAt(this.target):(Lp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vc.intersectPlane(Lp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ou||this._lastTargetPosition.distanceToSquared(this.target)>Ou?(this.dispatchEvent(Ip),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Gn/60*this.autoRotateSpeed*t:Gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xn.setFromMatrixColumn(e,0),xn.multiplyScalar(-t),this._panOffset.add(xn)}_panUp(t,e){this.screenSpacePanning===!0?xn.setFromMatrixColumn(e,1):(xn.setFromMatrixColumn(e,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(t),this._panOffset.add(xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Xv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dp),this.state=Le.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Le.DOLLY;break;case Ms.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Le.ROTATE}break;case Ms.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Le.PAN}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(Bu)}function Kv(i){switch(this.state){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Jv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Le.NONE||(i.preventDefault(),this.dispatchEvent(Bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Dp))}function jv(i){this.enabled!==!1&&this._handleKeyDown(i)}function $v(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1){this.state=Le.NONE;break}this._handleTouchStartRotate(i),this.state=Le.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1){this.state=Le.NONE;break}this._handleTouchStartPan(i),this.state=Le.TOUCH_PAN;break;default:this.state=Le.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Le.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Le.TOUCH_DOLLY_ROTATE;break;default:this.state=Le.NONE}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(Bu)}function Qv(i){switch(this._trackPointer(i),this.state){case Le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Le.NONE}}function t1(i){this.enabled!==!1&&i.preventDefault()}function e1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function n1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var se="zh";function zu(i){se=i==="en"?"en":"zh"}var ku={\u94F6\u674F\u85AF\u7247\u5DE5\u574A:"Ginkgo Chips Park",\u516C\u56ED\u5C0F\u5356\u90E8:"Park Shop",\u9759\u97F3:"Mute",\u6062\u590D\u58F0\u97F3:"Unmute",\u7EAF\u51C0\u5F55\u5C4F:"Hide controls",\u6062\u590D\u754C\u9762:"Show controls",\u8D27\u67B6:"Shelf",\u672C\u6B21\u9875\u9762\u8D27\u67B6:"Shelf saved for this session only",\u4E00\u952E\u626B\u6536:"Sweep","\u70ED\u5C01 \u2726":"Seal \u2726",\u88C5\u888B\u5DE5\u5177:"Packing tools",\u88C5\u888B\u8FDB\u5EA6:"Bag fill",\u85AF\u7247\u53E3\u5473:"Flavors",\u9001\u7ED9\u8C01:"To",\u6536\u793C\u4EBA\u7684\u540D\u5B57:"Recipient\u2019s name",\u5E78\u8FD0\u997C\u5E72\u7B7E:"Fortune Slip",\u6362\u4E00\u7B7E:"Draw another slip",\u8D34\u7EB8:"Stickers",\u5305\u6750:"Wraps","\u270E \u88C5\u626E\u793C\u888B":"\u270E Style Bag",\u751F\u6210\u793C\u5361:"Gift Card","\u6536\u8FDB\u8D27\u67B6 \xB7 \u518D\u6765\u4E00\u888B":"Shelve & Next",\u8FD4\u56DE\u516C\u56ED:"Back to Park",\u4FDD\u5B58\u56FE\u7247:"Save Image",\u590D\u5236\u6587\u6848:"Copy Note","\u2713 \u5DF2\u590D\u5236":"\u2713 Copied",\u4FDD\u5B58\u5931\u8D25:"Could not save",\u516C\u56ED\u8D27\u67B6:"Park Shelf",\u4F7F\u7528\u4E2D:"In use",\u5DF2\u62E5\u6709:"Owned",\u7ACB\u4F53\u5305\u88C5\u8D4F\u73A9:"Bag gallery",\u5B9A\u5236\u9001\u793C:"Gift studio",\u5E78\u8FD0\u7EB8\u7B7E:"Fortune slip",\u7F16\u8F91\u5E78\u8FD0\u7EB8\u7B7E:"Edit fortune",\u624B\u5199\u7EB8\u7B7E:"Write a note",\u5173\u95ED\u5C0F\u5356\u90E8:"Close shop",\u5546\u54C1\u5206\u7C7B:"Shop departments",\u9001\u793C\u5361\u9884\u89C8:"Gift card preview",\u5173\u95ED\u9884\u89C8:"Close preview",\u5B9A\u5236\u94F6\u674F\u85AF\u7247\u9001\u793C\u5361:"Personalized Ginkgo Chips gift card",\u53EF\u4E92\u52A8\u7684\u4E09\u7EF4\u94F6\u674F\u516C\u56ED:"Interactive ginkgo park","\u70B9\u51FB\u94F6\u674F\u6811\u6447\u843D\u53F6\u7247\uFF0C\u5728\u8349\u576A\u62D6\u52A8\u6536\u96C6\u85AF\u7247":"Tap the tree for leaves. Sweep the lawn to gather crisps.",\u98CE\u5473\u644A\u4F4D:"Stalls",\u516C\u56ED\u4F19\u4F34:"Buddies",\u79CB\u65E5\u8D34\u7EB8:"Stickers",\u9650\u5B9A\u5305\u6750:"Wraps",\u9752\u82D4\u666F\u77F3:"Moss Garden",\u7EA2\u67AB\u704C\u6728:"Scarlet Maple",\u7D2B\u85AF\u82B1\u4E1B:"Lavender Patch",\u77F3\u96EA\u706F\u7B3C:"Snow Lantern",\u70E4\u6A58\u679C\u7BEE:"Citrus Basket",\u6817\u5B50\u6696\u7089:"Chestnut Stove",\u79CB\u65E5\u5C0F\u80A5\u557E:"Autumn Robin",\u6367\u94F6\u674F\u5C0F\u677E\u9F20:"Ginkgo Squirrel",\u62B1\u6817\u5B50\u5C0F\u523A\u732C:"Chestnut Hedgehog",\u56F4\u5DFE\u5C0F\u67F4\u72AC:"Scarf Shiba",\u6253\u76F9\u5C0F\u6A58\u732B:"Bench Tabby",\u91D1\u94F6\u674F\u53F6:"Golden Ginkgo",\u8106\u8106\u661F\u7AE0:"Crunch Star",\u7EA2\u67AB\u4E94\u89D2\u53F6:"Maple Leaf",\u6A61\u679C\u5C0F\u5E3D:"Acorn Cap",\u7CD6\u5FC3\u5C0F\u67FF\u5B50:"Sweet Persimmon",\u7CD6\u7092\u6817\u5B50:"Roast Chestnut",\u6367\u85AF\u7247\u5C0F\u677E\u9F20:"Snack Squirrel",\u6234\u8033\u673A\u6F2B\u6E38\u5C0F\u4EBA:"Headphone Rover",\u53D1\u5446\u5C0F\u4E91\u6735:"Daydream Cloud",\u772F\u773C\u5C0F\u6708\u4EAE:"Sleepy Moon",\u70ED\u7F8E\u5F0F\u5496\u5561\u676F:"Hot Americano",\u590D\u53E4\u62CD\u7ACB\u5F97:"Instant Camera",\u516C\u56ED\u957F\u6905\u5C0F\u7968:"Park Ticket",\u8BF7\u52FF\u6253\u6270\u724C:"Do Not Disturb",\u8FF7\u4F60\u70E4\u6A58\u706F\u7B3C:"Citrus Lantern",\u9650\u5B9A\u9EC4\u91D1\u90AE\u6233:"Golden Postmark",\u7ECF\u5178\u955C\u9762\u94DD\u7B94:"Mirror Foil",\u78E8\u7802\u73CD\u73E0\u4E1D\u5149\u7B94:"Satin Pearl",\u590D\u53E4\u725B\u76AE\u7EB8\u7A97\u888B:"Kraft Window",\u5E7B\u5F69\u5168\u606F\u956D\u5C04\u7B94:"Holographic Foil",\u70EB\u91D1\u9ED1\u5DE7\u793C\u888B:"Obsidian Gold",\u9633\u5149\u539F\u5473:"Sunlit Butter",\u9EC4\u6CB9\u8702\u871C:"Lamp Honey",\u9752\u82D4\u6D77\u82D4:"Matcha Nori",\u7EA2\u67AB\u5FAE\u8FA3:"Maple Chili",\u521D\u96EA\u6D77\u76D0:"Frost Salt",\u66AE\u8272\u7D2B\u85AF:"Dusk Yam",\u70E4\u6A58\u7126\u7CD6:"Toasted Citrus",\u539F\u5473:"Original",\u8702\u871C:"Honey",\u6D77\u82D4:"Nori",\u5FAE\u8FA3:"Spicy",\u521D\u96EA:"Snow",\u7D2B\u85AF:"Yam",\u70E4\u6A58:"Citrus",\u6817\u5B50:"Chestnut",\u7126\u7CD6\u70E4\u6A58\u871C:"Caramelized Citrus",\u8499\u5E03\u6717\u6817\u971C:"Mont Blanc Frost",\u665A\u79CB\u53CC\u85AF\u7119:"Autumn Twin Roast",\u6D77\u76D0\u7126\u7CD6\u725B\u4E73:"Salted Caramel Milk",\u5C71\u6797\u7099\u70E4\u4E03\u5473:"Forest Togarashi",\u79CB\u591C\u871C\u70E4\u7D2B\u85AF:"Honey Roast Yam",\u51B0\u706B\u7EA2\u67AB\u971C\u8FA3:"Frost & Flame",\u516C\u56ED\u91CE\u9910\u6D77\u82D4:"Picnic Nori",\u5F69\u8679\u79CB\u65E5\u5927\u6EE1\u8D2F:"Rainbow Autumn SSR",\u79CB\u65E5\u8C03\u8272\u76D8\u9650\u5B9A:"Autumn Palette",\u7EAF\u8403\u539A\u5207:"Single-Origin Crisps",\u516C\u56ED\u53CC\u62FC\u7279\u8C03:"Park Duo",\u591A\u8272\u73E0\u5149\u9650\u5B9A:"Pearl Edition",\u5168\u606F\u73CD\u85CF\u9650\u5B9A:"Holographic Reserve"};function Oe(i){var t;return se==="en"&&(t=ku[i])!=null?t:i}var Xc=i=>i?(se==="en"?"FOR \xB7 ":"\u81F4 \xB7 ")+i:"";function Np(i){let t=[];for(let e of i.querySelectorAll("*")){for(let n of e.childNodes){if(n.nodeType!==3||!ku[n.textContent.trim()])continue;let s=n.textContent;t.push(()=>n.textContent=s.replace(s.trim(),Oe(s.trim())))}for(let n of["aria-label","alt","placeholder"]){let s=e.getAttribute(n);ku[s]&&t.push(()=>e.setAttribute(n,Oe(s)))}}return()=>{document.documentElement.lang=se==="en"?"en":"zh-CN",document.title=Oe("\u94F6\u674F\u85AF\u7247\u5DE5\u574A"),t.forEach(e=>e())}}var i1=[["leaf","\u91D1\u94F6\u674F\u53F6",0,"#efbc43","M46 79Q26 69 9 43Q5 31 21 22Q35 15 49 30Q61 10 79 19Q96 23 91 37Q82 61 55 77L52 90L46 89Z"],["star","\u8106\u8106\u661F\u7AE0",0,"#edb340","M50 10L63 34L89 39L71 58L74 86L50 74L27 85L30 57L11 40L38 34Z"],["maple","\u7EA2\u67AB\u4E94\u89D2\u53F6",20,"#ce6349","M47 88L46 70L16 59L24 51L11 31L34 39L31 21L43 30L52 7L62 33L73 23L70 43L91 33L80 53L87 61L56 69L53 89Z"],["acorn","\u6A61\u679C\u5C0F\u5E3D",25,"#ae7248","M22 43Q20 23 49 20L56 10L63 13L57 23Q81 25 83 45L76 50Q74 75 50 87Q28 76 26 50Z"],["persimmon","\u7CD6\u5FC3\u5C0F\u67FF\u5B50",25,"#e87a43","M49 29Q72 15 84 36Q96 64 70 79Q54 88 32 79Q8 70 16 44Q19 22 43 28L45 17L53 17Z"],["nut","\u7CD6\u7092\u6817\u5B50",30,"#a16748","M47 13Q55 24 69 31Q89 45 84 66Q79 84 50 85Q22 84 16 68Q10 47 29 33Q41 25 47 13Z"],["cat","\u6253\u76F9\u5C0F\u6A58\u732B",30,"#e9a35f","M17 47L18 17L38 29Q50 25 61 29L80 15L83 45Q95 65 76 77Q51 90 23 77Q8 66 17 47Z"],["squirrel","\u6367\u85AF\u7247\u5C0F\u677E\u9F20",30,"#c48a61","M33 77Q8 75 11 48Q10 24 26 25Q40 27 34 43Q23 52 35 56L42 43L45 18L56 26L65 17L72 33Q85 43 76 58Q85 79 63 84L41 83Z"],["shiba","\u56F4\u5DFE\u5C0F\u67F4\u72AC",35,"#da9257","M16 48L23 13L40 28Q51 25 60 28L79 13L85 48Q84 68 69 74L73 85L33 87L31 76Q12 67 16 48Z"],["roamer","\u6234\u8033\u673A\u6F2B\u6E38\u5C0F\u4EBA",35,"#a9bfac","M25 57Q14 49 20 36Q22 13 48 12Q75 10 80 37L82 53L70 61Q77 67 78 85L23 86Q22 68 34 61Z"],["cloud","\u53D1\u5446\u5C0F\u4E91\u6735",25,"#c6dbe0","M15 68Q2 52 19 42Q15 25 33 25Q44 7 61 20Q74 20 75 36Q97 40 87 61Q85 75 65 72Q49 83 32 73Q20 77 15 68Z"],["moon","\u772F\u773C\u5C0F\u6708\u4EAE",30,"#edc76a","M70 14Q43 31 49 50Q56 70 82 65Q58 94 30 76Q9 63 15 39Q22 13 51 12Z"],["coffee","\u70ED\u7F8E\u5F0F\u5496\u5561\u676F",25,"#d89b75","M20 31L79 31L75 43L70 82Q48 89 31 82L25 44L18 42Z"],["camera","\u590D\u53E4\u62CD\u7ACB\u5F97",35,"#92b8ac","M12 41L21 23L73 20L87 41L89 75L13 80Z"],["ticket","\u516C\u56ED\u957F\u6905\u5C0F\u7968",30,"#f0d49d","M18 24L81 17L86 33Q76 38 87 44L90 73L23 83L20 60Q29 52 19 49Z"],["door","\u8BF7\u52FF\u6253\u6270\u724C",35,"#af91ae","M29 84L28 32Q27 12 48 11Q69 10 72 30L63 35Q62 21 50 21Q39 22 40 34L72 35L77 82Z"],["lantern","\u8FF7\u4F60\u70E4\u6A58\u706F\u7B3C",30,"#e99750","M37 23Q34 8 51 8Q66 8 63 24Q83 26 85 48Q88 70 62 75L57 88L46 84L44 75Q17 72 16 52Q13 30 37 23Z"],["post","\u9650\u5B9A\u9EC4\u91D1\u90AE\u6233",45,"#dfb25f","M14 22L26 24L32 17L42 20L50 13L58 19L69 15L75 23L84 22L82 34L89 41L84 49L90 59L82 65L83 75L70 75L64 84L53 79L44 86L36 79L25 80L24 69L15 64L20 54L12 47L18 38Z"]],io=i1.map(([i,t,e,n,s])=>({id:i,name:t,price:e,color:n,path:s})),Ma=[["classic","\u7ECF\u5178\u955C\u9762\u94DD\u7B94",0,"#cdd5dc"],["pearl","\u78E8\u7802\u73CD\u73E0\u4E1D\u5149\u7B94",45,"#e4cfdf"],["kraft","\u590D\u53E4\u725B\u76AE\u7EB8\u7A97\u888B",55,"#b58b52"],["holo","\u5E7B\u5F69\u5168\u606F\u956D\u5C04\u7B94",75,"#a7c9e5"],["obsidian","\u70EB\u91D1\u9ED1\u5DE7\u793C\u888B",90,"#3c2d31"]].map(([i,t,e,n])=>({id:i,name:t,price:e,color:n})),Gu=new Map;function Hu(){let i=document.createElement("canvas");return i.width=i.height=180,i}function $s(i){if(Gu.has(i))return Gu.get(i);let t=io.find(g=>g.id===i);if(!t)return null;let e=Hu(),n=e.getContext("2d");n.scale(1.65,1.65),n.translate(4,3),n.lineWidth=2.3,n.lineJoin=n.lineCap="round";let s="#523c36",r="#fff2d8";function o(g,y,d=s){let m=new Path2D(g);y&&(n.fillStyle=y,n.fill(m)),d&&(n.strokeStyle=d,n.stroke(m))}function a(g,y,d,m,v){n.fillStyle=v,n.beginPath(),n.ellipse(g,y,d,m,0,0,7),n.fill()}function l(g,y){o("M"+(g-13)+" "+y+"q4 5 8 0m11 0q4 5 8 0"),a(g,y+7,2.1,1.4,s)}switch(o(t.path,t.color),i){case"leaf":o("M50 75Q29 50 18 33M50 75L34 27M51 74L60 27M52 74L80 33",null,"#c18b31");break;case"star":l(50,49),a(36,59,4,2,"#e48768");break;case"maple":o("M50 73L52 25M50 61L25 43M51 61L75 43",null,"#943f30");break;case"acorn":o("M22 44Q22 21 49 21Q77 19 82 44Q53 54 22 44Z","#826548"),o("M33 34l6 5m5-10l7 6m6-7l7 5",null,"#c09b75"),l(51,59);break;case"persimmon":o("M48 29L37 19L48 23L54 15L56 25L71 23L58 33L51 29L39 36Z","#75935c"),l(50,53);break;case"nut":o("M18 65Q50 78 83 64Q79 84 50 84Q27 83 18 65Z","#e1b680"),o("M35 36Q22 50 26 57",null,r);break;case"cat":case"shiba":a(50,61,23,14,r),o("M23 24l4 16 7-8m31 0 10-9-2 15","#d9908c"),l(50,50),i==="cat"?o("M42 30l4 9m8-10-2 11M16 57l12 2m44-2 11-4",null,"#a3633d"):o("M28 71Q50 81 73 68L72 79L59 80L65 89L54 87L49 80L32 81Z","#749e93");break;case"squirrel":a(58,64,13,15,"#eac55f"),o("M50 62l12-5m-11 12 13-5"),a(64,41,2,2,s),o("M19 41q5-11 11-8",null,r);break;case"roamer":a(50,40,21,20,"#e6bc9e"),o("M24 43Q23 14 48 14Q76 12 77 43"),a(25,45,6,11,"#515065"),a(75,45,6,11,"#515065"),l(50,39),o("M34 70l14 11 17-13",null,r);break;case"cloud":l(49,50),a(27,58,5,2,"#e9b8ad");break;case"moon":o("M26 46q6 7 13-1"),a(30,55,5,2,"#e3a580");break;case"coffee":o("M22 34h56v9H22Z","#64483c"),o("M28 49l45-2-2 20-41 2Z",r),a(51,59,5,7,"#916a50"),o("M37 26q-6-5 0-12m13 11q-6-6 0-13");break;case"camera":o("M14 42l73-4v15l-73 5Z","#e7ca9a"),a(52,53,16,17,s),a(52,53,11,12,"#68848a"),a(48,49,4,4,r),o("M24 30h15v7H24Z",r);break;case"ticket":o("M31 44l39-5m-38 12 39-5m-38 12 39-5m-36 5 1 8m30-12 1 8");break;case"door":a(53,57,14,14,r),o("M44 57h18");break;case"lantern":o("M36 24h29M41 30q-17 23 0 39m18-39q18 22 1 39M36 72h30"),a(37,40,3,5,r);break;case"post":n.strokeStyle=s,n.beginPath(),n.arc(51,50,23,0,7),n.stroke(),o("M36 56l12-18 7 11 8-6 6 13Z",r);break}n.save(),n.globalCompositeOperation="source-atop";let c=n.createLinearGradient(14,10,74,95);c.addColorStop(0,"#fff9de52"),c.addColorStop(.38,"#fff1ca10"),c.addColorStop(1,"#69392b12"),n.fillStyle=c,n.fillRect(0,0,100,100),n.restore();let h=Hu(),f=h.getContext("2d"),u=Hu(),p=u.getContext("2d");for(let g=0;g<24;g++){let y=g*Math.PI/12;p.drawImage(e,8*Math.cos(y),8*Math.sin(y))}return p.globalCompositeOperation="source-in",p.fillStyle="#ffffff",p.fillRect(0,0,180,180),f.shadowColor="#45332c60",f.shadowBlur=3,f.shadowOffsetY=3,f.drawImage(u,0,0),f.shadowColor="transparent",f.drawImage(e,0,0),Gu.set(i,h),h}var Te={sunlight:{name:"12\u6708\u9633\u5149\u539F\u5473",short:"\u9633\u5149\u539F\u5473",icon:"\u2600",color:"#e6ac3a",band:"#876321",labelInk:"#fff4c8",chip:"#F7C648",edge:"#BA701D",leaf:"#F8D53E",canopy:["#FFBC3B","#FFD968"],fleck:"#fff2ba",density:145},honey:{name:"\u8DEF\u706F\u9EC4\u6CB9\u8702\u871C\u5473",short:"\u9EC4\u6CB9\u8702\u871C",icon:"\u2B21",color:"#ca893c",band:"#c48426",labelInk:"#291909",chip:"#D9781A",edge:"#8E4016",leaf:"#F8AB39",canopy:["#D87819","#FFC75E"],fleck:"#FFCE60",density:190},nori:{name:"\u9752\u82D4\u6D77\u82D4\u5473",short:"\u9752\u82D4\u6D77\u82D4",icon:"\u2767",color:"#698656",band:"#296144",labelInk:"#f4f6d4",chip:"#86B652",edge:"#526629",leaf:"#C1DC55",canopy:["#9CB746","#EBEA76"],fleck:"#17482B",density:400},maple:{name:"\u665A\u79CB\u7EA2\u67AB\u5FAE\u8FA3\u5473",short:"\u7EA2\u67AB\u5FAE\u8FA3",icon:"\u2739",color:"#bc6043",band:"#b83822",labelInk:"#fff0be",chip:"#E04F2A",edge:"#932D1D",leaf:"#F25A30",canopy:["#BC3223","#FA7131"],fleck:"#A81710",density:335},snow:{name:"\u521D\u96EA\u6D77\u76D0\u5473",short:"\u521D\u96EA\u6D77\u76D0",icon:"\u2744",color:"#749cab",band:"#a6d7ec",labelInk:"#193f58",chip:"#F2ECE0",edge:"#CFB280",leaf:"#FFF1CC",canopy:["#DFBA75","#FFF7E8"],fleck:"#FFFFFF",density:320},yam:{name:"\u66AE\u8272\u7D2B\u85AF\u5473",short:"\u66AE\u8272\u7D2B\u85AF",icon:"\u2727",color:"#A567BA",band:"#623675",labelInk:"#fff1da",chip:"#9B5AB8",edge:"#5A2775",leaf:"#C493D0",canopy:["#A375AD","#F3BF91"],fleck:"#F9D998",density:135},tangerine:{name:"\u70E4\u6A58\u7126\u7CD6\u5473",short:"\u70E4\u6A58\u7126\u7CD6",icon:"\u25C9",color:"#ee8b37",band:"#ab531d",labelInk:"#ffebba",chip:"#F58529",edge:"#aa511b",leaf:"#ffa544",canopy:["#ea822e","#ffd477"],fleck:"#dc6220",density:180},chestnut:{name:"\u7CD6\u7092\u6817\u5B50\u5473",short:"\u7CD6\u7092\u6817\u5B50",icon:"\u25D2",color:"#a87855",band:"#673e30",labelInk:"#fff0ca",chip:"#8E5739",edge:"#553325",leaf:"#c49255",canopy:["#a77145","#e0ac69"],fleck:"#efcc9e",density:135}},Vu={"honey+tangerine":["\u7126\u7CD6\u70E4\u6A58\u871C",["#ffad58","#c78c35"]],"chestnut+snow":["\u8499\u5E03\u6717\u6817\u971C",["#ac7b57","#d9ecf4"]],"chestnut+yam":["\u665A\u79CB\u53CC\u85AF\u7119",["#a06c50","#b782c1"]],"honey+snow":["\u6D77\u76D0\u7126\u7CD6\u725B\u4E73",["#f8d8cc","#dfa9a2","#fff0c6"]],"maple+nori":["\u5C71\u6797\u7099\u70E4\u4E03\u5473",["#41926b","#ac352c"]],"honey+yam":["\u79CB\u591C\u871C\u70E4\u7D2B\u85AF",["#9053aa","#ecad3c"]],"maple+snow":["\u51B0\u706B\u7EA2\u67AB\u971C\u8FA3",["#b7e3f5","#df5435"]],"nori+sunlight":["\u516C\u56ED\u91CE\u9910\u6D77\u82D4",["#f9cc57","#659b61"]]};function Qe(i){let t=Object.keys(Te).filter(c=>i[c]>0).sort((c,h)=>i[h]-i[c]),e=t[0],n=[...t].sort().join("+"),s=t.reduce((c,h)=>c+i[h],0),r=t.length===2&&i[t[1]]*4>=s&&Vu[n],o=t.length>=5?"SSR":t.length>=3?"SR+":t.length===2?"SR":"R",a=r?r[0]:o==="SSR"?"\u5F69\u8679\u79CB\u65E5\u5927\u6EE1\u8D2F":o==="SR+"?"\u79CB\u65E5\u8C03\u8272\u76D8\u9650\u5B9A":t.map(c=>Oe(Te[c].short)).join(" \xD7 "),l={R:"\u7EAF\u8403\u539A\u5207",SR:"\u516C\u56ED\u53CC\u62FC\u7279\u8C03","SR+":"\u591A\u8272\u73E0\u5149\u9650\u5B9A",SSR:"\u5168\u606F\u73CD\u85CF\u9650\u5B9A"}[o];return{parts:t,main:e,title:Oe(a),edition:Oe(l),rank:o,stars:{R:"\u2605",SR:"\u2605\u2605","SR+":"\u2605\u2605+",SSR:"\u2605\u2605\u2605"}[o],colors:r?r[1]:t.map(c=>Te[c].color),discovery:o==="R"?e:r?n:o==="SSR"?"rainbow":null}}function je(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function ke(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function wn(i,t=!1){let e=new Bo(i);return e.colorSpace=t?Fn:Sn,e.anisotropy=4,e}function Up(i,t,e=17){let n=ke(256),s=n.getContext("2d"),r=je(e);s.fillStyle="#eee9dc",s.fillRect(0,0,256,256);let o=i==="wood"||i==="bark";for(let l=0;l<(o?2200:4800);l++){let c=r()*256,h=r()*256;s.globalAlpha=.05+r()*.25,s.strokeStyle=r()<.45?"#ffffef":"#786849",s.lineWidth=.4+r()*1.6,s.beginPath(),s.moveTo(c,h),i==="bark"?s.bezierCurveTo(c+3,h+5,c-3,h+12,c+r()*3,h+6+r()*18):i==="wood"?s.bezierCurveTo(c+8,h-2,c+19,h+2,c+8+r()*42,h):s.lineTo(c+(i==="grass"?2:1),h+(i==="grass"?-4:r()*2)),s.stroke()}if(t==="gouache"){for(let l=0;l<300;l++)s.globalAlpha=.09,s.fillStyle=r()<.5?"#e2bf81":"#fffbea",s.beginPath(),s.ellipse(r()*256,r()*256,4+r()*12,2+r()*4,-.4,0,7),s.fill();if(i==="grass")for(let l=0;l<55;l++)s.globalAlpha=.25,s.fillStyle="#fff8bd",s.beginPath(),s.ellipse(r()*256,r()*256,4+r()*11,3+r()*6,-.4,0,7),s.fill()}let a=wn(n);return a.wrapS=a.wrapT=Ir,a}function Fp(i,t=111){let e=ke(128),n=e.getContext("2d"),s=je(t),r=Te[i],o=n.createRadialGradient(64,64,0,64,64,61);o.addColorStop(0,r.chip),o.addColorStop(.7,r.chip),o.addColorStop(.84,r.chip),o.addColorStop(1,r.edge),n.fillStyle=o,n.fillRect(0,0,128,128);for(let a=0;a<550;a++){let l=s()*128,c=s()*128,h=.4+s()*1.65;n.fillStyle="#97561c55",n.beginPath(),n.ellipse(l,c,h,h*.78,0,0,7),n.fill(),n.fillStyle="#ffe49a88",n.beginPath(),n.ellipse(l-.24,c-.46,h*.72,h*.5,0,0,7),n.fill()}n.fillStyle=r.fleck;for(let a=0;a<r.density;a++)n.globalAlpha=.35+s()*.6,n.fillRect(s()*128,s()*128,.5+s()*2,.6+s()*1.8);if(n.globalAlpha=1,["honey","yam","chestnut","tangerine"].includes(i)){n.lineCap="round";for(let a=0;a<7;a++){let l=23+s()*74,c=21+s()*79;n.beginPath(),n.moveTo(l,c),n.quadraticCurveTo(l+6,c-5,l+(i==="yam"?22:17),c-2),n.lineWidth=2.6,n.strokeStyle="#b86d2266",n.stroke(),n.lineWidth=i==="chestnut"?1.6:.9,n.strokeStyle=i==="chestnut"?"#efd1a7cc":"#ffe195cc",n.stroke()}}return n.fillStyle=r.fleck,n.fillRect(0,0,7,7),wn(e)}function Xu(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(s),i.scale(n/100,n/100),i.strokeStyle=o,i.lineWidth=2,i.beginPath(),i.moveTo(-8,33),i.quadraticCurveTo(-1,15,0,0),i.stroke(),i.fillStyle=r,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-12,-12,-43,-18,-54,-44),i.bezierCurveTo(-62,-58,-31,-79,-12,-77),i.quadraticCurveTo(-5,-77,0,-61),i.quadraticCurveTo(4,-83,18,-81),i.bezierCurveTo(37,-81,65,-65,60,-53),i.bezierCurveTo(52,-30,21,-15,0,0),i.fill(),i.stroke(),i.lineWidth=.8;for(let a=-4;a<=4;a++)i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(a*5,-33,a*11,-70+Math.abs(a)*3),i.stroke();i.restore()}function qu(i,t,e,n,s,r,o,a){i.save(),i.translate(t,e),i.rotate(s),i.scale(n/250,n/250);let l=new Path2D;l.moveTo(-118,-38),l.bezierCurveTo(-77,-91,15,-68,64,-36),l.bezierCurveTo(127,-17,144,1,98,43),l.bezierCurveTo(14,94,-70,47,-115,8),l.quadraticCurveTo(-137,-15,-118,-38),l.closePath(),i.fillStyle=o,i.translate(0,8),i.fill(l),i.translate(0,-8),i.fillStyle=r,i.fill(l),i.strokeStyle=o,i.lineWidth=3,i.stroke(l),i.clip(l);for(let c=-150;c<160;c+=20)i.strokeStyle="#9c612c",i.lineWidth=2.5,i.beginPath(),i.moveTo(c,-100),i.bezierCurveTo(c-38,-20,c+6,17,c+40,96),i.stroke(),i.strokeStyle="#ffe4a0",i.lineWidth=5,i.translate(5,0),i.stroke(),i.translate(-5,0);for(let c=0;c<195;c++)i.fillStyle=c%3?o:"#fff6d2",i.globalAlpha=.4+a()*.42,i.fillRect(a()*270-135,a()*160-80,1+a()*3,1+a()*2);i.restore()}function Op(){let i=ke(768,110),t=i.getContext("2d");t.fillStyle="#435241",t.fillRect(0,0,768,110),t.strokeStyle="#d7ba78",t.lineWidth=3,t.strokeRect(8,8,752,94),t.fillStyle="#fae6b1",t.textAlign="center",t.font="bold 44px Georgia",t.fillText("GINKGO  CHIPS  PARK",384,65),t.font="17px Georgia",t.fillText("B O T A N I C A L    C O L L E C T I O N     \u2022     1 2",384,89);for(let e of[23,745])t.beginPath(),t.arc(e,55,5,0,7),t.fill();return wn(i)}var qc;function Bp(){if(!qc){let n=new Float32Array(393216),s=ke(512,768),r=ke(512,768),o=ke(512,768),[a,l,c]=[s,r,o].map(y=>y.getContext("2d")),h=a.createImageData(512,768),f=l.createImageData(512,768),u=c.createImageData(512,768);for(let y=0;y<768;y++)for(let d=0;d<512;d++){let m=d/511,v=y/767,b=Math.min(m,1-m),x=Math.min(v,1-v),w=v<.1||v>.905,S=Math.cos(2*Math.PI*48*m),_=Math.exp(-((b*.7-x)**2)/38e-5)*Math.exp(-3.8*(b+x)),M=Math.sin(32*m+17*v+2*Math.sin(8*v)),D=Math.sin(21*m-27*v),E=.14*M+.09*D+.16*Math.exp(-20*M*M),P=Math.exp(-((Math.abs(m-.5)-.028)**2)/15e-6);n[y*512+d]=w?2*S:3.9*_+E*(.4+.9*(1-2*b))+.5*P;let U=b>.033&&b<.041||Math.abs(x-.124)<.003,L=Math.max(_,Math.max(0,-M-.77)*3),F=w||U,X=F?.134-.008*S:.252+.019*D+.018*L,rt=F?.95+.012*S:.27+.047*D,Z=(y*512+d)*4,ot=Math.round(255*X),j=Math.round(255*rt);f.data.set([ot,ot,ot,255],Z),u.data.set([j,j,j,255],Z)}for(let y=0;y<768;y++)for(let d=0;d<512;d++){let m=n[y*512+Math.max(0,d-1)]-n[y*512+Math.min(511,d+1)],v=n[Math.min(767,y+1)*512+d]-n[Math.max(0,y-1)*512+d],b=Math.hypot(m,v,1);h.data.set([128+127*m/b,128+127*v/b,128+127/b,255],4*(y*512+d))}a.putImageData(h,0,0),l.putImageData(f,0,0),c.putImageData(u,0,0);let p=new Uint8Array(512*768),g=new Uint8Array(512*768);for(let y=0;y<p.length;y++)p[y]=u.data[4*y],g[y]=f.data[4*y];qc={normal:s,rough:r,metal:o,metalBytes:p,roughBytes:g}}function i(t,e){let n=wn(qc[t],!0);return n.name=e,n}return{crinkleNormal:i("normal","crinkleNormal"),foilRoughness:i("rough","foilRoughness"),foilMetalness:i("metal","foilMetalness")}}var so;function Wu(i,t,e){let n=new $i(i,t,e,Jn,Kn);return n.mapping=$r,n.needsUpdate=!0,n}function s1(i=!1){if(i&&so)return Wu(so,128,64);let t=1024,e=512,n=ke(t,e),s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,e);for(let[c,h]of[[0,"#686562"],[.38,"#787471"],[.52,"#9d9692"],[1,"#cbc3bc"]])r.addColorStop(c,h);s.fillStyle=r,s.fillRect(0,0,t,e);for(let[c,h,f,u,p,g]of[[145,86,186,42,-.36,"#ffffff"],[398,147,51,132,-.32,"#ffeacd"],[624,136,40,144,.24,"#eaf6ff"],[904,159,58,112,-.24,"#fff0e8"]])s.save(),s.translate(c,h),s.rotate(p),s.shadowBlur=15,s.shadowColor=g,s.fillStyle=g,s.fillRect(-f/2,-u/2,f,u),s.restore();let o=s.getImageData(0,0,t,e).data,a=new Uint16Array(o.length),l=Array.from({length:256},(c,h)=>{let f=h<=10?h/3294.6:((h/255+.055)/1.055)**2.4;return Lo.toHalfFloat(f+1.2*ie.smoothstep(h,204,255))});for(let c=0;c<e;c++)for(let h=0;h<t;h++){let f=4*(c*t+h),u=4*((e-1-c)*t+h);for(let p=0;p<3;p++)a[u+p]=l[o[f+p]];a[u+3]=15360}if(!so){so=new Uint16Array(8192*4);for(let c=0;c<64;c++)for(let h=0;h<128;h++){let f=4*(c*128+h),u=4*((c*8+4)*t+h*8+4);for(let p=0;p<4;p++)so[f+p]=a[u+p]}}return i?Wu(so,128,64):Wu(a,t,e)}function Yu(i,t=!1){let e=s1(t),n=new eo(i);try{return n.fromEquirectangular(e)}finally{n.dispose(),e.dispose()}}function kp(){let i=ke(128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,"#ffb02c00"],[.54,"#ffbd4330"],[.74,"#ffba40a0"],[.8,"#ffe39ac9"],[.87,"#ffc45558"],[1,"#ffb63a00"]])e.addColorStop(n,s);return t.fillStyle=e,t.fillRect(0,0,128,128),wn(i)}function zp(){let i=ke(144),t=i.getContext("2d"),e=je(841);for(let n=0;n<5200;n++)t.fillStyle=n%2?"#58381c22":"#ffffff50",t.fillRect(e()*144,e()*144,1,e()*1.7+.4);return i}function Gp(i,t){let e={pearl:[.32,.47],kraft:[.035,.78],holo:[.53,.21],obsidian:[.28,.41]}[t];if(!e)return{metal:i.foilMetalness,rough:i.foilRoughness};let{metalBytes:n,roughBytes:s,metal:r}=qc;function o(a,l,c){let h=ke(r.width,r.height),f=h.getContext("2d"),u=f.createImageData(h.width,h.height);for(let p=0;p<a.length;p++){let g=1-ie.smoothstep(n[p]/255,.33,.91),y=a[p]/255,d=ie.lerp(y,l+.32*(y-c),g)*255,m=4*p;u.data[m]=u.data[m+1]=u.data[m+2]=d,u.data[m+3]=255}return f.putImageData(u,0,0),wn(h,!0)}return{metal:o(n,e[0],.27),rough:o(s,e[1],.25)}}var Zu={sunlight:["#ffe27e","#f5b936","#532a42"],honey:["#ffcb47","#dc8b1e","#51301f"],nori:["#79bf84","#2d7350","#163c36"],maple:["#f47857","#c73a28","#501e30"],tangerine:["#ffc178","#ec7c29","#553522"],chestnut:["#ca9b72","#926247","#432923"],yam:["#d9adde","#824997","#40204f"],snow:["#c6e8fb","#5692c4","#193c62"]};function ro(i){let t=Object.values(i).reduce((e,n)=>e+n,0);return{count:t,grams:t===18?68:96,crunch:t===18?98:99}}function Ku(i){return!!i&&typeof i.batch=="string"&&typeof i.date=="string"&&i.counts&&Object.entries(i.counts).every(([t,e])=>Object.hasOwn(Zu,t)&&Number.isSafeInteger(e)&&e>=0)&&[18,36].includes(ro(i.counts).count)}function ba(i){return typeof i.photo=="string"&&/^data:image\/[a-z0-9.+-]+(?:;[^,]*)?,./i.test(i.photo)}var r1={crown:{x:367,y:536,angle:-.12,width:230,height:74,shadow:6},weight:{x:661,y:537,angle:.12,rx:111,ry:58,stroke:4}},{crown:Tn,weight:oo}=r1,Ts=206,Hp=[[139,885,-.055],[885,885,.055],[136,645,-.065],[888,645,.065]];function o1(i){let t=Qe(i).parts,e=t.reduce((r,o)=>r+i[o],0),n=t.map(r=>{let o=100*i[r]/e;return{key:r,count:i[r],percent:Math.floor(o),fraction:o%1}}),s=100-n.reduce((r,o)=>r+o.percent,0);return[...n].sort((r,o)=>o.fraction-r.fraction).slice(0,s).forEach(r=>r.percent++),n}var Sa,Ju,wa;function a1(){if(Sa)return Sa;Sa=ke(1024,1536);let i=Sa.getContext("2d"),t=je(731);for(let e=0;e<23e3;e++)i.fillStyle=e%2?"#fff8e324":"#5a3b2016",i.fillRect(t()*1024,t()*1536,1.5,1.5);return Sa}function Vp(i,t=[]){let e=ke(256,384),n=e.getContext("2d");if(n.scale(.25,.25),n.fillStyle="#dbdbdb",n.fillRect(0,0,1024,1536),n.fillStyle="#494949",i)n.fillRect(64,185,896,1170);else{n.fillRect(90,190,844,250),n.fillRect(0,1012,1024,340);for(let[s,r]of t.slice(0,4).entries()){let o=$s(r);if(!o)continue;let[a,l,c]=Hp[s];n.save(),n.translate(a,l),n.rotate(c),n.globalCompositeOperation="destination-out",n.drawImage(o,-Ts/2,-Ts/2,Ts,Ts),n.restore()}}return n.globalCompositeOperation="destination-over",n.fillStyle="#202020",n.fillRect(0,0,1024,1536),wn(e,!0)}function Yc(i){if(Ju)return Ju;let t=ke(512,768),e=t.getContext("2d"),n=ke(512,768),s=n.getContext("2d");s.scale(.5,.5),s.translate(Tn.x,Tn.y),s.rotate(Tn.angle),s.fillStyle="#888",s.beginPath(),s.roundRect(-Tn.width/2,-Tn.height/2,Tn.width,Tn.height,27),s.fill(),s.fillStyle="#fff",s.textAlign="center",s.font='bold 33px Georgia, "Songti SC", serif',s.fillText("\u265B GOLD CUT",0,12,202),e.drawImage(i.image,0,0);let r=[Math.floor(Tn.x/2)-70,Math.floor(Tn.y/2)-40,140,80],o=s.getImageData(...r),a=e.getImageData(...r);for(let c=1;c<79;c++)for(let h=1;h<139;h++){let f=4*(c*140+h),u=p=>o.data[p]*o.data[p+3]/255;a.data[f]+=(u(f-4)-u(f+4))*.42,a.data[f+1]+=(u(f+560)-u(f-560))*.42}e.putImageData(a,r[0],r[1]);let l=wn(t,!0);return l.name="GOLD CUT emboss",l.userData.shared=!0,Ju=l}function Wp(){if(wa)return wa;let i=ke(256,384),t=i.getContext("2d"),e=t.createImageData(i.width,i.height);for(let n=0;n<i.height;n++)for(let s=0;s<i.width;s++){let r=(s+.53*n)/37,o=(s-.9*n)/62,a=126+83*Math.sin(r)+33*Math.cos(o);e.data.set([a,a,a,255],(n*i.width+s)*4)}return t.putImageData(e,0,0),wa=wn(i,!0),wa.userData.shared=!0,wa}function l1(i,t,e){let n=(t==null?void 0:t.counts)||{[i]:36},s=o1(n),r=Te[s[0].key],o=ke(1024,1536),a=o.getContext("2d"),l=je(731),c=s[0].key,h=ro(n),f=(t==null?void 0:t.gift)||{},u=f.skin||"classic",[p,g,y]={kraft:["#dfbe8b","#a97d50","#493822"],obsidian:["#514046","#211d23","#edcf86"],pearl:["#f3e3dc","#cbbcd1","#53465e"]}[u]||Zu[c],d=Qe(n),m="#fff4da",v="#e9be62";function b(_,M,D,E,P){a.fillStyle=_,a.fillRect(M,D,E,P)}function x(_,M,D,E,P=y,U=860,L='Georgia, "Songti SC", serif',F="center"){a.textAlign=F,a.fillStyle=P,a.font="bold "+E+"px "+L,a.fillText(_,M,D,U)}function w(_){b(y,75,_,874,3),b(v,75,_+8,874,2)}let S=a.createLinearGradient(0,0,974,1460);if(d.parts.length===1||["kraft","obsidian","pearl"].includes(u))S.addColorStop(0,p),S.addColorStop(.32,p),S.addColorStop(1,g);else{let _=d.rank==="SSR"?["#e6a4c6","#b090df","#80c6d5","#b3d88c","#efd088","#eca39a"]:d.colors;_.forEach((M,D)=>S.addColorStop(D/(_.length-1),M))}if(b(S,0,0,1024,1536),d.parts.length>1||u==="holo"){a.save(),a.translate(512,768),a.rotate(-.44);let _=d.rank==="SSR"||u==="holo";for(let M=-1400,D=0;M<1400;M+=_?70:122,D++)if(b(_?["#fffaec44","#b1ffef55","#dfc2ff55"][D%3]:"#fff7d736",M,-1300,_?24:38,2600),_)for(let E=-1e3;E<1060;E+=74){let P=E+D%2*34;a.fillStyle="#fffbeaaf",a.beginPath(),a.moveTo(M,P-11),a.lineTo(M+3,P-2),a.lineTo(M+10,P),a.lineTo(M+3,P+2),a.lineTo(M,P+11),a.lineTo(M-3,P+2),a.lineTo(M-10,P),a.lineTo(M-3,P-2),a.closePath(),a.fill()}a.restore()}a.save();for(let _=0;_<85;_++){let M=l()*1024,D=152+l()*1200,E=4+l()*12;if(a.strokeStyle=c==="snow"?"#effcffe0":c==="maple"?"#ffdc77":"#fff2ad9a",a.lineWidth=3,c==="nori")a.fillStyle="#275b4555",a.save(),a.translate(M,D),a.rotate(l()*2),a.fillRect(-E/2,-3,E,6),a.restore();else if(c==="maple"&&_%3===0)a.fillStyle="#a62c31",a.beginPath(),a.moveTo(M-E,D),a.quadraticCurveTo(M,D+E*1.2,M+E,D-E),a.quadraticCurveTo(M,D,M-E,D),a.fill();else if(c==="snow"||c==="maple"||c==="sunlight")for(let P=0;P<(c==="snow"?3:2);P++){let U=P*Math.PI/(c==="snow"?3:2);a.beginPath(),a.moveTo(M-E*Math.cos(U),D-E*Math.sin(U)),a.lineTo(M+E*Math.cos(U),D+E*Math.sin(U)),a.stroke()}else if(c==="yam")a.strokeStyle="#edd38aaa",a.beginPath(),a.ellipse(M,D,E,E*.48,-.58,0,Math.PI*2),a.stroke();else if(_<22){let P=_*49;a.fillStyle="#fbef99",a.beginPath(),a.roundRect(P,110,21,64+E*4,10),a.fill()}}if(a.restore(),a.strokeStyle=v,a.lineWidth=8,a.strokeRect(38,184,948,1168),a.strokeStyle="#fff3be",a.lineWidth=2,a.strokeRect(46,191,932,1154),e){b(u==="obsidian"?"#30262aee":"#fff3d7ee",64,183,896,1172),b("#bbc3c9",494,155,32,1237),b("#f6f8f6",501,155,6,1237),b("#8f939d",522,155,3,1237),x(se==="en"?"PARK FIELD NOTES":"\u516C \u56ED \u91C7 \u96C6 \u5236 \u9020",512,252,69),x("PARK GINKGO   /   FIELD NOTES",512,321,35),w(360),x(d.title,273,438,45,y,405),x((se==="en"?"INGREDIENTS \xB7 ":"\u6210\u5206\u8868 \xB7 ")+d.rank,726,438,42,y,330);let _={sunlight:"12\u6708\u516C\u56ED\u9633\u5149",honey:"\u8DEF\u706F\u9EC4\u6CB9\u8702\u871C",nori:"\u9752\u82D4\u6D77\u82D4",maple:"\u665A\u79CB\u7EA2\u67AB",snow:"\u521D\u96EA\u6D77\u76D0",yam:"\u66AE\u8272\u7D2B\u85AF",tangerine:"\u70E4\u6A58\u7126\u7CD6",chestnut:"\u7CD6\u7092\u6817\u5B50"},M=500;for(let U of s)x(se==="en"?Oe(Te[U.key].short):_[U.key],96,M,s.length>6?35:46,y,365,void 0,"left"),b(Te[U.key].band,576,M-17,126*U.percent/100,11),x(U.percent+"%",834,M,s.length>6?38:53,y,139,void 0,"right"),M+=s.length>6?42:s.length>4?52:60;M=Math.max(M+10,700),w(M);let D=[["\u79CB\u98CE\u9165\u8106\u5EA6",h.crunch+"%"],["\u7CBE\u795E\u5185\u8017","0 g"],["\u79CB\u65E5\u591A\u5DF4\u80FA","MAX"]];for(let[U,L]of D)M+=52,x(se==="en"?{\u79CB\u98CE\u9165\u8106\u5EA6:"CRISP",\u7CBE\u795E\u5185\u8017:"OVERTHINKING",\u79CB\u65E5\u591A\u5DF4\u80FA:"AUTUMN DOPAMINE"}[U]:U,96,M,42,y,348,void 0,"left"),x(L,834,M,48,y,244,void 0,"right");(t==null?void 0:t.king)>0&&(M+=45,x(se==="en"?"\u265B GOLD CUT":"\u265B \u91D1\u738B\u539A\u5207",96,M,35,y,340,void 0,"left"),x(String(t.king)+(se==="en"?"":" \u679A"),834,M,38,y,200,void 0,"right")),w(M+23),x((t==null?void 0:t.date)||(se==="en"?"Park harvest":"\u516C\u56ED\u91C7\u96C6"),295,1149,40,y,387),x((t==null?void 0:t.batch)||(se==="en"?"Fresh batch":"\u73B0\u573A\u88C5\u888B"),739,1149,39,y,340),x(se==="en"?"HARVEST DATE":"\u91C7 \u96C6 \u65E5 \u671F",294,1190,22),x("B A T C H",737,1190,23);let E=je(Number(((t==null?void 0:t.batch)||"17").replace(/\D/g,""))||17),P=564;for(;P<883;){let U=2+Math.floor(E()*5);b(y,P,1240,U,78),P+=U+2+Math.floor(E()*3)}x("GINKGO POP! LAB",286,1321,25)}else{x("P A R K   G I N K G O   /   S N A C K   C L U B",512,247,26,y),x("GINKGO POP!",512,366,127,y,882,'"Arial Rounded MT Bold","Avenir Next",sans-serif'),x(se==="en"?"Kettle-Cut Autumn Crisps":"\u516C \u56ED \u94F6 \u674F \u539A \u5207 \u85AF \u7247",512,434,40,y),a.beginPath();for(let D=0;D<=240;D++){let E=D*Math.PI/120,P=1+.034*Math.cos(16*E),U=512+356*P*Math.cos(E),L=741+244*P*Math.sin(E);D?a.lineTo(U,L):a.moveTo(U,L)}a.closePath(),a.fillStyle=m,a.fill(),a.strokeStyle=v,a.lineWidth=9,a.stroke(),Xu(a,469,772,257,-.54,"#f4c559",y),Xu(a,562,713,221,.32,"#ffd776",y),qu(a,598,796,351,-.4,r.chip,y,l),qu(a,439,861,311,.12,Te[d.parts[1]||c].chip,y,l),a.save(),a.translate(oo.x,oo.y),a.rotate(oo.angle);let _=a.createLinearGradient(-90,-45,75,51);_.addColorStop(0,"#f5c75b"),_.addColorStop(.44,"#fff9cb"),_.addColorStop(1,"#deaf46"),a.fillStyle=_,a.strokeStyle=y,a.lineWidth=oo.stroke,a.beginPath(),a.ellipse(0,0,oo.rx,oo.ry,0,0,7),a.fill(),a.stroke(),x(h.grams+" g",0,1,48),x(h.count+(se==="en"?" crisps":"\u7247\u88C5"),0,32,26),a.restore(),b(r.band,0,1012,1024,232),x(d.title,512,1141,84,r.labelInk,866),x(d.edition,512,1204,32,r.labelInk);let M=a.createLinearGradient(250,1256,775,1338);if(M.addColorStop(0,"#bc8637"),M.addColorStop(.38,"#fff4bf"),M.addColorStop(1,"#dfae54"),a.beginPath(),a.roundRect(261,1268,502,76,36),a.fillStyle=M,a.fill(),a.strokeStyle=y,a.lineWidth=3,a.stroke(),x(d.stars+"  "+d.rank,512,1322,49,y),(t==null?void 0:t.king)>0){a.save(),a.translate(Tn.x,Tn.y),a.rotate(Tn.angle);for(let[D,E]of[[Tn.shadow,"#925c2d"],[0,M]])a.fillStyle=E,a.beginPath(),a.roundRect(-Tn.width/2,D-Tn.height/2,Tn.width,Tn.height,27),a.fill();x("\u265B GOLD CUT",0,12,33,"#60401d",202),a.restore()}}for(let _ of[0,1390]){let M=a.createLinearGradient(0,_,1e3,_+50);for(let[D,E]of[[0,"#dce3ec"],[.23,"#ffffff"],[.48,"#9ca8b8"],[.76,"#f2f6fb"],[1,"#c0cbd6"]])M.addColorStop(D,E);b(u==="obsidian"?"#d5ad59":M,0,_,1024,_?146:154);for(let D=0;D<1024;D+=1024/48)b("#ffffffc2",D,_,3,_?146:154),b("#64768880",D+6,_,3,_?146:154)}return a.drawImage(a1(),0,0),o}function Xp(i,t,e,n=!1,s={}){let r=(e==null?void 0:e.gift)||{},o=Qe((e==null?void 0:e.counts)||{[t]:36}),a=s.canvas||(s.canvas=l1(t,e,n)),l=!s.texture,c=s.texture||(s.texture=wn(ke(1024,1536))),h=c.image.getContext("2d"),f=Xc(r.recipient);if(l&&h.drawImage(a,0,0),l||f!==s.name){let g=n?1210:1152,y=n?95:84;l||h.drawImage(a,0,g,1024,y,0,g,1024,y),h.textAlign="center",n?(h.font='bold 36px Georgia,"Songti SC",serif',h.fillStyle=r.skin==="obsidian"?"#edcf86":"#48312e",h.fillText(f||(se==="en"?"SENET\u2019S STUDIO":"\u8D5B\u5C3C\u7279\u7684\u9020\u7269\u9986"),286,1283,371)):f&&(h.fillStyle="#fff0c2",h.fillRect(68,1152,888,84),h.fillStyle="#54342e",h.font='bold 58px Georgia,"Songti SC",serif',h.fillText(f,512,1214,844)),s.name=f}let u=r.stickers||[],p=u.join(",");return!n&&(l||p!==s.stickers)&&(l||h.drawImage(a,0,498,1024,545,0,498,1024,545),u.slice(0,4).forEach((g,y)=>{let d=$s(g);if(!d)return;let[m,v,b]=Hp[y];h.save(),h.translate(m,v),h.rotate(b),h.shadowColor="#25151a58",h.shadowBlur=14,h.shadowOffsetY=7,h.drawImage(d,-Ts/2,-Ts/2,Ts,Ts),h.restore()}),s.stickers=p),c.needsUpdate=!0,Object.assign(c.userData,{flavor:t,lang:se,dedication:f,rank:o.rank,goldCut:((e==null?void 0:e.king)||0)>0,batch:(e==null?void 0:e.batch)||""}),c.name=n?"\u80CC\u9762\u6210\u5206\u8868":"\u6B63\u9762\u5305\u88C5",c}function qp(i,t){i.updateMatrixWorld(!0);let e=new Set(Object.values(t)),n=[];for(let[o,a]of Object.entries(t)){let p=function(g){var d;if(g!==a&&(e.has(g)||!g.visible))return;let y=(d=g.geometry)==null?void 0:d.attributes.position;if(y&&g.isMesh&&!g.material.transparent&&!g.userData.ink){let m=new on;for(let v=0;v<(g.isInstancedMesh?g.count:1);v++){f.copy(g.matrixWorld),g.isInstancedMesh&&(g.getMatrixAt(v,u),f.multiply(u));for(let b=0;b<y.count;b++)h.fromBufferAttribute(y,b).applyMatrix4(f),(o!=="trunk"||h.y<=.68)&&m.expandByPoint(h)}m.isEmpty()||(l.union(m),c.push(m))}for(let m of g.children)p(m)},l=new on,c=[],h=new N,f=new be,u=new be;p(a),n.push({id:o,node:a,bounds:l,parts:c})}function s(){return n.filter(o=>o.node.visible)}function r(o,a,l,c){if(Math.abs(o)+l>3.34||Math.abs(a)+l>2.37)return!1;for(let{id:h,bounds:f,node:u}of c)if(h==="bag"){if(Math.hypot(o-u.position.x,a-u.position.z)<.76+l)return!1}else{let p=Math.max(f.min.x-o,0,o-f.max.x),g=Math.max(f.min.z-a,0,a-f.max.z);if(p*p+g*g<(l+.025)**2)return!1}return!0}return{obstacles:s,clear:r,entities:n}}var Ta=new N;function ci(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ta.copy(t),Ta[n]=0,Ta.normalize();let c=.5*o/(o+a),h=1-Ta.angleTo(i)/l;return Math.sign(Ta[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Zc=class i extends Ii{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,y=new N,d=.5/o;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:y.set(1,0,0),p[v+0]=ci(y,c,"z","y",r,n),p[v+1]=1-ci(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),p[v+0]=1-ci(y,c,"z","y",r,n),p[v+1]=1-ci(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),p[v+0]=1-ci(y,c,"x","z",r,t),p[v+1]=ci(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[v+0]=1-ci(y,c,"x","z",r,t),p[v+1]=1-ci(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[v+0]=1-ci(y,c,"x","y",r,t),p[v+1]=1-ci(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),p[v+0]=ci(y,c,"x","y",r,t),p[v+1]=1-ci(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function ju(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ie;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Yp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][u]);let g=Yp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Yp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new kn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let y=h.getComponent(u,g);a.setComponent(u+f,g,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Zp(i){let t=ke(512),e=t.getContext("2d"),n=je(i+415);e.fillStyle="#000",e.fillRect(0,0,512,512);for(let s=0;s<30;s++){let r=n()*512,o=n()*512;for(let a=0;a<8;a++)e.fillStyle="rgba(255,255,255,"+(.17+.38*n())+")",e.beginPath(),e.ellipse(r+(n()-.5)*58,o+(n()-.5)*37,3+n()*9,2+n()*5,-.55,0,Math.PI*2),e.fill()}return wn(t,!0)}function Kp(i,t){let e=i.onBeforeCompile.bind(i);i.dappleMap=t,i.onBeforeCompile=n=>{e(n),n.uniforms.parkLightMask={value:t},n.vertexShader=`varying vec2 vLawnUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLawnUV=(modelMatrix*vec4(transformed,1.)).xz/vec2(6.88,4.98)+0.5;`),n.fragmentShader=`varying vec2 vLawnUV; uniform sampler2D parkLightMask;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float sunPatch=texture2D(parkLightMask,vLawnUV).r; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.81,.29),.55*sunPatch);`)}}function As(){let i=ke(96),t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,47);return e.addColorStop(0,"rgba(255,248,197,1)"),e.addColorStop(.2,"rgba(255,203,103,.76)"),e.addColorStop(.54,"rgba(255,153,50,.26)"),e.addColorStop(1,"rgba(255,142,37,0)"),t.fillStyle=e,t.fillRect(0,0,96,96),wn(i)}function Jp(i,t,e,n,s){var y;let r=[],o=[],a=new N,l=a.clone(),c=a.clone(),h=a.clone(),f=a.clone(),u=0;for(let d of[i,t,e]){d===e&&(u=r.length/3),d.updateWorldMatrix(!0,!0);for(let m of d.children){if(!m.isMesh||d===i&&m.material!==n||d===t&&m.material!==s)continue;let v=m.geometry,b=v.attributes.position,x=v.index;for(let w=0;w<((y=x==null?void 0:x.count)!=null?y:b.count);w+=3){for(let[S,_]of[[0,a],[1,l],[2,c]])_.fromBufferAttribute(b,x?x.getX(w+S):w+S).applyMatrix4(m.matrixWorld);if(h.subVectors(l,a).cross(f.subVectors(c,a)).normalize(),!(h.y<(d===t?.38:d===e?.48:.74)||d===t&&a.y<2.63))for(let S of[a,l,c]){let _=.83+.14*Math.sin(S.x*13+S.z*17)**2;r.push(S.x+h.x*.009,S.y+h.y*.009,S.z+h.z*.009),o.push(_*.91,_*.98,_)}}}}let p=new Ie;p.setAttribute("position",new ne(r,3)),p.setAttribute("color",new ne(o,3)),p.computeVertexNormals();let g=new He(p,new bi({vertexColors:!0,roughness:.94,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return g.userData.furnitureCount=u,g.receiveShadow=!0,g}var Aa={sunlight:0,honey:0,nori:45,maple:55,yam:65,snow:75,tangerine:85,chestnut:95},$u={bird:45,squirrel:55,hedgehog:60,shiba:70},jp={bird:"\u79CB\u65E5\u5C0F\u80A5\u557E",squirrel:"\u6367\u94F6\u674F\u5C0F\u677E\u9F20",hedgehog:"\u62B1\u6817\u5B50\u5C0F\u523A\u732C",shiba:"\u56F4\u5DFE\u5C0F\u67F4\u72AC"},Qu=[...Object.keys(Te),...Object.keys(Vu),"rainbow"],$p={stalls:Aa,companions:$u,stickers:Object.fromEntries(io.map(i=>[i.id,i.price])),skins:Object.fromEntries(Ma.map(i=>[i.id,i.price]))};function Qp(i={},t=[],e=!1){(!i||typeof i!="object")&&(i={});let n=(Array.isArray(i.shelf)?i.shelf:Array.isArray(t)?t:[]).filter(Ku);for(let o of n)o.photoLang==null&&ba(o)&&(o.photoLang="zh");let s=new Set(i.version>=6?[]:n.flatMap(o=>Qe(o.counts).parts)),r={version:7,coins:Number.isSafeInteger(i.coins)?Math.max(0,i.coins):0,shelf:n,pending:Ku(i.pending)?i.pending:null,found:[...new Set([...Array.isArray(i.found)?i.found:[],...n.map(o=>Qe(o.counts).discovery)].filter(o=>Qu.includes(o)))]};for(let[o,a]of Object.entries($p))r[o]=Object.keys(a).filter(l=>e||a[l]===0||Array.isArray(i[o])&&i[o].includes(l)||o==="stalls"&&s.has(l));return r}function tm(i,t,e){let n=$p[t];return!n||!Object.hasOwn(n,e)||i[t].includes(e)||i.coins<n[e]?!1:(i.coins-=n[e],i[t].push(e),!0)}function em(i,t){if(i.pending||i.shelf.some(a=>a.batch===t.batch))return 0;let{rank:e,discovery:n}=Qe(t.counts),s=n&&!i.found.includes(n),o=45+(e==="SR"?n?25:0:e==="SR+"?35:e==="SSR"?65:0)+(t.king>0?15:0)+(s?30:0);return t.firstDiscovery=!!s,s&&i.found.push(n),i.coins+=o,i.pending=t,o}function tf(i,t){let e=Object.values(t).reduce((n,s)=>n+s,0);return Object.fromEntries(Object.keys(Te).map(n=>[n,(i===n?e?.55:1:0)+(e?.45*((t[n]||0)/e):0)]))}var Qs={diorama:{name:"\u5FAE\u7F29\u7535\u5F71",sky:["#F4EBD9","#DFC8A2"],key:"#FFE3AC",strength:2.25,fill:"#9EC5EB",ground:"#6F5A42",ambient:1.85,exposure:1.04,grass:"#919952",soil:"#ba8754",base:"#543e32",bark:"#66513c",wood:"#b9814a",iron:"#394b42",stone:"#c2b296",leaves:["#F7D13B","#E59B22","#D97224","#ffe466","#f4b62a"],paper:"#ebbf76",ink:"#264837",accent:"#ad4229",foil:"#baac88",brand:"PARK GINKGO"},gouache:{name:"\u6C34\u5F69\u7ED8\u672C",sky:["#588AD1","#C6E0F7"],key:"#fff2b3",strength:1.65,fill:"#c4e9ff",ground:"#b09b88",ambient:1.45,exposure:1.02,grass:"#92b66a",soil:"#c19764",base:"#52636b",bark:"#835842",wood:"#d79867",iron:"#375366",stone:"#d0c3a4",leaves:["#FFE14A","#f9c72d","#e99a25","#fff079","#ffdc39"],paper:"#fff0c6",ink:"#293f59",accent:"#bd4631",foil:"#d6be95",brand:"\u9280\u674F\u307D\u3066\u3061"},clay:{name:"\u8F6F\u840C\u9ECF\u571F",sky:["#FBF0E4","#F2DAC4"],key:"#fff1df",strength:1.65,fill:"#fff0e3",ground:"#eed1c0",ambient:1.8,exposure:.98,grass:"#a2ba82",soil:"#d9a182",base:"#a76d60",bark:"#b4826a",wood:"#e4af8d",iron:"#69877b",stone:"#dfc6b6",leaves:["#FFBC3B","#F38928","#e87828","#FFD968","#ffa12b"],paper:"#ffd59a",ink:"#784061",accent:"#da667a",foil:"#eed6bb",brand:"GINKGO POP!"}};function Ea(i=24,t=4,e=!1){let n=[],s=[],r=[],o=[],a=(c,h,f,u,p,g)=>{n.push(c,h,f),s.push(u,p),r.push(g,g*.985,g*.93)};for(let c=0;c<=t;c++)for(let h=0;h<=i;h++){let f=h/i,u=(f-.5)*2.52,p=.015+.985*c/t,g=.93-.17*Math.exp(-Math.pow((f-.5)/.045,2))+.023*Math.sin(f*37)+.018*Math.cos(f*65),y=Math.sin(u)*g*(e?p**.72:p),d=Math.cos(u)*g*p;if(a(y,d,.13*p*p+.065*Math.cos(u*5)*p+(e?.006:.026)*Math.cos(h*Math.PI)*p,(y+1)/2,d,.87+.13*(h%2)),h&&c){let m=c*(i+1)+h;o.push(m-i-2,m-1,m,m-i-2,m,m-i-1)}}if(e){let c=n.length/3,h=o.slice();for(let u=0;u<=t;u++)for(let p=0;p<=i;p++){let g=u*(i+1)+p,y=u/t,d=p/i,m=.23*Math.sin(Math.PI*y)*Math.sin(Math.PI*d);n[g*3+2]+=m,a(n[g*3],n[g*3+1],n[g*3+2]-.16-m*2,s[g*2],s[g*2+1],.9)}for(let u=0;u<h.length;u+=3)o.push(c+h[u],c+h[u+2],c+h[u+1]);let f=[];for(let u=0;u<=i;u++)f.push(t*(i+1)+u);for(let u=t-1;u>=0;u--)f.push(u*(i+1)+i);for(let u=i-1;u>=0;u--)f.push(u);for(let u=1;u<t;u++)f.push(u*(i+1));for(let u=0;u<f.length;u++){let p=f[u],g=f[(u+1)%f.length];o.push(p,g,g+c,p,g+c,p+c)}}let l=n.length/3;return a(-.025,.045,0,.5,0,.7),a(.024,.045,0,.51,0,.7),a(-.045,-.34,.06,.5,0,.76),a(-.064,-.34,.06,.5,0,.76),o.push(l,l+1,l+2,l,l+2,l+3),Ca(n,s,o,r)}function nm(i,t=!1){let e=[],n=[],s=[],r=[],h=t?.205:.155;function f(d,m){let v=ie.smoothstep(Math.hypot(d,m),.78,1);return .32*d*d-.26*m*m+.115*(1-.56*v)*Math.cos(6.4*Math.PI*d+.62*m+.35*m*m)}function u(d,m,v,b,x,w){e.push(d,m,v*.78),n.push(b,x),s.push(w,w,w)}for(let d=0;d<2;d++)for(let m=0;m<=14;m++)for(let v=0;v<=42;v++){let b=2*v/42-1,x=2*m/14-1,w=b*Math.sqrt(1-.5*x*x),S=x*Math.sqrt(1-.5*b*b),_=f(w,S)-d*h;if(u(w,_,S,.5+.475*w,.5+.475*S,d?.83:1),v&&m){let M=e.length/3-1,D=[M-43-1,M-1,M,M-43-1,M,M-43];r.push(...d?D.reverse():D)}}let p=[];for(let d=0;d<42;d++)p.push(d);for(let d=0;d<14;d++)p.push(d*43+42);for(let d=42;d>0;d--)p.push(602+d);for(let d=14;d>0;d--)p.push(d*43);let g=e.length/3;for(let d of p)u(e[3*d]*1.018,e[3*d+1]-.47*h,e[3*d+2]/.78*1.018,n[2*d],n[2*d+1],.91);for(let d=0;d<p.length;d++){let m=(d+1)%p.length,v=p[d],b=p[m];r.push(v,b,g+m,v,g+m,g+d,g+d,g+m,b+645,g+d,b+645,v+645)}let y={sunlight:9,honey:13,nori:21,maple:20,snow:22,yam:14,tangerine:18,chestnut:16}[i];for(let d=0;d<y;d++){let m=d*2.39996+.51,v=.84*Math.sqrt((d+.6)/y),b=v*Math.cos(m),x=v*Math.sin(m),w=e.length/3,S=(i==="nori"?.114:i==="snow"?.076:.048)*(1+.19*Math.sin(d));for(let _=0;_<4;_++){let M=m+_*Math.PI/2,D=b+Math.cos(M)*S,E=x+Math.sin(M)*S*.81;u(D,f(D,E)+.013,E,.024,.976,.84)}u(b,f(b,x)+(i==="snow"?.089:.049),x,.024,.976,1);for(let _=0;_<4;_++)r.push(w+_,w+4,w+(_+1)%4)}return Ca(e,n,r,s)}function Ca(i,t,e,n){let s=new Ie;return s.setAttribute("position",new ne(i,3)),s.setAttribute("uv",new ne(t,2)),s.setIndex(e),n&&s.setAttribute("color",new ne(n,3)),s.computeVertexNormals(),s}var Ht=(i,t,e)=>new N(i,t,e),$n=Math.PI*2;function Ve(i,t=0,e=0,n=0){let s=new Dn;return i.add(s),s.position.set(t,e,n),s}function qe(i,t,e,n=0,s=0,r=0){let o=new He(t,e);return o.castShadow=o.receiveShadow=!0,i.add(o),o.position.set(n,s,r),o}function tr(i,t,e,n,s,r,o,a,l=.04){return qe(i,new Zc(r,o,a,2,Math.min(l,r/2,o/2,a/2)),t,e,n,s)}function jn(i,t,e,n,s,r,o,a,l=16){return qe(i,new Hr(r,o,a,l),t,e,n,s)}function Es(i,t,e,n,s,r=s,o=8){let a=n.clone().sub(e),l=e.clone().lerp(n,.5),c=jn(i,t,l.x,l.y,l.z,r,s,a.length(),o);return c.quaternion.setFromUnitVectors(Ht(0,1,0),a.normalize()),c}function os(i,t,e,n){return qe(i,new Qo(new Bs(e),16,n,6,!1),t)}function xe(i,t,e,n,s,r,o,a){let l=qe(i,new ts(1,12,8),t,e,n,s);return l.scale.set(r,o,a),l}function On(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh||Array.isArray(e.material)||e.material.transparent)continue;let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();e.updateMatrix(),n.applyMatrix4(e.matrix);let s=e.material.uuid+Object.keys(n.attributes).sort().join("/");t.has(s)||t.set(s,{mat:e.material,parts:[]}),t.get(s).parts.push(n),i.remove(e),e.geometry.dispose()}for(let{mat:e,parts:n}of t.values()){let s=ju(n);qe(i,s,e),n.forEach(r=>r.dispose())}}function er(i,t,e,n){let s=new vi(t,e,n.length),r=new Je;return n.forEach(([o,a,l,c,h,f,u,p,g,y],d)=>{r.position.set(o,a,l),r.scale.set(c,h,f),r.rotation.set(u,p,g,"YXZ"),r.updateMatrix(),s.setMatrixAt(d,r.matrix),y&&s.setColorAt(d,new jt(y))}),s.castShadow=s.receiveShadow=!0,i.add(s),s.computeBoundingSphere(),s}var ef=1.24;function nf(i,t){let e=Ve(i,2.43,.24,1.02);e.userData.action="bag",e.userData.parkYaw=.38,e.rotation.y=e.userData.parkYaw,e.scale.setScalar(ef);let n=Ve(e),s=[],r=Bp(),o=new es({color:"#ffffff",side:dn,metalness:1,roughness:1,metalnessMap:r.foilMetalness,roughnessMap:r.foilRoughness,normalMap:r.crinkleNormal,normalScale:new _t(1.05,1.05),clearcoat:.78,clearcoatRoughness:.13,clearcoatNormalMap:r.crinkleNormal,clearcoatNormalScale:new _t(.3,.3),iridescence:.55,iridescenceIOR:1.32,iridescenceThicknessMinimum:180,iridescenceThicknessMaximum:420,envMapIntensity:1.85}),a=o.clone(),l=o.clone(),c=new es({color:"#eef3fa",side:dn,metalness:.95,roughness:.14,normalMap:r.crinkleNormal,normalScale:new _t(.38,.38),clearcoat:.82,clearcoatRoughness:.1,envMapIntensity:2});c.onBeforeCompile=it=>{it.fragmentShader=it.fragmentShader.replace("#include <opaque_fragment>",`
      float lipEdge = smoothstep(0.95, 1.0, vNormalMapUv.y);
      outgoingLight += vec3(0.085, 0.082, 0.078) * lipEdge * (1.0 - abs(dot(normal, normalize(vViewPosition))));
      #include <opaque_fragment>`)};function h(it,ft=!1){for(let bt of[o,a,l,c])bt.envMap=it,bt.envMapIntensity=bt===c?2:ft?2.15:1.85,bt.needsUpdate=!0}let f,u,p,g,y;function d(it,ft=null){var tt,St,Mt,Jt,B,Kt;let bt=ft==null?void 0:ft.gift,ht=(bt==null?void 0:bt.skin)||"classic",vt=JSON.stringify([se,it,ft==null?void 0:ft.batch,ft==null?void 0:ft.date,ft==null?void 0:ft.counts,ft==null?void 0:ft.king,ht]),qt=vt!==f;qt&&(f=vt,y=[{},{}]);let yt=(bt==null?void 0:bt.recipient)||"",Ft=JSON.stringify([yt,(bt==null?void 0:bt.stickers)||[]]);if(!qt&&Ft===u)return;if(g!==ht){let Wt=Gp(r,ht);g&&g!=="classic"&&(o.roughnessMap.dispose(),o.metalnessMap.dispose());for(let re of[o,a,l])re.roughnessMap=Wt.rough,re.metalnessMap=Wt.metal;g=ht}o.normalMap=(ft==null?void 0:ft.king)>0?Yc(r.crinkleNormal):r.crinkleNormal,o.clearcoatNormalMap=o.normalMap;let Vt=ft?Qe(ft.counts).rank:"R",nt=Vt==="SSR"||ht==="holo"?Wp():null;for(let Wt of[l,o,a])Wt.clearcoat=(tt={pearl:.42,kraft:.15,obsidian:.51,holo:.94}[ht])!=null?tt:.78,Wt.clearcoatRoughness=(St={pearl:.35,kraft:.65,obsidian:.3,holo:.09}[ht])!=null?St:.13;for(let[Wt,re]of[[o,!1],[a,!0]]){if(re&&!qt&&p===yt)continue;qt&&((Mt=Wt.map)==null||Mt.dispose()),Wt.iridescence=(Jt={holo:1,kraft:.06,pearl:.75,obsidian:.15}[ht])!=null?Jt:{R:.55,SR:.68,"SR+":.83,SSR:1}[Vt],Wt.iridescenceThicknessMap=nt,Wt.map=Xp(t,it,ft,re,y[Number(re)]);let k=re?"back":JSON.stringify((bt==null?void 0:bt.stickers)||[]);Wt.userData.varnishKey!==k&&((B=Wt.clearcoatMap)==null||B.dispose(),Wt.clearcoatMap=Vp(re,bt==null?void 0:bt.stickers),Wt.userData.varnishKey=k),qt&&(Wt.needsUpdate=!0)}if(u=Ft,p=yt,!qt)return;let mt=ke(64,1536);mt.getContext("2d").drawImage(o.map.image,1,0,31,1536,0,0,64,1536),l.iridescence=o.iridescence,(Kt=l.map)==null||Kt.dispose(),l.map=wn(mt),l.needsUpdate=!0}let m=48,v=36;function b(it,ft=!1){let bt=[],ht=[],vt=[];for(let Ft=0;Ft<=v;Ft++)for(let Vt=0;Vt<=m;Vt++)if(bt.push(0,0,0),ht.push(Vt/m,Ft/v),Vt&&Ft){let nt=Ft*(m+1)+Vt;vt.push(nt-m-2,nt-m-1,nt,nt-m-2,nt,nt-1)}let qt=Ca(bt,ht,vt),yt=qe(n,qt,ft?c:it===0?o:it===1?a:l);ft&&(yt.raycast=()=>{}),s.push({face:it,inner:ft,geo:qt,panel:yt})}for(let it=0;it<4;it++)b(it),b(it,!0);function x(it){let ft=4*m,bt=new Ie,ht=[],vt=new ne(new Float32Array((ft+1)*3),3),qt=new ne(new Float32Array((ft+1)*2),2);for(let Ft=0;Ft<ft;Ft++)ht.push(ft,it?Ft:(Ft+1)%ft,it?(Ft+1)%ft:Ft);bt.setAttribute("position",vt),bt.setAttribute("uv",qt),bt.setIndex(ht);let yt=qe(n,bt,c);return yt.raycast=()=>{},yt.userData.sealCap=!0,Ft=>{if(yt.visible=!it||Ft>=.998,!yt.visible)return;let Vt=0,nt=0,mt=0;for(let tt of[0,2,1,3]){let St=s[2*tt].geo.attributes.position;for(let Mt=0;Mt<m;Mt++,Vt++){let Jt=(it?v:0)*(m+1)+Mt,B=St.getX(Jt),Kt=St.getY(Jt),Wt=St.getZ(Jt);vt.setXYZ(Vt,B,Kt,Wt),qt.setXY(Vt,.5+.78*B,it?.97:.03),nt+=Kt,mt+=Wt}}vt.setXYZ(ft,0,nt/ft,mt/ft),qt.setXY(ft,.5,it?1:0),vt.needsUpdate=qt.needsUpdate=!0,bt.computeVertexNormals(),bt.computeBoundingSphere(),bt.boundingBox&&bt.computeBoundingBox()}}let w=x(!1),S=x(!0),_=Array.from({length:4},(it,ft)=>{let bt=(m+1)*(v+1),ht={};for(let vt of["sine","x","y","panel","belly","fold","lip","sag","lining","ridge"])ht[vt]=new Float32Array(bt);for(let vt=0;vt<=v;vt++){let qt=vt/v,yt=Math.min(qt,1-qt),Ft=Math.sin(Math.PI*ie.clamp((qt-.095)/.81,0,1)),Vt=.495+.02*Ft-.006*Math.exp(-((yt-.12)**2)/22e-5),nt=1-ie.smoothstep(yt,.095,.13);for(let mt=0;mt<=m;mt++){let tt=vt*(m+1)+mt,St=mt/m*2-1,Mt=1.12,Jt=ft===0?St*Mt:ft===1?Math.PI+St*Mt:(ft===2?1:-1)*Math.PI/2+St*(Math.PI/2-Mt),B=Math.sin(Jt),Kt=Math.cos(Jt),Wt=Math.max(0,1-Math.abs(qt-31/36)*36)*Math.max(0,(B-.76)/.24),re=Math.exp(-((1-Math.abs(B)-1.48*yt)**2)/.0022);ht.sine[tt]=B,ht.x[tt]=Vt*B-.065*Wt,ht.y[tt]=.03+1.598*qt+.011*(mt%2)*(qt**24-(1-qt)**24),ht.panel[tt]=Math.sign(Kt)*Math.abs(Kt)**.72,ht.belly[tt]=Ft,ht.lip[tt]=ie.smoothstep(qt,.72,.905)*(1-.78*Ft),ht.fold[tt]=.012-.01*re*Ft+.002*Math.cos(Math.PI*mt)*nt,ht.sag[tt]=.1*Math.max(0,Kt)**2*qt**6,ht.lining[tt]=.006*ie.smoothstep(qt,.95,1),ht.ridge[tt]=ft===1?.019*Ft*Math.max(0,1-Math.abs(St-.04)/.072):0}}return ht});function M(it,ft,bt=1){let ht=.086+.057*it+.024*ft,vt=.202+.016*it;for(let{face:qt,inner:yt,geo:Ft,panel:Vt}of s){if(Vt.visible=!yt||ft<1,!Vt.visible)continue;let nt=Ft.attributes.position,mt=_[qt];for(let tt=0;tt<nt.count;tt++){let St=(1+bt*mt.sine[tt])*.5,Mt=1-ie.smoothstep(ft*1.12-St,0,.12),Jt=mt.panel[tt]*(mt.fold[tt]+ht*mt.belly[tt]+vt*Mt*mt.lip[tt])-mt.ridge[tt];nt.setXYZ(tt,mt.x[tt]*(yt?.982:1),mt.y[tt]-Mt*(mt.sag[tt]+(yt?mt.lining[tt]:0)),Jt*(yt?.957:1))}nt.needsUpdate=!0,Ft.computeVertexNormals(),Ft.computeBoundingSphere(),Ft.boundingBox&&Ft.computeBoundingBox()}w(ft),S(ft)}M(0,0);let D=new Ie;D.setAttribute("position",new ne(new Float32Array((m+1)*6),3));let E=[];for(let it=0;it<m;it++)E.push(it*2,it*2+1,it*2+2,it*2+1,it*2+3,it*2+2);D.setIndex(E);let P=new He(D,new an({color:"#ffda75",side:dn,toneMapped:!1,depthTest:!1,transparent:!0,depthWrite:!1}));P.frustumCulled=!1,P.renderOrder=11,P.raycast=()=>{},P.visible=!1,n.add(P);let U=new Ie,L=new ne(new Float32Array(4*m*3),3);U.setAttribute("position",L);let F=new Fo(U,new Gr({color:"#ffe28b",transparent:!0,depthWrite:!1,toneMapped:!1}));F.visible=!1,F.frustumCulled=!1,F.raycast=()=>{},n.add(F);let X=new Dn;e.add(X),X.visible=!1;let rt=As(),Z=As(),ot=Z.image.getContext("2d");ot.beginPath();for(let it=0;it<8;it++){let ft=it*Math.PI/4,bt=it%2?7:44,ht=48+bt*Math.cos(ft),vt=48+bt*Math.sin(ft);it?ot.lineTo(ht,vt):ot.moveTo(ht,vt)}ot.closePath(),ot.strokeStyle="#dd911c",ot.lineWidth=3,ot.stroke(),ot.fillStyle="#ffffeb",ot.fill(),Z.needsUpdate=!0;let j=[];for(let it=0;it<12;it++){let ft=it===0,bt=new Os({map:ft?Z:rt,color:ft?"#ffffff":"#ffbf4d",transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),ht=new kr(bt);ht.raycast=()=>{},ht.renderOrder=ft?13:12,X.add(ht),j.push(ht)}function gt(it,ft=1,bt=null){let ht=bt!==null;if(F.visible=ht,ht){let tt=0;for(let St of[0,2,1,3]){let Mt=s[2*St].geo.attributes.position;for(let Jt=0;Jt<m;Jt++){let B=v*(m+1)+Jt;L.setXYZ(tt++,Mt.getX(B),Mt.getY(B)+.007,Mt.getZ(B))}}L.needsUpdate=!0,F.material.opacity=.74+.18*Math.sin(bt*$n)}if(P.visible=it>0||ht,X.visible=P.visible,P.material.opacity=ht?.92+.07*Math.sin(bt*$n):.96,!P.visible)return;let vt=D.attributes.position,qt=s[0].geo.attributes.position,yt=ht?.032:0,Ft=ht?.072:.032,Vt=ht?.082:.025;for(let tt=0;tt<=m;tt++){let St=(v-1)*(m+1)+tt;for(let Mt=0;Mt<2;Mt++)vt.setXYZ(tt*2+Mt,qt.getX(St),qt.getY(St)+yt+Mt*Ft,qt.getZ(St)+Vt)}let nt=ht?bt:it;for(let tt=0;tt<j.length;tt++){let St=ie.clamp(nt-tt*.024,0,1),Mt=(!ht&&ft<0?1-St:St)*m,Jt=Math.min(m-1,Math.floor(Mt)),B=(v-1)*(m+1)+Jt,Kt=Mt-Jt,Wt=j[tt];Wt.position.set(ie.lerp(qt.getX(B),qt.getX(B+1),Kt),ie.lerp(qt.getY(B),qt.getY(B+1),Kt)+yt+Ft*.5,ie.lerp(qt.getZ(B),qt.getZ(B+1),Kt)+Vt+.013);let re=tt===0?ht?.34:.2:.15*(1-tt/j.length);Wt.scale.set(re*(tt?1.45:1),re,1),Wt.material.opacity=(1-tt/j.length)*(ht?Math.min(1,.18+nt*15,.18+(1-nt)*15):1)}let mt=ht?m:Math.round(m*Math.min(1,it));D.setDrawRange(ft<0?(m-mt)*6:0,mt*6),vt.needsUpdate=!0}function V(it=17/m){let ft=new N().fromBufferAttribute(s[0].geo.attributes.position,(v-1)*(m+1)+Math.round(it*m));return e.localToWorld(ft)}let Ot=Ht(),zt=Ht();function at(){let it=v*(m+1)+m/2;Ot.fromBufferAttribute(s[0].geo.attributes.position,it),zt.fromBufferAttribute(s[2].geo.attributes.position,it),e.localToWorld(Ot.lerp(zt,.5))}return at(),{bag:e,shape:M,print:o,back:a,foil:c,inviting:()=>F.visible&&X.visible,environment:h,dress:d,heat:gt,lipPoint:V,opening:Ot,syncOpening:at}}function im(i,t=17){let e=Qs[i],n=je(t+681),s=new Dn,r=new Map,o=i==="clay",a=new $i(new Uint8Array([94,74,66,255,166,138,106,255,220,197,157,255,255,247,216,255]),4,1);a.minFilter=a.magFilter=un,a.needsUpdate=!0;let l=new Map;function c(R,z,H){if(r.has(R))return r.get(R);let K,J;if(H){if(!l.has(H)){let st=Up(H,i,t+H.length),Ct=st.clone();Ct.colorSpace=Fn,l.set(H,[st,Ct])}[K,J]=l.get(H)}let ut={color:z};K&&(ut.map=K);let Dt=i==="gouache"?new ea({...ut,gradientMap:a}):new bi({...ut,roughness:o?.8:H==="grass"?.9:.82,bumpMap:J||null,bumpScale:o?.012:H==="bark"?.052:.018});return Dt.isMeshToonMaterial&&(Dt.onBeforeCompile=st=>{st.fragmentShader=st.fragmentShader.replace("#include <gradientmap_pars_fragment>",ye.gradientmap_pars_fragment.replace("vec3( texture2D( gradientMap, coord ).r )","texture2D( gradientMap, coord ).rgb"))}),Dt.isMeshStandardMaterial&&J&&(Dt.roughnessMap=J),r.set(R,Dt),Dt}let h=c("grass",e.grass,"grass"),f=c("soil",e.soil,"soil"),u=c("base",e.base,"wood"),p=c("bark",e.bark,"bark"),g=c("wood",e.wood,"wood"),y=c("iron",e.iron,"iron"),d=c("stone",e.stone,"stone"),m=c("brass","#cba461"),v=c("moss",o?"#98ab72":"#748347","grass"),b=Ve(s);b.userData.action="ground";function x(R,z,H,K,J,ut,Dt){let st=H/2-Dt,Ct=J/2-Dt,Zt=new Mi;Zt.moveTo(-st+ut,-Ct),Zt.lineTo(st-ut,-Ct),Zt.quadraticCurveTo(st,-Ct,st,-Ct+ut),Zt.lineTo(st,Ct-ut),Zt.quadraticCurveTo(st,Ct,st-ut,Ct),Zt.lineTo(-st+ut,Ct),Zt.quadraticCurveTo(-st,Ct,-st,Ct-ut),Zt.lineTo(-st,-Ct+ut),Zt.quadraticCurveTo(-st,-Ct,-st+ut,-Ct),Zt.closePath();let te=new Xr(Zt,{depth:K-2*Dt,bevelEnabled:!0,bevelSize:Dt,bevelThickness:Dt,bevelSegments:3,curveSegments:7});te.rotateX(-Math.PI/2),qe(b,te,R,0,z-K/2+Dt,0)}x(u,-.56,6.84,.26,4.91,o?.43:.28,.045),x(c("trim","#a1794b"),-.436,6.8,.055,4.88,.27,.018),x(f,-.252,6.8,.36,4.91,o?.43:.28,.037),x(h,-.072,6.88,.19,4.98,o?.45:.29,.065);let w=[],S=je(t+905);for(let R=0;R<180;R++){let z=R%3!==0,H=.012+S()*.026,K=z?(S()-.5)*6.04:(S()>.5?1:-1)*3.392,J=z?(S()>.4?1:-1)*2.45:(S()-.5)*4.18;w.push([K,-.38+S()*.23,J,H*1.75,H*.64,H*.86,.2,S()*3,.12,S()>.4?"#bf996a":"#876741"])}er(b,new zs(1,0),c("soil-gravel","#ffffff"),w);let _=c("plate","#ffffff");_.map=Op();let M=qe(b,new pn(1.93,.277),_,.1,-.31,2.464);M.rotation.x=-.025;let D=[],E=[d,c("flag2",o?"#eed7b4":"#ceb996","stone"),c("flag3",o?"#d9bb9f":"#a99d82","stone")];if(i==="gouache"){let R=Zp(t);for(let z of[h,...E])Kp(z,R)}for(let R=0;R<13;R++)for(let z=0;z<2;z++){let H=-3.06+R*.49+(z-.5)*.13,K=1.49-.3*H+.18*Math.sin(H*1.45)+(z-.5)*.42;if(Math.abs(K)>2.23||Math.abs(H)>3.18)continue;let J=.21+n()*.05,ut=.165+n()*.04,Dt=6,st=new Mi,Ct=[];for(let Ce=0;Ce<Dt;Ce++){let ge=$n*(Ce+.17*n())/Dt,De=Math.cos(ge)*J,Ne=Math.sin(ge)*ut;Ct.push([H+De,K-Ne]),Ce===0?st.moveTo(De,Ne):st.lineTo(De,Ne)}st.closePath();let Zt=o?.046:.025,te=o?.026:.014,le=.073+n()*.012,Se=le+(o?.033:0),kt=new Xr(st,{depth:Zt,bevelEnabled:!0,bevelSize:o?.03:.019,bevelThickness:te,bevelSegments:o?4:2});kt.rotateX(-Math.PI/2),qe(b,kt,E[R%3],H,Se-Zt-te,K),D.push({poly:Ct,top:Se,logicalTop:le})}function P(R,z,H=!1){for(let{poly:K,top:J,logicalTop:ut}of D){let Dt=!1;for(let st=0,Ct=K.length-1;st<K.length;Ct=st++){let[Zt,te]=K[st],[le,Se]=K[Ct];te>z!=Se>z&&R<(le-Zt)*(z-te)/(Se-te)+Zt&&(Dt=!Dt)}if(Dt)return H?ut:J}return .023}On(b);let U=Ve(s,-1.04,.022,-.49);U.userData.action="tree";let L=[],F=[],X=Ve(U),rt=Ht(-.09,1.12,.02);function Z(R,z,H){let K=new Bs(z),J=[],ut=[],Dt=[],st=10,Ct=z.length*3,Zt=K.computeFrenetFrames(Ct,!1);for(let te=0;te<=Ct;te++){let le=te/Ct,Se=K.getPointAt(le),kt=le*(H.length-1),Ce=Math.floor(kt),ge=ie.lerp(H[Ce],H[Math.min(Ce+1,H.length-1)],kt-Ce);for(let De=0;De<=st;De++){let Ne=De/st*$n,ii=ge*(1+.09*Math.sin(Ne*3+le*4)),vn=Se.clone().addScaledVector(Zt.normals[te],Math.cos(Ne)*ii).addScaledVector(Zt.binormals[te],Math.sin(Ne)*ii);if(J.push(vn.x,vn.y,vn.z),ut.push(De/st,le*2),De&&te){let tn=te*(st+1)+De;Dt.push(tn-st-2,tn-st-1,tn,tn-st-2,tn,tn-1)}}}qe(R,Ca(J,ut,Dt),p)}Z(X,[Ht(0,0,0),Ht(.055,.48,-.02),rt,Ht(.18,2.18,-.08),Ht(.04,3.21,.05),Ht(.19,4.1,-.04)],[.278,.193,.165,.113,.069,.015]);for(let R=0;R<8;R++){let z=R*2.4;Z(X,[Ht(Math.cos(z)*.08,.43,Math.sin(z)*.08),Ht(Math.cos(z)*.2,.095,Math.sin(z)*.2),Ht(Math.cos(z)*(.39+n()*.24),.024,Math.sin(z)*.45)],[.082,.082,.012])}let ot=c("foliage","#ffffff",i==="gouache"?"paint":o?"clay":null);ot.vertexColors=!0,ot.side=dn,ot.isMeshStandardMaterial&&(ot.roughness=o?.86:.76,ot.emissive.set("#6f4912"),ot.emissiveIntensity=.17),i==="diorama"&&(ot.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`float edgeGlow = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.0); outgoingLight += diffuseColor.rgb * vec3(0.23,0.15,0.04) * edgeGlow;
#include <opaque_fragment>`)}),o&&(ot.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
        float grazing = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.6);
        vec3 afternoon = normalize(mat3(viewMatrix) * vec3(-0.65, 0.70, -0.35));
        float backlight = smoothstep(-0.35, 0.85, dot(normal, afternoon));
        outgoingLight += vec3(0.19, 0.073, 0.009) * grazing * backlight;
        #include <opaque_fragment>`)});let j=Ea(12,o?3:2,o),gt=[[],[],[],[],[]];for(let R=0;R<32;R++){let z=R/31,H=R*2.399+n()*.3,K=(1.64-.78*z+Math.sin(z*Math.PI)*.56)*(.84+.24*n()),J=2.2+2.14*z+.16*n(),ut=Ht(Math.cos(H)*K,J,Math.sin(H)*K*.87),Dt=Ht(.05,1+z*2.55,-.025),st=Ht(ut.x*.54,J-.64,ut.z*.53);Z(X,[Dt,Ht(Dt.x*.7+ut.x*.28,Dt.y+.31,ut.z*.2),st,ut],[.098-.052*z,.067-.032*z,.045,.016]);for(let Ct=0;Ct<7;Ct++){let Zt=H+(Ct-3)*.61+n()*.3,te=Ct===3?.06:.25+n()*.28,le=ut.clone().add(Ht(Math.cos(Zt)*te,n()*.46-.08,Math.sin(Zt)*te)),Se=st.clone().lerp(ut,.48+n()*.4);Es(X,p,Se,le,.024,.007,5);let kt=R%5;for(let Ce=0;Ce<(o?11:19);Ce++){let ge=n()*$n,De=Math.sqrt(n()),Ne=Math.cos(ge)*De*.42,ii=Math.sin(ge)*De*.37,vn=(.14+n()*.095)*(o?1.46:1),tn=le.y+.19*(1-De*De)+(n()-.5)*.23,ue=n(),en=ue<.37?R%3===0?1:0:ue<.57?3:ue<.73?4:ue<.94?1:2;gt[kt].push([le.x+Ne,tn,le.z+ii,vn*(o?1.19:1),vn*(o?1.06:1),vn,(n()-.38)*1.8,ge+(n()-.5),(n()-.5)*2.2,e.leaves[en]])}}}On(X);for(let R of gt){let z=Ve(U);L.push(z);let H=er(z,j,ot,R);F.push({o:H,colors:H.instanceColor.array.slice()})}let V=Ve(s,-1.47,0,.93);V.rotation.y=.12,V.userData.action="bench";for(let R of[-.72,.72]){for(let z of[-.19,.2])os(V,y,[Ht(R,.45,z*.7),Ht(R,.25,z*.88),Ht(R,.095,z*1.27),Ht(R,.067,z*1.53)],.037),tr(V,y,R,.05,z*1.5,.15,.047,.17,.017);os(V,y,[Ht(R,.4,.27),Ht(R,.42,-.19),Ht(R,.58,-.28),Ht(R,.94,-.34)],.039),os(V,y,[Ht(R,.45,.18),Ht(R,.65,.18),Ht(R,.67,-.12),Ht(R,.55,-.24)],.028);for(let z of[.62,.78,.91])xe(V,m,R,z,-.242-(z-.6)*.16,.025,.025,.016)}Es(V,y,Ht(-.73,.25,-.12),Ht(.73,.25,-.12),.032);for(let R=0;R<4;R++)tr(V,g,0,.45,-.19+R*.125,1.82,o?.115:.084,o?.135:.112,o?.045:.025);let Ot;for(let R=0;R<3;R++){let z=tr(V,g,0,.6+R*.148,-.28-R*.022,1.83,o?.141:.12,o?.098:.071,o?.038:.024);z.rotation.x=-.12,R===2&&(z.updateMatrix(),z.geometry.computeBoundingBox(),Ot=Ht(-.58,z.geometry.boundingBox.max.y,0).applyMatrix4(z.matrix))}On(V);let zt=Ve(s,2.09,.025,-1.3);zt.userData.action="honey",jn(zt,d,0,.09,0,.245,.28,.17,8);let at=[[.17,.16],[.19,.2],[.15,.24],[.14,.36],[.11,.41],[.094,.5],[.073,.55],[.058,1.95],[.112,2],[.09,2.07],[.15,2.13]];qe(zt,new jo(at.map(([R,z])=>new _t(R,z)),20),y);for(let R=0;R<10;R++){let z=R*$n/10;Es(zt,y,Ht(.092*Math.cos(z),.38,.092*Math.sin(z)),Ht(.058*Math.cos(z),1.95,.058*Math.sin(z)),.012,.008)}jn(zt,y,0,2.13,0,.16,.1,.09,6);let it=new es({color:"#f7dda1",roughness:.18,transparent:!0,opacity:.23,depthWrite:!1,side:dn}),ft=jn(zt,it,0,2.37,0,.228,.139,.43,6);ft.castShadow=!1;for(let R=0;R<6;R++){let z=R*$n/6;Es(zt,y,Ht(Math.sin(z)*.14,2.15,Math.cos(z)*.14),Ht(Math.sin(z)*.231,2.59,Math.cos(z)*.231),.018)}jn(zt,y,0,2.606,0,.252,.245,.06,6),jn(zt,y,0,2.7,0,.055,.267,.16,6),jn(zt,m,0,2.79,0,.046,.067,.07),xe(zt,y,0,2.86,0,.047,.067,.047);let bt=new bi({color:"#f2d390",emissive:"#ff9d32",emissiveIntensity:.12});xe(zt,bt,0,2.36,0,.065,.107,.065),Es(zt,m,Ht(0,2.4,0),Ht(0,2.58,0),.015),On(zt);let ht=new ra("#ffac49",0,7.8,1.65);ht.position.set(2.09,2.35,-1.3),s.add(ht);let vt=As(),qt=new kr(new Os({map:vt,color:"#ffcf83",transparent:!0,depthWrite:!1,blending:Ys,toneMapped:!1}));qt.raycast=()=>{},qt.position.copy(ht.position),qt.scale.setScalar(1.12),s.add(qt);let yt=new He(new pn(3.7,3.1),new an({map:vt,transparent:!0,opacity:.4,depthWrite:!1}));yt.rotation.x=-Math.PI/2,yt.position.set(1.63,.037,-.92),s.add(yt);let Ft=Ve(s,-3.025,.045,1.7);Ft.scale.setScalar(.65),Ft.userData.action="nori";for(let R=0;R<5;R++){let z=(n()-.5)*.76,H=(n()-.5)*.8,K=.16+n()*.26,J=new zs(1,2),ut=J.attributes.position,Dt=[],st=c("moss-stone","#ffffff","stone");st.vertexColors=!0;for(let Zt=0;Zt<ut.count;Zt++){let te=ut.getX(Zt),le=ut.getY(Zt),Se=ut.getZ(Zt),kt=Math.sin(te*7+Se*4+R)*Math.cos(Se*6-le*3),Ce=1+.13*kt;ut.setXYZ(Zt,te*Ce+.18*le,le*(.89+.07*kt),Se*Ce);let ge=ie.smoothstep(le+.33*te+.35*kt,.08,.62),De=new jt(e.stone).lerp(v.color,ge).multiplyScalar(.77+.21*kt);Dt.push(De.r,De.g,De.b)}J.setAttribute("color",new ne(Dt,3)),J.computeVertexNormals();let Ct=qe(Ft,J,st,z,.12,H);Ct.rotation.y=n()*$n,Ct.scale.set(K*1.24,K*.81,K)}On(Ft);let Vt=Ve(s,.55,.03,-1.44);Vt.userData.action="maple";let nt=[];for(let R=0;R<20;R++){let z=n()*$n,H=.55*n(),K=Math.cos(z)*H,J=Math.sin(z)*H*.67,ut=.25+.4*(1-H)+n()*.24;Es(Vt,p,Ht(K*.4,0,J*.4),Ht(K,ut,J),.016,.007,5);for(let Dt=0;Dt<9;Dt++){let st=.1+n()*.1;nt.push([K+(n()-.5)*.27,ut+(n()-.5)*.19,J+(n()-.5)*.24,st,st*.9,st,n()*.9,n()*$n,n()-.5,["#b94729","#d76435","#c45933","#eb8050"][R%4]])}}On(Vt);let mt=ot.clone();er(Vt,j,mt,nt);let tt=Ve(s,-2.78,.036,1.1);tt.userData.action="yam";let St=c("lavender-stem","#73956b"),Mt=c("lavender","#aa75bd"),Jt=c("lilac-tip","#d5a6dc");for(let R=0;R<9;R++){let z=R*2.4,H=.07+.17*(R%3)/2,K=H*Math.cos(z),J=H*Math.sin(z),ut=.4+.11*Math.cos(R*1.3);Es(tt,St,Ht(K*.45,0,J*.45),Ht(K,ut,J),.018,.012);for(let st=0;st<5;st++){let Ct=st%2?1:-1,Zt=xe(tt,st===4?Jt:Mt,K+Ct*.03,ut-.145+st*.047,J,.054-st*.004,.068,.05);Zt.rotation.z=-Ct*.42}let Dt=xe(tt,St,K*.77,.11,J*.8,.045,.13,.036);Dt.rotation.z=.62*Math.cos(z)}On(tt);let B=c("cat-cream","#fff1cf"),Kt=c("cat-ginger","#db964e"),Wt=c("cat-stripes","#99532e"),re=c("eyes","#4e3935"),k=Ve(V,.21,.514,.073),Ae=Ve(k,.09,.205,.065),pe=Ve(k,-.2,.09,.04);k.scale.setScalar(1.18),k.userData.action="cat",k.rotation.y=.23,xe(k,Kt,0,.158,0,.252,.158,.174),xe(k,B,.12,.09,.13,.12,.071,.064),os(pe,Kt,[Ht(0,0,0),Ht(-.095,.026,.095),Ht(-.043,.03,.205),Ht(.08,.006,.19)],.046),xe(Ae,Kt,0,.026,0,.155,.144,.123);let Ee=[-1,1].map(R=>{let z=Ve(Ae,R*.098,.134,0);return qe(z,new Li(.067,.12,4),Kt,0,.031,0),qe(z,new Li(.038,.073,3),c("cat-pink","#e5a29b"),0,.033,.032),z});xe(Ae,B,0,.004,.095,.094,.05,.048);for(let R of[-1,1])os(Ae,re,[Ht(R*.091,.043,.102),Ht(R*.068,.034,.118),Ht(R*.043,.044,.118)],.007),os(Ae,Wt,[Ht(R*.063,.143,.044),Ht(R*.047,.114,.076)],.009);xe(Ae,Wt,0,.018,.14,.018,.012,.012);let Bt=xe(Ae,B,0,.158,0,.089,.029,.067);Bt.visible=!1;let Pe=new Mi;Pe.moveTo(0,-.6),Pe.bezierCurveTo(-1,.08,-.44,.92,0,.43),Pe.bezierCurveTo(.44,.92,1,.08,0,-.6);let Qt=[-1,1].map(()=>qe(k,new gs(Pe),c("heart","#ff9d9b")));Qt.forEach(R=>{R.visible=!1});function ae(R,z,H,K,J){let ut=1+.026*Math.sin(R*2.2),Dt=Math.sin(Math.PI*H);k.position.y=.514+(K?.022:0)+.17*Dt,k.scale.set(1+.032*Dt,ut+.12*Dt,1).multiplyScalar(1.18),Ae.rotation.x=-.09*z-.12*Dt;let st=J?ie.clamp((J.x-V.position.x)*.18,-.36,.36):0;Ae.rotation.y+=(st-Ae.rotation.y)*.14,pe.rotation.y=.22*Math.sin(R*1.3),Ee.forEach((Ct,Zt)=>Ct.rotation.z=(Zt?1:-1)*(-.22+z*.24*Math.cos(R*3))),Bt.visible=K,Qt.forEach((Ct,Zt)=>{Ct.visible=H>0&&H<1,Ct.position.set(.04+Zt*.13,.4+H*.36+Zt*.06,.15),Ct.scale.setScalar(.085*Dt)})}let C={},T={},q=c("fur-cocoa","#765047"),wt=c("fur-russet","#c77c42"),xt=c("bib","#e18956");function Nt(R,z,H,K,J){let ut=Ve(z,H,K,J);return ut.scale.setScalar(1.18),ut.userData.action=R,ut.visible=!1,C[R]=ut,Ve(ut)}function At(R,z,H,K,J=.018){for(let ut of[-1,1])xe(R,re,ut*z,H,K,J,J*1.12,J*.8),xe(R,B,ut*z-J*.22,H+J*.32,K+J*.67,J*.23,J*.23,J*.18)}let et=Nt("bird",V,Ot.x,Ot.y,Ot.z),pt=[];C.bird.rotation.x=-.12;for(let R of[-1,1])xe(et,Wt,R*.067,.015,0,.044,.015,.033);xe(et,B,0,.165,0,.18,.154,.14);let Lt=Ve(et,0,.235,.027);xe(Lt,Kt,0,.018,0,.142,.122,.119),xe(Lt,xt,0,-.021,.079,.114,.085,.068),At(Lt,.075,.052,.105,.014);let O=qe(Lt,new Li(.027,.068,7),Wt,0,.007,.151);O.rotation.x=Math.PI/2;for(let R of[-1,1]){let z=Ve(et,R*.145,.19,0);pt.push(z),xe(z,q,R*.012,-.025,-.015,.047,.087,.086)}xe(et,q,0,.155,-.139,.061,.046,.116).rotation.x=.3,On(Lt),On(et),T.bird=(R,z,H)=>{et.position.y=.16*H,Lt.rotation.x=.085*Math.sin(2*R)-.19*z,pt.forEach((K,J)=>K.rotation.z=(J?1:-1)*(.07+(.88*z+H)*(.5+.5*Math.sin(R*22))))};let lt=Nt("squirrel",s,-.1,P(-.1,.22),.22);os(lt,wt,[Ht(-.1,.09,-.08),Ht(-.22,.22,-.13),Ht(-.26,.49,-.1),Ht(-.18,.57,-.065),Ht(-.115,.52,-.06)],.085),xe(lt,wt,0,.16,0,.139,.162,.117),xe(lt,B,0,.15,.083,.091,.116,.062),xe(lt,Kt,.015,.348,.01,.132,.126,.117);for(let R of[-1,1])xe(lt,wt,R*.084,.448,-.012,.039,.075,.035),xe(lt,Kt,R*.1,.217,.105,.042,.042,.044),xe(lt,Wt,R*.084,.03,.038,.072,.03,.073);At(lt,.067,.376,.106,.016),qe(lt,Ea(16,3,!0),c("gift-leaf","#f2c447"),0,.19,.14).scale.setScalar(.128),On(lt),T.squirrel=(R,z,H)=>{lt.position.y=z*(.014+.014*Math.sin(R*8))+.15*H,lt.rotation.z=.032*Math.sin(R*2)+.15*H};let Pt=Nt("hedgehog",s,-2.76,.023,.43);xe(Pt,q,0,.164,-.014,.202,.162,.189);for(let R=0;R<3;R++)for(let z=0;z<8;z++){let H=(z+R*.47)*Math.PI/4,K=.155-R*.049,J=xe(Pt,R%2?Wt:q,K*Math.cos(H),.21+R*.055,K*Math.sin(H)-.045,.046,.082,.045);J.rotation.z=-.45*Math.cos(H),J.rotation.x=.43*Math.sin(H)}let Tt=Ve(Pt,0,.163,.133);xe(Tt,B,0,.01,0,.13,.106,.116),At(Tt,.066,.047,.091,.013),xe(Tt,re,0,.004,.12,.026,.02,.019),xe(Pt,wt,.046,.082,.213,.071,.075,.063),xe(Pt,B,.046,.053,.246,.054,.023,.035);for(let R of[-1,1])xe(Pt,Kt,R*.115,.031,.04,.061,.031,.065);On(Tt),On(Pt),T.hedgehog=(R,z,H)=>{Tt.rotation.x=.09*Math.sin(R*3)-.14*z,Pt.position.y=.13*H,Pt.rotation.z=.48*H};let Rt=Nt("shiba",s,1.52,P(1.52,1.99),1.99);xe(Rt,Kt,0,.195,0,.17,.19,.151),xe(Rt,B,0,.174,.112,.106,.127,.063);let Yt=Ve(Rt,0,.432,.025);xe(Yt,Kt,0,0,0,.182,.154,.142);for(let R of[-1,1])qe(Yt,new Li(.076,.156,4),Kt,R*.111,.145,0),qe(Yt,new Li(.041,.09,3),xt,R*.112,.151,.039),xe(Rt,B,R*.092,.043,.103,.062,.043,.075);At(Yt,.081,.028,.126),xe(Yt,B,0,-.052,.115,.112,.069,.066),xe(Yt,re,0,-.023,.175,.031,.024,.018);let fe=c("scarf","#c45139");xe(Rt,fe,0,.308,.012,.158,.051,.143),xe(Rt,fe,.112,.246,.108,.045,.086,.023).rotation.z=.28;let Et=Ve(Rt,.135,.171,-.095);os(Et,Kt,[Ht(0,0,0),Ht(.105,.066,-.046),Ht(.091,.162,-.055),Ht(.022,.174,-.037),Ht(.015,.131,-.03)],.055),On(Yt),On(Rt),T.shiba=(R,z,H,K)=>{Rt.rotation.y=.2+Math.PI*2*K,Rt.position.y=.14*H,Et.rotation.x=(.29+.34*z)*Math.sin(R*5),Yt.rotation.z=.048*Math.sin(R*2)};let $t={};for(let[R,z]of Object.entries(C)){let H=qe(z,new gs(Pe),c("heart","#ff9d9b"));H.visible=!1,H.raycast=()=>{},$t[R]=H}function me(R){return C[R].localToWorld(Ht(0,R==="shiba"?.43:R==="squirrel"?.33:.2,.06))}function Gt(R,z,H,K){let J=R==="squirrel"?Math.abs(Math.sin(K*2*Math.PI)):Math.sin(Math.PI*K);T[R](z,H,J,K);let ut=$t[R];ut.visible=K>0&&K<1,ut.position.set(.1,.56+.32*K,.08),ut.scale.setScalar(.078*J)}let he=Ve(s,2.94,.023,-1.64),Me=Ve(s,-.16,.008,.77),We=Ve(s,.99,.013,-.47);he.userData.action="snow",Me.userData.action="tangerine",We.userData.action="chestnut",jn(he,d,0,.09,0,.21,.26,.18,8),jn(he,d,0,.24,0,.12,.15,.24,8),tr(he,d,0,.46,0,.39,.33,.35,.035);for(let R of[-1,1])tr(he,c("lantern-window","#f6cf82"),0,.47,R*.178,.21,.19,.012,.004);jn(he,d,0,.67,0,.09,.3,.17,8),xe(he,B,0,.73,0,.22,.056,.21),xe(he,d,0,.81,0,.056,.065,.056),jn(Me,g,0,.13,0,.31,.24,.23,14);for(let R of[.083,.17,.235]){let z=qe(Me,new $o(.24+R*.27,.014,5,30),Wt,0,R,0);z.rotation.x=Math.PI/2}os(Me,g,[Ht(-.27,.2,0),Ht(-.19,.5,0),Ht(.16,.52,0),Ht(.27,.2,0)],.024);for(let R=0;R<7;R++){let z=R*2.4,H=R===6?0:.16,K=H*Math.cos(z),J=H*Math.sin(z),ut=R===6?.34:.27;xe(Me,c("orange","#f99735"),K,ut,J,.102,.091,.1),xe(Me,St,K+.012,ut+.084,J,.036,.015,.019)}jn(We,c("enamel","#8b5345"),0,.21,0,.27,.22,.4,12),tr(We,y,0,.19,.232,.27,.19,.05,.035),tr(We,c("embers","#f29c4a"),0,.18,.265,.18,.07,.018,.012),jn(We,y,0,.43,0,.33,.25,.14,20),Es(We,g,Ht(.22,.44,0),Ht(.49,.49,0),.035);for(let R=0;R<12;R++){let z=R*2.4,H=.24*Math.sqrt(R/12);xe(We,Wt,H*Math.cos(z),.5,H*Math.sin(z),.071,.069,.064)}[he,Me,We].forEach(On);let wi=Ve(s),Ti=[],Rs=[],ui=[],Bn=[];for(let R=0;R<770;R++){let z=(n()-.5)*6.57,H=(n()-.5)*4.69;if(P(z,H)>.04)continue;let K=Math.abs(z)>2.66||Math.abs(H)>1.86;if(!(!K&&n()<.56)){for(let J=0;J<3;J++){let ut=.035+n()*.096;Ti.push([z+(n()-.5)*.07,.028+ut*.48,H+(n()-.5)*.07,.014+n()*.02,ut,.019,n()*.58,n()*$n,n()*.49,["#849848","#a3aa57","#748945","#b5ad63"][R%4]])}if(K&&R%5===0){let J=.035+n()*.06;Bn.push([z,.032,H,J*1.4,J*.7,J,n()*.4,n()*$n,.2,"#ada48a"])}if(K&&R%9===0){for(let J=0;J<4;J++){let ut=J*Math.PI*.5;ui.push([z+Math.cos(ut)*.026,.14,H+Math.sin(ut)*.026,.033,.017,.032,0,0,0,"#fff0bd"])}ui.push([z,.153,H,.016,.016,.016,0,0,0,"#ce842d"])}}}for(let R=0;R<195;R++){let z=(n()-.5)*6.57,H=(n()-.5)*4.61,K=.045+n()*.069;Rs.push([z,P(z,H)+.014,H,K,K,K,-Math.PI*.5+.05,n()*$n,n()*.4,e.leaves[R%5]])}let Be=c("plant","#ffffff");er(wi,new Li(1,1,4),Be,Ti).castShadow=!1,er(wi,j,ot,Rs).castShadow=!1,er(wi,new zs(1,0),Be,Bn).castShadow=!1,er(wi,new ts(1,6,4),Be,ui).castShadow=!1;let yn=nf(s,i),Hn=Jp(V,zt,Ft,g,y);if(s.add(Hn),o){let z=function(H){let K=[];for(let ut of[...H.children]){if(ut.isGroup){z(ut);continue}if(!ut.isMesh||!ut.visible||ut.material.transparent)continue;if(ut.isInstancedMesh){let st=new vi(ut.geometry,R,ut.count);st.instanceMatrix=ut.instanceMatrix,st.raycast=()=>{},st.userData.ink=!0,H.add(st);continue}let Dt=ut.geometry.index?ut.geometry.toNonIndexed():ut.geometry.clone();for(let st of Object.keys(Dt.attributes))st!=="position"&&st!=="normal"&&Dt.deleteAttribute(st);ut.updateMatrix(),Dt.applyMatrix4(ut.matrix),K.push(Dt)}if(!K.length)return;let J=new He(ju(K),R);J.userData.ink=!0,J.raycast=()=>{},H.add(J),K.forEach(ut=>ut.dispose())},R=new an({color:"#5c3944",side:bn});R.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec3 shellNormal = normal;
        #ifdef USE_INSTANCING
          shellNormal = mat3(instanceMatrix) * shellNormal;
        #endif
        gl_Position = projectionMatrix * (mvPosition + vec4(normalize(normalMatrix * shellNormal) * 0.013, 0.0));`)},[X,k,...Object.values(C),zt,Ft,Vt,tt,he,Me,We].forEach(z)}if(i==="gouache"){let R=new an({color:"#74543f",side:bn});R.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * .012;`)};for(let z of[X,V,zt,b,yn.bag.children[0]])for(let H of[...z.children]){if(!H.isMesh||H.isInstancedMesh||H.material.transparent||z===b&&![u,f,h].includes(H.material)||z===yn.bag.children[0]&&![yn.print,r.get("bag")].includes(H.material))continue;let K=new He(H.geometry,R);K.position.copy(H.position),K.quaternion.copy(H.quaternion),K.scale.copy(H.scale),z.add(K)}}let zi=ke(64),ti=zi.getContext("2d"),fi=ti.createRadialGradient(32,32,1,32,32,32);fi.addColorStop(0,"rgba(66,47,25,.46)"),fi.addColorStop(.5,"rgba(75,57,32,.22)"),fi.addColorStop(1,"rgba(75,57,32,0)"),ti.fillStyle=fi,ti.fillRect(0,0,64,64);let ei=new an({map:wn(zi),transparent:!0,depthWrite:!1,toneMapped:!1}),ni=qe(s,new pn(10,7.3),ei,0,-.687,.06);ni.rotation.x=-Math.PI/2,ni.castShadow=!1,ni.receiveShadow=!1;let ar,Gi={};for(let[R,z,H,K]of[[-1.04,-.49,2.4,1.6],[-1.47,.93,2.1,.74],[2.43,1.02,1.99,1.26],[2.09,-1.3,.7,.65],[.55,-1.44,1.42,.96],[-3.025,1.7,1,.8]]){let J=qe(s,new pn(H,K),R===2.43?ei.clone():ei,R,.032,z);J.rotation.x=-Math.PI/2,R===2.43&&(ar=J),R===.55&&(Gi.maple=J),R===-3.025&&(Gi.nori=J),J.castShadow=!1}for(let[R,z,H,K]of[["yam",tt,.85,.58],["snow",he,.85,.68],["tangerine",Me,.86,.65],["chestnut",We,.92,.72],["squirrel",C.squirrel,.75,.52],["hedgehog",C.hedgehog,.72,.48],["shiba",C.shiba,.78,.56]]){let J=qe(s,new pn(H,K),ei,z.position.x,.032,z.position.z);J.rotation.x=-Math.PI/2,J.castShadow=J.receiveShadow=!1,J.raycast=()=>{},Gi[R]=J}let ls=qp(s,{trunk:X,bench:V,bag:yn.bag,lamp:zt,moss:Ft,shrub:Vt,lavender:tt,snowStand:he,basket:Me,stove:We,cat:k,...C}),di=tf("sunlight",{}),cs="",lr="",Ps=0,A=0,G=0,$=-1;function Y(R){let z=ie.smoothstep(R-G,0,.64);if(A=ie.lerp(Ps,Math.min(1,di.snow*2),z),Hn.material.opacity=.94*A,Hn.visible=A>.001,z!==$){for(let{o:K,from:J,to:ut}of F){let Dt=K.instanceColor.array;for(let st=0;st<Dt.length;st++)Dt[st]=J[st]+(ut[st]-J[st])*z;K.instanceColor.needsUpdate=!0}$=z}let H=lr==="maple"?z:0;Vt.rotation.z=.035*H*Math.sin(R*2.7),Vt.rotation.x=.018*H*Math.cos(R*2),Vt.scale.setScalar(1+.026*H)}function W(R,z=0,H={}){let K=R+Object.values(H).join("/");if(cs===K)return;cs=K,di=tf(R,H);let J=new jt(0),ut=new jt(0),Dt=new jt;for(let[Ct,Zt]of Object.entries(di))J.add(Dt.set(Te[Ct].canopy[0]).multiplyScalar(Zt)),ut.add(Dt.set(Te[Ct].canopy[1]).multiplyScalar(Zt));for(let Ct of F)if(Ct.from=Ct.o.instanceColor.array.slice(),Ct.to=Ct.colors.slice(),di.sunlight!==1)for(let Zt=0;Zt<Ct.o.count;Zt++){let te=.5+.3*Math.sin(Math.floor(Zt/11)*2.4)+.16*Math.sin(Zt*.73);Dt.copy(J).lerp(ut,te).toArray(Ct.to,Zt*3)}$=-1,Ps=A,G=z,lr=R;let st=R==="honey"||di.honey>=.45*.18;ht.intensity=st?12+17*di.honey:0,bt.emissiveIntensity=st?8:.12,it.color.set(st?"#ffae43":"#f7dda1"),it.opacity=st?.47:.23,qt.visible=yt.visible=st,Hn.visible=A>.001,mt.emissive.set(R==="maple"?"#b54d21":"#38200c"),mt.emissiveIntensity=R==="maple"?.49:.12,h.color.set(R==="nori"?"#79a364":e.grass),h.isMeshStandardMaterial&&(h.roughness=R==="nori"?.63:o?.8:.9),yn.dress(R)}return W("sunlight"),{root:s,tree:U,space:ls,obstacles:ls.obstacles,pets:C,petPoint:me,petPose:Gt,propShadows:Gi,catPose:ae,cat:k,snowcap:Bt,get weights(){return di},props:{bench:V,honey:zt,nori:Ft,maple:Vt,yam:tt,snow:he,tangerine:Me,chestnut:We},layers:L,leafy:ot,gradient:a,height:P,shadowMat:ei,bagContact:ar,...yn,flavor:W,weather:Y,frost:Hn,halo:qt,pool:yt,mat:c,anchors:{cat:Ae.getWorldPosition(Ht()).add(Ht(0,.045,.05)),snow:he.position.clone().add(Ht(0,.48,0)),tangerine:Me.position.clone().add(Ht(0,.31,0)),chestnut:We.position.clone().add(Ht(0,.45,0)),yam:tt.position.clone().add(Ht(0,.4,0)),bench:V.position.clone().add(Ht(0,.7,-.3)),tree:Ht(-1,3.25,-.45),honey:zt.position.clone().add(Ht(0,2.35,0)),nori:new on().setFromObject(Ft,!0).getCenter(Ht()),maple:Vt.position.clone().add(Ht(0,.52,0)),bag:Ht(2.43,1.08,1.02),get lip(){return yn.lipPoint()}}}}var nr=ie.clamp,Ra=class{constructor(t,e,n,s,r=!1,o=.06,a=null){this.blend=Qe(t.counts),this.gallery=this.blend.rank==="SSR"?"rainbow":this.blend.main,this.record=t,this.audio=s,this.frozen=r,this.age=r?1:0,this.time=0,this.pokes=0,this.spring=0,this.speed=0,this.zoom=this.targetZoom=1,this.yaw=o,this.pitch=r?0:-.055,this.vx=this.vy=0,this.pointers=new Map,this.origin=n,this.scene=new Fs,this.camera=new ns(-1,1,1,-1,.1,20),this.camera.position.z=6,this.camera.updateMatrixWorld(),this.pivot=new Dn,this.scene.add(this.pivot),this.parts=e||nf(this.pivot,"clay"),this.scene.environment=a,this.parts.environment(a,!0),this.hoverX=this.hoverY=this.tiltX=this.tiltY=0,this.lastRattle=-1,this.lastPoke=-1,this.showcase=!r;let{bag:l}=this.parts;this.owner=e?l.parent:null,this.saved={position:l.position.clone(),quaternion:l.quaternion.clone(),scale:l.scale.clone()},this.pivot.add(l),this.parts.shape(1,1),this.parts.heat(0),this.parts.dress(Qe(t.counts).parts[0],t),l.position.set(0,0,0),l.rotation.set(0,0,0),l.scale.setScalar(1),this.pivot.updateMatrixWorld(!0);let c=new on;for(let u of l.children[0].children)u.visible&&c.expandByObject(u,!0);this.skinBounds=c,this.height=c.max.y-c.min.y,this.width=c.max.x-c.min.x,l.position.y=-(c.max.y+c.min.y)/2,this.scene.add(new Vs("#ffe7db","#3b2635",.65));for(let[u,p,g,y,d]of[[-2.6,3.8,4.3,"#fff0e3",1.75],[3.1,.9,1.8,"#d8efff",1.1],[1.7,3.3,-2.6,"#ffd391",3.05]]){let m=new vs(y,d);m.position.set(u,p,g),this.scene.add(m)}let h=je(821),f=66;this.dustData=Array.from({length:f},()=>[h()*2-1,h()*2-1,h()*6.28,.007+h()**2*.034]),this.dust=new vi(new pn(2,2),new an({map:As(),transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ys}),f+14);for(let u=0;u<f+14;u++)this.dust.setColorAt(u,new jt(this.blend.rank==="SSR"?["#e6bbff","#aaf9ff","#ffdc85","#ffaacc","#ccffab"][u%5]:u%3?"#ffd5a0":"#ffc2bf"));this.dust.count=f,this.dust.frustumCulled=!1,this.scene.add(this.dust),this.dummy=new Je,this.euler=new _i,this.rayVec=new _t,this.tmpBox=new on,this.screenRect={top:0,bottom:0},this.localRay=new Pi,this.inverse=new be,this.a=new N,this.b=new N,this.c=new N,this.contact=new N,this.ray=new Ws,this.rotation=new fn}resize(t,e){this.w=t,this.h=e,this.camera.left=-t/e,this.camera.right=t/e,this.camera.updateProjectionMatrix(),this.baseScale=Math.min(1.08/this.height,1.88*t/e/this.width)}setDrawerHeight(t){this.drawerHeight=t,this.draw()}celebrate(){if(this.salute)return;this.audio.play("fanfare",this.blend.rank);let t=new Mi;for(let r=0;r<8;r++){let o=r*Math.PI/4,a=r%2?.23:1;r===0?t.moveTo(a,0):t.lineTo(a*Math.cos(o),a*Math.sin(o))}t.closePath();let e=this.blend.rank==="SSR"?["#ffcb69","#b8f4ff","#ffb8de","#cebbff"]:["#ffcf66","#fff3bd","#ffc6a4"],n=this.blend.rank==="R"?28:this.blend.rank==="SSR"?52:40;this.salute=new vi(new gs(t),new an({transparent:!0,depthWrite:!1,toneMapped:!1}),n),this.salute.frustumCulled=!1,this.dust.add(this.salute);let s=je(196);this.starPaths=Array.from({length:n},(r,o)=>(this.salute.setColorAt(o,new jt(e[o%e.length])),{angle:(o+s())*2*Math.PI/n,reach:.64+s()*.48,size:.012+s()*.023,spin:s()*4-2})),this.saluteStart=this.time}drawSalute(){if(!this.salute)return;let t=(this.time-this.saluteStart)/1.1;if(this.salute.visible=t<1&&!this.leaving,!this.salute.visible)return;let e=1-(1-t)**2;for(let n=0;n<this.starPaths.length;n++){let{angle:s,reach:r,size:o,spin:a}=this.starPaths[n],l=this.dummy;l.position.set(this.pivot.position.x+Math.cos(s)*(.22+e*.61)*r,this.pivot.position.y+Math.sin(s)*(.32+e*.71)*r+.13*e-.21*t*t,.65),l.rotation.set(0,0,s+a*t),l.scale.setScalar(o*(1-t*t)),l.updateMatrix(),this.salute.setMatrixAt(n,l.matrix)}this.salute.material.opacity=1-t*t,this.salute.instanceMatrix.needsUpdate=!0}get progress(){return this.leaving?this.exitFrom.reveal*(1-ie.smoothstep(this.exitAge,0,.42)):ie.smoothstep(this.age,0,.76)}step(t){this.time+=t,this.age+=t,this.leaving&&(this.exitAge+=t),this.pointers.size||(this.yaw+=this.vx*t,this.pitch+=this.vy*t,this.vx*=Math.exp(-8*t),this.vy*=Math.exp(-8*t)),this.tiltX+=(this.hoverX-this.tiltX)*(1-Math.exp(-10*t)),this.tiltY+=(this.hoverY-this.tiltY)*(1-Math.exp(-10*t)),this.zoom+=(this.targetZoom-this.zoom)*(1-Math.exp(-14*t)),this.speed+=(-172*this.spring-12*this.speed)*t,this.spring+=this.speed*t}draw(){let t=this.progress,e=this.time,n=this.origin,s=Math.sin(Math.PI*t),r=Math.sin(2*Math.PI*t)*s*.045;this.pivot.position.set(n.x*(1-t)*this.w/this.h,n.y*(1-t)+.13*s+(this.frozen?0:.012*Math.sin(e*1.5))*t,0),this.drawerHeight||(this.pivot.position.y+=.15*t);let o=ie.lerp(n.fraction*2/this.height,this.baseScale*this.zoom,t)+r;if(this.drawerHeight&&this.w<=600){let f=Math.max(.32,1-(this.drawerHeight+90)/this.h);this.pivot.position.y+=1-f-.04,o=Math.min(o,1.72*f/this.height)}else this.drawerHeight&&(this.pivot.position.x-=Math.min(.5,305/this.h));this.galleryScale!=null&&(this.pivot.position.y=(1-t)*n.y+t*(this.galleryCenter+.009*Math.sin(e*1.5))+.13*s,o=ie.lerp(n.fraction*2/this.height,this.galleryScale*(this.drawerHeight?Math.min(1,this.zoom):this.zoom),t)+r),this.pivot.scale.set(o*(1+this.spring*.55),o*(1-this.spring),o*(1+this.spring*.7));let a=0,l=0;if(this.showcase){let f=nr((this.age-.65)/.95,0,1);a=f<.54?ie.lerp(-34,40,ie.smoothstep(f,0,.54)):ie.lerp(40,8,ie.smoothstep(f,.54,1)),a=ie.degToRad(a),l=.08*Math.sin(Math.PI*f),f===1&&(this.yaw+=ie.degToRad(8),a=0,this.showcase=!1)}if(this.rotation.setFromEuler(this.euler.set(this.pitch+.24*this.spring+this.tiltX+l,this.yaw+this.tiltY+a,.02*this.spring,"YXZ")),this.pivot.quaternion.copy(n.rotation).slerp(this.rotation,t),this.leaving){let f=ie.smoothstep(this.exitAge,0,.42),u=this.exitFrom;this.pivot.position.set(ie.lerp(u.position.x,n.x*this.w/this.h,f),ie.lerp(u.position.y,n.y,f)+.31*Math.sin(f*Math.PI),0),this.pivot.quaternion.copy(u.rotation).slerp(n.rotation,f),this.pivot.scale.copy(u.scale).lerp(u.dockScale,f)}for(let f=0;f<this.dustData.length;f++){let u=this.dustData[f],p=u[0],g=u[1],y=u[2],d=u[3],m=this.dummy;m.position.set(p*this.w/this.h+.037*Math.sin(e*.47+y),ie.euclideanModulo(g+1+e*.035,2)-1,-.8),m.rotation.set(.1,0,y+e*.18),m.scale.setScalar(d),m.updateMatrix(),this.dust.setMatrixAt(f,m.matrix)}let c=e-this.lastPoke,h=this.dustData.length;if(this.dust.count=h,c<.4){for(let f=0;f<14;f++){let u=f*2.4,p=this.dummy;p.position.set(this.pivot.position.x+Math.cos(u)*(.29+.34*c),this.pivot.position.y+Math.sin(u)*(.5+.37*c),.58),p.scale.setScalar(.036*(1-c/.4)),p.updateMatrix(),this.dust.setMatrixAt(h+f,p.matrix)}this.dust.count=h+14}this.dust.instanceMatrix.needsUpdate=!0,this.dust.material.opacity=t*.52,this.drawSalute(),this.pivot.updateMatrixWorld(!0)}layoutGallery(t,e){let n=this.drawerHeight>0,s=n&&this.w>600?this.h-75:e-(n?10:49),r=Math.max(1,s-t);this.galleryCenter=1-(t+s)/this.h,this.galleryScale=Math.min(this.baseScale,1.91*r/this.h/this.height),this.cueTop=e-25}placeSpinCue(t,e){t.style.top=e-25+"px",t.style.height="28px",t.style.visibility=this.drawerHeight?"hidden":"visible"}screenBounds(){let t=this.tmpBox.makeEmpty();for(let e of this.parts.bag.children[0].children)e.visible&&e.isMesh&&t.expandByObject(e,!0);return this.screenRect.top=(1-t.max.y)*this.h/2,this.screenRect.bottom=(1-t.min.y)*this.h/2,this.screenRect}hits(t,e){this.ray.setFromCamera(this.rayVec.set(t/this.w*2-1,1-e/this.h*2),this.camera);for(let n of this.parts.bag.children[0].children){if(!n.visible||!n.isMesh||n.userData.sealCap)continue;let s=n.geometry,r=s.attributes.position,o=s.index;if(s.boundingBox||s.computeBoundingBox(),this.localRay.copy(this.ray.ray).applyMatrix4(this.inverse.copy(n.matrixWorld).invert()),!!this.localRay.intersectsBox(s.boundingBox)){for(let a=0;a<o.count;a+=3)if(this.a.fromBufferAttribute(r,o.getX(a)),this.b.fromBufferAttribute(r,o.getX(a+1)),this.c.fromBufferAttribute(r,o.getX(a+2)),this.localRay.intersectTriangle(this.a,this.b,this.c,!1,this.contact))return!0}}return!1}down(t){if(!(this.pointers.size>=2)){if(this.showcase&&this.progress===1){let e=this.euler.setFromQuaternion(this.pivot.quaternion,"YXZ");this.pitch=e.x,this.yaw=e.y}if(this.showcase=!1,this.hoverX=this.hoverY=0,this.vx=this.vy=0,this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,moved:!1,last:t.timeStamp}),this.pointers.size===2){let[e,n]=this.pointers.values();e.moved=n.moved=!0,this.pinch=Math.max(1,Math.hypot(e.x-n.x,e.y-n.y)),this.pinchZoom=this.targetZoom}}}move(t){let e=this.pointers.get(t.pointerId);if(!e){let a=t.pointerType==="mouse"&&!t.buttons&&this.hits(t.clientX,t.clientY);return this.hoverX=a?nr((.5-t.clientY/this.h)*.22,-.07,.07):0,this.hoverY=a?nr((t.clientX/this.w-.5)*.36,-.07,.07):0,!1}let n=t.clientX-e.x,s=t.clientY-e.y,r=nr((t.timeStamp-e.last)/1e3,.012,.1);if(e.x=t.clientX,e.y=t.clientY,e.last=t.timeStamp,this.pointers.size>=2){let[a,l]=this.pointers.values();return this.targetZoom=nr(this.pinchZoom*Math.hypot(a.x-l.x,a.y-l.y)/this.pinch,.84,1.32),!0}if(Math.hypot(e.x-e.startX,e.y-e.startY)>4&&(e.moved=!0),!e.moved)return!1;let o=2*Math.PI/(.86*Math.min(this.w,this.h));return this.yaw+=o*n,this.pitch+=o*s,this.vx=nr(o*n/r,-5,5),this.vy=nr(o*s/r,-5,5),Math.hypot(this.vx,this.vy)>2.4&&this.time-this.lastRattle>.19&&(this.audio.play("rattle"),this.lastRattle=this.time),!0}up(t,e=!1){let n=this.pointers.get(t.pointerId);n&&(this.pointers.delete(t.pointerId),(e||t.timeStamp-n.last>85)&&(this.vx=this.vy=0),!e&&!n.moved&&this.hits(t.clientX,t.clientY)&&(this.lastPoke=this.time,this.speed=1.65,this.pokes++,this.audio.play("poke")))}leave(t=this.origin,e=!1){if(this.leaving)return;this.archiving=e,e&&this.audio.play("shelveLift");let n=t.fraction*2/this.height;this.exitFrom={position:this.pivot.position.clone(),rotation:this.pivot.quaternion.clone(),scale:this.pivot.scale.clone(),reveal:this.progress,dockScale:new N(n,n,n)},this.origin=t,this.leaving=!0,this.exitAge=0,this.pointers.clear(),this.vx=this.vy=0}landArchive(){this.archiving&&(this.archiving=!1,this.audio.play("shelve"),this.record.firstDiscovery&&this.audio.play("unlock"))}release(t){let e=this.parts.bag;this.owner&&(this.parts.environment(this.scene.environment,!1),this.owner.add(e),e.position.copy(this.saved.position),e.quaternion.copy(this.saved.quaternion),e.scale.copy(this.saved.scale)),t(this.scene)}};var sf={hero:[4.9,5.55,10.9],side:[8.3,4.04,7.15],rear:[-5,5.65,-10.9]},c1={hero:[12.8,8.4,4.55],side:[9,7,5],rear:[-12,8.4,-2]};function sm(i,t){return(t?c1:sf)[i]}var Kc=[];for(let i of[-3.44,3.44])for(let t of[-2.49,2.49])for(let e of[-.69,.023])Kc.push([i,e,t]);for(let i=0;i<Math.PI*2;i+=.18)for(let[t,e,n]of[[2.42,2,2.65],[1.55,1.38,4.65],[1.1,.93,5.04]])Kc.push([-1+t*Math.cos(i),n,-.49+e*Math.sin(i)]);Kc.push([2.09,3.24,-1.3],[3.15,2.13,1.25]);function rm(i){let t=new Map,e=new be,n=new on,s=new N,r=[];i.tree.updateWorldMatrix(!0,!0);for(let o of i.layers){let a=o.children.find(l=>l.isInstancedMesh);a.geometry.computeBoundingBox();for(let l=0;l<a.count;l++){a.getMatrixAt(l,e),e.premultiply(a.matrixWorld),n.copy(a.geometry.boundingBox).applyMatrix4(e),n.getCenter(s);let c=Math.atan2(s.z-i.tree.position.z,s.x-i.tree.position.x),h=Math.floor((c+Math.PI)*6/Math.PI)+16*Math.floor(s.y);t.has(h)||t.set(h,new on),t.get(h).union(n)}}for(let o of t.values()){o.expandByScalar(.09);for(let a of[o.min.x,o.max.x])for(let l of[o.min.y,o.max.y])for(let c of[o.min.z,o.max.z])r.push(new N(a,l,c))}return r}var Bi=new N;function Pa(i,t,e,n=1,s=[]){i.clearViewOffset(),i.aspect=t/e,i.zoom=1,i.updateProjectionMatrix(),i.updateMatrixWorld();let r=1/0,o=-1/0,a=1/0,l=-1/0;for(let y of Kc)Bi.fromArray(y).project(i),r=Math.min(r,Bi.x),o=Math.max(o,Bi.x),a=Math.min(a,Bi.y),l=Math.max(l,Bi.y);let c=t<e,h=c?.14:.09,f=c?.3:.17,u=Math.min((c?1.94:1.86)/(o-r),2*(1-h-f)/(l-a)),p=(r+o)*u/2,g=(a+l)*u/2-(f-h);if(s.length){for(let d of s)Bi.copy(d).project(i),r=Math.min(r,Bi.x),o=Math.max(o,Bi.x),a=Math.min(a,Bi.y),l=Math.max(l,Bi.y);let y=Math.min(u,1.96/(o-r),1.9/(l-a));p=ie.clamp(p*y/u,o*y-.98,r*y+.98),g=ie.clamp(g*y/u,l*y-.95,a*y+.95),u=y}return u*=n,p*=n,g*=n,i.zoom=u,i.setViewOffset(t,e,p*t/2,-g*e/2,t,e),{top:(1-l*u+g)/2,bottom:(1-a*u+g)/2,width:(o-r)*u/2}}var f1=new jt("#ffbd28"),of=new jt,sn=1/60,nn=Math.PI,as=nn*2,Ye=ie.clamp,_n=ie.lerp;function af(i,t,e){i.v+=(-t*i.x-e*i.v)*sn,i.x+=i.v*sn}function hi(i,t,e,n){let s=new vi(t,e,n);return s.count=0,s.instanceMatrix.setUsage(uu),s.frustumCulled=!1,i.add(s),s}function ki(i,t){i.count>=i.instanceMatrix.count||(t.updateMatrix(),i.setMatrixAt(i.count++,t.matrix))}function lm(){let i=[0,0,.48,0,0,-.48],t=[];for(let n=0;n<10;n++){let s=n*Math.PI/5,r=n%2?.42:1.4;i.push(r*Math.cos(s),r*Math.sin(s),0);let o=2+n,a=2+(n+1)%10;t.push(0,o,a,1,a,o)}let e=new Ie;return e.setAttribute("position",new ne(i,3)),e.setIndex(t),e.computeVertexNormals(),e}function Ia(i,t){let e=0;for(let n=0;n<i.length;n++)t(i[n])&&(i[e++]=i[n]);i.length=e}function lf(i,t,e){let n=i.length+t-e;n>0&&(i.copyWithin(0,n),i.length=Math.max(0,i.length-n))}function cf(){return Object.fromEntries(Object.keys(Te).map(i=>[i,0]))}var Jc=class{constructor(t,e){this.r=je(t+291),this.introRandom=je(t+1833),this.openingBreeze=!1,this.introSpawned=0,this.contents=[],this.bagKings=0,this.reserved=0,this.kingSpawned=0,this.kingCredited=0,this.impacts=[],this.propHits=new Map,this.petHits=new Map,this.drops=new Map,this.lastPet=-999,this.placed=0,this.fullTick=-999,this.lastZip=-999,this.lastSweep=-999,this.sealStart=0,this.strokeDirection=1,this.fx=je(t+921),this.audio=e,this.items=[],this.showers=[],this.seasoned=0,this.seasonSerial=0,this.particles=[],this.tick=0,this.combo=0,this.lastShake=this.lastEmission=-999,this.groundFlavors=cf(),this.lastBendX=this.lastBendZ=this.lastSquash=0,this.bendX={x:0,v:0},this.bendZ={x:0,v:0},this.squash={x:0,v:0},this.history=Array.from({length:9},()=>[0,0]),this.delayIndex=0,this.counts=cf(),this.bagCount=0,this.fill=0,this.lastCatch=-999,this.sealAge=-1,this.finished=!1,this.hover=0,this.dummy=new Je,this.sweepPoint=null,this.sweepRadius=.88,this.sealStroke=0,this.shakes=0,this.landed=0,this.sealedBags=0,this.active="sunlight",this.snowflakes=Array.from({length:130},()=>[this.fx()*6.6-3.3,this.fx()*5.6,this.fx()*4.8-2.4,.55+this.fx()*.65])}bind(t,e){this.p=t,this.style=e,this.group=new Dn,t.root.add(this.group);let n=Ea(24,4);this.leaves=hi(this.group,n,t.leafy,108),this.leaves.castShadow=!0,this.chips={},this.leafTints={},this.spices={},this.packed={},this.lastContents=-1;for(let a of Object.keys(Te)){this.leafTints[a]=new jt(Te[a].leaf);let l=a==="honey"?new ts(1,6,5):a==="nori"?new Ii(1.6,.4,1):a==="snow"?new Gs(1):lm();this.spices[a]=hi(this.group,l,new bi({color:{honey:"#ffb32e",yam:"#ba87db",sunlight:"#ffd86a"}[a]||Te[a].fleck,roughness:a==="honey"?.16:.5,emissive:Te[a].color,emissiveIntensity:.25}),100);let c=["honey","tangerine"].includes(a)?new es({clearcoat:.85,clearcoatRoughness:.13}):t.mat("chip-"+a,"#ffffff",e==="clay"?"clay":null);if(c.map=Fp(a),c.vertexColors=!0,c.side=dn,c.isMeshStandardMaterial){c.roughness=["honey","tangerine"].includes(a)?.16:e==="clay"?.76:.57;let u=c.map.clone();u.colorSpace=Fn,c.bumpMap=u,c.bumpScale=.01}let h=nm(a,e==="clay");h.computeBoundingBox();let f=hi(this.group,h,c,108);f.castShadow=f.receiveShadow=!0,f.userData.action="chips",f.boundingSphere=new yi(new N(0,1,0),5.1),this.chips[a]=f,this.packed[a]=hi(t.bag,f.geometry,c,36),this.packed[a].castShadow=!1}let s=this.chips.sunlight.material.clone();s.color.set("#ffcf50"),s.emissive.set("#ee9526"),s.emissiveIntensity=.23,s.metalness=.53,s.roughness=.24,this.chips.king=hi(this.group,this.chips.sunlight.geometry,s,108),this.chips.king.userData.action="chips",this.chips.king.castShadow=!0,this.chips.king.boundingSphere=this.chips.sunlight.boundingSphere.clone();let r=new an({color:"#ffffff",toneMapped:!1});this.sparks=hi(this.group,lm(),r,180),this.snow=hi(this.group,new ts(1,5,4),new an({color:"#fbfdff",toneMapped:!1}),150),this.dew=hi(this.group,new Gs(1),new an({color:"#ffffff",toneMapped:!1}),80),this.steam=hi(this.group,new pn(1,1),new an({map:As(),color:"#ecd4c2",transparent:!0,opacity:.37,depthWrite:!1,side:dn}),16);let o=new pn(1,1);o.rotateX(-nn/2),this.shadows=hi(this.group,o,t.shadowMat,108),this.bagHalo=new He(new pn(2.18,1.94,18,16).rotateX(-nn/2),new an({map:kp(),transparent:!0,depthWrite:!1,toneMapped:!1})),this.bagHalo.raycast=()=>{},this.group.add(this.bagHalo),this.ring=new He(new Hs(.84,.86,64),new an({color:"#ffdb83",transparent:!0,opacity:.78,side:dn,depthWrite:!1})),this.ring.rotation.x=-nn/2,this.group.add(this.ring),this.innerRing=new He(new Hs(.64,.662,56,1,0,Math.PI*1.69),this.ring.material.clone()),this.ring.add(this.innerRing),this.ripples=hi(this.group,new Hs(.96,1,42),this.ring.material.clone(),28),this.ripples.material.color.set("#ffffff"),this.pollen=hi(this.group,new Gs(1),new an({color:"#fff09a",toneMapped:!1}),42),this.dynamicMeshes=[...Object.values(this.spices),this.steam,this.pollen,this.ripples,this.dew,this.leaves,this.sparks,this.shadows,this.snow,...Object.values(this.chips)],this.lastBagShape="",this.draw()}flavor(t){this.active=t,this.p.flavor(t,this.tick*sn,this.counts)}season(t){if(this.sealAge>=0)return;this.flavor(t),this.p.props[t]?this.prop(t):t==="sunlight"&&(this.bendX.v+=.2);let e=this.p.anchors[t]||this.p.anchors.tree,n=r=>(r.x-e.x)**2+(r.z-e.z)**2,s=this.items.filter(r=>r.state==="ground").sort((r,o)=>(r.lastSeason||0)-(o.lastSeason||0)||n(r)-n(o)).slice(0,10);this.sprinkle(t,e,s)}sprinkle(t,e,n){let s=++this.seasonSerial,r=n.length?n:Array.from({length:7},()=>({x:this.fx()*4-2,z:this.fx()*2-.4}));lf(this.showers,r.length*5,100),r.forEach((o,a)=>{let l=this.tick+15+a*2;o.state==="ground"&&(o.lastSeason=s,o.dressing={key:t,tick:l});for(let c=0;c<5;c++)this.showers.push({key:t,land:l+c-2,span:15+c,ax:e.x+(this.fx()-.5)*.8,ay:Math.max(1.25,e.y+.4)+this.fx()*.35,az:e.z,x:o.x+(this.fx()-.5)*.28,z:o.z+(this.fx()-.5)*.28,size:.029+.024*this.fx(),spin:this.fx()*as})}),this.audio.play("season")}dressChip(t){t.f=t.dressing.key,t.dressing=null,t.seasonPop=this.tick,this.seasoned++,this.burst(t.x,t.y+.09,t.z,7,.47,Te[t.f].color),this.impact({x:t.x,y:t.floor+.022,z:t.z,tick:this.tick,color:Te[t.f].color})}impact(t){lf(this.impacts,1,28),this.impacts.push(t)}burst(t,e,n,s,r=1,o="#ffda83"){s=Math.min(s,180),lf(this.particles,s,180);for(let a=0;a<s;a++){let l=this.fx()*as,c=(.22+this.fx()*.58)*r;this.particles.push({x:t,y:e,z:n,color:Array.isArray(o)?o[a%o.length]:o,vx:Math.cos(l)*c,vy:(.4+this.fx()*1.4)*r,vz:Math.sin(l)*c,age:0,life:.22+this.fx()*.44,sz:.013+this.fx()*.023})}}landing(t,e,n,s,r,o=this.p.obstacles()){let a=n*1.47*1.35*1.06,l=(c,h)=>this.p.space.clear(c,h,a,o);if(r&&l(...r))return r;for(let c=0;c<20;c++){let h=c<4?Ye(t+(s()-.33)*3.1,-3.1,3.1):(s()-.5)*6.2,f=c<4?Ye(e+(s()-.3)*3.05,-2.1,2.1):(s()-.5)*4.2;if(l(h,f))return[h,f]}for(let c=1.8;c>=-2;c-=.23)for(let h=-2.95;h<=2.95;h+=.23)if(l(h,c))return[h,c];return null}clearOccupiedGround(){if(this.p)for(let t of this.items){if(t.state==="fly")continue;let e=this.landing(t.ax,t.az,t.size,this.r,[t.tx,t.tz]);!e||e[0]===t.tx&&e[1]===t.tz||([t.tx,t.tz]=e,t.surfaceY=void 0,t.floor=this.p.height(t.tx,t.tz,!0),t.state!=="fall"&&(t.x=t.tx,t.z=t.tz,t.y=t.floor+t.size*.68))}}reserveItems(t){let e=this.items.length+t-108;e<=0||Ia(this.items,n=>e>0&&n.state==="ground"?(n.state="done",e--,!1):!0)}spawn(t,e=this.r,n){if(this.items.length>=108&&this.reserveItems(1),this.items.length>=108)return;let s=this.p,r=.15+e()*.075,o=e()*as,a=Ye(t.x+(e()-.5)*.85,-2.65,1.86),l=Ye(t.z+(e()-.5)*.87,-1.5,1.57),c=this.landing(a,l,r,e,null,n);if(!c)return;let[h,f]=c,u=Ye(t.y+(e()-.48)*.44,2.17,4.58),p=u/(1.14+e()*.44),g={state:"fall",f:this.active,x:a,y:u,z:l,tx:h,tz:f,ax:a,az:l,ay:u,phase:o,size:r,age:0,vy:.12+e()*.48,terminal:p,ry:e()*as,rx:0,rz:0,floor:s.height(h,f,!0),variant:Math.floor(e()*5)};return this.items.push(g),g}introLeaf(){let t=[[-.42,2.45,.7,.23,1.89],[-1.18,2.19,.8,-.92,1.79],[.12,2.31,.56,.91,.88]],[e,n,s,r,o]=t[this.introSpawned++],a=this.spawn({x:e,y:n,z:s},this.introRandom);if(a){let[l,c]=this.landing(e,s,a.size,this.introRandom,[r,o])||[a.tx,a.tz];Object.assign(a,{x:e,y:n,z:s,ax:e,ay:n,az:s,tx:l,tz:c,terminal:3.3,vy:-.64,floor:this.p.height(l,c,!0)})}}shake(t=this.p.anchors.tree){if(this.sealAge>=0)return;this.lastShake=this.tick,this.shakes++;let e=t.x-this.p.tree.position.x,n=Ye(e,-1.25,1.25);if(this.bendZ.v=Ye(this.bendZ.v-.7*n+(n>=0?-.31:.31),-1.9,1.9),this.bendX.v=Ye(this.bendX.v+.4+Ye(t.z,-1,1)*.27,-1.45,1.45),this.squash.v=-1.85,this.audio.play("shake"),this.tick-this.lastEmission<5)return;this.combo=this.tick-this.lastEmission<=84?Math.min(4,this.combo+1):1,this.lastEmission=this.tick;let s=this.combo===4,r=(s?11:5)+Math.floor(this.r()*(s?4:3));this.reserveItems(r);let o=this.p.obstacles();for(let a=0;a<r;a++){let l=this.spawn(t,this.r,o);s&&a===0&&l&&(l.king=!0,this.kingSpawned++)}s&&(this.burst(t.x,t.y,t.z,28,1.4),this.audio.play("gust"))}chipCount(){let t=0;for(let e of this.items)e.state==="ground"&&t++;return t}collect(t,e=0){if(!t||t.state!=="ground"||this.sealAge>=0)return!1;let n=Math.min(t.king?3:1,36-this.bagCount-this.reserved);return n<=0?!1:(t.dressing&&this.dressChip(t),this.reserved+=n,this.lastSweep=this.tick,Object.assign(t,{credit:n,state:"fly",age:-e,ax:t.x,ay:t.y,az:t.z,startRot:t.ry}),!0)}sweep(t=null){let e=0;for(let n of this.items)(!t||Math.hypot(n.x-t.x,n.z-t.z)<this.sweepRadius)&&this.collect(n,e*.036)&&e++;return e}get fullCueActive(){return this.bagCount===36&&this.sealAge<0}get invitationPhase(){return this.fullCueActive&&this.sealStroke===0?(this.tick-this.fullTick)%81/81:null}stroke(t,e=1){if(this.fullCueActive){if(this.sealStroke=Ye(t,0,1),this.strokeDirection=e,t>0&&this.tick-this.lastZip>=5){this.lastZip=this.tick,this.audio.play("zip",t);let n=this.p.lipPoint(e<0?1-t:t);this.burst(n.x,n.y,n.z,3,.44,"#fff3b5")}t>=1&&this.seal()}}seal(){return this.fullCueActive?(this.sealStart=this.sealStroke,this.sealAge=0,this.sealedBags++,this.audio.play("seal"),!0):!1}place(t){let e=this.p.pets[t]||this.p.props[t];e.visible=!0,this.clearOccupiedGround(),this.drops.set(t,{start:this.tick,base:e.position.y}),this.placed++,e.position.y+=2.3,this.audio.play("build")}visitPet(t){let e=this.p.pets[t];if(!(e!=null&&e.visible)||this.drops.has(t)||this.sealAge>=0)return;this.petHits.set(t,this.tick),this.lastCompanionMotion=this.tick,this.audio.play(t);let n=this.p.petPoint(t);if(this.burst(n.x,n.y+.16,n.z,8,.55,["#ffccb8","#ffdf87"]),t==="bird"){for(let o=0;o<3;o++){let a=this.spawn(this.p.anchors.tree);a&&(a.f="sunlight")}return}let s=o=>(o.x-n.x)**2+(o.z-n.z)**2,r=this.items.filter(o=>o.state==="ground"&&s(o)<2.6**2).sort((o,a)=>s(o)-s(a)).slice(0,t==="squirrel"?2:4);t==="hedgehog"?this.sprinkle(this.active,n,r):r.forEach((o,a)=>this.collect(o,a*.045))}prop(t){var r,o,a;if((t==="cat"||t==="bench")&&(t="bench",this.lastPet=this.tick,this.audio.play("meow")),this.drops.has(t))return;let e=this.p.props[t];if(!e)return;let n=(o=(r=this.propHits.get(t))==null?void 0:r.base)!=null?o:e.position.y;this.propHits.set(t,{tick:this.tick,base:n}),this.audio.play("prop",["bench","honey","nori","maple","yam"].indexOf(t));let s=this.p.anchors[t];if(this.burst(s.x,s.y,s.z,12,.8,((a=Te[t])==null?void 0:a.color)||"#ffe3a5"),t==="bench")for(let l of this.items)l.state==="ground"&&Math.hypot(l.x-s.x,l.z-s.z)<2.05&&(l.bump=this.tick)}faceCamera(t,e,n=!1){if(this.sealAge>=.42)return;let s=this.p.bag,r=s.userData.parkYaw,o=Math.atan2(t.x-s.position.x,t.z-s.position.z),a=Math.atan2(Math.sin(o-r),Math.cos(o-r));s.userData.parkYaw=n?o:r+a*-Math.expm1(-10*e)}pokeBag(){return this.sealAge>=0||this.bagCount>=36?!1:(this.pokeTick=this.tick,this.audio.play("poke"),!0)}get bagTap(){return this.tapAt(this.tick*sn)}tapAt(t){var n;let e=Ye((t-((n=this.pokeTick)!=null?n:-1e3)*sn)/.34,0,1);return e===1?0:Math.sin(2*nn*e)*(1-e)**2}updateBagPose(t=this.tick*sn){var y;let e=this.p,n=Ye((t-((y=this.arrivalTick)!=null?y:-1e3)*sn)/.48,0,1),s=n<.66?_n(.45,1.08,ie.smoothstep(n,0,.66)):_n(1.08,1,ie.smoothstep(n,.66,1)),r=Math.max(0,t-this.lastCatch*sn),o=Math.max(0,t-this.fullTick*sn),a=r<.16?Math.sin(r/.16*nn):0,l=this.fullCueActive&&o<.64?Math.abs(Math.sin(o/.32*nn))*(1-o/.78):0,c=this.fullCueActive?.021*Math.sin(t*4.8):0,h=Ye((this.sealAge-.42)/.6,0,1),f=.2*(1-ie.smoothstep(n,0,.66))-.028*Math.sin(Math.PI*ie.smoothstep(n,.66,1));e.bag.position.y=.24+.045*Math.sin(t*2.15)+f+.105*this.tapAt(t)+.072*a+.31*l+.63*Math.sin(nn*h)+Math.abs(c),e.bag.rotation.set(.06*(1-h),e.bag.userData.parkYaw+nn*h,c*.3,"YXZ");let u=.105*this.tapAt(t)+.06*a+.09*l+c;e.bag.scale.set(1+u,1-u*.8,1+u*1.4).multiplyScalar(ef*s),e.syncOpening(),e.anchors.bag.set(0,.8,0),e.bag.localToWorld(e.anchors.bag);let p=e.bagContact,g=e.bag.position.y;p.position.set(e.bag.position.x,.032,e.bag.position.z),p.scale.setScalar(1/(1+.48*g)),p.material.opacity=1/(1+1.35*g),p.rotation.z=e.bag.rotation.y}nextBag(t=!1){this.pokeTick=void 0,t&&(this.arrivalTick=this.tick,this.audio.play("newbag")),this.contents=[],this.bagKings=0,this.counts=cf(),this.reserved=0,this.bagCount=0,this.sealAge=-1,this.sealStroke=this.sealStart=0,this.strokeDirection=1,this.finished=!1}step(){if(this.tick++,this.updateBagPose(),this.openingBreeze&&(this.tick===24||this.tick===34||this.tick===44)&&this.introLeaf(),this.lastBendX=this.bendX.x,this.lastBendZ=this.bendZ.x,this.lastSquash=this.squash.x,af(this.bendZ,86,7.2),af(this.bendX,92,8),af(this.squash,255,12),this.delayIndex=(this.delayIndex+1)%9,this.history[this.delayIndex][0]=this.bendX.x,this.history[this.delayIndex][1]=this.bendZ.x,this.fill+=(this.bagCount/36-this.fill)*.12,this.invitationPhase!==null&&this.tick%6===0){let n=this.p.lipPoint(this.invitationPhase);this.burst(n.x+.09*Math.sin(this.p.bag.rotation.y),n.y+.09,n.z+.09*Math.cos(this.p.bag.rotation.y),2,.36,"#ffdf82")}if(this.sealAge>=0){if(this.sealAge+=sn,this.sealAge<.42&&this.tick%4===0){let n=this.sealAge/.42,s=this.p.lipPoint(this.strokeDirection<0?1-n:n);this.burst(s.x,s.y,s.z,3,.6)}this.sealAge>=.42&&this.sealAge<.42+sn&&this.burst(this.p.opening.x,this.p.opening.y,this.p.opening.z,95,2),this.sealAge>=.73&&(this.finished=!0)}this.sweeping&&this.sweepPoint&&this.sweep(this.sweepPoint);let t=0,e=this.groundFlavors;for(let n in e)e[n]=0;for(let n of this.items)n.state==="ground"&&(t++,e[n.f]++);for(let n of this.items){n.state==="ground"&&n.dressing&&this.tick>=n.dressing.tick&&(e[n.f]--,this.dressChip(n),e[n.f]++),n.previousState=n.state,n.lastX=n.x,n.lastY=n.y,n.lastZ=n.z,n.lastRX=n.rx,n.lastRY=n.ry,n.lastRZ=n.rz,n.age+=sn;let s=n.age;if(n.state==="fall"){n.vy=Math.max(-n.terminal,n.vy-sn*10.6),n.y+=n.vy*sn;let r=Ye((n.ay-n.y)/(n.ay-n.floor),0,1),o=Math.sin(r*nn);n.x=_n(n.ax,n.tx,r)+o*(.28*Math.sin(5.7*s+n.phase)+.12*Math.sin(10.1*s+n.phase)+.17*s),n.z=_n(n.az,n.tz,r)+o*(.22*Math.cos(4*s+n.phase)+.095*Math.sin(9*s)),n.rx=-1.05+.65*Math.cos(5.7*s+n.phase),n.rz=.62*Math.cos(5.7*s+n.phase)+.26*Math.cos(10.1*s+n.phase),n.ry+=sn*.82,n.y<=n.floor+.026&&(n.state="press",n.age=0,n.x=n.tx,n.z=n.tz,n.y=n.floor+.026,n.rx=-nn/2,n.rz=0)}else if(n.state==="press"&&s>=.04)n.state="pop",n.age=0,n.startRot=n.ry,n.rx=0,this.landed++,this.burst(n.x,n.y+.04,n.z,5+Math.floor(this.fx()*3)),this.audio.play(n.king?"kingCrunch":"crunch"),n.king&&this.impact({x:n.x,y:n.floor+.034,z:n.z,tick:this.tick});else if(n.state==="pop"){let r=Math.min(1,s/.2),o=Math.min(1,Math.max(0,(s-.2)/.14));if(n.y=n.floor+n.size*.68+1.04*r*(1-r)+.046*Math.sin(o*nn),n.ry=n.startRot+nn*r,n.rz=.34*Math.sin(r*nn),s>=.34&&(n.state="ground",n.age=0,t++,e[n.f]++,t>64)){let a=this.items.find(l=>l.state==="ground"&&e[l.f]>1);a&&(a.state="done",e[a.f]--,t--)}}else if(n.state==="fly"&&s>=0){let r=Math.min(1,s/.67),o=1-r,a=this.p.opening;n.x=o*o*n.ax+2*o*r*((n.ax+a.x)/2-.23)+r*r*a.x,n.z=o*o*n.az+2*o*r*((n.az+a.z)/2-.12)+r*r*a.z,n.y=o*o*n.ay+2*o*r*(2.55+Math.abs(n.ax-a.x)*.17)+r*r*a.y;let l=Math.sin(nn*r)*.19;if(n.x+=l*Math.cos(r*as*1.6),n.z+=l*Math.sin(r*as*1.6),n.y+=.19*Math.sin(nn*Math.min(1,r/.18)),this.tick%6===0&&r<.94&&this.burst(n.x,n.y,n.z,1,.23),n.ry=n.startRot+as*r,n.rx=.65*Math.sin(nn*r),r===1){n.state="done",this.reserved-=n.credit,this.bagCount+=n.credit,this.counts[n.f]+=n.credit;for(let c=0;c<n.credit;c++)this.contents.push(n.f);if(this.lastCatch=this.tick,this.burst(a.x,a.y,a.z,6),n.king)for(let c of[-1,1])this.burst(a.x+.2*c,a.y+.06,a.z,6,1.3,"#fff09d");n.king&&(this.bagKings++,this.kingCredited+=n.credit,this.audio.play("kingCatch")),this.audio.play("catch",this.bagCount),this.bagCount===36&&(this.fullTick=this.tick,this.audio.play("full"),this.burst(a.x,a.y,a.z,40,1.9,["#ffdc68","#fff3b7","#ffadb0","#ffc56d"]))}}}for(let n of this.items)n.king&&(n.state==="fall"||n.state==="ground"&&this.tick%16===0)&&this.tick%4===0&&this.burst(n.x,n.y,n.z,2,.21,"#fff397");Ia(this.showers,n=>this.tick<n.land),Ia(this.impacts,n=>this.tick-n.tick<32),Ia(this.items,n=>n.state!=="done"),this.advanceParticles()}advanceParticles(){for(let t of this.particles)t.age+=sn,t.x+=t.vx*sn,t.y+=t.vy*sn,t.z+=t.vz*sn,t.vy-=sn*4.2;Ia(this.particles,t=>t.age<t.life)}draw(t=1,e=!1){var d,m,v,b;let n=this.dummy,s=this.p,r=(this.tick-1+t)*sn;this.weatherCount!==this.bagCount&&(s.flavor(this.active,r,this.counts),this.weatherCount=this.bagCount),s.weather(r);let o=Ye((this.tick-this.lastPet)/44,0,1),a=this.items.find(x=>x.state==="fall");s.catPose(r,Ye(1-(this.tick-this.lastShake)/100,0,1),o,s.frost.visible,a);for(let[x,w]of Object.entries(s.pets))if(w.visible){let S=Ye((this.tick-((d=this.petHits.get(x))!=null?d:-1e3))/45,0,1);s.petPose(x,r,a?1:0,S)}for(let[x,w]of this.drops){let S=(this.tick-w.start)/60,_=s.pets[x]||s.props[x];if(_.position.y=w.base+(S<.48?2.3*(1-(S/.48)**2):.29*Math.abs(Math.sin((S-.48)*12))*Math.exp(-6*(S-.48))),S>=.48&&!w.landed){w.landed=!0;let M=s.pets[x]?s.petPoint(x):s.anchors[x];this.burst(M.x,M.y,M.z,22,1.2,((m=Te[x])==null?void 0:m.color)||"#ffc27d"),s.pets[x]&&this.petHits.set(x,this.tick)}S>=1.35&&(_.position.y=w.base,this.drops.delete(x))}this.pollen.count=this.ripples.count=this.dew.count=this.steam.count=0;let l=Ye(1-(this.tick-this.lastShake)/84,0,1)*this.combo;for(let x=0;x<Math.ceil(8*l);x++){let w=r*(1+.65*this.combo)+x*2.4;n.position.set(s.tree.position.x+(1.4+.38*Math.sin(x))*Math.cos(w),2.25+.08*x+.13*Math.sin(w),s.tree.position.z+1.45*Math.sin(w)),n.scale.setScalar(.017+.012*Math.sin(w+x)),ki(this.pollen,n)}for(let x of this.impacts){let w=(this.tick-x.tick)/32;if(n.position.set(x.x,x.y,x.z),n.rotation.set(-nn/2,0,0),this.ripples.count>=this.ripples.instanceMatrix.count)break;this.ripples.setColorAt(this.ripples.count,of.set(x.color||"#ffd16b")),n.scale.setScalar(x.color?.06+w*.38:.1+w*.91),ki(this.ripples,n)}for(let[x,w]of this.propHits){let S=Ye((this.tick-w.tick)/28,0,1),_=s.props[x];_.position.y=w.base+.16*Math.abs(Math.sin(S*nn*1.8))*(1-S),_.rotation.z=.085*Math.sin(S*as)*(1-S),S===1&&this.propHits.delete(x)}this.leaves.count=this.sparks.count=this.shadows.count=this.snow.count=0;for(let x of Object.values(this.chips))x.count=0,((v=x.userData).items||(v.items=[])).length=0;let c=_n(this.lastBendX,this.bendX.x,t),h=_n(this.lastBendZ,this.bendZ.x,t),f=_n(this.lastSquash,this.squash.x,t);s.tree.rotation.set(c,0,h),s.tree.scale.set(1-f*.38,1+f,1-f*.38);for(let x=0;x<s.layers.length;x++){let w=(this.delayIndex-3-x+9)%9,S=this.history[w],_=this.history[(w+8)%9];s.layers[x].rotation.set(.54*(_n(_[0],S[0],t)-c)+Math.sin(r*1.25+x)*.002,0,.64*(_n(_[1],S[1],t)-h)+Math.cos(r+x)*.002)}s.leafy.emissive&&(s.leafy.emissiveIntensity=.17+l*.13+this.hover*(.09+.045*Math.sin(r*3)));for(let x of this.items){let w=x.state==="fall"||x.state==="press",S=w?this.leaves:this.chips[x.king&&x.f==="sunlight"?"king":x.f],_=x.size*(w?1.21:this.style==="clay"?1.47:1.39);if(x.king&&(_*=1.35),x.state==="fly"&&x.age>.52&&(_*=1-.65*Ye((x.age-.52)/.15,0,1)),t<1&&x.previousState===x.state&&x.state!=="ground"?(n.position.set(_n(x.lastX,x.x,t),_n(x.lastY,x.y,t),_n(x.lastZ,x.z,t)),n.rotation.set(_n(x.lastRX,x.rx,t),_n(x.lastRY,x.ry,t),_n(x.lastRZ,x.rz,t),"YXZ")):(n.position.set(x.x,x.y,x.z),n.rotation.set(x.rx,x.ry,x.rz,"YXZ")),!w){let E=x.size*(this.style==="clay"?1.47:1.39),P=((b=x.surfaceY)!=null?b:x.surfaceY=s.height(x.tx,x.tz))-x.floor-E*S.geometry.boundingBox.min.y-x.size*.68,U=x.state==="fly"?(1-Ye(x.age/.67,0,1))**2:1;n.position.y+=P*U}if(x.seasonPop!=null&&x.state==="ground"){let E=Math.sin(nn*Ye((this.tick-x.seasonPop)/22,0,1));n.position.y+=.33*E,n.rotation.z+=.36*E}x.bump!=null&&x.state==="ground"&&(n.position.y+=.22*Math.sin(nn*Ye((this.tick-x.bump)/24,0,1))),n.scale.set(_,_*(x.state==="press"?.68:1),_),w?this.leaves.setColorAt(S.count,x.king?f1:this.leafTints[x.f]):S.userData.items.push(x),ki(S,n);let M=Math.max(0,x.y-x.floor),D=x.size*(2.3+Math.min(M,2)*.34);n.position.set(x.x,(x.state==="ground"?x.surfaceY:s.height(x.x,x.z))+.01,x.z),n.rotation.set(0,0,0),n.scale.set(D,1,D*.79),ki(this.shadows,n)}for(let x of this.particles){let w=sn*(1-t);n.position.set(x.x-x.vx*w,x.y-x.vy*w,x.z-x.vz*w),n.rotation.set(x.age*7,x.age*8,0),n.scale.setScalar(x.sz*(1-x.age/x.life)),this.sparks.setColorAt(this.sparks.count,of.set(x.color)),ki(this.sparks,n)}for(let x of Object.values(this.spices))x.count=0;for(let x of this.showers){let w=1-(x.land-this.tick)/x.span;w<0||(n.position.set(_n(x.ax,x.x,w),_n(x.ay,.15,w)+.45*Math.sin(nn*w),_n(x.az,x.z,w)),n.rotation.set(x.spin+w*3,w*5,x.spin-w*4),n.scale.set(x.size,x.size*(x.key==="honey"?1.9:1),x.size),ki(this.spices[x.key],n))}if(this.active==="snow"||s.weights.snow>=.45*.18)for(let[x,w,S,_]of this.snowflakes)n.position.set(x+.12*Math.sin(r+x),((w-r*.5*_)%5.6+5.6)%5.6,S),n.scale.setScalar(.03*_*_+.008),ki(this.snow,n);for(let x of["nori","maple","yam","honey","tangerine","chestnut"]){if(x!==this.active&&s.weights[x]<.45*.18)continue;let w=of.set(x==="chestnut"?"#ddc4b1":Te[x].leaf),S=s.anchors[x];if(x==="chestnut"){for(let _=0;_<12;_++){let M=(r*.46+_/12)%1;n.position.set(S.x+.11*Math.sin(M*6+_),S.y+.13+.66*M,S.z+.075*Math.cos(_)),n.rotation.set(0,.48,.22*Math.sin(_+r)),n.scale.setScalar(.06+.17*Math.sin(Math.PI*M)),ki(this.steam,n)}continue}for(let _=0;_<12;_++){let M=_*2.4+r*.6;n.position.set(S.x+.48*Math.cos(M),S.y+.13+.33*(1+Math.sin(r*.84+_*1.3)),S.z+.33*Math.sin(M)),n.scale.setScalar(.018+.008*Math.sin(r*1.8+_)),this.dew.setColorAt(this.dew.count,w),ki(this.dew,n)}}for(let x of this.dynamicMeshes){let w=x.count>0||x.userData.prevCount>0;x.userData.prevCount=x.count,w&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0))}if(this.ring.visible=!!this.sweepPoint,this.ring.scale.setScalar(this.sweepRadius/.86*(1+.12*Math.exp(-Math.max(0,this.tick-this.lastSweep)/7))),this.innerRing.rotation.z=r*4,this.sweepPoint&&this.ring.position.set(this.sweepPoint.x,s.height(this.sweepPoint.x,this.sweepPoint.z)+.033,this.sweepPoint.z),e)return;this.updateBagPose(r);let u=this.sealAge>=0?_n(this.sealStart,1,Ye(this.sealAge/.42,0,1)):this.sealStroke;if(this.lastContents!==this.bagCount){for(let x of Object.values(this.packed))x.count=0;this.contents.forEach((x,w)=>{let S=w*2.4,_=.49+.0334*w;n.position.set(.156*Math.cos(S)*(1-.55*(w/35)**5),_,.003*Math.sin(S));let M=Ye((_-1.22)/.43,0,1);n.rotation.set(-1.53+.45*M+.012*Math.sin(S),.016*Math.sin(w),.15*Math.cos(S),"ZYX"),n.scale.set(.19,.082+.034*M,.13),ki(this.packed[x],n)});for(let x of Object.values(this.packed))x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere();this.lastContents=this.bagCount}for(let x of Object.values(this.packed)){let w=ie.smoothstep(u,0,.85);x.scale.set(1-.07*w,1-.4*w,1-.24*w),x.position.y=.13*w+.052*Math.max(0,this.tapAt(r)),x.visible=u<.96}let p=Math.round(this.fill*40)+"/"+Math.round(u*48)+"/"+this.strokeDirection;this.lastBagShape!==p&&(s.shape(this.fill,u,this.strokeDirection),s.syncOpening(),this.lastBagShape=p);let g=this.sealAge<0?this.sealStroke:this.sealAge/.42,y=this.invitationPhase;if(this.bagHalo.visible=y!==null,this.bagHalo.visible){let x=.5-.5*Math.cos(as*y),{x:w,z:S}=s.bag.position,_=this.bagHalo;if(_.position.x!==w||_.position.z!==S){_.position.set(w,0,S);let M=_.geometry.attributes.position;for(let D=0;D<M.count;D++)M.setY(D,s.height(w+M.getX(D),S+M.getZ(D))+.012);M.needsUpdate=!0,_.geometry.computeBoundingSphere()}this.bagHalo.material.opacity=.62+.29*x}s.heat(g<1?g:0,this.strokeDirection,y)}demoEvent(t,e){if(t!=="idle"){if(t==="chips"||t==="sealed"){if(e===0){for(let n=0;n<(t==="sealed"?36:16);n++)this.counts[this.active]++;this.bagCount=this.counts[this.active],this.contents=Array(this.bagCount).fill(this.active),this.fill=this.bagCount/36}if(t==="sealed"&&e===100&&this.seal(),t==="chips"&&(e===0||e===24||e===39||e===56||e===68)){let n=this.p.anchors.tree.clone();n.x=-2+this.r()*3.4,n.z=-1+this.r()*2.4,this.shake(n)}}if(t!=="sealed"&&(e%120===66||e%120===97)){let n=this.p.anchors.tree.clone();n.x+=e%120===66?1.49:-1.18,n.z+=1.39,n.y-=.25,this.shake(n)}}}};var cm={shake:.085,gust:.28,crunch:.045,kingCrunch:.07,catch:.03,prop:.065},hf=24,jc=class{constructor(){this.muted=!1,this.r=je(29317),this.noiseSamples=null,this.wasHidden=!1,this.lastPlayed=Object.create(null),this.activeVoices=0,this.peakVoices=0,this.lastNote=-1/0,this.catchStreak=0,this.counts=Object.fromEntries(["shake","crunch","catch","seal","poke","gust","zip","full","kingCrunch","kingCatch","prop","rattle","copy","season","coin","buy","build","bird","squirrel","shiba","hedgehog","meow","fanfare","shelveLift","shelve","unlock","newbag","paper"].map(t=>[t,0]))}suspend(){if(this.wasHidden=!0,this.needsWake=!0,this.out&&this.ctx)try{this.out.gain.setValueAtTime(0,this.ctx.currentTime)}catch{}}rebuild(){var e;let t=this.ctx;this.ctx=null,this.out=null,this.noise=null,this.activeVoices=0,this.clockAt=0,this.clockTime=-1,this.lastPlayed=Object.create(null),t&&t.state!=="closed"&&((e=t.close)==null||e.call(t).catch(()=>{}))}unlock(t=!1){var e,n,s;if(((e=this.ctx)==null?void 0:e.state)==="closed"&&this.rebuild(),t&&this.ctx&&(this.wasHidden||this.ctx.state==="interrupted")&&(this.wasHidden=!1,this.needsWake=!1,this.rebuild()),!this.ctx){let r=globalThis.AudioContext||globalThis.webkitAudioContext;if(!r)return;try{this.ctx=new r}catch{return}this.activeVoices=0,this.lastPlayed=Object.create(null),this.ctx.onstatechange=()=>{this.ctx&&this.ctx.state!=="running"&&(this.needsWake=!0,this.ctx.state==="interrupted"&&(this.wasHidden=!0))},this.out=this.ctx.createGain(),this.out.gain.value=this.muted?0:.53;let o=this.ctx.createDynamicsCompressor();this.out.connect(o),o.connect(this.ctx.destination);let a=this.ctx.sampleRate*2;if(!this.noiseSamples||this.noiseSamples.length!==a){this.noiseSamples=new Float32Array(a);for(let f=0;f<a;f++)this.noiseSamples[f]=this.r()*2-1}this.noise=this.ctx.createBuffer(1,a,this.ctx.sampleRate),this.noise.getChannelData(0).set(this.noiseSamples);let l=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();l.buffer=this.noise,l.loop=!0,c.type="lowpass",c.frequency.value=650,h.gain.value=.022,l.connect(c).connect(h).connect(this.out),this.track(l,c,h),l.start()}if(this.out&&this.ctx)try{this.out.gain.setValueAtTime(this.muted?0:.53,this.ctx.currentTime)}catch{}if(this.ctx.state!=="running"||this.needsWake){this.needsWake=!1,this.lastPlayed=Object.create(null),this.activeVoices>1&&(this.activeVoices=1),(s=(n=this.ctx).resume)==null||s.call(n).catch(()=>{});try{let r=this.ctx.createBufferSource();r.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),r.connect(this.ctx.destination),r.start(0)}catch{}}}mute(t){this.muted=t,this.out&&this.out.gain.setTargetAtTime(t?0:.53,this.ctx.currentTime,.015)}track(t,...e){this.activeVoices++,this.peakVoices=Math.max(this.peakVoices,this.activeVoices),t.onended=()=>{this.activeVoices=Math.max(0,this.activeVoices-1),t.disconnect();for(let n of e)n.disconnect()}}noiseHit(t,e,n,s,r=.9){if(this.activeVoices>=hf-3)return;let o=this.ctx,a=o.createBufferSource(),l=o.createBiquadFilter(),c=o.createGain();a.buffer=this.noise,l.type="bandpass",l.frequency.value=n,l.Q.value=r,c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(s,t+.002),c.gain.exponentialRampToValueAtTime(1e-4,t+e),a.connect(l).connect(c).connect(this.out),this.track(a,l,c),a.start(t,this.r()),a.stop(t+e+.01)}tone(t,e,n,s,r,o="sine"){if(this.activeVoices>=hf||r<.08&&this.activeVoices>=16)return;let a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=o,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(n,t+s),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+s),a.connect(l).connect(this.out),this.track(a,l),a.start(t),a.stop(t+s+.01)}play(t,e=0){var r,o,a,l;if(!this.ctx||this.muted||document.hidden)return;let n=this.ctx.currentTime,s=(a=(o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))!=null?a:0;if(this.ctx.state==="running"&&s&&(this.clockAt&&s-this.clockAt>400&&n===this.clockTime&&(this.wasHidden=!0),(n!==this.clockTime||!this.clockAt)&&(this.clockTime=n,this.clockAt=s)),cm[t]){if(n-((l=this.lastPlayed[t])!=null?l:-1/0)<cm[t]-1e-9)return;this.lastPlayed[t]=n}if(this.counts[t]++,t==="shake"&&(this.tone(n,174,77,.15,.19,"triangle"),this.noiseHit(n,.23,2100,.28),this.noiseHit(n+.055,.16,4200,.16)),t==="kingCrunch"&&(this.tone(n,215,64,.16,.31,"triangle"),this.noiseHit(n,.12,1370,.52),this.noiseHit(n+.047,.067,4350,.38)),t==="gust"){this.noiseHit(n,.55,1150,.39,.55),this.noiseHit(n+.11,.35,3100,.24);for(let[c,h]of[784,1047,1319].entries())this.tone(n+c*.095,h,h*.998,.35,.077)}if(t==="zip"&&(this.noiseHit(n,.075,2e3+3400*e,.32,1.4),this.tone(n,312+370*e,405+590*e,.05,.06)),(t==="full"||t==="kingCatch"||t==="copy")&&((t==="full"?[659,880,1047,1568]:t==="copy"?[987,1319]:[784,1047,1319]).forEach((h,f)=>{this.tone(n+.055*f,h,h*.998,.32,.18),this.tone(n+.055*f,2*h,2*h,.072,.046)}),t!=="copy"&&(this.noiseHit(n+.07,.22,4600,.23),this.tone(n,183,76,.14,.24))),t==="prop"){let c=[220,698,587,784][e]||330;this.tone(n,c,c*.8,.12,.28,"triangle"),this.noiseHit(n,.034,1270,.18)}if((t==="coin"||t==="buy")&&(t==="coin"?[784,988,1175,1319,1568,1976,2349,2637]:[988,1568]).forEach((h,f)=>{let u=n+(t==="coin"&&f>=2?1+(f-2)*.068:f*.066);this.tone(u,h,h*.998,.19,.13),this.tone(u,h*2.6,h*2.5,.045,.032)}),t==="fanfare"){let c=e==="SSR"?[392,494,587,740,880,1175,1568,1976]:e==="SR"||e==="SR+"?[392,494,587,740,880,1175]:[523.25,659.25,987.77,1174.66];c.forEach((h,f)=>this.tone(n+f*.077,h,h*.999,.43,.12)),this.noiseHit(n+.06,.2,5900,.1);for(let h=0;h<c.length&&this.activeVoices<hf-8;h++){let f=c[h];this.tone(n+h*.077,f*2.01,f*2,.12,.042,"triangle")}}if(t==="shelveLift"&&(this.noiseHit(n,.21,1600,.17),this.tone(n,330,785,.23,.09,"triangle")),t==="shelve"&&(this.noiseHit(n,.054,1150,.3),this.tone(n,210,92,.095,.25,"triangle"),this.tone(n+.045,880,875,.22,.11),this.tone(n+.12,880,875,.19,.036)),t==="unlock")for(let[c,h]of[988,1319,1760].entries())this.tone(n+.07+c*.09,h,h*.999,.36,.14);if(t==="newbag"&&(this.noiseHit(n,.072,3600,.21),this.noiseHit(n+.12,.09,5200,.12),this.tone(n+.09,270,540,.17,.095,"triangle")),t==="build"&&(this.tone(n,175,420,.16,.15,"triangle"),this.tone(n+.18,523,658,.17,.12)),t==="bird"&&(this.tone(n,1760,2910,.095,.115),this.tone(n+.125,2540,1940,.13,.105)),t==="squirrel")for(let c=0;c<3;c++)this.tone(n+.072*c,940+c*90,1720,.052,.09,"triangle");if(t==="hedgehog")for(let c=0;c<3;c++)this.noiseHit(n+c*.086,.063,790+180*c,.14),this.tone(n+c*.086,275,210,.065,.072);if(t==="shiba"&&(this.noiseHit(n,.08,870,.19),this.tone(n,440,211,.14,.21,"triangle"),this.tone(n+.16,351,192,.09,.12,"triangle")),t==="meow"&&(this.tone(n,370,685,.13,.14,"triangle"),this.tone(n+.105,685,356,.25,.15,"triangle"),this.noiseHit(n+.23,.25,260,.14,1.4)),t==="season"){for(let c=0;c<6;c++)this.noiseHit(n+c*.032,.062,2600+this.r()*2900,.12);for(let[c,h]of[1047,1319,1568].entries())this.tone(n+.09+c*.053,h,h*.998,.16,.072)}if(t==="rattle"){for(let c=0;c<4;c++)this.noiseHit(n+c*.027,.037+this.r()*.025,1100+this.r()*3900,.21+this.r()*.14);this.tone(n,130,72,.085,.11)}if(t==="crunch"){this.noiseHit(n,.06,1450+this.r()*1550,.56,.7);for(let c=0;c<2;c++)this.noiseHit(n+.009+c*.009,.012+this.r()*.023,3200+this.r()*3300,.18+this.r()*.13);this.tone(n,320,112,.042,.14)}if(t==="catch"){let c=[523.25,587.33,659.25,784,880,1046.5,1174.66,1318.51,1568,1760,2093,2349.32];this.catchStreak=n-this.lastNote<=.85?this.catchStreak+1:0;let h=[10,9,8,7,8,9,8,7,6],f=this.catchStreak<c.length?this.catchStreak:h[(this.catchStreak-c.length)%h.length];e>30&&(f=c.length-(36-e)-1),this.lastNote=n;let u=c[f];this.tone(n,u,u*.998,.22,.18),this.tone(n,u*2,u*2,.08,.042),this.noiseHit(n,.074,4100,.23)}t==="paper"&&(this.noiseHit(n,.084,3650,.115,.63),this.noiseHit(n+.053,.055,6100,.072,1.1),this.tone(n+.078,720,430,.063,.046,"triangle")),t==="poke"&&(this.tone(n,152+this.r()*15,69,.16,.36),this.noiseHit(n,.061,2400,.38,.75),this.noiseHit(n+.041,.13,4800,.17)),t==="seal"&&(this.noiseHit(n,.35,3900,.46),this.noiseHit(n+.1,.19,6400,.22),this.tone(n+.42,220,82,.18,.45),this.noiseHit(n+.425,.12,1300,.49))}};var d1=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  <defs><linearGradient id="rim" x2=".8" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fff5b2"/><stop offset=".46" stop-color="#f5bd42"/><stop offset="1" stop-color="#b66912"/></linearGradient></defs>
  <circle cx="20" cy="21" r="18" fill="#ae6010"/><circle cx="20" cy="19.4" r="17.5" fill="url(#rim)" stroke="#e49a23" stroke-width="1.3"/>
  <circle cx="20" cy="19.4" r="14.1" fill="#f8c44d" stroke="#ffec99" stroke-width="1.4"/>
  <path d="M19 26C13 24 7 20 9 16c1-3 5-6 9-7l2 5 2-5c5 1 9 5 10 9-3 4-7 7-12 8l3 5-2 1z" fill="#bd721a" stroke="#ffe991" stroke-width="1.1"/>
  <path d="M20 25l-7-8m7 8-3-13m3 13 5-12m-5 12 9-8" stroke="#f4b743" fill="none" stroke-linecap="round"/>
  <path d="M6 14a15 15 0 0 1 7-8m1 0 2-.7" fill="none" stroke="#fff8c7" stroke-width="2.5" stroke-linecap="round"/>
</svg>`,p1="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(d1);function La(){let i=new Image;return i.alt="",i.className="ginkgoCoin",i.src=p1,i}var uf=new WeakMap;function hm(i,t){let e=uf.get(i);if(e){e.push(t);return}e=[t],uf.set(i,e);let n=i.getContext("2d");function s(r){let o=Math.min(devicePixelRatio||1,2),a=Math.round(innerWidth*o),l=Math.round(innerHeight*o);(i.width!==a||i.height!==l)&&(i.width=a,i.height=l),n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,innerWidth,innerHeight);for(let c=e.length-1;c>=0;c--)e[c](n,r)||e.splice(c,1);e.length?requestAnimationFrame(s):uf.delete(i)}requestAnimationFrame(s)}function um(i){if(i.id==="wallet")for(let t of i.querySelectorAll(".awning,#coins"))t.animate([{transform:"scale(1)"},{transform:"scale(1.13)",offset:.38},{transform:"scale(1)"}],{duration:310});i.animate([{boxShadow:"0 0 0 1px #ffe8aa",filter:"brightness(1.18)"},{boxShadow:"0 0 18px 4px #f6bc55a6",offset:.28},{boxShadow:"0 0 0 6px #ffe29700",filter:"brightness(1)"}],{duration:480})}function fm(i,t,e,n,s){let r=La(),o=Array.from({length:16+Math.min(12,Math.floor(n/9))},(f,u)=>({offset:u*.018,lift:innerHeight*(.18+.15*Math.random()),spread:(Math.random()-.5)*innerWidth*.45,spin:4+Math.random()*6})),a=performance.now(),l=0,c=t.getBoundingClientRect(),h=()=>{c=t.getBoundingClientRect()};return window.addEventListener("resize",h),hm(i,(f,u)=>{let p=c.left+c.width/2,g=c.top+c.height/2,y=0;for(let d of o){let m=(u-a)/1e3-d.offset;if(m<0)continue;if(m>=1){y++;continue}let v=Math.sin(m*Math.PI),b=m*m,x=10+v*4;f.save(),f.translate(e.x+(p-e.x)*b+v*d.spread,e.y+(g-e.y)*b-v*d.lift),f.rotate(.28*Math.sin(m*d.spin));let w=m*d.spin,S=Math.max(.045,Math.abs(Math.cos(w))),_=2.6*Math.sin(w);f.fillStyle="#bd761d",f.beginPath(),f.ellipse(0,0,x*S+Math.abs(_),x,0,0,Math.PI*2),f.fill(),f.translate(_,0),f.scale(S,1),r.complete&&r.naturalWidth&&f.drawImage(r,-x,-x,2*x,2*x),f.restore()}return y!==l&&((!l||y===o.length)&&um(t),s(y/o.length),l=y),y===o.length&&window.removeEventListener("resize",h),y<o.length}),o.length}function dm(i,t,e){um(t);let n=t.getBoundingClientRect(),s=n.left+n.width/2,r=n.top+n.height/2,o=Array.from({length:e?34:18},(l,c)=>({angle:-Math.PI*(.06+.88*(c+Math.random())/(e?34:18)),speed:45+Math.random()*72,radius:2.4+Math.random()*3.6})),a=performance.now();hm(i,(l,c)=>{let h=(c-a)/690;if(h>=1)return!1;for(let[f,u]of o.entries()){let p=u.speed*(1-(1-h)**2);l.save(),l.translate(s+p*Math.cos(u.angle),r+p*Math.sin(u.angle)+28*h*h),l.rotate(f+h*2),l.scale(u.radius*(1-h),u.radius*(1-h)),l.globalAlpha=1-h*h,l.fillStyle=["#ffbd3f","#fff5af","#efad70"][f%3],l.beginPath();for(let g=0;g<8;g++){let y=g*Math.PI/4,d=g%2?.28:1;l.lineTo(d*Math.cos(y),d*Math.sin(y))}l.closePath(),l.fill(),l.restore()}return!0})}var ao={stalls:'<path d="M10 30h44v23H10z" fill="#eecda0"/><path d="M7 27l7-16h36l7 16v5H7z" fill="#c6654d"/><path d="M22 11h7l-2 21h-9zm15 0h6l5 21h-9z" fill="#fff4dc"/><path d="M17 38h30v11H17z" fill="#927358"/>',companions:'<g fill="#ab7758"><ellipse cx="18" cy="26" rx="6" ry="9" transform="rotate(-24 18 26)"/><ellipse cx="31" cy="19" rx="6" ry="9"/><ellipse cx="45" cy="24" rx="6" ry="9" transform="rotate(22 45 24)"/><path d="M15 45q2-6 12-15 6-6 13 3l10 12q3 11-10 8-8-5-15 0-13 4-10-8z"/></g>',stickers:'<path d="m31 6 9 16 17 4-12 14 2 17-17-8-16 7 3-18L6 24l18-2z" fill="#edbc55" stroke="white" stroke-width="5"/>',skins:'<path d="M14 8l37-1-2 8 2 39-37 2 2-37z" fill="#927a92"/><path d="M18 11h29m-29 39h29" stroke="#e8d2bb" stroke-width="4"/><ellipse cx="32" cy="31" rx="12" ry="11" fill="#eedebd"/>',bird:'<ellipse cx="32" cy="39" rx="21" ry="16" fill="#fff4d5"/><circle cx="36" cy="25" r="15" fill="#b8764b"/><path d="m49 25 11 4-11 4" fill="#b88432"/><path d="M11 31q21-5 24 10-19 10-24-10" fill="#795847"/><circle cx="42" cy="23" r="2.5"/>',hedgehog:'<path d="M6 44q0-12 6-19l2 3 4-10 4 3 5-9 4 5 6-5 3 7 6-1 5 16-8 14z" fill="#865a4d"/><path d="M30 40q2-23 17-14l12 12q-9 12-29 10" fill="#edcc9e"/><circle cx="47" cy="32" r="2"/><circle cx="58" cy="38" r="2.6"/>',nori:'<path d="M7 46q3-28 21-31 23-3 30 28-21 16-51 3" fill="#a09a87"/><path d="M10 35q3-18 18-22 17-4 25 12l-8 4-6-2-6 6-9-3-9 6z" fill="#769960"/>',maple:'<path d="M29 55l3-24m-1 12L15 32m17 3 15-14" stroke="#735440" stroke-width="4"/>',yam:'<path d="M20 52l-4-29m14 30 2-40m6 39 12-33" stroke="#738269" stroke-width="3"/>',snow:'<path d="m6 27 13-5 10-13h7l7 13 13 5-4 5H11z" fill="#a3afbd"/><path d="M18 32h28v14H18zm5 15h18l7 8H15z" fill="#82929a"/><path d="M27 34h10v9H27z" fill="#ffe19f"/><path d="m10 25 11-5 9-13h5l6 13 13 5-9 1-13-6-12 5z" fill="#f7f6f0"/>',tangerine:'<path d="M9 31h47l-6 22H15z" fill="#b9824e"/><path d="M14 34q5-39 34-7" fill="none" stroke="#b78956" stroke-width="3"/>',chestnut:'<path d="M14 51V34h36v17z" fill="#bb7658"/><path d="M5 28q2 17 27 17t27-17z" fill="#62564e"/><ellipse cx="32" cy="28" rx="27" ry="8" fill="#81705d"/><path d="M22 20q-6-5 0-11m14 12q-6-7 0-13" fill="none" stroke="#d4b59c" stroke-width="2"/>'};ao.maple+=Array.from({length:9},(i,t)=>{let e=12+t%3*16,n=11+Math.floor(t/3)*10;return'<path d="m'+e+" "+n+' 4 3 4-6 2 6 5 1-4 4-6 2-6-4z" fill="'+["#c85642","#d9754f","#b75143"][t%3]+'"/>'}).join("");for(let[i,t]of[[17,24],[31,15],[47,22]])for(let e=0;e<4;e++)ao.yam+='<ellipse cx="'+(i+e%2*3)+'" cy="'+(t+e*4)+'" rx="4" ry="4" fill="'+(e%2?"#a181af":"#856598")+'"/>';for(let[i,t]of[[18,29],[29,23],[43,27],[32,33]])ao.tangerine+='<circle cx="'+i+'" cy="'+t+'" r="7" fill="#eb913c" stroke="#c27436"/>';for(let[i,t]of[[16,28],[27,25],[39,24],[46,29],[29,30]])ao.chestnut+='<ellipse cx="'+i+'" cy="'+t+'" rx="5" ry="4" fill="#a66f4c"/>';var pm={classic:["#677983","#faf6e6","#87969e","#ccad63"],pearl:["#b6a5bd","#fff3df","#c9becd","#c899a4"],kraft:["#ac7953","#e2b882","#b78a5c","#866141"],holo:["#9c85cd","#bcf5e5","#daa2cf","#9b83c9"],obsidian:["#231f28","#54414a","#2c2530","#d8ae59"]};function m1(i){let[t,e,n,s]=pm[i],o=i==="obsidian"?["#ae813c","#ffecad","#b38b42"]:["#839098","#fffefa","#99a6ae"],a=Array.from({length:14},(h,f)=>"l1.35 "+(f%2?"1.4":"-1.4")+" 1.35 "+(f%2?"-1.4":"1.4")).join(" "),l="M13 6 "+a+" L49 14 Q48 31 50.8 55 L50.8 58 "+a.replaceAll("l1.35","l-1.35").replaceAll(" 1.35 "," -1.35 ")+" L13 54 Q15 32 14 14Z",c={classic:'<path d="m36 13-11 12 3 1 12-13m5 25-12 13 3 1 12-13" fill="white" opacity=".48"/>',pearl:'<g fill="#fff9f4" opacity=".8"><circle cx="20" cy="18" r="2"/><circle cx="24" cy="15" r="1"/><circle cx="44" cy="47" r="1.7"/></g>',kraft:'<path d="M17 18l6-2m-5 3 5-1m16 30 7-2m-7 4 4-1" stroke="#9d6f46" opacity=".6"/>',holo:'<path d="m29 13-13 22 9-6 11-16m9 19-17 21 9-3 10-14" fill="#fcdfec" opacity=".7"/><path d="m41 13-20 31 8-5 15-26" fill="#b8f8ff" opacity=".65"/>',obsidian:'<path d="m18 18 5-4 5 2m11 33 5-4m-27-8 2 4 2-4-2-4z" fill="none" stroke="#dcb969" stroke-width="1"/>'}[i];return`<defs><linearGradient id="film" x2="1" y2=".32" gradientUnits="objectBoundingBox"><stop stop-color="${t}"/><stop offset=".31" stop-color="${e}"/><stop offset=".68" stop-color="${n}"/><stop offset="1" stop-color="${t}"/></linearGradient><linearGradient id="seal"><stop stop-color="${o[0]}"/><stop offset=".4" stop-color="${o[1]}"/><stop offset="1" stop-color="${o[2]}"/></linearGradient><pattern id="rib" width="2.3" height="5" patternUnits="userSpaceOnUse"><path d="M.3 0v5" stroke="#51494c" stroke-opacity=".4" stroke-width=".6"/></pattern><clipPath id="bag"><path d="${l}"/></clipPath></defs>
  <g transform="rotate(-5 32 32)"><path d="${l}" fill="url(#film)" stroke="${t}" stroke-width="1.2"/>
  <g clip-path="url(#bag)"><path d="M10 5h44v8H10zm0 47h44v9H10z" fill="url(#seal)"/><path d="M10 5h44v8H10zm0 47h44v9H10z" fill="url(#rib)"/>
  ${c}<path d="M17 15q2 16-.5 34m29-35q-2 17 .5 35" fill="none" stroke="${e}" opacity=".6"/>
  <circle cx="32" cy="32" r="11.7" fill="${s}"/><circle cx="32" cy="32" r="10" fill="${i==="kraft"?"#81583d":"#fbefd3"}"/>
  <path d="M24 31q2-7 7-6l1 2 2-2q6 0 7 6-4 1-8 5l1 4-2 .5-1-5z" fill="${i==="kraft"?"#f6bd5b":s}"/>
  <path d="M23 44h18m-14 2h10" stroke="${s}" stroke-width="1.3"/></g></g>`}for(let i of Object.keys(pm))ao[i]=m1(i);function $c(i){let t=new Image;return t.alt="",t.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="#4c3630">'+ao[i]+"</svg>"),t}var ff=[["\u6EE1\u5730\u7FFB\u9EC4\u94F6\u674F\u53F6\uFF0C\u5FFD\u60CA\u5929\u5730\u544A\u6210\u529F\u3002","\u845B\u7ECD\u4F53\u300A\u6668\u5174\u4E66\u6240\u89C1\u300B"],["\u79CB\u5929\uFF0C\u65E0\u8BBA\u5728\u4EC0\u4E48\u5730\u65B9\u7684\u79CB\u5929\uFF0C\u603B\u662F\u597D\u7684\u3002","\u90C1\u8FBE\u592B\u300A\u6545\u90FD\u7684\u79CB\u300B"],["\u4ECE\u69D0\u6811\u53F6\u5E95\uFF0C\u671D\u4E1C\u7EC6\u6570\u7740\u4E00\u4E1D\u4E00\u4E1D\u6F0F\u4E0B\u6765\u7684\u65E5\u5149","\u90C1\u8FBE\u592B\u300A\u6545\u90FD\u7684\u79CB\u300B"],["\u5317\u5E73\u4E4B\u79CB\u4FBF\u662F\u5929\u5802\u3002","\u8001\u820D\u300A\u201C\u4F4F\u201D\u7684\u68A6\u300B"],["\u5929\u662F\u90A3\u4E48\u9AD8\uFF0C\u90A3\u4E48\u84DD\uFF0C\u90A3\u4E48\u4EAE","\u8001\u820D\u300A\u56DB\u4E16\u540C\u5802\u300B"],["\u79CB\u5929\u50CF\u4E00\u9996\u6B4C\uFF0C\u6EB6\u6EB6\u5730\u628A\u6211\u4EEC\u6D78\u900F\u3002","\u6C6A\u66FE\u797A\u300A\u6591\u9E20\u300B"],["\u6211\u53EA\u89C9\u5F97\u4E00\u5230\u79CB\u5929\uFF0C\u81EA\u5DF1\u7684\u5FC3\u5883\u4FBF\u5341\u5206\u8C03\u548C\u3002","\u4E30\u5B50\u607A\u300A\u79CB\u300B"],["\u4EBA\u6563\u540E\uFF0C\u4E00\u94A9\u65B0\u6708\u5929\u5982\u6C34\u3002","\u8C22\u9038\u300A\u5343\u79CB\u5C81\u300B"],["\u9EC4\u8272\u7684\u82B1\u6DE1\u96C5\uFF0C\u767D\u8272\u7684\u82B1\u9AD8\u6D01\u2026\u2026\u79CB\u98CE\u4E2D\u6B63\u5F00\u5F97\u70C2\u6F2B\u3002","\u53F2\u94C1\u751F\u300A\u79CB\u5929\u7684\u6000\u5FF5\u300B"],["\u79CB\u5929\uFF0C\u6700\u597D\u662F\u5728\u508D\u665A\u3002","\u6E05\u5C11\u7EB3\u8A00\u300A\u6795\u8349\u5B50\u300B"],["\u4E00\u5E74\u597D\u666F\u541B\u987B\u8BB0\uFF0C\u6700\u662F\u6A59\u9EC4\u6A58\u7EFF\u65F6\u3002","\u82CF\u8F7C\u300A\u8D60\u5218\u666F\u6587\u300B"],["\u4EBA\u95F4\u6709\u5473\u662F\u6E05\u6B22\u3002","\u82CF\u8F7C\u300A\u6D63\u6EAA\u6C99\xB7\u7EC6\u96E8\u659C\u98CE\u4F5C\u6653\u5BD2\u300B"],["\u81EA\u53E4\u9022\u79CB\u60B2\u5BC2\u5BE5\uFF0C\u6211\u8A00\u79CB\u65E5\u80DC\u6625\u671D\u3002","\u5218\u79B9\u9521\u300A\u79CB\u8BCD\u4E8C\u9996\xB7\u5176\u4E00\u300B"],["\u5C71\u660E\u6C34\u51C0\u591C\u6765\u971C\uFF0C\u6570\u6811\u6DF1\u7EA2\u51FA\u6D45\u9EC4\u3002","\u5218\u79B9\u9521\u300A\u79CB\u8BCD\u4E8C\u9996\xB7\u5176\u4E8C\u300B"],["\u7A7A\u5C71\u65B0\u96E8\u540E\uFF0C\u5929\u6C14\u665A\u6765\u79CB\u3002","\u738B\u7EF4\u300A\u5C71\u5C45\u79CB\u669D\u300B"],["\u91C7\u83CA\u4E1C\u7BF1\u4E0B\uFF0C\u60A0\u7136\u89C1\u5357\u5C71\u3002","\u9676\u6E0A\u660E\u300A\u996E\u9152\xB7\u5176\u4E94\u300B"],["\u505C\u8F66\u5750\u7231\u67AB\u6797\u665A\uFF0C\u971C\u53F6\u7EA2\u4E8E\u4E8C\u6708\u82B1\u3002","\u675C\u7267\u300A\u5C71\u884C\u300B"],["\u665A\u6765\u5929\u6B32\u96EA\uFF0C\u80FD\u996E\u4E00\u676F\u65E0\uFF1F","\u767D\u5C45\u6613\u300A\u95EE\u5218\u5341\u4E5D\u300B"],["\u6811\u6811\u7686\u79CB\u8272\uFF0C\u5C71\u5C71\u552F\u843D\u6656\u3002","\u738B\u7EE9\u300A\u91CE\u671B\u300B"],["\u843D\u971E\u4E0E\u5B64\u9E5C\u9F50\u98DE\uFF0C\u79CB\u6C34\u5171\u957F\u5929\u4E00\u8272\u3002","\u738B\u52C3\u300A\u6ED5\u738B\u9601\u5E8F\u300B"],["\u79CB\u5929\u7684\u9EC4\u53F6\uFF0C\u5B83\u4EEC\u6CA1\u6709\u4EC0\u4E48\u53EF\u5531\uFF0C\u53EA\u53F9\u606F\u4E00\u58F0\uFF0C\u98DE\u843D\u5728\u90A3\u91CC\u3002","\u6CF0\u6208\u5C14\u300A\u98DE\u9E1F\u96C6\u300B\u7B2C1\u5219"],["\u751F\u5982\u590F\u82B1\u4E4B\u7EDA\u70C2\uFF0C\u6B7B\u5982\u79CB\u53F6\u4E4B\u9759\u7F8E\u3002","\u6CF0\u6208\u5C14\u300A\u98DE\u9E1F\u96C6\u300B\u7B2C82\u5219"],["\u4E3B\u554A\uFF0C\u662F\u65F6\u5019\u4E86\u3002\u590F\u65E5\u66FE\u7ECF\u5F88\u76DB\u5927\u3002","\u91CC\u5C14\u514B\u300A\u79CB\u65E5\u300B"],["\u522B\u53BB\u60F3\u6625\u5929\u7684\u6B4C\u5427\u2014\u2014\u4F60\u6709\u81EA\u5DF1\u7684\u97F3\u4E50\u3002","\u6D4E\u6148\u300A\u79CB\u9882\u300B"],["\u5927\u81EA\u7136\u603B\u8BA9\u6211\u4EEC\u4EB2\u8FD1\u4E0D\u591F\u3002","\u68AD\u7F57\u300A\u74E6\u5C14\u767B\u6E56\xB7\u6625\u5929\u300B"],["\u5728\u9686\u51AC\uFF0C\u6211\u7EC8\u4E8E\u77E5\u9053\uFF0C\u6211\u8EAB\u4E0A\u6709\u4E00\u4E2A\u4E0D\u53EF\u6218\u80DC\u7684\u590F\u5929\u3002","\u52A0\u7F2A\u300A\u91CD\u8FD4\u8482\u5E15\u8428\u300B"]].map(([i,t])=>({text:i,source:t})),df=[["Season of mists and mellow fruitfulness,","John Keats, To Autumn"],["I\u2019m so glad I live in a world where there are Octobers.","L. M. Montgomery, Anne of Green Gables"],["The trees are in their autumn beauty,","W. B. Yeats, The Wild Swans at Coole"],["Begin the hours of this day slow,","Robert Frost, October"],["Nature\u2019s first green is gold,","Robert Frost, Nothing Gold Can Stay"],["Autumn wind rises: white clouds fly.","Liu Che, The Autumn Wind \xB7 tr. Arthur Waley"],["Life has loveliness to sell,","Sara Teasdale, Barter"],["And all I ask is a windy day with the white clouds flying,","John Masefield, Sea Fever"],["Take this kiss upon the brow!","Edgar Allan Poe, A Dream Within a Dream"],["Sing a song of seasons!","R. L. Stevenson, Autumn Fires"],["Who has seen the wind?","Christina Rossetti, Who Has Seen the Wind?"],["Her early leaf\u2019s a flower;","Robert Frost, Nothing Gold Can Stay"],["Two roads diverged in a yellow wood,","Robert Frost, The Road Not Taken"],["To love that well which thou must leave ere long.","William Shakespeare, Sonnet 73"],["I will arise and go now, and go to Innisfree,","W. B. Yeats, The Lake Isle of Innisfree"],["I pluck chrysanthemums under the eastern hedge,","Tao Yuanming, Drinking Wine V \xB7 tr. Arthur Waley"],["Shall I compare thee to a summer\u2019s day?","William Shakespeare, Sonnet 18"],["I\u2019ll only stop to rake the leaves away","Robert Frost, The Pasture"],["Hope is the thing with feathers","Emily Dickinson, Hope is the thing with feathers"],["I lean and loafe at my ease observing a spear of summer grass.","Walt Whitman, Song of Myself"],["I wandered lonely as a Cloud","William Wordsworth, I wandered lonely as a Cloud"],["Let life be beautiful like summer flowers and death like autumn leaves.","Rabindranath Tagore, Stray Birds 82"],["For thy sweet love remembered such wealth brings","William Shakespeare, Sonnet 29"],["Think not of them, thou hast thy music too,\u2014","John Keats, To Autumn"],["We can never have enough of Nature.","Henry David Thoreau, Walden"],["Retard the sun with gentle mist; Enchant the land with amethyst.","Robert Frost, October"]].map(([i,t])=>({text:i,source:t}));function pf(i){for(let t of[ff,df]){let e=t.findIndex(s=>s.text===i.fortune&&s.source===i.source);if(e<0)continue;let n=(se==="en"?df:ff)[e];return i.fortune=n.text,i.source=n.source,i}return i.source="",i}function Da(i=Math.random,t=""){let e=(se==="en"?df:ff).filter(a=>a.text!==t),{text:n,source:s}=e[Math.floor(i()*e.length)],r=Array.from({length:49},(a,l)=>l+1),o=Array.from({length:4},()=>r.splice(Math.floor(i()*r.length),1)[0]).sort((a,l)=>a-l);return{fortune:n,source:s,numbers:o}}var mf=(i,t)=>Array.from(String(i||"")).slice(0,t).join("");function mm(i,t){i.fortune=mf(t,36),i.source=""}function lo(i){let t=17;for(let s of i.batch)t=Math.imul(t,31)+s.charCodeAt(0)>>>0;let e=Da(()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296),n={recipient:"",skin:"classic",stickers:[],...e,...i.gift};return pf(n)}var g1={nori:"\u9752\u82D4\u666F\u77F3",maple:"\u7EA2\u67AB\u704C\u6728",yam:"\u7D2B\u85AF\u82B1\u4E1B",snow:"\u77F3\u96EA\u706F\u7B3C",tangerine:"\u70E4\u6A58\u679C\u7BEE",chestnut:"\u6817\u5B50\u6696\u7089"},ve=i=>document.getElementById(i),gf=new Map;function gm(i,t){if(i==="skins"||i==="stalls"||i==="companions"&&!["shiba","squirrel"].includes(t))return $c(t);if(i==="stickers"||i==="companions"){gf.has(t)||gf.set(t,$s(t).toDataURL());let e=new Image;return e.alt="",e.src=gf.get(t),e}throw Error("\u672A\u77E5\u5546\u54C1\u5206\u7C7B "+i)}var Qc=[["stalls","\u98CE\u5473\u644A\u4F4D",Object.keys(Aa).filter(i=>Aa[i]).map(i=>({id:i,name:g1[i],price:Aa[i]}))],["companions","\u516C\u56ED\u4F19\u4F34",Object.entries($u).map(([i,t])=>({id:i,price:t,name:jp[i]}))],["stickers","\u79CB\u65E5\u8D34\u7EB8",io],["skins","\u9650\u5B9A\u5305\u6750",Ma]];function xf(i,t,e){return!i[t].includes(e.id)&&i.coins>=e.price}function xm(i,t,e,n,s,r){let o=$c("stalls");o.className="awning",ve("wallet").prepend(o,La());let a="stalls";function l(){ve("coins").textContent=i.coins,ve("wallet").classList.toggle("affordable",Qc.some(([d,,m])=>m.some(v=>xf(i,d,v))))}function c(){ve("balance").replaceChildren(La(),String(i.coins)),ve("shopTabs").replaceChildren(...Qc.map(([b,x,w],S)=>{let _=document.createElement("button");return _.dataset.tab=b,_.id="tab-"+b,_.setAttribute("role","tab"),_.setAttribute("aria-controls","shopStock"),_.setAttribute("aria-selected",a===b),_.tabIndex=a===b?0:-1,_.append($c(b),Oe(x)),_.classList.toggle("affordable",w.some(M=>xf(i,b,M))),_.onclick=()=>{a=b,c(),ve("tab-"+b).focus()},_.onkeydown=M=>{let D={ArrowLeft:S+3,ArrowRight:S+1,Home:0,End:3}[M.key];D!==void 0&&(M.preventDefault(),ve("tab-"+Qc[D%4][0]).click())},_}));let[d,,m]=Qc.find(b=>b[0]===a),v=ve("shopStock");v.className="goods "+d,v.setAttribute("aria-labelledby","tab-"+d),v.replaceChildren(...m.map(b=>{var M;let x=document.createElement("button"),w=document.createElement("span"),S=document.createElement("small"),_=i[d].includes(b.id);return x.dataset.item=b.id,x.dataset.group=d,x.dataset.owned=_,x.disabled=!xf(i,d,b),w.textContent=Oe(b.name),_?S.textContent=Oe(((M=e())==null?void 0:M.gift.skin)===b.id?"\u4F7F\u7528\u4E2D":"\u5DF2\u62E5\u6709"):S.append(La(),String(b.price)),x.append(gm(d,b.id),w,S),x.onclick=()=>{tm(i,d,b.id)&&((d==="stalls"||d==="companions")&&ve("shopDialog").close(),t(d,b.id),l(),c(),h())},x}))}function h(){var m;let d=(m=e())==null?void 0:m.gift;if(d)for(let[v,b,x]of[["stickers",io,"giftStickers"],["skins",Ma,"giftSkins"]])ve(x).replaceChildren(...b.filter(w=>i[v].includes(w.id)).map(w=>{let S=document.createElement("button"),_=v==="skins",M=_?d.skin===w.id:d.stickers.includes(w.id);return S.dataset.item=w.id,S.title=Oe(w.name),S.setAttribute("aria-label",Oe(w.name)),S.setAttribute("aria-pressed",M),S.append(gm(v,w.id)),_&&S.append(document.createTextNode(se==="en"?Oe(w.name):w.name.slice(0,2))),S.disabled=!_&&!M&&d.stickers.length>=4,S.onclick=()=>{_?d.skin=w.id:d.stickers=M?d.stickers.filter(D=>D!==w.id):[...d.stickers,w.id],n(),h()},S}))}function f(){var m;let d=(m=e())==null?void 0:m.gift;d&&(ve("slipText").textContent=d.fortune,ve("slipSource").textContent=d.source?"\u2014\u2014 "+d.source:"",ve("slipNumbers").textContent=d.numbers.map(v=>String(v).padStart(2,"0")).join(" \xB7 "))}function u(){var m;let d=(m=e())==null?void 0:m.gift;d&&(ve("recipient").value=d.recipient,ve("fortune").value=d.fortune,ve("lucky").textContent=d.numbers.map(v=>String(v).padStart(2,"0")).join(" \xB7 "),h())}function p(d){document.body.dataset.drawer=d?"open":"",d||y(),ve("liveSlip").hidden=d,f(),ve("giftDrawer").hidden=!d,ve("customize").setAttribute("aria-expanded",d),d&&u(),s(d?ve("giftDrawer").getBoundingClientRect().height:0)}ve("slipBody").onclick=ve("editSlip").onclick=()=>{p(!0),ve("fortune").focus()},ve("customize").onclick=()=>p(ve("giftDrawer").hidden);let g;function y(){var v;clearTimeout(g);let d=(v=e())==null?void 0:v.gift;if(!d||ve("giftDrawer").hidden)return!1;let m;for(let[b,x]of[["fortune",36],["recipient",10]]){let w=ve(b);if(w.value===d[b])continue;let S=mf(w.value,x);w.value=S,b==="fortune"?mm(d,S):d.recipient=S,m=b}return m&&(f(),n(m)),!!m}for(let d of["recipient","fortune"]){let m=ve(d);m.oninput=v=>{clearTimeout(g),v.isComposing||(g=setTimeout(y,70))},m.oncompositionstart=()=>clearTimeout(g),m.oncompositionend=m.onblur=m.onchange=y}return ve("shuffleSlip").onclick=ve("reroll").onclick=()=>{y();let d=e().gift;Object.assign(d,Da(Math.random,d.fortune)),r(),f(),ve("giftDrawer").hidden||u(),n("fortune");let m=ve("giftDrawer").hidden?ve("liveSlip"):ve("fortune").closest(".slip");m.classList.remove("slipFlip"),m.offsetWidth,m.classList.add("slipFlip")},ve("wallet").onclick=()=>{c(),ve("shopDialog").showModal()},ve("closeShop").onclick=()=>ve("shopDialog").close(),l(),{wallet:l,drawer:p,slip:f,flush:y,refresh(){ve("shopDialog").open&&c(),f(),ve("giftDrawer").hidden||u()}}}function _f(i,t,e,n=new Date,s=0){let r=[n.getFullYear(),n.getMonth()+1,n.getDate()].map((o,a)=>a?String(o).padStart(2,"0"):o).join(".");return{style:i,king:s,counts:{...t},date:r,batch:r.replaceAll(".","").slice(2)+"-"+String(e).padStart(3,"0")}}function eh(i){let{title:t,edition:e}=Qe(i.counts),n=ro(i.counts),s=lo(i);return se==="en"?(s.recipient?"For "+s.recipient+" \u2014 ":"")+"I shook down "+n.count+" ginkgo crisps and packed a bag of "+t+". The slip inside says \u201C"+s.fortune+"\u201D"+(s.source?" \u2014 "+s.source:"")+" #GinkgoChipsPark":(s.recipient?s.recipient+"\uFF0C":"")+"\u521A\u5728\u516C\u56ED\u6447\u4E86 "+n.count+" \u7247\u94F6\u674F\uFF0C\u6253\u5305\u4E86\u4E00\u888B\u3010"+t+" \xB7 "+e+"\u3011\u{1F342} \u8106\u5EA6 "+n.crunch+"%\uFF0C\u888B\u91CC\u7684\u7B7E\u8BF4\uFF1A\u300C"+s.fortune+"\u300D"+(s.source?" \u2014\u2014 "+s.source:"")+" #\u94F6\u674F\u85AF\u7247\u5DE5\u574A"}function nh(i,t,e=900,n=940,s=!1){let{pivot:r,scene:o,dust:a}=t,l=i.getSize(new _t),c=i.getPixelRatio(),h=r.position.clone(),f=r.quaternion.clone(),u=r.scale.clone(),p=a.visible,g=new ns(-e/n,e/n,1,-1,.1,20);g.position.z=6,g.updateMatrixWorld();let y=ke(e,n);try{a.visible=!1,r.position.set(0,0,0),r.rotation.set(-.055,.19,-.036),r.scale.setScalar(1.86/t.height),(c!==1||e!==l.x||n!==l.y)&&i.setDrawingBufferSize(e,n,1),i.render(o,g);let m=y.getContext("2d");if(m.drawImage(i.domElement,0,0),s)return y;let v=m.getImageData(0,Math.floor(n*.5),e,1).data,b=0;for(let x=3;x<v.length;x+=4)v[x]>230&&b++;if(t.lastPhoto={width:e,height:n,opaqueFraction:b/e},b<e*.16||b>e*.91)throw Error("\u9001\u793C\u5361\u5B9E\u62CD\u672A\u53D6\u5F97\u5B8C\u6574\u888B\u8EAB")}finally{r.position.copy(h),r.quaternion.copy(f),r.scale.copy(u),r.updateMatrixWorld(!0),a.visible=p,(c!==1||e!==l.x||n!==l.y)&&i.setDrawingBufferSize(l.x,l.y,c)}return y}function x1(i,t){let e='"Songti SC",Georgia,serif',n=[],s=u=>"600 "+u+"px "+e,r=u=>i.measureText(u).width;function o(u,p,g,y,d,m){var x,w,S,_;i.font=s(y),i.textAlign=d;let v=i.measureText(u),b=d==="right"?v.width:v.width/2;n.push({text:u,x:p,y:g,font:i.font,align:d,color:m,left:p-((x=v.actualBoundingBoxLeft)!=null?x:b),right:p+((w=v.actualBoundingBoxRight)!=null?w:v.width-b),top:g-((S=v.actualBoundingBoxAscent)!=null?S:y*.85),bottom:g+((_=v.actualBoundingBoxDescent)!=null?_:y*.18)})}let a=t.fortune.trim().replace(/\s+/gu," "),l=Array.from(a),c=[a],h=32;if(i.font=s(h),r(a)>742)for(;h>=19;h--){i.font=s(h);let u=1/0;for(let p=1;p<l.length;p++){let g=l.slice(0,p).join("").trimEnd(),y=l.slice(p).join("").trimStart(),d=r(g),m=r(y);if(!g||!y||Math.max(d,m)>742)continue;let v=(/[a-z]$/i.test(l[p-1])&&/^[a-z]/i.test(l[p])?1800:0)+Math.abs(d-m)+(/^[，。、；：！？）》」』…]/u.test(y)?900:0)+(/[「『《（]$/u.test(g)?900:0);v<u&&(u=v,c=[g,y])}if(u!==1/0)break}c.forEach((u,p)=>o(u,0,c.length===1?5:-21+p*41,h,"center","#423c42"));let f=t.numbers.map(u=>String(u).padStart(2,"0")).join("  \xB7  ");return o(f,378,60,18,"right","#a25444"),t.source&&o("\u2014\u2014 "+t.source,n.at(-1).left-27,60,18,"right","#78604c"),n}var th;function _1(i){if(!th){th=ke(160,160);let t=th.getContext("2d"),e=t.createImageData(160,160),n=je(2803);for(let s=0;s<e.data.length;s+=4){let r=n()>.5?255:28;e.data[s]=r,e.data[s+1]=r,e.data[s+2]=r,e.data[s+3]=Math.round(4+n()*9)}t.putImageData(e,0,0)}i.fillStyle=i.createPattern(th,"repeat"),i.fillRect(0,0,1080,1440)}function _m(i,t){if(!t)throw Error("\u9001\u793C\u5361\u9700\u8981\u6210\u888B\u5B9E\u62CD");let e=ke(1080,1440),n=e.getContext("2d"),s=lo(i),r=Qe(i.counts),o=je(517);function a(y,d,m,v,b,x="left",w=940){n.fillStyle=b,n.textAlign=x,n.font="600 "+v+'px "Songti SC",Georgia,serif',n.fillText(y,d,m,w)}let l="#f6dfad",c={nori:"#254e43",yam:"#5a3c67",snow:"#394c71",maple:"#703e42",tangerine:"#7a4936",chestnut:"#5a4437"}[r.main]||"#63444f",h=n.createRadialGradient(534,455,28,540,610,940);h.addColorStop(0,c),h.addColorStop(1,"#211921"),n.fillStyle=h,n.fillRect(0,0,1080,1440),n.save(),n.translate(504,521),n.scale(.85,1.1);let f=n.createRadialGradient(0,0,25,0,0,481);f.addColorStop(0,"#ffd59b48"),f.addColorStop(.48,"#eac3a329"),f.addColorStop(1,"#dab39a00"),n.fillStyle=f,n.fillRect(-481,-481,962,962),n.restore(),_1(n);for(let y=0;y<86;y++){let d=o()*1080,m=o()*1060,v=2+o()**3*15,b=n.createRadialGradient(d,m,0,d,m,v);b.addColorStop(0,"#ffdea082"),b.addColorStop(1,"#f4c89c00"),n.fillStyle=b,n.fillRect(d-v,m-v,2*v,2*v)}n.strokeStyle="#cba97588",n.lineWidth=2,n.strokeRect(36,35,1008,1370),a("GINKGO POP!   /   PARK EDITIONS",72,98,30,l),a(r.stars+"  "+r.rank+(i.king?"   \u265B":" "),1006,98,32,l,"right"),n.save(),n.translate(545,943),n.scale(1,.12);let u=n.createRadialGradient(0,0,4,0,0,250);u.addColorStop(0,"#120e1499"),u.addColorStop(1,"#120e1400"),n.fillStyle=u,n.fillRect(-250,-250,500,500),n.restore(),n.drawImage(t,125,115,830,867),n.save(),n.translate(540,1065),n.rotate(-.035),n.shadowColor="#130f1866",n.shadowBlur=18,n.shadowOffsetY=12,n.fillStyle="#faf0d7",n.fillRect(-443,-90,886,180),n.shadowColor="transparent",n.strokeStyle="#b96754",n.lineWidth=3,n.strokeRect(-431,-79,862,158),n.strokeStyle="#606783",n.lineWidth=1,n.strokeRect(-425,-73,850,146);for(let y=0;y<1900;y++)n.fillStyle="#ae88621a",n.fillRect(-422+o()*844,-71+o()*142,1.5,1);for(let y of[-405,405])for(let d of[-55,55])a("\u2725",y,d+5,19,"#b96754","center");for(let y of x1(n,s))n.textAlign=y.align,n.font=y.font,n.fillStyle=y.color,n.fillText(y.text,y.x,y.y);n.restore(),s.stickers.slice(0,2).forEach((y,d)=>{let m=$s(y);m&&n.drawImage(m,d?921:39,d?1074:956,114,114)}),a(Xc(s.recipient)||r.title,72,1251,49,"#ffe0a5","left",520),a(s.recipient?r.title:r.edition,1005,1251,27,l,"right",430);let p=75,g=ro(i.counts).count;for(let y of r.parts){let d=930*i.counts[y]/g;n.fillStyle=Te[y].color,n.fillRect(p,1281,d,9),p+=d}return a(i.date+"   /   "+i.batch,75,1360,22,l),a(se==="en"?"GINKGO POP! \xB7 SENET\u2019S STUDIO":"GINKGO POP! \xB7 \u8D5B\u5C3C\u7279\u7684\u9020\u7269\u9986",1005,1360,23,l,"right"),e}function ym(i,t){let e=document.createElement("a");e.href=i.src,e.download=(se==="en"?"Ginkgo-Crisps-":"\u94F6\u674F\u85AF\u7247-")+t.batch+".png",e.click()}var Ua=new Map,vm=new Map,Na=new Set,Qn=0,Mm=0,sr="",or=()=>{var i;return(i=globalThis.window)==null?void 0:i.xhs},cn=()=>{var i;return(i=or())==null?void 0:i.miniTool};function rr(i,t){var e;return Qn>=t&&typeof((e=cn())==null?void 0:e[i])=="function"}function ih(i){var e;let t=(e=i==null?void 0:i.miniToolEnv)==null?void 0:e.buildVersion;return/^[1-9]\d{6,}$/.test(String(t))&&Number.isSafeInteger(Number(t))?Math.floor(Number(t)/1e3):0}async function y1(){var e,n,s;if(Qn)return Qn;let i=or(),t=i==null?void 0:i.launchOptions;if(Qn=ih(t),Fa((e=t==null?void 0:t.miniToolEnv)==null?void 0:e.windowInfo),!Qn&&typeof((n=cn())==null?void 0:n.getLaunchOptions)=="function")try{t=await cn().getLaunchOptions(),Qn=ih(t),Fa((s=t==null?void 0:t.miniToolEnv)==null?void 0:s.windowInfo)}catch{}return Qn}function bm(){return sr}function v1(i){var s;let t=(i==null?void 0:i.menuButtons)||{},e=r=>r&&r.visible!==!1&&r.width>0&&r.height>0&&Number.isFinite(r.bottom),n=e(t.capsule)?[t.capsule]:[t.back,t.me,t.share].filter(e);return Math.max(((s=i==null?void 0:i.safeArea)==null?void 0:s.top)||0,...n.map(r=>r.bottom))+8}function Fa(i){var t,e;i&&((e=(t=globalThis.document)==null?void 0:t.documentElement)==null||e.style.setProperty("--content-top",v1(i)+"px"))}async function Sm(){if(!rr("getWindowInfo",9490))return;let i=++Mm;try{let t=await cn().getWindowInfo();i===Mm&&Fa(t)}catch{}}async function wm(i){var n,s,r;let t=or(),e=t==null?void 0:t.launchOptions;if(Qn=ih(e),Fa((n=e==null?void 0:e.miniToolEnv)==null?void 0:n.windowInfo),!Qn&&typeof((s=cn())==null?void 0:s.getLaunchOptions)=="function")try{e=await cn().getLaunchOptions(),Qn=ih(e),Fa((r=e==null?void 0:e.miniToolEnv)==null?void 0:r.windowInfo)}catch{}if(!rr("getStorage",9460)){t&&i.forEach(o=>Na.add(o));return}await Promise.all(i.map(async o=>{try{let{data:a}=await cn().getStorage({key:o});a==null||a===""?Ua.delete(o):Ua.set(o,JSON.parse(a)),Na.delete(o)}catch(a){/not found|not exist|不存在/i.test(String((a==null?void 0:a.errMsg)||(a==null?void 0:a.message)||a))?(Na.delete(o),Ua.delete(o)):Na.add(o)}}))}function Oa(i,t){var e,n;if(!or())try{return(e=JSON.parse(localStorage.getItem(i)))!=null?e:t}catch{return t}return(n=Ua.get(i))!=null?n:t}function Ba(i,t){let e=JSON.stringify(t);if(!or())try{return localStorage.setItem(i,e),!0}catch{return!1}if(Ua.set(i,t),!rr("setStorage",9460)||Na.has(i))return!1;let n=(vm.get(i)||Promise.resolve()).then(async()=>{var s;return((s=await cn().setStorage({key:i,data:e}))==null?void 0:s.errMsg)==="setStorage:ok"}).catch(()=>!1);return vm.set(i,n),n}async function yf(i){var e;let t=(e=await cn().writeTempFile({data:i}))==null?void 0:e.filePath;if(typeof t!="string"||!t.trim())throw Error("Missing image file");return t}async function Tm(i,t,e){var n,s;if(sr="",!or())return e(i,t),!0;if(await y1(),!cn())return sr="no-sdk",!1;if(typeof(i==null?void 0:i.src)!="string"||!i.src)return sr="no-image",!1;try{if(rr("saveMediaToPhotosAlbum",9560)&&typeof cn().writeTempFile=="function"){let o=await yf(i.src);try{let a=await cn().saveMediaToPhotosAlbum({items:[{type:"image",filePath:o}]}),l=(n=a==null?void 0:a.results)==null?void 0:n[0];return(l==null?void 0:l.errCode)===0?!0:(sr=l?`${(s=l.errCode)!=null?s:""}${l.errMsg?" "+l.errMsg:""}`.trim():"media-fail",!1)}catch(a){if((a==null?void 0:a.errCode)!==10002||typeof cn().saveImageToPhotosAlbum!="function")throw a;return await cn().saveImageToPhotosAlbum({filePath:o}),!0}}if(!rr("saveImageToPhotosAlbum",9420))return sr=Qn?`v${Qn}`:"unknown-version",!1;let r=i.src;if(typeof cn().writeTempFile=="function")try{r=await yf(i.src)}catch{}return await cn().saveImageToPhotosAlbum({filePath:r}),!0}catch(r){return sr=[r==null?void 0:r.errCode,(r==null?void 0:r.errMsg)||(r==null?void 0:r.message)].filter(Boolean).join(" ").slice(0,64),!1}}function vf(){var i,t;return typeof((i=cn())==null?void 0:i.postNote)=="function"&&typeof((t=cn())==null?void 0:t.writeTempFile)=="function"}async function Am(i,t,e){if(!vf())return!1;try{let n=await yf(i.src),s={title:Array.from(t).slice(0,20).join(""),content:Array.from(e).slice(0,1e3).join(""),mediaInfo:{image_resources:[{url:n}]}};return Qn>=9430&&(s.pageType="photo_publish"),await cn().postNote(s),!0}catch{return!1}}async function Em(){var i,t;try{rr("vibrateShort",9500)?await cn().vibrateShort({type:"light"}):or()||(t=(i=globalThis.navigator)==null?void 0:i.vibrate)==null||t.call(i,8)}catch{}}async function Mf(i){try{rr("setKeepScreenOn",9550)&&await cn().setKeepScreenOn({keepScreenOn:i})}catch{}}async function M1(){var Ge,rn,si;let i=I=>document.getElementById(I),t=new URLSearchParams(location.search),e=i("bootScreen"),n=i("bootStage"),s=matchMedia("(prefers-reduced-motion: reduce)").matches,r=!1;document.addEventListener("pointerdown",()=>{r=!0},{once:!0,capture:!0});function o(I,Q,dt,It){return e.lang=It==="en"?"en":"zh-CN",e.dataset.step=I,n.textContent=It==="en"?dt:Q,new Promise(Ut=>document.hidden?Ut():requestAnimationFrame(()=>setTimeout(Ut,0)))}await o("hydrate","\u6B63\u5728\u94FA\u5F00\u94F6\u674F\u516C\u56ED\u2026","Setting up the park\u2026",t.get("lang")),await wm(["ginkgo.lang","ginkgo.park.v6","ginkgo.park.shelf.v1","ginkgo.cue.orbitCue","ginkgo.cue.spinCue"]);let a=t.get("qa")==="1",l=(I,Q,dt)=>Object.hasOwn(I,Q)?Q:dt,c=Number.isFinite(Number(t.get("seed")))&&t.has("seed")?Number(t.get("seed"))>>>0:17,h=Number.isSafeInteger(Number((Ge=t.get("tick"))!=null?Ge:240))?Math.max(0,Number((rn=t.get("tick"))!=null?rn:240)):240,f="clay",u=l(Te,t.get("flavor"),"sunlight"),p=a&&t.get("mode")==="inspect",g=l(sf,t.get("view"),"hero"),y=p?"sealed":l({idle:1,falling:1,chips:1,festival:1,sealed:1},t.get("demo"),"idle");document.body.classList.toggle("qa",a);let d=t.get("unlock")==="all",m=a||d;zu(t.get("lang")||Oa("ginkgo.lang","zh")),await o("park","\u6B63\u5728\u5B89\u653E\u94F6\u674F\u4E0E\u957F\u6905\u2026","Planting the ginkgo tree\u2026",se);let v=Np(document.body),b=Qp(m?{}:Oa("ginkgo.park.v6",{}),m?[]:Oa("ginkgo.park.shelf.v1",[]),d);b.stalls.includes(u)||(u="sunlight");let x=0;async function w(){if(m)return;let I=++x,Q=!1;try{Q=await Ba("ginkgo.park.v6",b)}catch{}if(I!==x)return;if(!Q){let It={...b,shelf:b.shelf.map(({photo:Ut,...ee})=>ee)};try{Q=await Ba("ginkgo.park.v6",It)}catch{}}if(I!==x)return;let dt=i("shelfToggle");Q?dt.removeAttribute("data-volatile"):dt.setAttribute("data-volatile",""),dt.title=Q?Oe("\u8D27\u67B6"):Oe("\u672C\u6B21\u9875\u9762\u8D27\u67B6")}let S=new Fs,_=new Cn(28,1,.1,100),M=i("scene"),D={canvas:M,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:a},E;try{E=new ya(D)}catch{hr();return}E.setClearColor(0,0),E.shadowMap.enabled=!0,E.shadowMap.type=Xs,E.shadowMap.autoUpdate=!1,E.toneMapping=aa,E.outputColorSpace=Sn;let P=new Wc(_,M);P.enabled=!a,P.enablePan=!1,P.enableDamping=!0,P.dampingFactor=.11,P.minDistance=7,P.maxDistance=24,P.minPolarAngle=.34,P.maxPolarAngle=Math.PI*.472,P.rotateSpeed=.68;let U=new jc,L=new Jc(c,U),F=new Ws,X=new _t,rt=new Ln(new N(0,1,0),-.045),Z=new Vs,ot=new vs,j=new vs;S.add(Z,ot,j,ot.target),ot.castShadow=!0,ot.shadow.mapSize.set(2048,2048),Object.assign(ot.shadow.camera,{left:-5.8,right:5.8,top:5.8,bottom:-5.8,near:.2,far:26}),ot.shadow.bias=-17e-5,ot.shadow.normalBias=.016;let gt=new He(new pn(120,120),new ta({opacity:.16,depthWrite:!1}));gt.rotation.x=-Math.PI/2,gt.position.y=-.691,gt.receiveShadow=!0,S.add(gt);let V,Ot=!1,zt=0,at=0,it=0,ft=0,bt=0,ht=0,vt=null,qt=0,yt=null,Ft=null,Vt=b.shelf,nt=!1,mt,tt=null,St=!1,Mt=0,Jt="",B=null,Kt=null,Wt=null,re=()=>_f(f,{},1).date;function k(I){let Q=new Set,dt=new Set,It=new Set;I.traverse(Ut=>{Ut.isInstancedMesh&&Ut.dispose(),Ut.geometry&&Q.add(Ut.geometry);for(let ee of[].concat(Ut.material||[]))dt.add(ee)});for(let Ut of dt){for(let ee of Object.values(Ut))ee!=null&&ee.isTexture&&!ee.userData.shared&&!ee.isRenderTargetTexture&&It.add(ee);Ut.dispose()}for(let Ut of Q)Ut.dispose();for(let Ut of It)Ut.dispose()}function Ae(){let I=Qs[f];document.body.dataset.style=f,V=im(f,c),V.orbitBounds=rm(V),Vt.some(Q=>Q.king>0)&&Yc(V.print.normalMap),S.add(V.root),Qt(),xt(),L.bind(V,f),ot.position.set(-3.8,8,5.7),ot.color.set(I.key),ot.intensity=I.strength,ot.shadow.radius=4,Z.groundColor.set(I.ground),Z.intensity=I.ambient,j.position.set(2,5,-4),j.color.set("#ffd1bc"),j.intensity=.66,E.toneMappingExposure=I.exposure,gt.material.opacity=.11,pe(u),E.shadowMap.needsUpdate=!0}function pe(I,Q=!1){Q&&(B||L.sealAge>=0||a)||(u=I,Q?(U.unlock(),L.season(I)):L.flavor(I),document.body.dataset.flavor=I,Ee("flavors",I),E.shadowMap.needsUpdate=!0)}function Ee(I,Q){for(let dt of i(I).children)dt.setAttribute("aria-pressed",String(dt.dataset.key===Q))}function Bt(I,Q,dt){for(let[It,Ut]of Object.entries(Q)){let ee=document.createElement("button");if(ee.dataset.key=It,ee.setAttribute("aria-label",se==="en"?Oe(Ut.short):Ut.name),Ut.icon){let ze=document.createElement("b");ze.setAttribute("aria-hidden","true"),ee.append(ze),ee.style.setProperty("--swatch",Ut.color)}let Ue=document.createElement("span"),Ze=document.createElement("span");Ue.className="long",Ze.className="short",Ue.textContent=Oe(Ut.short||Ut.name),Ze.textContent=Oe({sunlight:"\u539F\u5473",honey:"\u8702\u871C",nori:"\u6D77\u82D4",maple:"\u5FAE\u8FA3",snow:"\u521D\u96EA",yam:"\u7D2B\u85AF",tangerine:"\u70E4\u6A58",chestnut:"\u6817\u5B50"}[It]),ee.append(Ue,Ze),ee.onclick=()=>dt(It),i(I).append(ee)}}function Pe(){i("flavors").replaceChildren(),Bt("flavors",Object.fromEntries(Object.entries(Te).filter(([I])=>b.stalls.includes(I))),I=>pe(I,!0)),i("flavors").style.setProperty("--cols",Math.min(4,b.stalls.length)),Ee("flavors",u)}function Qt(){for(let[I,Q]of Object.entries(V.pets))Q.visible=b.companions.includes(I);for(let[I,Q]of Object.entries(V.props))Te[I]&&(Q.visible=b.stalls.includes(I));for(let[I,Q]of Object.entries(V.propShadows))Q.visible=b.stalls.includes(I)||b.companions.includes(I);V.frost.geometry.setDrawRange(0,b.stalls.includes("nori")?1/0:V.frost.userData.furnitureCount)}Pe();let ae={sound:'<path d="M3 9h4l5-4v14l-5-4H3z M15.5 8a6 6 0 0 1 0 8 M18 5a10 10 0 0 1 0 14"/>',off:'<path d="M3 9h4l5-4v14l-5-4H3z M16 9l5 6m0-6-5 6"/>',clean:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/><circle cx="12" cy="12" r="2"/>',bag:'<path d="M5 3l2 1 2-1 3 1 3-1 2 1 2-1-1 9 1 9-3-1-4 1-4-1-3 1 1-9z M6 6h12"/>',sweep:'<path d="m13 11 6-8m-6 7 3 2-3 8c-4 0-7-2-10-5l7-6z M7 16l3-4m0 6 3-5"/>'},C=I=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+ae[I]+"</svg>";i("clean").innerHTML=C("clean"),i("sweep").insertAdjacentHTML("afterbegin",C("sweep"));function T(){let I=i("mute");I.innerHTML=C(U.muted?"off":"sound"),I.setAttribute("aria-pressed",String(U.muted)),I.setAttribute("aria-label",Oe(U.muted?"\u6062\u590D\u58F0\u97F3":"\u9759\u97F3"))}function q(){U.unlock(),U.mute(!U.muted),T()}T(),i("mute").onclick=q;function wt(){let I=document.body.classList.toggle("clean");i("returnHUD").hidden=!I}i("clean").onclick=i("returnHUD").onclick=wt;function xt(){let I=innerWidth<innerHeight,Q=B!=null&&B.owner?B.saved.position:V.bag.position;Q.z=I?-.13:1.02,V.bagContact.position.z=Q.z,V.anchors.bag.z=Q.z,B||L.clearOccupiedGround()}let Nt=new N(0,1,0),At=null,et=null;document.addEventListener("pointerdown",()=>{At=null},!0),i("orbitCue").onclick=()=>{if(pt("orbitCue"),!s&&!a&&!B){let I=Math.PI/4;At={age:0,angle:I,offset:_.position.clone().sub(P.target).applyAxisAngle(Nt,-I)}}};function pt(I){if(!i(I).classList.contains("seen")&&(i(I).classList.add("seen"),I==="orbitCue"&&(i(I).disabled=!0),!m))try{Ba("ginkgo.cue."+I,1)}catch{}}for(let I of["orbitCue","spinCue"])!m&&Oa("ginkgo.cue."+I,0)&&(i(I).classList.add("seen"),I==="orbitCue"&&(i(I).disabled=!0));function Lt(I){if(!At)return;At.age=Math.min(1.55,At.age+I);let Q=At.age/1.55;_.position.copy(At.offset).applyAxisAngle(Nt,At.angle*(1-Q)**3).add(P.target),P.update(),I===0&&L.faceCamera(_.position,0,!0),Q===1&&(At=null)}let O=1,lt=0,ct=0;function Pt(I){At=null,g=I,Kt=innerWidth<innerHeight,P.minAzimuthAngle=-1/0,P.maxAzimuthAngle=1/0,P.enableDamping=!1,P.update(),P.target.set(-.09,1.88,0),_.position.fromArray(sm(I,Kt)).add(P.target),P.update(),O=_.position.distanceTo(P.target),P.enableDamping=!0,Wt=Pa(_,innerWidth,innerHeight,1,V.orbitBounds),B||(L.faceCamera(_.position,0,!0),L.updateBagPose())}let Tt=new za,Rt="";function Yt(){var It;let I=bf(devicePixelRatio,innerWidth,innerHeight,Tt.tier),Q=[innerWidth,innerHeight,I,Tt.tier].join("/");if(Q===Rt)return;Rt=Q;let dt=Tt.tier<2?512:innerWidth<=600?1024:2048;E.shadowMap.enabled=Tt.tier>0,ot.shadow.mapSize.x!==dt&&((It=ot.shadow.map)==null||It.dispose(),ot.shadow.map=null,ot.shadow.mapSize.set(dt,dt),E.shadowMap.needsUpdate=!0),E.setDrawingBufferSize(innerWidth,innerHeight,I),Kt!==innerWidth<innerHeight?(xt(),Pt(g)):Wt=Pa(_,innerWidth,innerHeight,1,V.orbitBounds),B==null||B.resize(innerWidth,innerHeight),B&&ue(),a&&!Ot&&tn&&Ct()}function fe(I){X.set(I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2),F.setFromCamera(X,_)}function Et(I){var dt;fe(I);let Q=F.intersectObjects([V.tree,V.bag,...Object.values(L.chips),...V.root.children.filter(It=>It.visible&&It.userData.action&&!["tree","bag"].includes(It.userData.action))],!0);for(let It of Q){let Ut=It.object;for(;Ut!=null&&Ut.visible;)Ut=Ut.parent;if(Ut)continue;let ee=It.object;for(;ee&&!ee.userData.action;)ee=ee.parent;if(ee)return{kind:ee.userData.action,point:It.point,item:(dt=It.object.userData.items)==null?void 0:dt[It.instanceId]}}return null}function $t(I){fe(I);let Q=F.ray.intersectPlane(rt,new N);return Q&&Math.hypot(Math.max(0,Math.abs(Q.x)-3.15),Math.max(0,Math.abs(Q.z)-2.2))<=.29?Q:null}function me(){let I=_.position.clone();P.enableDamping=!1,P.update(),_.position.copy(I),P.update(),P.enableDamping=!0,P.enabled=!1}let Gt=0;function he(I){L.shake(I)}function Me(){clearTimeout(Gt),Gt=0,vt=null,L.sweepPoint=null,L.sweeping=!1,L.sealStroke=0,P.enabled=!a&&!B,M.style.cursor="",nt=!1}M.addEventListener("touchstart",I=>{a||U.unlock(!0),I.preventDefault()},{passive:!1}),M.addEventListener("contextmenu",I=>I.preventDefault()),M.addEventListener("gesturestart",I=>I.preventDefault()),document.addEventListener("selectstart",I=>{var Q,dt;(dt=(Q=I.target)==null?void 0:Q.matches)!=null&&dt.call(Q,"input,textarea,#copyBox")||I.preventDefault()});function We(I){if(L.fullCueActive){let dt=V.lipPoint(0),It=W(dt);for(let Ut=1;Ut<=6;Ut++){let ee=V.lipPoint(Ut/6),Ue=W(ee),Ze=Ue.x-It.x,ze=Ue.y-It.y,Pn=ie.clamp(((I.clientX-It.x)*Ze+(I.clientY-It.y)*ze)/(Ze*Ze+ze*ze||1),0,1);if(Math.hypot(I.clientX-It.x-Pn*Ze,I.clientY-It.y-Pn*ze)<(I.pointerType==="touch"?15:9))return{kind:"bag",point:dt.lerp(ee,Pn)};dt=ee,It=Ue}}let Q=Et(I);if(I.pointerType!=="touch"||Q&&Q.kind!=="ground")return Q;for(let[dt,It]of[[-8,0],[8,0],[0,-7],[0,7]]){let Ut=Et({clientX:I.clientX+dt,clientY:I.clientY+It});if((Ut==null?void 0:Ut.kind)==="tree")return Ut}return Q}M.addEventListener("pointerdown",I=>{var It,Ut,ee;if(At=null,(ee=(Ut=(It=window.getSelection)==null?void 0:It.call(window))==null?void 0:Ut.removeAllRanges)==null||ee.call(Ut),B){I.stopImmediatePropagation(),!a&&!B.leaving&&I.button===0&&(B.hits(I.clientX,I.clientY)&&pt("spinCue"),M.setPointerCapture(I.pointerId),B.down(I));return}if(vt||a||L.sealAge>=0){I.stopImmediatePropagation();return}if(I.button!==0||!I.isPrimary)return;U.unlock(!0);let Q=$t(I),dt=We(I)||Q&&{kind:"ground",point:Q};if(!dt){et={id:I.pointerId,x:I.clientX,y:I.clientY};return}if(I.stopImmediatePropagation(),me(),M.setPointerCapture(I.pointerId),vt={id:I.pointerId,kind:dt.kind,q:dt.point,x:I.clientX,y:I.clientY,next:L.tick+49},dt.kind==="tree")he(dt.point),I.pointerType==="touch"&&Em();else if(dt.kind==="ground"||dt.kind==="chips")L.sweepRadius=I.pointerType==="touch"?1.36:.98,dt.item&&L.collect(dt.item),L.sweepPoint=Q,clearTimeout(Gt),Gt=setTimeout(()=>{vt&&["ground","chips"].includes(vt.kind)&&(L.sweeping=!0,L.sweepPoint&&L.sweep(L.sweepPoint))},140);else if(dt.kind==="bag"){let Ue=V.bag.worldToLocal(dt.point.clone());if(L.bagCount===36&&Ue.y>1){vt.kind="seam";let Ze=W(V.lipPoint(0)),ze=W(V.lipPoint(1));vt.axis=Math.sign(ze.x-Ze.x)||1,vt.distance=Math.max(30,.6*Math.hypot(Ze.x-ze.x,Ze.y-ze.y))}}else V.pets[dt.kind]?(L.visitPet(dt.kind),E.shadowMap.needsUpdate=!0):dt.kind==="cat"?L.prop("cat"):V.props[dt.kind]&&(dt.kind==="bench"?L.prop("bench"):pe(dt.kind,!0))},!0);let wi=-1/0,Ti=1/0,Rs=1/0;M.addEventListener("pointermove",I=>{if(B){I.stopImmediatePropagation(),!a&&B.move(I)&&pt("spinCue");return}if((et==null?void 0:et.id)===I.pointerId&&I.buttons&&Math.hypot(I.clientX-et.x,I.clientY-et.y)>14&&(pt("orbitCue"),et=null),a)return;if(vt&&vt.id===I.pointerId){let dt=I.clientX-vt.x,It=I.clientY-vt.y;vt.kind==="seam"?L.stroke(Math.abs(dt)>Math.abs(It)*1.3?Math.min(1,Math.abs(dt)/vt.distance):0,(Math.sign(dt)||1)*vt.axis):(vt.kind==="ground"||vt.kind==="chips")&&(L.sweeping||(L.sweeping=Math.hypot(dt,It)>3),L.sweepPoint=$t(I),L.sweeping&&L.sweepPoint&&L.sweep(L.sweepPoint));return}if(I.buttons||I.pointerType==="touch"||I.timeStamp-wi<32||Math.hypot(I.clientX-Ti,I.clientY-Rs)<3)return;wi=I.timeStamp,Ti=I.clientX,Rs=I.clientY;let Q=Et(I);nt=(Q==null?void 0:Q.kind)==="tree",M.style.cursor=(Q==null?void 0:Q.kind)==="ground"?"crosshair":Q?"pointer":"grab"},!0),M.addEventListener("wheel",I=>{B&&(I.stopImmediatePropagation(),I.preventDefault(),a||(B.targetZoom=ie.clamp(B.targetZoom*Math.exp(-.0013*I.deltaY),.84,1.32)))},{capture:!0,passive:!1}),M.addEventListener("pointerleave",()=>{nt=!1,Ti=1/0,B&&(B.hoverX=B.hoverY=0)});for(let I of["pointerup","pointercancel","lostpointercapture"])M.addEventListener(I,Q=>{if((et==null?void 0:et.id)===Q.pointerId&&(et=null),B){B.up(Q,I!=="pointerup"),Q.stopImmediatePropagation();return}(vt==null?void 0:vt.id)===Q.pointerId&&(I==="pointerup"&&["bag","seam"].includes(vt.kind)&&Math.hypot(Q.clientX-vt.x,Q.clientY-vt.y)<4&&(L.fullCueActive?L.seal():L.pokeBag()),Me())},!0);window.addEventListener("blur",()=>{Me(),B==null||B.pointers.clear(),U.suspend()});let ui=()=>{!a&&(!U.ctx||U.wasHidden||U.ctx.state!=="running"||U.needsWake)&&U.unlock(!0)};document.addEventListener("pointerdown",ui,{capture:!0}),document.addEventListener("touchstart",ui,{capture:!0,passive:!0}),document.addEventListener("touchend",ui,{capture:!0,passive:!0}),document.addEventListener("click",ui,{capture:!0}),window.addEventListener("pageshow",()=>{document.hidden||(U.ctx&&U.unlock(!1),Se())}),window.addEventListener("focus",()=>{document.hidden||(U.ctx&&U.unlock(!1),Se())}),i("sweep").onclick=()=>L.sweep(),i("seal").onclick=()=>L.seal(),window.addEventListener("keydown",I=>{var dt,It,Ut;if((It=(dt=I.target).matches)!=null&&It.call(dt,"input,textarea")||i("shopDialog").open||!tn||a||I.ctrlKey||I.altKey||I.metaKey||i("posterDialog").open||i("shelfDialog").open)return;let Q=I.key.toLowerCase();if(["1","2","3","r","h","m"," "].includes(Q)&&(Q===" "&&((Ut=document.activeElement)==null?void 0:Ut.tagName)==="BUTTON"&&document.activeElement.blur(),I.preventDefault(),!I.repeat))if(U.unlock(),Q==="m")q();else if(Q==="h")wt();else{if(B)return;Q===" "?L.sweep():Pt({1:"hero",2:"side",3:"rear",r:"hero"}[Q])}});let Bn=null,Be=null,yn=null,Hn=0,zi=0;function ti(){zi++,cancelAnimationFrame(Hn),Hn=0}function fi(){ti(),Bn==null||Bn.release(k),Bn=null,yn==null||yn.dispose(),yn=null,Be&&(Be.dispose(),Be.forceContextLoss(),Be=null)}function ei(I){if((B==null?void 0:B.record)===I)return nh(E,B,108,130,!0);if(!Be){Be=new ya({alpha:!0,antialias:!0});let Q=Be.domElement;Q.addEventListener("webglcontextlost",()=>{(Be==null?void 0:Be.domElement)===Q&&fi()},{once:!0}),Be.setSize(108,130,!1),Be.setClearColor(0,0),Be.toneMapping=E.toneMapping,Be.toneMappingExposure=Qs.clay.exposure,yn=Yu(Be,!0)}return Bn?Bn.parts.dress(Qe(I.counts).main,I):Bn=new Ra(I,null,{x:0,y:0,fraction:.4,rotation:new fn},U,!0,0,yn.texture),nh(Be,Bn,108,130,!0)}function ni(I,Q,dt){let It=document.createElement("button"),Ut=new Image;return It.className="thumb",It.setAttribute("aria-label",Q.title+" "+I.batch),Ut.alt="",ba(I)&&(Ut.src=I.photo),(!Ut.hasAttribute("src")||I.photoLang!==se)&&(dt.has(I)||dt.set(I,[]),dt.get(I).push(Ut)),It.append(Ut),It.onclick=()=>{i("shelfDialog").close(),cs(I,!1)},It}function ar(I){return new Promise((Q,dt)=>I.toBlob(It=>{if(!It){dt(Error("Empty thumbnail"));return}let Ut=new FileReader;Ut.onload=()=>Q(Ut.result),Ut.onerror=()=>dt(Ut.error),Ut.readAsDataURL(It)},"image/png"))}function Gi(I){ti();let Q=zi,dt=se,It=I.entries(),Ut=()=>zi===Q&&!Ot&&i("shelfDialog").open&&dt===se,ee=!1;function Ue(ze,Pn,Ai){ze.photo=Ai,ze.photoLang=dt;for(let Re of Pn)Re.src=Ai;ee=!0}if(a){for(let[ze,Pn]of It)Ue(ze,Pn,ei(ze).toDataURL());ee&&w();return}async function Ze(){if(!Ut())return;let ze=It.next();if(ze.done){ee&&w();return}let[Pn,Ai]=ze.value;try{let Re=await ar(ei(Pn));Ut()&&Ue(Pn,Ai,Re)}catch(Re){console.warn("Shelf thumbnail",Re)}Ut()&&(Hn=requestAnimationFrame(Ze))}I.size&&(Hn=requestAnimationFrame(Ze))}function ls(){i("albumCount").textContent="\u2605 "+String(b.found.length).padStart(2,"0")+"/17",i("shelfCount").textContent=String(Vt.length).padStart(2,"0"),i("shelfToggle").disabled=!1}function di(){let I=i("shelfToggle").getBoundingClientRect();return{x:2*(I.left+I.width/2)/innerWidth-1,y:1-2*(I.top+I.height/2)/innerHeight,fraction:Math.min(.035,I.height/innerHeight),rotation:new fn}}function cs(I,Q){if(B)return;Me(),P.enabled=!1,i("shelfDialog").open&&i("shelfDialog").close(),I.gift=lo(I),yt={record:I,fresh:Q},Ft=null;let dt=V.bag,It=dt.localToWorld(new N(0,.83,0)).project(_),Ut=dt.localToWorld(new N(0,1.65,0)).project(_),ee=_.getWorldQuaternion(new fn).invert().multiply(dt.getWorldQuaternion(new fn)),Ue=i("parkStill");Ue.width=Math.max(1,Math.round(M.width*.5)),Ue.height=Math.max(1,Math.round(M.height*.5)),Q&&(dt.visible=!1),E.shadowMap.needsUpdate=!0,E.render(S,_),Ue.getContext("2d").drawImage(M,0,0,Ue.width,Ue.height),Ue.hidden=!1,dt.visible=!0;let Ze=Number(t.get("rotY")||0);B=new Ra(I,Q?V:null,{x:It.x,y:It.y,fraction:Math.abs(Ut.y-It.y),rotation:ee},U,a,a&&Number.isFinite(Ze)?Ze:0,S.environment),B.resize(innerWidth,innerHeight),document.body.dataset.mode="inspect",document.body.dataset.gallery=B.gallery,E.toneMappingExposure=Qs.clay.exposure,i("inspectUI").hidden=!1,i("again").textContent=Oe(Q?"\u6536\u8FDB\u8D27\u67B6 \xB7 \u518D\u6765\u4E00\u888B":"\u8FD4\u56DE\u516C\u56ED"),mt.slip(),ue()}function lr(){let I=a?new Date(2026,11,4,12):new Date,Q=_f(f,L.counts,1+Vt.filter(It=>It.date===re()).length,I,L.bagKings);Q.gift={...lo(Q),...Da(a?()=>.34:Math.random)};let dt=em(b,Q);if(w(),cs(Q,!0),dt&&!a){B.celebrate(),mt.wallet();let It=b.coins,Ut=It-dt;i("coins").textContent=Ut,U.play("coin"),Mt=fm(i("coinFlight"),i("wallet"),W(V.anchors.bag),dt,ee=>{b.coins===It&&(i("coins").textContent=It-Math.round((1-ee)*dt))})}}function Ps(){!B||B.leaving||a||(B.leave(di(),yt.fresh),mt.drawer(!1),document.body.dataset.leaving="true",i("inspectUI").hidden=!0)}function A(){document.body.dataset.mode="park",document.body.dataset.drawer="",delete document.body.dataset.leaving;let{record:I,fresh:Q}=yt;try{(!ba(I)||I.photoLang!==se)&&(I.photo=ei(I).toDataURL(),I.photoLang=se)}catch(dt){console.warn("Shelf thumbnail",dt)}Q&&(Vt.push(I),b.pending=null),w(),ls(),B.landArchive(),B.release(k),B=null,xt(),yt.fresh&&(dm(i("coinFlight"),i("shelfToggle"),yt.record.firstDiscovery),L.nextBag(!0),L.fill=0,L.lastBagShape="",V.dress(u)),L.faceCamera(_.position,0,!0),L.updateBagPose(),yt=null,Ft=null,document.body.style.setProperty("--reveal",0),i("parkStill").hidden=!0,E.toneMappingExposure=Qs[f].exposure,E.shadowMap.needsUpdate=!0,Me()}i("again").onclick=Ps,i("shelfToggle").onclick=()=>{if(L.sealAge>=0||B)return;let I=i("shelfDialog"),Q=new Map,dt=new Map;I.showModal();let It=Vt.map(Ut=>{let ee=Qe(Ut.counts);return dt.has(ee.discovery)||dt.set(ee.discovery,[Ut,ee]),ni(Ut,ee,Q)});i("albumWall").replaceChildren(...Qu.map(Ut=>{let ee=dt.get(Ut),Ue=document.createElement("div");if(Ue.className="albumCell",Ue.dataset.discovery=Ut,ee)return Ue.classList.add("filled"),Ue.append(ni(...ee,Q)),Ue;let Ze=document.createElement("span"),ze=document.createElement("span");Ze.className="mystery",ze.className="clues";for(let Pn of Ut==="rainbow"?["snow","yam","tangerine"]:Ut.split("+")){let Ai=document.createElement("i");Ai.style.background=Te[Pn].color,ze.append(Ai)}return Ue.append(Ze,ze),Ue})),i("shelfGrid").replaceChildren(...It.reverse()),Gi(Q)},i("closeShelf").onclick=()=>i("shelfDialog").close();function G(){return Ft||(Ft=_m(yt.record,nh(E,B)))}i("preview").onclick=()=>{i("posterDialog").classList.remove("copying"),i("copyPanel").hidden=i("albumFeedback").hidden=!0,i("postNote").hidden=!vf(),i("postNote").textContent=se==="en"?"Post Note":"\u53D1\u5C0F\u7EA2\u4E66\u7B14\u8BB0",mt.flush(),i("cardImage").src=G().toDataURL("image/png"),Ct(),i("posterDialog").showModal()},i("closePoster").onclick=()=>i("posterDialog").close();let $=0;i("save").onclick=async()=>{let I=i("save");if(I.disabled)return;i("albumFeedback").hidden=!0,mt.flush()&&(i("cardImage").src=G().toDataURL("image/png"));let Q=!!window.xhs;Q&&(I.disabled=!0,I.textContent=se==="en"?"Saving\u2026":"\u4FDD\u5B58\u4E2D\u2026");let dt=await Tm(i("cardImage"),yt.record,ym);if(I.disabled=!1,clearTimeout($),dt)I.classList.add("saved"),I.textContent=se==="en"?"\u2713 Saved":"\u2713 \u5DF2\u5B58\u76F8\u518C",U.play("copy"),Q&&Y(se==="en"?"Saved to your Photos album.":"\u5DF2\u4FDD\u5B58\u5230\u7CFB\u7EDF\u76F8\u518C"),$=setTimeout(()=>{I.classList.remove("saved"),I.textContent=Oe("\u4FDD\u5B58\u56FE\u7247")},1600);else{I.classList.remove("saved"),I.textContent=Oe("\u4FDD\u5B58\u56FE\u7247");let It=bm(),Ut=/20001|deny|auth|perm|拒绝/i.test(It);Y(Ut?se==="en"?"Allow Photos access in Settings to save.":"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5C0F\u7EA2\u4E66\u8BBF\u95EE\u76F8\u518C":se==="en"?"Could not save"+(It?" ("+It+")":"")+". Take a screenshot to keep this card.":"\u6682\u672A\u4FDD\u5B58\u5230\u76F8\u518C"+(It?"\uFF08"+It+"\uFF09":"")+"\uFF0C\u4E5F\u53EF\u76F4\u63A5\u622A\u56FE\u7559\u5B58")}};function Y(I){i("albumFeedback").textContent=I,i("albumFeedback").hidden=!1}i("postNote").onclick=async()=>{mt.flush(),await Am(i("cardImage"),Qe(yt.record.counts).title,eh(yt.record))||Y(se==="en"?"Could not open the note editor.":"\u672A\u80FD\u6253\u5F00\u7B14\u8BB0\u7F16\u8F91\u9875")},i("copy").onclick=window.xhs?()=>{mt.flush(),i("copyBox").value=eh(yt.record),i("copyBox").setAttribute("aria-label",se==="en"?"Note":"\u6587\u6848"),i("copyGuide").textContent=se==="en"?"Select text above to copy":"\u957F\u6309\u6216\u9009\u4E2D\u4E0A\u65B9\u6587\u6848\u5373\u53EF\u590D\u5236",i("posterDialog").classList.add("copying"),i("copyPanel").hidden=!1,i("copyBox").focus(),i("copyBox").select()}:async()=>{mt.flush();let I=eh(yt.record);try{await navigator.clipboard.writeText(I)}catch{let dt=document.createElement("textarea");dt.value=I,i("posterDialog").append(dt),dt.select();let It=document.execCommand("copy");if(dt.remove(),!It)return}let Q=i("copy");Q.classList.add("copied"),Q.textContent=Oe("\u2713 \u5DF2\u590D\u5236"),U.play("copy"),clearTimeout(qt),qt=setTimeout(()=>{Q.classList.remove("copied"),Q.textContent=Oe("\u590D\u5236\u6587\u6848")},1100)};function W(I){let Q=I.clone().project(_);return{x:(Q.x+1)*innerWidth/2,y:(1-Q.y)*innerHeight/2}}function R(I=!1){var Q;for(let dt of L.items){if(dt.state!=="ground"||I&&!dt.king)continue;let It=W(new N(dt.x,dt.y,dt.z));if(((Q=Et({clientX:It.x,clientY:It.y}))==null?void 0:Q.item)===dt)return It}return null}function z(){var I,Q,dt,It,Ut,ee,Ue,Ze,ze,Pn,Ai;if(!(!V||!tn))return Object.freeze({qualityTier:Tt.tier,lang:se,printLang:(B==null?void 0:B.parts.print.map.userData.lang)||V.print.map.userData.lang,dedication:B==null?void 0:B.parts.print.map.userData.dedication,photo:(I=B==null?void 0:B.lastPhoto)!=null?I:null,coins:b.coins,unlocked:[...b.stalls],ownedStickers:[...b.stickers],ownedSkins:[...b.skins],coinParticles:Mt,placed:L.placed,placing:L.drops.size,weather:{...V.weights},gift:yt?structuredClone(yt.record.gift):null,seasoned:L.seasoned,bagKings:L.bagKings,rank:(Q=B==null?void 0:B.blend.rank)!=null?Q:null,recipeName:(dt=B==null?void 0:B.blend.title)!=null?dt:null,groundFlavors:Object.keys(Te).filter(Re=>L.items.some(Hi=>Hi.state==="ground"&&Hi.f===Re)),capacity:36,isFull:L.bagCount===36,fullCueActive:!B&&L.fullCueActive&&V.inviting(),parkTargetYaw:Math.atan2(_.position.x-V.bag.position.x,_.position.z-V.bag.position.z),orbitYaw:P.getAzimuthalAngle(),freeOrbit:P.minAzimuthAngle===-1/0&&P.maxAzimuthAngle===1/0,get parkBagScreen(){let Re={left:1/0,right:-1/0,top:1/0,bottom:-1/0},Hi=new N;for(let co of[-.52,.52])for(let cr of[0,1.65])for(let Cm of[-.24,.24]){let ka=W(V.bag.localToWorld(Hi.set(co,cr,Cm)));Re.left=Math.min(Re.left,ka.x),Re.right=Math.max(Re.right,ka.x),Re.top=Math.min(Re.top,ka.y),Re.bottom=Math.max(Re.bottom,ka.y)}return Re},sampleLoad:()=>({items:L.items.length,ground:L.chipCount(),particles:L.particles.length,voices:U.activeVoices}),introOrbitActive:!!At,get bagScreen(){var Re;return(Re=B==null?void 0:B.screenBounds())!=null?Re:null},parkBagHeight:V.bag.position.y,firstDiscovery:(It=yt==null?void 0:yt.record.firstDiscovery)!=null?It:!1,get inspectCenterHit(){return!!B&&B.hits(innerWidth/2,innerHeight/2)},get drawerHeight(){return(B==null?void 0:B.drawerHeight)||0},fullCuePhase:B?null:L.invitationPhase,kingSpawned:L.kingSpawned,kingCredited:L.kingCredited,rattle:U.counts.rattle,sealStroke:L.sealStroke,hasTextHints:!!document.querySelector("body>.hud:not(header):not(.bottom),body>[role=status]:not(.ready):not([hidden])"),mode:B?"inspect":"park",bagRotY:(Ut=B==null?void 0:B.yaw)!=null?Ut:V.bag.rotation.y,bagFill:B?1:L.fill,bagPokes:(ee=B==null?void 0:B.pokes)!=null?ee:0,zoom:(Ue=B==null?void 0:B.zoom)!=null?Ue:1,stageProgress:(Ze=B==null?void 0:B.progress)!=null?Ze:0,framing:Wt,inspectedBatch:(ze=yt==null?void 0:yt.record.batch)!=null?ze:null,inspectedStyle:(Pn=yt==null?void 0:yt.record.style)!=null?Pn:null,inspectedCounts:yt?{...yt.record.counts}:null,ready:!Ot,seed:c,style:f,flavor:u,view:g,demo:y,tick:L.tick,leafCount:L.items.filter(Re=>Re.state==="fall"||Re.state==="press").length,chipCount:L.chipCount(),bagCount:L.bagCount,fps:ht,introSpawned:L.introSpawned,labelFlavor:V.print.map.userData.flavor,snowflakes:L.snow.count,frost:V.frost.visible,halo:V.halo.visible,packedCount:L.contents.length,sweepRing:L.ring.visible,get sweepSpot(){if(B)return null;for(let Re of[1.35,.65,-.26,1.55])for(let Hi of[.58,1.02,-.12,1.54,-.72]){let co=W(new N(Hi,V.height(Hi,Re),Re)),cr=We({clientX:co.x,clientY:co.y,pointerType:Kt?"touch":"mouse"});if((cr==null?void 0:cr.kind)==="ground"&&cr.point.y<.12)return co}return null},shakes:L.shakes,landed:L.landed,seals:L.sealedBags,combo:L.combo,counts:{...L.counts},audioState:((Ai=U.ctx)==null?void 0:Ai.state)||"locked",audioEvents:{...U.counts},muted:U.muted,shelf:Vt.length,companions:[...b.companions],petAnchors:Object.fromEntries(Object.entries(V.pets).filter(([,Re])=>Re.visible).map(([Re])=>[Re,W(V.petPoint(Re))])),anchors:Object.fromEntries(Object.entries(V.anchors).map(([Re,Hi])=>[Re,W(Hi)])),get chip(){return B?null:R()},get kingChip(){return B?null:R(!0)}})}Object.defineProperty(window,"__SCENE_QA__",{get:z,configurable:!0});let H="",K={sunlight:["#fff5e5","#f2dac4","#ffe5be","#f9dbd0","#ffd1bc"],honey:["#fbe8ba","#d6a16d","#ffcf8c","#f0c78d","#ffad51"],snow:["#dceaf6","#b2cbe2","#e9f3ff","#c8e5ff","#eafaff"],nori:["#e4ecd2","#a5c7a6","#f0f5c9","#d6edcc","#b7d99f"],maple:["#ffe0bf","#d49c8e","#ffba89","#ffc4a3","#f69172"],yam:["#beaad0","#f4cbb8","#ffd5d3","#dec4f3","#f4c4ea"],tangerine:["#ffe4b4","#e6b684","#ffd59d","#ffdfab","#f9ba76"],chestnut:["#ead6c6","#b99582","#ffd4ae","#e0cec8","#dfa985"]},J=[],ut=[],Dt=new jt;function st(){let I=V.weights;if(Jt!==I){Jt=I;for(let dt=0;dt<5;dt++){let It=new jt(0);for(let[Ut,ee]of Object.entries(V.weights))It.add(Dt.set(K[Ut][dt]).multiplyScalar(ee));ut[dt]=It}}for(let dt=0;dt<5;dt++)J[dt]||(J[dt]=ut[dt].clone()),J[dt].lerp(ut[dt],a?1:.098);ot.color.copy(J[2]),Z.color.copy(J[3]),j.color.copy(J[4]);let Q="#"+J[0].getHexString()+",#"+J[1].getHexString();H!==Q&&(H=Q,i("backdrop").style.background="radial-gradient(ellipse at 42% 28%,"+Q+")")}function Ct(I=1){L.hover+=(Number(nt)-L.hover)*.14,(!B||St)&&(L.draw(I,St),st(),St&&(E.shadowMap.needsUpdate=!0));let Q=L.bagCount;i("count").textContent!==String(Q)&&(i("count").textContent=Q,i("meter").firstElementChild.style.width=Q/36*100+"%");let dt=Q!==36||L.sealAge>=0;if(i("seal").disabled!==dt&&(i("seal").disabled=dt),L.finished&&!B&&lr(),B&&!St){B.draw();let It=B.progress;It!==B.lastReveal&&(document.body.style.setProperty("--reveal",It),i("parkStill").hidden=It===1,B.lastReveal=It),E.render(B.scene,B.camera)}else E.render(S,_)}let Zt=["shelfDialog","shopDialog","posterDialog"].map(i),te=()=>!St&&Zt.some(I=>I.open||I.hasAttribute("open"));function le(I){var It;if(zt=0,Ot||a||document.hidden||te())return;at&&Tt.sample(I-at)&&Yt();let Q=at?Math.min(.1,(I-at)/1e3):0;if(at=I,it+=Q,!B){Q>0&&(P.dampingFactor=1-Math.exp(-7.5*Q)),At?Lt(Q):vt||P.update();let Ut=P.getAzimuthalAngle(),ee=P.getPolarAngle();Math.abs(Ut-lt)+Math.abs(ee-ct)>.001&&(Wt=Pa(_,innerWidth,innerHeight,O/_.position.distanceTo(P.target),V.orbitBounds),lt=Ut,ct=ee),L.faceCamera(_.position,Q)}B&&!St&&(B.step(Math.min(.05,Q)),B.leaving&&B.exitAge>=.42&&A());let dt=0;for(;it>=1/60&&dt<6;)(vt==null?void 0:vt.kind)==="tree"&&L.tick>=vt.next&&(he(vt.q),vt.next=L.tick+51),St?(L.tick++,L.advanceParticles(),L.drops.size||(St=!1,document.body.classList.remove("touring"),tt&&(B.pivot.add(V.bag),V.bag.position.copy(tt.position),V.bag.quaternion.copy(tt.quaternion),V.bag.scale.copy(tt.scale),tt=null))):B||L.step(),it-=1/60,dt++;ft++,I-bt>700&&(ht=Math.round(ft*1e3/(I-bt)),ft=0,bt=I),!B&&L.tick%4<dt&&(L.drops.size||L.tick-Math.max(L.lastPet,(It=L.lastCompanionMotion)!=null?It:-999)<45||L.propHits.size||L.items.some(Ut=>Ut.state!=="ground")||L.sealAge>=0||L.tick-L.lastShake<65||L.tick-L.lastCatch<16)&&(E.shadowMap.needsUpdate=!0),Ct(Math.min(1,it*60)),zt=requestAnimationFrame(le)}function Se(){cancelAnimationFrame(zt),Tt.reset(),at=it=ft=0,bt=performance.now(),tn&&!a&&!Ot&&!document.hidden&&!te()&&(zt=requestAnimationFrame(le))}let kt=null;function Ce(){kt==null||kt.dispose(),kt=Yu(E),S.environment=kt.texture,S.environmentIntensity=.13,V.environment(kt.texture),B&&(B.scene.environment=kt.texture,B.parts.environment(kt.texture,!0))}for(let I of Zt)new MutationObserver(()=>{te()&&(cancelAnimationFrame(zt),zt=0,at=0)}).observe(I,{attributes:!0,attributeFilter:["open"]}),I.addEventListener("close",()=>{I.id==="shelfDialog"&&!I.open&&ti(),Se(),!a&&!Ot&&!document.hidden&&!te()&&Ct()});let ge=0,De,Ne=!1;M.addEventListener("webglcontextlost",I=>{if(Ot=!0,cancelAnimationFrame(zt),Me(),fi(),ge>=2){Ne=!0,hr();return}I.preventDefault(),ge++,De=setTimeout(hr,5e3)}),M.addEventListener("webglcontextrestored",()=>{if(clearTimeout(De),!Ne)try{Ot=!1,Rt="",Ce(),E.shadowMap.needsUpdate=!0,Yt(),te()||Ct(),i("fault").hidden=!0,Se()}catch{Ot=!0,Ne=!0,hr()}}),window.addEventListener("pagehide",fi),document.addEventListener("visibilitychange",()=>{Mf(!document.hidden),document.hidden?(Me(),B==null||B.pointers.clear(),U.suspend()):U.ctx&&U.unlock(),Se()});async function ii(){await Sm(),B&&!Ot&&ue()}window.addEventListener("resize",()=>{Yt(),ii()});function vn(){let I=window.visualViewport,Q=Math.max(0,innerHeight-I.height-I.offsetTop);document.documentElement.style.setProperty("--keyboard-inset",Q+"px"),document.documentElement.style.setProperty("--keyboard-space",Math.max(90,I.height-76)+"px"),document.body.dataset.drawer==="open"&&!i("giftDrawer").hidden&&(ue(),i("giftDrawer").contains(document.activeElement)&&document.activeElement.scrollIntoView({block:"nearest"}))}(si=window.visualViewport)==null||si.addEventListener("resize",vn);let tn=!1;function ue(){if(!B||B.leaving)return;let I=i("giftDrawer"),Q=i("liveSlip"),It=(I.hidden?Q:I).getBoundingClientRect();B.drawerHeight=I.hidden?0:It.height;let Ut=document.querySelector(".topActions").getBoundingClientRect().bottom+13;B.layoutGallery(Ut,It.top),B.draw(),B.placeSpinCue(i("spinCue"),It.top)}function en(){v(),i("orbitCue").setAttribute("aria-label",se==="en"?"Rotate the park":"\u65CB\u8F6C\u516C\u56ED"),T(),Pe(),mt.refresh(),i("copy").textContent=Oe("\u590D\u5236\u6587\u6848"),i("language").textContent=se==="en"?"\u4E2D":"EN",i("language").setAttribute("aria-label",se==="en"?"\u5207\u6362\u5230\u4E2D\u6587":"Switch to English"),i("language").lang=se==="en"?"zh":"en",yt?(pf(yt.record.gift),B.blend=Qe(yt.record.counts),mt.refresh(),B.parts.dress(Qe(yt.record.counts).main,yt.record),i("again").textContent=Oe(yt.fresh?"\u6536\u8FDB\u8D27\u67B6 \xB7 \u518D\u6765\u4E00\u888B":"\u8FD4\u56DE\u516C\u56ED"),Ft=null,ue()):V==null||V.dress(u)}async function Vn(){if(!M.clientWidth||!M.clientHeight)throw Error("\u753B\u5E03\u5C3A\u5BF8\u65E0\u6548");if(mt=xm(b,(I,Q)=>{if(w(),U.play("buy"),(I==="stalls"||I==="companions")&&(Pe(),Qt(),L.place(Q),E.shadowMap.needsUpdate=!0,B&&(St=!0,document.body.classList.add("touring"),B.owner&&!tt))){let dt=V.bag;tt={position:dt.position.clone(),quaternion:dt.quaternion.clone(),scale:dt.scale.clone()},V.root.add(dt),dt.position.copy(B.saved.position),dt.quaternion.copy(B.saved.quaternion),dt.scale.copy(B.saved.scale)}},()=>yt==null?void 0:yt.record,I=>{let Q=yt.record;I!=="fortune"&&B.parts.dress(Qe(Q.counts).main,Q),Ft=null,delete Q.photo,mt.slip(),ue(),w(),a&&B&&!Ot&&Ct()},I=>{ue(),a&&B&&!Ot&&Ct()},()=>U.play("paper")),document.body.dataset.mode="park",i("grain").style.backgroundImage="url("+zp().toDataURL()+")",L.openingBreeze=!a,i("capacity").textContent="/"+36,ls(),en(),i("language").onclick=()=>{mt.flush(),zu(se==="en"?"zh":"en");try{if(Ba("ginkgo.lang",se),t.has("lang")){let I=new URL(location.href);I.searchParams.set("lang",se),history.replaceState(null,"",I)}}catch{}en(),a&&Ct()},typeof ResizeObserver!="undefined"){let I=new ResizeObserver(ue);for(let Q of["giftDrawer","liveSlip","inspectUI"])I.observe(i(Q))}if(Ae(),Ce(),await o("frame","\u6B63\u5728\u70B9\u4EAE\u79CB\u65E5\u5929\u5149\u2026","Lighting the autumn sky\u2026",se),Pt(g),Yt(),b.pending?cs(b.pending,!0):!r&&!a&&!s&&(At={age:0,angle:Math.PI/5.3,offset:_.position.clone().sub(P.target)},Lt(0),Wt=Pa(_,innerWidth,innerHeight,1,V.orbitBounds)),V.root.traverse(I=>{if(!I.matrix.elements.every(Number.isFinite))throw Error("\u573A\u666F\u53D8\u6362\u65E0\u6548")}),a)for(let I=0;I<h;I++)y==="festival"&&d?(I===0&&(L.contents=Array.from({length:16},(Q,dt)=>dt%2?"snow":"honey"),L.counts.honey=L.counts.snow=8,L.bagCount=16,L.fill=16/36),I<112&&I%14===0&&(L.flavor(Object.keys(Te)[I/14]),L.shake(V.anchors.tree)),I===112&&(u="honey",L.flavor(u),Ee("flavors",u))):L.demoEvent(y,I),L.step();p&&!L.finished&&(L.bagCount||L.demoEvent("sealed",0),L.sealAge=1.05,L.finished=!0),E.shadowMap.needsUpdate=!0,tn=!0,Ct(),e.classList.add("ready"),a||s?e.hidden=!0:setTimeout(()=>{e.hidden=!0},280),Se()}await Vn(),Mf(!document.hidden),requestAnimationFrame(ii)}M1().catch(i=>{console.error(i),hr()});})();
