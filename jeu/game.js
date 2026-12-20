(()=>{var Kf=0,Lu=1,Zf=2;var Qs=1,jf=2,to=3,Ts=0,_i=1,Jt=2,rs=0,io=1,$i=2,Fu=3,Du=4,uc=5;var er=100,Jf=101,Qf=102,ep=103,tp=104,ip=200,da=201,np=202,sp=203,Nu=204,no=205,rp=206,op=207,ap=208,lp=209,cp=210,hp=211,up=212,dp=213,fp=214,Fl=0,Dl=1,Nl=2,Gr=3,kl=4,Ul=5,Ol=6,Bl=7,ku=0,pp=1,mp=2,On=0,fa=1,pa=2,ma=3,tr=4,ga=5,xa=6,va=7;var Uu=300,ir=301,so=302,dc=303,fc=304,Fn=1e3,Qi=1001,zl=1002,pi=1003,gp=1004;var ya=1005;var Nt=1006,pc=1007;var nn=1008;var Ci=1009,Ou=1010,Bu=1011,ro=1012,mc=1013,bn=1014,sn=1015,kt=1016,gc=1017,xc=1018,nr=1020,zu=35902,Hu=35899,Gu=1021,Vu=1022,qi=1023,ts=1026,os=1027,As=1028,vc=1029,Rs=1030,yc=1031;var _c=1033,_a=33776,ba=33777,Ma=33778,Sa=33779,bc=35840,Mc=35841,Sc=35842,wc=35843,Ec=36196,Tc=37492,Ac=37496,Rc=37488,Cc=37489,wa=37490,Pc=37491,Ic=37808,Lc=37809,Fc=37810,Dc=37811,Nc=37812,kc=37813,Uc=37814,Oc=37815,Bc=37816,zc=37817,Hc=37818,Gc=37819,Vc=37820,Wc=37821,$c=36492,qc=36494,Xc=36495,Yc=36283,Kc=36284,Ea=36285,Zc=36286;var $o=2300,Hl=2301,Il=2302,wu=2303,Eu=2400,Tu=2401,Au=2402;var xp=3200;var jc=0,vp=1,as="",ri="srgb",qo="srgb-linear",Xo="linear",Mt="srgb";var Ll=7680;var yp=519,_p=512,bp=513,Mp=514,Wu=515,Sp=516,wp=517,$u=518,qu=519,Xu=35044,Bn=35048;var Yu="300 es",en=2e3,Vr=2001;function Um(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Om(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ep(){let n=Yo("canvas");return n.style.display="block",n}var gf={},Wr=null;function Ko(...n){let e="THREE."+n.shift();Wr?Wr("log",e,...n):console.log(e,...n)}function Tp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=Tp(n);let e="THREE."+n.shift();if(Wr)Wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Tp(n);let e="THREE."+n.shift();if(Wr)Wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ks(...n){let e=n.join(" ");e in gf||(gf[e]=!0,ze(...n))}function Ap(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Rp={[Fl]:Fl,[Nl]:Ol,[kl]:kl,[Gr]:Ul,[Dl]:Dl,[Ol]:Nl,[Bl]:Bl,[Ul]:Gr},Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,Vo=Math.PI/180,$r=180/Math.PI;function Cs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ti[n&255]+Ti[n>>8&255]+Ti[n>>16&255]+Ti[n>>24&255]+"-"+Ti[e&255]+Ti[e>>8&255]+"-"+Ti[e>>16&15|64]+Ti[e>>24&255]+"-"+Ti[t&63|128]+Ti[t>>8&255]+"-"+Ti[t>>16&255]+Ti[t>>24&255]+Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Ku(n,e){return(n%e+e)%e}function Bm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function zm(n,e,t){return n!==e?(t-n)/(e-n):0}function Wo(n,e,t){return(1-t)*n+t*e}function Hm(n,e,t,i){return Wo(n,e,1-Math.exp(-t*i))}function Gm(n,e=1){return e-Math.abs(Ku(n,e*2)-e)}function Vm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Wm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $m(n,e){return n+Math.floor(Math.random()*(e-n+1))}function qm(n,e){return n+Math.random()*(e-n)}function Xm(n){return n*(.5-Math.random())}function Ym(n){n!==void 0&&(xf=n);let e=xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Km(n){return n*Vo}function Zm(n){return n*$r}function jm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Jm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(n,e){if(e.constructor===Float32Array)return n;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ju(n,e){if(e.constructor===Float32Array)return n;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var rt={DEG2RAD:Vo,RAD2DEG:$r,generateUUID:Cs,clamp:ot,euclideanModulo:Ku,mapLinear:Bm,inverseLerp:zm,lerp:Wo,damp:Hm,pingpong:Gm,smoothstep:Vm,smootherstep:Wm,randInt:$m,randFloat:qm,randFloatSpread:Xm,seededRandom:Ym,degToRad:Km,radToDeg:Zm,isPowerOfTwo:jm,ceilPowerOfTwo:Jm,floorPowerOfTwo:Zu,setQuaternionFromProperEuler:Qm,normalize:Ju,denormalize:ju},nd=class nd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nd.prototype.isVector2=!0;var _e=nd,Wt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*v;p<0&&(u=-u,f=-f,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+v*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-a*f,e[t+2]=c*m+h*f+a*u-l*d,e[t+3]=h*m-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sd=class sd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sd.prototype.isVector3=!0;var R=sd,iu=new R,vf=new Wt,rd=class rd{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],v=s[0],p=s[3],g=s[6],_=s[1],w=s[4],y=s[7],E=s[2],b=s[5],x=s[8];return r[0]=o*v+a*_+l*E,r[3]=o*p+a*w+l*b,r[6]=o*g+a*y+l*x,r[1]=c*v+h*_+d*E,r[4]=c*p+h*w+d*b,r[7]=c*g+h*y+d*x,r[2]=u*v+f*_+m*E,r[5]=u*p+f*w+m*b,r[8]=u*g+f*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=t*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rd.prototype.isMatrix3=!0;var qe=rd,nu=new qe,yf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let n={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?Xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qo]:{primaries:e,whitePoint:i,transfer:Xo,toXYZ:yf,fromXYZ:_f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:yf,fromXYZ:_f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),n}var at=eg();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sr,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sr===void 0&&(Sr=Yo("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var ig=0,ru=new R,Ni=class n extends Dn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=Nt,o=nn,a=qi,l=Ci,c=n.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Cs(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ni.DEFAULT_IMAGE=null;Ni.DEFAULT_MAPPING=Uu;Ni.DEFAULT_ANISOTROPY=1;var od=class od{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,E=(g+1)/2,b=(h+u)/4,x=(d+v)/4,S=(m+p)/4;return w>y&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=x/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};od.prototype.isVector4=!0;var ft=od,Vl=class extends Dn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ni({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends Vl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends Ni{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pi,this.minFilter=pi,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Ni{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pi,this.minFilter=pi,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var hc=class hc{constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,m,v,p)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,v=c*d;t[0]=u+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,v=a*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ng,e,sg)}lookAt(e,t,i){let s=this.elements;return Hi.subVectors(e,t),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),ms.crossVectors(i,Hi),ms.lengthSq()===0&&(Math.abs(i.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),ms.crossVectors(i,Hi)),ms.normalize(),nl.crossVectors(Hi,ms),s[0]=ms.x,s[4]=nl.x,s[8]=Hi.x,s[1]=ms.y,s[5]=nl.y,s[9]=Hi.y,s[2]=ms.z,s[6]=nl.z,s[10]=Hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],_=i[3],w=i[7],y=i[11],E=i[15],b=s[0],x=s[4],S=s[8],P=s[12],C=s[1],F=s[5],k=s[9],B=s[13],D=s[2],G=s[6],W=s[10],U=s[14],N=s[3],L=s[7],H=s[11],$=s[15];return r[0]=o*b+a*C+l*D+c*N,r[4]=o*x+a*F+l*G+c*L,r[8]=o*S+a*k+l*W+c*H,r[12]=o*P+a*B+l*U+c*$,r[1]=h*b+d*C+u*D+f*N,r[5]=h*x+d*F+u*G+f*L,r[9]=h*S+d*k+u*W+f*H,r[13]=h*P+d*B+u*U+f*$,r[2]=m*b+v*C+p*D+g*N,r[6]=m*x+v*F+p*G+g*L,r[10]=m*S+v*k+p*W+g*H,r[14]=m*P+v*B+p*U+g*$,r[3]=_*b+w*C+y*D+E*N,r[7]=_*x+w*F+y*G+E*L,r[11]=_*S+w*k+y*W+E*H,r[15]=_*P+w*B+y*U+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],_=l*f-c*u,w=a*f-c*d,y=a*u-l*d,E=o*f-c*h,b=o*u-l*h,x=o*d-a*h;return t*(v*_-p*w+g*y)-i*(m*_-p*E+g*b)+s*(m*w-v*E+g*x)-r*(m*y-v*b+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],_=t*a-i*o,w=t*l-s*o,y=t*c-r*o,E=i*l-s*a,b=i*c-r*a,x=s*c-r*l,S=h*v-d*m,P=h*p-u*m,C=h*g-f*m,F=d*p-u*v,k=d*g-f*v,B=u*g-f*p,D=_*B-w*k+y*F+E*C-b*P+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(a*B-l*k+c*F)*G,e[1]=(s*k-i*B-r*F)*G,e[2]=(v*x-p*b+g*E)*G,e[3]=(u*b-d*x-f*E)*G,e[4]=(l*C-o*B-c*P)*G,e[5]=(t*B-s*C+r*P)*G,e[6]=(p*y-m*x-g*w)*G,e[7]=(h*x-u*y+f*w)*G,e[8]=(o*k-a*C+c*S)*G,e[9]=(i*C-t*k-r*S)*G,e[10]=(m*b-v*y+g*_)*G,e[11]=(d*y-h*b-f*_)*G,e[12]=(a*P-o*F-l*S)*G,e[13]=(t*F-i*P+s*S)*G,e[14]=(v*w-m*E-p*_)*G,e[15]=(h*E-d*w+u*_)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,v=o*h,p=o*d,g=a*d,_=l*c,w=l*h,y=l*d,E=i.x,b=i.y,x=i.z;return s[0]=(1-(v+g))*E,s[1]=(f+y)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(u+g))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(m+w)*x,s[9]=(p-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=wr.set(s[0],s[1],s[2]).length(),a=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fn.copy(this);let c=1/o,h=1/a,d=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=en,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===en)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Vr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=en,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===en)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Vr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};hc.prototype.isMatrix4=!0;var Ye=hc,wr=new R,fn=new Ye,ng=new R(0,0,0),sg=new R(1,1,1),ms=new R,nl=new R,Hi=new R,bf=new Ye,Mf=new Wt,xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rg=0,Sf=new R,Er=new Wt,Xn=new Ye,sl=new R,Fo=new R,og=new R,ag=new Wt,wf=new R(1,0,0),Ef=new R(0,1,0),Tf=new R(0,0,1),Af={type:"added"},lg={type:"removed"},Tr={type:"childadded",child:null},ou={type:"childremoved",child:null},oi=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new xi,i=new Wt,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(wf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sl.copy(e):sl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Fo,sl,this.up):Xn.lookAt(sl,Fo,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Xn),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};oi.DEFAULT_UP=new R(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},cg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},rl={h:0,s:0,l:0};function au(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var we=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=Ku(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=au(o,r,e+1/3),this.g=au(o,r,e),this.b=au(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=ri){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){let i=Cp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return at.workingToColorSpace(Ai.copy(this),e),Math.round(ot(Ai.r*255,0,255))*65536+Math.round(ot(Ai.g*255,0,255))*256+Math.round(ot(Ai.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Ai.copy(this),t);let i=Ai.r,s=Ai.g,r=Ai.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Ai.copy(this),t),e.r=Ai.r,e.g=Ai.g,e.b=Ai.b,e}getStyle(e=ri){at.workingToColorSpace(Ai.copy(this),e);let t=Ai.r,i=Ai.g,s=Ai.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(rl);let i=Wo(gs.h,rl.h,t),s=Wo(gs.s,rl.s,t),r=Wo(gs.l,rl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ai=new we;we.NAMES=Cp;var Zs=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pn=new R,Yn=new R,lu=new R,Kn=new R,Ar=new R,Rr=new R,Rf=new R,cu=new R,hu=new R,uu=new R,du=new ft,fu=new ft,pu=new ft,Jn=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pn.subVectors(e,t),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pn.subVectors(s,t),Yn.subVectors(i,t),lu.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(Yn),l=pn.dot(lu),c=Yn.dot(Yn),h=Yn.dot(lu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return du.setScalar(0),fu.setScalar(0),pu.setScalar(0),du.fromBufferAttribute(e,t),fu.fromBufferAttribute(e,i),pu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(du,r.x),o.addScaledVector(fu,r.y),o.addScaledVector(pu,r.z),o}static isFrontFacing(e,t,i,s){return pn.subVectors(i,t),Yn.subVectors(e,t),pn.cross(Yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),pn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Rr.subVectors(r,i),cu.subVectors(e,i);let l=Ar.dot(cu),c=Rr.dot(cu);if(l<=0&&c<=0)return t.copy(i);hu.subVectors(e,s);let h=Ar.dot(hu),d=Rr.dot(hu);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Ar,o);uu.subVectors(e,r);let f=Ar.dot(uu),m=Rr.dot(uu);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Rr,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Rf.subVectors(r,s),a=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(Rf,a);let g=1/(p+v+u);return o=v*g,a=u*g,t.copy(i).addScaledVector(Ar,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),al.subVectors(this.max,Do),Cr.subVectors(e.a,Do),Pr.subVectors(e.b,Do),Ir.subVectors(e.c,Do),xs.subVectors(Pr,Cr),vs.subVectors(Ir,Pr),$s.subVectors(Cr,Ir);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-$s.z,$s.y,xs.z,0,-xs.x,vs.z,0,-vs.x,$s.z,0,-$s.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-$s.y,$s.x,0];return!mu(t,Cr,Pr,Ir,al)||(t=[1,0,0,0,1,0,0,0,1],!mu(t,Cr,Pr,Ir,al))?!1:(ll.crossVectors(xs,vs),t=[ll.x,ll.y,ll.z],mu(t,Cr,Pr,Ir,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new R,new R,new R,new R,new R,new R,new R,new R],mn=new R,ol=new Nn,Cr=new R,Pr=new R,Ir=new R,xs=new R,vs=new R,$s=new R,Do=new R,al=new R,ll=new R,qs=new R;function mu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qs.fromArray(n,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qn=hg();function hg(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ug(n){Math.abs(n)>65504&&ze("DataUtils.toHalfFloat(): Value out of range."),n=ot(n,-65504,65504),Qn.floatView[0]=n;let e=Qn.uint32View[0],t=e>>23&511;return Qn.baseTable[t]+((e&8388607)>>Qn.shiftTable[t])}function dg(n){let e=n>>10;return Qn.uint32View[0]=Qn.mantissaTable[Qn.offsetTable[e]+(n&1023)]+Qn.exponentTable[e],Qn.floatView[0]}var Jo=class{static toHalfFloat(e){return ug(e)}static fromHalfFloat(e){return dg(e)}},jt=new R,cl=new _e,fg=0,Ke=class extends Dn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xu,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?Jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.array)}};var Qo=class extends Ke{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ea=class extends Ke{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var We=class extends Ke{constructor(e,t,i){super(new Float32Array(e),t,i)}},pg=new Nn,No=new R,gu=new R,vi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):pg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(No,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(gu)),this.expandByPoint(No.copy(e.center).sub(gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mg=0,Ji=new Ye,xu=new oi,Lr=new R,Gi=new Nn,ko=new Nn,fi=new R,tt=class n extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Um(e)?ea:Qo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,i){return Ji.makeTranslation(e,t,i),this.applyMatrix4(Ji),this}scale(e,t,i){return Ji.makeScale(e,t,i),this.applyMatrix4(Ji),this}lookAt(e){return xu.lookAt(e),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gi.setFromBufferAttribute(r),this.morphTargetsRelative?(fi.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(fi),fi.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(fi)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(Gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(fi.addVectors(Gi.min,ko.min),Gi.expandByPoint(fi),fi.addVectors(Gi.max,ko.max),Gi.expandByPoint(fi)):(Gi.expandByPoint(ko.min),Gi.expandByPoint(ko.max))}Gi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fi.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(e,c),fi.add(Lr)),s=Math.max(s,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new R,l[P]=new R;let h=new R,d=new R,u=new R,f=new _e,m=new _e,v=new _e,p=new R,g=new R;function _(P,C,F){c[P]=c[C]=c[F]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,F),d.sub(h),u.sub(h),m.sub(f),v.sub(f);let k=1/(m.x*v.y-v.x*m.y);isFinite(k)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(k),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(k),a[P].add(p),a[C].add(p),a[F].add(p),l[P].add(g),l[C].add(g),l[F].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,C=w.length;P<C;++P){let F=w[P],k=F.start,B=F.count;for(let D=k,G=k+B;D<G;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new R,E=new R,b=new R,x=new R;function S(P){b.fromBufferAttribute(s,P),x.copy(b);let C=a[P];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),E.crossVectors(x,C);let k=E.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,k)}for(let P=0,C=i.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Ke(u,h,d)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xu,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Cf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Di=new R,Yr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix4(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyNormalMatrix(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.transformDirection(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.data.array)}},vu=new R,gg=new R,xg=new qe,Vi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=vu.subVectors(i,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xg.getNormalMatrix(e),s=this.coplanarPoint(vu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vg=0,gn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=io,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=no,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_s=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Uo=new R,Dr=new R,Nr=new R,kr=new _e,Oo=new _e,Pp=new Ye,hl=new R,Bo=new R,ul=new R,Pf=new _e,yu=new _e,If=new _e,js=class extends oi{constructor(e=new _s){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ta(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Yr(i,3,0,!1)),Fr.setAttribute("uv",new Yr(i,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Pp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;dl(hl.set(-.5,-.5,0),Nr,o,Dr,s,r),dl(Bo.set(.5,-.5,0),Nr,o,Dr,s,r),dl(ul.set(.5,.5,0),Nr,o,Dr,s,r),Pf.set(0,0),yu.set(1,0),If.set(1,1);let a=e.ray.intersectTriangle(hl,Bo,ul,!1,Uo);if(a===null&&(dl(Bo.set(-.5,.5,0),Nr,o,Dr,s,r),yu.set(0,1),a=e.ray.intersectTriangle(hl,ul,Bo,!1,Uo),a===null))return;let l=e.ray.origin.distanceTo(Uo);l<e.near||l>e.far||t.push({distance:l,point:Uo.clone(),uv:Jn.getInterpolation(Uo,hl,Bo,ul,Pf,yu,If,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function dl(n,e,t,i,s,r){kr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Oo.x=r*kr.x-s*kr.y,Oo.y=s*kr.x+r*kr.y):Oo.copy(kr),n.copy(e),n.x+=Oo.x,n.y+=Oo.y,n.applyMatrix4(Pp)}var jn=new R,_u=new R,fl=new R,pl=new R,Kr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_u.copy(e).add(t).multiplyScalar(.5),fl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(_u);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fl),a=pl.dot(this.direction),l=-pl.dot(fl),c=pl.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_u).addScaledVector(fl,u),f}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,m=t.x-o.x,v=t.y-o.y,p=t.z-o.z,g=i.x-o.x,_=i.y-o.y,w=i.z-o.z,y=Math.abs(l),E=Math.abs(c),b=Math.abs(h),x,S,P,C,F,k,B,D,G,W,U,N;if(y>=E&&y>=b?(P=l,k=d,G=m,N=g,l>=0?(x=c,S=h,C=u,F=f,B=v,D=p,W=_,U=w):(x=h,S=c,C=f,F=u,B=p,D=v,W=w,U=_)):E>=b?(P=c,k=u,G=v,N=_,c>=0?(x=h,S=l,C=f,F=d,B=p,D=m,W=w,U=g):(x=l,S=h,C=d,F=f,B=m,D=p,W=g,U=w)):(P=h,k=f,G=p,N=w,h>=0?(x=l,S=c,C=d,F=u,B=m,D=v,W=g,U=_):(x=c,S=l,C=u,F=d,B=v,D=m,W=_,U=g)),P===0)return null;let L=x/P,H=S/P,$=1/P,j=C-L*k,re=F-H*k,K=B-L*G,J=D-H*G,oe=W-L*N,be=U-H*N,ae=oe*J-be*K,Fe=j*be-re*oe,je=K*re-J*j;if(s){if(ae<0||Fe<0||je<0)return null}else if((ae<0||Fe<0||je<0)&&(ae>0||Fe>0||je>0))return null;let Ae=ae+Fe+je;if(Ae===0)return null;let Be=$*(ae*k+Fe*G+je*N);return(Ae>0?Be<0:Be>0)?null:this.at(Be/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lf=new Ye,Xs=new Kr,ml=new vi,Ff=new R,gl=new R,xl=new R,vl=new R,bu=new R,yl=new R,Df=new R,_l=new R,He=class extends oi{constructor(e=new tt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(bu.fromBufferAttribute(d,e),o?yl.addScaledVector(bu,h):yl.addScaledVector(bu.sub(t),h))}t.add(yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(ml.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(ml,Ff)===null||Xs.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(Lf),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,E=w;y<E;y+=3){let b=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=bl(this,g,e,i,c,h,d,b,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let _=a.getX(p),w=a.getX(p+1),y=a.getX(p+2);s=bl(this,o,e,i,c,h,d,_,w,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,E=w;y<E;y+=3){let b=y,x=y+1,S=y+2;s=bl(this,g,e,i,c,h,d,b,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let _=p,w=p+1,y=p+2;s=bl(this,o,e,i,c,h,d,_,w,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function yg(n,e,t,i,s,r,o,a){let l;if(e.side===_i?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ts,a),l===null)return null;_l.copy(a),_l.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(_l);return c<t.near||c>t.far?null:{distance:c,point:_l.clone(),object:n}}function bl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,gl),n.getVertexPosition(l,xl),n.getVertexPosition(c,vl);let h=yg(n,e,t,i,gl,xl,vl,Df);if(h){let d=new R;Jn.getBarycoord(Df,gl,xl,vl,d),s&&(h.uv=Jn.getInterpolatedAttribute(s,a,l,c,d,new _e)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,l,c,d,new _e)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,l,c,d,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};Jn.getNormal(gl,xl,vl,u.normal),h.face=u,h.barycoord=d}return h}var xn=class extends Ni{constructor(e=null,t=1,i=1,s,r,o,a,l,c=pi,h=pi,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class extends Ke{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new Ye,Nf=new Ye,Ml=[],kf=new Nn,_g=new Ye,zo=new He,Ho=new vi,Un=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ur),kf.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ur),Ho.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),Nf.multiplyMatrices(i,Ur),zo.matrixWorld=Nf,zo.raycast(e,Ml);for(let o=0,a=Ml.length;o<a;o++){let l=Ml[o];l.instanceId=r,l.object=this,t.push(l)}Ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(s*this.count),s,this.count,As,sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ys=new vi,bg=new _e(.5,.5),Sl=new R,bs=class{constructor(e=new Vi,t=new Vi,i=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=en,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],w=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,g-m,E-_).normalize(),s[1].setComponents(c+o,f+h,g+m,E+_).normalize(),s[2].setComponents(c+a,f+d,g+v,E+w).normalize(),s[3].setComponents(c-a,f-d,g-v,E-w).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,f-u,g-p,E-y).normalize();else if(s[4].setComponents(c-l,f-u,g-p,E-y).normalize(),t===en)s[5].setComponents(c+l,f+u,g+p,E+y).normalize();else if(t===Vr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=bg.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sl.x=s.normal.x>0?e.max.x:e.min.x,Sl.y=s.normal.y>0?e.max.y:e.min.y,Sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new Ye,$l=class n{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(Uf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Zr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ql=new R,Xl=new R,Of=new Ye,Go=new Kr,wl=new vi,Mu=new R,Bf=new R,jr=class extends oi{constructor(e=new tt,t=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ql.fromBufferAttribute(t,s-1),Xl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ql.distanceTo(Xl);e.setAttribute("lineDistance",new We(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;Of.copy(s).invert(),Go.copy(e.ray).applyMatrix4(Of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=c){let g=h.getX(v),_=h.getX(v+1),w=El(this,e,Go,l,g,_,v);w&&t.push(w)}if(this.isLineLoop){let v=h.getX(m-1),p=h.getX(f),g=El(this,e,Go,l,v,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=c){let g=El(this,e,Go,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=El(this,e,Go,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function El(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ql.fromBufferAttribute(a,s),Xl.fromBufferAttribute(a,r),t.distanceSqToSegment(ql,Xl,Mu,Bf)>i)return;Mu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Mu);if(!(c<e.near||c>e.far))return{distance:c,point:Bf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Yl=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new Ye,Ru=new Kr,Tl=new vi,Al=new R,is=class extends oi{constructor(e=new tt,t=new Yl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;zf.copy(s).invert(),Ru.copy(e.ray).applyMatrix4(zf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,v=f;m<v;m++){let p=c.getX(m);Al.fromBufferAttribute(d,p),Hf(Al,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)Al.fromBufferAttribute(d,m),Hf(Al,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hf(n,e,t,i,s,r,o){let a=Ru.distanceSqToPoint(n);if(a<t){let l=new R;Ru.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends Ni{constructor(e=[],t=ir,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vn=class extends Ni{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends Ni{constructor(e,t,i=bn,s,r,o,a=pi,l=pi,c,h=ts,d=1){if(h!==ts&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},na=class extends ns{constructor(e,t=bn,i=ir,s,r,o=pi,a=pi,l,c=ts){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sa=class extends Ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class n extends tt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function m(v,p,g,_,w,y,E,b,x,S,P){let C=y/x,F=E/S,k=y/2,B=E/2,D=b/2,G=x+1,W=S+1,U=0,N=0,L=new R;for(let H=0;H<W;H++){let $=H*F-B;for(let j=0;j<G;j++){let re=j*C-k;L[v]=re*_,L[p]=$*w,L[g]=D,c.push(L.x,L.y,L.z),L[v]=0,L[p]=0,L[g]=b>0?1:-1,h.push(L.x,L.y,L.z),d.push(j/x),d.push(1-H/S),U+=1}}for(let H=0;H<S;H++)for(let $=0;$<x;$++){let j=u+$+G*H,re=u+$+G*(H+1),K=u+($+1)+G*(H+1),J=u+($+1)+G*H;l.push(j,re,J),l.push(re,K,J),N+=6}a.addGroup(f,N,P),f+=N,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ot=class n extends tt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,v=[],p=i/2,g=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2));function _(){let y=new R,E=new R,b=0,x=(t-e)/i;for(let S=0;S<=r;S++){let P=[],C=S/r,F=C*(t-e)+e;for(let k=0;k<=s;k++){let B=k/s,D=B*l+a,G=Math.sin(D),W=Math.cos(D);E.x=F*G,E.y=-C*i+p,E.z=F*W,d.push(E.x,E.y,E.z),y.set(G,x,W).normalize(),u.push(y.x,y.y,y.z),f.push(B,1-C),P.push(m++)}v.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let C=v[P][S],F=v[P+1][S],k=v[P+1][S+1],B=v[P][S+1];(e>0||P!==0)&&(h.push(C,F,B),b+=3),(t>0||P!==r-1)&&(h.push(F,k,B),b+=3)}c.addGroup(g,b,0),g+=b}function w(y){let E=m,b=new _e,x=new R,S=0,P=y===!0?e:t,C=y===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let F=m;for(let k=0;k<=s;k++){let D=k/s*l+a,G=Math.cos(D),W=Math.sin(D);x.x=P*W,x.y=p*C,x.z=P*G,d.push(x.x,x.y,x.z),u.push(0,C,0),b.x=G*.5+.5,b.y=W*.5*C+.5,f.push(b.x,b.y),m++}for(let k=0;k<s;k++){let B=E+k,D=F+k;y===!0?h.push(D,D+1,B):h.push(D+1,D,B),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Kl=class n extends tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new R,y=new R,E=new R;for(let b=0;b<t.length;b+=3)f(t[b+0],w),f(t[b+1],y),f(t[b+2],E),l(w,y,E,_)}function l(_,w,y,E){let b=E+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let P=_.clone().lerp(y,S/b),C=w.clone().lerp(y,S/b),F=b-S;for(let k=0;k<=F;k++)k===0&&S===b?x[S][k]=P:x[S][k]=P.clone().lerp(C,k/F)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let C=Math.floor(P/2);P%2===0?(u(x[S][C+1]),u(x[S+1][C]),u(x[S][C])):(u(x[S][C+1]),u(x[S+1][C+1]),u(x[S+1][C]))}}function c(_){let w=new R;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(_),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let _=new R;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let y=p(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;o.push(y,1-E)}m(),d()}function d(){for(let _=0;_<o.length;_+=6){let w=o[_+0],y=o[_+2],E=o[_+4],b=Math.max(w,y,E),x=Math.min(w,y,E);b>.9&&x<.1&&(w<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,w){let y=_*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function m(){let _=new R,w=new R,y=new R,E=new R,b=new _e,x=new _e,S=new _e;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),b.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),E.copy(_).add(w).add(y).divideScalar(3);let F=p(E);v(b,C+0,_,F),v(x,C+2,w,F),v(S,C+4,y,F)}}function v(_,w,y,E){E<0&&_.x===1&&(o[w]=_.x-1),y.x===0&&y.z===0&&(o[w]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ra=class n extends Kl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ms=class n extends tt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new R,u=new _e,f=new R,m=new R,v=new R,p=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=t;_++){let w=i+_*h*s,y=Math.sin(w),E=Math.cos(w);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*y,d.y=e[b].y,d.z=e[b].x*E,o.push(d.x,d.y,d.z),u.x=_/t,u.y=b/(e.length-1),a.push(u.x,u.y);let x=l[3*b+0]*y,S=l[3*b+1],P=l[3*b+0]*E;c.push(x,S,P)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let y=w+_*e.length,E=y,b=y+e.length,x=y+e.length+1,S=y+1;r.push(E,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var yi=class n extends tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*u-o;for(let w=0;w<c;w++){let y=w*d-r;m.push(y,-_,0),v.push(0,0,1),p.push(w/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let w=_+c*g,y=_+c*(g+1),E=_+1+c*(g+1),b=_+1+c*g;f.push(w,y,b),f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ss=class n extends tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new R,u=new R,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let _=[],w=g/i,y=o+w*a,E=e*Math.cos(y),b=Math.sqrt(e*e-E*E),x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=s+P*r;d.x=-b*Math.cos(C),d.y=E,d.z=b*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(P+x,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let w=h[g][_+1],y=h[g][_],E=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&f.push(w,y,b),(g!==i-1||l<Math.PI)&&f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yn=class n extends tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new R,f=new R,m=new R;for(let v=0;v<=i;v++){let p=o+v/i*a;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,w=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(g,_,y),l.push(_,w,y)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gf(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Pi(n){let e={};for(let t=0;t<n.length;t++){let i=sr(n[t]);for(let s in i)e[s]=i[s]}return e}function Gf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Mn={clone:sr,merge:Pi},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=Mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new we().setHex(s.value);break;case"v2":this.uniforms[i].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new R().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jr=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yt=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oa=class extends yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zl=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Or(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Rl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ss=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Ss{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=e,a=2*t-i;break;case Au:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tu:o=e,l=2*i-t;break;case Au:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,w=(-1-f)*p+(1.5+f)*v+.5*m,y=f*p-f*v;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+_*o[c+E]+w*o[l+E]+y*o[d+E];return r}},Ql=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},ec=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tc=class extends Ss{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-t)/(s-t),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let u=a*2,f=e-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],g=f*u+m*2,_=d[g],w=d[g+1],y=e*u+m*2,E=h[y],b=h[y+1],x=Tg(i,t,_,E,s);r[m]=Ip(x,v,w,b,p)}return r}};function Ip(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Eg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Tg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Ip(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Eg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Rl(e.settings)&&(i.settings={inTangents:Or(e.settings.inTangents,Array),outTangents:Or(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $o:t=this.InterpolantFactoryMethodDiscrete;break;case Hl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break;case wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Rl(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Rl(this.settings)&&(Wf(this.settings.inTangents,e),Wf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Om(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let v=t[d+m];if(v!==t[u+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Wf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Wi.prototype.ValueTypeName="";Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Hl;var ws=class extends Wi{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=$o;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}};ic.prototype.ValueTypeName="color";var nc=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}};nc.prototype.ValueTypeName="number";var sc=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},aa=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Wi{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=$o;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}};rc.prototype.ValueTypeName="vector";var oc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lp=new oc,ac=class{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ca=class extends la{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Su=new Ye,$f=new R,qf=new R,lc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=new R,Pl=new Wt,Ln=new R,ha=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Pl,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Cl,Pl,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ys=new R,Xf=new _e,Yf=new _e,gi=class extends ha{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Xf,Yf),t.subVectors(Yf,Xf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _n=class extends ha{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cu=class extends lc{constructor(){super(new _n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Br=-90,zr=1,eo=class extends oi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gi(Br,zr,e,t);s.layers=this.layers,this.add(s);let r=new gi(Br,zr,e,t);r.layers=this.layers,this.add(r);let o=new gi(Br,zr,e,t);o.layers=this.layers,this.add(o);let a=new gi(Br,zr,e,t);a.layers=this.layers,this.add(a);let l=new gi(Br,zr,e,t);l.layers=this.layers,this.add(l);let c=new gi(Br,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===en)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},cc=class extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ua=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ag.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ag(){this._document.hidden===!1&&this.reset()}var ed="\\[\\]\\.:\\/",Rg=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",Cg="[^"+ed.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",td),Ig=/(WCOD+)?/.source.replace("WCOD",Cg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),Dg=new RegExp("^"+Pg+Ig+Lg+Fg+"$"),Ng=["material","materials","bones","map"],Pu=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(e){let t=Dg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Pu;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var ad=class ad{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ad.prototype.isMatrix2=!0;var Iu=ad;function id(n,e,t,i){let s=kg(i);switch(t){case Gu:return n*e;case As:return n*e/s.components*s.byteLength;case vc:return n*e/s.components*s.byteLength;case Rs:return n*e*2/s.components*s.byteLength;case yc:return n*e*2/s.components*s.byteLength;case Vu:return n*e*3/s.components*s.byteLength;case qi:return n*e*4/s.components*s.byteLength;case _c:return n*e*4/s.components*s.byteLength;case _a:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:case wc:return Math.max(n,16)*Math.max(e,8)/4;case bc:case Sc:return Math.max(n,8)*Math.max(e,8)/2;case Ec:case Tc:case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ac:case wa:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $c:case qc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yc:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ea:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kg(n){switch(n){case Ci:case Ou:return{byteLength:1,components:1};case ro:case Bu:case kt:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case bn:case mc:case sn:return{byteLength:4,components:1};case zu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function e0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hg(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let v=d[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tx=`#ifdef USE_IRIDESCENCE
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
#endif`,ix=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Bx=`uniform sampler2D dfgLUT;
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
}`,zx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jx=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ev=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tv=`#if defined( USE_MORPHCOLORS )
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
#endif`,iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`#ifdef USE_MORPHTARGETS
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
#endif`,sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hv=`#ifdef USE_NORMALMAP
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
#endif`,uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tv=`float getShadowMask() {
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
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gv=`uniform sampler2D t2D;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform float backgroundBlurriness;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,Yv=`#if DEPTH_PACKING == 3200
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
}`,Kv=`#define DISTANCE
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
}`,Zv=`#define DISTANCE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`uniform float scale;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,iy=`uniform vec3 diffuse;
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
}`,ny=`#define LAMBERT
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define MATCAP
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
}`,oy=`#define MATCAP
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
}`,ay=`#define NORMAL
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
}`,ly=`#define NORMAL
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
}`,cy=`#define PHONG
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
}`,hy=`#define PHONG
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
}`,uy=`#define STANDARD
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
}`,dy=`#define STANDARD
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
}`,fy=`#define TOON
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
}`,py=`#define TOON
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
}`,my=`uniform float size;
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,vy=`uniform vec3 color;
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
}`,yy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Gg,alphahash_pars_fragment:Vg,alphamap_fragment:Wg,alphamap_pars_fragment:$g,alphatest_fragment:qg,alphatest_pars_fragment:Xg,aomap_fragment:Yg,aomap_pars_fragment:Kg,batching_pars_vertex:Zg,batching_vertex:jg,begin_vertex:Jg,beginnormal_vertex:Qg,bsdfs:ex,iridescence_fragment:tx,bumpmap_pars_fragment:ix,clipping_planes_fragment:nx,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ox,color_fragment:ax,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:ux,defaultnormal_vertex:dx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:vx,envmap_fragment:yx,envmap_common_pars_fragment:_x,envmap_pars_fragment:bx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Fx,envmap_vertex:Sx,fog_vertex:wx,fog_pars_vertex:Ex,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Ix,lights_pars_begin:Lx,lights_toon_fragment:Dx,lights_toon_pars_fragment:Nx,lights_phong_fragment:kx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:zx,lights_fragment_maps:Hx,lights_fragment_end:Gx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Xx,map_fragment:Yx,map_pars_fragment:Kx,map_particle_fragment:Zx,map_particle_pars_fragment:jx,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:ev,morphcolor_vertex:tv,morphnormal_vertex:iv,morphtarget_pars_vertex:nv,morphtarget_vertex:sv,normal_fragment_begin:rv,normal_fragment_maps:ov,normal_pars_fragment:av,normal_pars_vertex:lv,normal_vertex:cv,normalmap_pars_fragment:hv,clearcoat_normal_fragment_begin:uv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:fv,iridescence_pars_fragment:pv,opaque_fragment:mv,packing:gv,premultiplied_alpha_fragment:xv,project_vertex:vv,dithering_fragment:yv,dithering_pars_fragment:_v,roughnessmap_fragment:bv,roughnessmap_pars_fragment:Mv,shadowmap_pars_fragment:Sv,shadowmap_pars_vertex:wv,shadowmap_vertex:Ev,shadowmask_pars_fragment:Tv,skinbase_vertex:Av,skinning_pars_vertex:Rv,skinning_vertex:Cv,skinnormal_vertex:Pv,specularmap_fragment:Iv,specularmap_pars_fragment:Lv,tonemapping_fragment:Fv,tonemapping_pars_fragment:Dv,transmission_fragment:Nv,transmission_pars_fragment:kv,uv_pars_fragment:Uv,uv_pars_vertex:Ov,uv_vertex:Bv,worldpos_vertex:zv,background_vert:Hv,background_frag:Gv,backgroundCube_vert:Vv,backgroundCube_frag:Wv,cube_vert:$v,cube_frag:qv,depth_vert:Xv,depth_frag:Yv,distance_vert:Kv,distance_frag:Zv,equirect_vert:jv,equirect_frag:Jv,linedashed_vert:Qv,linedashed_frag:ey,meshbasic_vert:ty,meshbasic_frag:iy,meshlambert_vert:ny,meshlambert_frag:sy,meshmatcap_vert:ry,meshmatcap_frag:oy,meshnormal_vert:ay,meshnormal_frag:ly,meshphong_vert:cy,meshphong_frag:hy,meshphysical_vert:uy,meshphysical_frag:dy,meshtoon_vert:fy,meshtoon_frag:py,points_vert:my,points_frag:gy,shadow_vert:xy,shadow_frag:vy,sprite_vert:yy,sprite_frag:_y},Se={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Hn={basic:{uniforms:Pi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Pi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Pi([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Pi([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Pi([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new we(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Pi([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Pi([Se.points,Se.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Pi([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Pi([Se.common,Se.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Pi([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Pi([Se.sprite,Se.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Pi([Se.common,Se.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Pi([Se.lights,Se.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Hn.physical={uniforms:Pi([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Qc={r:0,b:0,g:0},by=new Ye,t0=new qe;t0.set(-1,0,0,0,1,0,0,0,1);function My(n,e,t,i,s,r){let o=new we(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let y=_.backgroundBlurriness>0;w=e.get(w,y)}return w}function m(_){let w=!1,y=f(_);y===null?p(o,a):y&&y.isColor&&(p(y,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,w){let y=f(w);y&&y.isCubeTexture?(c===void 0&&(c=new He(new Ri(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:sr(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(t0),c.material.toneMapped=at.getTransfer(y.colorSpace)!==Mt,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new He(new yi(2,2),new pt({name:"BackgroundMaterial",uniforms:sr(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=at.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,w){_.getRGB(Qc,Qu(n)),t.buffers.color.setClear(Qc.r,Qc.g,Qc.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:m,addToRenderList:v,dispose:g}}function Sy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(F,k,B,D,G){let W=!1,U=d(F,D,B,k);r!==U&&(r=U,c(r.object)),W=f(F,D,B,G),W&&m(F,D,B,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(F,k,B,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function d(F,k,B,D){let G=D.wireframe===!0,W=i[k.id];W===void 0&&(W={},i[k.id]=W);let U=F.isInstancedMesh===!0?F.id:0,N=W[U];N===void 0&&(N={},W[U]=N);let L=N[B.id];L===void 0&&(L={},N[B.id]=L);let H=L[G];return H===void 0&&(H=u(l()),L[G]=H),H}function u(F){let k=[],B=[],D=[];for(let G=0;G<t;G++)k[G]=0,B[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,k,B,D){let G=r.attributes,W=k.attributes,U=0,N=B.getAttributes();for(let L in N)if(N[L].location>=0){let $=G[L],j=W[L];if(j===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),$===void 0||$.attribute!==j||j&&$.data!==j.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function m(F,k,B,D){let G={},W=k.attributes,U=0,N=B.getAttributes();for(let L in N)if(N[L].location>=0){let $=W[L];$===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&($=F.instanceColor));let j={};j.attribute=$,$&&$.data&&(j.data=$.data),G[L]=j,U++}r.attributes=G,r.attributesNum=U,r.index=D}function v(){let F=r.newAttributes;for(let k=0,B=F.length;k<B;k++)F[k]=0}function p(F){g(F,0)}function g(F,k){let B=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;B[F]=1,D[F]===0&&(n.enableVertexAttribArray(F),D[F]=1),G[F]!==k&&(n.vertexAttribDivisor(F,k),G[F]=k)}function _(){let F=r.newAttributes,k=r.enabledAttributes;for(let B=0,D=k.length;B<D;B++)k[B]!==F[B]&&(n.disableVertexAttribArray(B),k[B]=0)}function w(F,k,B,D,G,W,U){U===!0?n.vertexAttribIPointer(F,k,B,G,W):n.vertexAttribPointer(F,k,B,D,G,W)}function y(F,k,B,D){v();let G=D.attributes,W=B.getAttributes(),U=k.defaultAttributeValues;for(let N in W){let L=W[N];if(L.location>=0){let H=G[N];if(H===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(H=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(H=F.instanceColor)),H!==void 0){let $=H.normalized,j=H.itemSize,re=e.get(H);if(re===void 0)continue;let K=re.buffer,J=re.type,oe=re.bytesPerElement,be=J===n.INT||J===n.UNSIGNED_INT||H.gpuType===mc;if(H.isInterleavedBufferAttribute){let ae=H.data,Fe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,je=H.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ae=0;Ae<L.locationSize;Ae++)g(L.location+Ae,ae.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ae=0;Ae<L.locationSize;Ae++)p(L.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ae=0;Ae<L.locationSize;Ae++)w(L.location+Ae,j/L.locationSize,J,$,Fe*oe,(je+j/L.locationSize*Ae)*oe,be)}else{if(H.isInstancedBufferAttribute){for(let ae=0;ae<L.locationSize;ae++)g(L.location+ae,H.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ae=0;ae<L.locationSize;ae++)p(L.location+ae);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ae=0;ae<L.locationSize;ae++)w(L.location+ae,j/L.locationSize,J,$,j*oe,j/L.locationSize*ae*oe,be)}}else if(U!==void 0){let $=U[N];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(L.location,$);break;case 3:n.vertexAttrib3fv(L.location,$);break;case 4:n.vertexAttrib4fv(L.location,$);break;default:n.vertexAttrib1fv(L.location,$)}}}}_()}function E(){P();for(let F in i){let k=i[F];for(let B in k){let D=k[B];for(let G in D){let W=D[G];for(let U in W)h(W[U].object),delete W[U];delete D[G]}}delete i[F]}}function b(F){if(i[F.id]===void 0)return;let k=i[F.id];for(let B in k){let D=k[B];for(let G in D){let W=D[G];for(let U in W)h(W[U].object),delete W[U];delete D[G]}}delete i[F.id]}function x(F){for(let k in i){let B=i[k];for(let D in B){let G=B[D];if(G[F.id]===void 0)continue;let W=G[F.id];for(let U in W)h(W[U].object),delete W[U];delete G[F.id]}}}function S(F){for(let k in i){let B=i[k],D=F.isInstancedMesh===!0?F.id:0,G=B[D];if(G!==void 0){for(let W in G){let U=G[W];for(let N in U)h(U[N].object),delete U[N];delete G[W]}delete B[D],Object.keys(B).length===0&&delete i[k]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function wy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ey(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==qi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ci&&x!==sn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:E,samples:b}}function Ty(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Vi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,w=_*4,y=g.clippingState||null;l.value=y,y=h(m,u,w,f);for(let E=0;E!==w;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=f+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,y=f;w!==v;++w,y+=4)o.copy(d[w]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Ra=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_i,blending:rs});r.uniforms.tEquirect.value=t;let o=new He(s,r),a=t.minFilter;return t.minFilter===nn&&(t.minFilter=Nt),new eo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Fp=256,Ay=3,Ry=20,i0=256,n0=16,Cy=3,Py=new R,Iy=new we,ao=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new He(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Py}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Iy));let p=new eo(i,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fp,Zu(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===so?this._setSize(e.image.length===0?Fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Dp(e,!1,!1),i=Math.log2(e)-Ay;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ir||e.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Np()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ly(),this._integrationMaterial=Fy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/n0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Cy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(i0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Dp(n,e,t){return new Ra(n,{minFilter:nn,generateMipmaps:e,type:kt,colorSpace:qo,depthBuffer:t})}function Ca(n,e,t){return new pt({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:_i,blending:rs,depthTest:!1,depthWrite:!1})}function Ly(){return Ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function Fy(){return Ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n0}},`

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
	`)}function Dy(){return Ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ry}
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
	`)}function Np(){return Ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kp(){return Ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ny(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===dc||f===fc)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Ra(m.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===dc||f===fc,v=f===ir||f===so;if(m||v){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new ao(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new ao(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===dc?u.mapping=ir:f===fc&&(u.mapping=so),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function ky(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ks("WebGLRenderer: "+i+" extension not supported."),s}}}function Uy(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function d(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,w=p.count>=65535?ea:Qo,y=new w(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,P=0;S<_;S+=3){let C=x[S+0],F=x[S+1],k=x[S+2];E[P++]=C,E[P++]=F,E[P++]=F,E[P++]=k,E[P++]=k,E[P++]=C}}else{g=p.version;for(let x=0,S=0;x<_;x+=3){let P=x+0,C=x+1,F=x+2;E[S++]=P,E[S++]=C,E[S++]=C,E[S++]=F,E[S++]=F,E[S++]=P}}y.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,y)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Oy(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function By(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zy(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let y=a.attributes.position.count*w,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*E*4*d),x=new Zo(b,y,E,d);x.type=sn,x.needsUpdate=!0;let S=w*4;for(let C=0;C<d;C++){let F=p[C],k=g[C],B=_[C],D=y*E*4*C;for(let G=0;G<F.count;G++){let W=G*S;f===!0&&(s.fromBufferAttribute(F,G),b[D+W+0]=s.x,b[D+W+1]=s.y,b[D+W+2]=s.z,b[D+W+3]=0),m===!0&&(s.fromBufferAttribute(k,G),b[D+W+4]=s.x,b[D+W+5]=s.y,b[D+W+6]=s.z,b[D+W+7]=0),v===!0&&(s.fromBufferAttribute(B,G),b[D+W+8]=s.x,b[D+W+9]=s.y,b[D+W+10]=s.z,b[D+W+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new _e(y,E)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Hy(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Gy={[fa]:"LINEAR_TONE_MAPPING",[pa]:"REINHARD_TONE_MAPPING",[ma]:"CINEON_TONE_MAPPING",[tr]:"ACES_FILMIC_TONE_MAPPING",[xa]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[ga]:"CUSTOM_TONE_MAPPING"};function Vy(n,e,t,i,s,r){let o=new It(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new tt;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let d=new Jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,d),f=new _n(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,_=null,w=[],y=!1;this.setSize=function(E,b){o.setSize(E,b),a!==null&&a.setSize(E,b),l!==null&&l.setSize(E,b);for(let x=0;x<w.length;x++){let S=w[x];S.setSize&&S.setSize(E,b)}},this.setEffects=function(E){w=E,y=w.length>0&&w[0].isRenderPass===!0;let b=o.width,x=o.height;w.length>0&&a===null&&(a=new It(b,x,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new It(b,x,{type:kt,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ns(b,x),r===!0&&(c.format=os,c.type=nr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<w.length;P++){let C=w[P];C.setSize&&C.setSize(b,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,b){if(p||E.toneMapping===On&&w.length===0)return!1;if(_=b,b!==null){let x=b.width,S=b.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=On,!0},this.hasRenderPass=function(){return y},this.end=function(E,b){E.toneMapping=g,p=!0;let x=o,S=a;for(let P=0;P<w.length;P++){let C=w[P];C.enabled!==!1&&(C.render(E,S,x,b),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==E.outputColorSpace||v!==E.toneMapping){m=E.outputColorSpace,v=E.toneMapping,d.defines={},at.getTransfer(m)===Mt&&(d.defines.SRGB_TRANSFER="");let P=Gy[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(_),E.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var s0=new Ni,r0=new ns(1,1),o0=new na(1),a0=new Zo,l0=new Wl,c0=new ia,Up=[],Op=[],Bp=new Float32Array(16),zp=new Float32Array(9),Hp=new Float32Array(4);function lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function ai(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function li(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ih(n,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2fv(this.addr,e),li(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ai(t,e))return;n.uniform3fv(this.addr,e),li(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4fv(this.addr,e),li(t,e)}}function Yy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;Hp.set(i),n.uniformMatrix2fv(this.addr,!1,Hp),li(t,i)}}function Ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;zp.set(i),n.uniformMatrix3fv(this.addr,!1,zp),li(t,i)}}function Zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),li(t,e)}else{if(ai(t,i))return;Bp.set(i),n.uniformMatrix4fv(this.addr,!1,Bp),li(t,i)}}function jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2iv(this.addr,e),li(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;n.uniform3iv(this.addr,e),li(t,e)}}function e1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4iv(this.addr,e),li(t,e)}}function t1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2uiv(this.addr,e),li(t,e)}}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;n.uniform3uiv(this.addr,e),li(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4uiv(this.addr,e),li(t,e)}}function nh(n){return n.version===0&&(n.compareFunction=qu,n.needsUpdate=!0),n}function r1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(r0):r=s0,t.setTexture2D(e||r,s)}function o1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||l0,s)}function a1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(o0):r=c0,t.setTextureCube(e||r,s)}function l1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||a0,s)}function c1(n){switch(n){case 5126:return Wy;case 35664:return $y;case 35665:return qy;case 35666:return Xy;case 35674:return Yy;case 35675:return Ky;case 35676:return Zy;case 5124:case 35670:return jy;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return i1;case 36295:return n1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return l1}}function h1(n,e){n.uniform1fv(this.addr,e)}function u1(n,e){let t=lo(e,this.size,2);n.uniform2fv(this.addr,t)}function d1(n,e){let t=lo(e,this.size,3);n.uniform3fv(this.addr,t)}function f1(n,e){let t=lo(e,this.size,4);n.uniform4fv(this.addr,t)}function p1(n,e){let t=lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m1(n,e){let t=lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g1(n,e){let t=lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function x1(n,e){n.uniform1iv(this.addr,e)}function v1(n,e){n.uniform2iv(this.addr,e)}function y1(n,e){n.uniform3iv(this.addr,e)}function _1(n,e){n.uniform4iv(this.addr,e)}function b1(n,e){n.uniform1uiv(this.addr,e)}function M1(n,e){n.uniform2uiv(this.addr,e)}function S1(n,e){n.uniform3uiv(this.addr,e)}function w1(n,e){n.uniform4uiv(this.addr,e)}function E1(n,e,t){let i=this.cache,s=e.length,r=ih(t,s);ai(i,r)||(n.uniform1iv(this.addr,r),li(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nh(r0):o=s0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function T1(n,e,t){let i=this.cache,s=e.length,r=ih(t,s);ai(i,r)||(n.uniform1iv(this.addr,r),li(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||l0,r[o])}function A1(n,e,t){let i=this.cache,s=e.length,r=ih(t,s);ai(i,r)||(n.uniform1iv(this.addr,r),li(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nh(o0):o=c0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function R1(n,e,t){let i=this.cache,s=e.length,r=ih(t,s);ai(i,r)||(n.uniform1iv(this.addr,r),li(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||a0,r[o])}function C1(n){switch(n){case 5126:return h1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return x1;case 35667:case 35671:return v1;case 35668:case 35672:return y1;case 35669:case 35673:return _1;case 5125:return b1;case 36294:return M1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}var hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c1(t.type)}},ud=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C1(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ld=/(\w+)(\])?(\[|\.)?/g;function Gp(n,e){n.seq.push(e),n.map[e.id]=e}function P1(n,e,t){let i=n.name,s=i.length;for(ld.lastIndex=0;;){let r=ld.exec(i),o=ld.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gp(t,c===void 0?new hd(a,n,e):new ud(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new dd(a),Gp(t,d)),t=d}}}var oo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);P1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Vp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var I1=37297,L1=0;function F1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wp=new qe;function D1(n){at._getMatrix(Wp,at.workingColorSpace,n);let e=`mat3( ${Wp.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Xo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $p(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+F1(n.getShaderSource(e),a)}else return r}function N1(n,e){let t=D1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k1={[fa]:"Linear",[pa]:"Reinhard",[ma]:"Cineon",[tr]:"ACESFilmic",[xa]:"AgX",[va]:"Neutral",[ga]:"Custom"};function U1(n,e){let t=k1[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eh=new R;function O1(){at.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),e=eh.y.toFixed(4),t=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function z1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function H1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Aa(n){return n!==""}function qp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(n){return n.replace(G1,V1)}function V1(n,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fd(t)}var W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(n){return n.replace(W1,$1)}function $1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var q1={[Qs]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function X1(n){return q1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y1={[so]:"ENVMAP_MODE_REFRACTION"};function K1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z1={[ku]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};function j1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z1[n.combine]||"ENVMAP_BLENDING_NONE"}function J1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=X1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K1(t),d=j1(t),u=B1(t),f=z1(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Aa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(v=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Qe.tonemapping_pars_fragment:"",t.toneMapping!==On?U1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,N1("linearToOutputTexel",t.outputColorSpace),O1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),o=fd(o),o=qp(o,t),o=Xp(o,t),a=fd(a),a=qp(a,t),a=Xp(a,t),o=Yp(o),a=Yp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+o,w=g+p+a,y=Vp(s,s.VERTEX_SHADER,_),E=Vp(s,s.FRAGMENT_SHADER,w);s.attachShader(m,y),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(E)||"",D=F.trim(),G=k.trim(),W=B.trim(),U=!0,N=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,E);else{let L=$p(s,y,"vertex"),H=$p(s,E,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+L+`
`+H)}else D!==""?ze("WebGLProgram: Program Info Log:",D):(G===""||W==="")&&(N=!1);N&&(C.diagnostics={runnable:U,programLog:D,vertexShader:{log:G,prefix:v},fragmentShader:{log:W,prefix:p}})}s.deleteShader(y),s.deleteShader(E),x=new oo(s,m),S=H1(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,I1)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var Q1=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new md(e),t.set(e,i)),i}},md=class{constructor(e){this.id=Q1++,this.code=e,this.usedTimes=0}};function e_(n){return n===Rs||n===wa||n===Ea}function t_(n,e,t,i,s,r){let o=new jo,a=new pd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,P,C,F,k){let B=C.fog,D=F.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||G,W),N=u[x.type],L=i.precision;x.precision!==null&&(L=i.getMaxPrecision(x.precision),L!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=H!==void 0?H.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let re,K,J,oe;if(N){let Me=Hn[N];re=Me.vertexShader,K=Me.fragmentShader}else{re=x.vertexShader,K=x.fragmentShader;let Me=a.getVertexShaderStage(x),Rt=a.getFragmentShaderStage(x);a.update(x,Me,Rt),J=Me.id,oe=Rt.id}let be=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Fe=F.isInstancedMesh===!0,je=F.isBatchedMesh===!0,Ae=!!x.map,Be=!!x.matcap,lt=!!U,Je=lt&&U.isPMREMTexture===!0,mt=!!x.aoMap,bt=!!x.lightMap,ni=!!x.bumpMap&&x.wireframe===!1,xt=!!x.normalMap,Yt=!!x.displacementMap,zt=!!x.emissiveMap,hi=!!x.metalnessMap,ct=!!x.roughnessMap,Ct=x.anisotropy>0,V=x.clearcoat>0,Si=x.diffuseRoughness>0,Ft=x.dispersion>0,At=x.retroreflectivity>0,fe=x.iridescence>0,si=x.sheen>0,Ge=x.transmission>0,Xe=Ct&&!!x.anisotropyMap,I=V&&!!x.clearcoatMap,T=V&&!!x.clearcoatNormalMap,X=V&&!!x.clearcoatRoughnessMap,le=Si&&!!x.diffuseRoughnessMap,se=fe&&!!x.iridescenceMap,ue=fe&&!!x.iridescenceThicknessMap,xe=si&&!!x.sheenColorMap,ee=si&&!!x.sheenRoughnessMap,te=!!x.specularMap,pe=!!x.specularColorMap,O=!!x.specularIntensityMap,ne=Ge&&!!x.transmissionMap,Q=Ge&&!!x.thicknessMap,me=!!x.gradientMap,he=!!x.alphaMap,de=x.alphaTest>0,Ne=!!x.alphaHash,st=!!x.extensions,ce=On;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ue=Je?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,it={shaderID:N,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:K,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:je,batchingColor:je&&F._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&F.instanceColor!==null,instancingMorph:Fe&&F.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:Be,envMap:lt,envMapMode:lt&&U.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ue.length-1:null,envMapSize:Je?Ue[0].width:null,aoMap:mt,lightMap:bt,bumpMap:ni,normalMap:xt,displacementMap:Yt,emissiveMap:zt,normalMapObjectSpace:xt&&x.normalMapType===vp,normalMapTangentSpace:xt&&x.normalMapType===jc,packedNormalMap:xt&&x.normalMapType===jc&&e_(x.normalMap.format),metalnessMap:hi,roughnessMap:ct,anisotropy:Ct,anisotropyMap:Xe,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Si,diffuseRoughnessMap:le,dispersion:Ft,retroreflection:At,iridescence:fe,iridescenceMap:se,iridescenceThicknessMap:ue,sheen:si,sheenColorMap:xe,sheenRoughnessMap:ee,specularMap:te,specularColorMap:pe,specularIntensityMap:O,transmission:Ge,transmissionMap:ne,thicknessMap:Q,gradientMap:me,opaque:x.transparent===!1&&x.blending===io&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Ne,combine:x.combine,mapUv:Ae&&f(x.map.channel),aoMapUv:mt&&f(x.aoMap.channel),lightMapUv:bt&&f(x.lightMap.channel),bumpMapUv:ni&&f(x.bumpMap.channel),normalMapUv:xt&&f(x.normalMap.channel),displacementMapUv:Yt&&f(x.displacementMap.channel),emissiveMapUv:zt&&f(x.emissiveMap.channel),metalnessMapUv:hi&&f(x.metalnessMap.channel),roughnessMapUv:ct&&f(x.roughnessMap.channel),anisotropyMapUv:Xe&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:pe&&f(x.specularColorMap.channel),specularIntensityMapUv:O&&f(x.specularIntensityMap.channel),transmissionMapUv:ne&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:he&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xt||Ct),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Ae||he),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jt,flipSided:x.side===_i,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:st&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&x.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=u[x.type],P;if(S){let C=Hn[S];P=Mn.clone(C.uniforms)}else P=x.uniforms;return P}function w(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new J1(n,S,x,s),c.push(P),h.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:b}}function i_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function n_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,v,p,g){let _=n[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},n[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=g),e++,_}function l(u,f,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);let w=a(u,f,m,v,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(u,f,m,v,p,g){let _=a(u,f,m,v,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||n_),i.length>1&&i.sort(f||Zp),s.length>1&&s.sort(f||Zp)}function d(){for(let u=e,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function s_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new jp,n.set(i,[o])):s>=r.length?(o=new jp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function r_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new we};break;case"SpotLight":t={position:new R,direction:new R,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function o_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var a_=0;function l_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function c_(n){let e=new r_,t=o_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,r=new Ye,o=new Ye;function a(c){let h=0,d=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,_=0,w=0,y=0,E=0,b=0,x=0,S=0,P=0,C=0;c.sort(l_);for(let k=0,B=c.length;k<B;k++){let D=c[k],G=D.color,W=D.intensity,U=D.distance,N=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Rs?N=D.shadow.map.texture:N=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*W,d+=G.g*W,u+=G.b*W;else if(D.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(D.sh.coefficients[L],W);C++}else if(D.isSunLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=N;let j=H.getViewportCount();for(let re=0;re<j;re++)i.sunShadowMatrix[v+re]=H.getMatrix(re),i.sunShadowCascade[v+re]=H._cascadeData[re];v+=j,m++}i.sun[f]=L,f++}else if(D.isDirectionalLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=D.shadow.matrix,E++}i.directional[p]=L,p++}else if(D.isSpotLight){let L=e.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(G).multiplyScalar(W),L.distance=U,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,i.spot[_]=L;let H=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,H.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[_]=H.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=N,x++}_++}else if(D.isRectAreaLight){let L=e.get(D);L.color.copy(G).multiplyScalar(W),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=L,w++}else if(D.isPointLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){let H=D.shadow,$=t.get(D);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=L,g++}else if(D.isHemisphereLight){let L=e.get(D);L.skyColor.copy(D.color).multiplyScalar(W),L.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[y]=L,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let F=i.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==w||F.hemiLength!==y||F.numSunShadows!==m||F.numDirectionalShadows!==E||F.numPointShadows!==b||F.numSpotShadows!==x||F.numSpotMaps!==S||F.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,F.sunLength=f,F.directionalLength=p,F.pointLength=g,F.spotLength=_,F.rectAreaLength=w,F.hemiLength=y,F.numSunShadows=m,F.numDirectionalShadows=E,F.numPointShadows=b,F.numSpotShadows=x,F.numSpotMaps=S,F.numLightProbes=C,i.version=a_++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(y.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Jp(n){let e=new c_(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function h_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Jp(n),e.set(s,[a])):r>=o.length?(a=new Jp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,f_=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],p_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Qp=new Ye,Ta=new R,cd=new R;function m_(n,e,t){let i=new bs,s=new _e,r=new _e,o=new ft,a=new Zl,l=new jl,c={},h=t.maxTextureSize,d={[Ts]:_i,[_i]:Ts,[Jt]:Jt},u=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new tt;m.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let g=this.type;this.render=function(b,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===jf&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),k=n.state;k.setBlending(rs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=b.length;D<G;D++){let W=b[D],U=W.shadow;if(U===void 0){ze("WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let N=U.getFrameExtents();s.multiply(N),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,U.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=L,U.map===null||B===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===to){if(W.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new It(s.x,s.y,{format:Rs,type:kt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),U.map.texture.name=W.name+".shadowMap",U.map.depthTexture=new ns(s.x,s.y,sn),U.map.depthTexture.name=W.name+".shadowMapDepth",U.map.depthTexture.format=ts,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pi,U.map.depthTexture.magFilter=pi}else W.isPointLight?(U.map=new Ra(s.x),U.map.depthTexture=new na(s.x,bn)):(U.map=new It(s.x,s.y),U.map.depthTexture=new ns(s.x,s.y,bn)),U.map.depthTexture.name=W.name+".shadowMap",U.map.depthTexture.format=ts,this.type===Qs?(U.map.depthTexture.compareFunction=L?$u:Wu,U.map.depthTexture.minFilter=Nt,U.map.depthTexture.magFilter=Nt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pi,U.map.depthTexture.magFilter=pi);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let H=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();W.isPointLight!==!0&&U.updateMatrices(W,S);let $=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let j=0;j<H;j++){let re=U.getCamera(j);if(W.isPointLight){let K=U.camera,J=U.matrix,oe=W.distance||K.far;oe!==K.far&&(K.far=oe,K.updateProjectionMatrix()),Ta.setFromMatrixPosition(W.matrixWorld),K.position.copy(Ta),cd.copy(K.position),cd.add(f_[j]),K.up.copy(p_[j]),K.lookAt(cd),K.updateMatrixWorld(),J.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Qp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Qp,K.coordinateSystem,K.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,j),n.clear();else{j===0&&(n.setRenderTarget(U.map),n.clear());let K=U.getViewport(j);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),k.viewport(o)}i=U.getFrustum(j),y(x,S,re,W,$,this.type)}U.isPointLightShadow!==!0&&this.type===to&&_(U,S),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(P,C,F)};function _(b,x){let S=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new It(s.x,s.y,{format:Rs,type:kt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,S,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,S,f,v,null)}function w(b,x,S,P){let C=null,F=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=C.uuid,B=x.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let G=D[B];G===void 0&&(G=C.clone(),D[B]=G,x.addEventListener("dispose",E)),C=G}if(C.visible=x.visible,C.wireframe=x.wireframe,P===to?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=S}return C}function y(b,x,S,P,C,F){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===to)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let D=e.update(b),G=b.material;if(Array.isArray(G)){let W=D.groups;for(let U=0,N=W.length;U<N;U++){let L=W[U],H=G[L.materialIndex];if(H&&H.visible){let $=w(b,H,P,F);b.onBeforeShadow(n,b,x,S,D,$,L),n.renderBufferDirect(S,null,D,$,b,L),b.onAfterShadow(n,b,x,S,D,$,L)}}}else if(G.visible){let W=w(b,G,P,F);b.onBeforeShadow(n,b,x,S,D,W,null),n.renderBufferDirect(S,null,D,W,b,null),b.onAfterShadow(n,b,x,S,D,W,null)}}let B=b.children;for(let D=0,G=B.length;D<G;D++)y(B[D],x,S,P,C,F)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function g_(n,e){function t(){let O=!1,ne=new ft,Q=null,me=new ft(0,0,0,0);return{setMask:function(he){Q!==he&&!O&&(n.colorMask(he,he,he,he),Q=he)},setLocked:function(he){O=he},setClear:function(he,de,Ne,st,ce){ce===!0&&(he*=st,de*=st,Ne*=st),ne.set(he,de,Ne,st),me.equals(ne)===!1&&(n.clearColor(he,de,Ne,st),me.copy(ne))},reset:function(){O=!1,Q=null,me.set(-1,0,0,0)}}}function i(){let O=!1,ne=!1,Q=null,me=null,he=null;return{setReversed:function(de){if(ne!==de){let Ne=e.get("EXT_clip_control");de?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ne=de;let st=he;he=null,this.setClear(st)}},getReversed:function(){return ne},setTest:function(de){de?ae(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(de){Q!==de&&!O&&(n.depthMask(de),Q=de)},setFunc:function(de){if(ne&&(de=Rp[de]),me!==de){switch(de){case Fl:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case kl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=de}},setLocked:function(de){O=de},setClear:function(de){he!==de&&(he=de,ne&&(de=1-de),n.clearDepth(de))},reset:function(){O=!1,Q=null,me=null,he=null,ne=!1}}}function s(){let O=!1,ne=null,Q=null,me=null,he=null,de=null,Ne=null,st=null,ce=null;return{setTest:function(Ue){O||(Ue?ae(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Ue){ne!==Ue&&!O&&(n.stencilMask(Ue),ne=Ue)},setFunc:function(Ue,it,Me){(Q!==Ue||me!==it||he!==Me)&&(n.stencilFunc(Ue,it,Me),Q=Ue,me=it,he=Me)},setOp:function(Ue,it,Me){(de!==Ue||Ne!==it||st!==Me)&&(n.stencilOp(Ue,it,Me),de=Ue,Ne=it,st=Me)},setLocked:function(Ue){O=Ue},setClear:function(Ue){ce!==Ue&&(n.clearStencil(Ue),ce=Ue)},reset:function(){O=!1,ne=null,Q=null,me=null,he=null,de=null,Ne=null,st=null,ce=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,w=null,y=null,E=null,b=null,x=null,S=new we(0,0,0),P=0,C=!1,F=null,k=null,B=null,D=null,G=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,N=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=N>=1):L.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=N>=2);let H=null,$={},j=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),K=new ft().fromArray(j),J=new ft().fromArray(re);function oe(O,ne,Q,me){let he=new Uint8Array(4),de=n.createTexture();n.bindTexture(O,de),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<Q;Ne++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ne+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return de}let be={};be[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Gr),ni(!1),xt(Lu),ae(n.CULL_FACE),mt(rs);function ae(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Fe(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function je(O,ne){return u[O]!==ne?(n.bindFramebuffer(O,ne),u[O]=ne,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ae(O,ne){let Q=m,me=!1;if(O){Q=f.get(ne),Q===void 0&&(Q=[],f.set(ne,Q));let he=O.textures;if(Q.length!==he.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ne=he.length;de<Ne;de++)Q[de]=n.COLOR_ATTACHMENT0+de;Q.length=he.length,me=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,me=!0);me&&n.drawBuffers(Q)}function Be(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let lt={[er]:n.FUNC_ADD,[Jf]:n.FUNC_SUBTRACT,[Qf]:n.FUNC_REVERSE_SUBTRACT};lt[ep]=n.MIN,lt[tp]=n.MAX;let Je={[ip]:n.ZERO,[da]:n.ONE,[np]:n.SRC_COLOR,[Nu]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[ap]:n.DST_COLOR,[rp]:n.DST_ALPHA,[sp]:n.ONE_MINUS_SRC_COLOR,[no]:n.ONE_MINUS_SRC_ALPHA,[lp]:n.ONE_MINUS_DST_COLOR,[op]:n.ONE_MINUS_DST_ALPHA,[hp]:n.CONSTANT_COLOR,[up]:n.ONE_MINUS_CONSTANT_COLOR,[dp]:n.CONSTANT_ALPHA,[fp]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(O,ne,Q,me,he,de,Ne,st,ce,Ue){if(O===rs){p===!0&&(Fe(n.BLEND),p=!1);return}if(p===!1&&(ae(n.BLEND),p=!0),O!==uc){if(O!==g||Ue!==C){if((_!==er||E!==er)&&(n.blendEquation(n.FUNC_ADD),_=er,E=er),Ue)switch(O){case io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",O);break}else switch(O){case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",O);break}w=null,y=null,b=null,x=null,S.set(0,0,0),P=0,g=O,C=Ue}return}he=he||ne,de=de||Q,Ne=Ne||me,(ne!==_||he!==E)&&(n.blendEquationSeparate(lt[ne],lt[he]),_=ne,E=he),(Q!==w||me!==y||de!==b||Ne!==x)&&(n.blendFuncSeparate(Je[Q],Je[me],Je[de],Je[Ne]),w=Q,y=me,b=de,x=Ne),(st.equals(S)===!1||ce!==P)&&(n.blendColor(st.r,st.g,st.b,ce),S.copy(st),P=ce),g=O,C=!1}function bt(O,ne){O.side===Jt?Fe(n.CULL_FACE):ae(n.CULL_FACE);let Q=O.side===_i;ne&&(Q=!Q),ni(Q),O.blending===io&&O.transparent===!1?mt(rs):mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let me=O.stencilWrite;a.setTest(me),me&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),zt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ni(O){F!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),F=O)}function xt(O){O!==Kf?(ae(n.CULL_FACE),O!==k&&(O===Lu?n.cullFace(n.BACK):O===Zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),k=O}function Yt(O){O!==B&&(U&&n.lineWidth(O),B=O)}function zt(O,ne,Q){O?(ae(n.POLYGON_OFFSET_FILL),(D!==ne||G!==Q)&&(D=ne,G=Q,o.getReversed()&&(ne=-ne,Q=-Q),n.polygonOffset(ne,Q))):Fe(n.POLYGON_OFFSET_FILL)}function hi(O){O?ae(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function ct(O){O===void 0&&(O=n.TEXTURE0+W-1),H!==O&&(n.activeTexture(O),H=O)}function Ct(O,ne,Q){Q===void 0&&(H===null?Q=n.TEXTURE0+W-1:Q=H);let me=$[Q];me===void 0&&(me={type:void 0,texture:void 0},$[Q]=me),(me.type!==O||me.texture!==ne)&&(H!==Q&&(n.activeTexture(Q),H=Q),n.bindTexture(O,ne||be[O]),me.type=O,me.texture=ne)}function V(){let O=$[H];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Si(){try{n.compressedTexImage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function At(){try{n.texSubImage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function fe(){try{n.texSubImage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function si(){try{n.compressedTexSubImage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function Xe(){try{n.texStorage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function I(){try{n.texStorage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function T(){try{n.texImage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function X(){try{n.texImage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function le(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function se(O,ne){d[O]!==ne&&(n.pixelStorei(O,ne),d[O]=ne)}function ue(O){K.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function xe(O){J.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function ee(O,ne){let Q=c.get(ne);Q===void 0&&(Q=new WeakMap,c.set(ne,Q));let me=Q.get(O);me===void 0&&(me=n.getUniformBlockIndex(ne,O.name),n.uniformBlockBinding(ne,me,me),Q.set(O,me))}function te(O,ne,Q){let he=c.get(ne).get(O);l[he]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,Q),l[he]=Q)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,$={},u={},l={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,w=null,y=null,E=null,b=null,x=null,S=new we(0,0,0),P=0,C=!1,F=null,k=null,B=null,D=null,G=null,K.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Fe,bindFramebuffer:je,drawBuffers:Ae,useProgram:Be,setBlending:mt,setMaterial:bt,setFlipSided:ni,setCullFace:xt,setLineWidth:Yt,setPolygonOffset:zt,setScissorTest:hi,activeTexture:ct,bindTexture:Ct,unbindTexture:V,compressedTexImage2D:Si,compressedTexImage3D:Ft,texImage2D:T,texImage3D:X,pixelStorei:se,getParameter:le,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:Xe,texStorage3D:I,texSubImage2D:At,texSubImage3D:fe,compressedTexSubImage2D:si,compressedTexSubImage3D:Ge,scissor:ue,viewport:xe,reset:pe}}function x_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):Yo("canvas")}function _(I,T,X){let le=1,se=Xe(I);if((se.width>X||se.height>X)&&(le=X/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(le*se.width),xe=Math.floor(le*se.height);u===void 0&&(u=g(ue,xe));let ee=T?g(ue,xe):u;return ee.width=ue,ee.height=xe,ee.getContext("2d").drawImage(I,0,0,ue,xe),ze("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ue+"x"+xe+")."),ee}else return"data"in I&&ze("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function w(I){return I.generateMipmaps}function y(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,T,X,le,se,ue=!1){if(I!==null){if(n[I]!==void 0)return n[I];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8),X===n.UNSIGNED_SHORT&&xe&&(ee=xe.R16_EXT),X===n.SHORT&&xe&&(ee=xe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),T===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8),X===n.UNSIGNED_SHORT&&xe&&(ee=xe.RG16_EXT),X===n.SHORT&&xe&&(ee=xe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&xe&&(ee=xe.RGB16_EXT),X===n.SHORT&&xe&&(ee=xe.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){let te=ue?Xo:at.getTransfer(se);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=te===Mt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xe&&(ee=xe.RGBA16_EXT),X===n.SHORT&&xe&&(ee=xe.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(I,T){let X;return I?T===null||T===bn||T===nr?X=n.DEPTH24_STENCIL8:T===sn?X=n.DEPTH32F_STENCIL8:T===ro&&(X=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bn||T===nr?X=n.DEPTH_COMPONENT24:T===sn?X=n.DEPTH_COMPONENT32F:T===ro&&(X=n.DEPTH_COMPONENT16),X}function S(I,T){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==pi&&I.minFilter!==Nt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),v.register(I,T,T)}function C(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function F(I){B(I.target)}function k(I){D(I.target)}function B(I){I.removeEventListener("dispose",F),C(I),W(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function D(I){I.removeEventListener("dispose",k),C(I),N(I)}function G(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):B(T))}m.clear(),d.clear()}function W(I){let T=i.get(I);if(T.__webglInit===void 0)return;let X=I.source,le=f.get(X);if(le){let se=le[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&U(I),Object.keys(le).length===0&&f.delete(X)}i.remove(I)}function U(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let X=I.source,le=f.get(X);delete le[T.__cacheKey],o.memory.textures--}function N(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&B(X),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let ue=0;ue<T.__webglFramebuffer[se].length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[se][ue]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let le=I.textures;for(let se=0,ue=le.length;se<ue;se++){let xe=i.get(le[se]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(le[se])}i.remove(I)}let L=0;function H(){L=0}function $(){return L}function j(I){L=I}function re(){let I=L;return I>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function K(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function J(I,T){let X=i.get(I);if(I.isVideoTexture&&si(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let le=I.image;if(le===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(X,I,T);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function oe(I,T){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){bt(X,I,T);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function be(I,T){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){bt(X,I,T);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function ae(I,T){let X=i.get(I);if(I.version>0&&X.__version!==I.version){ni(X,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let Fe={[Fn]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},je={[pi]:n.NEAREST,[gp]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[Nt]:n.LINEAR,[pc]:n.LINEAR_MIPMAP_NEAREST,[nn]:n.LINEAR_MIPMAP_LINEAR},Ae={[_p]:n.NEVER,[qu]:n.ALWAYS,[bp]:n.LESS,[Wu]:n.LEQUAL,[Mp]:n.EQUAL,[$u]:n.GEQUAL,[Sp]:n.GREATER,[wp]:n.NOTEQUAL};function Be(I,T){if(T.type===sn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Nt||T.magFilter===pc||T.magFilter===ya||T.magFilter===nn||T.minFilter===Nt||T.minFilter===pc||T.minFilter===ya||T.minFilter===nn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Fe[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Fe[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Fe[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,je[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,je[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pi||T.minFilter!==ya&&T.minFilter!==nn||T.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function lt(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",F),P(T));let le=T.source,se=f.get(le);se===void 0&&(se={},f.set(le,se));let ue=K(T);if(ue!==I.__cacheKey){se[ue]===void 0&&(se[ue]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[ue].usedTimes++;let xe=se[I.__cacheKey];xe!==void 0&&(se[I.__cacheKey].usedTimes--,xe.usedTimes===0&&U(T)),I.__cacheKey=ue,I.__webglTexture=se[ue].texture}return X}function Je(I,T,X){return Math.floor(Math.floor(I/X)/T)}function mt(I,T,X,le){let ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,le,T.data);else{ue.sort((O,ne)=>O.start-ne.start);let xe=0;for(let O=1;O<ue.length;O++){let ne=ue[xe],Q=ue[O],me=ne.start+ne.count,he=Je(Q.start,T.width,4),de=Je(ne.start,T.width,4);Q.start<=me+1&&he===de&&Je(Q.start+Q.count-1,T.width,4)===he?ne.count=Math.max(ne.count,Q.start+Q.count-ne.start):(++xe,ue[xe]=Q)}ue.length=xe+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let O=0,ne=ue.length;O<ne;O++){let Q=ue[O],me=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),de=me%T.width,Ne=Math.floor(me/T.width),st=he,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,de,Ne,st,ce,X,le,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function bt(I,T,X){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);let se=lt(I,T),ue=T.source;t.bindTexture(le,I.__webglTexture,n.TEXTURE0+X);let xe=i.get(ue);if(ue.version!==xe.__version||se===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ce=at.getPrimaries(at.workingColorSpace),Ue=T.colorSpace===as?null:at.getPrimaries(T.colorSpace),it=T.colorSpace===as||ce===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let te=_(T.image,!1,s.maxTextureSize);te=Ge(T,te);let pe=r.convert(T.format,T.colorSpace),O=r.convert(T.type),ne=b(T.internalFormat,pe,O,T.normalized,T.colorSpace,T.isVideoTexture);Be(le,T);let Q,me=T.mipmaps,he=T.isVideoTexture!==!0,de=xe.__version===void 0||se===!0,Ne=ue.dataReady,st=S(T,te);if(T.isDepthTexture)ne=x(T.format===os,T.type),de&&(he?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,pe,O,null));else if(T.isDataTexture)if(me.length>0){he&&de&&t.texStorage2D(n.TEXTURE_2D,st,ne,me[0].width,me[0].height);for(let ce=0,Ue=me.length;ce<Ue;ce++)Q=me[ce],he?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,pe,O,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,pe,O,Q.data);T.generateMipmaps=!1}else he?(de&&t.texStorage2D(n.TEXTURE_2D,st,ne,te.width,te.height),Ne&&mt(T,te,pe,O)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,pe,O,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,ne,me[0].width,me[0].height,te.depth);for(let ce=0,Ue=me.length;ce<Ue;ce++)if(Q=me[ce],T.format!==qi)if(pe!==null)if(he){if(Ne)if(T.layerUpdates.size>0){let it=id(Q.width,Q.height,T.format,T.type);for(let Me of T.layerUpdates){let Rt=Q.data.subarray(Me*it/Q.data.BYTES_PER_ELEMENT,(Me+1)*it/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Q.width,Q.height,1,pe,Rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,pe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,Q.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,pe,O,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,pe,O,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{he&&de&&t.texStorage2D(n.TEXTURE_2D,st,ne,me[0].width,me[0].height);for(let ce=0,Ue=me.length;ce<Ue;ce++)Q=me[ce],T.format!==qi?pe!==null?he?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,pe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,Q.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,pe,O,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,pe,O,Q.data)}else if(T.isDataArrayTexture)if(he){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,ne,te.width,te.height,te.depth),Ne)if(T.layerUpdates.size>0){let ce=id(te.width,te.height,T.format,T.type);for(let Ue of T.layerUpdates){let it=te.data.subarray(Ue*ce/te.data.BYTES_PER_ELEMENT,(Ue+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,te.width,te.height,1,pe,O,it)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,O,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,pe,O,te.data);else if(T.isData3DTexture)he?(de&&t.texStorage3D(n.TEXTURE_3D,st,ne,te.width,te.height,te.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,O,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,pe,O,te.data);else if(T.isFramebufferTexture){if(de)if(he)t.texStorage2D(n.TEXTURE_2D,st,ne,te.width,te.height);else{let ce=te.width,Ue=te.height;for(let it=0;it<st;it++)t.texImage2D(n.TEXTURE_2D,it,ne,ce,Ue,0,pe,O,null),ce>>=1,Ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),te.parentNode!==ce){ce.appendChild(te),d.add(T),ce.onpaint=Ue=>{let it=Ue.changedElements;for(let Me of d)it.includes(Me.image)&&(Me.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let it=n.RGBA,Me=n.RGBA,Rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,it,Me,Rt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&de){let ce=Xe(me[0]);t.texStorage2D(n.TEXTURE_2D,st,ne,ce.width,ce.height)}for(let ce=0,Ue=me.length;ce<Ue;ce++)Q=me[ce],he?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,pe,O,Q):t.texImage2D(n.TEXTURE_2D,ce,ne,pe,O,Q);T.generateMipmaps=!1}else if(he){if(de){let ce=Xe(te);t.texStorage2D(n.TEXTURE_2D,st,ne,ce.width,ce.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,O,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,pe,O,te);w(T)&&T.mipmapsAutoUpdate===!0&&y(le),xe.__version=ue.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ni(I,T,X){if(T.image.length!==6)return;let le=lt(I,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+X);let ue=i.get(se);if(se.version!==ue.__version||le===!0){t.activeTexture(n.TEXTURE0+X);let xe=at.getPrimaries(at.workingColorSpace),ee=T.colorSpace===as?null:at.getPrimaries(T.colorSpace),te=T.colorSpace===as||xe===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let pe=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let Me=0;Me<6;Me++)!pe&&!O?ne[Me]=_(T.image[Me],!0,s.maxCubemapSize):ne[Me]=O?T.image[Me].image:T.image[Me],ne[Me]=Ge(T,ne[Me]);let Q=ne[0],me=r.convert(T.format,T.colorSpace),he=r.convert(T.type),de=b(T.internalFormat,me,he,T.normalized,T.colorSpace),Ne=T.isVideoTexture!==!0,st=ue.__version===void 0||le===!0,ce=se.dataReady,Ue=S(T,Q);Be(n.TEXTURE_CUBE_MAP,T);let it;if(T.isDepthTexture){if(de=x(T.format===os,T.type),st)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,Q.width,Q.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,Q.width,Q.height,0,me,he,null)}else if(pe){Ne&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,de,Q.width,Q.height);for(let Me=0;Me<6;Me++){it=ne[Me].mipmaps;for(let Rt=0;Rt<it.length;Rt++){let ui=it[Rt];T.format!==qi?me!==null?Ne?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Rt,0,0,ui.width,ui.height,me,ui.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Rt,de,ui.width,ui.height,0,ui.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Rt,0,0,ui.width,ui.height,me,he,ui.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Rt,de,ui.width,ui.height,0,me,he,ui.data)}}}else{if(it=T.mipmaps,Ne&&st){it.length>0&&Ue++;let Me=Xe(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,de,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(O){Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ne[Me].width,ne[Me].height,me,he,ne[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,ne[Me].width,ne[Me].height,0,me,he,ne[Me].data);for(let Rt=0;Rt<it.length;Rt++){let fs=it[Rt].image[Me].image;Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Rt+1,0,0,fs.width,fs.height,me,he,fs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Rt+1,de,fs.width,fs.height,0,me,he,fs.data)}}else{Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,me,he,ne[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,me,he,ne[Me]);for(let Rt=0;Rt<it.length;Rt++){let ui=it[Rt];Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Rt+1,0,0,me,he,ui.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Rt+1,de,me,he,ui.image[Me])}}}w(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ue.__version=se.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function xt(I,T,X,le,se,ue){let xe=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),te=b(X.internalFormat,xe,ee,X.normalized,X.colorSpace),pe=i.get(T),O=i.get(X);if(O.__renderTarget=T,!pe.__hasExternalTextures){let ne=Math.max(1,T.width>>ue),Q=Math.max(1,T.height>>ue);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ue,te,ne,Q,T.depth,0,xe,ee,null):t.texImage2D(se,ue,te,ne,Q,0,xe,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,se,O.__webglTexture,0,At(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,se,O.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(I,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let le=T.depthTexture,se=le&&le.isDepthTexture?le.type:null,ue=x(T.stencilBuffer,se),xe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(T),ue,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(T),ue,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ue,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,I)}else{let le=T.textures;for(let se=0;se<le.length;se++){let ue=le[se],xe=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),te=b(ue.internalFormat,xe,ee,ue.normalized,ue.colorSpace);fe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(T),te,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(T),te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(I,T,X){let le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(T.depthTexture);se.__renderTarget=T;let ue=le?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||ue.width!==T.width||ue.height!==T.height)&&(ue.width=T.width,ue.height=T.height,T.depthTexture.needsUpdate=!0),le?ae(T.depthTexture,0):J(T.depthTexture,0);let xe=se.__webglTexture,ee=At(T),te=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pe=T.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ts)fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,te,xe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,pe,te,xe,0);else if(T.depthTexture.format===os)fe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,te,xe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,pe,te,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hi(I){let T=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=le}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)zt(T.__webglFramebuffer[le],I,le);else I.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],I,0):zt(T.__webglFramebuffer,I,0);else if(X){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=n.createRenderbuffer(),Yt(T.__webglDepthbuffer[le],I,!1);else{let se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Yt(T.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(I,T,X){let le=i.get(I);T!==void 0&&xt(le.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&hi(I)}function Ct(I){let T=I.texture,X=i.get(I),le=i.get(T);I.addEventListener("dispose",k),P(I);let se=I.textures,ue=I.isWebGLCubeRenderTarget===!0,xe=se.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,o.memory.textures++),ue){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let te=0;te<T.mipmaps.length;te++)X.__webglFramebuffer[ee][te]=n.createFramebuffer()}else X.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)X.__webglFramebuffer[ee]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ee=0,te=se.length;ee<te;ee++){let pe=i.get(se[ee]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let te=se[ee];X.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);let pe=r.convert(te.format,te.colorSpace),O=r.convert(te.type),ne=b(te.internalFormat,pe,O,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),Q=At(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ne,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Be(n.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)xt(X.__webglFramebuffer[ee][te],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else xt(X.__webglFramebuffer[ee],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);w(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ee=0,te=se.length;ee<te;ee++){let pe=se[ee],O=i.get(pe),ne=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,O.__webglTexture),Be(ne,pe),xt(X.__webglFramebuffer,I,pe,n.COLOR_ATTACHMENT0+ee,ne,0),w(pe)&&y(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),Be(ee,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)xt(X.__webglFramebuffer[te],I,T,n.COLOR_ATTACHMENT0,ee,te);else xt(X.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ee,0);w(T)?y(ee):T.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&hi(I)}function V(I){let T=I.textures;for(let X=0,le=T.length;X<le;X++){let se=T[X];if(w(se)&&se.mipmapsAutoUpdate===!0){let ue=E(I),xe=i.get(se).__webglTexture;t.bindTexture(ue,xe),y(ue),t.unbindTexture()}}}let Si=[];function Ft(I){if(I.samples>0){if(fe(I)===!1){let T=I.textures,X=I.width,le=I.height,se=n.COLOR_BUFFER_BIT,ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(I),ee=T.length>1;if(ee)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let O=i.get(T[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,X,le,0,0,X,le,se,n.NEAREST),l===!0&&(Si.length=0,Si.push(n.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Si.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let O=i.get(T[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function fe(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function si(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ge(I,T){let X=I.colorSpace,le=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==qo&&X!==as&&(at.getTransfer(X)===Mt?(le!==qi||se!==Ci)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",X)),T}function Xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=H,this.getTextureUnits=$,this.setTextureUnits=j,this.setTexture2D=J,this.setTexture2DArray=oe,this.setTexture3D=be,this.setTextureCube=ae,this.rebindTextures=ct,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=hi,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=fe,this.dispose=G}function v_(n,e){function t(i,s=as){let r,o=at.getTransfer(s);if(i===Ci)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ou)return n.BYTE;if(i===Bu)return n.SHORT;if(i===ro)return n.UNSIGNED_SHORT;if(i===mc)return n.INT;if(i===bn)return n.UNSIGNED_INT;if(i===sn)return n.FLOAT;if(i===kt)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===Vu)return n.RGB;if(i===qi)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===As)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===_a||i===ba||i===Ma||i===Sa)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===Mc||i===Sc||i===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===wa||i===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Tc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rc)return r.COMPRESSED_R11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return r.COMPRESSED_RG11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===Lc||i===Fc||i===Dc||i===Nc||i===kc||i===Uc||i===Oc||i===Bc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$c||i===qc||i===Xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$c)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yc||i===Kc||i===Ea||i===Zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pt({vertexShader:y_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends Dn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new gd,g={},_=t.getContextAttributes(),w=null,y=null,E=[],b=[],x=new _e,S=null,P=null,C=new gi;C.viewport=new ft;let F=new gi;F.viewport=new ft;let k=[C,F],B=new cc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=E[K];return J===void 0&&(J=new Xr,E[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=E[K];return J===void 0&&(J=new Xr,E[K]=J),J.getGripSpace()},this.getHand=function(K){let J=E[K];return J===void 0&&(J=new Xr,E[K]=J),J.getHandSpace()};function W(K){let J=b.indexOf(K.inputSource);if(J===-1)return;let oe=E[J];oe!==void 0&&(oe.update(K.inputSource,K.frame,c||o),oe.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",N);for(let K=0;K<E.length;K++){let J=b[K];J!==null&&(b[K]=null,E[K].disconnect(J))}D=null,G=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(w),f=null,u=null,d=null,s=null,y=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",U),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,be=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?os:ts,be=_.stencil?nr:bn);let Fe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new It(u.textureWidth,u.textureHeight,{format:qi,type:Ci,depthTexture:new ns(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new It(f.framebufferWidth,f.framebufferHeight,{format:qi,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(K){for(let J=0;J<K.removed.length;J++){let oe=K.removed[J],be=b.indexOf(oe);be>=0&&(b[be]=null,E[be].disconnect(oe))}for(let J=0;J<K.added.length;J++){let oe=K.added[J],be=b.indexOf(oe);if(be===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=b.length){b.push(oe),be=Fe;break}else if(b[Fe]===null){b[Fe]=oe,be=Fe;break}if(be===-1)break}let ae=E[be];ae&&ae.connect(oe)}}function L(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,oe=K.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),B.near=F.near=C.near=J,B.far=F.far=C.far=oe,(D!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,G=B.far),B.layers.mask=K.layers.mask|6,C.layers.mask=B.layers.mask&-5,F.layers.mask=B.layers.mask&-3;let be=K.parent,ae=B.cameras;L(B,be);for(let Fe=0;Fe<ae.length;Fe++)L(ae[Fe],be);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),H(K,B,be)};function H(K,J,oe){oe===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(oe.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$r*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(K){return g[K]};let $=null;function j(K,J){if(h=J.getViewerPose(c||o),m=J,h!==null){let oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let be=!1;oe.length!==B.cameras.length&&(B.cameras.length=0,be=!0);for(let Ae=0;Ae<oe.length;Ae++){let Be=oe[Ae],lt=null;if(f!==null)lt=f.getViewport(Be);else{let mt=d.getViewSubImage(u,Be);lt=mt.viewport,Ae===0&&(e.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(y))}let Je=k[Ae];Je===void 0&&(Je=new gi,Je.layers.enable(Ae),Je.viewport=new ft,k[Ae]=Je),Je.matrix.fromArray(Be.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Be.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(lt.x,lt.y,lt.width,lt.height),Ae===0&&(B.matrix.copy(Je.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),be===!0&&B.cameras.push(Je)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Ae=d.getDepthInformation(oe[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,s.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Ae=0;Ae<oe.length;Ae++){let Be=oe[Ae].camera;if(Be){let lt=g[Be];lt||(lt=new sa,g[Be]=lt);let Je=d.getCameraImage(Be);lt.sourceTexture=Je}}}}for(let oe=0;oe<E.length;oe++){let be=b[oe],ae=E[oe];be!==null&&ae!==void 0&&ae.update(be,J,c||o)}$&&$(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}let re=new e0;re.setAnimationLoop(j),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},b_=new Ye,h0=new qe;h0.set(-1,0,0,0,1,0,0,0,1);function M_(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Qu(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===_i&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===_i&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),w=_.envMap,y=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(h0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_i&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S_(n,e,t,i){let s={},r={};function o(_,w){let y=w.program;i.uniformBlockBinding(_,y,s[_.id])}function a(_,w){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let E=w.program;i.updateUBOMapping(_,E);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let w=n.createBuffer(),y=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],b,P,E);else h(S,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,y,E){if(u(_,w,y,E)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let C=x[P],F=v(C,!0);d(C,_.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function d(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function u(_,w,y,E){let b=_.value,x=w+"_"+y;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let S=E[x],P=!1;for(let C=0;C<b.length;C++)f(b[C],S,C)===!0&&(P=!0);return P}return f(b,E,x)}function f(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let E=w[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){let w=_.uniforms,y=0,E=16;for(let x=0,S=w.length;x<S;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,F=P.length;C<F;C++){let k=P[C],B=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(w[x])||Array.isArray(k.value),G=y;for(let U=0,N=B.length;U<N;U++){let L=B[U],H=v(L,D),$=y%E,j=$%H.boundary,re=$+j;y+=j,re!==0&&E-re<H.storage&&(y+=E-re),U===0&&(G=y),y+=H.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((y-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let b=y%E;return b>0&&(y+=E-b),_.__size=y,_.__cache={},this}function v(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let w=_.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var w_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function E_(){return zn===null&&(zn=new xn(w_,16,16,Rs,kt),zn.name="DFG_LUT",zn.minFilter=Nt,zn.magFilter=Nt,zn.wrapS=Qi,zn.wrapT=Qi,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var th=class{constructor(e={}){let{canvas:t=Ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ci}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=f,p=new Set([_c,yc,vc]),g=new Set([Ci,bn,ro,nr,gc,xc]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,b=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,k=null,B=null,D=null,G=null;this._outputColorSpace=ri;let W=0,U=0,N=null,L=-1,H=null,$=new ft,j=new ft,re=null,K=new we(0),J=0,oe=t.width,be=t.height,ae=1,Fe=null,je=null,Ae=new ft(0,0,oe,be),Be=new ft(0,0,oe,be),lt=!1,Je=new bs,mt=new $l,bt=!1,ni=!1,xt=new Ye,Yt=new R,zt=new ft,hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Ct(){return N===null?ae:1}let V=i;function Si(A,z){return t.getContext(A,z)}let Ft,At,fe,si,Ge,Xe,I,T,X,le,se,ue,xe,ee,te,pe,O,ne,Q,me,he,de,Ne;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Me,!1),V===null){let z="webgl2";if(V=Si(z,A),V===null)throw Si(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),$e("WebGLRenderer: "+A.message),A}function st(){Ft=new ky(V),Ft.init(),he=new v_(V,Ft),At=new Ey(V,Ft,e,he),fe=new g_(V,Ft),At.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),B=V.createFramebuffer(),D=V.createFramebuffer(),G=V.createFramebuffer(),si=new By(V),Ge=new i_,Xe=new x_(V,Ft,fe,Ge,At,he,si),I=new Ny(C),T=new Hg(V),de=new Sy(V,T),X=new Uy(V,T,si,de),le=new Hy(V,X,T,de,si),ne=new zy(V,At,Xe),te=new Ty(Ge),se=new t_(C,I,Ft,At,de,te),ue=new M_(C,Ge),xe=new s_,ee=new h_(Ft),O=new My(C,I,fe,le,m,l),pe=new m_(C,le,At),Ne=new S_(V,si,At,fe),Q=new wy(V,Ft,si),me=new Oy(V,Ft,si),si.programs=se.programs,C.capabilities=At,C.extensions=Ft,C.properties=Ge,C.renderLists=xe,C.shadowMap=pe,C.state=fe,C.info=si}v!==Ci&&(P=new Vy(v,t.width,t.height,a,s,r));let ce=new xd(C,V);this.xr=ce,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A!==void 0&&(ae=A,this.setSize(oe,be,!1))},this.getSize=function(A){return A.set(oe,be)},this.setSize=function(A,z,Z=!0){if(ce.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=A,be=z,t.width=Math.floor(A*ae),t.height=Math.floor(z*ae),Z===!0&&(t.style.width=A+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(oe*ae,be*ae).floor()},this.setDrawingBufferSize=function(A,z,Z){oe=A,be=z,ae=Z,t.width=Math.floor(A*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(v===Ci){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(Ae)},this.setViewport=function(A,z,Z,q){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,z,Z,q),fe.viewport($.copy(Ae).multiplyScalar(Ct()).round())},this.getScissor=function(A){return A.copy(Be)},this.setScissor=function(A,z,Z,q){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,z,Z,q),fe.scissor(j.copy(Be).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){fe.setScissorTest(lt=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){je=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Z=!0){let q=0;if(A){let Y=!1;if(N!==null){let ve=N.texture.format;Y=p.has(ve)}if(Y){let ve=N.texture.type,Ce=g.has(ve),ge=O.getClearColor(),Te=O.getClearAlpha(),De=ge.r,Ze=ge.g,ht=ge.b;Ce?(_[0]=De,_[1]=Ze,_[2]=ht,_[3]=Te,V.clearBufferuiv(V.COLOR,0,_)):(w[0]=De,w[1]=Ze,w[2]=ht,w[3]=Te,V.clearBufferiv(V.COLOR,0,w))}else q|=V.COLOR_BUFFER_BIT}z&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),O.dispose(),xe.dispose(),ee.dispose(),Xe.dispose(),Ge.dispose(),I.dispose(),le.dispose(),X.dispose(),de.dispose(),Ne.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",of),ce.removeEventListener("sessionend",af),Gs.stop()};function Ue(A){A.preventDefault(),Ko("WebGLRenderer: Context Lost."),F=!0}function it(){Ko("WebGLRenderer: Context Restored."),F=!1;let A=si.autoReset,z=pe.enabled,Z=pe.autoUpdate,q=pe.needsUpdate,Y=pe.type;st(),si.autoReset=A,pe.enabled=z,pe.autoUpdate=Z,pe.needsUpdate=q,pe.type=Y}function Me(A){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Rt(A){let z=A.target;z.removeEventListener("dispose",Rt),ui(z)}function ui(A){fs(A),Ge.remove(A)}function fs(A){let z=Ge.get(A).programs;z!==void 0&&(z.forEach(function(Z){se.releaseProgram(Z)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Z,q,Y,ve){z===null&&(z=hi);let Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ge=Dm(A,z,Z,q,Y);fe.setMaterial(q,Ce);let Te=Z.index,De=1;if(q.wireframe===!0){if(Te=X.getWireframeAttribute(Z),Te===void 0)return;De=2}let Ze=Z.drawRange,ht=Z.attributes.position,Pe=Ze.start*De,ut=(Ze.start+Ze.count)*De;ve!==null&&(Pe=Math.max(Pe,ve.start*De),ut=Math.min(ut,(ve.start+ve.count)*De)),Te!==null?(Pe=Math.max(Pe,0),ut=Math.min(ut,Te.count)):ht!=null&&(Pe=Math.max(Pe,0),ut=Math.min(ut,ht.count));let Zt=ut-Pe;if(Zt<0||Zt===1/0)return;de.setup(Y,q,ge,Z,Te);let Dt,Pt=Q;if(Te!==null&&(Dt=T.get(Te),Pt=me,Pt.setIndex(Dt)),Y.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*Ct()),Pt.setMode(V.LINES)):Pt.setMode(V.TRIANGLES);else if(Y.isLine){let wi=q.linewidth;wi===void 0&&(wi=1),fe.setLineWidth(wi*Ct()),Y.isLineSegments?Pt.setMode(V.LINES):Y.isLineLoop?Pt.setMode(V.LINE_LOOP):Pt.setMode(V.LINE_STRIP)}else Y.isPoints?Pt.setMode(V.POINTS):Y.isSprite&&Pt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let wi=Y._multiDrawStarts,Ie=Y._multiDrawCounts,Fi=Y._multiDrawCount,St=Te?T.get(Te).bytesPerElement:1,Vs=Ge.get(q).currentProgram.getUniforms();for(let Ei=0;Ei<Fi;Ei++)Vs.setValue(V,"_gl_DrawID",Ei),Pt.render(wi[Ei]/St,Ie[Ei])}else if(Y.isInstancedMesh)Pt.renderInstances(Pe,Zt,Y.count);else if(Z.isInstancedBufferGeometry){let wi=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,wi);Pt.renderInstances(Pe,Zt,Ie)}else Pt.render(Pe,Zt)};function rf(A,z,Z,q){k!==null&&A.isNodeMaterial&&k.setObject(q,A),bt===!0&&te.setState(A,Z,!1),A.transparent===!0&&A.side===Jt&&A.forceSinglePass===!1?(A.side=_i,A.needsUpdate=!0,Lo(A,z,q),A.side=Ts,A.needsUpdate=!0,Lo(A,z,q),A.side=Jt):Lo(A,z,q)}this.compile=function(A,z,Z=null){Z===null&&(Z=A),k!==null&&k.renderStart(A,z,Z),b=ee.get(Z),b.init(z),S.push(b),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),A!==Z&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),ni=this.localClippingEnabled,bt=te.init(this.clippingPlanes,ni),bt===!0&&te.setGlobalState(this.clippingPlanes,z),k!==null&&pe.render(b.state.shadowsArray,Z,z);let q=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ve=Y.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let ge=ve[Ce];rf(ge,Z,z,Y),q.add(ge)}else rf(ve,Z,z,Y),q.add(ve)}),b=S.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(A,z,Z=null){let q=this.compile(A,z,Z);return new Promise(Y=>{function ve(){if(q.forEach(function(Ce){let Te=Ge.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&q.delete(Ce)}),q.size===0){Y(A);return}setTimeout(ve,10)}Ft.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let eu=null;function Lm(A){eu&&eu(A)}function of(){Gs.stop()}function af(){Gs.start()}let Gs=new e0;Gs.setAnimationLoop(Lm),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(A){eu=A,ce.setAnimationLoop(A),A===null?Gs.stop():Gs.start()},ce.addEventListener("sessionstart",of),ce.addEventListener("sessionend",af),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(A,z);let Z=ce.enabled===!0&&ce.isPresenting===!0,q=P!==null&&(N===null||Z)&&P.begin(C,N);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(z),z=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,N),b=ee.get(A,S.length),b.init(z),b.state.textureUnits=Xe.getTextureUnits(),S.push(b),xt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?mt.setFromArrayCamera(z):Je.setFromProjectionMatrix(xt,en,z.reversedDepth),ni=this.localClippingEnabled,bt=te.init(this.clippingPlanes,ni),E=xe.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&tu(Ce,z,-1/0,C.sortObjects)}tu(A,z,0,C.sortObjects),E.finish(),k!==null&&k.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(Fe,je),ct=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ct&&O.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),bt===!0&&te.beginShadows();let Y=b.state.shadowsArray;if(pe.render(Y,A,z),bt===!0&&te.endShadows(),(q&&P.hasRenderPass())===!1){let Ce=E.opaque,ge=E.transmissive;if(b.setupLights(),z.isArrayCamera){let Te=z.cameras;if(ge.length>0)for(let De=0,Ze=Te.length;De<Ze;De++){let ht=Te[De];cf(Ce,ge,A,ht)}ct&&O.render(A);for(let De=0,Ze=Te.length;De<Ze;De++){let ht=Te[De];lf(E,A,ht,ht.viewport)}}else ge.length>0&&cf(Ce,ge,A,z),ct&&O.render(A),lf(E,A,z)}N!==null&&U===0&&(Xe.updateMultisampleRenderTarget(N),Xe.updateRenderTargetMipmap(N)),q&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),de.resetDefaultState(),L=-1,H=null,S.pop(),S.length>0?(b=S[S.length-1],Xe.setTextureUnits(b.state.textureUnits),bt===!0&&te.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,k!==null&&k.renderEnd()};function tu(A,z,Z,q){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ce=z.isArrayCamera?mt:Je;if(!A.frustumCulled||A.intersectsFrustum(Ce)){q&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);let ge=le.update(A),Te=A.material;Te.visible&&E.push(A,ge,Te,Z,zt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ce=z.isArrayCamera?mt:Je;if(!A.frustumCulled||A.intersectsFrustum(Ce)){let ge=le.update(A),Te=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),zt.copy(ge.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(Te)){let De=ge.groups;for(let Ze=0,ht=De.length;Ze<ht;Ze++){let Pe=De[Ze],ut=Te[Pe.materialIndex];ut&&ut.visible&&E.push(A,ge,ut,Z,zt.z,Pe,z)}}else Te.visible&&E.push(A,ge,Te,Z,zt.z,null,z)}}}let ve=A.children;for(let Ce=0,ge=ve.length;Ce<ge;Ce++)tu(ve[Ce],z,Z,q)}function lf(A,z,Z,q){let{opaque:Y,transmissive:ve,transparent:Ce}=A;b.setupLightsView(Z),bt===!0&&te.setGlobalState(C.clippingPlanes,Z),q&&fe.viewport($.copy(q)),Y.length>0&&tl(Y,z,Z),ve.length>0&&tl(ve,z,Z),Ce.length>0&&tl(Ce,z,Z),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function cf(A,z,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Pe=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new It(1,1,{generateMipmaps:!0,type:Pe?kt:Ci,minFilter:nn,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ve=b.state.transmissionRenderTarget[q.id],Ce=q.viewport||$;ve.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),Te=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(K),J=C.getClearAlpha(),J<1&&C.setClearColor(16777215,.5),C.clear(),ct&&O.render(Z);let Ze=C.toneMapping;C.toneMapping=On;let ht=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),bt===!0&&te.setGlobalState(C.clippingPlanes,q),tl(A,Z,q),Xe.updateMultisampleRenderTarget(ve),Xe.updateRenderTargetMipmap(ve),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ut=0,Zt=z.length;ut<Zt;ut++){let Dt=z[ut],{object:Pt,geometry:wi,material:Ie,group:Fi}=Dt;if(Ie.side===Jt&&Pt.layers.test(q.layers)){let St=Ie.side;Ie.side=_i,Ie.needsUpdate=!0,hf(Pt,Z,q,wi,Ie,Fi),Ie.side=St,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(Xe.updateMultisampleRenderTarget(ve),Xe.updateRenderTargetMipmap(ve))}C.setRenderTarget(ge,Te,De),C.setClearColor(K,J),ht!==void 0&&(q.viewport=ht),C.toneMapping=Ze}function tl(A,z,Z){let q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,ve=A.length;Y<ve;Y++){let Ce=A[Y],{object:ge,geometry:Te,group:De}=Ce,Ze=Ce.material;Ze.allowOverride===!0&&q!==null&&(Ze=q),ge.layers.test(Z.layers)&&hf(ge,z,Z,Te,Ze,De)}}function hf(A,z,Z,q,Y,ve){k!==null&&Y.isNodeMaterial&&k.setObject(A,Y),A.onBeforeRender(C,z,Z,q,Y,ve),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(C,z,Z,q,A,ve),Y.transparent===!0&&Y.side===Jt&&Y.forceSinglePass===!1?(Y.side=_i,Y.needsUpdate=!0,C.renderBufferDirect(Z,z,q,Y,A,ve),Y.side=Ts,Y.needsUpdate=!0,C.renderBufferDirect(Z,z,q,Y,A,ve),Y.side=Jt):C.renderBufferDirect(Z,z,q,Y,A,ve),A.onAfterRender(C,z,Z,q,Y,ve)}function uf(A){let z=0;for(let Z of A)Z.texture!==null&&z++;return z}function Lo(A,z,Z){z.isScene!==!0&&(z=hi);let q=Ge.get(A),Y=b.state.lights,ve=b.state.shadowsArray,Ce=Y.state.version,ge=se.getParameters(A,Y.state,ve,z,Z,b.state.lightProbeGridArray),Te=se.getProgramCacheKey(ge),De=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=I.get(A.envMap||q.environment,Ze),q.envMapRotation=q.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",Rt),De=new Map,q.programs=De,q.programVariants=new Map);let ht=De.get(Te);if(ht!==void 0){if(q.currentProgram===ht&&q.lightsStateVersion===Ce)return ff(A,ge),ht}else ge.uniforms=se.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,Z,ge),A.onBeforeCompile(ge,C),ht=se.acquireProgram(ge,Te),De.set(Te,ht),q.uniforms=ge.uniforms;let Pe=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pe.clippingPlanes=te.uniform),ff(A,ge),q.needsLights=km(A),q.lightsStateVersion=Ce,q.needsLights&&(Pe.ambientLightColor.value=Y.state.ambient,Pe.lightProbe.value=Y.state.probe,Pe.sunLights.value=Y.state.sun,Pe.sunLightShadows.value=Y.state.sunShadow,Pe.directionalLights.value=Y.state.directional,Pe.directionalLightShadows.value=Y.state.directionalShadow,Pe.spotLights.value=Y.state.spot,Pe.spotLightShadows.value=Y.state.spotShadow,Pe.rectAreaLights.value=Y.state.rectArea,Pe.ltc_1.value=Y.state.rectAreaLTC1,Pe.ltc_2.value=Y.state.rectAreaLTC2,Pe.pointLights.value=Y.state.point,Pe.pointLightShadows.value=Y.state.pointShadow,Pe.hemisphereLights.value=Y.state.hemi,Pe.sunShadowMatrix.value=Y.state.sunShadowMatrix,Pe.sunShadowCascade.value=Y.state.sunShadowCascade,Pe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Pe.spotLightMatrix.value=Y.state.spotLightMatrix,Pe.spotLightMap.value=Y.state.spotLightMap,Pe.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=uf(b.state.lightProbeGridArray),q.currentProgram=ht,q.uniformsList=null,ht}function Fm(A,z,Z,q,Y){let ve=Ge.get(A),Ce=ve.currentProgram.id+","+q+","+Y,ge=ve.programVariants.get(Ce);return ge===void 0?(ge=Lo(A,z,Z),ve.programVariants.set(Ce,ge)):(ve.currentProgram=ge,ve.uniformsList=null,ve.outputColorSpace=q,ve.toneMapping=Y),ge}function df(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=oo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function ff(A,z){let Z=Ge.get(A);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Dm(A,z,Z,q,Y){z.isScene!==!0&&(z=hi),Xe.resetTextureUnits();let ve=z.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,ge=N===null?C.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:at.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,De=I.get(q.envMap||Ce,Te),Ze=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!Z.morphAttributes.position,ut=!!Z.morphAttributes.normal,Zt=!!Z.morphAttributes.color,Dt=On;q.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let Pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wi=Pt!==void 0?Pt.length:0,Ie=Ge.get(q),Fi=b.state.lights;if(bt===!0&&(ni===!0||A!==H)){let Ht=A===H&&q.id===L;te.setState(q,A,Ht)}let St=!1,Vs=!1;q.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Fi.state.version||Y.isBatchedMesh&&Ie.batching===!1||!Y.isBatchedMesh&&Ie.batching===!0||Y.isBatchedMesh&&Ie.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ie.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ie.instancing===!1||!Y.isInstancedMesh&&Ie.instancing===!0||Y.isSkinnedMesh&&Ie.skinning===!1||!Y.isSkinnedMesh&&Ie.skinning===!0||Y.isInstancedMesh&&Ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ie.instancingMorph===!1&&Y.morphTexture!==null||Ie.envMap!==De||q.fog===!0&&Ie.fog!==ve||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==ht||Ie.morphTargets!==Pe||Ie.morphNormals!==ut||Ie.morphColors!==Zt||Ie.morphTargetsCount!==wi||Ie.numLightProbeGrids!==uf(b.state.lightProbeGridArray)?St=!0:(Ie.outputColorSpace!==ge||Ie.toneMapping!==Dt)&&(Vs=!0):(St=!0,Ie.__version=q.version);let Ei=Ie.currentProgram;(St===!0||Vs===!0)&&(Ei=Vs===!0?Fm(q,z,Y,ge,Dt):Lo(q,z,Y),k&&q.isNodeMaterial&&k.onUpdateProgram(q,Ei,Ie));let il=!1,ps=!1,Ws=!1,vt=Ei.getUniforms(),mi=Ie.uniforms;if(fe.useProgram(Ei.program)&&(il=!0,ps=!0,Ws=!0),q.id!==L&&(L=q.id,ps=!0),il||H!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(V,"projectionMatrix",A.projectionMatrix),vt.setValue(V,"viewMatrix",A.matrixWorldInverse);let di=vt.map.cameraPosition;di!==void 0&&di.setValue(V,Yt.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&vt.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&vt.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,ps=!0,Ws=!0)}if(Ie.needsLights&&(Fi.state.sunShadowMap.length>0&&vt.setValue(V,"sunShadowMap",Fi.state.sunShadowMap,Xe),Fi.state.directionalShadowMap.length>0&&vt.setValue(V,"directionalShadowMap",Fi.state.directionalShadowMap,Xe),Fi.state.spotShadowMap.length>0&&vt.setValue(V,"spotShadowMap",Fi.state.spotShadowMap,Xe),Fi.state.pointShadowMap.length>0&&vt.setValue(V,"pointShadowMap",Fi.state.pointShadowMap,Xe)),Y.isSkinnedMesh){vt.setOptional(V,Y,"bindMatrix"),vt.setOptional(V,Y,"bindMatrixInverse");let Ht=Y.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),vt.setValue(V,"boneTexture",Ht.boneTexture,Xe))}Y.isBatchedMesh&&(vt.setOptional(V,Y,"batchingTexture"),vt.setValue(V,"batchingTexture",Y._matricesTexture,Xe),vt.setOptional(V,Y,"batchingIdTexture"),vt.setValue(V,"batchingIdTexture",Y._indirectTexture,Xe),vt.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&vt.setValue(V,"batchingColorTexture",Y._colorsTexture,Xe));let dn=Z.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ne.update(Y,Z,Ei),(ps||Ie.receiveShadow!==Y.receiveShadow)&&(Ie.receiveShadow=Y.receiveShadow,vt.setValue(V,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(mi.envMapIntensity.value=z.environmentIntensity),mi.dfgLUT!==void 0&&(mi.dfgLUT.value=E_()),ps){if(vt.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&Nm(mi,Ws),ve&&q.fog===!0&&ue.refreshFogUniforms(mi,ve),ue.refreshMaterialUniforms(mi,q,ae,be,b.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Ht=y,di=0;for(let qn of b.state.lightProbeGridArray)qn.texture!==null&&(Ht.textures[di]=qn.texture,Ht.min[di]=qn.boundingBox.min,Ht.max[di]=qn.boundingBox.max,Ht.resolution[di]=qn.resolution,di++);for(let qn in Ht)Ht[qn].length=di;mi.probesSH.value=Ht.textures,mi.probesMin.value=Ht.min,mi.probesMax.value=Ht.max,mi.probesResolution.value=Ht.resolution}oo.upload(V,df(Ie),mi,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(oo.upload(V,df(Ie),mi,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&vt.setValue(V,"center",Y.center),vt.setValue(V,"modelViewMatrix",Y.modelViewMatrix),vt.setValue(V,"normalMatrix",Y.normalMatrix),vt.setValue(V,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Ht=q.uniformsGroups;for(let di=0,qn=Ht.length;di<qn;di++){let mf=Ht[di];Ne.update(mf,Ei),Ne.bind(mf,Ei)}}return Ei}function Nm(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function km(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,z,Z){let q=Ge.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=z,Ge.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Z=Ge.get(A);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Z=0){N=A,W=z,U=Z;let q=null,Y=!1,ve=!1;if(A){let ge=Ge.get(A);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(V.FRAMEBUFFER,ge.__webglFramebuffer),$.copy(A.viewport),j.copy(A.scissor),re=A.scissorTest,fe.viewport($),fe.scissor(j),fe.setScissorTest(re),L=-1;return}else if(ge.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(ge.__hasExternalTextures)Xe.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ze=A.depthTexture;if(ge.__boundDepthTexture!==Ze){if(Ze!==null&&Ge.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ve=!0);let De=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[z])?q=De[z][Z]:q=De[z],Y=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?q=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?q=De[Z]:q=De,$.copy(A.viewport),j.copy(A.scissor),re=A.scissorTest}else $.copy(Ae).multiplyScalar(ae).floor(),j.copy(Be).multiplyScalar(ae).floor(),re=lt;if(Z!==0&&(q=B),fe.bindFramebuffer(V.FRAMEBUFFER,q)&&fe.drawBuffers(A,q),fe.viewport($),fe.scissor(j),fe.setScissorTest(re),Y){let ge=Ge.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,ge.__webglTexture,Z)}else if(ve){let ge=z;for(let Te=0;Te<A.textures.length;Te++){let De=Ge.get(A.textures[Te]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Te,De.__webglTexture,Z,ge)}}else if(A!==null&&Z!==0){let ge=Ge.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,Z)}L=-1};function pf(A){let z=Ge.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=At.textureFormatReadable(A.format),z.__typeReadable=At.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Z,q,Y,ve,Ce,ge=0){if(!(A&&A.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce],Array.isArray(Te)&&(Te=Te[0])),Te){fe.bindFramebuffer(V.FRAMEBUFFER,Te);try{let De=A.textures[ge],Ze=De.format,ht=De.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let Pe=pf(De);if(Pe.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-q&&Z>=0&&Z<=A.height-Y&&V.readPixels(z,Z,q,Y,he.convert(Ze),he.convert(ht),ve)}finally{let De=N!==null?Ge.get(N).__webglFramebuffer:null;fe.bindFramebuffer(V.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,z,Z,q,Y,ve,Ce,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce],Array.isArray(Te)&&(Te=Te[0])),Te)if(z>=0&&z<=A.width-q&&Z>=0&&Z<=A.height-Y){fe.bindFramebuffer(V.FRAMEBUFFER,Te);let De=A.textures[ge],Ze=De.format,ht=De.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let Pe=pf(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ut),V.bufferData(V.PIXEL_PACK_BUFFER,ve.byteLength,V.STREAM_READ),V.readPixels(z,Z,q,Y,he.convert(Ze),he.convert(ht),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Zt=N!==null?Ge.get(N).__webglFramebuffer:null;fe.bindFramebuffer(V.FRAMEBUFFER,Zt);let Dt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ap(V,Dt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ut),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ve),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ut),V.deleteSync(Dt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Z=0){let q=Math.pow(2,-Z),Y=Math.floor(A.image.width*q),ve=Math.floor(A.image.height*q),Ce=z!==null?z.x:0,ge=z!==null?z.y:0;Xe.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Ce,ge,Y,ve),fe.unbindTexture()},this.copyTextureToTexture=function(A,z,Z=null,q=null,Y=0,ve=0){let Ce,ge,Te,De,Ze,ht,Pe,ut,Zt,Dt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Z!==null)Ce=Z.max.x-Z.min.x,ge=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,De=Z.min.x,Ze=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let vt=Math.pow(2,-Y);Ce=Math.floor(Dt.width*vt),ge=Math.floor(Dt.height*vt),A.isDataArrayTexture?Te=Dt.depth:A.isData3DTexture?Te=Math.floor(Dt.depth*vt):Te=1,De=0,Ze=0,ht=0}q!==null?(Pe=q.x,ut=q.y,Zt=q.z):(Pe=0,ut=0,Zt=0);let Pt=he.convert(z.format),wi=he.convert(z.type),Ie;z.isData3DTexture?(Xe.setTexture3D(z,0),Ie=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xe.setTexture2DArray(z,0),Ie=V.TEXTURE_2D_ARRAY):(Xe.setTexture2D(z,0),Ie=V.TEXTURE_2D),fe.activeTexture(V.TEXTURE0),fe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let Fi=fe.getParameter(V.UNPACK_ROW_LENGTH),St=fe.getParameter(V.UNPACK_IMAGE_HEIGHT),Vs=fe.getParameter(V.UNPACK_SKIP_PIXELS),Ei=fe.getParameter(V.UNPACK_SKIP_ROWS),il=fe.getParameter(V.UNPACK_SKIP_IMAGES);fe.pixelStorei(V.UNPACK_ROW_LENGTH,Dt.width),fe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Dt.height),fe.pixelStorei(V.UNPACK_SKIP_PIXELS,De),fe.pixelStorei(V.UNPACK_SKIP_ROWS,Ze),fe.pixelStorei(V.UNPACK_SKIP_IMAGES,ht);let ps=A.isDataArrayTexture||A.isData3DTexture,Ws=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let vt=Ge.get(A),mi=Ge.get(z),dn=Ge.get(vt.__renderTarget),Ht=Ge.get(mi.__renderTarget);fe.bindFramebuffer(V.READ_FRAMEBUFFER,dn.__webglFramebuffer),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let di=0;di<Te;di++)ps&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,Y,ht+di),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(z).__webglTexture,ve,Zt+di)),V.blitFramebuffer(De,Ze,De+Ce,Ze+ge,Pe,ut,Pe+Ce,ut+ge,V.DEPTH_BUFFER_BIT,V.NEAREST);fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ge.has(A)){let vt=Ge.get(A),mi=Ge.get(z);fe.bindFramebuffer(V.READ_FRAMEBUFFER,D),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,G);for(let dn=0;dn<Te;dn++)ps?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,vt.__webglTexture,Y,ht+dn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,vt.__webglTexture,Y),Ws?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mi.__webglTexture,ve,Zt+dn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mi.__webglTexture,ve),Y!==0?V.blitFramebuffer(De,Ze,De+Ce,Ze+ge,Pe,ut,Pe+Ce,ut+ge,V.COLOR_BUFFER_BIT,V.NEAREST):Ws?V.copyTexSubImage3D(Ie,ve,Pe,ut,Zt+dn,De,Ze,Ce,ge):V.copyTexSubImage2D(Ie,ve,Pe,ut,De,Ze,Ce,ge);fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ws?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ie,ve,Pe,ut,Zt,Ce,ge,Te,Pt,wi,Dt.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Ie,ve,Pe,ut,Zt,Ce,ge,Te,Pt,Dt.data):V.texSubImage3D(Ie,ve,Pe,ut,Zt,Ce,ge,Te,Pt,wi,Dt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ve,Pe,ut,Ce,ge,Pt,wi,Dt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ve,Pe,ut,Dt.width,Dt.height,Pt,Dt.data):V.texSubImage2D(V.TEXTURE_2D,ve,Pe,ut,Ce,ge,Pt,wi,Dt);fe.pixelStorei(V.UNPACK_ROW_LENGTH,Fi),fe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,St),fe.pixelStorei(V.UNPACK_SKIP_PIXELS,Vs),fe.pixelStorei(V.UNPACK_SKIP_ROWS,Ei),fe.pixelStorei(V.UNPACK_SKIP_IMAGES,il),ve===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Ie),fe.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){W=0,U=0,N=null,fe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},T_=new _n(-1,1,1,-1,0,1),vd=class extends tt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},A_=new vd,Ps=class{constructor(e){this._mesh=new He(A_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,T_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ho=class extends Xi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mn.clone(e.uniforms),this.material=new pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ps(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pa=class extends Xi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sh=class extends Xi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new _e);this._width=i.width,this._height=i.height,t=new It(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ho(co),this.copyPass.material.blending=rs,this.timer=new ua}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pa!==void 0&&(o instanceof Pa?i=!0:o instanceof sh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var oh=class extends Xi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new we}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var u0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var uo=class n extends Xi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new we(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new It(r,o,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new It(r,o,{type:kt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new It(r,o,{type:kt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=u0;this.highPassUniforms=Mn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _e(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mn.clone(co.uniforms),this.blendMaterial=new pt({uniforms:this.copyUniforms,vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,premultipliedAlpha:!0,blending:$i,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new we,this._oldClearAlpha=1,this._basic=new tn,this._fsQuad=new Ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _e(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new pt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};uo.BlurDirectionX=new _e(1,0);uo.BlurDirectionY=new _e(0,1);var Ia={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ah=class extends Xi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mn.clone(Ia.uniforms),this.material=new Jr({name:Ia.name,uniforms:this.uniforms,vertexShader:Ia.vertexShader,fragmentShader:Ia.fragmentShader}),this._fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ga&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ii={x:0,z:-95},Tt={x:34,z:74,yaw:.12},lh=520,Oe=(()=>{let n=Ii.x-Tt.x,e=Ii.z-Tt.z,t=Math.hypot(n,e),i=n/t,s=e/t,r=43.2;return{x:Tt.x+i*r,z:Tt.z+s*r,ux:i,uz:s,len:19,half:1.2,top:1}})();function yd(n,e){let t=n-Oe.x,i=e-Oe.z;return{a:t*Oe.ux+i*Oe.uz,c:t*Oe.uz-i*Oe.ux}}function rr(n,e,t=0){let{a:i,c:s}=yd(n,e);return i>-t&&i<Oe.len+t&&Math.abs(s)<Oe.half+t}var _t=(()=>{let n=Ii.x-Tt.x,e=Ii.z-Tt.z,t=Math.hypot(n,e),i=n/t,s=e/t,r=Tt.x+i*5-s*13,o=Tt.z+s*5+i*13,a=Tt.x-r,l=Tt.z-o,c=Math.hypot(a,l),h=i+a/c,d=s+l/c,u=Math.atan2(h,d);return{x:r,z:o,yaw:u,cos:Math.cos(u),sin:Math.sin(u)}})();function Is(n,e){let t=n-_t.x,i=e-_t.z;return{x:t*_t.cos-i*_t.sin,z:t*_t.sin+i*_t.cos}}var fo={x0:-3.6,x1:3.6,z0:-3.9,z1:7.2};function d0(n,e,t=0){let i=Is(n,e),s=fo;return i.x>s.x0-t&&i.x<s.x1+t&&i.z>s.z0-t&&i.z<s.z1+t}var _d={basse:{label:"Basse",pixelRatio:1,terrainSeg:256,msaa:0,grassNear:{count:4e4,tile:26,range:[9,13,0,0],width:.06,segs:2},grassFar:null,trees:2200,treeNear:80,shadow:1024,shadowSize:55,water:.35,bloom:!1,particles:120,rocks:160},moyenne:{label:"Moyenne",pixelRatio:1.25,terrainSeg:384,msaa:4,grassNear:{count:11e4,tile:34,range:[12,17,0,0],width:.042,segs:3},grassFar:{count:5e4,tile:96,range:[34,46,12,16],width:.1,segs:1},trees:3600,treeNear:130,shadow:2048,shadowSize:80,water:.5,bloom:!0,particles:260,rocks:240},haute:{label:"Haute",pixelRatio:1.75,terrainSeg:512,msaa:4,grassNear:{count:18e4,tile:40,range:[15,20,0,0],width:.038,segs:3},grassFar:{count:8e4,tile:120,range:[44,58,15,19],width:.09,segs:1},trees:4600,treeNear:170,shadow:4096,shadowSize:110,water:.6,bloom:!0,particles:360,rocks:300}};function f0(){let n=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700;return n||e?"basse":"moyenne"}var ye={uTime:{value:0},uHeight:{value:null},uSunVis:{value:null},uMacro:{value:null},uSunDir:{value:new R(0,1,0)},uSunCol:{value:new we(1,1,1)},uMoonDir:{value:new R(-.056,.259,-.96).normalize()},uMoonCol:{value:new we(0,0,0)},uFogAway:{value:new we},uFogSide:{value:new we},uFogSun:{value:new we},uFogDensity:{value:1/5200},uFogFalloff:{value:1/140},uCamPos:{value:new R},uPlayer:{value:new R},uLampPos:{value:new R},uLampDir:{value:new R(0,0,-1)},uLampI:{value:0}},R_=`
  if (uLampI > 0.0) {
    vec3 lv = uLampPos - vW; float ld = max(length(lv), 1e-3); vec3 lw = lv / ld;
    float cone = smoothstep(0.8, 0.95, dot(-lw, uLampDir));
    float att = uLampI * cone / (1.0 + 0.07 * ld * ld) * (1.0 - smoothstep(18.0, 30.0, ld));
    vec3 lvv = normalize((viewMatrix * vec4(lw, 0.0)).xyz);
    reflectedLight.directDiffuse += BRDF_Lambert(material.diffuseColor) * saturate(dot(geometryNormal, lvv)) * att * vec3(1.0, 0.93, 0.82);
  }
`,bd=n=>n.toFixed(4),ls=`
#define WORLD ${bd(1600)}
#define HALFW ${bd(800)}
#define HMRES ${bd(1024)}
vec2 hmUV(vec2 xz) { return ((xz + HALFW) / WORLD * (HMRES - 1.0) + 0.5) / HMRES; }
vec2 worldUV(vec2 xz) { return (xz + HALFW) / WORLD; }
`,Md=`
uniform vec3 uFogAway, uFogSide, uFogSun, uSunDir;
uniform float uFogDensity, uFogFalloff;
float fogAmount(vec3 wpos, out vec3 fc) {
  vec3 fv = wpos - cameraPosition;
  float fd = length(fv);
  vec3 dir = fv / max(fd, 1e-3);
  float k = uFogFalloff;
  float dy = fv.y;
  float hf = abs(dy) > 0.05 ? (1.0 - exp(-k * dy)) / (k * dy) : 1.0;
  float amount = uFogDensity * exp(-k * max(cameraPosition.y, 0.0)) * fd * hf;
  float fogF = 1.0 - exp(-max(amount, 0.0));
  vec2 dxz = normalize(dir.xz + 1e-5);
  vec2 sxz = normalize(uSunDir.xz + 1e-5);
  float c = dot(dxz, sxz);
  fc = c > 0.0 ? mix(uFogSide, uFogSun, pow(c, 2.0)) : mix(uFogSide, uFogAway, -c);
  fc += uFogSun * 0.08 * pow(max(dot(dir, uSunDir), 0.0), 24.0);
  return fogF;
}
vec3 applyFog(vec3 col, vec3 wpos) {
  vec3 fc;
  float f = fogAmount(wpos, fc);
  return mix(col, fc, f);
}
`,Sd=`
uniform sampler2D uSunVis;
float sunVisAt(vec3 wpos) {
  return texture2D(uSunVis, worldUV(wpos.xz)).r;
}
`,C_=`
{
  vec4 _wp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
  _wp = instanceMatrix * _wp;
  #endif
  vW = (modelMatrix * _wp).xyz;
}
`;function P_({translucency:n,noSunVis:e}){let t=Qe.lights_fragment_begin,i="getDirectionalLightInfo( directionalLight, directLight );";if(!t.includes(i))throw new Error("lights_fragment_begin: hook introuvable");if(t=t.replace(i,i+`
 directLight.color *= sunVisF;`),n){let s="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",r=t.indexOf("NUM_DIR_LIGHTS > 0"),o=t.indexOf(s,r);if(r<0||o<0)throw new Error("lights_fragment_begin: boucle directionnelle introuvable");t=t.slice(0,o+s.length)+`
      {
        float bt = pow(saturate(dot(-geometryViewDir, directLight.direction)), 5.0);
        float wrap = saturate(dot(geometryNormal, directLight.direction) * 0.5 + 0.5);
        reflectedLight.directDiffuse += directLight.color * vTransColor * (bt * 1.6 + wrap * 0.18);
      }`+t.slice(o+s.length)}return(e?`float sunVisF = 1.0;
`:`float sunVisF = sunVisAt(vW);
`)+t+R_}var I_=Qe.normal_fragment_begin.replace("normal *= faceDirection;","");function qt(n,e={}){let t=n.uniforms;if(t.uSunVis=ye.uSunVis,t.uFogAway=ye.uFogAway,t.uFogSide=ye.uFogSide,t.uFogSun=ye.uFogSun,t.uSunDir=ye.uSunDir,t.uFogDensity=ye.uFogDensity,t.uFogFalloff=ye.uFogFalloff,t.uLampPos=ye.uLampPos,t.uLampDir=ye.uLampDir,t.uLampI=ye.uLampI,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
`+C_),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
uniform vec3 uLampPos, uLampDir;
uniform float uLampI;
`+ls+Sd+Md).replace("#include <lights_fragment_begin>",P_(e)).replace("#include <fog_fragment>","gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);"),e.spec){let[i,s]=e.spec;n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      material.specularColor *= ${i.toFixed(3)}; material.specularColorBlended *= ${i.toFixed(3)}; material.specularF90 = ${s.toFixed(3)};`)}e.noFlip&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",I_))}var L_=.5*(Math.sqrt(3)-1),La=(3-Math.sqrt(3))/6;function on(n=1){let e=new Uint8Array(512),t=new Uint8Array(256);for(let o=0;o<256;o++)t[o]=o;let i=n>>>0,s=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let o=255;o>0;o--){let a=Math.floor(s()*(o+1)),l=t[o];t[o]=t[a],t[a]=l}for(let o=0;o<512;o++)e[o]=t[o&255];let r=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]);return function(a,l){let c=(a+l)*L_,h=Math.floor(a+c),d=Math.floor(l+c),u=(h+d)*La,f=a-(h-u),m=l-(d-u),v=f>m?1:0,p=1-v,g=f-v+La,_=m-p+La,w=f-1+2*La,y=m-1+2*La,E=h&255,b=d&255,x=0,S=.5-f*f-m*m;if(S>0){let F=(e[E+e[b]]&7)*2;S*=S,x+=S*S*(r[F]*f+r[F+1]*m)}let P=.5-g*g-_*_;if(P>0){let F=(e[E+v+e[b+p]]&7)*2;P*=P,x+=P*P*(r[F]*g+r[F+1]*_)}let C=.5-w*w-y*y;if(C>0){let F=(e[E+1+e[b+1]]&7)*2;C*=C,x+=C*C*(r[F]*w+r[F+1]*y)}return 70*x}}function Li(n=7){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Qt=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};var wd=on(11),Ed=on(23),m0=on(37),g0=on(51);function F_(n,e,t,i){let s=0,r=1,o=1,a=0;for(let l=0;l<i;l++)s+=r*n(e*o,t*o),a+=r,r*=.5,o*=2.03;return s/a}function x0(n,e,t,i){let s=0,r=.55,o=1,a=1;for(let l=0;l<i;l++){let c=1-Math.abs(n(e*o,t*o));c*=c,c*=a,a=Math.min(1,Math.max(0,c*1.8)),s+=c*r,r*=.5,o*=2.07}return s}function D_(n,e,t,i){let s=0,r=1,o=0,a=0,l=1,c=0,h=.01;for(let d=0;d<i;d++){let u=e*l+d*17.3,f=t*l-d*9.1,m=n(u,f);o+=(n(u+h,f)-m)/h,a+=(n(u,f+h)-m)/h,s+=r*m/(1+o*o+a*a),c+=r,r*=.5,l*=2.02}return s/c}var v0={x:Math.sin(.33),z:-Math.cos(.33)};function N_(n,e){let t=n+34*Ed(n*.0028,e*.0028),i=e+34*Ed(n*.0028+31.7,e*.0028-12.3),s=9+7*F_(wd,t*.0042,i*.0042,4)+.9*g0(n*.045,e*.045),r=Math.hypot(n*.95,e+40),o=Qt(220,580,r+95*m0(n*.0021,e*.0021));if(o>0){let d=(n*v0.x+(e+40)*v0.z)/Math.max(1,Math.hypot(n,e+40)),u=Qt(.78,.97,d+.06*wd(n*.004,e*.004));o*=1-u*(.82-.4*Qt(480,760,r));let f=x0(Ed,t*.0019+3.1,i*.0019-1.7,4),m=D_(g0,t*.0047+1.3,i*.0047+4.2,6),v=x0(m0,t*.013+7.7,i*.013-2.2,3);s+=o*o*(20+215*Math.pow(f,1.3)+95*m)+o*40,s+=o*o*(v-.3)*18*(.4+f)}let a=n-Ii.x,l=e-Ii.z,c=Math.hypot(a*.72,l*1.05)+26*wd(n*.007+5.3,e*.007-3.1),h=1-Qt(105,205,c);if(h>0){let d=-9+Math.max(0,c-50)*.05;s=s*(1-h)+d*h}return s}var ch=class{constructor(){this.res=1024,this.data=new Float32Array(1024*1024),this.step=1600/1023}async generate(e){let{res:t,data:i,step:s}=this,r=performance.now();for(let o=0;o<t;o++){let a=-800+o*s,l=o*t;for(let c=0;c<t;c++)i[l+c]=N_(-800+c*s,a);performance.now()-r>40&&(e&&e(o/t),await new Promise(c=>setTimeout(c,0)),r=performance.now())}e&&e(1)}sample(e,t){let{res:i,data:s}=this,r=(e+800)/1600*(i-1),o=(t+800)/1600*(i-1);r=Math.min(i-1.001,Math.max(0,r)),o=Math.min(i-1.001,Math.max(0,o));let a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,d=l*i+a,u=s[d],f=s[d+1],m=s[d+i],v=s[d+i+1];return(u*(1-c)+f*c)*(1-h)+(m*(1-c)+v*c)*h}normal(e,t,i=new R,s=1.6){let r=this.sample(e+s,t)-this.sample(e-s,t),o=this.sample(e,t+s)-this.sample(e,t-s);return i.set(-r,2*s,-o).normalize()}texture(){let e=new Uint16Array(this.data.length);for(let i=0;i<e.length;i++)e[i]=Jo.toHalfFloat(this.data[i]);let t=new xn(e,1024,1024,As,kt);return t.minFilter=Nt,t.magFilter=Nt,t.wrapS=t.wrapT=Qi,t.generateMipmaps=!1,t.needsUpdate=!0,t}},hh=class{constructor(e,t){this.renderer=e,this.rt=new It(512,512,{type:kt,depthBuffer:!1,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),this.mat=new pt({uniforms:{uHeight:{value:t},uSun:{value:new R(0,1,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:ls+`
        uniform sampler2D uHeight; uniform vec3 uSun; varying vec2 vUv;
        float H(vec2 xz) { return texture2D(uHeight, hmUV(xz)).r; }
        void main() {
          vec2 p = vUv * WORLD - HALFW;
          if (uSun.y <= -0.02) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
          float h0 = H(p) + 0.6;
          vec2 d = normalize(uSun.xz + 1e-6);
          float slopeY = uSun.y / max(length(uSun.xz), 1e-4);
          float vis = 1.0;
          float t = 2.5;
          for (int i = 0; i < 110; i++) {
            vec2 q = p + d * t;
            if (abs(q.x) > HALFW || abs(q.y) > HALFW) break;
            float ry = h0 + t * slopeY;
            float hq = H(q);
            vis = min(vis, clamp(0.5 + (ry - hq) / (0.035 * t + 1.2), 0.0, 1.0));
            if (vis <= 0.0 || ry > 420.0) break;
            t += max(2.0, t * 0.045);
          }
          vis *= smoothstep(-0.02, 0.03, uSun.y);
          gl_FragColor = vec4(vis, vis, vis, 1.0);
        }`}),this.quad=new He(new yi(2,2),this.mat),this.quad.frustumCulled=!1,this.cam=new _n(-1,1,1,-1,0,1)}bake(e){this.mat.uniforms.uSun.value.copy(e);let t=this.renderer.getRenderTarget();return this.renderer.setRenderTarget(this.rt),this.renderer.render(this.quad,this.cam),this.renderer.setRenderTarget(t),this.rt.texture}};var k_=`
precision highp float;
varying vec2 vUv;
uniform float uSize;
vec2 hash22(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float hash12(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// bruit de gradient p\xE9riodique (raccord parfait de la texture)
float pnoise(vec2 p, vec2 per) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 a = mod(i, per), b = mod(i + vec2(1, 0), per), c = mod(i + vec2(0, 1), per), d = mod(i + vec2(1, 1), per);
  float va = dot(hash22(a) * 2.0 - 1.0, f);
  float vb = dot(hash22(b) * 2.0 - 1.0, f - vec2(1, 0));
  float vc = dot(hash22(c) * 2.0 - 1.0, f - vec2(0, 1));
  float vd = dot(hash22(d) * 2.0 - 1.0, f - vec2(1, 1));
  return 1.6 * mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y);
}
float fbm(vec2 uv, vec2 freq, int oct) {
  float s = 0.0, a = 0.5, n = 0.0;
  for (int k = 0; k < 8; k++) {
    if (k >= oct) break;
    s += a * pnoise(uv * freq, freq); n += a;
    freq *= 2.0; a *= 0.5;
  }
  return s / n;
}
// Vorono\xEF p\xE9riodique : (F1, F2, id de cellule)
vec3 voronoi(vec2 uv, vec2 per) {
  vec2 p = uv * per;
  vec2 i = floor(p), f = fract(p);
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 c = mod(i + g, per);
    vec2 o = hash22(c);
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = hash12(c); } else if (d < d2) { d2 = d; }
  }
  return vec3(sqrt(d1), sqrt(d2), id);
}
vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }
`,U_={grass:`
    float H(vec2 uv) {
      vec3 v = voronoi(uv, vec2(48.0));
      return 0.55 * (1.0 - v.x) + 0.35 * fbm(uv, vec2(64.0), 3) + 0.25 * fbm(uv, vec2(8.0), 3);
    }
    vec4 ALB(vec2 uv) {
      float n1 = fbm(uv, vec2(4.0), 4) * 0.5 + 0.5;
      float n2 = fbm(uv + 0.37, vec2(16.0), 4) * 0.5 + 0.5;
      vec3 v = voronoi(uv, vec2(48.0));
      vec3 c = mix(lin(vec3(0.19, 0.27, 0.08)), lin(vec3(0.33, 0.38, 0.12)), n2);
      c = mix(c, lin(vec3(0.46, 0.42, 0.21)), smoothstep(0.55, 0.8, n1) * 0.7);
      c *= mix(0.65, 1.15, 1.0 - v.x * 0.8);
      c = mix(c, lin(vec3(0.19, 0.14, 0.09)), smoothstep(0.72, 0.9, fbm(uv + 1.7, vec2(32.0), 3) * 0.5 + 0.5) * 0.8);
      return vec4(c, 0.92);
    }`,rock:`
    float H(vec2 uv) {
      vec3 v = voronoi(uv, vec2(6.0, 6.0));
      float crack = smoothstep(0.0, 0.09, v.y - v.x);
      float strata = 0.08 * sin((uv.y + fbm(uv, vec2(4.0), 3) * 0.15) * 6.2831 * 9.0);
      return 0.55 * fbm(uv, vec2(8.0), 6) + 0.3 * crack + strata + 0.1 * v.z;
    }
    vec4 ALB(vec2 uv) {
      vec3 v = voronoi(uv, vec2(6.0, 6.0));
      float n = fbm(uv, vec2(8.0), 6) * 0.5 + 0.5;
      float n2 = fbm(uv + 0.5, vec2(32.0), 4) * 0.5 + 0.5;
      vec3 c = mix(lin(vec3(0.33, 0.31, 0.29)), lin(vec3(0.52, 0.49, 0.45)), n);
      c = mix(c, lin(vec3(0.43, 0.36, 0.29)), v.z * 0.6);
      c *= mix(0.8, 1.12, n2);
      float crack = smoothstep(0.0, 0.07, v.y - v.x);
      c *= mix(0.35, 1.0, crack);
      float lichen = smoothstep(0.62, 0.72, fbm(uv + 2.3, vec2(12.0), 4) * 0.5 + 0.5);
      c = mix(c, lin(vec3(0.55, 0.53, 0.36)), lichen * 0.55);
      return vec4(c, mix(0.88, 0.7, n2));
    }`,pebbles:`
    float H(vec2 uv) {
      vec3 v = voronoi(uv, vec2(14.0));
      float peb = 1.0 - smoothstep(0.0, 0.55 + 0.25 * v.z, v.x);
      vec3 v2 = voronoi(uv + 0.31, vec2(37.0));
      float small = 1.0 - smoothstep(0.0, 0.5, v2.x);
      return max(peb * 0.9, small * 0.45) + 0.06 * fbm(uv, vec2(64.0), 3);
    }
    vec4 ALB(vec2 uv) {
      vec3 v = voronoi(uv, vec2(14.0));
      vec3 v2 = voronoi(uv + 0.31, vec2(37.0));
      vec3 sand = mix(lin(vec3(0.44, 0.40, 0.33)), lin(vec3(0.56, 0.51, 0.42)), fbm(uv, vec2(32.0), 4) * 0.5 + 0.5);
      vec3 stone = mix(lin(vec3(0.36, 0.35, 0.34)), lin(vec3(0.62, 0.58, 0.52)), v.z);
      stone = mix(stone, lin(vec3(0.42, 0.33, 0.27)), step(0.82, v.z));
      vec3 stone2 = mix(lin(vec3(0.30, 0.29, 0.28)), lin(vec3(0.55, 0.52, 0.48)), v2.z);
      float peb = 1.0 - smoothstep(0.42 + 0.2 * v.z, 0.5 + 0.25 * v.z, v.x);
      float sm = 1.0 - smoothstep(0.36, 0.44, v2.x);
      vec3 c = mix(sand, stone2, sm * 0.8);
      c = mix(c, stone, peb);
      c *= 0.85 + 0.25 * fbm(uv + 3.1, vec2(64.0), 3);
      return vec4(c, mix(0.95, 0.72, peb));
    }`,bark:`
    float H(vec2 uv) {
      vec3 v = voronoi(uv * vec2(1.0, 1.0), vec2(5.0, 2.0));
      float plate = smoothstep(0.0, 0.18, v.y - v.x);
      return 0.65 * plate + 0.35 * fbm(uv, vec2(8.0, 24.0), 4);
    }
    vec4 ALB(vec2 uv) {
      vec3 v = voronoi(uv, vec2(5.0, 2.0));
      float plate = smoothstep(0.0, 0.18, v.y - v.x);
      vec3 c = mix(lin(vec3(0.22, 0.15, 0.11)), lin(vec3(0.46, 0.31, 0.22)), v.z * 0.7 + 0.3 * (fbm(uv, vec2(4.0, 16.0), 4) * 0.5 + 0.5));
      c *= mix(0.25, 1.0, plate);
      return vec4(c, 0.9);
    }`,wood:`
    // planches patin\xE9es : fibres dans le sens u, fentes et n\u0153uds discrets
    float H(vec2 uv) {
      float g = fbm(uv, vec2(2.0, 36.0), 5);
      float fine = fbm(uv + 0.21, vec2(8.0, 160.0), 3);
      float crack = smoothstep(0.62, 0.8, fbm(uv + 0.6, vec2(3.0, 70.0), 4) * 0.5 + 0.5);
      return 0.5 + 0.35 * g + 0.15 * fine - 0.45 * crack;
    }
    vec4 ALB(vec2 uv) {
      float g = fbm(uv, vec2(2.0, 36.0), 5) * 0.5 + 0.5;
      float fine = fbm(uv + 0.21, vec2(8.0, 160.0), 3) * 0.5 + 0.5;
      float grey = smoothstep(0.35, 0.75, fbm(uv + 1.3, vec2(4.0, 8.0), 4) * 0.5 + 0.5);
      float crack = smoothstep(0.62, 0.8, fbm(uv + 0.6, vec2(3.0, 70.0), 4) * 0.5 + 0.5);
      vec3 c = mix(lin(vec3(0.33, 0.26, 0.19)), lin(vec3(0.52, 0.43, 0.33)), g);
      c = mix(c, lin(vec3(0.50, 0.48, 0.45)) * (0.8 + 0.3 * g), grey * 0.65);
      c *= 0.82 + 0.3 * fine;
      c *= 1.0 - crack * 0.6;
      return vec4(c, mix(0.86, 0.95, crack));
    }`,water:`
    float H(vec2 uv) {
      return fbm(uv, vec2(6.0), 5) + 0.35 * fbm(uv + 0.5, vec2(20.0), 3);
    }
    vec4 ALB(vec2 uv) { return vec4(0.0); }`,macro:`
    float H(vec2 uv) { return 0.0; }
    vec4 ALB(vec2 uv) {
      return vec4(fbm(uv, vec2(3.0), 5) * 0.5 + 0.5, fbm(uv + 0.3, vec2(9.0), 4) * 0.5 + 0.5,
                  fbm(uv + 0.7, vec2(5.0), 5) * 0.5 + 0.5, fbm(uv + 1.1, vec2(24.0), 3) * 0.5 + 0.5);
    }`},O_=`
uniform float uMode; uniform float uStrength;
void main() {
  vec2 uv = vUv;
  if (uMode < 0.5) {
    gl_FragColor = ALB(uv);
  } else {
    float e = 1.0 / uSize;
    float hx = H(uv + vec2(e, 0.0)) - H(uv - vec2(e, 0.0));
    float hy = H(uv + vec2(0.0, e)) - H(uv - vec2(0.0, e));
    vec3 n = normalize(vec3(-hx * uStrength, -hy * uStrength, 1.0));
    gl_FragColor = vec4(n * 0.5 + 0.5, H(uv));
  }
}`,uh=class{constructor(e){this.renderer=e,this.cam=new _n(-1,1,1,-1,0,1),this.geo=new yi(2,2),this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy())}bake(e,t,i,s=1){let r=new It(i,i,{type:kt,depthBuffer:!1,wrapS:Fn,wrapT:Fn,minFilter:nn,magFilter:Nt,generateMipmaps:!0,anisotropy:this.aniso}),o=new pt({uniforms:{uMode:{value:t},uStrength:{value:s},uSize:{value:i}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:k_+U_[e]+O_}),a=new He(this.geo,o);a.frustumCulled=!1;let l=this.renderer.getRenderTarget();return this.renderer.setRenderTarget(r),this.renderer.render(a,this.cam),this.renderer.setRenderTarget(l),o.dispose(),r.texture}bakeAll(e){let t={},i=[["grassA","grass",0,512],["grassN","grass",1,512,6],["rockA","rock",0,512],["rockN","rock",1,512,10],["pebA","pebbles",0,512],["pebN","pebbles",1,512,9],["barkA","bark",0,256],["barkN","bark",1,256,8],["waterN","water",1,512,9],["woodA","wood",0,256],["woodN","wood",1,256,5],["macro","macro",0,256]];return i.forEach(([s,r,o,a,l],c)=>{t[s]=this.bake(r,o,a,l||1),e&&e((c+1)/i.length)}),t.needles=B_(),t}};function B_(){let t=document.createElement("canvas");t.width=256,t.height=256;let i=document.createElement("canvas");i.width=256,i.height=256;let s=t.getContext("2d"),r=i.getContext("2d");s.fillStyle="rgb(38,58,30)",s.fillRect(0,0,256,256),r.fillStyle="#000",r.fillRect(0,0,256,256);let o=Li(91);s.lineCap=r.lineCap="round";let a=[];for(let u=0;u<34;u++){let f=.04+o()*.75,m=(o()-.5)*1.7*(1-f*.4),v=(.22+o()*.3)*(1-f*.55);a.push({x:f*256,y:256/2+(o()-.5)*18*f,ang:m,len:v*256})}a.push({x:0,y:256/2,ang:0,len:256*.97});for(let u of a){let f=u.x+Math.cos(u.ang)*u.len,m=u.y+Math.sin(u.ang)*u.len;r.strokeStyle="#fff",s.strokeStyle="rgb(70,52,36)",r.lineWidth=s.lineWidth=2.2;for(let p of[s,r])p.beginPath(),p.moveTo(u.x,u.y),p.lineTo(f,m),p.stroke();let v=Math.floor(u.len/2.2);for(let p=0;p<v;p++){let g=p/v,_=u.x+(f-u.x)*g,w=u.y+(m-u.y)*g;for(let y of[-1,1]){let E=u.ang+y*(.75+o()*.5)+(o()-.5)*.3,b=(10+o()*10)*(1-g*.3),x=_+Math.cos(E)*b,S=w+Math.sin(E)*b,P=40+o()*50,C=24+o()*30,F=18+o()*22,k=g>.7&&o()<.5;s.strokeStyle=k?`rgb(${C+40},${P+45},${F+10})`:`rgb(${C},${P},${F})`,r.strokeStyle="#fff",s.lineWidth=r.lineWidth=1.5;for(let B of[s,r])B.beginPath(),B.moveTo(_,w),B.lineTo(x,S),B.stroke()}}}let l=s.getImageData(0,0,256,256).data,c=r.getImageData(0,0,256,256).data,h=new Uint8Array(256*256*4);for(let u=0;u<256*256;u++)h[u*4]=l[u*4],h[u*4+1]=l[u*4+1],h[u*4+2]=l[u*4+2],h[u*4+3]=c[u*4];let d=new xn(h,256,256,qi);return d.colorSpace=ri,d.generateMipmaps=!0,d.minFilter=nn,d.magFilter=Nt,d.flipY=!1,d.anisotropy=4,d.needsUpdate=!0,d}function y0(n,e){let t=e+1,i=new Float32Array(t*t*3),s=new Float32Array(t*t*3),r=h=>h*(.35+.65*h*h),o=new R;for(let h=0;h<t;h++){let d=r(h/e*2-1)*800;for(let u=0;u<t;u++){let f=r(u/e*2-1)*800,m=(h*t+u)*3;i[m]=f,i[m+1]=n.sample(f,d),i[m+2]=d,n.normal(f,d,o),s[m]=o.x,s[m+1]=o.y,s[m+2]=o.z}}let a=new Uint32Array(e*e*6),l=0;for(let h=0;h<e;h++)for(let d=0;d<e;d++){let u=h*t+d,f=u+1,m=u+t,v=m+1;d+h&1?a.set([u,m,f,f,m,v],l):a.set([u,m,v,u,v,f],l),l+=6}let c=new tt;return c.setAttribute("position",new Ke(i,3)),c.setAttribute("normal",new Ke(s,3)),c.setIndex(new Ke(a,1)),c.computeBoundingSphere(),c}function _0(n,e){let t=new yt({roughness:1,metalness:0});return t.onBeforeCompile=i=>{qt(i),Object.assign(i.uniforms,{tGrassA:{value:n.grassA},tGrassN:{value:n.grassN},tRockA:{value:n.rockA},tRockN:{value:n.rockN},tPebA:{value:n.pebA},tPebN:{value:n.pebN},uMacro:ye.uMacro,uForest:{value:e}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vWN = objectNormal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWN;
        uniform sampler2D tGrassA, tGrassN, tRockA, tRockN, tPebA, tPebN, uMacro, uForest;
        vec3 dn(vec4 t) { return t.xyz * 2.0 - 1.0; }`).replace("#include <map_fragment>",`
        vec3 Nw = normalize(vWN);
        float dist = length(vW - cameraPosition);
        vec4 mac = texture2D(uMacro, vW.xz / 520.0);
        vec4 mac2 = texture2D(uMacro, vW.xz / 83.0);
        float slope = 1.0 - Nw.y;
        float hgt = vW.y;
        float nb = mac2.g - 0.5;

        // galets de la rive
        vec2 s1 = vW.xz / 2.6;
        vec4 pbA = texture2D(tPebA, s1);
        vec3 pbN = dn(texture2D(tPebN, s1));
        // herbe : deux \xE9chelles m\xE9lang\xE9es pour casser la r\xE9p\xE9tition
        vec2 g1 = vW.xz / 3.7, g2 = vW.xz / 11.3 + 0.37;
        vec4 grA = mix(texture2D(tGrassA, g1), texture2D(tGrassA, g2), 0.5);
        vec3 grN = mix(dn(texture2D(tGrassN, g1)), dn(texture2D(tGrassN, g2)), 0.5);

        // roche : projection biplanaire (dessus + c\xF4t\xE9)
        vec3 an = abs(Nw);
        vec2 rTop = vW.xz / 9.0;
        vec2 rSide = (an.x > an.z ? vW.zy : vW.xy) / 9.0;
        float sideW = smoothstep(0.35, 0.75, 1.0 - an.y);
        vec4 rkA = mix(texture2D(tRockA, rTop), texture2D(tRockA, rSide), sideW);
        rkA = mix(rkA, mix(texture2D(tRockA, rTop * 0.21), texture2D(tRockA, rSide * 0.21), sideW), 0.35);
        // grandes variations de la roche : strates, coulures sombres, teintes
        float big = texture2D(uMacro, vW.xz / 160.0 + vec2(0.0, vW.y / 300.0)).r;
        float streak = texture2D(uMacro, vec2(vW.x / 40.0 + vW.z / 57.0, vW.y / 400.0)).a;
        rkA.rgb *= mix(0.55, 1.2, big) * mix(1.0, 0.6, smoothstep(0.55, 0.8, streak) * sideW);
        rkA.rgb *= 0.88 + 0.12 * sin(hgt * 0.21 + big * 6.0);
        rkA.rgb = mix(rkA.rgb, rkA.rgb * vec3(1.1, 0.92, 0.8), smoothstep(0.45, 0.7, mac.r));
        rkA.rgb *= mix(1.0, 0.7, smoothstep(0.5, 0.85, slope));
        rkA.rgb *= vec3(0.9, 0.94, 1.0);
        vec3 rkN = mix(dn(texture2D(tRockN, rTop)), dn(texture2D(tRockN, rSide)), sideW);
        vec3 rkBig = mix(dn(texture2D(tRockN, rTop / 7.0)), dn(texture2D(tRockN, rSide / 7.0)), sideW);


        float wRock = smoothstep(0.22, 0.36, slope + nb * 0.16);
        wRock = max(wRock, smoothstep(250.0, 320.0, hgt + nb * 70.0));
        float wSand = (1.0 - smoothstep(0.9, 2.1, hgt + nb * 1.6 + (mac.a - 0.5) * 1.2)) * (1.0 - wRock);
        float wSnow = smoothstep(185.0, 235.0, hgt + nb * 70.0) * (1.0 - smoothstep(0.42, 0.62, slope));
        float wGrass = max(0.0, 1.0 - wRock - wSand);

        // l'herbe jaunit en altitude et par plaques
        vec3 grassCol = grA.rgb;
        grassCol = mix(grassCol, grassCol * vec3(1.25, 1.05, 0.62), smoothstep(0.5, 0.75, mac.b) * 0.8);
        grassCol = mix(grassCol, grassCol * vec3(1.15, 0.95, 0.7), smoothstep(60.0, 140.0, hgt));
        // sous-bois : aiguilles et terre sombre
        float forest = texture2D(uForest, worldUV(vW.xz)).r;
        vec3 floorCol = mix(grA.rgb * vec3(0.62, 0.5, 0.36), pbA.rgb * vec3(0.38, 0.3, 0.22), smoothstep(0.4, 0.7, mac2.r));
        grassCol = mix(grassCol, floorCol, smoothstep(0.25, 0.75, forest) * 0.85);

        vec3 alb = grassCol * wGrass + rkA.rgb * wRock + pbA.rgb * wSand;
        alb *= mix(0.82, 1.12, mac.r);
        float rough = grA.a * wGrass + rkA.a * wRock + pbA.a * wSand;
        vec3 tn = grN * wGrass + rkN * wRock + pbN * wSand;

        // berge mouill\xE9e et fond du lac
        float wet = 1.0 - smoothstep(0.02, 0.5, hgt);
        alb *= mix(1.0, 0.5, wet);
        rough = mix(rough, 0.45, wet * 0.85);
        alb = mix(alb, alb * vec3(0.78, 0.92, 0.86), smoothstep(0.0, -1.5, hgt));

        // neige
        alb = mix(alb, vec3(0.82, 0.85, 0.9), wSnow);
        rough = mix(rough, 0.5, wSnow);
        tn = mix(tn, vec3(0.0, 0.0, 1.0), wSnow * 0.75);

        tn.xy *= 1.0 - 0.75 * smoothstep(40.0, 420.0, dist);
        tn.xy += rkBig.xy * wRock * (1.0 - wSnow) * 0.75;
        vec3 T = normalize(vec3(1.0, 0.0, 0.0) - Nw * Nw.x);
        vec3 B = cross(T, Nw);
        vec3 nW = normalize(T * tn.x + B * tn.y + Nw * max(tn.z, 0.2));
        diffuseColor.rgb = alb;
      `).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);")},t.customProgramCacheKey=()=>"terrain-v1",t}var z_=on(77),H_=on(91),Fs=256;function b0(n,e,t,i){let s=n.sample(e,t);n.normal(e,t,i);let r=1-i.y,o=.5+.5*(.7*z_(e*.0055,t*.0055)+.3*H_(e*.017,t*.017));o=Qt(.42,.62,o);let a=Math.hypot(e*.95,t+40);o=Math.max(o,Qt(250,330,a)*(1-Qt(420,520,a))*.85),o*=Qt(2.6,6.5,s),o*=1-Qt(120,175,s),o*=1-Qt(.38,.58,r);let l=Math.hypot(e-Tt.x,t-Tt.z);o*=Qt(40,95,l);let c=new _e(Ii.x-Tt.x,Ii.z-Tt.z).normalize(),h=(e-Tt.x)*c.x+(t-Tt.z)*c.y,d=Math.abs((e-Tt.x)*c.y-(t-Tt.z)*c.x);return h>0&&h<260&&(o*=Qt(40,90,d)),o}function M0(n){let e=new Uint8Array(Fs*Fs),t=new R,i=1600/Fs;for(let r=0;r<Fs;r++)for(let o=0;o<Fs;o++){let a=-800+(o+.5)*i,l=-800+(r+.5)*i;e[r*Fs+o]=Math.round(b0(n,a,l,t)*255)}let s=new xn(e,Fs,Fs,As,Ci);return s.minFilter=Nt,s.magFilter=Nt,s.generateMipmaps=!1,s.needsUpdate=!0,s}function S0(n){let e=Li(2024),t=7.2,i=new R,s=[],r=Math.floor(1240/t);for(let o=0;o<r;o++)for(let a=0;a<r;a++){let l=-620+(a+e())*t,c=-620+(o+e())*t;if(Math.hypot(l,c+20)>640)continue;let h=b0(n,l,c,i),d=.012*Qt(3,6,n.sample(l,c))*(1-Qt(.3,.5,1-i.y))*(1-Qt(100,150,n.sample(l,c))),u=Qt(45,100,Math.hypot(l-Tt.x,c-Tt.z)),f=h*.85+d*u;if(e()>f)continue;let m=n.sample(l,c);m<2.2||s.push({x:l,y:m,z:c,s:.55+e()*.7*(.6+.4*h),rot:e()*Math.PI*2,v:Math.floor(e()*3),pr:e(),tilt:(e()-.5)*.06})}return s.sort((o,a)=>o.pr-a.pr),s}function G_(n){let e=[];for(let s=0;s<n;s++){let r=s/n;e.push(-.5,r,0,.5,r,0)}e.push(0,1,0);let t=[];for(let s=0;s<n-1;s++){let r=s*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}let i=(n-1)*2;return t.push(i,i+1,i+2),{pos:e,idx:t}}function Td(n,e){let{count:t,tile:i,range:s,width:r,segs:o}=n,a=new Js,{pos:l,idx:c}=G_(o);a.setAttribute("position",new We(l,3)),a.setAttribute("normal",new We(new Array(l.length).fill(0).map((p,g)=>g%3===2?1:0),3)),a.setIndex(c);let h=new Float32Array(t*4),d=Li(o*1e3+t),u=Math.ceil(Math.sqrt(t));for(let p=0;p<t;p++){let g=p%u,_=Math.floor(p/u);h[p*4]=((g+d())/u-.5)*i,h[p*4+1]=((_+d())/u-.5)*i,h[p*4+2]=d(),h[p*4+3]=d()}a.setAttribute("aOff",new kn(h,4)),a.instanceCount=t,a.boundingSphere=new vi(new R,1e6);let f=new yt({roughness:.82,metalness:0,side:Jt}),m={uTile:{value:i},uRange:{value:new ft(...s)},uWidth:{value:r},uForest:{value:e},uChalet:{value:new ft(_t.x,_t.z,_t.cos,_t.sin)},uChaletBox:{value:new ft(fo.x0+.3,fo.x1-.3,fo.z0+.3,fo.z1-1.2)}};f.onBeforeCompile=p=>{qt(p,{translucency:!0,noFlip:!0,spec:[.6,.3]}),Object.assign(p.uniforms,m,{uHeight:ye.uHeight,uMacro:ye.uMacro,uCamPos:ye.uCamPos,uPlayer:ye.uPlayer,uTime:ye.uTime}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aOff;
        uniform sampler2D uHeight, uMacro, uForest;
        uniform vec3 uCamPos, uPlayer;
        uniform float uTime, uTile, uWidth;
        uniform vec4 uRange, uChalet, uChaletBox;
        varying vec3 vTransColor;
        varying vec3 vGrassCol;
        ${ls}
        float Hg(vec2 xz) { return texture2D(uHeight, hmUV(xz)).r; }`).replace("#include <beginnormal_vertex>",`
        vec2 bp = aOff.xy + uTile * floor((uCamPos.xz - aOff.xy) / uTile + 0.5);
        float bd = distance(bp, uCamPos.xz);
        float gh = Hg(bp);
        vec3 gN = normalize(vec3(Hg(bp - vec2(1.5, 0.0)) - Hg(bp + vec2(1.5, 0.0)), 3.0, Hg(bp - vec2(0.0, 1.5)) - Hg(bp + vec2(0.0, 1.5))));
        vec4 mac = texture2D(uMacro, bp / 520.0);
        vec4 mac2 = texture2D(uMacro, bp / 83.0);
        float forest = texture2D(uForest, worldUV(bp)).r;
        float slope = 1.0 - gN.y;
        float dens = smoothstep(1.3, 2.4, gh) * (1.0 - smoothstep(0.2, 0.32, slope)) * (1.0 - smoothstep(95.0, 150.0, gh));
        dens *= mix(1.0, 0.3, smoothstep(0.35, 0.8, forest));
        dens *= mix(0.45, 1.0, smoothstep(0.3, 0.62, mac2.a));
        vec2 cq = bp - uChalet.xy;
        vec2 cl = vec2(cq.x * uChalet.z - cq.y * uChalet.w, cq.x * uChalet.w + cq.y * uChalet.z);
        dens *= 1.0 - step(uChaletBox.x, cl.x) * step(cl.x, uChaletBox.y) * step(uChaletBox.z, cl.y) * step(cl.y, uChaletBox.w);
        float keep = step(fract(aOff.z * 7.31), dens);
        float fade = 1.0 - smoothstep(uRange.x, uRange.y, bd);
        float fadeIn = uRange.w > 0.0 ? smoothstep(uRange.z, uRange.w, bd) : 1.0;
        float bh = mix(0.22, 0.62, aOff.w * aOff.w) * mix(0.6, 1.3, mac2.a) * keep * fade * fadeIn;

        float yaw = aOff.z * 6.2831;
        vec2 fwd = vec2(cos(yaw), sin(yaw));
        vec2 sideV = vec2(-fwd.y, fwd.x);
        float t = position.y;
        float gust = texture2D(uMacro, bp / 55.0 + uTime * vec2(0.018, 0.007)).g;
        float sway = sin(uTime * 2.2 + bp.x * 0.37 + bp.y * 0.23 + aOff.w * 4.0) * 0.1;
        vec2 windDir = vec2(0.94, 0.34);
        vec2 bend = fwd * (0.15 + aOff.w * 0.3) + windDir * (smoothstep(0.4, 0.75, gust) * 0.75 + sway + 0.12);
        vec2 away = bp - uPlayer.xz;
        float pd = length(away);
        bend += away / max(pd, 1e-3) * (1.0 - smoothstep(0.25, 0.85, pd)) * 1.4 * step(uPlayer.y - gh, 2.4);
        float bl = length(bend);
        bend /= max(1.0, bl);
        float cv = t * t;
        float w = uWidth * (0.7 + aOff.w * 0.6) * (1.0 - t * 0.8);
        vec3 bpos;
        bpos.xz = bp + sideV * position.x * w + bend * cv * bh * 0.9;
        bpos.y = gh - 0.05 + t * bh * (1.0 - 0.4 * cv * min(bl, 1.0));

        vec3 bn = normalize(vec3(fwd.x, 0.0, fwd.y) + vec3(sideV.x, 0.0, sideV.y) * position.x * 1.4);
        vec3 objectNormal = normalize(mix(bn, gN, 0.6) + vec3(0.0, 0.3, 0.0));

        float dryAmt = clamp(smoothstep(0.5, 0.75, mac.b) * 0.65 + step(0.92, fract(aOff.w * 13.7)) * 0.7 + smoothstep(60.0, 130.0, gh) * 0.4, 0.0, 1.0);
        vec3 cBase = vec3(0.012, 0.025, 0.004), cMid = vec3(0.04, 0.095, 0.01), cTip = vec3(0.15, 0.21, 0.03);
        vec3 col = mix(cBase, cMid, smoothstep(0.0, 0.45, t));
        col = mix(col, cTip, smoothstep(0.45, 1.0, t));
        col = mix(col, vec3(0.26, 0.19, 0.06) * mix(0.45, 1.0, t), dryAmt);
        col *= mix(0.72, 1.18, fract(aOff.z * 3.7)) * mix(0.85, 1.1, mac.r);
        vGrassCol = col;
        vTransColor = mix(vec3(0.16, 0.24, 0.03), vec3(0.3, 0.24, 0.07), dryAmt) * smoothstep(0.1, 1.0, t);
      `).replace("#include <begin_vertex>","vec3 transformed = bpos;"),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTransColor;
varying vec3 vGrassCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vGrassCol;")},f.customProgramCacheKey=()=>"grass-v1";let v=new He(a,f);return v.frustumCulled=!1,v.receiveShadow=!0,v.castShadow=!1,v.userData.hideInReflection=!0,v}var po=16;function V_(n,e){let t=Li(n),i=[],s=[],r=[],o=[],a=[],l=[],c=[],h=new R,d=(y,E,b,x,S,P)=>(i.push(y.x,y.y,y.z),s.push(E.x,E.y,E.z),r.push(b,x),o.push(S,S,S),a.push(P),i.length/3-1),u=e?5:8,f=e?3:7;for(let y=0;y<=f;y++){let E=y/f*po*.97,b=.36*Math.pow(1-E/po,1.15)+.03;for(let x=0;x<=u;x++){let S=x/u*Math.PI*2;d(new R(Math.cos(S)*b,E-.4,Math.sin(S)*b),h.set(Math.cos(S),.12,Math.sin(S)).normalize(),x/u*2,E/2.5,1,E/po*.12)}}for(let y=0;y<f;y++)for(let E=0;E<u;E++){let b=y*(u+1)+E,x=b+1,S=b+u+1,P=S+1;l.push(b,S,x,x,S,P)}let m=new R(0,1,0),v=e?1:2,p=(y,E,b,x,S,P)=>{let C=new R(0,-1,0),F=i.length/3;for(let k=0;k<=v;k++){let B=k/v,D=y.clone().addScaledVector(E,b*B).addScaledVector(C,b*.16*B*B);for(let G of[-1,1]){let W=D.clone().addScaledVector(x,G),U=new R(W.x,0,W.z),N=U.length();N>.001&&U.divideScalar(N);let L=U.multiplyScalar(.85).add(new R(0,.45+S*.5,0)).normalize(),H=(.42+.58*B)*(.62+.38*Math.sqrt(S))*P;d(W,L,B,G<0?0:1,H,(S*.35+B*.4)*Math.min(1,b/3))}}for(let k=0;k<v;k++){let B=F+k*2;c.push(B,B+1,B+2,B+1,B+3,B+2)}},g=1.8+t()*.6,_=e?1.3:.6;for(;g<po-.6;){let y=(g-1.8)/(po-1.8),E=Math.pow(1-y,.92)*4.3+.5,b=e?4:5+Math.floor(t()*3),x=t()*Math.PI*2;for(let S=0;S<b;S++){let P=x+S/b*Math.PI*2+(t()-.5)*.6,C=new R(Math.cos(P),0,Math.sin(P)),F=-.22-y*.12+(t()-.5)*.25,k=new R(C.x,F,C.z).normalize(),B=E*(.82+t()*.36),D=B*.5+.35,G=C.clone().multiplyScalar(.12).add(new R(0,g,0)),W=new R().crossVectors(k,m).normalize();W.applyAxisAngle(k,(t()-.5)*.6).multiplyScalar(D*.5);let U=.85+t()*.3;p(G,k,B,W,y,U);{let N=new R().crossVectors(k,W).normalize().multiplyScalar(D*.32);p(G,k,B*.9,N,y,U*.9)}}g+=_*(.8+t()*.45)}for(let y=0;y<(e?2:3);y++){let E=y/3*Math.PI,b=new R(Math.cos(E),0,Math.sin(E)).multiplyScalar(.45);p(new R(0,po-1.6,0),m,2,b,1,1)}let w=new tt;return w.setAttribute("position",new We(i,3)),w.setAttribute("normal",new We(s,3)),w.setAttribute("uv",new We(r,2)),w.setAttribute("color",new We(o,3)),w.setAttribute("aSway",new We(a,1)),w.setIndex([...l,...c]),w.addGroup(0,l.length,0),w.addGroup(l.length,c.length,1),w.computeBoundingSphere(),w}var w0=`
  #include <begin_vertex>
  {
    vec3 ip = vec3(instanceMatrix[3].x, 0.0, instanceMatrix[3].z);
    float ph = dot(ip.xz, vec2(0.07, 0.05));
    float w = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.25;
    transformed.x += w * aSway * 0.6;
    transformed.z += w * aSway * 0.25;
  }
`;function W_(n,e){let t=new yt({map:n.barkA,normalMap:n.barkN,roughness:.92,metalness:0});t.normalScale.set(1.2,1.2),t.onBeforeCompile=s=>{qt(s),s.uniforms.uTime=ye.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uTime;`).replace("#include <begin_vertex>",w0)},t.customProgramCacheKey=()=>"bark-v1";let i=new yt({map:n.needles,side:Jt,vertexColors:!0,roughness:.78,metalness:0,alphaTest:.42,alphaToCoverage:e>0,color:new we(.78,.86,.72)});return i.onBeforeCompile=s=>{qt(s,{translucency:!0,noFlip:!0,spec:[.3,.12]}),s.uniforms.uTime=ye.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uTime;
varying vec3 vTransColor;`).replace("#include <begin_vertex>",w0+`
vTransColor = vec3(0.07, 0.1, 0.02) * color.r;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTransColor;`).replace("#include <alphatest_fragment>",`diffuseColor.a = min(1.0, diffuseColor.a * (1.0 + 2.2 * smoothstep(15.0, 220.0, length(vW - cameraPosition))));
#include <alphatest_fragment>`)},i.customProgramCacheKey=()=>"leaf-v1-"+(e>0?"a2c":"at"),[t,i]}var dh=class{constructor(e,t,i,s){this.scene=e,this.trees=t.slice(0,s.trees),this.nearR=s.treeNear,this.mats=W_(i,s.msaa),this.meshes=[];let r=[0,0,0];for(let c of this.trees)r[c.v]++;let o=new Ye,a=new Wt,l=new xi;this.matrices=this.trees.map(c=>(l.set(c.tilt,c.rot,c.tilt*.7),a.setFromEuler(l),o.compose(new R(c.x,c.y,c.z),a,new R(c.s,c.s*(.9+c.pr*7%1*.25),c.s)).clone()));for(let c=0;c<3;c++){let h=[];for(let d=0;d<2;d++){let u=new Un(V_(100+c*17,d),this.mats,Math.max(1,r[c]));u.count=0,u.castShadow=d===0,u.receiveShadow=!0,u.frustumCulled=!1,e.add(u),h.push(u)}this.meshes.push(h)}this.last=new R(1e9,0,0),this.grid=new Map;for(let c of this.trees){let h=Math.floor(c.x/8)+","+Math.floor(c.z/8);this.grid.has(h)||this.grid.set(h,[]),this.grid.get(h).push({x:c.x,z:c.z,r:.38*c.s+.25})}}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<36)return;this.last.copy(e);let i=this.nearR*this.nearR,s=this.meshes.map(r=>r.map(()=>0));this.trees.forEach((r,o)=>{let a=r.x-e.x,l=r.z-e.z,c=a*a+l*l<i?0:1;this.meshes[r.v][c].setMatrixAt(s[r.v][c]++,this.matrices[o])}),this.meshes.forEach((r,o)=>r.forEach((a,l)=>{a.count=s[o][l],a.instanceMatrix.needsUpdate=!0}))}colliders(e,t,i){let s=Math.floor(e/8),r=Math.floor(t/8);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.grid.get(s+a+","+(r+o));l&&i.push(...l)}}dispose(){for(let e of this.meshes)for(let t of e)this.scene.remove(t),t.geometry.dispose(),t.dispose();this.mats.forEach(e=>e.dispose())}};function Sn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new tt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=E0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let m=E0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function E0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ke(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let v=h.getComponent(u,m);a.setComponent(u+d,m,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function A0(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],u=e*.5,f=Math.log10(1/e),m=Math.pow(10,f),v=u*m;for(let g=0;g<r;g++){let _=i?i.getX(g):g,w="";for(let y=0,E=a.length;y<E;y++){let b=a[y],x=n.getAttribute(b),S=x.itemSize;for(let P=0;P<S;P++)w+=`${Math.trunc(x[d[P]](_)*m+v)},`}w in t?h.push(t[w]):(l.push(_),t[w]=o,h.push(o),o++)}let p=n.clone();for(let g in n.attributes)p.setAttribute(g,T0(n.attributes[g],l,c));for(let g in n.morphAttributes)p.morphAttributes[g]=n.morphAttributes[g].map(_=>T0(_,l,c));return p.setIndex(h),p}function T0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function $_(n){let e=on(n),t=(c,h,d)=>(e(c,h)+e(h+3.1,d-7.7)+e(d-1.7,c+5.3))/3,i=new ra(1,3);i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=A0(i);let s=i.attributes.position,r=new R,o=new Float32Array(s.count*3),a=1+n%3*.18,l=1-n%2*.12;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c).normalize();let h=1+.38*t(r.x*1.1,r.y*1.1,r.z*1.1)+.12*t(r.x*3.4,r.y*3.4,r.z*3.4)+.04*t(r.x*8,r.y*8,r.z*8);h=Math.min(h,1.05+.25*t(r.x*.6+9,r.y*.6,r.z*.6)),r.multiplyScalar(h),r.x*=a,r.z*=l,r.y*=.66,r.y<-.2&&(r.y=-.2+(r.y+.2)*.3),s.setXYZ(c,r.x,r.y,r.z);let d=.45+.55*Qt(-.3,.45,r.y);o[c*3]=o[c*3+1]=o[c*3+2]=d}return i.setAttribute("color",new Ke(o,3)),i.computeVertexNormals(),i.computeBoundingSphere(),i}function q_(n){let e=new yt({vertexColors:!0,roughness:.85,metalness:0});return e.onBeforeCompile=t=>{qt(t),Object.assign(t.uniforms,{tRockA:{value:n.rockA},tRockN:{value:n.rockN},uMacro:ye.uMacro}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWN;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
        vWN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWN;
        uniform sampler2D tRockA, tRockN, uMacro;`).replace("#include <map_fragment>",`
        vec3 Nw = normalize(vWN);
        vec3 bw = pow(abs(Nw), vec3(4.0)); bw /= dot(bw, vec3(1.0));
        float sc = 1.0 / 3.2;
        vec2 ux = vW.zy * sc, uy = vW.xz * sc, uz = vW.xy * sc;
        vec4 ax = texture2D(tRockA, ux), ay = texture2D(tRockA, uy), az = texture2D(tRockA, uz);
        vec4 alb = ax * bw.x + ay * bw.y + az * bw.z;
        vec3 tx = texture2D(tRockN, ux).xyz * 2.0 - 1.0;
        vec3 ty = texture2D(tRockN, uy).xyz * 2.0 - 1.0;
        vec3 tz = texture2D(tRockN, uz).xyz * 2.0 - 1.0;
        tx = vec3(tx.xy + Nw.zy, Nw.x);
        ty = vec3(ty.xy + Nw.xz, Nw.y);
        tz = vec3(tz.xy + Nw.xy, Nw.z);
        vec3 nW = normalize(tx.zyx * bw.x + ty.xzy * bw.y + tz.xyz * bw.z);
        float mn = texture2D(uMacro, vW.xz / 7.0).a;
        float moss = smoothstep(0.5, 0.85, Nw.y + (mn - 0.5) * 0.7) * (1.0 - smoothstep(60.0, 120.0, vW.y));
        vec3 rc = alb.rgb * vec3(0.95, 0.93, 0.9);
        rc = mix(rc, vec3(0.06, 0.09, 0.025) * (0.7 + mn * 0.6), moss * 0.85);
        float wet = 1.0 - smoothstep(0.0, 0.35, vW.y);
        rc *= mix(1.0, 0.55, wet);
        diffuseColor.rgb = rc * vColor.rgb;
        float rr = mix(mix(alb.a, 0.95, moss), 0.25, wet);
      `).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = rr;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);")},e.customProgramCacheKey=()=>"rock-v1",e}var fh=class{constructor(e,t,i,s){this.scene=e;let r=Li(555),o=new R,a=[],l=0;for(;a.length<s&&l++<s*200;){let u=r(),f=(r()-.5)*1100,m=(r()-.5)*1100;if(Math.hypot(f,m+20)>560||rr(f,m,2.5)||d0(f,m,2.5))continue;let v=t.sample(f,m);t.normal(f,m,o);let p=1-o.y,g;if(u<.55){if(v<-.7||v>2.6)continue;g=.25+Math.pow(r(),2.2)*2.2}else if(u<.82){if(v<3||v>120||p>.3||r()>.35)continue;g=.35+Math.pow(r(),2)*2.2}else{if(p<.18||p>.55||v>200)continue;g=1.2+Math.pow(r(),1.5)*4.5}a.push({x:f,z:m,y:v-g*.22,s:g,rot:r()*Math.PI*2,v:Math.floor(r()*4),tilt:(r()-.5)*.4})}this.items=a,this.mat=q_(i),this.meshes=[];let c=new Ye,h=new Wt,d=new xi;for(let u=0;u<4;u++){let f=a.filter(v=>v.v===u),m=new Un($_(300+u*13),this.mat,Math.max(1,f.length));f.forEach((v,p)=>{d.set(v.tilt,v.rot,v.tilt*.5),h.setFromEuler(d),c.compose(new R(v.x,v.y,v.z),h,new R(v.s,v.s,v.s)),m.setMatrixAt(p,c)}),m.count=f.length,m.castShadow=!0,m.receiveShadow=!0,m.computeBoundingSphere(),e.add(m),this.meshes.push(m)}this.grid=new Map;for(let u of a){if(u.s<.6)continue;let f=Math.floor(u.x/8)+","+Math.floor(u.z/8);this.grid.has(f)||this.grid.set(f,[]),this.grid.get(f).push({x:u.x,z:u.z,r:u.s*1,top:u.y+u.s*.62})}}colliders(e,t,i){let s=Math.floor(e/8),r=Math.floor(t/8);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.grid.get(s+a+","+(r+o));l&&i.push(...l)}}dispose(){for(let e of this.meshes)this.scene.remove(e),e.geometry.dispose(),e.dispose();this.mat.dispose()}};var ph=class extends He{constructor(e){let t=new yi(720,520),i=new It(512,512,{type:kt}),s=new Ye,r=new pt({uniforms:{mirrorSampler:{value:i.texture},normalSampler:{value:e},textureMatrix:{value:s},uTime:ye.uTime,uSunDir:ye.uSunDir,uSunCol:ye.uSunCol,uMoonDir:ye.uMoonDir,uMoonCol:ye.uMoonCol,uHeight:ye.uHeight,uSunVis:ye.uSunVis,uFogAway:ye.uFogAway,uFogSide:ye.uFogSide,uFogSun:ye.uFogSun,uFogDensity:ye.uFogDensity,uFogFalloff:ye.uFogFalloff},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 mirrorCoord;
        varying vec3 vW;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vW = wp.xyz;
          mirrorCoord = textureMatrix * wp;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:ls+Sd+Md+`
        uniform sampler2D mirrorSampler, normalSampler, uHeight;
        uniform float uTime;
        uniform vec3 uSunCol;
        uniform vec3 uMoonDir, uMoonCol;
        varying vec4 mirrorCoord;
        varying vec3 vW;
        vec3 waterSlope(vec2 p) {
          float t = uTime;
          vec3 n = texture2D(normalSampler, p / 7.0 + vec2(t * 0.011, t * 0.007)).xyz
                 + texture2D(normalSampler, p / 11.0 - vec2(t * 0.006, -t * 0.012)).xyz
                 + texture2D(normalSampler, p / 43.0 + vec2(t * 0.004, t * 0.003)).xyz * 1.4
                 + texture2D(normalSampler, p / 97.0 - vec2(t * 0.002, -t * 0.0025)).xyz * 1.6;
          n = n / 5.0 * 2.0 - 1.0;
          return n;
        }
        void main() {
          vec3 toEye = cameraPosition - vW;
          float dist = length(toEye);
          vec3 V = toEye / dist;
          vec3 sl = waterSlope(vW.xz);
          float s = 0.3 / (1.0 + dist * 0.012);
          vec3 N = normalize(vec3(sl.x * s, 1.0, sl.y * s));

          float ground = texture2D(uHeight, hmUV(vW.xz)).r;
          float depth = max(0.0, ${0 .toFixed(2)} - ground);
          float shore = smoothstep(0.0, 0.3, depth);

          vec2 distortion = N.xz * (1.4 / (dist + 30.0));
          vec3 refl = texture2D(mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion).rgb;
          float cosT = max(dot(V, N), 0.0);
          float F = (0.02 + 0.98 * pow(1.0 - cosT, 5.0)) * shore;

          float sv = sunVisAt(vW);
          vec3 Hh = normalize(uSunDir + V);
          float nh = max(dot(N, Hh), 0.0);
          float spec = pow(nh, 1400.0) * 90.0 + pow(nh, 160.0) * 2.0;
          vec3 sunSpec = uSunCol * spec * sv * shore * step(0.0, uSunDir.y);
          // reflet de la lune : un chemin argent\xE9 sur l'eau la nuit
          float nm = max(dot(N, normalize(uMoonDir + V)), 0.0);
          sunSpec += uMoonCol * (pow(nm, 700.0) * 30.0 + pow(nm, 80.0) * 0.8) * shore;

          float path = depth / max(V.y, 0.06);
          float T = exp(-path * 0.42);
          vec3 amb = uFogSide * 0.35 + uSunCol * 0.012 * sv;
          vec3 scatter = vec3(0.05, 0.16, 0.14) * amb;

          vec3 src = scatter * (1.0 - T) * (1.0 - F) + refl * F + sunSpec;
          float a = 1.0 - T * (1.0 - F);
          vec3 fc;
          float ff = fogAmount(vW, fc);
          src = src * (1.0 - ff) + fc * ff * a;
          gl_FragColor = vec4(src, a);
        }`,transparent:!0,depthWrite:!1,blending:uc,blendSrc:da,blendDst:no,blendSrcAlpha:da,blendDstAlpha:no});super(t,r),this.rotation.x=-Math.PI/2,this.position.set(Ii.x,0,Ii.z),this.rt=i,this.textureMatrix=s,this.scale_=.5,this.hidden=[],this.renderOrder=1;let o=new Vi,a=new R,l=new R,c=new R,h=new Ye,d=new R,u=new ft,f=new R,m=new R,v=new ft,p=new gi;this.mirrorCam=p,this.onBeforeRender=(g,_,w)=>{if(w===p||(l.setFromMatrixPosition(this.matrixWorld),c.setFromMatrixPosition(w.matrixWorld),h.extractRotation(this.matrixWorld),a.set(0,0,1).applyMatrix4(h),f.subVectors(l,c),f.dot(a)>0))return;f.reflect(a).negate().add(l),h.extractRotation(w.matrixWorld),d.set(0,0,-1).applyMatrix4(h).add(c),m.subVectors(l,d).reflect(a).negate().add(l),p.position.copy(f),p.up.set(0,1,0).applyMatrix4(h).reflect(a),p.lookAt(m),p.far=w.far,p.updateMatrixWorld(),p.projectionMatrix.copy(w.projectionMatrix),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),o.setFromNormalAndCoplanarPoint(a,l).applyMatrix4(p.matrixWorldInverse),u.set(o.normal.x,o.normal.y,o.normal.z,o.constant);let y=p.projectionMatrix;v.x=(Math.sign(u.x)+y.elements[8])/y.elements[0],v.y=(Math.sign(u.y)+y.elements[9])/y.elements[5],v.z=-1,v.w=(1+y.elements[10])/y.elements[14],u.multiplyScalar(2/u.dot(v)),y.elements[2]=u.x,y.elements[6]=u.y,y.elements[10]=u.z+1-.003,y.elements[14]=u.w,p.projectionMatrixInverse.copy(y).invert();let E=g.getRenderTarget(),b=g.shadowMap.autoUpdate;this.visible=!1;let x=this.hidden.map(S=>S.visible);for(let S of this.hidden)S.visible=!1;g.shadowMap.autoUpdate=!1,g.setRenderTarget(i),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(_,p),this.visible=!0,this.hidden.forEach((S,P)=>{S.visible=x[P]}),g.shadowMap.autoUpdate=b,g.setRenderTarget(E)}}setSize(e,t,i){this.rt.setSize(Math.max(64,Math.round(e*i)),Math.max(64,Math.round(t*i)))}};var mo=class n extends He{constructor(){let e=n.SkyShader,t=new pt({name:e.name,uniforms:Mn.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:_i,depthWrite:!1});super(new Ri(1,1,1),t),this.isSky=!0}};mo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new R},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Gn={turbidity:3.2,rayleigh:1.4,mie:.0045,g:.82},Ad=(n,e,t)=>Math.min(t,Math.max(e,n)),X_=[5804542996261093e-21,13562911419845635e-21,30265902468824876e-21],Y_=[18399918514433978e-2,27798023919660528e-2,40790479543861094e-2];function C0(n,e){let t=1e3*Math.max(0,1-Math.exp(-((1.6110731556870734-Math.acos(Ad(e.y,-1,1)))/1.5))),i=X_.map(p=>p*Gn.rayleigh),s=Y_.map(p=>.434*(.2*Gn.turbidity*1e-17)*p*Gn.mie),r=Math.acos(Math.max(0,n.y)),o=1/(Math.cos(r)+.15*Math.pow(93.885-r*180/Math.PI,-1.253)),a=8400*o,l=1250*o,c=[0,1,2].map(p=>Math.exp(-(i[p]*a+s[p]*l))),h=n.x*e.x+n.y*e.y+n.z*e.z,d=3/(16*Math.PI)*(1+Math.pow(h*.5+.5,2)),u=Gn.g*Gn.g,f=1/(4*Math.PI)*((1-u)/Math.pow(1-2*Gn.g*h+u,1.5)),m=[0,0,0],v=Ad(Math.pow(1-e.y,5),0,1);for(let p=0;p<3;p++){let g=(i[p]*d+s[p]*f)/(i[p]+s[p]),_=Math.pow(t*g*(1-c[p]),1.5);_*=1+(Math.pow(t*g*c[p],.5)-1)*v,m[p]=(_+.1*c[p])*.04+[0,3e-4,75e-5][p]}return{L:m,Fex:c}}function mh(n,e){return C0(n,e).L}function K_(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,20,64,64,64);t.addColorStop(0,"rgba(190,205,255,0.35)"),t.addColorStop(1,"rgba(190,205,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.beginPath(),e.arc(64,64,22,0,Math.PI*2),e.fillStyle="#f2f0e6",e.fill(),e.save(),e.clip();for(let[s,r,o,a]of[[56,56,8,.22],[70,60,6,.18],[62,72,7,.16],[74,74,4,.2],[52,68,4,.12],[69,50,3,.15]])e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fillStyle=`rgba(110,110,120,${a})`,e.fill();e.restore();let i=new vn(n);return i.colorSpace=ri,i}function Z_(){let e=new Float32Array(7200),t=new Float32Array(2400),i=new Float32Array(2400*3),s=7,r=()=>(s=s*16807%2147483647,s/2147483647),o=new R(.35,.55,-.76).normalize(),a=new R;for(let d=0;d<2400;d++){do{let f=r()*1.08-.08,m=r()*Math.PI*2,v=Math.sqrt(1-f*f);a.set(v*Math.cos(m),f,v*Math.sin(m))}while(d%3===0&&Math.abs(a.dot(o))>.16+r()*.2);e.set([a.x*3300,a.y*3300+60,a.z*3300],d*3),t[d]=Math.pow(r(),5);let u=r();i.set(u<.15?[1,.82,.62]:u<.35?[.72,.82,1]:[1,1,1],d*3)}let l=new tt;l.setAttribute("position",new Ke(e,3)),l.setAttribute("aMag",new Ke(t,1)),l.setAttribute("aCol",new Ke(i,3));let c=new pt({uniforms:{uOpacity:{value:0},uScale:{value:1},uTime:{value:0}},vertexShader:`
      attribute float aMag; attribute vec3 aCol;
      uniform float uScale, uTime;
      varying vec3 vCol; varying float vA;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.8 + 0.2 * sin(uTime * (1.3 + fract(position.x * 0.137) * 2.0) + position.z);
        vA = (0.22 + aMag * 1.6) * tw * smoothstep(-0.02, 0.12, normalize(position).y);
        vCol = aCol;
        gl_PointSize = (1.4 + aMag * 2.2) * uScale;
      }`,fragmentShader:`
      uniform float uOpacity;
      varying vec3 vCol; varying float vA;
      void main() {
        float a = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(vCol * vA * a * uOpacity, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:$i,fog:!1}),h=new is(l,c);return h.frustumCulled=!1,h.renderOrder=-2,h.visible=!1,h}var gh=class n{constructor(e,t){this.renderer=e,this.scene=t,this.sky=new mo,this.sky.scale.setScalar(4e3),t.add(this.sky),this.envSky=new mo,this.envSky.scale.setScalar(4e3),this.envScene=new Zs,this.envScene.add(this.envSky);for(let i of[this.sky,this.envSky]){let s=i.material.fragmentShader;if(!s.includes("gl_FragColor = vec4( texColor, 1.0 );"))throw new Error("Sky: point d'insertion manquant");i.material.fragmentShader=`uniform float uNightK;
`+s.replace("gl_FragColor = vec4( texColor, 1.0 );",`
        vec3 nightCol = mix(vec3(0.0042, 0.0064, 0.0135), vec3(0.0016, 0.0026, 0.0072), clamp(direction.y * 1.6, 0.0, 1.0));
        texColor = mix(texColor, nightCol, uNightK);
        gl_FragColor = vec4( min( texColor, vec3( 40.0 ) ), 1.0 );`);let r=i.material.uniforms;r.uNightK={value:0},r.turbidity.value=Gn.turbidity,r.rayleigh.value=Gn.rayleigh,r.mieCoefficient.value=Gn.mie,r.mieDirectionalG.value=Gn.g,r.cloudCoverage.value=.34,r.cloudDensity.value=.5,r.cloudElevation.value=.55,r.cloudScale.value=22e-5,r.cloudSpeed.value=25e-6}this.envSky.material.uniforms.showSunDisc.value=0,this.pmrem=new ao(e),this.envRT=null,this.sun=new Qr(16777215,1),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,this.sun.shadow.radius=2.5,t.add(this.sun,this.sun.target),this.moon=new Qr(10466303,0),this.moon.position.copy(ye.uMoonDir.value).multiplyScalar(1e3),this.moonFill=new ca(7309e3,724242,0),t.add(this.moon,this.moon.target,this.moonFill),this.moonDisc=new js(new _s({map:K_(),color:new we(2.2,2.3,2.5),transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.moonDisc.position.copy(ye.uMoonDir.value).multiplyScalar(1800),this.moonDisc.scale.setScalar(64),this.moonDisc.renderOrder=-1,t.add(this.moonDisc),this.stars=Z_(),t.add(this.stars),this.dir=new R,this.hour=18.9,this.exposure=.5}static sunDirection(e,t=new R){let i=(e-6)/14,s=rt.degToRad(57*Math.sin(Math.PI*i)-3.5),r=rt.degToRad(180-(e-13)*26.5);return t.set(Math.sin(r)*Math.cos(s),Math.sin(s),-Math.cos(r)*Math.cos(s))}setHour(e){this.hour=e;let t=n.sunDirection(e,this.dir);this.sky.material.uniforms.sunPosition.value.copy(t),this.envSky.material.uniforms.sunPosition.value.copy(t),ye.uSunDir.value.copy(t);let{Fex:i}=C0(new R(t.x,Math.max(t.y,0),t.z).normalize(),t),r=22*rt.smoothstep(t.y,.012,.085);this.sun.color.setRGB(i[0],i[1],i[2]);let o=Math.max(i[0],i[1],i[2]);this.sun.color.multiplyScalar(1/Math.max(o,1e-4)),this.sun.intensity=r*Math.pow(o,.6),ye.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);let a=rt.smoothstep(-t.y,-.03,.12);this.moon.intensity=.9*a,this.moonFill.intensity=.35*a,ye.uMoonCol.value.copy(this.moon.color).multiplyScalar(this.moon.intensity),this.moonDisc.material.opacity=a,this.moonDisc.visible=a>.01;let l=rt.smoothstep(-t.y,.04,.2);this.sky.material.uniforms.uNightK.value=l,this.envSky.material.uniforms.uNightK.value=l,this.stars.material.uniforms.uOpacity.value=l,this.stars.visible=l>.01;let c=.035,h=new _e(t.x,t.z).normalize(),d=(_,w)=>new R(_,c,w).normalize(),u=mh(d(h.x,h.y),t),f=mh(d(-h.y,h.x),t),m=mh(d(-h.x,-h.y),t);ye.uFogSun.value.setRGB(...u.map((_,w)=>Math.min(_,f[w]*1.6))),ye.uFogSide.value.setRGB(...f),ye.uFogAway.value.setRGB(...m),ye.uFogDensity.value=rt.lerp(1/4200,1/11e3,rt.smoothstep(t.y,.05,.6));let v=mh(new R(-h.x*.6,.8,-h.y*.6).normalize(),t),p=.2126*v[0]+.7152*v[1]+.0722*v[2],g=.2126*f[0]+.7152*f[1]+.0722*f[2];this.exposure=Ad(.36/Math.pow(Math.max((p+g)*.5,1e-4),.75),.18,6)}updateEnvironment(){let e=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,5e3),this.scene.environment=this.envRT.texture,e&&e.dispose()}followShadow(e,t){let i=this.sun.shadow.camera;i.right!==t&&(i.left=-t,i.right=t,i.top=t,i.bottom=-t,i.near=1,i.far=1400,i.updateProjectionMatrix());let s=2*t/this.sun.shadow.mapSize.x,r=this.dir,o=new Ye().lookAt(new R,r.clone().negate(),new R(0,1,0)),a=o.clone().invert(),l=e.clone().applyMatrix4(a);l.x=Math.round(l.x/s)*s,l.y=Math.round(l.y/s)*s,l.applyMatrix4(o),this.sun.target.position.copy(l),this.sun.position.copy(l).addScaledVector(r,700),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld()}tick(e){this.sky.material.uniforms.time.value=e,this.stars.material.uniforms.uTime.value=e}setPixelRatio(e){this.stars.material.uniforms.uScale.value=e}};function P0(n){let e=Li(4242),t=new Float32Array(n*3),i=new Float32Array(n),s=34;for(let l=0;l<n;l++)t[l*3]=(e()-.5)*s,t[l*3+1]=e(),t[l*3+2]=(e()-.5)*s,i[l]=e();let r=new tt;r.setAttribute("position",new Ke(t,3)),r.setAttribute("aRnd",new Ke(i,1));let o=new pt({uniforms:{uTime:ye.uTime,uCamPos:ye.uCamPos,uHeight:ye.uHeight,uSunDir:ye.uSunDir,uSunCol:ye.uSunCol,uSunVis:ye.uSunVis,uTile:{value:s},uScale:{value:1}},vertexShader:ls+`
      uniform float uTime, uTile, uScale;
      uniform vec3 uCamPos, uSunDir, uSunCol;
      uniform sampler2D uHeight, uSunVis;
      attribute float aRnd;
      varying float vA;
      varying vec3 vC;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.21 + aRnd * 40.0) * 2.0 + uTime * 0.35;
        p.z += cos(uTime * 0.17 + aRnd * 23.0) * 2.0 + uTime * 0.12;
        p.xz += uTile * floor((uCamPos.xz - p.xz) / uTile + 0.5);
        float gh = texture2D(uHeight, hmUV(p.xz)).r;
        p.y = max(gh, 0.0) + 0.2 + position.y * 3.2 + sin(uTime * 0.5 + aRnd * 9.0) * 0.3;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = -mv.z;
        gl_PointSize = clamp(uScale * (0.9 + aRnd) * 26.0 / d, 0.0, 9.0);
        vec3 V = normalize(p - cameraPosition);
        float phase = pow(max(dot(V, uSunDir), 0.0), 6.0);
        float sv = texture2D(uSunVis, worldUV(p.xz)).r;
        float edge = 1.0 - smoothstep(uTile * 0.32, uTile * 0.5, length(p.xz - uCamPos.xz));
        vA = edge * smoothstep(0.4, 2.0, d) * (0.08 + phase * 1.4) * sv;
        vC = uSunCol * 0.06;
      }`,fragmentShader:`
      varying float vA;
      varying vec3 vC;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float a = smoothstep(0.5, 0.0, length(c));
        gl_FragColor = vec4(vC * a * vA, 0.0);
      }`,transparent:!0,depthWrite:!1,blending:$i}),a=new is(r,o);return a.frustumCulled=!1,a.userData.hideInReflection=!0,a.renderOrder=2,a}function I0(){let n=on(808),e=360,t=14,i=880,s=2700,r=-40,o=[],a=[];for(let d=0;d<=t;d++){let u=d/t,f=i+(s-i)*Math.pow(u,1.3);for(let m=0;m<=e;m++){let v=m/e*Math.PI*2,p=Math.cos(v),g=Math.sin(v),_=0,w=1,y=2.2,E=0;for(let S=0;S<5;S++)_+=w*(1-Math.abs(n(p*y+u*1.7*(S+1),g*y-u*1.3))),E+=w,w*=.5,y*=2.1;_/=E;let b=Math.pow(Math.sin(Math.PI*Math.min(1,u*1.15)),.7),x=-40+(90+330*Math.pow(_,2.2))*b*(u<.08?u/.08:1);o.push(p*f,x,r+g*f)}}for(let d=0;d<t;d++)for(let u=0;u<e;u++){let f=d*(e+1)+u,m=f+1,v=f+e+1,p=v+1;a.push(f,m,v,m,p,v)}let l=new tt;l.setAttribute("position",new We(o,3)),l.setIndex(a),l.computeVertexNormals();let c=new yt({color:new we(.055,.07,.06),roughness:1,metalness:0});c.onBeforeCompile=d=>{qt(d,{noSunVis:!0}),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`
      float snowH = smoothstep(190.0, 280.0, vW.y + 50.0 * sin(vW.x * 0.011) * sin(vW.z * 0.017));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.53, 0.6), snowH * 0.8);`)},c.customProgramCacheKey=()=>"horizon-v1";let h=new He(l,c);return h.frustumCulled=!1,h}var j_=1.68,xh=class{constructor(e,t,i){this.camera=e,this.field=t,this.dom=i,this.pos=new R(Tt.x,t.sample(Tt.x,Tt.z),Tt.z),this.vel=new R,this.yaw=Tt.yaw,this.pitch=.02,this.onGround=!0,this.keys=new Set,this.joy=new _e,this.touchRun=!1,this.pad=new _e,this.padRun=!1,this.joyLean=!1,this.jumpReq=!1,this.enabled=!1,this.walkPhase=0,this.bob=0,this.locked=!1,this.dragging=!1,this.onStep=null,this.colliders=[],this.getColliders=null,this.sens=.0021,this.frozen=!1,this.lookHook=null,this.moved=0,this.ranTime=0,this.lookAmount=0,this.onJump=null,this.extraGround=null,this.maxWade=.85,this.onDeep=null,this.camY=null,this._bind()}_bind(){let e=i=>{this.enabled&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),this.keys.add(i.code),i.code==="Space"&&(this.jumpReq=!0))},t=i=>this.keys.delete(i.code);window.addEventListener("keydown",e),window.addEventListener("keyup",t),window.addEventListener("blur",()=>this.keys.clear()),document.addEventListener("pointerlockchange",()=>{if(this.locked=document.pointerLockElement===this.dom,this.locked&&!this.enabled){document.exitPointerLock(),this.onLateLock&&this.onLateLock();return}!this.locked&&this.enabled&&this.onUnlock&&this.onUnlock()}),document.addEventListener("mousemove",i=>{this.enabled&&(this.locked||this.dragging)&&this.look(i.movementX,i.movementY)}),this.dom.addEventListener("pointerdown",i=>{!this.enabled||i.pointerType==="touch"||!this.locked&&(i.button===2||!this.leftIsAction)&&(this.dragging=!0)}),this.dom.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("pointerup",i=>{i.pointerType!=="touch"&&(this.dragging=!1)})}look(e,t){this.lookHook&&this.lookHook(e,t)&&(e=0),this.lookAmount+=Math.hypot(e,t)*this.sens,this.yaw-=e*this.sens,this.pitch=rt.clamp(this.pitch-t*this.sens,-1.45,1.45)}async lock(){try{let e=this.dom.requestPointerLock&&this.dom.requestPointerLock();return e&&e.catch&&await e,!0}catch{return!1}}bindTouch(e,t,i){let s=null,r=null,o=0,a=0,l=0,c=0,h=56;e.addEventListener("pointerdown",u=>{u.pointerType!=="touch"||!this.enabled||(e.setPointerCapture(u.pointerId),u.clientX<window.innerWidth*.45&&s===null&&(!this.frozen||this.joyLean)?(s=u.pointerId,o=u.clientX,a=u.clientY,i.style.transform=`translate(${o-60}px, ${a-60}px)`,i.classList.add("on"),t.style.transform="translate(0px, 0px)"):r===null&&(r=u.pointerId,l=u.clientX,c=u.clientY))}),e.addEventListener("pointermove",u=>{if(u.pointerId===s){let f=u.clientX-o,m=u.clientY-a,v=Math.hypot(f,m);v>h&&(f*=h/v,m*=h/v),t.style.transform=`translate(${f}px, ${m}px)`,this.joy.set(f/h,-m/h)}else u.pointerId===r&&(this.look((u.clientX-l)*1.5,(u.clientY-c)*1.5),l=u.clientX,c=u.clientY)});let d=u=>{u.pointerId===s&&(s=null,this.joy.set(0,0),i.classList.remove("on")),u.pointerId===r&&(r=null)};e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d)}groundAt(e,t){let i=this.field.sample(e,t);if(rr(e,t)&&(i=Math.max(i,Oe.top)),this.extraGround){let s=this.extraGround(e,t);s!==null&&(i=Math.max(i,s))}return i}update(e){let t=this.keys,i=0,s=0;this.enabled&&!this.frozen&&((t.has("KeyW")||t.has("ArrowUp"))&&(s+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(s-=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(i-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(i+=1),i+=this.joy.x+this.pad.x,s+=this.joy.y+this.pad.y);let r=Math.hypot(i,s);r>1&&(i/=r,s/=r);let o=!this.frozen&&(t.has("ShiftLeft")||t.has("ShiftRight")||this.touchRun||this.padRun||this.joy.length()>.92),a=this.groundAt(this.pos.x,this.pos.z),l=a<.15,c=this.extraGround&&this.extraGround(this.pos.x,this.pos.z)!==null,h=rr(this.pos.x,this.pos.z)&&this.pos.y>Oe.top-.1||c,d=Math.max(0,-a),u=(o&&d<.5?6.2:2.7)*(l?.55-.3*Math.min(1,Math.max(0,(d-.3)/.6)):1),f=Math.sin(this.yaw),m=Math.cos(this.yaw),v=(-f*s+m*i)*u,p=(-m*s-f*i)*u,g=this.onGround?10:2.5,_=1-Math.exp(-g*e);this.vel.x+=(v-this.vel.x)*_,this.vel.z+=(p-this.vel.z)*_,this.vel.y-=19*e,this.jumpReq&&this.onGround&&!this.frozen&&this.enabled&&(this.vel.y=5,this.onGround=!1,this.onJump&&this.onJump()),this.jumpReq=!1;let w=this.pos.x,y=this.pos.z,E=w+this.vel.x*e,b=y+this.vel.z*e,x=this.groundAt(E,b),S=Math.hypot(E-w,b-y);if(S>1e-5){let N=Math.max(a,this.pos.y-.05),L=(x-N)/S,H=this.extraGround&&x-N<.26&&this.extraGround(E,b)!==null,$=x<-this.maxWade&&x<a;(L>.95&&x>N&&!H||$)&&(E=w,b=y,this.vel.x*=.2,this.vel.z*=.2,$&&this.onDeep&&this.onDeep(-x))}this.colliders.length=0,this.getColliders&&this.getColliders(E,b,this.colliders);for(let N of this.colliders){if(N.top!==void 0&&this.pos.y>N.top-.25)continue;if(N.box){let re=E-N.x,K=b-N.z,J=re*N.c-K*N.s,oe=re*N.s+K*N.c,be=N.hx+.3-Math.abs(J),ae=N.hz+.3-Math.abs(oe);be>0&&ae>0&&(be<ae?J=Math.sign(J||1)*(N.hx+.3):oe=Math.sign(oe||1)*(N.hz+.3),E=N.x+J*N.c+oe*N.s,b=N.z-J*N.s+oe*N.c);continue}let L=E-N.x,H=b-N.z,$=Math.hypot(L,H),j=N.r+.3;$<j&&$>1e-4&&(E=N.x+L/$*j,b=N.z+H/$*j)}let P=E,C=b+20,F=Math.hypot(P,C);F>lh&&(E=P/F*lh,b=C/F*lh-20),this.pos.x=E,this.pos.z=b,this.pos.y+=this.vel.y*e;let k=this.groundAt(E,b);for(let N of this.colliders){if(N.top===void 0||N.box)continue;Math.hypot(E-N.x,b-N.z)<N.r*.75&&this.pos.y>=N.top-.3&&(k=Math.max(k,N.top))}this.pos.y<=k?(this.pos.y=k,this.vel.y=0,this.onGround=!0):this.pos.y>k+.25?this.onGround=!1:this.vel.y<=0&&(this.pos.y=k,this.vel.y=0,this.onGround=!0);let B=Math.hypot(this.vel.x,this.vel.z);if(this.moved+=Math.hypot(E-w,b-y),o&&B>4&&(this.ranTime+=e),this.onGround&&B>.3){let N=this.walkPhase;this.walkPhase+=e*B*2.1,Math.floor(N/Math.PI)!==Math.floor(this.walkPhase/Math.PI)&&this.onStep&&this.onStep(o,l,h)}let D=this.onGround?Math.min(B/6,1):0;this.bob+=(D-this.bob)*(1-Math.exp(-6*e));let G=this.camera,W=Math.abs(Math.sin(this.walkPhase))*.055*this.bob,U=Math.cos(this.walkPhase)*.03*this.bob;this.camY===null||!this.onGround||Math.abs(this.camY-this.pos.y)>.6?this.camY=this.pos.y:this.camY+=(this.pos.y-this.camY)*(1-Math.exp(-e*16)),G.position.set(this.pos.x+m*U,this.camY+j_+W,this.pos.z-f*U),G.rotation.set(this.pitch,this.yaw,0,"YXZ")}};var vh=class{constructor(){this.ctx=null,this.muted=!1,this.day=1,this.nextBird=0}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination),this.master.gain.setTargetAtTime(this.muted?0:.9,t.currentTime,1.5);let i=t.sampleRate*4,s=t.createBuffer(1,i,t.sampleRate),r=t.createBuffer(1,i,t.sampleRate),o=s.getChannelData(0),a=r.getChannelData(0),l=0;for(let w=0;w<i;w++){let y=Math.random()*2-1;a[w]=y,l=(l+.02*y)/1.02,o[w]=l*3.5}this.white=r;let c=w=>{let y=t.createBufferSource();return y.buffer=w,y.loop=!0,y.start(),y},h=c(s);this.windLP=t.createBiquadFilter(),this.windLP.type="lowpass",this.windLP.frequency.value=380,this.windG=t.createGain(),this.windG.gain.value=.22,h.connect(this.windLP).connect(this.windG).connect(this.master);let d=c(r),u=t.createBiquadFilter();u.type="bandpass",u.frequency.value=2800,u.Q.value=.5,this.leavesG=t.createGain(),this.leavesG.gain.value=.012,d.connect(u).connect(this.leavesG).connect(this.master);let f=c(s),m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=650,m.Q.value=1.4,this.waterG=t.createGain(),this.waterG.gain.value=0,f.connect(m).connect(this.waterG).connect(this.master);let v=t.createBuffer(1,t.sampleRate,t.sampleRate),p=v.getChannelData(0),g=Math.floor(t.sampleRate/16);for(let w=0;w<p.length;w++){let y=w%g;p[w]=y<240?(Math.random()*2-1)*Math.exp(-y/35):0}let _=(w,y)=>{let E=c(v),b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=w,b.Q.value=y;let x=t.createGain();return x.gain.value=0,E.connect(b).connect(x).connect(this.master),{src:E,g:x}};this.reelSnd=_(3200,1.2),this.dragSnd=_(5200,.9),this.dragSnd.src.playbackRate.value=4.2}_ok(){return this.ctx&&this.ctx.state==="running"}reel(e){if(!this._ok())return;let t=this.ctx.currentTime;this.reelSnd.g.gain.setTargetAtTime(e>0?.13:0,t,.03),e>0&&this.reelSnd.src.playbackRate.setTargetAtTime(.7+e*.8,t,.05)}drag(e,t=1){this._ok()&&this.dragSnd.g.gain.setTargetAtTime(e?.1*t:0,this.ctx.currentTime,.04)}_noise(e,t,i,s,r,o,a=.005){let l=this.ctx,c=l.createBufferSource();c.buffer=this.white;let h=l.createBiquadFilter();h.type=i,h.frequency.value=s,h.Q.value=r;let d=l.createGain();return d.gain.setValueAtTime(0,e),d.gain.linearRampToValueAtTime(o,e+a),d.gain.exponentialRampToValueAtTime(4e-4,e+t),c.connect(h).connect(d).connect(this.master),c.start(e,Math.random()*3,t+.05),h}_tone(e,t,i,s,r,o="sine"){let a=this.ctx,l=a.createOscillator();l.type=o,l.frequency.setValueAtTime(t,e),l.frequency.exponentialRampToValueAtTime(i,e+s);let c=a.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(r,e+.008),c.gain.exponentialRampToValueAtTime(4e-4,e+s),l.connect(c).connect(this.master),l.start(e),l.stop(e+s+.05)}whoosh(e){if(!this._ok())return;let t=this.ctx.currentTime,i=this._noise(t,.35,"bandpass",900,1.5,.06+e*.08,.06);i.frequency.setValueAtTime(600,t),i.frequency.exponentialRampToValueAtTime(2400,t+.25)}plop(e=.3,t=10){if(!this._ok())return;let i=this.ctx.currentTime+Math.min(t/340,.15),s=Math.min(1,6/(t+3));this._tone(i,700-e*300,180,.12+e*.1,.09*s*(.6+e)),this._noise(i,.15+e*.35,"lowpass",1200+e*1500,.7,.08*s*(.4+e))}tick(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(e,1300,900,.06,.03)}bell(e=1){if(!this._ok())return;let t=this.ctx.currentTime,i=(s,r)=>{this._tone(t+s,2480,2465,.55,.03*r,"sine"),this._tone(t+s,3720,3700,.32,.016*r,"sine")};i(0,e),e>.6&&(i(.12,e*.9),i(.25,e*.75),i(.4,e*.6))}snap(){if(!this._ok())return;let e=this.ctx.currentTime;this._noise(e,.12,"highpass",2500,.7,.25,.002),this._tone(e,2400,300,.25,.05,"triangle")}door(e){if(!this._ok())return;let t=this.ctx.currentTime;if(e){let i=this._noise(t,.55,"bandpass",520,9,.05,.08);i.frequency.setValueAtTime(420,t),i.frequency.linearRampToValueAtTime(760,t+.3),i.frequency.linearRampToValueAtTime(560,t+.5),this._tone(t+.02,310,360,.4,.012,"sawtooth")}else this._noise(t+.25,.18,"lowpass",380,.8,.2,.003),this._tone(t+.25,140,70,.16,.06,"sine")}thud(e=1){if(!this._ok())return;let t=this.ctx.currentTime;this._noise(t,.14,"lowpass",500,.7,.12*e,.004),this._tone(t,180,90,.12,.04*e)}rustle(){if(!this._ok())return;let e=this.ctx.currentTime;this._noise(e,.22,"highpass",1800,.6,.035,.03)}chime(e){if(!this._ok())return;let t=this.ctx.currentTime,i={step:[[880,0],[1320,.09]],catch:[[523,0],[659,.1],[784,.2],[1047,.32]],level:[[392,0],[523,.12],[659,.24],[784,.36],[1047,.5]],bite:[[740,0],[740,.12]],fail:[[392,0],[311,.16]]}[e]||[];for(let[s,r]of i)this._tone(t+r,s,s*.998,e==="level"?.5:.3,e==="bite"?.05:.06,"triangle")}setMuted(e){this.muted=e,this.ctx&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.3)}update(e,t,i){if(!this.ctx||this.ctx.state!=="running")return;let s=this.ctx.currentTime;this.windLP.frequency.setTargetAtTime(260+t*520,s,.4),this.windG.gain.setTargetAtTime(.12+t*.22,s,.5),this.leavesG.gain.setTargetAtTime(.004+t*.02,s,.5),this.waterG.gain.setTargetAtTime(i*(.05+.03*Math.sin(e*.9)),s,.4),e>this.nextBird&&(this.nextBird=e+2.5+Math.random()*7/Math.max(this.day,.15),Math.random()<this.day&&this.bird())}bird(){let e=this.ctx,t=e.createStereoPanner?e.createStereoPanner():null,i=e.createGain();i.gain.value=0,t?(t.pan.value=Math.random()*1.6-.8,i.connect(t).connect(this.master)):i.connect(this.master);let s=.015+Math.random()*.03,r=2600+Math.random()*2400,o=2+Math.floor(Math.random()*5),a=e.currentTime+.05,l=Math.random();for(let c=0;c<o;c++){let h=e.createOscillator();h.type="sine";let d=r*(.9+Math.random()*.25),u=.05+Math.random()*.09;h.frequency.setValueAtTime(d,a),l<.5?h.frequency.exponentialRampToValueAtTime(d*1.45,a+u):h.frequency.exponentialRampToValueAtTime(d*.7,a+u);let f=e.createGain();f.gain.value=0,f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(s,a+.012),f.gain.exponentialRampToValueAtTime(5e-4,a+u),h.connect(f).connect(i),h.start(a),h.stop(a+u+.02),a+=u+.04+Math.random()*.12}i.gain.value=1}step(e,t,i){if(!this.ctx||this.ctx.state!=="running")return;let s=this.ctx;if(i){let h=s.currentTime;this._tone(h,160+Math.random()*40,90,.12,e?.12:.08),this._noise(h,.08,"bandpass",900,1.5,e?.06:.04,.003);return}let r=s.createBufferSource();r.buffer=this.white;let o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=t?700:1500+Math.random()*900,o.Q.value=t?1.2:.8;let a=s.createGain(),l=s.currentTime,c=(e?.09:.055)*(t?1.6:1);a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(c,l+.015),a.gain.exponentialRampToValueAtTime(5e-4,l+(t?.25:.14)),r.connect(o).connect(a).connect(this.master),r.start(l,Math.random()*3,.3)}};var L0=1.1;function go(n,e,t,i,s,r){let o=new Ri(n,e,t),a=o.attributes.uv,l=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let d=0;d<6;d++)for(let u=0;u<4;u++){let f=d*4+u;a.setXY(f,a.getX(f)*l[d][0]/L0,a.getY(f)*l[d][1]/L0)}let c=o.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h[d*3]=i,h[d*3+1]=s,h[d*3+2]=r;return o.setAttribute("aWood",new Ke(h,3)),o}function yh(n,e,t="wood-v1",i=null){let s=new yt({roughness:.9,metalness:0});return s.onBeforeCompile=r=>{qt(r),r.uniforms.tWoodA={value:n},r.uniforms.tWoodN={value:e},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aWood;
varying vec2 vWUv;
varying float vTint;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vWUv = uv + aWood.xy; vTint = aWood.z;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tWoodA, tWoodN;
varying vec2 vWUv;
varying float vTint;`).replace("#include <map_fragment>",`
        vec4 wa = texture2D(tWoodA, vWUv);
        float wet = 1.0 - smoothstep(-0.05, 0.25, vW.y);
        float under = 1.0 - smoothstep(-0.25, 0.0, vW.y);
        vec3 wc = wa.rgb * vTint;
        wc = mix(wc, wc * vec3(0.45, 0.5, 0.36), wet);
        wc = mix(wc, vec3(0.035, 0.05, 0.02), under * 0.7);
        diffuseColor.rgb = wc;
        float wr = mix(wa.a, 0.45, wet);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = wr;").replace("#include <normal_fragment_maps>",`
        {
          vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
          vec2 st0 = dFdx(vWUv), st1 = dFdy(vWUv);
          vec3 N0 = normal;
          vec3 q1p = cross(q1, N0), q0p = cross(N0, q0);
          vec3 T = q1p * st0.x + q0p * st1.x, B = q1p * st0.y + q0p * st1.y;
          float det = max(dot(T, T), dot(B, B));
          float sc = det == 0.0 ? 0.0 : inversesqrt(det);
          vec3 mn = texture2D(tWoodN, vWUv).xyz * 2.0 - 1.0;
          normal = normalize(T * (mn.x * sc) + B * (mn.y * sc) + N0 * mn.z);
        }`),i&&i(r)},s.customProgramCacheKey=()=>t,s}var J_=n=>yh(n.woodA,n.woodN);function F0(n,e){let t=Li(808),i=[],s=new Ye,r=new Wt,o=new xi,a=new R(1,1,1),l=Math.atan2(Oe.ux,Oe.uz),c=(g,_)=>({x:Oe.x+Oe.ux*g+Oe.uz*_,z:Oe.z+Oe.uz*g-Oe.ux*_}),h=(g,_,w,y,E,b=0,x=0,S=0)=>{let P=c(_,y);o.set(b,l+(E?Math.PI/2:0)+x,S,"YXZ"),r.setFromEuler(o),s.compose(new R(P.x,w,P.z),r,a),g.applyMatrix4(s),i.push(g)},d=Oe.top,u=.165,f=.014;for(let g=u/2;g<Oe.len;g+=u+f){let _=Oe.half*2+.06+(t()-.5)*.06,w=.78+t()*.32-(t()<.06?.2:0),y=go(_,.038,u-t()*.01,t()*7,t()*7,w);h(y,g,d-.019+(t()-.5)*.008,(t()-.5)*.04,!1,0,(t()-.5)*.012,(t()-.5)*.012)}for(let g of[-.95,0,.95])h(go(Oe.len,.17,.08,t()*5,t()*5,.75),Oe.len/2,d-.038-.085,g,!0);let m=[];for(let g=.3;g<=Oe.len-.1;g+=3.1)m.push(g);m.push(Oe.len-.12),m.forEach((g,_)=>{let w=_===m.length-1;for(let y of[-1.06,1.06]){let E=c(g,y),b=n.sample(E.x,E.z)-.6,x=w?d+.55:d-.04,S=x-b;if(S<.15)continue;let P=go(S,.17,.17,t()*5,t()*5,.7+t()*.2);h(P,g,(x+b)/2,y,!1,0,0,Math.PI/2+(t()-.5)*.03)}h(go(2.3,.15,.1,t()*5,t()*5,.72),g,d-.038-.17-.075,0,!1)});let v=Sn(i);i.forEach(g=>g.dispose()),v.computeBoundingSphere();let p=new He(v,J_(e));return p.castShadow=!0,p.receiveShadow=!0,p}var wn={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,VIEW:8,MENU:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},Q_={action:{key:["clic"],pad:["RT","A"]},rod:{key:["F"],pad:["Y"]},reel:{key:["R"],pad:["B"]},keep:{key:["G"],pad:["X"]},release:{key:["R"],pad:["B"]},jump:{key:["Espace"],pad:["A"]},use:{key:["E"],pad:["A"]},run:{key:["Maj"],pad:["L3"]},bag:{key:["B"],pad:["LB"]},journal:{key:["J"],pad:["RB"]},photo:{key:["H"],pad:["VIEW"]},menu:{key:["\xC9chap"],pad:["MENU"]},sound:{key:["M"],pad:[]},hour:{key:["T","Y"],pad:["DPAD_H"]},next:{key:["Entr\xE9e"],pad:["A"]},go:{key:["Entr\xE9e"],pad:["X"]},skip:{key:["P"],pad:["UP"]},close:{key:["\xC9chap"],pad:["B"]},closeJournal:{key:["J"],pad:["B"]},closeBag:{key:["B"],pad:["B"]},presets:{key:["1\u20137"],pad:[]},move:{key:["KeyW","KeyA","KeyS","KeyD"],pad:["LS"]},look:{key:["souris"],pad:["RS"]},lean:{key:["KeyA","KeyD"],pad:["LS_H"]}},_h=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),D0={A:["A","xa"],B:["B","xb"],X:["X","xx"],Y:["Y","xy"]},eb={A:["\u2715","pa"],B:["\u25CB","pb"],X:["\u25A1","px"],Y:["\u25B3","py"]},N0={xbox:{LB:"LB",RB:"RB",LT:"LT",RT:"RT",L3:"L3",R3:"R3",VIEW:"View",MENU:"Menu"},ps:{LB:"L1",RB:"R1",LT:"L2",RT:"R2",L3:"L3",R3:"R3",VIEW:"Create",MENU:"Options"}};function k0(n){let e=(t,i,s,r,o)=>`<rect x="${i}" y="${s}" width="${r}" height="${o}" rx="1.2" fill="${n.includes(t)?"currentColor":"rgba(255,255,255,.35)"}"/>`;return`<svg viewBox="0 0 18 18" aria-hidden="true">${e("u",6.5,.5,5,6.5)}${e("d",6.5,11,5,6.5)}${e("l",.5,6.5,6.5,5)}${e("r",11,6.5,6.5,5)}<rect x="6.5" y="6.5" width="5" height="5" fill="rgba(255,255,255,.35)"/></svg>`}var U0='<svg viewBox="0 0 14 20" aria-hidden="true"><rect x="1" y="1" width="12" height="18" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 1v7M1.5 8h11" stroke="currentColor" stroke-width="1.2"/><path d="M1.8 7.5V6.5a5.2 5.2 0 0 1 5.2-5.2v6.2z" fill="currentColor"/></svg>',Rd=class{constructor(){if(this.touchCapable=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window),this.device=this.touchCapable?"touch":"kbm",this.padKind="xbox",this.padIndex=-1,this.listeners=[],this.layout={},this.cur=new Array(17).fill(!1),this.prev=new Array(17).fill(!1),this.ls={x:0,y:0},this.rs={x:0,y:0},this.rt=0,this.lt=0,this.connected=!1,this.rumbleOn=!0,this._rumbleT=0,this.repeat={dir:null,t:0},this.nav={key:null,x:0,y:0,el:null},typeof window>"u")return;this._guessLayout();let e=()=>this._setDevice("kbm");window.addEventListener("keydown",t=>{/^Key[A-Z]$/.test(t.code)&&t.key&&t.key.length===1&&(this.layout[t.code]=t.key.toUpperCase()),e()},!0),window.addEventListener("mousemove",t=>{Math.abs(t.movementX)+Math.abs(t.movementY)>3&&e()},!0),window.addEventListener("pointerdown",t=>this._setDevice(t.pointerType==="touch"?"touch":"kbm"),!0),window.addEventListener("gamepadconnected",t=>{this.connected=!0,t.gamepad&&this._kind(t.gamepad)}),window.addEventListener("gamepaddisconnected",t=>{t.gamepad.index===this.padIndex&&(this.padIndex=-1,this.connected=!1,this.cur.fill(!1),this.prev.fill(!1),this.ls.x=this.ls.y=this.rs.x=this.rs.y=0,this._emit("disconnect"),this.device==="pad"&&this._setDevice(this.touchCapable?"touch":"kbm"))})}on(e){this.listeners.push(e)}_emit(e,t){for(let i of this.listeners)i(e,t)}_setDevice(e){e!==this.device&&(this.device=e,typeof document<"u"&&(document.body.classList.remove("dev-kbm","dev-touch","dev-pad"),document.body.classList.add("dev-"+e),this.refresh(document)),this._emit("device",e))}applyBodyClass(){document.body.classList.add("dev-"+this.device)}_kind(e){let t=(e&&e.id||"").toLowerCase();this.padKind=/054c|playstation|dualsense|dualshock/.test(t)?"ps":"xbox"}async _guessLayout(){let e=(navigator.language||"").toLowerCase();/^fr(-fr|-be)?$/.test(e)&&Object.assign(this.layout,{KeyQ:"A",KeyA:"Q",KeyW:"Z",KeyZ:"W",KeyM:",",Semicolon:"M"}),/^de|^fr-ch/.test(e)&&Object.assign(this.layout,{KeyY:"Z",KeyZ:"Y"});try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap){let t=await navigator.keyboard.getLayoutMap();for(let i of["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyZ"])t.get(i)&&(this.layout[i]=t.get(i).toUpperCase());typeof document<"u"&&this.refresh(document)}}catch{}}keyName(e){return/^Key[A-Z]$/.test(e)?this.layout[e]||e.slice(3):e}tag(e){return`<span class="gl" data-a="${e}">${this.glyph(e)}</span>`}glyph(e,t=this.device){let i=Q_[e];if(!i)return"";if(t==="pad")return i.pad.length?this.padGlyph(i.pad[0]):"";if(t==="touch")return"";if(e==="move")return["KeyW","KeyA","KeyS","KeyD"].map(r=>this.keyName(r)).join("");let s=i.key;return e==="lean"?`<kbd>${_h(this.keyName(s[0]))}</kbd><kbd>${_h(this.keyName(s[1]))}</kbd>`:s[0]==="clic"?`<kbd class="ms">${U0}Clic</kbd>`:s[0]==="souris"?`<kbd class="ms">${U0}Souris</kbd>`:s.map(r=>`<kbd>${_h(this.keyName(r))}</kbd>`).join(e==="hour"?" / ":"")}padGlyph(e){let t=this.padKind==="ps";if(D0[e]){let[i,s]=(t?eb:D0)[e];return`<span class="pg face ${s}">${i}</span>`}return N0.xbox[e]?`<span class="pg sh">${N0[this.padKind][e]}</span>`:e==="DPAD_H"?`<span class="pg dp">${k0("lr")}</span>`:["UP","DOWN","LEFT","RIGHT"].includes(e)?`<span class="pg dp">${k0(e[0].toLowerCase())}</span>`:e==="LS"||e==="RS"?`<span class="pg st">${e[0]}</span>`:e==="LS_H"?'<span class="pg st">L</span><span class="pg ar">\u25C0 \u25B6</span>':`<span class="pg sh">${_h(e)}</span>`}refresh(e){for(let t of e.querySelectorAll(".gl[data-a]"))t.innerHTML=this.glyph(t.dataset.a)}poll(e){this.prev=this.cur.slice();let t=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[],i=this.padIndex>=0?t[this.padIndex]:null;for(let a of t)if(!(!a||!a.connected||i&&a.index===i.index)&&(a.buttons.some(l=>l.pressed)||a.axes.some(l=>Math.abs(l)>.6))){i=a;break}if(!i||!i.connected)return this.cur.fill(!1),this.ls.x=this.ls.y=this.rs.x=this.rs.y=0,this.rt=this.lt=0,!1;i.index!==this.padIndex&&(this.padIndex=i.index,this._kind(i),this.connected=!0);let s=i.buttons;for(let a=0;a<17;a++){let l=s[a];if(!l){this.cur[a]=!1;continue}a===wn.LT||a===wn.RT?this.cur[a]=l.value>(this.prev[a]?.25:.45)||l.pressed&&l.value===0:this.cur[a]=l.pressed}this.lt=s[wn.LT]?s[wn.LT].value:0,this.rt=s[wn.RT]?s[wn.RT].value:0;let r=(a,l)=>{let c=Math.hypot(a,l);if(c<.16)return[0,0];let h=Math.min(1,(c-.16)/.8)/c;return[a*h,l*h]};return[this.ls.x,this.ls.y]=r(i.axes[0]||0,i.axes[1]||0),[this.rs.x,this.rs.y]=r(i.axes[2]||0,i.axes[3]||0),(this.cur.some((a,l)=>a&&!this.prev[l])||Math.hypot(this.ls.x,this.ls.y)>.5||Math.hypot(this.rs.x,this.rs.y)>.5)&&this._setDevice("pad"),this._gp=i,this._rumbleT=Math.max(0,this._rumbleT-e),!0}down(e){return this.cur[wn[e]]}pressed(e){return this.cur[wn[e]]&&!this.prev[wn[e]]}released(e){return!this.cur[wn[e]]&&this.prev[wn[e]]}navDir(e){let t=null;this.down("UP")||this.ls.y<-.6?t="up":this.down("DOWN")||this.ls.y>.6?t="down":this.down("LEFT")||this.ls.x<-.6?t="left":(this.down("RIGHT")||this.ls.x>.6)&&(t="right");let i=this.repeat;return t!==i.dir?(i.dir=t,i.t=.4,t):t?(i.t-=e,i.t<=0?(i.t=.12,t):null):null}rumble(e,t,i){if(!this.rumbleOn||this.device!=="pad"||!this._gp)return;let s=this._gp.vibrationActuator;if(!(!s||!s.playEffect))try{s.playEffect("dual-rumble",{startDelay:0,duration:i,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,t)})}catch{}}hum(e,t){this._rumbleT>0||(this._rumbleT=.11,(e>.02||t>.02)&&this.rumble(e,t,140))}navigate(e,t,i){if(e!==this.navRoot&&(this._clearFocus(),this.navRoot=e,this._enterT=.05),!e)return!1;let s=this._cands(e);if(this._enterT>0&&(this._enterT-=t,this._enterT<=0&&this.device==="pad"&&!s.includes(document.activeElement))){let a=e.querySelector("#play:not([disabled])")||s.find(l=>l.classList.contains("primary"))||s[0];a&&this._focus(a)}let r=document.activeElement;s.includes(r)||(r=null,this.nav.key&&(r=s.find(a=>O0(a)===this.nav.key)||null),!r&&this.nav.el&&this.device==="pad"&&(r=tb(s,this.nav.x,this.nav.y)),r&&this.device==="pad"&&this._focus(r));let o=this.navDir(t);if(o){let a=r?ib(s,r,o):e.querySelector("#play:not([disabled])")||s.find(l=>l.classList.contains("primary"))||s[0];return a&&this._focus(a),!0}if(this.pressed("A")&&r)return this._remember(r),r.click(),!0;if(this.pressed("B")&&i)return i(),!0;if(Math.abs(this.rs.y)>.1){let a=B0(r||e)||B0(e.querySelector(".mcard")||e);a&&(a.scrollTop+=this.rs.y*900*t)}return!1}_cands(e){return[...e.querySelectorAll("button, [data-nav]")].filter(t=>!t.disabled&&t.getClientRects().length>0&&!t.closest("[hidden], [inert]")&&getComputedStyle(t).visibility!=="hidden")}focusEl(e){e&&this._focus(e)}_focus(e){this.nav.el&&this.nav.el!==e&&this.nav.el.classList.remove("padfocus"),e.classList.add("padfocus"),e.focus({preventScroll:!0}),e.scrollIntoView({block:"nearest",inline:"nearest"}),this._remember(e)}_remember(e){let t=e.getBoundingClientRect();this.nav={key:O0(e),x:t.left+t.width/2,y:t.top+t.height/2,el:e}}_clearFocus(){this.nav.el&&this.nav.el.classList.remove("padfocus"),this.nav={key:null,x:0,y:0,el:null}}};function O0(n){if(n.id)return"#"+n.id;let e=Object.entries(n.dataset).map(([t,i])=>t+"="+i).join("|");return n.tagName+"|"+(e||n.textContent.trim().slice(0,40))}function Cd(n){let e=n.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2,r:e}}function tb(n,e,t){let i=null,s=1/0;for(let r of n){let o=Cd(r),a=Math.hypot(o.x-e,o.y-t);a<s&&(s=a,i=r)}return i}function ib(n,e,t){let i=Cd(e),s=null,r=1/0;for(let o of n){if(o===e)continue;let a=Cd(o),l=a.x-i.x,c=a.y-i.y,h,d,u;if(t==="up"||t==="down"?(h=t==="down"?c:-c,u=Math.min(i.r.right,a.r.right)-Math.max(i.r.left,a.r.left)>0,d=u?Math.abs(l)*.3:Math.abs(l)*2):(h=t==="right"?l:-l,u=Math.min(i.r.bottom,a.r.bottom)-Math.max(i.r.top,a.r.top)>0,d=u?Math.abs(c)*.3:Math.abs(c)*3),h<4)continue;let f=h+d;f<r&&(r=f,s=o)}return s}function B0(n){for(let e=n;e&&e!==document.body;e=e.parentElement){let t=getComputedStyle(e);if(/(auto|scroll)/.test(t.overflowY)&&e.scrollHeight>e.clientHeight+2)return e}return null}var dt=new Rd,Re=n=>dt.tag(n);var H0={ver:{id:"ver",name:"Ver de terre",short:"Ver",level:1,float:!0,desc:"Sous un bouchon. Presque tous les poissons en veulent, surtout les gardons et les perches.",tip:"Lance, puis attends sans mouliner : surveille le bouchon."},cuillere:{id:"cuillere",name:"Cuill\xE8re tournante",short:"Cuill\xE8re",level:2,lure:!0,desc:"Leurre en m\xE9tal qui brille en tournant. Les carnassiers (brochet, perche, truite) l'attaquent.",tip:"Lance, puis mouline doucement : le leurre doit bouger pour attirer les poissons."},mouche:{id:"mouche",name:"Mouche s\xE8che",short:"Mouche",level:3,fly:!0,desc:"Flotte \xE0 la surface. Id\xE9ale pour les truites qui gobent, \xE0 l'aube et au cr\xE9puscule.",tip:"Pose-la pr\xE8s des ronds dans l'eau et ferre d\xE8s que l'eau \xE9clate."},alevin:{id:"alevin",name:"Alevin (vif)",short:"Vif",level:2,float:!0,live:!0,desc:"Un petit poisson vivant sous un gros flotteur : l'app\xE2t des brochets et des grosses perches.",tip:"Quand le flotteur part sur le c\xF4t\xE9, attends qu'il plonge pour ferrer : le brochet doit avaler le vif."},asticot:{id:"asticot",name:"Asticots",short:"Asticots",level:2,float:!0,desc:"Petites larves blanches tr\xE8s appr\xE9ci\xE9es des gardons, chevesnes et truites.",tip:"Deux ou trois sur un petit hame\xE7on, au flotteur ou au fond."},mais:{id:"mais",name:"Ma\xEFs doux",short:"Ma\xEFs",level:3,float:!0,desc:"Grains jaunes et sucr\xE9s : carpes, tanches et gros gardons en raffolent.",tip:"Deux grains sur un hame\xE7on moyen, pos\xE9s pr\xE8s du fond."},bouillette:{id:"bouillette",name:"Bouillette",short:"Bouillette",level:5,desc:"Boule de farine et d'\u0153ufs cuite, trop grosse pour les petits poissons : l'app\xE2t des grosses carpes.",tip:"Au fond, avec un fil solide. Les carpes mordent surtout le soir et la nuit."}},an=[{id:"gardon",name:"Gardon",latin:"Rutilus rutilus",min:.06,max:.75,K:1.35,depth:[.4,5],baits:{ver:1,cuillere:.06,mouche:.35,alevin:0,asticot:1.3,mais:.7,bouillette:0},layer:.8,hook:[1,2],shy:.8,freq:1,fight:.35,jump:0,nibbles:[2,4],window:.95,xp:8,desc:"Petit poisson argent\xE9 aux nageoires rouges. Il grignote plusieurs fois avant de mordre.",look:{h:.27,w:.1,hump:.38,ped:.08,back:"#3d4a44",side:"#c9ccc4",belly:"#f1efe6",fin:"#c4442c",pattern:0,metal:.55}},{id:"perche",name:"Perche",latin:"Perca fluviatilis",min:.1,max:1.7,K:1.45,depth:[.8,7],baits:{ver:.75,cuillere:1,mouche:.12,alevin:.55,asticot:.55,mais:.05,bouillette:0},layer:.6,hook:[2,3],shy:.4,freq:.85,fight:.55,jump:.05,nibbles:[1,3],window:1.05,xp:14,desc:"Ray\xE9e de noir, nageoires orange. Elle chasse en bande et attaque volontiers la cuill\xE8re.",look:{h:.29,w:.12,hump:.33,ped:.08,back:"#3b4a1f",side:"#9aa449",belly:"#e9e2c0",fin:"#e0662a",pattern:1,metal:.15,spiny:1}},{id:"truite",name:"Truite fario",latin:"Salmo trutta fario",min:.25,max:3.2,K:1.1,depth:[.8,8],baits:{ver:.35,cuillere:.75,mouche:1.3,alevin:.3,asticot:.6,mais:.1,bouillette:0},layer:.3,hook:[2,3],shy:1,freq:.55,fight:.8,jump:.45,nibbles:[0,1],window:.8,xp:26,golden:1.9,rise:2.6,desc:"Robe dor\xE9e ponctu\xE9e de rouge et de noir. Vive et sauteuse, elle gobe en surface au coucher du soleil.",look:{h:.22,w:.11,hump:.4,ped:.1,back:"#4b4a28",side:"#b39a55",belly:"#efe2bd",fin:"#8a7444",pattern:2,metal:.2,adipose:1}},{id:"brochet",name:"Brochet",latin:"Esox lucius",min:1,max:10,K:.68,depth:[1.5,10],baits:{ver:.03,cuillere:.95,mouche:0,alevin:1.8,asticot:0,mais:0,bouillette:0},layer:.5,hook:[3,4],shy:.2,freq:.32,fight:1,jump:.25,nibbles:[0,0],window:1.15,xp:44,desc:"Le grand pr\xE9dateur du lac. Il frappe les leurres avec violence : une ligne solide aide beaucoup.",look:{h:.15,w:.1,hump:.5,ped:.11,back:"#2f3a1c",side:"#6e7a3a",belly:"#e6e0c4",fin:"#8b6a34",pattern:3,metal:.1,pike:1}},{id:"omble",name:"Omble chevalier",latin:"Salvelinus alpinus",min:.3,max:3.5,K:1,depth:[5,14],baits:{ver:.5,cuillere:.7,mouche:.1,alevin:.35,asticot:.3,mais:.05,bouillette:0},layer:.9,hook:[2,3],shy:.9,freq:.22,fight:.75,jump:.1,nibbles:[0,2],window:.9,xp:60,desc:"Poisson des lacs d'altitude au ventre rouge vif. Il vit en profondeur : lance loin, l\xE0 o\xF9 c'est profond.",look:{h:.22,w:.11,hump:.4,ped:.1,back:"#2c3a3c",side:"#6f7c74",belly:"#d9512a",fin:"#c94a26",pattern:4,metal:.2,adipose:1}},{id:"doree",name:"Truite dor\xE9e",latin:"L\xE9gende du lac",min:1.8,max:4.6,K:1.12,depth:[3.5,14],baits:{ver:.2,cuillere:.6,mouche:1,alevin:.25,asticot:.2,mais:0,bouillette:0},layer:.45,hook:[2,3],shy:1,freq:.05,fight:1,jump:.55,nibbles:[0,0],window:.75,xp:250,onlyGolden:!0,legendary:!0,desc:"On raconte qu'elle ne mord qu'\xE0 l'heure dor\xE9e, quand le soleil fr\xF4le les cr\xEAtes, au-dessus des eaux profondes.",look:{h:.23,w:.11,hump:.4,ped:.1,back:"#8a6a1c",side:"#f0c040",belly:"#fff1c4",fin:"#e8a030",pattern:5,metal:.65,adipose:1}},{id:"chevesne",name:"Chevesne",latin:"Squalius cephalus",min:.15,max:2.8,K:1.15,depth:[.4,6],baits:{ver:.4,cuillere:.3,mouche:.8,alevin:.05,asticot:1.4,mais:.35,bouillette:0},layer:.2,hook:[1,3],shy:1,freq:.5,fight:.6,jump:.08,nibbles:[0,2],window:.85,xp:22,desc:"Grosse t\xEAte et \xE9cailles bord\xE9es de noir. Tr\xE8s m\xE9fiant, il croise juste sous la surface : fil fin et asticots.",look:{h:.23,w:.12,hump:.4,ped:.1,back:"#353d36",side:"#bfc2b6",belly:"#efece0",fin:"#a3462c",pattern:6,metal:.5}},{id:"tanche",name:"Tanche",latin:"Tinca tinca",min:.25,max:3.2,K:1.55,depth:[.6,4.5],baits:{ver:1,cuillere:0,mouche:0,alevin:0,asticot:.55,mais:.9,bouillette:.25},layer:1,hook:[2,3],shy:.6,freq:.45,fight:.65,jump:0,nibbles:[2,4],window:1.05,xp:30,golden:1.5,desc:"Robe vert olive et yeux rouges. Elle fouille la vase pr\xE8s du bord, surtout \xE0 l'aube : app\xE2t pos\xE9 au fond.",look:{h:.27,w:.13,hump:.42,ped:.15,back:"#26301a",side:"#5d6a2c",belly:"#b9a95a",fin:"#333a1d",pattern:7,metal:.15,round:1}},{id:"carpe",name:"Carpe commune",latin:"Cyprinus carpio",min:1,max:15,K:1.75,depth:[1,7],baits:{ver:.25,cuillere:0,mouche:0,alevin:0,asticot:.3,mais:1.2,bouillette:1.5},layer:1,hook:[2,4],shy:.7,freq:.32,fight:.95,jump:0,nibbles:[1,3],window:1.3,xp:50,night:1.8,desc:"Grosses \xE9cailles dor\xE9es et quatre barbillons. Tr\xE8s puissante, elle part loin : fil solide, frein bien r\xE9gl\xE9.",look:{h:.3,w:.14,hump:.38,ped:.11,back:"#3a3420",side:"#a17d39",belly:"#e3cf98",fin:"#6b4b2a",pattern:6,metal:.35,barbel:1}},{id:"cristivomer",name:"Cristivomer",latin:"Salvelinus namaycush",min:1,max:11,K:.95,depth:[6.5,14],baits:{ver:.15,cuillere:.8,mouche:0,alevin:1.1,asticot:0,mais:0,bouillette:0},layer:.95,hook:[3,4],shy:.5,freq:.1,fight:.95,jump:.05,nibbles:[0,1],window:1,xp:90,desc:"Le grand omble des lacs profonds, gris constell\xE9 de taches p\xE2les. Il ne quitte presque jamais le fond du lac.",look:{h:.2,w:.11,hump:.4,ped:.1,back:"#353b35",side:"#79827a",belly:"#e6e2d6",fin:"#6a675a",pattern:8,metal:.2,adipose:1}},{id:"lotte",name:"Lotte",latin:"Lota lota",min:.3,max:3,K:.62,depth:[3,14],baits:{ver:1,cuillere:.05,mouche:0,alevin:.7,asticot:.3,mais:0,bouillette:.05},layer:1,hook:[2,4],shy:.3,freq:.35,fight:.3,jump:0,nibbles:[1,3],window:1.1,xp:45,onlyNight:!0,desc:"Seule morue d'eau douce, marbr\xE9e comme une pierre. Elle ne sort que la nuit, au ras du fond.",look:{h:.12,w:.1,hump:.33,ped:.06,back:"#3d3721",side:"#7b6c39",belly:"#d9cfa6",fin:"#4a4128",pattern:9,metal:.05,lota:1,round:1,barbel:1}},{id:"reine",name:"La Reine du lac",latin:"Carpe miroir \xB7 L\xE9gende du lac",min:16,max:24,K:1.9,depth:[2,9],baits:{ver:0,cuillere:0,mouche:0,alevin:0,asticot:0,mais:.15,bouillette:1},layer:1,hook:[3,4],shy:.8,freq:.025,fight:1,jump:0,nibbles:[1,2],window:1.4,xp:400,onlyNight:!0,legendary:!0,desc:"Une carpe miroir gigantesque. Les anciens disent qu'elle ne sort que la nuit, et ne regarde que les bouillettes.",look:{h:.31,w:.15,hump:.38,ped:.11,back:"#4a3a18",side:"#c99a32",belly:"#f2dca4",fin:"#7c5427",pattern:10,metal:.55,barbel:1}}],xo=Object.fromEntries(an.map(n=>[n.id,n]));function Pd(n){return n<-.03?.75:n<.22?1.6:n>.6?.6:1}var z0=n=>n>-.02&&n<.2;function nb(n,e){return e<n.depth[0]?Math.exp(-(n.depth[0]-e)*1.6):e>n.depth[1]?Math.exp(-(e-n.depth[1])*.8):1}function Id(n,e,t,i,s){return an.map(r=>{let o=r.freq*(r.baits[n]||0)*nb(r,e);return s&&(o*=s(r)),z0(t)&&r.golden&&(o*=r.golden),r.onlyGolden&&!z0(t)&&(o=0),r.onlyNight&&t>-.03&&(o=0),r.night&&t<-.03&&(o*=r.night),i&&(o*=r.rise||1.2),o})}function G0(n,e){let t=n.reduce((s,r)=>s+r,0);if(t<=0)return null;let i=e*t;for(let s=0;s<n.length;s++)if(i-=n[s],i<=0)return an[s];return an[n.length-1]}function V0(n,e,t){let i=Math.pow(e,2.3);t>.97&&(i=.75+.25*e);let s=n.min+(n.max-n.min)*i,r=Math.cbrt(100*s*1e3/n.K);return{kg:s,cm:r}}var ar=n=>n<1?Math.round(n*1e3)+" g":n.toFixed(2).replace(".",",")+" kg",Ld=n=>Math.round(n)+" cm",Fa=[0,50,130,250,420,650,950,1350,1900,2600,3500,4600,6e3,7700,9800];function W0(n){let e=1;for(;e<Fa.length&&n>=Fa[e];)e++;return e}var vo=[{id:"first",name:"Premier poisson",desc:"Attrape ton premier poisson.",xp:20},{id:"kilo",name:"Belle prise",desc:"Un poisson de plus d'1 kg.",xp:40},{id:"pike_spoon",name:"M\xE2choires",desc:"Un brochet \xE0 la cuill\xE8re.",xp:60},{id:"trout_fly",name:"Gobage r\xE9ussi",desc:"Une truite \xE0 la mouche.",xp:60},{id:"pike_live",name:"Au vif",desc:"Un brochet p\xEAch\xE9 au vif.",xp:60},{id:"rig",name:"Monteur",desc:"Monte ta canne avec le guide de l'atelier.",xp:30},{id:"dusk",name:"Cr\xE9puscule",desc:"Un poisson quand le soleil est couch\xE9.",xp:40},{id:"release5",name:"P\xEAcheur responsable",desc:"Rel\xE2che 5 poissons.",xp:50},{id:"all",name:"Collection",desc:"Gardon, perche, truite, brochet et omble.",xp:150},{id:"fond",name:"Le nez dans la vase",desc:"Une tanche ou une carpe p\xEAch\xE9e au fond.",xp:50},{id:"heavy",name:"Poids lourd",desc:"Un poisson de plus de 5 kg.",xp:120},{id:"night",name:"Oiseau de nuit",desc:"Une lotte, la nuit.",xp:70},{id:"deep",name:"Les abysses",desc:"Un cristivomer.",xp:120},{id:"all2",name:"Grand collectionneur",desc:"Toutes les esp\xE8ces du lac (sans les l\xE9gendes).",xp:300},{id:"legend",name:"La l\xE9gende",desc:"La truite dor\xE9e.",xp:300},{id:"queen",name:"La Reine",desc:"La carpe miroir g\xE9ante, une nuit.",xp:500}];var Tn={bambou:{id:"bambou",name:"Canne bambou 3 m",short:"Bambou 3 m",cw:[2,12],cast:24,maxDrag:2,level:1,color:[.42,.33,.17],desc:"Souple et l\xE9g\xE8re, parfaite au flotteur. Puissance 2 \xE0 12 g."},lancer:{id:"lancer",name:"Canne lancer 2,4 m",short:"Lancer 2,4 m",cw:[5,25],cast:30,maxDrag:4,level:2,color:[.14,.2,.32],desc:"Nerveuse, faite pour les leurres et la bombette. Puissance 5 \xE0 25 g."},carbone:{id:"carbone",name:"Canne carbone 3,6 m",short:"Carbone 3,6 m",cw:[10,40],cast:34,maxDrag:7,level:4,color:[.05,.07,.06],desc:"Longue et puissante : gros flotteurs, vifs, brochets. Puissance 10 \xE0 40 g."},feeder:{id:"feeder",name:"Canne feeder 3,6 m",short:"Feeder 3,6 m",cw:[15,60],cast:38,maxDrag:6,level:3,color:[.1,.23,.16],desc:"Faite pour p\xEAcher au fond : son scion fin et fluo plie \xE0 la moindre touche. Puissance 15 \xE0 60 g."}},sb={bambou:1,lancer:.65,carbone:.6,feeder:1.8},En={r1000:{id:"r1000",name:"Moulinet 1000",short:"1000",speed:2.1,maxDrag:3,k:3.2,level:3,desc:"Petit et l\xE9ger, pour les fils fins."},r2500:{id:"r2500",name:"Moulinet 2500",short:"2500",speed:2.5,maxDrag:5,k:6,level:1,desc:"Le moulinet \xE0 tout faire."},r4000:{id:"r4000",name:"Moulinet 4000",short:"4000",speed:3,maxDrag:9,k:12.5,level:4,desc:"Beaucoup de fil, frein puissant, ram\xE8ne vite."},r6000:{id:"r6000",name:"Moulinet carpe 6000",short:"6000",speed:3.2,maxDrag:12,k:24,level:5,desc:"\xC9norme bobine et frein tr\xE8s puissant : pour les carpes et les poissons g\xE9ants."}},rb={.12:1.7,.14:2.3,.16:2.9,.18:3.6,.2:4.4,.22:5.3,.26:7.3,.28:8.5,.33:11.6,.35:12.9},bh=n=>rb[Math.round(n*100)/100]??95*Math.pow(n,1.9),Mh=[{d:.14,level:1},{d:.18,level:1},{d:.22,level:1},{d:.28,level:3},{d:.35,level:4}],Sh=[{g:1,level:1},{g:2,level:1},{g:4,level:1},{g:8,level:4}],Da=[{n:16,size:1,level:1},{n:12,size:2,level:1},{n:8,size:3,level:1},{n:4,size:4,level:2}],Na={aucun:{id:"aucun",name:"Aucun",level:1},fluoro:{id:"fluoro",name:"Fluoro fin",level:1},acier:{id:"acier",name:"Acier",level:2,kg:9}},lr=[{n:1,g:3,level:2},{n:2,g:6,level:2},{n:3,g:10,level:3}],Fd=[{g:6,level:3},{g:12,level:3}],ka=[{g:10,level:3},{g:20,level:3},{g:40,level:5}],ob={flotteur:{id:"flotteur",name:"Flotteur",level:1},leurre:{id:"leurre",name:"Cuill\xE8re",level:2},bombette:{id:"bombette",name:"Bombette + mouche",level:3},fond:{id:"fond",name:"Au fond",level:3}},$0={ver:.5,asticot:.3,mais:.4,bouillette:2.5,alevin:3},yo={flotteur:["ver","asticot","mais","alevin"],fond:["ver","asticot","mais","bouillette"]},cr={ver:1,asticot:2,alevin:2,mais:3,bouillette:5},Ds={ver:"Ver",asticot:"Asticots",mais:"Ma\xEFs",bouillette:"Bouillette",alevin:"Vif"},Xt=n=>(Math.round(n*10)/10).toFixed(1).replace(".",","),ti=n=>n.toFixed(2).replace(".",",")+" mm",Vn=n=>(n>=10?Math.round(n):Xt(n))+" g",ci=n=>Xt(n)+" kg";function ei(n,e,t,i){switch(n){case"rod":return t>=Tn[e].level;case"reel":return t>=En[e].level;case"line":return t>=(Mh.find(s=>s.d===e)||{level:99}).level;case"float":return t>=(Sh.find(s=>s.g===e)||{level:99}).level;case"hook":return t>=(Da.find(s=>s.n===e)||{level:99}).level;case"leader":return t>=Na[e].level;case"mode":return e==="flotteur"||e==="leurre"&&(i||t>=2)||e==="bombette"&&t>=3||e==="fond"&&t>=3;case"spoon":return e===1&&i||t>=(lr.find(s=>s.n===e)||{level:99}).level;case"bombette":return t>=3;case"plomb":return t>=(ka.find(s=>s.g===e)||{level:99}).level;case"bait":return t>=(cr[e]??99);default:return!1}}function hr(n,e){let t=[];for(let i of Object.values(Tn))ei("rod",i.id,n,e)&&t.push(i.name);for(let i of Object.values(En))ei("reel",i.id,n,e)&&t.push(i.name);for(let i of Mh)ei("line",i.d,n,e)&&t.push("Fil "+ti(i.d));for(let i of Sh)ei("float",i.g,n,e)&&t.push("Flotteur "+i.g+" g");for(let i of Da)ei("hook",i.n,n,e)&&t.push("Hame\xE7on n\xB0"+i.n);ei("leader","acier",n,e)&&t.push("Bas de ligne acier");for(let i of lr)ei("spoon",i.n,n,e)&&t.push("Cuill\xE8re n\xB0"+i.n);ei("mode","bombette",n,e)&&t.push("Bombette et mouche"),ei("mode","fond",n,e)&&t.push("P\xEAche au fond");for(let i of ka)ei("plomb",i.g,n,e)&&t.push("Plomb de fond "+i.g+" g");return ei("bait","alevin",n,e)&&t.push("Alevins (vifs)"),ei("bait","asticot",n,e)&&t.push("Asticots"),ei("bait","mais",n,e)&&t.push("Ma\xEFs"),ei("bait","bouillette",n,e)&&t.push("Bouillettes"),t}var Ki={rod:"bambou",reel:"r2500",line:.18,mode:"flotteur",float:2,lead:1.8,depth:3,leader:"fluoro",hook:12,bait:"ver",spoon:1,bombette:12,plomb:20,drag:.9},wh=[{id:"gardon",name:"Gardon au ver",desc:"Flotteur l\xE9ger, fil fin, petit hame\xE7on, app\xE2t pr\xE8s du fond."},{id:"perche",name:"Perche au ver",desc:"Le montage du d\xE9butant : flotteur 2 g bien plomb\xE9, hame\xE7on n\xB012."},{id:"cuillere",name:"Cuill\xE8re",desc:"Leurre \xE0 lancer et \xE0 ramener : perches, truites, brochets."},{id:"vif",name:"Brochet au vif",desc:"Alevin vivant sous un gros flotteur, bas de ligne acier."},{id:"mouche",name:"Truite \xE0 la mouche",desc:"Bombette pour le poids, mouche au bout d'un long bas de ligne."},{id:"carpe",name:"Carpe au fond",desc:"Plomb pos\xE9 au fond, ma\xEFs ou bouillette, fil solide : surveille le scion, la nuit surtout."},{id:"chevesne",name:"Chevesne \xE0 l'asticot",desc:"Flotteur l\xE9ger, fil fin, asticots juste sous la surface."}];function Ua(n,e,t){let i=(c,h)=>ei(c,h,e,t),s=c=>c.find(h=>i("rod",h))||"bambou",r=c=>c.find(h=>i("reel",h))||"r2500",o=(c,h)=>c.find(d=>i("line",d)&&(!h||En[h].k/(d*d)>=100))||.18,a={...Ki};if(n==="gardon")Object.assign(a,{rod:"bambou",reel:r(["r1000","r2500"]),line:.14,mode:"flotteur",float:1,lead:.9,depth:4,leader:"fluoro",hook:16,bait:"ver"});else if(n==="perche")Object.assign(a,{rod:"bambou",reel:"r2500",line:.18,mode:"flotteur",float:2,lead:1.8,depth:3,leader:"fluoro",hook:12,bait:"ver"});else if(n==="cuillere"){if(!i("mode","leurre"))return null;let c=s(["lancer","bambou"]);Object.assign(a,{rod:c,reel:"r2500",line:.18,mode:"leurre",spoon:i("spoon",2)&&c==="lancer"?2:1,leader:i("leader","acier")?"acier":"aucun"})}else if(n==="vif"){if(!i("bait","alevin"))return null;let c=s(["carbone","lancer","bambou"]),h=i("float",8)&&c==="carbone"?8:4,d=r(["r4000","r2500"]);Object.assign(a,{rod:c,reel:d,line:o([.28,.22],d),mode:"flotteur",float:h,lead:h*.9,depth:2.5,leader:"acier",hook:4,bait:"alevin"})}else if(n==="mouche"){if(!i("mode","bombette"))return null;Object.assign(a,{rod:s(["lancer","bambou"]),reel:"r2500",line:.18,mode:"bombette",bombette:12,leader:"fluoro"})}else if(n==="carpe"){if(!i("mode","fond"))return null;let c=s(["feeder","carbone","lancer"]),h=r(["r6000","r4000","r2500"]);Object.assign(a,{rod:c,reel:h,line:o([.35,.28,.22],h),mode:"fond",plomb:i("plomb",40)&&c!=="lancer"?40:20,leader:"fluoro",hook:8,bait:i("bait","bouillette")?"bouillette":"mais"}),a.bait==="bouillette"&&i("hook",4)&&(a.hook=4)}else if(n==="chevesne"){if(!i("bait","asticot"))return null;Object.assign(a,{rod:"bambou",reel:r(["r1000","r2500"]),line:.14,mode:"flotteur",float:1,lead:.9,depth:.8,leader:"fluoro",hook:16,bait:"asticot"})}else return null;a.rod==="bambou"&&a.mode==="bombette"&&(a.bombette=6);let l=ur(a);return a.drag=Math.round(l.strength*.32*10)/10,a}function cs(n,e,t){let i={...Ki,...n||{}},s=(r,o)=>ei(r,o,e,t);return(!Tn[i.rod]||!s("rod",i.rod))&&(i.rod="bambou"),(!En[i.reel]||!s("reel",i.reel))&&(i.reel="r2500"),s("line",i.line)||(i.line=.18),(!ob[i.mode]||!s("mode",i.mode))&&(i.mode="flotteur"),s("float",i.float)||(i.float=2),s("hook",i.hook)||(i.hook=12),(!Na[i.leader]||!s("leader",i.leader))&&(i.leader="fluoro"),s("spoon",i.spoon)||(i.spoon=1),(!s("bombette",i.bombette)||!Fd.some(r=>r.g===i.bombette))&&(i.bombette=12),(!ka.some(r=>r.g===i.plomb)||!s("plomb",i.plomb))&&(i.plomb=20),s("bait",i.bait)||(i.bait="ver"),i.mode==="fond"&&!yo.fond.includes(i.bait)&&(i.bait="ver"),i.mode==="flotteur"&&!yo.flotteur.includes(i.bait)&&(i.bait=s("bait","mais")?"mais":"ver"),i.lead=Math.max(0,Math.min(12,+i.lead||0)),i.depth=Math.max(.3,Math.min(8,+i.depth||3)),i.drag=Math.max(.2,Math.min(En[i.reel].maxDrag,+i.drag||1)),i}var Yi=["rod","reel","line","term","hook","bait"],Oa={rod:null,reel:"rod",line:"reel",term:"line",leader:"line",hook:"term",bait:"hook",lead:"term",depth:"term",drag:"reel"},Ba=n=>n==="flotteur"||n==="fond",q0=n=>Ba(n)?Yi:Yi.slice(0,4),ab={flotteur:"le flotteur",fond:"le plomb",leurre:"la cuill\xE8re",bombette:"la bombette"},lb={rod:"la canne",reel:"le moulinet",line:"le fil",leader:"le bas de ligne",hook:"l'hame\xE7on",bait:"l'app\xE2t",lead:"la plomb\xE9e",depth:"la profondeur",drag:"le frein"},hs=(n,e)=>n==="term"?ab[e]||"le bout de ligne":lb[n],_o=n=>n.length<2?n[0]||"":n.slice(0,-1).join(", ")+" et "+n[n.length-1];function Dd(n){return n.mode==="leurre"?"cuillere":n.mode==="bombette"?"mouche":n.bait}function X0(n){return n.mode==="leurre"?`Cuill\xE8re n\xB0${n.spoon} \xB7 ${ti(n.line)}`:n.mode==="bombette"?`Bombette ${n.bombette} g \xB7 mouche \xB7 ${ti(n.line)}`:n.mode==="fond"?`Fond ${n.plomb} g \xB7 ${Ds[n.bait].toLowerCase()} \xB7 ${ti(n.line)}`:`Flotteur ${n.float} g \xB7 ${Ds[n.bait].toLowerCase()} \xB7 ${ti(n.line)}`}function ur(n,e={}){let t=Tn[n.rod],i=En[n.reel],s=n.mode,r=Dd(n),o=s==="flotteur",a=s==="fond",l=sb[n.rod]??1,c=bh(n.line),h=n.leader==="fluoro"?Math.max(.12,Math.round((n.line-.02)*100)/100):n.line,d=n.leader==="acier"?Na.acier.kg:bh(h),u=Math.min(c,d),f=d<c?"leader":"line",m;o?m=n.float+n.lead+$0[n.bait]:a?m=n.plomb+$0[n.bait]:s==="leurre"?m=lr.find(D=>D.n===n.spoon).g:m=n.bombette+.2;let[v,p]=t.cw,g=1;m<v?g=.4+.6*m/v:m>p&&(g=Math.max(.55,1-(m/p-1)*.9));let _=m>p*1.2,w=1.12-(n.line-.14)*1.4,y=.85+.25*Math.min(1,Math.max(0,(m-v)/(p-v))),E=t.cast*g*w*y,b=null;if(o){let D=n.lead/n.float,G=D>1.04?"coule":D>=.85?"parfait":D>=.6?"moyen":"sous";b={ratio:D,state:G,sens:{parfait:1,moyen:.6,sous:.3,coule:0}[G],window:{parfait:1.15,moyen:.9,sous:.65,coule:.5}[G],nibble:{parfait:1.25,moyen:.7,sous:.3,coule:0}[G]}}let x=n.drag/u,S=Math.max(.35,Math.min(1.3,.3+1.45*x)),P=Math.round(i.k/(n.line*n.line)),C=1.18-(n.line-.14)*1.6;n.leader==="fluoro"&&(C+=.08),n.leader==="acier"&&(C-=.3),o&&n.float>2&&(C-=.03*(n.float-2));let F=o||a?Da.find(D=>D.n===n.hook).size:null,k=n.leader==="acier",B={rig:n,rod:t,reel:i,mode:s,bait:r,float:o,fond:a,tipSens:l,mainKg:c,leaderD:h,leaderKg:d,strength:u,weakest:f,castW:m,castFactor:g,castDist:E,overload:_,balance:b,dragRatio:x,slip:S,capacity:P,discretion:C,hookSize:F,steel:k,checks:[]};return B.scores={dist:Math.min(1,(E+4)/44),solid:Math.min(1,u/13),discret:Math.max(0,Math.min(1,(C-.6)/.7)),sens:o?b.sens:a?Math.min(1,l/1.8):null},B.checks=cb(B,e),B.ok=!B.checks.some(D=>D.lvl==="bad"),B}function Y0(n,e,t){let i=1;if(i*=Math.max(.25,Math.min(1.4,1+(n.discretion-1)*(e.shy??.5)*1.6)),n.float||n.fond){let[s,r]=e.hook||[1,4];n.hookSize>r&&(i*=Math.pow(.3,n.hookSize-r)),(n.bait==="alevin"||n.bait==="bouillette")&&n.hookSize<3&&(i*=.5);let o=Math.max(.3,t),a=n.fond?1:Math.min(n.rig.depth,o)/o,l=e.layer??.5;i*=Math.max(.12,Math.exp(-Math.pow((a-l)/.38,2))),n.float&&n.balance.state==="sous"&&(i*=.8)}else if(n.mode==="leurre"){let s={brochet:[.6,1,1.5],perche:[1.2,1,.75],truite:[1.1,1,.8],gardon:[1.3,1,.5]}[e.id];s&&(i*=s[n.rig.spoon-1])}return i}function K0(n,e){if(!n.float&&!n.fond)return 0;let t=(e.hook||[1,4])[0];return n.hookSize<t?.07*(t-n.hookSize):0}function cb(n,e){let t=[],i=n.rig,s=n.rod,r=(d,u,f,m)=>t.push({lvl:d,title:u,text:f,key:m}),o=`${s.cw[0]} \xE0 ${s.cw[1]} g`;if(n.castW<s.cw[0]?r("warn","Trop l\xE9ger pour la canne",`Ton montage p\xE8se ${Vn(n.castW)} et ta canne lance de ${o} : elle ne se charge pas, tu lanceras court. Prends plus lourd, ou une canne plus l\xE9g\xE8re.`,"rod"):n.overload?r("bad","Trop lourd pour la canne",`${Vn(n.castW)} pour une canne de ${o} : au lancer, le montage risque de casser et de partir. All\xE8ge-le ou prends une canne plus puissante.`,"rod"):n.castW>s.cw[1]?r("warn","Un peu lourd pour la canne",`${Vn(n.castW)} pour une canne de ${o} : \xE7a passe, mais tu lances moins bien.`,"rod"):r("ok","Poids \xE0 lancer",`${Vn(n.castW)}, dans la puissance de ta canne (${o}) : elle se plie bien et lance loin.`,"rod"),n.float){let d=n.balance,u=Xt(i.float*.85),f=Xt(i.float);d.state==="parfait"?r("ok","Flotteur bien \xE9quilibr\xE9",`${Vn(i.lead)} de plomb pour un flotteur de ${i.float} g : seule l'antenne d\xE9passe. Le poisson ne sent rien et la moindre touche se voit.`,"lead"):d.state==="moyen"?r("warn","Flotteur un peu l\xE9ger",`Il d\xE9passe trop de l'eau : ajoute du plomb. Vise 85 \xE0 100 % de sa portance, soit ${u} \xE0 ${f} g.`,"lead"):d.state==="sous"?r("warn","Pas assez plomb\xE9",`Avec ${Vn(i.lead)}, le flotteur se couche : les touches se voient mal et le poisson sent la r\xE9sistance. Vise ${u} \xE0 ${f} g.`,"lead"):r("bad","Trop plomb\xE9 : il coule !",`${Vn(i.lead)} de plomb pour un flotteur de ${i.float} g : il va couler. Enl\xE8ve du plomb, vise ${u} \xE0 ${f} g.`,"lead"),i.bait==="alevin"&&i.float<4&&r("bad","Flotteur trop petit pour un vif","Un alevin vivant tire sur le flotteur et l'entra\xEEne sous l'eau. Il faut au moins 4 g.","float")}let a=Math.round(n.dragRatio*100),l=Xt(n.strength/3),c=n.weakest==="leader"?`ton bas de ligne (${ci(n.strength)}), le maillon le plus faible`:`ton fil (${ci(n.strength)})`;n.dragRatio>.45?r(n.dragRatio>.6?"bad":"warn","Frein trop serr\xE9",`Frein \xE0 ${ci(i.drag)}, ${a} % de ${c} : sur un d\xE9part, le fil cassera avant que le frein glisse. R\xE8gle-le vers ${l} kg (un tiers).`,"drag"):n.dragRatio<.18?r("warn","Frein trop desserr\xE9",`Frein \xE0 ${ci(i.drag)} seulement : le poisson prendra du fil sans arr\xEAt et tu ne le ram\xE8neras pas. R\xE8gle-le vers ${l} kg (un tiers de ${c}).`,"drag"):r("ok","Frein bien r\xE9gl\xE9",`${ci(i.drag)}, environ un tiers de ${c} : le fil glisse avant de casser.`,"drag"),i.drag>s.maxDrag+.05&&r("warn","Frein trop fort pour la canne",`Ta canne supporte environ ${ci(s.maxDrag)} de frein : au-del\xE0, elle peut casser sur un gros poisson.`,"drag"),n.capacity<100?r("warn","Peu de fil sur la bobine",`Ton ${n.reel.name.toLowerCase()} ne contient que ${n.capacity} m de ${ti(i.line)} : un gros poisson peut vider la bobine. Prends un moulinet plus gros ou un fil plus fin.`,"reel"):r("ok","Fil sur la bobine",`Ton ${n.reel.name.toLowerCase()} contient environ ${n.capacity} m de ${ti(i.line)} : assez pour les longs d\xE9parts.`,"reel");let h=n.bait==="alevin"||n.mode==="leurre";if(i.leader==="acier"?h?r("ok","Bas de ligne acier","Les dents du brochet ne peuvent pas le couper. Les poissons m\xE9fiants le voient un peu, mais pour les carnassiers c'est le bon choix.","leader"):r("warn","Acier inutile ici","Le bas de ligne acier sert contre les dents du brochet. Avec un ver ou une mouche, les poissons m\xE9fiants le voient et mordent moins.","leader"):(h&&r("warn","Pas de bas de ligne acier","Si un brochet attaque, il peut couper ton fil avec ses dents. Un bas de ligne acier r\xE8gle le probl\xE8me.","leader"),i.leader==="fluoro"?r("ok","Bas de ligne fin",`Un fluoro de ${ti(n.leaderD)}, plus fin que le corps de ligne : plus discret, et si tu accroches au fond tu ne perds que lui.`,"leader"):h||r("warn","Sans bas de ligne","\xC7a marche, mais un bas de ligne un peu plus fin que le corps de ligne rend ton montage plus discret et prot\xE8ge ton fil.","leader")),n.float||n.fond){let d=i.hook,u=n.hookSize;i.bait==="ver"?u>=4?r("warn","Hame\xE7on trop gros pour un ver",`Le n\xB0${d} est fait pour les vifs : gardons et perches n'arriveront pas \xE0 le prendre. Un n\xB012 ou n\xB016 ira mieux.`,"hook"):r("ok","Hame\xE7on",`N\xB0${d} avec un ver : ${d>=16?"id\xE9al pour les gardons":d>=12?"parfait pour perches et gardons":"pour les belles perches, truites et tanches"}. Plus le num\xE9ro est grand, plus l'hame\xE7on est petit.`,"hook"):i.bait==="asticot"?u>=3?r("warn","Hame\xE7on trop gros pour des asticots",`Les asticots sont petits : sur un n\xB0${d}, ils meurent et les poissons voient le fer. Prends un n\xB016 ou un n\xB012.`,"hook"):r("ok","Hame\xE7on",`N\xB0${d} avec deux ou trois asticots piqu\xE9s par la t\xEAte : gardons, chevesnes et truites adorent.`,"hook"):i.bait==="mais"?u<=1?r("warn","Hame\xE7on trop petit pour le ma\xEFs","Un grain de ma\xEFs cache la pointe d'un n\xB016 : le poisson se pique mal. Prends un n\xB012 ou un n\xB08.","hook"):r("ok","Hame\xE7on",`N\xB0${d} avec deux grains de ma\xEFs : carpes, tanches et gros gardons en raffolent.`,"hook"):i.bait==="bouillette"?(u<3?r("warn","Hame\xE7on trop petit pour une bouillette","Une bouillette, c'est gros : il faut un n\xB08 ou un n\xB04 pour bien piquer une carpe.","hook"):r("ok","Hame\xE7on",`N\xB0${d} avec la bouillette mont\xE9e sur un \xAB cheveu \xBB : l'hame\xE7on reste libre et se plante tout seul quand la carpe part.`,"hook"),i.line<.26&&r("warn","Fil fin pour la carpe","Une carpe peut d\xE9passer 10 kg et partir tr\xE8s loin : prends au moins du 0,28 mm et un gros moulinet.","line")):(u<3?r("warn","Hame\xE7on trop petit pour un vif",`Le n\xB0${d} tient mal l'alevin et pique mal un brochet. Prends un n\xB04.`,"hook"):r("ok","Hame\xE7on",`N\xB0${d} pour un vif : il tient l'alevin et pique bien dans la gueule d'un brochet.`,"hook"),e.vifs!==void 0&&e.vifs<=0&&r("bad","Seau \xE0 vifs vide","Garde des petits gardons ou de petites perches (moins de 200 g) : ils deviennent des alevins pour p\xEAcher au vif.","bait"),i.line<.22&&r("warn","Fil fin pour le brochet","Pour le brochet, prends au moins du 0,22 mm.","line")),n.float?r("info","Profondeur",`Ton app\xE2t p\xEAche \xE0 ${Xt(i.depth)} m sous le flotteur. Au bout du ponton, le fond est vers 4 \xE0 7 m. Apr\xE8s chaque lancer, la profondeur du fond s'affiche : r\xE8gle-toi dessus.`,"depth"):(r("info","P\xEAche au fond",`Le plomb de ${i.plomb} g pose l'app\xE2t sur le fond. Apr\xE8s le lancer, la ligne se tend : surveille le scion, le bout de la canne. De petites tapes : le poisson go\xFBte. S'il se plie franchement : ferre !`,"plomb"),n.tipSens<1?r("warn","Scion peu sensible","Ta canne est raide : les touches se verront \xE0 peine sur le scion. La canne feeder a un scion fin et fluo fait pour \xE7a.","rod"):n.tipSens>=1.5&&r("ok","Scion sensible","Le scion fluo de la feeder plie \xE0 la moindre touche : tu verras m\xEAme les poissons m\xE9fiants.","rod"))}else n.mode==="leurre"?r("info","Cuill\xE8re","Lance, puis mouline doucement : la palette tourne et brille. Plus tu moulines lentement, plus elle descend.","spoon"):r("info","Bombette","La bombette est une petite bulle remplie d'eau : elle donne le poids pour lancer la mouche, qui reste l\xE9g\xE8re et flotte au bout du bas de ligne.","bombette");return t}var Eh=class{constructor(e,t,i,s=Math.random,r={}){this.sp=e.sp,this.kg=e.kg,this.rod=t,this.slip=t.slip??.9,this.rand=s,this.opts=r,this.cutAt=r.cut&&!r.forgiving?1.2+s()*5:1/0,this.D=i,this.stam=1,this.tension=.25,this.over=0,this.slack=0,this.mode="rush",this.modeT=.9+s()*.6,this.side=0,this.sideTarget=s()<.5?-1:1,this.sideT=1.5,this.jumpT=0,this.stress=0,this.jumpRisk=!1,this.jumps=0,this.result=null,this.reason="",this.counter=0,this.slipping=!1,this.t=0,this.ratio=Math.min(2.6,this.kg/t.line),this.endurance=(.35+this.sp.fight*.9)*(.55+.6*Math.pow(this.kg,.75)),this.events=[]}_next(){let e=this.rand(),t=this.sp;if(this.mode!=="calm"){this.mode="calm",this.modeT=1.4+this.rand()*2.2;return}let i=.3+.5*this.stam*t.fight,s=t.fight>.5?.22:.06;e<i?(this.mode="rush",this.modeT=(.8+this.rand()*1.6)*(.5+.5*this.stam),this.sideTarget=this.rand()<.5?-1:1,this.sideT=1+this.rand()*1.5):e<i+s&&this.D>6?(this.mode="charge",this.modeT=.8+this.rand()*.8):(this.mode="calm",this.modeT=1.2+this.rand()*2)}forceRush(e){this.mode="rush",this.modeT=2.2,e&&(this.sideTarget=e,this.sideT=2.5)}step(e,t){if(this.result)return;this.events.length=0;let i=this.sp,s=this.rod,r=this.stam;if(this.t+=e,this.modeT-=e,this.modeT<=0&&this._next(),this.sideT-=e,this.sideT<=0){let v=this.rand();this.sideTarget=v<.42?-1:v<.84?1:0,this.sideT=1.6+this.rand()*2.4}this.side+=(this.sideTarget-this.side)*(1-Math.exp(-e*1.8));let o=Math.max(-1,Math.min(1,t.lean||0));this.counter=Math.max(-1,Math.min(1,-o*this.side));let a=!!t.reel,l,c;this.mode==="rush"?(l=(1.1+2.2*i.fight*Math.min(1,this.ratio+.35))*(.35+.65*r)*(1+.35*Math.max(0,this.ratio-1)),c=(.5+.55*this.ratio)*(.45+.55*r)*(.75+.25*i.fight)):this.mode==="charge"?(l=-(1.3+.9*i.fight),c=0):(l=.3*r,c=(.1+.28*this.ratio)*(.5+.5*r)),c*=1-.32*this.counter,this.jumpT>0&&(c*=.6);let h=a?s.reel:0;(this.mode==="charge"||this.slack>0)&&(this.slack=Math.max(0,this.slack+(-l-h)*e),this.D=Math.max(.5,this.D+l*e+(this.slack>0?0:-h*e))),this.slack<.02&&(this.slack=0);let d=this.slack>0,u;if(d)u=0;else if(u=c+(a?.16+.55*c:0),this.mode!=="charge"){let v=a?h*(1-.8*Math.min(1,c/.95)):0;this.D+=(l*(this.mode==="rush"?1:.4)-v)*e}u+=Math.sin(this.t*7.3)*.025+Math.sin(this.t*2.1)*.03,this.tension+=(u-this.tension)*(1-Math.exp(-e*7)),this.slipping=!1;let f=this.slip;if(this.tension>f&&(this.slipping=!0,this.D+=(this.tension-f)*10*e,this.tension=Math.min(this.tension,f+(a?.3:.04))),this.tension=Math.max(0,this.tension),this.tension>1?this.over+=e:this.over=Math.max(0,this.over-e*.6),this.over>.55)if(this.opts.forgiving)this.over=.3,this.tension=.85,this.events.push("nearbreak");else return this._end("break","La ligne a cass\xE9 ! La tension est rest\xE9e trop longtemps dans le rouge.");if(this.D>s.spool)if(this.opts.forgiving)this.D=s.spool-4,this.mode==="rush"&&(this.mode="calm");else return this._end("spool","Le poisson a vid\xE9 ta bobine\u2026 La ligne a cass\xE9.");if(this.slack>2.6)if(this.opts.forgiving)this.slack=1.2,this.events.push("nearslack");else return this._end("unhook","Fil mou : le poisson s'est d\xE9croch\xE9. Mouline quand il revient vers toi !");if(this.t>this.cutAt)return this._end("cut","Le brochet a coup\xE9 ton fil avec ses dents ! Mets un bas de ligne en acier dans l'atelier.");if(this.opts.unhookRisk&&!this.opts.forgiving&&this.mode==="rush"&&this.rand()<this.opts.unhookRisk*e)return this._end("unhook","Il s'est d\xE9croch\xE9 : ton hame\xE7on \xE9tait trop petit pour sa bouche. Prends un num\xE9ro plus petit (hame\xE7on plus gros).");if(Math.abs(this.side)>.45&&this.counter<.3&&i.fight>.5&&this.mode!=="charge"?this.stress+=e*Math.abs(this.side)*(.7-this.counter*.8)*(.5+.5*r):this.stress=Math.max(0,this.stress-e*.8),this.stress>3.2)if(this.opts.forgiving)this.stress=2,this.events.push("nearsnag");else return this._end("snag","Il s'est r\xE9fugi\xE9 dans les herbes et la ligne a cass\xE9. Penche la canne du c\xF4t\xE9 oppos\xE9 au poisson !");if(this.jumpT>0){if(this.jumpT-=e,a&&this.tension>.6&&(this.jumpRisk=!0),this.jumpT<=0&&(this.events.push("splash"),this.jumpRisk&&this.rand()<.5&&!this.opts.forgiving))return this._end("unhook","Il a saut\xE9 et s'est d\xE9croch\xE9 ! Pendant un saut, arr\xEAte de mouliner.")}else this.mode==="rush"&&r>.25&&this.jumps<3&&this.D>5&&this.rand()<i.jump*e*.7&&(this.jumpT=1,this.jumpRisk=!1,this.jumps++,this.events.push("jump"));let m=(.02+.13*this.tension+.14*Math.max(0,this.counter)+(this.mode==="rush"?.03:0))/this.endurance;if(this.stam=Math.max(this.opts.minStam||0,this.stam-m*e),this.opts.noLand&&(this.D<8&&this.mode!=="rush"&&this.forceRush(),this.D=Math.max(this.D,4.5)),this.D<2.3)return this._end("landed","")}_end(e,t){this.result=e,this.reason=t,e!=="landed"&&(this.tension=0)}};var bo=14,Ns=128,dr=2048,j0=n=>Math.sqrt(Math.max(0,n));function Ha(n,e){let t=(Math.imul(n|0,668265261)^Math.imul(e|0,374761393))>>>0;return t=Math.imul(t^t>>>15,2246822507)>>>0,t=Math.imul(t^t>>>13,3266489909)>>>0,((t^t>>>16)>>>0)/4294967296}function ki(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Ha(t,i),c=Ha(t+1,i),h=Ha(t,i+1),d=Ha(t+1,i+1);return l+(c-l)*o+(h-l)*a+(l-c-h+d)*o*a}var Th=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],pr=(n,e,t)=>Math.max(e,Math.min(t,n)),Ah={cork:{proc:"cork"},eva:{proc:"eva",c:"#1c1d1d"},evaGrey:{proc:"eva",c:"#3b3d3c"},rubber:{proc:"eva",c:"#121212"},composite:{proc:"composite"},brass:{c:"#b8913f",r:.3,m:1},gold:{c:"#caa24c",r:.26,m:1},gun:{c:"#55595e",r:.3,m:1},silver:{c:"#c8cacc",r:.2,m:1},blue:{c:"#2d62b0",r:.28,m:1},green:{c:"#2f6b4a",r:.3,m:1},graphite:{proc:"graphite",c:"#141516"}},gt=(n,e,t,i,s=i,r={})=>({s0:n,s1:e,mat:t,r0:i,r1:s,...r}),hb={bambou:{L:2.6,reelS:.085,b0:.165,butt:.0098,tipR:.0027,zones:[gt(0,.006,"brass",.004,.0136,{round:1}),gt(.006,.058,"cork",.0136,.0138,{bulge:5e-4}),gt(.058,.064,"brass",.0143,.0143,{chamfer:1}),gt(.064,.106,"cork",.0137,.0135),gt(.106,.112,"brass",.0141,.0141,{chamfer:1}),gt(.112,.155,"cork",.0134,.0121,{bulge:8e-4}),gt(.155,.165,"brass",.0111,.0101)],blank:"bambou",wrap:"#8e1d14",trim:"#d9b45a",ferrules:[.5],nodes:.24,guides:{n:7,R0:.0085,R1:.0026,frame:"#cfd1d3",fm:1,fr:.16,insert:"#6e4524",ir:.08,im:0},label:{text:"BAMBOU REFENDU",sub:"3 m \xB7 2-12 g",color:"#e9cf8a",metal:1}},lancer:{L:2.2,reelS:.105,b0:.17,butt:.0082,tipR:.0022,zones:[gt(0,.008,"rubber",.004,.0128,{round:1}),gt(.008,.075,"eva",.0128,.0116,{bulge:6e-4}),gt(.075,.08,"blue",.0119,.0119,{chamfer:1}),gt(.08,.092,"blue",.0123,.0121,{chamfer:1}),gt(.092,.118,"graphite",.0104),gt(.118,.131,"blue",.0124,.0124,{knurl:5}),gt(.131,.165,"eva",.0118,.0097),gt(.165,.17,"blue",.0097,.0086)],blank:"bleu",wrap:"#eef0f0",trim:"#101418",guides:{n:7,R0:.0095,R1:.0024,frame:"#1b1d20",fm:.8,fr:.28,insert:"#45484d",ir:.12,im:.3},label:{text:"LANCER",sub:"2,4 m \xB7 5-25 g",color:"#f2f4f5",metal:0}},carbone:{L:2.9,reelS:.112,b0:.18,butt:.0086,tipR:.0021,zones:[gt(0,.007,"rubber",.004,.0138,{round:1}),gt(.007,.014,"composite",.0138,.0138),gt(.014,.08,"cork",.0138,.0125,{bulge:6e-4}),gt(.08,.085,"composite",.0123),gt(.085,.095,"gun",.0125,.0124,{chamfer:1}),gt(.095,.111,"gun",.0108),gt(.111,.113,"gold",.0111),gt(.113,.128,"gun",.0108),gt(.128,.141,"gun",.0127,.0127,{knurl:6}),gt(.141,.144,"gold",.0118),gt(.144,.175,"cork",.0118,.0095),gt(.175,.18,"gold",.0095,.0088)],blank:"carbone",wrap:"#121314",trim:"#d4ac4e",trimMetal:.8,deco:!0,guides:{n:8,R0:.0115,R1:.0024,frame:"#5b5f64",fm:1,fr:.24,insert:"#2e3034",ir:.1,im:.35},label:{text:"CARBONE HM",sub:"3,6 m \xB7 10-40 g",color:"#e2bd62",metal:1}},feeder:{L:2.9,reelS:.125,b0:.19,butt:.0088,tipR:.0028,quiver:.86,quiverR:.0017,zones:[gt(0,.007,"rubber",.004,.0126,{round:1}),gt(.007,.1,"evaGrey",.0126,.0122,{bulge:4e-4}),gt(.1,.11,"silver",.0124,.0123,{chamfer:1}),gt(.11,.142,"graphite",.0106),gt(.142,.153,"silver",.0125,.0125,{knurl:5}),gt(.153,.185,"evaGrey",.0117,.0096),gt(.185,.19,"silver",.0096,.009)],blank:"feeder",wrap:"#173a28",trim:"#c9cbcd",trimMetal:.7,guides:{n:11,R0:.0105,R1:.0022,frame:"#cfd1d3",fm:1,fr:.16,insert:"#aeb2b5",ir:.12,im:0},label:{text:"FEEDER",sub:"3,6 m \xB7 15-60 g",color:"#d8dadc",metal:1}}};function ub(n,e){let t=pr((e-n.b0)/(1-n.b0),0,1),i=n.tipR+(n.butt-n.tipR)*Math.pow(1-t,.85);if(n.quiver&&e>n.quiver){let s=pr((e-n.quiver)/.012,0,1);i=i*(1-s)+(n.quiverR+(i-n.quiverR)*.25)*s}return i}function J0(n){let e=hb[n],t=e.L,i=e.guides,s=[];for(let y=1;y<=i.n;y++){let E=y/(i.n+1),b=e.b0+(1-e.b0)*(1-Math.pow(1-E,e.quiver?1.25:1.5)),x=i.R0*Math.pow(i.R1/i.R0,(y-1)/Math.max(1,i.n-1));s.push({s:b,R:x})}let r=s.map(y=>({s0:y.s-2.4*y.R/t,s1:y.s+2.4*y.R/t}));r.push({s0:.994,s1:1}),e.deco&&r.push({s0:e.b0+.004,s1:e.b0+.013,deco:!0}),r.push({s0:e.b0+.085,s1:e.b0+.089});let o=(e.ferrules||[]).map(y=>({s0:y-.018/t*2,s1:y})),a=[];if(e.nodes)for(let y=e.b0*t+.13;y<t-.08;y+=e.nodes*(.85+.3*Ha(Math.round(y*1e3),7)))a.push(y/t);let l=y=>e.zones.find(E=>y>=E.s0&&y<E.s1),c=y=>r.find(E=>y>=E.s0&&y<=E.s1),h=y=>o.find(E=>y>=E.s0&&y<=E.s1),d=y=>a.reduce((E,b)=>Math.min(E,Math.abs(y-b)*t),9);function u(y){if(y>=1)return 0;let E=l(y);if(E){let x=(y-E.s0)/(E.s1-E.s0),S=E.r0+(E.r1-E.r0)*x;return E.round&&(S=E.r0+(E.r1-E.r0)*Math.sqrt(1-Math.pow(1-x,2))),E.bulge&&(S+=E.bulge*Math.sin(Math.PI*x)),E.chamfer&&(S-=6e-4*Math.max(0,1-Math.min(x,1-x)*8)),E.knurl&&(S-=45e-5*(.5+.5*Math.cos(x*Math.PI*2*E.knurl))),S}let b=ub(e,y);if(h(y)?b+=.0011:c(y)&&(b+=32e-5),e.nodes){let x=d(y);x<.006&&(b*=1+.045*(1-x/.006))}return b}let f=new Set;for(let y=0;y<e.b0;y+=.0035)f.add(+y.toFixed(5));for(let y=e.b0;y<1;y+=.0075)f.add(+y.toFixed(5));let m=12e-5,v=y=>{f.add(+Math.max(0,y-m).toFixed(6)),f.add(+Math.min(1,y+m).toFixed(6))};for(let y of e.zones){v(y.s0),v(y.s1);let E=y.knurl?y.knurl*4:y.chamfer?6:0;for(let b=1;b<E;b++)f.add(+(y.s0+(y.s1-y.s0)*b/E).toFixed(6))}for(let y of r)v(y.s0),v(y.s1);for(let y of o)v(y.s0),v(y.s1);for(let y of a)for(let E of[-.006,-.003,0,.003,.006])f.add(+(y+E/t).toFixed(6));for(let y of s)f.add(+y.s.toFixed(6));if(e.quiver)for(let y=0;y<=4;y++)f.add(+(e.quiver+.003*y).toFixed(6));f.add(0),f.add(.9985),f.add(1);let g=[...f].filter(y=>y>=0&&y<=1).sort((y,E)=>y-E).map(y=>({s:y,r:u(y)}));g[0].r=0,g[g.length-1].r=1e-4;for(let y=0;y<g.length;y++){let E=g[Math.max(0,y-1)],b=g[Math.min(g.length-1,y+1)];g[y].k=pr((b.r-E.r)/Math.max(1e-5,(b.s-E.s)*t),-3,3)}for(let y of s)y.ri=g.findIndex(E=>Math.abs(E.s-y.s)<1e-6);let _={s:1,R:.0021,ri:g.length-1};function w(y){let E=l(y);if(E)return{kind:"zone",mat:Ah[E.mat],s0:E.s0};if(y>=.9985)return{kind:"metal",mat:Ah.silver};if(h(y))return{kind:"metal",mat:e.ferrules?Ah.brass:Ah.silver};let x=c(y);if(x){let S=.0016/t,P=y-x.s0<S||x.s1-y<S||x.deco&&Math.abs(y-(x.s0+x.s1)/2)<S*.6;return{kind:"wrap",col:P?e.trim:e.wrap,metal:P&&e.trimMetal||0}}return{kind:"blank",node:e.nodes?d(y):9}}return{id:n,d:e,L:t,rings:g,guides:s,tip:_,radiusAt:u,featureAt:w}}function db(n,e,t,i,s,r){let o,a=.5,l=0,c=0;if(e.kind==="zone"||e.kind==="metal"){let h=e.mat;if(h.proc==="cork"){let d=ki(i*260,s*260),u=ki(i*900+13,s*900+5),f=ki(i*50+7,s*50),m=.78+.22*d+.18*(f-.5),v=((i-e.s0*n.L)/.0127%1+1)%1;if((v<.04||v>.97)&&(m*=.86),o=[198*m,152*m,99*m],u>.7){let p=Math.min(1,(u-.7)*3);o=o.map((g,_)=>g*(1-p)+[86,58,34][_]*p)}a=.8}else if(h.proc==="eva"){let d=Th(h.c),u=.88+.24*ki(i*1400,s*1400);o=d.map(f=>f*u),a=.9}else if(h.proc==="composite")o=ki(i*650,s*650)>.62?[150,112,72]:[24,22,20],a=.85;else if(h.proc==="graphite"){let d=.9+.2*ki(i*2500,s*300);o=Th(h.c).map(u=>u*d),a=.42,c=.7,l=.1}else{let d=Th(h.c),u=.93+.1*ki(i*40,s*2600);o=d.map(f=>f*u),a=h.r+.06*(ki(i*300,s*900)-.5),l=h.m}}else if(e.kind==="wrap"){let h=Th(e.col),d=.9+.14*ki(i*3200,s*150);o=h.map(u=>u*d),a=.38,c=1,l=e.metal}else if(n.blank==="bambou"){let h=.86+.16*ki(i*8,s*1500)+.1*(ki(i*35,s*380)-.5);o=[204*h,162*h,92*h];let d=ki(i*5+3,s*55);if(d>.6){let u=Math.min(.8,(d-.6)*2.2);o=o.map((f,m)=>f*(1-u)+[112,72,34][m]*u)}e.node<.0035?o=o.map((u,f)=>u*.35+[70,44,22][f]*.65):e.node<.012&&(o=o.map(u=>u*(.82+.18*e.node/.012))),a=.45,c=.85}else if(n.blank==="bleu"){let h=ki(i*9e3,s*9e3),d=.8+.35*h;o=[30*d,74*d,146*d],l=.55,a=.22+.2*h,c=1}else if(n.blank==="carbone"){let d=Math.floor(i/.0062),u=Math.floor(s/.0062),f=i/.0062-d,m=s/.0062-u,v=(d+u&3)<2,p=Math.sin(v?Math.PI*m:Math.PI*f),g=ki(v?i*60:i*5e3,v?s*5e3:s*60),_=(v?26:15)*(.55+.45*p)*(.85+.3*g);o=[10+_,11+_,13+_*1.08],l=.25,a=v?.3:.42,c=1}else if(n.quiver&&t>n.quiver)t>.965?(o=Math.floor((t-.965)*n.L/.012)%2?[255,214,40]:[255,76,18],a=.3,c=1):t<n.quiver+.006?(o=[20,20,20],a=.4,c=1):(o=[236,236,228],a=.35,c=1);else{let h=ki(i*8e3,s*8e3),d=.85+.25*h;o=[26*d,62*d,42*d],l=.35,a=.24+.14*h,c=1}r[0]=o[0],r[1]=o[1],r[2]=o[2],r[3]=c,r[4]=a,r[5]=l}var Nd=new Map;function Q0(n){if(Nd.has(n.id))return Nd.get(n.id);let e=n.d,t=()=>{let p=document.createElement("canvas");return p.width=Ns,p.height=dr,p},i=t(),s=t(),r=i.getContext("2d"),o=s.getContext("2d"),a=r.createImageData(Ns,dr),l=o.createImageData(Ns,dr),c=a.data,h=l.data,d=[0,0,0,0,0,0];for(let p=0;p<dr;p++){let g=Math.pow((p+.5)/dr,2),_=g*e.L,w=Math.max(.0025,n.radiusAt(Math.min(g,.998))),y=n.featureAt(g);for(let E=0;E<Ns;E++){let b=(E+.5)/Ns*Math.PI*2*w;db(e,y,g,_,b,d);let x=(p*Ns+E)*4;c[x]=pr(d[0],0,255),c[x+1]=pr(d[1],0,255),c[x+2]=pr(d[2],0,255),c[x+3]=255,h[x]=d[3]*255,h[x+1]=pr(d[4],.03,1)*255,h[x+2]=d[5]*255,h[x+3]=255}}r.putImageData(a,0,0),o.putImageData(l,0,0);let u=e.label;if(u){let p=e.b0+.02,g=p+.04,_=dr*.5/(Math.sqrt(g)*e.L)/1e4,w=Ns/(2*Math.PI*n.radiusAt(g))/1e4,y=(E,b)=>{E.save(),E.translate(.625*Ns,Math.sqrt(p)*dr),E.rotate(Math.PI/2),E.scale(_,w),E.fillStyle=b,E.textBaseline="middle",E.font="bold 44px Arial, Helvetica, sans-serif",E.fillText(u.text,0,0);let x=E.measureText(u.text).width;E.font="32px Arial, Helvetica, sans-serif",E.fillText(u.sub,x+60,2),E.restore()};y(r,u.color),y(o,u.metal?"rgb(255,60,255)":"rgb(255,90,0)")}let f=new vn(i);f.colorSpace=ri;let m=new vn(s);for(let p of[f,m])p.flipY=!1,p.anisotropy=8,p.wrapS=Fn;let v={map:f,orm:m};return Nd.set(n.id,v),v}function za(n,e,t,i=6){let s=new R().subVectors(e,n),r=s.length(),o=new Ot(t,t,r,i,1,!1);return o.applyQuaternion(new Wt().setFromUnitVectors(new R(0,1,0),s.normalize())),o.translate((n.x+e.x)/2,(n.y+e.y)/2,(n.z+e.z)/2),o}function em(){let n=(r,o,a)=>new R(r,o,a),e=new yn(.88,.13,8,28);e.translate(0,-2,0);let t=[e,za(n(0,-1.08,0),n(0,-.75,0),.12),za(n(0,-.78,0),n(0,-.05,1.25),.1),za(n(0,-.78,0),n(0,-.05,-1.25),.1),za(n(0,-.02,1.2),n(0,-.02,2.1),.14,5),za(n(0,-.02,-1.2),n(0,-.02,-2.1),.14,5)],i=Sn(t.map(r=>(r.deleteAttribute("uv"),r))),s=new yn(.66,.12,8,28);return s.deleteAttribute("uv"),s.translate(0,-2,0),{frame:i,insert:s}}var Z0={r1000:{sc:.84,body:"#cfc7b3",bm:.9,br:.28,rotor:"#1d1e20",accent:"#1d1e20",spool:"#d8d6cf",knob:"#1a1a1a",knobR:.8},r2500:{sc:1,body:"#2b2e33",bm:.85,br:.3,rotor:"#2b2e33",accent:"#b3261e",spool:"#bdbdb8",knob:"#5b3a20",knobR:.55},r4000:{sc:1.14,body:"#121315",bm:.6,br:.32,rotor:"#121315",accent:"#c9a14a",spool:"#c9a14a",knob:"#151515",knobR:.85},r6000:{sc:1.3,body:"#1b2a21",bm:.7,br:.3,rotor:"#141816",accent:"#9aa0a6",spool:"#2a2f2c",knob:"#151515",knobR:.85}};function kd(n,e=36){let t=new Ms(n.map(([i,s])=>new _e(i,s)),e);return t.rotateX(-Math.PI/2),t}function fr(n,e){let t=new yt({side:Jt,...e});return t.onBeforeCompile=i=>qt(i),t.customProgramCacheKey=()=>n,t}function fb(){let n=document.createElement("canvas");n.width=8,n.height=128;let e=n.getContext("2d");for(let i=0;i<128;i++){let s=200+40*Math.sin(i*2.1)+15*Math.random();e.fillStyle=`rgb(${s},${s},${s})`,e.fillRect(0,i,8,1)}let t=new vn(n);return t.wrapS=t.wrapT=Fn,t.repeat.set(1,1),t}function tm(n){let e=Z0[n]||Z0.r2500,t=fr("reel-b",{color:e.body,metalness:e.bm,roughness:e.br}),i=fr("reel-r",{color:e.rotor,metalness:.7,roughness:.34}),s=fr("reel-a",{color:e.accent,metalness:1,roughness:.25}),r=fr("reel-s",{color:e.spool,metalness:1,roughness:.22}),o=fr("reel-c",{color:"#d9dbdd",metalness:1,roughness:.12}),a=fr("reel-k",{color:e.knob,metalness:0,roughness:e.knobR}),l=fr("reel-l",{color:"#8aa092",metalness:0,roughness:.42,map:fb()}),c=new Gt,h=(N,L,H=c)=>{let $=new He(N,L);return H.add($),$},d=-.052,u=new Ri(.0075,.0025,.05);u.translate(0,-6e-4,.004),h(u,t);let f=new Ot(.0033,.0052,.036,14);f.scale(.55,1,1),f.rotateX(-.28),f.translate(0,-.019,.007),h(f,t);let m=kd([[0,-.037],[.008,-.036],[.015,-.032],[.019,-.025],[.021,-.015],[.0212,-.003],[.0198,.006],[.017,.0095],[.006,.0105],[0,.0105]]);m.scale(.8,1,1),m.translate(0,d,0),h(m,t);let v=new yn(.0205,9e-4,6,40);v.scale(.8,1,1),v.translate(0,d,-.004),h(v,s);let p=new Ot(.0064,.0072,.006,24);p.rotateZ(Math.PI/2),p.translate(-.0185,d,.012),h(p,t);let g=new Ot(.0058,.0062,.005,24);g.rotateZ(Math.PI/2),g.translate(.0185,d,.012),h(g,s);let _=new Gt;_.position.set(0,d,-.0105),c.add(_),h(kd([[.0055,0],[.012,6e-4],[.0192,.003],[.0213,.008],[.0219,.0158],[.0206,.0166],[.0196,.009],[.012,.006],[.0055,.006]]),i,_);let w=new yn(.0216,7e-4,6,40);w.translate(0,0,-.0156),h(w,s,_);for(let N of[-1,1]){let L=new Ri(.0034,.0075,.021);L.rotateY(N*.36),L.translate(N*.0252,0,-.019),h(L,i,_)}let y=new Gt;y.position.set(0,0,-.0285),_.add(y),h(new yn(.0292,.0011,6,36,Math.PI),o,y);let E=new Ot(.0024,.0024,.0056,16);E.rotateZ(Math.PI/2),E.translate(.0292,0,0),h(E,o,y);for(let N of[-1,1]){let L=new Ot(.0028,.0028,.003,14);L.rotateZ(Math.PI/2),L.translate(N*.0285,0,0),h(L,i,y)}let b=new Gt;b.position.set(0,d,-.0105),c.add(b),h(kd([[.011,.009],[.0245,.0095],[.025,.012],[.0245,.019],[.0188,.0196],[.0188,.036],[.025,.0362],[.0257,.0378],[.0243,.0392],[.012,.0394]],48),r,b);let x=new Ot(.0226,.0226,.0162,40,1,!0);x.rotateX(Math.PI/2),x.translate(0,0,-.0279);let S=h(x,l,b),P=new Ot(.0102,.0112,.0105,48,1);P.rotateX(Math.PI/2);let C=P.attributes.position;for(let N=0;N<C.count;N++){let L=C.getX(N),H=C.getY(N);if(Math.hypot(L,H)>.009){let j=Math.atan2(H,L),re=1-.07*(Math.floor(j/(Math.PI*2)*48+48.5)%2);C.setXY(N,L*re,H*re)}}P.computeVertexNormals(),P.translate(0,0,-.0447),h(P,i,b);let F=new Ot(.0068,.0068,.0012,32);F.rotateX(Math.PI/2),F.translate(0,0,-.0502),h(F,s,b);let k=new Gt;k.position.set(-.022,d,.012),c.add(k);let B=new Ot(.0026,.0026,.008,12);B.rotateZ(Math.PI/2),B.translate(-.002,0,0),h(B,i,k);let D=new Ri(.0036,.05,.0068);D.translate(-.006,-.023,0),h(D,i,k);let G=new Ot(.0042,.0042,.006,16);G.rotateZ(Math.PI/2),G.translate(-.006,0,0),h(G,s,k);let W=new Ot(.0018,.0018,.006,10);W.rotateZ(Math.PI/2),W.translate(-.0095,-.046,0),h(W,o,k);let U=new Ms([[0,0],[.0045,8e-4],[.0072,.006],[.0076,.012],[.0064,.018],[.003,.0205],[0,.0208]].map(([N,L])=>new _e(N,L)),28);return U.rotateZ(Math.PI/2),U.translate(-.0118,-.046,0),h(U,a,k),c.scale.setScalar(e.sc),c.traverse(N=>{N.isMesh&&(N.frustumCulled=!1)}),{group:c,rotor:_,bail:y,spool:b,crank:k,lineMesh:S,rollerLocal:new R(.0292,0,0),sc:e.sc}}var Ga=56,Ud=16,pb=5.2;function us(n,e,t){return n.onBeforeCompile=i=>qt(i,t),n.customProgramCacheKey=()=>e,n}var Rh=class{constructor(e,t){this.camera=e,this.scene=t,this.root=new Gt,e.add(this.root),this.restPos=new R(.2,-.27,-.47),this.root.position.copy(this.restPos),this.rodMat=us(new oa({roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.07}),"rod-v2"),this.rod=new He(new tt,this.rodMat),this.rod.frustumCulled=!1,this.root.add(this.rod);let i=em();this.frameMat=us(new yt({color:13421772,metalness:1,roughness:.2}),"guide-f"),this.insertMat=us(new yt({color:5592405,metalness:0,roughness:.1}),"guide-i"),this.guideFrames=new Un(i.frame,this.frameMat,Ud),this.guideInserts=new Un(i.insert,this.insertMat,Ud);for(let w of[this.guideFrames,this.guideInserts])w.frustumCulled=!1,this.root.add(w);this.rodLinePos=new Float32Array((Ud+3)*3);let s=new tt;s.setAttribute("position",new Ke(this.rodLinePos,3).setUsage(Bn)),this.reels={},this.reel=null,this.bailT=0,this.bailOpen=!1,this.tipNod=0,this._rl=s,this._m=new Ye,this._q=new Wt,this._v=new R,this._w=new R,this._sc=new R;let r=new tt;this.linePos=new Float32Array(Ga*3),r.setAttribute("position",new Ke(this.linePos,3).setUsage(Bn)),r.boundingSphere=new vi(new R,1e5),this.lineMat=new Zr({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}),this.line=new jr(r,this.lineMat),this.line.frustumCulled=!1,this.line.renderOrder=0,t.add(this.line),this.rodLine=new jr(this._rl,this.lineMat),this.rodLine.frustumCulled=!1,this.root.add(this.rodLine),this.iso=new Gt;let o=new He(new Ot(.0021,.0021,.03,10,1),new tn({color:new we(.45,1.6,.4),toneMapped:!1}));o.rotation.x=Math.PI/2;let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(150,255,140,0.9)"),c.addColorStop(.25,"rgba(90,255,90,0.35)"),c.addColorStop(1,"rgba(60,255,60,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),this.isoGlow=new js(new _s({map:new vn(a),blending:$i,depthWrite:!1,transparent:!0,opacity:.55})),this.isoGlow.scale.setScalar(.08),this.iso.add(o,this.isoGlow),this.iso.visible=!1,this.root.add(this.iso);let h=[[0,-.11],[.0018,-.11],[.0018,-.07],[.006,-.06],[.016,-.03],[.02,0],[.017,.022],[.008,.042],[.0028,.05],[.0026,.13],[0,.135]].map(([w,y])=>new _e(w,y)),d=new Ms(h,14),u=new Float32Array(d.attributes.position.count*3);for(let w=0;w<d.attributes.position.count;w++){let y=d.attributes.position.getY(w),E=y>.05?[1,.32,.05]:y>.004?[.75,.05,.03]:y>-.07?[.92,.9,.82]:[.1,.1,.1];u.set(E,w*3)}d.setAttribute("color",new Ke(u,3)),this.float=new He(d,us(new yt({vertexColors:!0,roughness:.35,emissive:16734740,emissiveIntensity:0}),"float-v1")),this.float.scale.setScalar(1.5),this.floatBase={value:0},this.float.material.onBeforeCompile=w=>{qt(w),w.uniforms.uFloatBase=this.floatBase,w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFloatBase;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= smoothstep(0.07, 0.085, vW.y - uFloatBase);`)},this.float.material.customProgramCacheKey=()=>"float-v2",t.add(this.float);let f=new Gt,m=new He(new ss(1,14,8),us(new yt({color:14276300,roughness:.18,metalness:1}),"lure-v1"));m.scale.set(.012,.003,.022),m.position.set(.006,0,.012);let v=new He(new Ot(.004,.003,.03,8),us(new yt({color:8000784,roughness:.4,metalness:.3}),"lure-v2"));v.rotation.x=Math.PI/2,f.add(m,v),f.scale.setScalar(1.6),this.blade=m,this.lure=f,t.add(f);let p=new Gt,g=new He(new ss(.006,8,6),us(new yt({color:3811864,roughness:.8}),"fly-v1"));g.scale.set(.7,.7,1.6);let _=new He(new Ot(.004,.005,.024,6),us(new yt({color:16184298,roughness:.9,emissive:16777215,emissiveIntensity:.25}),"fly-v2"));_.position.y=.014,p.add(g,_),p.scale.setScalar(1.7),this.fly=p,t.add(p),this.bomb=new He(new ss(.018,14,10),us(new yt({color:15266542,roughness:.08,metalness:0,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.08}),"bomb-v1")),this.bomb.scale.set(1,.8,1.4),t.add(this.bomb),this.floatSize=1,this.bombSize=1,this.bait="ver",this.mode="flotteur",this.setBait("ver"),this.shown=0,this.pose={pitch:.55,yaw:.1,roll:-.12,lift:0},this.target={pitch:.55,yaw:.1,roll:-.12,lift:0},this.bend=0,this.bendTarget=0,this.pull=new R(0,-1,0),this.tip=new R,this.crankAngle=0,this.shake=0,this.visible=!1,this.setModel("bambou","r2500"),this.setVisible(!1)}get terminal(){return{flotteur:this.float,leurre:this.lure,bombette:this.fly}[this.mode]||null}get reflectHidden(){return[this.line]}setModel(e,t){if(e!==this.rodId){this.rodId=e;let s=this.design=J0(e),r=s.rings.length,o=bo+1,a=new Float32Array(r*o*3),l=new Float32Array(r*o*3),c=new Float32Array(r*o*2);for(let p=0;p<r;p++)for(let g=0;g<o;g++)c[(p*o+g)*2]=g/bo,c[(p*o+g)*2+1]=j0(s.rings[p].s);let h=[];for(let p=0;p<r-1;p++)for(let g=0;g<bo;g++){let _=p*o+g,w=_+1,y=_+o,E=y+1;h.push(_,y,w,w,y,E)}let d=new tt;d.setAttribute("position",new Ke(a,3).setUsage(Bn)),d.setAttribute("normal",new Ke(l,3).setUsage(Bn)),d.setAttribute("uv",new Ke(c,2)),d.setIndex(h),d.boundingSphere=new vi(new R(0,0,-1.5),4);let u=this.rod.geometry;this.rod.geometry=d,u.dispose();let f=Q0(s);this.rodMat.map=f.map,this.rodMat.roughnessMap=f.orm,this.rodMat.metalnessMap=f.orm,this.rodMat.clearcoatMap=f.orm,this.rodMat.needsUpdate=!0;let m=s.d.guides;this.frameMat.color.set(m.frame),this.frameMat.metalness=m.fm,this.frameMat.roughness=m.fr,this.insertMat.color.set(m.insert),this.insertMat.metalness=m.im,this.insertMat.roughness=m.ir,this.guideFrames.count=this.guideInserts.count=s.guides.length+1,this.points=Array.from({length:r},()=>new R),this.ups=Array.from({length:r},()=>new R),this.sides=Array.from({length:r},()=>new R),this.tangents=Array.from({length:r},()=>new R),this._rl.setDrawRange(0,s.guides.length+3);let v=1-.05/s.L;this.isoRi=s.rings.reduce((p,g,_)=>Math.abs(g.s-v)<Math.abs(s.rings[p].s-v)?_:p,0)}t&&t!==this.reelId&&(this.reelId=t,this.reel&&this.root.remove(this.reel.group),this.reel=this.reels[t]||(this.reels[t]=tm(t)),this.root.add(this.reel.group));let i=this.design;this.reel.group.position.set(0,-i.radiusAt(i.d.reelS)+4e-4,0)}setLineLook(e){if(!this.reel)return;this.reel.lineMesh.material.color.setRGB(.55+(.35-e)*.5,.66+(.35-e)*.35,.58+(.35-e)*.4)}setBait(e){this.bait=e;let t=this.mode;this.float.visible=t==="flotteur"&&this.visible,this.lure.visible=t==="leurre"&&this.visible,this.fly.visible=this.bomb.visible=t==="bombette"&&this.visible,this.iso.visible=t==="fond"}setRig(e){this.mode=e.mode,this.setBait(this.bait),this.floatSize=Math.cbrt(e.float/2),this.lure.scale.setScalar(1.6*[.8,1,1.25][e.spoon-1]),this.bombSize=Math.cbrt(e.bombette/10),this.lineMat.opacity=Math.min(.92,.62+(e.line-.14)*1.3),this.setModel(e.rod,e.reel),this.setLineLook(e.line)}setVisible(e){this.visible=e,this.root.visible=e,this.line.visible=e,this.setBait(this.bait)}_rest(){let e=this.camera,t=-.47,i=Math.tan(rt.degToRad(e.fov)/2)*-t,s=i*e.aspect;return this.restPos.set(Math.min(.2,s*.45),-i*.56,t),this.restPos}updateRod(e,t){let i=this.pose,s=this.target,r=1-Math.exp(-e*(s.fast?22:9));i.pitch+=(s.pitch-i.pitch)*r,i.yaw+=(s.yaw-i.yaw)*r,i.roll+=(s.roll-i.roll)*r,i.lift+=(s.lift-i.lift)*(1-Math.exp(-e*7));let o=this.shake*(Math.random()-.5),a=this._rest();this.root.position.set(a.x,a.y-i.lift*.7,a.z+i.lift*.15),this.root.rotation.set(i.pitch+o*.03,i.yaw+o*.02,i.roll,"YXZ"),this.root.visible=this.visible&&i.lift<.95,this.debugView&&(this.root.position.fromArray(this.debugView.pos),this.root.rotation.set(...this.debugView.rot,"YXZ")),this.bend+=(this.bendTarget-this.bend)*(1-Math.exp(-e*10)),t&&(this.crankAngle+=e*14),this.bailT+=((this.bailOpen?1:0)-this.bailT)*(1-Math.exp(-e*16)),this.camera.updateMatrixWorld(!0),this._q.copy(this.root.getWorldQuaternion(this._q)).invert();let l=this._v.copy(this.pull).applyQuaternion(this._q).normalize(),c=new R(0,0,-1),h=this._w.set(0,-1,0).applyQuaternion(this._q),d=l.clone().addScaledVector(c,-l.dot(c)).multiplyScalar(this.bend);d.add(h.clone().addScaledVector(c,-h.dot(c)).multiplyScalar(.07));let u=d.length(),f=u>1e-5?d.divideScalar(u):new R(0,-1,0);u=Math.min(u,1.45);let m=new R().crossVectors(c,f).normalize(),v=this.design,p=v.L,g=v.rings,_=v.d.b0+.02,w=this.points,y=this.ups,E=this.sides,b=this.tangents,x=new R(0,0,v.d.reelS*p),S=this._q,P=new R(1,0,0),C=new R(0,1,0),F=0;for(let J=0;J<g.length;J++){let oe=g[J].s,be=(oe+F)/2,ae=be>_?Math.pow((be-_)/(1-_),1.7):0,Fe=this.tipNod*rt.smoothstep(be,.78,1);S.setFromAxisAngle(m,u*ae+Fe),b[J].copy(c).applyQuaternion(S),x.addScaledVector(b[J],(oe-F)*p),w[J].copy(x),y[J].copy(C).applyQuaternion(S),E[J].copy(P).applyQuaternion(S),F=oe}let k=bo+1,B=this.rod.geometry.attributes.position,D=this.rod.geometry.attributes.normal,G=B.array,W=D.array;for(let J=0;J<g.length;J++){let oe=g[J].r,be=g[J].k,ae=w[J],Fe=y[J],je=E[J],Ae=b[J];for(let Be=0;Be<k;Be++){let lt=Be/bo*Math.PI*2,Je=Math.cos(lt),mt=Math.sin(lt),bt=-Fe.x*Je+je.x*mt,ni=-Fe.y*Je+je.y*mt,xt=-Fe.z*Je+je.z*mt,Yt=(J*k+Be)*3;G[Yt]=ae.x+bt*oe,G[Yt+1]=ae.y+ni*oe,G[Yt+2]=ae.z+xt*oe;let zt=bt-Ae.x*be,hi=ni-Ae.y*be,ct=xt-Ae.z*be,Ct=Math.hypot(zt,hi,ct)||1;W[Yt]=zt/Ct,W[Yt+1]=hi/Ct,W[Yt+2]=ct/Ct}}B.needsUpdate=!0,D.needsUpdate=!0;let U=this._m,N=this._sc,L=this.rodLinePos,H=v.guides,$=(J,oe,be,ae)=>{let Fe=w[oe],je=y[oe],Ae=E[oe],Be=b[oe];U.makeBasis(Ae,je,N.copy(Be).negate()),U.scale(N.set(be,be,be)),U.setPosition(Fe.x+je.x*ae*be,Fe.y+je.y*ae*be,Fe.z+je.z*ae*be),this.guideFrames.setMatrixAt(J,U),this.guideInserts.setMatrixAt(J,U);let lt=(2-ae)*be;L[(J+1)*3]=Fe.x-je.x*lt,L[(J+1)*3+1]=Fe.y-je.y*lt,L[(J+1)*3+2]=Fe.z-je.z*lt};for(let J=0;J<H.length;J++)$(J,H[J].ri,H[J].R,0);if($(H.length,g.length-1,v.tip.R,1.05),this.guideFrames.instanceMatrix.needsUpdate=!0,this.guideInserts.instanceMatrix.needsUpdate=!0,this.iso.visible){let J=this.isoRi,oe=g[J].r+.0021;this.iso.position.set(w[J].x+y[J].x*oe,w[J].y+y[J].y*oe,w[J].z+y[J].z*oe),U.makeBasis(E[J],y[J],N.copy(b[J]).negate()),this.iso.quaternion.setFromRotationMatrix(U)}let j=this.reel;j.rotor.rotation.z=this.crankAngle*pb,j.spool.position.z=-.0105+Math.sin(this.crankAngle*.5)*.0032,j.crank.rotation.x=-this.crankAngle,j.bail.rotation.x=this.bailT*2.05,this.root.updateMatrixWorld(!0);let re=this._w.copy(j.rollerLocal);j.bail.localToWorld(re),this.bailT>.3&&j.spool.localToWorld(re.set(0,.024,-.037)),this.root.worldToLocal(re),L[0]=re.x,L[1]=re.y,L[2]=re.z;let K=H.length+1;return this.tip.set(L[K*3],L[K*3+1],L[K*3+2]),L[(K+1)*3]=this.tip.x,L[(K+1)*3+1]=this.tip.y,L[(K+1)*3+2]=this.tip.z,this._rl.attributes.position.needsUpdate=!0,this.tip.applyMatrix4(this.root.matrixWorld),this.tip}updateLine(e,t,i=null){let s=this.tip,r=this.linePos,o=this.lineMat.color;o.copy(ye.uFogSide.value).multiplyScalar(1.1),o.r+=ye.uSunCol.value.r*.012,o.g+=ye.uSunCol.value.g*.012,o.b+=ye.uSunCol.value.b*.012;let a=i||e,l=i?Ga-6:Ga;for(let c=0;c<l;c++){let h=c/(l-1),d=s.x+(a.x-s.x)*h,u=s.y+(a.y-s.y)*h,f=s.z+(a.z-s.z)*h;u-=t*4*h*(1-h),u<.004&&a.y>=-.01&&(u=.004),r[c*3]=d,r[c*3+1]=u,r[c*3+2]=f}if(i)for(let c=l;c<Ga;c++){let h=(c-l+1)/(Ga-l);r[c*3]=i.x+(e.x-i.x)*h,r[c*3+1]=i.y+(e.y-i.y)*h,r[c*3+2]=i.z+(e.z-i.z)*h}this.line.geometry.attributes.position.needsUpdate=!0,this.pull.set(r[3]-s.x,r[4]-s.y,r[5]-s.z),this.pull.lengthSq()<1e-8&&this.pull.set(0,-1,0)}};var ks=.84;function mb(n){let e=i=>{if(i<n.hump){let r=i/n.hump;return .1+.9*Math.pow(Math.sin(r*Math.PI/2),.72)}let s=(i-n.hump)/(ks-n.hump);return n.ped+(1-n.ped)*Math.pow(Math.cos(s*Math.PI/2),1.2)},t=i=>n.pike?.5+.5*Math.min(1,i/.34):1;return{hh:i=>n.h*e(i)*t(i),ww:i=>n.w*Math.pow(e(i),1.15)*(n.pike?.75+.25*Math.min(1,i/.3):1)}}function im(n){let e=[],t=[],i=[],s=(b,x,S,P,C,F)=>(e.push(b,x,S),t.push(P,C,F),e.length/3-1),{hh:r,ww:o}=mb(n),a=30,l=16,c=[];for(let b=0;b<=a;b++){let x=.012+(ks-.012)*Math.pow(b/a,1.05),S=.5-x,P=r(x),C=o(x),F=[];for(let k=0;k<l;k++){let B=k/l*Math.PI*2,D=Math.cos(B),G=Math.sin(B),W=G>0?1+(n.spiny?.08:0):.9;F.push(s(C*D,P*G*W,S,x,G,0))}c.push(F)}for(let b=0;b<a;b++)for(let x=0;x<l;x++){let S=c[b][x],P=c[b][(x+1)%l],C=c[b+1][x],F=c[b+1][(x+1)%l];i.push(S,C,P,P,C,F)}let h=s(0,-.005,.5,0,0,0);for(let b=0;b<l;b++)i.push(h,c[0][b],c[0][(b+1)%l]);let d=s(0,0,.5-ks-.004,ks,0,0);for(let b=0;b<l;b++)i.push(d,c[a][(b+1)%l],c[a][b]);let u=(b,x)=>{let S=b.length,P=b.map(F=>s(F[0],F[1],F[2],F[3],F[4]??0,1)),C=x.map(F=>s(F[0],F[1],F[2],F[3],F[4]??1,1));for(let F=0;F<S-1;F++)i.push(P[F],C[F],P[F+1],P[F+1],C[F],C[F+1])},f=b=>r(b)*(1+(n.spiny?.08:0)),m=(b,x,S,P,C=0)=>{let F=[],k=[];for(let D=0;D<=9;D++){let G=D/9,W=b+(x-b)*G,U=P(G)*S*(C&&D%2?.8:1);F.push([0,f(W)-.004,.5-W,W,0]),k.push([0,f(W)+U,.5-W-U*.35,W,1])}u(F,k)},v=(b,x,S)=>{let P=[],C=[];for(let F=0;F<=6;F++){let k=F/6,B=b+(x-b)*k,D=Math.sin(Math.min(1,k*1.6)*Math.PI*.5)*(1-k*.5)*S;P.push([0,-r(B)*.9+.004,.5-B,B,0]),C.push([0,-r(B)*.9-D,.5-B-D*.45,B,1])}u(C,P)},p=n.h;n.lota?(m(.3,.38,p*.45,b=>Math.sin(b*Math.PI)),m(.42,.82,p*.5,b=>Math.sin(Math.min(1,b*8)*Math.PI/2)*(1-.25*b))):n.spiny?(m(.27,.5,p*.55,b=>Math.sin(Math.min(1,b*2.2)*Math.PI/2)*(1-b*.55),1),m(.53,.7,p*.42,b=>Math.sin(Math.min(1,b*2)*Math.PI/2)*(1-b*.6))):n.pike?m(.66,.8,p*.75,b=>Math.sin(Math.min(1,b*1.7)*Math.PI/2)*(1-b*.5)):m(.36,.52,p*.62,b=>Math.sin(Math.min(1,b*2.5)*Math.PI/2)*(1-b*.6)),n.adipose&&m(.71,.77,p*.16,b=>Math.sin(b*Math.PI)),n.lota?v(.46,.82,p*.75):n.pike?v(.67,.8,p*.7):v(.58,.7,p*.45);{let b=[],x=[],P=r(ks)*.95,C=p*(n.pike?.95:1.05),F=n.pike?.015:n.round?.004:n.spiny?.05:.065;for(let k=0;k<=10;k++){let B=k/10,D=B*2-1;b.push([0,D*P,.5-ks+.01,ks,0]);let G=.5-ks-.17+F*Math.pow(1-Math.abs(D),1.4)-(n.pike||n.round?.035*(1-D*D):0);x.push([0,D*C,G,1,1])}u(b,x)}let g=(b,x,S,P,C,F,k)=>{for(let B of[-1,1]){let D=-r(b)*x,G=B*o(b)*S,W=[[G,D,.5-b,b,0],[G,D-.004,.5-b-k,b+k,0]],U=[[G+B*P,D+C,.5-b-F,b+F,1],[G+B*P*.7,D+C*.9,.5-b-k-F*.6,b+k+F*.6,1]];B>0?u(W,U):u(U,W)}};g(n.pike?.22:.21,.5,.85,p*.32,-p*.18,p*.4,.03),g(n.spiny?.3:n.pike?.55:.46,.85,.45,p*.15,-p*.28,p*.34,.03);let _=new tt;_.setAttribute("position",new We(e,3)),_.setAttribute("aFish",new We(t,3)),_.setIndex(i),_.computeVertexNormals();let w=[_],y=n.pike?.12:.085;for(let b of[-1,1]){let x=new ss(p*.085,10,8);x.deleteAttribute("uv");let S=x.attributes.normal,P=S.count,C=new Float32Array(P*3);for(let F=0;F<P;F++)C[F*3]=y,C[F*3+1]=S.getX(F)*b,C[F*3+2]=2;x.setAttribute("aFish",new Ke(C,3)),x.scale(.55,1,1),x.translate(b*o(y)*.86,r(y)*.28,.5-y),w.push(x)}if(n.barbel)for(let b of n.lota?[0]:[-1,1]){let x=new Ot(.0045,.0018,n.lota?.05:.04,5);x.deleteAttribute("uv"),x.rotateX(n.lota?.5:1.1),x.rotateZ(b*.5),x.translate(b*o(.03)*.5,-r(.03)*.75-.015,.49);let S=new Float32Array(x.attributes.position.count*3);for(let P=0;P<x.attributes.position.count;P++)S[P*3]=.02,S[P*3+1]=.6,S[P*3+2]=1;x.setAttribute("aFish",new Ke(S,3)),w.push(x)}let E=Sn(w);return E.computeBoundingSphere(),E.boundingSphere.radius+=.2,E}var Va=new Map;function gb(n){let e=n.look,t={uSwim:{value:0},uAmp:{value:.4},uBend:{value:0},cBack:{value:new we(e.back)},cSide:{value:new we(e.side)},cBelly:{value:new we(e.belly)},cFin:{value:new we(e.fin)},uPattern:{value:e.pattern},uLamp:{value:0}},i=new yt({roughness:.32,metalness:e.metal,side:Jt,transparent:!0,depthWrite:!0});return i.onBeforeCompile=s=>{qt(s,{noFlip:!1}),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aFish;
        varying vec3 vFish;
        uniform float uSwim, uAmp, uBend;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFish = aFish;
        float fu = aFish.x;
        transformed.x += sin(uSwim - fu * 5.5) * uAmp * (0.015 + 0.16 * fu * fu) + uBend * fu * fu * 0.3;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFish;
        uniform vec3 cBack, cSide, cBelly, cFin;
        uniform float uPattern, uLamp;
        vec2 fh22(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
        // distance au point le plus proche d'une grille al\xE9atoire (taches)
        vec3 cells(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          float md = 9.0; vec2 id = vec2(0.0);
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec2 g = vec2(float(x), float(y));
            vec2 o = fh22(i + g) * 0.8 + 0.1;
            float d = length(g + o - f);
            if (d < md) { md = d; id = fh22(i + g + 7.3); }
          }
          return vec3(md, id);
        }`).replace("#include <map_fragment>",`
        float fu = vFish.x, fv = vFish.y, part = vFish.z;
        int pat = int(uPattern + 0.5);
        vec3 col;
        float fRough = 0.3;
        if (part > 1.5) {
          vec3 iris = (pat == 0 || pat == 7) ? vec3(0.62, 0.07, 0.03) : ((pat == 4 || pat == 8) ? vec3(0.4, 0.4, 0.38) : vec3(0.55, 0.38, 0.08));
          col = fv > 0.88 ? vec3(0.004) : (fv > 0.6 ? iris : vec3(0.02, 0.02, 0.015));
          fRough = 0.06;
        } else if (part > 0.5) {
          col = cFin * (0.75 + 0.25 * fv);
          if (pat == 1 && fu > 0.4 && fu < 0.49 && fv > 0.3) col *= 0.25;             // tache noire de la perche
          if (pat == 4 && fv > 0.82 && fu > 0.15 && fu < 0.62) col = vec3(0.85);      // liser\xE9 blanc de l'omble
          if (pat == 2 || pat == 5) col *= 0.8 + 0.4 * step(0.5, fract(fu * 40.0));
          fRough = 0.45;
        } else {
          col = mix(cBelly, cSide, smoothstep(-0.75, -0.05, fv));
          col = mix(col, cBack, smoothstep(0.25, 0.92, fv));
          vec2 q = vec2(fu, fv * 0.25);
          if (pat == 1) {
            float bars = smoothstep(0.35, 0.75, sin(fu * 6.2831 * 5.2 + 1.3 + sin(fv * 3.0) * 0.6)) * smoothstep(-0.45, 0.15, fv) * step(0.18, fu) * step(fu, 0.82);
            col = mix(col, cBack * 0.32, bars * 0.85);
          } else if (pat == 2 || pat == 5) {
            vec3 c1 = cells(q * vec2(30.0, 30.0));
            float blk = (1.0 - smoothstep(0.14, 0.2, c1.x)) * step(0.45, c1.y) * smoothstep(-0.3, 0.1, fv) * step(0.1, fu) * step(fu, 0.8);
            vec3 c2 = cells(q * vec2(22.0, 22.0) + 3.7);
            float red = (1.0 - smoothstep(0.13, 0.18, c2.x)) * step(0.55, c2.y) * (1.0 - smoothstep(0.2, 0.5, abs(fv - 0.02))) * step(0.15, fu) * step(fu, 0.78);
            float halo = (1.0 - smoothstep(0.18, 0.28, c2.x)) * step(0.55, c2.y) * (1.0 - smoothstep(0.2, 0.5, abs(fv - 0.02))) * step(0.15, fu) * step(fu, 0.78);
            if (pat == 5) {
              blk *= 0.35;
              col = mix(col, vec3(0.9, 0.25, 0.06), exp(-pow((fv - 0.05) / 0.14, 2.0)) * 0.55 * step(0.15, fu));
            }
            col = mix(col, vec3(0.92, 0.88, 0.78), halo * 0.6);
            col = mix(col, vec3(0.62, 0.06, 0.03), red);
            col = mix(col, vec3(0.02, 0.015, 0.01), blk);
          } else if (pat == 3) {
            vec3 c1 = cells(q * vec2(20.0, 34.0));
            float spot = (1.0 - smoothstep(0.22, 0.32, c1.x)) * smoothstep(-0.6, -0.2, fv) * step(0.12, fu);
            col = mix(col, mix(cSide, vec3(0.85, 0.82, 0.55), 0.65), spot);
          } else if (pat == 4) {
            vec3 c1 = cells(q * vec2(28.0, 28.0));
            float spot = (1.0 - smoothstep(0.1, 0.15, c1.x)) * smoothstep(-0.4, -0.1, fv) * step(0.15, fu);
            col = mix(col, vec3(0.95, 0.75, 0.62), spot * 0.85);
          } else if (pat == 6) {
            // grosses \xE9cailles bord\xE9es de sombre (carpe, chevesne)
            vec2 sg = vec2(fu * 26.0, fv * 8.0);
            sg.x += 0.5 * mod(floor(sg.y), 2.0);
            vec2 cf = fract(sg);
            float rr = length(vec2(cf.x, (cf.y - 0.5) * 1.15));
            float edge = smoothstep(0.72, 0.97, rr) * step(0.12, fu) * step(fu, 0.86);
            col *= 1.0 - 0.38 * edge;
            col *= 1.0 + 0.08 * (1.0 - rr);
          } else if (pat == 7) {
            // tanche : peau lisse et grasse, reflets dor\xE9s sur le ventre
            col = mix(col, vec3(0.62, 0.55, 0.22), (1.0 - smoothstep(-0.7, -0.2, fv)) * 0.35);
          } else if (pat == 8) {
            // cristivomer : semis de taches p\xE2les
            vec3 c1 = cells(q * vec2(38.0, 38.0));
            float spot = (1.0 - smoothstep(0.13, 0.21, c1.x)) * smoothstep(-0.5, -0.1, fv) * step(0.1, fu);
            col = mix(col, vec3(0.86, 0.85, 0.78), spot * 0.8);
          } else if (pat == 9) {
            // lotte : robe marbr\xE9e
            vec3 c1 = cells(q * vec2(13.0, 13.0));
            float mott = smoothstep(0.18, 0.46, c1.x);
            col = mix(col * 0.55, col, mott * 0.85 + 0.15 * smoothstep(-0.2, -0.7, fv));
          } else if (pat == 10) {
            // carpe miroir : peau nue et quelques \xE9cailles g\xE9antes le long du dos et de la ligne lat\xE9rale
            vec2 sg = vec2(fu * 10.0, fv * 3.2);
            vec2 cf = fract(sg);
            float row = (1.0 - smoothstep(0.1, 0.18, abs(fv - 0.72))) + (1.0 - smoothstep(0.1, 0.16, abs(fv - 0.12)));
            float sc1 = row * step(0.18, fu) * step(fu, 0.8) * step(0.35, fh22(floor(sg)).x);
            float rr = length(vec2(cf.x, (cf.y - 0.5) * 1.2));
            col = mix(col, col * 1.35 + vec3(0.05, 0.035, 0.0), sc1 * (1.0 - smoothstep(0.75, 0.95, rr)));
            col *= 1.0 - 0.4 * sc1 * smoothstep(0.78, 0.96, rr);
          }
          // ligne lat\xE9rale, opercule, bouche
          col *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.03, abs(fv - 0.12))) * step(0.22, fu) * step(fu, 0.8);
          float gill = abs(fu - (0.2 + 0.035 * fv * fv) * (uPattern > 2.5 && uPattern < 3.5 ? 1.25 : 1.0));
          col *= 1.0 - 0.35 * (1.0 - smoothstep(0.0, 0.01, gill)) * step(-0.7, fv) * step(fv, 0.75);
          col *= 1.0 - 0.6 * (1.0 - smoothstep(0.0, 0.05, abs(fv + 0.12))) * (1.0 - smoothstep(0.06, 0.1, fu / (uPattern > 2.5 && uPattern < 3.5 ? 1.8 : 1.0)));
          // \xE9cailles
          float sc = sin(fu * 230.0 + fv * 22.0) * sin(fu * 230.0 - fv * 22.0);
          col *= 1.0 + sc * 0.05;
          fRough = 0.28 + sc * 0.04;
        }
        diffuseColor.rgb = col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = fRough;").replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * uLamp;
#include <opaque_fragment>`).replace("gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);",`
        gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);
        float dUnder = max(0.0, -vW.y);
        if (dUnder > 0.0) {
          vec3 Vv = normalize(cameraPosition - vW);
          float Fr = 0.02 + 0.98 * pow(1.0 - abs(Vv.y), 5.0);
          gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.35, 0.62, 0.55), 1.0 - exp(-dUnder * 1.5));
          gl_FragColor.a *= (1.0 - Fr) * exp(-dUnder * 1.1);
        }`)},i.customProgramCacheKey=()=>"fish-v3",i.userData.u=t,i}function nm(n){Va.has(n.id)||Va.set(n.id,im(n.look))}function Ch(n){Va.has(n.id)||Va.set(n.id,im(n.look));let e=new He(Va.get(n.id),gb(n));return e.renderOrder=3,e.castShadow=!0,e.userData.anim=e.material.userData.u,e}var Ph=64,Wa=320,Ih=class{constructor(e){this.scene=e;let t=new Js,i=new yi(2,2);i.rotateX(-Math.PI/2),t.setIndex(i.index),t.setAttribute("position",i.attributes.position),this.ringData=new Float32Array(Ph*4);for(let l=0;l<Ph;l++)this.ringData[l*4+2]=-999;this.ringAttr=new kn(this.ringData,4),this.ringAttr.setUsage(Bn),t.setAttribute("aRing",this.ringAttr),t.instanceCount=Ph,this.ringNext=0;let s=new pt({uniforms:{uTime:ye.uTime,uFogSide:ye.uFogSide,uSunCol:ye.uSunCol,uFogSun:ye.uFogSun},vertexShader:`
        attribute vec4 aRing;
        uniform float uTime;
        varying vec2 vLocal;
        varying float vAge, vSize;
        void main() {
          vAge = uTime - aRing.z;
          vSize = aRing.w;
          float R = aRing.w * 2.2 + 0.3;
          vLocal = position.xz * R;
          vec3 p = vec3(aRing.x + vLocal.x, 0.015, aRing.y + vLocal.y);
          if (vAge < 0.0 || vAge > 4.0) p = vec3(0.0, -1000.0, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform vec3 uFogSide, uSunCol, uFogSun;
        varying vec2 vLocal;
        varying float vAge, vSize;
        void main() {
          float d = length(vLocal);
          float a = 0.0;
          for (int k = 0; k < 3; k++) {
            float age = vAge - float(k) * 0.32;
            if (age <= 0.0) continue;
            float r = sqrt(age) * (0.55 + vSize * 0.7);
            float w = 0.025 + 0.06 * age * (0.4 + vSize * 0.3);
            float band = exp(-pow((d - r) / w, 2.0));
            a += band * exp(-age * 1.15) * (1.0 - float(k) * 0.3);
          }
          a *= 1.0 - smoothstep(0.85, 1.0, d / (vSize * 2.2 + 0.3));
          vec3 c = uFogSide * 1.35 + uFogSun * 0.25;
          gl_FragColor = vec4(c, clamp(a * 0.55, 0.0, 0.7));
        }`,transparent:!0,depthWrite:!1});this.rings=new He(t,s),this.rings.frustumCulled=!1,this.rings.renderOrder=2,e.add(this.rings),this.drops=[];let r=new Float32Array(Wa*3),o=new Float32Array(Wa);for(let l=0;l<Wa;l++)r[l*3+1]=-1e3,this.drops.push({x:0,y:-1e3,z:0,vx:0,vy:0,vz:0,t:0,life:0,s:1});let a=new tt;a.setAttribute("position",new Ke(r,3).setUsage(Bn)),a.setAttribute("aLife",new Ke(o,1).setUsage(Bn)),a.boundingSphere=new vi(new R,1e6),this.dropMat=new pt({uniforms:{uFogSide:ye.uFogSide,uSunCol:ye.uSunCol,uScale:{value:1}},vertexShader:`
        attribute float aLife;
        uniform float uScale;
        varying float vA;
        void main() {
          vec4 mv = viewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(uScale * 5.0 / max(-mv.z, 0.1), 0.0, 14.0) * (0.6 + 0.4 * aLife);
          vA = aLife;
        }`,fragmentShader:`
        uniform vec3 uFogSide, uSunCol;
        varying float vA;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.15, length(c)) * vA;
          gl_FragColor = vec4(uFogSide * 1.6 + uSunCol * 0.04, a * 0.8);
        }`,transparent:!0,depthWrite:!1}),this.dropMesh=new is(a,this.dropMat),this.dropMesh.frustumCulled=!1,this.dropMesh.renderOrder=3,e.add(this.dropMesh),this.dropNext=0}get hiddenInReflection(){return[this.rings,this.dropMesh]}ring(e,t,i=.5,s=0){let r=this.ringNext;this.ringNext=(this.ringNext+1)%Ph,this.ringData.set([e,t,ye.uTime.value+s,i],r*4),this.ringAttr.needsUpdate=!0}splash(e,t,i=12,s=1,r=.02){for(let o=0;o<i;o++){let a=this.drops[this.dropNext];this.dropNext=(this.dropNext+1)%Wa;let l=Math.random()*Math.PI*2,c=Math.random(),h=(.4+Math.random()*1.1)*s;a.x=e+Math.cos(l)*.05*s,a.z=t+Math.sin(l)*.05*s,a.y=r,a.vx=Math.cos(l)*h*(1-c*.6),a.vz=Math.sin(l)*h*(1-c*.6),a.vy=(1.2+c*2.6)*Math.sqrt(s),a.t=0,a.life=.5+Math.random()*.6}}setPixelScale(e){this.dropMat.uniforms.uScale.value=e}update(e){let t=this.dropMesh.geometry.attributes.position,i=this.dropMesh.geometry.attributes.aLife,s=!1;for(let r=0;r<Wa;r++){let o=this.drops[r];o.y<-100||(o.t+=e,o.vy-=9.8*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,(o.y<0||o.t>o.life)&&(o.y=-1e3),t.setXYZ(r,o.x,o.y,o.z),i.setX(r,o.y<-100?0:1-o.t/o.life),s=!0)}s&&(t.needsUpdate=!0,i.needsUpdate=!0)}};var So={chaussures:{id:"chaussures",name:"Chaussures de marche",short:"Chaussures",depth:.06,desc:"L\xE9g\xE8res pour marcher, mais pas question de mettre un pied dans l'eau."},bottes:{id:"bottes",name:"Bottes en caoutchouc",short:"Bottes",depth:.25,desc:"Tu marches dans 20 cm d'eau sans te mouiller les pieds."},waders:{id:"waders",name:"Waders",short:"Waders",depth:1,warm:1,desc:"Salopette \xE9tanche jusqu'\xE0 la poitrine : entre dans l'eau jusqu'\xE0 la taille pour lancer plus loin. Avance doucement, le fond descend vite par endroits."}},Fh={veste:{id:"veste",name:"Veste de pluie",warm:3,desc:"Coupe le vent froid qui descend des montagnes, et la pluie."},polaire:{id:"polaire",name:"Polaire",warm:6,desc:"Garde la chaleur quand le soleil se couche ou avant l'aube."},gants:{id:"gants",name:"Mitaines",warm:1,desc:"Les doigts restent souples : la canne tremble deux fois moins quand il fait froid."},frontale:{id:"frontale",name:"Lampe frontale",warm:0,desc:"S'allume toute seule \xE0 la nuit tomb\xE9e : tu vois ton fil, ton bouchon et o\xF9 tu marches."}},wo=1.5,Us=10,Od={epuisette:{id:"epuisette",name:"\xC9puisette",desc:`Sort les poissons de plus de ${String(wo).replace(".",",")} kg sans casser le fil au dernier moment.`},bourriche:{id:"bourriche",name:"Bourriche",desc:`Filet qui garde tes prises vivantes dans l'eau (${Us} poissons). Rel\xE2che-les toutes \xE0 la fin : chacune rapporte son bonus de rel\xE2che.`}},Eo=6,gr={flotteurs:{id:"flotteurs",name:"Flotteurs et plombs fins",short:"Flotteurs",mode:"flotteur",level:1},hamecons:{id:"hamecons",name:"Hame\xE7ons et bas de ligne",short:"Hame\xE7ons",level:1},vers:{id:"vers",name:"Bo\xEEte de vers",short:"Vers",bait:"ver",level:1},cuilleres:{id:"cuilleres",name:"Cuill\xE8res",short:"Cuill\xE8res",mode:"leurre",level:1},asticots:{id:"asticots",name:"Asticots",short:"Asticots",bait:"asticot",level:cr.asticot},mouches:{id:"mouches",name:"Bombettes et mouches",short:"Mouches",mode:"bombette",level:3},plombs:{id:"plombs",name:"Plombs de fond",short:"Plombs",mode:"fond",level:3},mais:{id:"mais",name:"Ma\xEFs",short:"Ma\xEFs",bait:"mais",level:cr.mais},bouillettes:{id:"bouillettes",name:"Bouillettes",short:"Bouillettes",bait:"bouillette",level:cr.bouillette}},sm={flotteur:"flotteurs",leurre:"cuilleres",bombette:"mouches",fond:"plombs"},xb={ver:"vers",asticot:"asticots",mais:"mais",bouillette:"bouillettes"};function To(n,e){return n==="term"?sm[String(e).split(":")[0]]||null:n==="mode"?sm[e]||null:n==="hook"?"hamecons":n==="leader"?e==="aucun"?null:"hamecons":n==="bait"&&xb[e]||null}var Mo={feet:"bottes",wear:["polaire"],carry:["epuisette"],boxes:["flotteurs","hamecons","vers","cuilleres","asticots"]};function Dh(n){let e=n&&typeof n=="object"?n:{},t=(i,s)=>(Array.isArray(i)?i:[]).filter((r,o,a)=>s[r]&&a.indexOf(r)===o);return{feet:So[e.feet]?e.feet:Mo.feet,wear:t(e.wear??Mo.wear,Fh),carry:t(e.carry??Mo.carry,Od),boxes:t(e.boxes??Mo.boxes,gr).slice(0,Eo)}}var mr=[[5.8,5],[8,8],[11,14],[15,18],[18,15],[19.5,11],[20.6,8]];function Ao(n){if(n<=mr[0][0])return mr[0][1];for(let e=1;e<mr.length;e++){let[t,i]=mr[e];if(n<=t){let[s,r]=mr[e-1],o=(n-s)/(t-s);return r+(i-r)*(o*o*(3-2*o))}}return mr[mr.length-1][1]}function Nh(n){let e=15;for(let t of n.wear)e-=Fh[t].warm;return e-=So[n.feet].warm||0,e}var kh=n=>`${Math.round(n)} \xB0C`,Lh=class{constructor(){this.cold=0,this.warned=0}update(e,t){let i=t.comfort-t.temp;t.inside&&(i-=5),t.wade>.3&&(i+=t.waders?t.wade*2:4);let s=i>0?i*8e-4:-.006;t.fire>0&&(s=Math.min(s,-.06*t.fire)),this.cold=Math.max(0,Math.min(1,this.cold+s*e));let r=null;return this.cold>.35&&this.warned<1&&(this.warned=1,r="cold"),this.cold>.75&&this.warned<2&&(this.warned=2,r="freeze"),this.cold<.15&&(this.warned=0),r}tremble(e){let t=Math.max(0,Math.min(1,(this.cold-.3)/.6));return t*t*(3-2*t)*(e.wear.includes("gants")?.45:1)}};var Bd=.55,rm=n=>Math.atan2(Math.sin(n),Math.cos(n)),Uh=class{constructor({scene:e,camera:t,player:i,field:s,audio:r,progress:o,sky:a}){Object.assign(this,{scene:e,camera:t,player:i,field:s,audio:r,progress:o,sky:a}),this.tackle=new Rh(t,e),this.fx=new Ih(e),this.state="off",this.listeners=[],this.term=new R,this.termVel=new R,this.termPrev=new R,this.flight=null,this.plan=null,this.scare=0,this.fight=null,this.fish=null,this.fishMesh=null,this.rises=[],this.riseClock=3,this.leanMouse=0,this.leanKeys=0,this.lean=0,this.holding=!1,this.chargeT=0,this.power=0,this.reelT=0,this.stateT=0,this.time=0,this.exposure=1,this.tuto=null,this.lastCast=null,this.result=null,this.zoom=0,this.stats={reelGain:0,counterT:0,high:!1,relaxed:!1,lureT:0},this.sinkT=0,this.tremble=0,this.noRodHere=null,this.setRig(o.d.rig,!1),i.lookHook=l=>this._lookHook(l),this._v=new R}on(e){this.listeners.push(e)}emit(e,t){for(let i of this.listeners)i(e,t)}get rod(){return Tn[this.rodId]}get bait(){return H0[this.baitId]}get busy(){return!["off","ready"].includes(this.state)}setRig(e,t=!0,i=!1){if(this.busy&&this.gear&&!i)return!1;let s=this.progress.setRig(e,t),r=this.baitId;return this.rig=s,this.gear=ur(s,{vifs:this.progress.d.vifs}),this.rodId=s.rod,this.baitId=Dd(s),this.tackle.setBait(this.baitId),this.tackle.setRig(s),r!==void 0&&r!==this.baitId&&this.emit("bait",this.baitId),this.emit("gear"),!0}useStarterRig(){return this.busy?!1:(this.progress.setOff([],!1),this.setRig({...Ki,rod:this.progress.has("rod",this.rig.rod)?this.rig.rod:"bambou"}))}selectSetup(e){if(this.busy)return!1;let t=this.progress.selectSetup(e);return this.state==="ready"&&this.progress.setup.off.includes("rod")&&(this._set("off"),this.emit("rod",!1)),this.setRig(t,!0),!0}notReady(){let e=this.progress.missing();if(!e.length)return null;if(e.includes("rod"))return{text:"Ce porte-canne est vide : monte une canne dans l'atelier",html:`Ce porte-canne est vide : monte une canne dans l'atelier ${Re("bag")}`};let t=_o(e.map(i=>hs(i,this.rig.mode)));return{text:`Canne pas pr\xEAte : il manque ${t}`,html:`Canne pas pr\xEAte : il manque ${t}. Finis le montage dans l'atelier ${Re("bag")}`}}refreshGear(){this.gear=ur(this.rig,{vifs:this.progress.d.vifs})}_set(e){this.state=e,this.stateT=0,this.player.frozen=!["off","ready"].includes(e),this.player.leftIsAction=e!=="off",this.emit("state",e)}_lookHook(e){return this.state!=="fight"?!1:(this.leanMouse=rt.clamp(this.leanMouse+e*.0045,-1,1),!0)}toggleRod(){if(this.state==="off"){if(this.progress.setup.off.includes("rod")){this.emit("toast",{...this.notReady(),kind:"warn",dur:3.5});return}let e=this.noRodHere&&this.noRodHere();if(e){this.emit("toast",{text:e,kind:"info",dur:3});return}this.tackle.setVisible(!0),this.tackle.pose.lift=1,this.term.copy(this.tackle.tip),this.termPrev.copy(this.term),this._set("ready"),this.emit("rod",!0);return}if(this.state==="ready"){this._set("off"),this.emit("rod",!1);return}this.emit("toast",{text:"Ram\xE8ne d'abord ta ligne",html:`Ram\xE8ne d'abord ta ligne ${Re("reel")}`,kind:"info"})}press(){this.holding=!0;let e=this.state;if(e==="off"){this.emit("toast",{text:"Sors d'abord ta canne",html:`Sors d'abord ta canne ${Re("rod")}`,kind:"info"});return}if(e==="ready"){let t=this.notReady();if(t){this.emit("toast",{...t,kind:"warn",dur:4});return}if(this.baitId==="alevin"&&this.progress.d.vifs<=0){this.emit("toast",{text:"Ton seau \xE0 vifs est vide ! Garde de petits gardons ou de petites perches, ou change de montage dans l'atelier.",kind:"warn",dur:4});return}this.chargeT=0,this.power=0,this._set("charging"),this.emit("charge");return}if(e==="waiting"){if(this.plan&&this.plan.phase==="take"){this._hook();return}if(this.plan&&this.plan.phase==="run"){this._early("Trop t\xF4t ! Le brochet n'avait pas encore aval\xE9 le vif. Attends que le flotteur plonge.");return}if(this.plan){this._early();return}if(this.baitId!=="cuillere"&&this.stateT<.5)return;this.tackle.target.pitch=1.05,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},120)}}release(){this.holding=!1,this.state==="charging"&&this._cast()}reelIn(){if(this.state==="caught"){this.decide(!1);return}this.state==="waiting"&&(this.plan=null,this._set("retrieve"))}_cast(){let e=this.power;if(e<.06||this.chargeT<.18){this._set("ready");return}let t=this.player.yaw,i=this.player.pitch,s=this.gear;if(s.overload&&e>.8&&!this.tuto){this.audio.whoosh(e),this.audio.snap(),this.baitId==="alevin"&&this.progress.useVif(),this.tackle.target.pitch=.2,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},200),this._set("ready"),this.emit("snapoff"),this.emit("toast",{text:`Crac ! ${Xt(s.castW)} g, c'est trop lourd pour ta canne (${s.rod.cw[0]} \xE0 ${s.rod.cw[1]} g) : le montage est parti. All\xE8ge-le dans l'atelier, ou lance plus doucement.`,kind:"warn",dur:5});return}let r=s.castDist,o=(4+e*r)*rt.clamp(1+i*.7,.55,1.25),a=this.tuto?0:this.tremble;o*=1-a*.18*Math.random();let l=(Math.random()-.5)*(.06+.32*a)*o,c=-Math.sin(t),h=-Math.cos(t),d=new R(this.player.pos.x+c*o+h*l,0,this.player.pos.z+h*o-c*l),u=this.field.sample(d.x,d.z);d.y=Math.max(0,u);let f=this.tackle.tip.clone();this.flight={from:f,to:d,t:0,T:.55+o*.028,H:1.2+o*.16,power:e,dist:o},this.tackle.target.pitch=.2,this.tackle.target.fast=!0,this.audio.whoosh(e),this._set("flying")}_land(){let e=this.flight;this.term.copy(e.to);let t=-this.field.sample(e.to.x,e.to.z),i=this._nearRise(e.to),s={ok:t>=.35,dist:e.dist,depth:t,nearRise:i,pos:e.to.clone(),power:e.power};if(this.lastCast=s,t<0)s.reason="land",this.emit("toast",{text:"Rat\xE9 : ton lancer a fini sur la berge. Vise l'eau !",kind:"warn"}),this._set("retrieve");else if(t<.35)s.reason="shallow",this.audio.plop(.15,e.dist),this.fx.ring(e.to.x,e.to.z,.25),this.emit("toast",{text:"Pas assez d'eau ici : lance plus loin, l\xE0 o\xF9 c'est profond.",kind:"warn"}),this._set("retrieve");else if(this.audio.plop(this.gear.fond?.45:this.baitId==="cuillere"?.35:this.baitId==="mouche"?.05:.22,e.dist),this.fx.ring(e.to.x,e.to.z,this.baitId==="mouche"?.15:.32),this.baitId!=="mouche"&&this.fx.splash(e.to.x,e.to.z,6,.4),this.plan=null,this.reelT=0,this.sinkT=0,this._set("waiting"),this.tackle.target.fast=!1,this.gear.fond&&(this.term.y=-t+.04,this.tuto||this.emit("toast",{text:`Sonde : ${Xt(t)} m d'eau \xB7 plomb pos\xE9 au fond. Surveille le scion !`,kind:"info",dur:3.2})),this.gear.float&&!this.tuto){let r=this.rig,o=r.depth>=t-.05,a=this.gear.balance.state==="sous"?" \xB7 flotteur couch\xE9 : ajoute du plomb":"";this.emit("toast",{text:`Sonde : ${Xt(t)} m d'eau \xB7 app\xE2t \xE0 ${Xt(Math.min(r.depth,t))} m${o?", pos\xE9 sur le fond":""}${a}`,kind:a?"warn":"info",dur:a?4.2:3.2})}this.emit("cast",s)}_nearRise(e,t=25){let i=this.time;return this.rises.some(s=>i-s.t<t&&Math.hypot(s.x-e.x,s.z-e.z)<7)}_plan(e){let t=Math.max(0,-this.field.sample(this.term.x,this.term.z)),i,s;if(e)i=xo[e.sp],s={sp:i,kg:e.kg,cm:Math.cbrt(100*e.kg*1e3/i.K)};else{let c=Id(this.baitId,t,this.sky.dir.y,this._nearRise(this.term),this._mod(t));if(i=G0(c,Math.random()),!i)return null;let h=this.baitId==="alevin"?Math.pow(Math.random(),.6):Math.random();s={sp:i,...V0(i,h,Math.random())}}let o=(this.gear.float||this.gear.fond)&&this.baitId!=="alevin"?e?e.nibbles:i.nibbles[0]+Math.floor(Math.random()*(i.nibbles[1]-i.nibbles[0]+1)):0,a=this.gear.balance,l=i.window*(this.baitId==="mouche"?.85:1)*(a?a.window:1);return this.gear.fond&&(l=i.window*(.85+.25*this.gear.tipSens)),this.baitId==="alevin"&&(l=2.4),{fish:s,nibbles:o,phase:"gap",t:e?e.delay:.3+Math.random()*.6,window:e?e.window:l,forced:!!e}}_mod(e){let t=this.gear;return i=>Y0(t,i,e)}_biteRate(){let e=this.baitId,t=Math.max(0,-this.field.sample(this.term.x,this.term.z)),i=this._nearRise(this.term);if(this.gear.balance&&this.gear.balance.state==="coule")return 0;let s=Id(e,t,this.sky.dir.y,i,this._mod(t)).reduce((a,l)=>a+l,0),o=({ver:1/11,asticot:1/10,mais:1/12,bouillette:1/15,cuillere:1/8,alevin:1/10}[e]||1/13)*Pd(this.sky.dir.y)*rt.clamp(s,.15,1.4);return i&&(o*=e==="mouche"?2.6:1.7),this.scare>0&&(o*=.12),o}_early(e){this.plan=null,this.scare=5,this.audio.chime("fail"),this.emit("early"),this.emit("toast",{text:e||"Trop t\xF4t ! Le poisson a eu peur. Attends que le bouchon s'enfonce.",kind:"warn",dur:e?3.6:2.6})}_hook(){let e=this.plan.fish,t=this.plan.forced;this.plan=null;let i=Math.max(4,Math.hypot(this.term.x-this.player.pos.x,this.term.z-this.player.pos.z)),s=this.gear,r;if(t&&this.tuto)r=this.tuto.fightOpts||{};else{let a=e.sp.id==="brochet"&&!s.steel?Math.max(.35,.75-(s.rig.line-.14)*1.5):0;r={cut:Math.random()<a,unhookRisk:K0(s,e.sp)}}let o={line:s.strength*.75,reel:s.reel.speed,spool:Math.max(30,s.capacity*.55),slip:s.slip};this.fight=new Eh(e,o,i,Math.random,r),this.fish=e,this.fishBaseYaw=Math.atan2(this.term.x-this.player.pos.x,this.term.z-this.player.pos.z),this.fishPos=this.term.clone(),this.fishPos.y=-.4,this.fishHeading=this.fishBaseYaw,this.fishMesh&&this._dropFish(),this.fishMesh=Ch(e.sp),this.fishMesh.scale.setScalar(e.cm/100),this.scene.add(this.fishMesh),this.leanMouse=0,this.stats={reelGain:0,counterT:0,high:!1,relaxed:!1,lureT:this.stats.lureT},this.tackle.target.pitch=1.25,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},150),this.fx.splash(this.term.x,this.term.z,10,.6),this.fx.ring(this.term.x,this.term.z,.5),this.audio.plop(.5,i),this._set("fight"),this.emit("hook",e),this.netUsed=!1,!this.tuto&&e.kg>=wo&&!this.progress.carries("epuisette")&&(clearTimeout(this._netWarn),this._netWarn=setTimeout(()=>{this.state==="fight"&&this.fish===e&&this.emit("toast",{text:"Gros poisson ! Sans \xE9puisette, il faudra le sortir \xE0 la main : \xE7a peut casser au dernier moment.",kind:"info",dur:4})},1600))}_dropFish(){this.fishMesh&&(this.fishMesh.parent&&this.fishMesh.parent.remove(this.fishMesh),this.fishMesh.material.dispose(),this.fishMesh=null)}decide(e){if(this.state!=="caught"||this.decided)return;this.decided=!0;let t=this.progress.addCatch(this.fish,e,{bait:this.baitId,mode:this.rig.mode,sunY:this.sky.dir.y,keepnet:this.progress.carries("bourriche")});this.refreshGear(),this.result={keep:e,...t},this.audio.chime(t.levelUp?"level":"step"),this.emit("decided",{fish:this.fish,...this.result}),this.releaseAnim={t:0,keep:e}}preview(e){let t=this.progress.d.journal[e.sp.id];return{newSpecies:!t||t.n===0,record:!!t&&t.n>0&&e.kg>t.kg,keepnet:this.progress.carries("bourriche")&&!this.progress.keepnetFull}}_updateRises(e){let t=this.time;this.rises=this.rises.filter(c=>t-c.t<30),this.riseClock-=e;let i=this.tuto&&this.tuto.riseAt;if(this.riseClock>0)return;if(i){this._rise(i.x+(Math.random()-.5)*1.5,i.z+(Math.random()-.5)*1.5),this.riseClock=3.5+Math.random()*1.5;return}let s=Pd(this.sky.dir.y);this.riseClock=(5+Math.random()*10)/s;let r=this.player.yaw+(Math.random()-.5)*2.4,o=9+Math.random()*32,a=this.player.pos.x-Math.sin(r)*o,l=this.player.pos.z-Math.cos(r)*o;this.field.sample(a,l)>-1||this._rise(a,l)}_rise(e,t){this.rises.push({x:e,z:t,t:this.time}),this.fx.ring(e,t,.38),this.fx.ring(e,t,.22,.25),this.fx.splash(e,t,4,.3);let i=Math.hypot(e-this.player.pos.x,t-this.player.pos.z);i<45&&this.audio.plop(.12,i),this.emit("rise",{x:e,z:t})}update(e){this.time+=e,this.stateT+=e,this.scare=Math.max(0,this.scare-e),this._updateRises(e),this.fx.update(e);let t=this.tackle,i=this.player,s=this.state,r=t.target,o=this.leanKeys;this.leanMouse*=Math.exp(-e*.5),this.lean=rt.clamp(this.leanMouse+o,-1,1),r.lift=s==="off"?1:s==="caught"?.55:0,r.roll=-.12,r.yaw=.02;let a=!1;if(s==="ready"&&(r.pitch=.5+Math.sin(this.time*1.3)*.015,t.bendTarget=.04),s==="charging"){this.chargeT+=e;let u=this.chargeT/.85%2;this.power=u<1?u:2-u,r.pitch=1.45+this.power*.2,t.bendTarget=.05}(s==="flying"||s==="retrieve")&&(this.stateT>.25&&(r.pitch=.45),t.bendTarget=s==="retrieve"?.12:.02),s==="waiting"&&(this.gear.fond?(r.pitch=this.holding?.22:.3,r.yaw=.05,t.bendTarget=.1):(r.pitch=this.holding&&this.baitId==="cuillere"?.35:.48,t.bendTarget=this.plan&&this.plan.phase==="take"?.35:.05));let l=0;if(s==="waiting"&&this.gear.fond&&!this.holding){let u=this.gear.tipSens,f=this.plan;l=.012*u*Math.sin(this.time*1.7)*(.6+.4*Math.sin(this.time*.37)),f&&f.phase==="nibble"&&(l+=.1*u*Math.sin((.35-f.t)/.35*Math.PI)),f&&f.phase==="take"&&(l+=.3*u*Math.min(1,(f.window-f.t)/.3)*(.85+.15*Math.sin(this.time*14)))}if(t.tipNod+=(l-t.tipNod)*(1-Math.exp(-e*18)),s==="fight"){let u=this.fight;r.pitch=.62,r.yaw=-.02+this.lean*.5,r.roll=-.12+this.lean*.25,t.bendTarget=.12+u.tension*1.2,t.shake=Math.max(0,u.tension-.82)*.8+(u.slipping?.15:0)+this.tremble*.25}else t.shake=this.tremble*(s==="charging"?.6:.35);if(s==="landing"&&(r.pitch=1,t.bendTarget=.5),t.bailOpen=s==="charging"||s==="flying"&&this.stateT<this.flight.T-.05,s==="off"&&t.pose.lift>.97&&t.visible&&t.setVisible(!1),s==="flying"){let u=this.flight;u.t+=e;let f=Math.min(1,u.t/u.T);this.term.lerpVectors(u.from,u.to,f),this.term.y+=u.H*4*f*(1-f),f>=1&&this._land()}else if(s==="waiting")this._updateWaiting(e),a=this.holding&&!this.plan;else if(s==="retrieve"){let u=i.pos.x-this.term.x,f=i.pos.z-this.term.z,m=Math.hypot(u,f),v=7*e;this.term.x+=u/m*Math.min(v,m),this.term.z+=f/m*Math.min(v,m),this.term.y=Math.max(0,this.field.sample(this.term.x,this.term.z))+.01,a=!0,m<2.6&&(this.termPrev.copy(this.term),this._set("ready"),this.emit("retrieved"))}else s==="fight"?a=this._updateFight(e):s==="landing"?this._updateLanding(e):s==="caught"&&this._updateCaught(e);let c=(s==="landing"||s==="caught")&&this.fishMesh?this.fishMesh.userData.anim.uLamp:null;this._lampU&&this._lampU!==c&&(this._lampU.value=0),c&&(c.value=.4*rt.smoothstep(-this.sky.dir.y,-.03,.1)),this._lampU=c,this.audio.reel(a?s==="retrieve"?1:.6:0),this.audio.drag(s==="fight"&&this.fight&&this.fight.slipping,1),i.camera.updateMatrixWorld(!0);let h=t.updateRod(e,a);["off","ready","charging"].includes(this.state)&&this._hang(e,h),this._drawLine(),this._placeTerminal(e);let d=["waiting","fight","charging","flying"].includes(this.state)?1:0;this.zoom+=(d-this.zoom)*(1-Math.exp(-e*2))}_hang(e,t){let i=this.term,s=this.termPrev,r=(i.x-s.x)*.98,o=(i.y-s.y)*.98,a=(i.z-s.z)*.98;s.copy(i),i.x+=r,i.y+=o-9.8*e*e,i.z+=a;let l=this._v.subVectors(i,t),c=l.length();c>3?(i.copy(t),i.y-=Bd,s.copy(i)):c>Bd&&i.copy(t).addScaledVector(l,Bd/c),this.termVel.subVectors(i,s).divideScalar(Math.max(e,.001))}_updateWaiting(e){let t=this.player,i=this.baitId,s=-this.field.sample(this.term.x,this.term.z),r=this.plan,o=this.holding&&!r,a=this.gear.balance;if(a&&a.state==="coule"&&!o){let c=this.sinkT;this.sinkT+=e,c<1.6&&this.sinkT>=1.6&&(this.emit("toast",{text:"Ton flotteur a coul\xE9 : trop de plomb pour lui ! Ram\xE8ne ta ligne et all\xE8ge la plomb\xE9e dans l'atelier de montage.",kind:"warn",dur:5}),this.emit("sunk"))}if(i==="alevin"&&!o&&(!r||r.phase==="gap")&&(this.term.x+=Math.sin(this.time*.7)*Math.sin(this.time*1.9)*e*.12,this.term.z+=Math.cos(this.time*.53)*Math.sin(this.time*1.3)*e*.12),o){let c=t.pos.x-this.term.x,h=t.pos.z-this.term.z,d=Math.hypot(c,h),u=(i==="cuillere"?1.2:1.5)*e;if(this.term.x+=c/d*u,this.term.z+=h/d*u,this.reelT+=e,i==="cuillere"&&(this.stats.lureT+=e),d<2.6||s<.2){this.termPrev.copy(this.term),this._set("ready"),this.emit("retrieved");return}}else this.reelT=0;if(this.gear.fond&&(this.term.y=-Math.max(0,s)+.04),i==="cuillere"){let c=-Math.min(Math.max(.3,s-.3),2.5),h=o?-.45:c;this.term.y+=(h-this.term.y)*(1-Math.exp(-e*(o?1.5:.45)))}let l=this.tuto&&this.tuto.forcedBite;if(!r){let c=i==="cuillere"?this.reelT>.6:!o&&this.stateT>(this.gear.fond?1.6:1.2);l&&this.stateT>.5&&!o?this.plan=this._plan(l):!l&&c&&Math.random()<this._biteRate()*e&&(this.plan=this._plan(null));return}if(r.t-=e,r.phase==="gap"&&r.t<=0&&i==="alevin"&&!r.ran){r.ran=!0,r.phase="run",r.t=1.8+Math.random()*1.2;let c=Math.random()*Math.PI*2;r.dir={x:Math.cos(c),z:Math.sin(c)},this.progress.useVif(),this.refreshGear(),this.audio.tick(),this.fx.ring(this.term.x,this.term.z,.3),this.emit("run"),this.emit("toast",{text:"Le flotteur part sur le c\xF4t\xE9\u2026 Un carnassier a pris le vif. Attends qu'il plonge !",kind:"info",dur:r.t});return}if(r.phase==="run"){if(this.term.x+=r.dir.x*e*.5,this.term.z+=r.dir.z*e*.5,r.t>0)return;r.t=0,r.phase="gap"}if(r.phase==="gap"&&r.t<=0)if(r.nibbles>0)r.phase="nibble",r.t=.35,r.nibbles--,this.gear.fond?this.audio.bell(.35):(this.audio.tick(),this.fx.ring(this.term.x,this.term.z,.12)),this.emit("nibble");else{r.phase="take",r.t=r.window,this.audio.chime("bite"),i==="mouche"?(this.fx.ring(this.term.x,this.term.z,.4),this.fx.splash(this.term.x,this.term.z,8,.45),this.audio.plop(.3,12)):this.gear.float?(this.fx.ring(this.term.x,this.term.z,.3),this.audio.plop(.15,12)):this.gear.fond?(this.audio.bell(1),r.fish.sp.fight>.9&&this.audio.tick()):this.audio.tick(),this.emit("bite",r.fish);let c=this.gear.fond&&(r.fish.sp.id==="carpe"||r.fish.sp.id==="reine"),h=i==="cuillere"?"\xC7a tape ! Ferre !":c?"D\xE9part ! Le scion plonge : ferre !":this.gear.fond?"Le scion plonge ! Ferre !":"Touche ! Ferre !";this.emit("toast",{text:h,kind:"bite",dur:r.window})}else r.phase==="nibble"&&r.t<=0?(r.phase="gap",r.t=.7+Math.random()*1.1):r.phase==="take"&&r.t<=0&&(this.plan=null,this.scare=2,this.emit("late"),this.emit("toast",{text:"Trop tard : il a recrach\xE9 l'app\xE2t. Ferre d\xE8s que \xE7a mord !",kind:"warn"}))}_updateFight(e){let t=this.fight,i=this.player,s=this.holding,r=t.D;t.step(e,{reel:s,lean:this.lean}),s&&t.D<r&&(this.stats.reelGain+=r-t.D),t.counter>.4&&(this.stats.counterT+=e),t.tension>.82&&(this.stats.high=!0),this.stats.high&&t.tension<.6&&(this.stats.relaxed=!0);for(let p of t.events)p==="jump"&&(this.fx.splash(this.fishPos.x,this.fishPos.z,14,.9),this.fx.ring(this.fishPos.x,this.fishPos.z,.6),this.audio.plop(.7,t.D),this.emit("jump")),p==="splash"&&(this.fx.splash(this.fishPos.x,this.fishPos.z,16,1),this.fx.ring(this.fishPos.x,this.fishPos.z,.7),this.audio.plop(.9,t.D)),(p==="nearbreak"||p==="nearslack"||p==="nearsnag")&&this.emit("near",p);let o=this.fishBaseYaw+t.side*.55*Math.min(1,10/Math.max(t.D,4)),a=i.pos.x+Math.sin(o)*t.D,l=i.pos.z+Math.cos(o)*t.D,c;if(t.jumpT>0){let p=1-t.jumpT;c=Math.sin(Math.PI*p)*(.45+.25*Math.cbrt(t.kg))}else c=-rt.lerp(.25,1.3,t.stam)*rt.smoothstep(t.D,3,9)-.15,c=Math.max(c,Math.min(-.15,this.field.sample(a,l)+.3));let h=(a-this.fishPos.x)/Math.max(e,.001),d=(l-this.fishPos.z)/Math.max(e,.001);Math.hypot(h,d)>.25&&(this.fishHeading+=rm(Math.atan2(h,d)-this.fishHeading)*(1-Math.exp(-e*4))),this.fishPos.set(a,c,l);let u=this.fishMesh,f=u.userData.anim;u.position.copy(this.fishPos),u.rotation.set(t.jumpT>0?-Math.cos(Math.PI*(1-t.jumpT))*.9:0,this.fishHeading,t.jumpT>0?.5:0,"YXZ"),f.uSwim.value+=e*(t.mode==="rush"?16:t.jumpT>0?20:8),f.uAmp.value=t.mode==="rush"||t.jumpT>0?1:.55,f.uBend.value=t.jumpT>0?Math.sin(this.time*18)*.6:0;let m=Math.atan2(-(a-i.pos.x),-(l-i.pos.z));i.yaw+=rm(m-i.yaw)*(1-Math.exp(-e*1.4));let v=Math.max(-.32,-Math.atan2(i.camera.position.y-.2,Math.max(t.D,2))+.04);if(i.pitch+=(v-i.pitch)*(1-Math.exp(-e*.8)),t.result){if(t.result==="landed"&&!this.tuto&&this.fish.kg>=wo)if(this.progress.carries("epuisette"))this.netUsed=!0;else{let p=this.player.pos.y>.6&&this.field.sample(this.player.pos.x,this.player.pos.z)<.6,g=Math.min(.8,.35+(this.fish.kg-wo)*.12+(p?.1:0));Math.random()<g?(t.result="nonet",t.reason=`Trop lourd pour le sortir \xE0 la main (${Xt(this.fish.kg)} kg) : il s'est d\xE9croch\xE9 au dernier moment. Avec l'\xE9puisette, il \xE9tait \xE0 toi !`):this.emit("toast",{text:"Ouf, sorti \xE0 la main ! Pour les gros poissons, emporte l'\xE9puisette (coffre du chalet).",kind:"info",dur:3.5})}if(t.result==="landed")this._set("landing"),this.landT=0,this.landFrom=this.camera.worldToLocal(u.position.clone()),this.camera.add(u),u.position.copy(this.landFrom),this.fx.splash(a,l,18,1),this.fx.ring(a,l,.6),this.audio.plop(.8,4);else{let p=this.fish;t.result==="nonet"?this.audio.plop(.7,3):this.audio.snap(),this.audio.chime("fail"),this.emit("toast",{text:t.reason,kind:"warn",dur:4.5}),this.emit("lost",{result:t.result,fish:p}),this._dropFish(),this.fight=null,t.result==="unhook"||t.result==="nonet"?(this.term.set(a,0,l),this._set("retrieve")):(this._set("ready"),this.term.copy(this.tackle.tip),this.termPrev.copy(this.term))}}return s&&!t.slack}_holdPos(){let e=this._hold||(this._hold=new R),t=window.innerWidth||960,i=window.innerHeight||540,s=Math.tan(rt.degToRad(this.camera.fov)/2),r=s*t/i,o=this.fish?this.fish.cm/100:.3,a=t<=700&&i>t,l=t>i&&i<560&&document.body.classList.contains("touch"),c=a?0:l?Math.min(300,t*.42)+24:Math.min(360,t*.45),h=a?Math.min(360,i*.45):0,d=(t-c)/t,u=(i-h)/i,f=Math.max(.55,o/(2*.78*r*d),o*.3/(2*.7*s*u)),m=(t-c)/2/t*2-1,v=1-(i-h)/2/i*2;return e.set(m*f*r,v*f*s-.06,-f),e}_updateLanding(e){this.landT+=e/1.1;let t=Math.min(1,this.landT),i=this.fishMesh,s=t*t*(3-2*t);i.position.lerpVectors(this.landFrom,this._holdPos(),s),i.position.y+=Math.sin(Math.PI*t)*.5,i.rotation.set(0,Math.PI/2,.2*(1-s));let r=i.userData.anim;r.uSwim.value+=e*18,r.uAmp.value=1,t>=1&&(this.fight=null,this.decided=!1,this.result=null,this._set("caught"),this.audio.chime("catch"),this.emit("landed",{fish:this.fish,...this.preview(this.fish)}))}_updateCaught(e){let t=this.fishMesh;if(this.player.pitch+=(-.06-this.player.pitch)*(1-Math.exp(-e*2)),!t)return;let i=t.userData.anim,s=Math.max(0,Math.sin(this.time*.9))**8;if(i.uSwim.value+=e*(6+s*20),i.uAmp.value=.15+s*.9,i.uBend.value=Math.sin(this.time*.7)*.15,!this.releaseAnim){let o=this._holdPos();t.position.set(o.x,o.y+Math.sin(this.time*1.4)*.01,o.z),t.rotation.set(.05,Math.PI/2+Math.sin(this.time*.6)*.15,.08);return}let r=this.releaseAnim;if(r.t+=e,r.keep?(t.position.y-=e*1.4,t.rotation.z+=e*1.5):(t.position.z-=e*1.6,t.position.y-=e*1.1,i.uAmp.value=1),r.t>.7){if(!r.keep){let o=this.camera.localToWorld(t.position.clone()),a=this._v.set(-Math.sin(this.player.yaw),0,-Math.cos(this.player.yaw)),l=this.player.pos.x+a.x*2.5,c=this.player.pos.z+a.z*2.5;this.fx.splash(l,c,12,.7),this.fx.ring(l,c,.5),this.audio.plop(.5,3)}this._dropFish(),this.releaseAnim=null,this.fish=null,this._set("ready"),this.term.copy(this.tackle.tip),this.termPrev.copy(this.term)}}_drawLine(){let e=this.tackle,t=this.state,i=this.term,s=e.tip;if(t==="fight"||t==="landing"){let o=t==="fight"?this.fishPos:this.fishMesh.getWorldPosition(this._v),a=this.fight,l=a?a.slack:0;if(o.y<0&&t==="fight"){let c=Math.hypot(o.x-s.x,o.z-s.z),h=Math.min(.35,-o.y*.9/Math.max(c,1)),d=new R(o.x+(s.x-o.x)*h,.004,o.z+(s.z-o.z)*h);e.updateLine(o,l>0?Math.min(2.2,.3+l*.8):.02,d)}else e.updateLine(o,0,null);return}if((t==="waiting"||t==="retrieve")&&(this.baitId==="cuillere"||this.gear.fond)&&i.y<-.05){let o=Math.hypot(i.x-s.x,i.z-s.z),a=Math.min(.5,-i.y*1.2/Math.max(o,1)),l=new R(i.x+(s.x-i.x)*a,.004,i.z+(s.z-i.z)*a);e.updateLine(i,this.gear.fond?.01:.05,l);return}let r=0;t==="waiting"&&(r=Math.hypot(i.x-s.x,i.z-s.z)*(this.holding?.02:.09)),t==="flying"&&(r=.3),e.updateLine(this.state==="caught"?s:i,r,null)}_placeTerminal(e){let t=this.tackle,i=this.state,s=this.term,r=i==="fight"||i==="landing"||i==="caught"||i==="off";if(t.float.visible=t.lure.visible=t.fly.visible=t.bomb.visible=!1,r||!t.visible)return;let o=t.terminal;if(!o)return;o.visible=!0,o.position.copy(s),o.rotation.set(0,0,0);let a=this.camera.position.distanceTo(s),l=Math.min(3.6,1+Math.max(0,a-4)*.1);if(o===t.float){let c=s.y,h=t.floatSize;if(o.scale.setScalar(1.5*l*h),i==="waiting"){let d=l*h,u=this.gear.balance||{state:"moyen",nibble:.7},f={parfait:-.042,moyen:-.006,sous:.004,coule:0}[u.state];c=(.008*Math.sin(this.time*1.7)+f)*d;let m=u.state==="sous"?1.3:0,v=this.plan;if(v&&v.phase==="nibble"&&(c-=.035*d*u.nibble*Math.sin((.35-v.t)/.35*Math.PI)),v&&v.phase==="run"&&(c-=.03*d,m=Math.max(m*.5,.35+Math.sin(this.time*9)*.08)),v&&v.phase==="take"){let p=Math.min(1,(v.window-v.t)/(u.state==="sous"?.6:.25));c-=.22*d*p,m*=1-p,s.x+=Math.sin(this.time*3)*e*.15}u.state==="coule"&&(c=-Math.min(.6,this.sinkT*.22)*d-.04*d),o.rotation.z=Math.sin(this.time*1.1)*.06+m,o.position.y=c}else i!=="flying"&&(o.rotation.z=rt.clamp(this.termVel.x*.2,-.6,.6));t.floatBase.value=o.position.y,o.material.emissiveIntensity=.55/Math.max(this.exposure,.2)}else if(o===t.lure)t.blade.rotation.z+=e*(i==="waiting"&&this.holding?30:i==="flying"?20:2),o.rotation.y=this.player.yaw;else if(o===t.fly){o.scale.setScalar(1.7*l),i==="waiting"&&(o.position.y=this.plan&&this.plan.phase==="take"?-.08:.004),o.children[1].material.emissiveIntensity=.3/Math.max(this.exposure,.2);let c=t.bomb;c.visible=!0;let h=this.player.pos,d=h.x-s.x,u=h.z-s.z,f=Math.max(.01,Math.hypot(d,u)),m=i==="flying"?.25:Math.min(1.5,f*.4);c.position.set(s.x+d/f*m,i==="flying"?s.y+.05:.002,s.z+u/f*m),c.scale.setScalar(l*t.bombSize)}}};var wt=n=>document.getElementById(n),An=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function vb(n){let e=n.state,t=n.baitId,i=n.gear&&n.gear.fond,s=n.plan,r=e==="waiting"&&!!s&&s.phase==="take",o={text:"",touchText:"",ctl:[],act:null,reel:null,hot:r};return e==="off"?(o.ctl=[["rod","Sortir la canne"],["bag","Montage"],["journal","Carnet"]],o.touchText="Touche <b>Canne</b> pour p\xEAcher"):e==="ready"?(o.ctl=[["action","Lancer","maintenir"],["rod","Ranger la canne"],["bag","Montage"]],o.touchText="Maintiens <b>Lancer</b> : la jauge monte et descend",o.act="Lancer"):e==="charging"?(o.text="Rel\xE2che quand la jauge est en haut",o.ctl=[["action","Rel\xE2cher pour lancer"]],o.act="L\xE2cher !"):e==="flying"?o.act="Lancer":e==="waiting"?(i?o.text="Surveille le scion, le bout de la canne : ferre quand il plonge":t==="alevin"?o.text="Quand le flotteur part sur le c\xF4t\xE9, attends qu'il plonge, puis ferre":t==="cuillere"?o.text="Mouline doucement pour animer la cuill\xE8re, ferre quand \xE7a tape":t==="mouche"?o.text="Ferre d\xE8s que l'eau \xE9clate sur la mouche":o.text="Surveille le bouchon : ferre quand il coule",o.ctl=t==="cuillere"?[["action","Mouliner","maintenir"],["action","Ferrer","appuyer"],["reel","Ramener"]]:[["action","Ferrer"],["reel","Ramener"]],o.act=r?"Ferrer !":t==="cuillere"?"Mouliner":"Ferrer",o.reel="Ramener"):e==="fight"?(o.ctl=[["action","Mouliner","maintenir"],["lean","Pencher la canne"]],o.touchText="Maintiens <b>Mouliner</b> \xB7 pouce gauche (joystick) pour pencher la canne",o.act="Mouliner"):e==="retrieve"&&(o.text="On ram\xE8ne la ligne\u2026",o.act="\u2026"),o.touchText||(o.touchText=o.text),o}var Oh=class{constructor(e){this.touch=e,this.act=wt("actBtn"),this.reelBtn=wt("reelBtn"),this.el={prompt:wt("prompt"),power:wt("power"),powerFill:wt("powerFill"),fight:wt("fightbox"),tfill:wt("tfill"),fdist:wt("fdist"),fmsg:wt("fmsg"),fleft:wt("fleft"),fright:wt("fright"),sfill:wt("sfill"),lean:wt("leanDot"),toast:wt("toast"),card:wt("card"),lvl:wt("lvlChip"),lvlFill:wt("lvlFill"),lvlTxt:wt("lvlTxt"),bait:wt("baitChip"),journal:wt("journal"),bag:wt("bag"),jbody:wt("jbody"),bbody:wt("bbody"),tdrag:wt("tdrag"),kit:wt("kit"),temp:wt("tempChip"),tempTxt:wt("tempTxt"),coldFill:wt("coldFill"),useTip:wt("useTip"),useBtn:wt("useBtn")},this.toastT=0,this.cardT=0}prompt(e,t,i){let s=vb(i),r=dt.device,o="";if(r==="touch")o=s.touchText;else{let l=s.ctl.map(([c,h,d])=>{let u=dt.glyph(c);return u?`<span class="ctl${s.hot&&h.startsWith("Ferrer")?" hot":""}">${u}<b>${h}</b>${d?`<small>${d}</small>`:""}</span>`:""}).join("");o=(s.text?`<span class="ptx">${s.text}</span>`:"")+(l?`<span class="ctls">${l}</span>`:"")}o!==this._lastPrompt&&(this.el.prompt.innerHTML=o,this._lastPrompt=o),this.el.prompt.classList.toggle("show",!!o);let a=s.act||"Action";this.act&&a!==this._lastAct&&(this.act.textContent=a,this._lastAct=a),this.act&&this.act.classList.toggle("hot",s.hot),this.reelBtn&&this.reelBtn.classList.toggle("dim",!s.reel&&e!=="caught")}refresh(){this._lastPrompt=null,this._use=null,dt.refresh(document)}power(e){let t=e!==null;this.el.power.classList.toggle("show",t),t&&(this.el.powerFill.style.transform=`scaleY(${e.toFixed(3)})`)}fight(e,t){let i=!!e;if(this.el.fight.classList.toggle("show",i),!i)return;let s=Math.min(1.15,e.tension)/1.15;this.el.tfill.style.transform=`scaleX(${s.toFixed(3)})`,this.el.tfill.className=e.tension>.92?"red":e.tension>.72?"amber":"",this._slip!==e.slip&&(this._slip=e.slip,this.el.tdrag.style.left=(Math.min(1,e.slip/1.15)*100).toFixed(1)+"%"),this.el.tdrag.classList.toggle("on",!!e.slipping),this.el.fdist.textContent=Math.max(0,e.D).toFixed(1).replace(".",",")+" m",this.el.sfill.style.transform=`scaleX(${e.stam.toFixed(3)})`;let r="";e.slack>0?r="Fil mou ! Mouline vite":e.slipping&&e.slip>1?r="Frein trop serr\xE9 : le fil va casser !":e.jumpT>0?r="Il saute ! Ne mouline pas":e.tension>.92?r="Trop tendu : rel\xE2che !":Math.abs(e.side)>.45?r=e.side<0?"Il tire \xE0 gauche : penche \xE0 droite":"Il tire \xE0 droite : penche \xE0 gauche":e.mode==="rush"?r="Il part en fl\xE8che !":r="Mouline !",r!==this._lastMsg&&(this.el.fmsg.textContent=r,this._lastMsg=r),this.el.fleft.classList.toggle("on",e.side<-.45),this.el.fright.classList.toggle("on",e.side>.45),this.el.fight.classList.toggle("good",e.counter>.4),this.el.lean.style.transform=`translateX(${(t*46).toFixed(1)}px)`}toast(e,t="info",i=2.6,s=!1){let r=this.el.toast;s?r.innerHTML=e:r.textContent=e,r.className="show "+t,this.toastT=i}tick(e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&(this.el.toast.className="")),this.cardT>0&&(this.cardT-=e,this.cardT<=0&&this.hideCard())}level(e){let t=e,i=t.xpNext,s=i?(t.d.xp-t.xpLevelStart)/(i-t.xpLevelStart):1;this.el.lvlTxt.textContent=`Niv. ${t.level}`,this.el.lvlFill.style.transform=`scaleX(${Math.max(0,Math.min(1,s)).toFixed(3)})`,this.el.lvl.title=i?`${t.d.xp} / ${i} XP`:`${t.d.xp} XP`}bait(e,t,i=[]){if(this.el.bait.classList.toggle("bad",i.length>0),i.length){this.el.bait.textContent=i.includes("rod")?"Porte-canne vide":"Canne pas pr\xEAte : il manque "+_o(i.map(s=>hs(s,e.mode)));return}this.el.bait.textContent=X0(e)+(e.mode==="flotteur"&&e.bait==="alevin"?` \xB7 ${t} vif${t>1?"s":""}`:"")}showCard(e,t){let i=this.el.card,s=e.sp,r=s.legendary?"L\xE9gendaire !":t.newSpecies?"Nouvelle esp\xE8ce !":t.record?"Nouveau record !":"";i.innerHTML=`
      ${r?`<div class="cbadge">${r}</div>`:""}
      <h3>${An(s.name)}</h3>
      <p class="latin">${An(s.latin)}</p>
      <div class="cstats"><div><b>${ar(e.kg)}</b><span>poids</span></div><div><b>${Ld(e.cm)}</b><span>longueur</span></div></div>
      <p class="cdesc">${An(s.desc)}</p>
      <div class="cact">
        <button id="keepBtn">Garder ${Re("keep")}</button>
        <button id="relBtn" class="primary">Rel\xE2cher ${Re("release")}</button>
      </div>
      <p class="chint">${t.keepnet?"Gard\xE9, il attend vivant dans ta bourriche : tu pourras tout rel\xE2cher plus tard (carnet).":"Rel\xE2cher rapporte 25 % d'XP en plus."}</p>
      <div class="cres" id="cres"></div>`,i.classList.add("show"),this.cardT=0}cardResult(e){let t=wt("cres");if(!t)return;let i=e.net?` \xB7 dans ta bourriche (${e.netN}/${Us})`:e.vif?" \xB7 gard\xE9":" \xB7 gard\xE9, il part avec toi",s=[`<b>+${e.xp} XP</b>${e.keep?i:" \xB7 rel\xE2ch\xE9, merci pour lui !"}`];e.levelUp&&s.push(`<b>Niveau ${e.levelUp} !</b>`),e.vif&&s.push(`Mis dans ton seau \xE0 vifs (${e.vifs})`),e.vifGift&&s.push("Cadeau : <b>6 alevins</b> pour p\xEAcher au vif !");for(let r of e.unlocked.slice(0,4))s.push(`D\xE9bloqu\xE9 : <b>${An(r)}</b>${dt.device==="touch"?"":` (atelier : ${Re("bag")})`}`);e.unlocked.length>4&&s.push(`\u2026 et ${e.unlocked.length-4} autre${e.unlocked.length>5?"s":""} dans l'atelier`);for(let r of e.done)s.push(`D\xE9fi r\xE9ussi : <b>${An(r.name)}</b> (+${r.xp} XP)`);t.innerHTML=s.map(r=>`<p>${r}</p>`).join(""),this.el.card.classList.add("decided"),this.cardT=3.2+e.done.length*.8+Math.min(5,e.unlocked.length)*.8+(e.vif||e.vifGift?.8:0)}hideCard(){this.el.card.classList.remove("show","decided"),this.cardT=0}renderJournal(e){let t=e,i=t.d,s=an.map(c=>{let h=i.journal[c.id],d=c.look,u=`background:linear-gradient(180deg,${d.back},${d.side} 55%,${d.belly})`;return h?`<div class="jcard"><div class="sw" style="${u}"></div><div><h4>${An(c.name)} <span class="n">\xD7${h.n}</span></h4>
        <p class="latin">${An(c.latin)}</p>
        <p>Record : <b>${ar(h.kg)}</b> \xB7 ${Ld(h.cm)}</p></div></div>`:`<div class="jcard unknown"><div class="sw"></div><div><h4>${c.legendary?"L\xE9gende ?":"Esp\xE8ce inconnue"}</h4>
          <p class="hint">${An(_b(c))}</p></div></div>`}).join(""),r=vo.map(c=>`<li class="${i.challenges[c.id]?"ok":""}"><span class="tick" aria-hidden="true"></span><b>${An(c.name)}</b> ${An(c.desc)} <span class="xp">+${c.xp} XP</span></li>`).join(""),o=t.xpNext,a=i.keepnet||[],l=a.length?`<div class="knet"><p><b>Bourriche : ${a.length} poisson${a.length>1?"s":""}</b> (${ar(a.reduce((c,h)=>c+h.kg,0))}) gard\xE9${a.length>1?"s":""} vivant${a.length>1?"s":""}<br><small>Rel\xE2che-les tous : chacun rapporte son bonus de rel\xE2che.</small></p><button class="primary" data-act="release">Tout rel\xE2cher</button></div>`:"";this.el.jbody.innerHTML=`${l}
      <p class="jstats">Niveau <b>${t.level}</b> \xB7 ${i.xp}${o?" / "+o:""} XP \xB7 ${i.catches} prise${i.catches>1?"s":""} \xB7 ${i.released} rel\xE2ch\xE9${i.released>1?"s":""} \xB7 ${i.kept} gard\xE9${i.kept>1?"s":""}</p>
      <div class="jgrid">${s}</div>
      <h3>D\xE9fis</h3><ul class="jch">${r}</ul>`}open(e,t){this.el[e].hidden=!t}isOpen(e){return!this.el[e].hidden}temp(e,t){let i=`${Math.round(e)} \xB0C`;i!==this._tt&&(this.el.tempTxt.textContent=i,this._tt=i);let s=t>.75?"freeze":t>.12?"cold":"";s!==this._tc&&(this.el.temp.className=s,this.el.temp.setAttribute("aria-label",`Temp\xE9rature ${i}${s==="freeze"?", tu grelottes":s?", tu as froid":""}`),this._tc=s),this.el.coldFill.style.transform=`scaleX(${Math.min(1,t).toFixed(2)})`}use(e){let t=e?e.text:"";t!==this._use&&(this._use=t,document.body.classList.toggle("use-on",!!e),e&&(this.el.useTip.innerHTML=`${dt.glyph("use")}<span>${An(e.text)}</span>`,this.el.useBtn.textContent=e.verb))}},yb={ver:"au ver",cuillere:"\xE0 la cuill\xE8re",mouche:"\xE0 la mouche",alevin:"au vif",asticot:"aux asticots",mais:"au ma\xEFs",bouillette:"\xE0 la bouillette"};function _b(n){let e=Object.entries(n.baits).sort((r,o)=>o[1]-r[1])[0][0];if(n.id==="reine")return"On parle d'une ombre \xE9norme qui fouille la vase la nuit\u2026 et qui ne regarde que les bouillettes.";if(n.legendary)return"Une rumeur parle d'un \xE9clat dor\xE9 au cr\xE9puscule, au-dessus des eaux profondes.";let t=n.depth[0]>=6?"au plus profond du lac":n.depth[0]>=4?"en eau profonde":n.depth[1]<=5?"pr\xE8s du bord":"\xE0 mi-profondeur",i=n.layer>=.98?", app\xE2t pos\xE9 au fond":n.layer>=.75?", app\xE2t pr\xE8s du fond":n.layer<=.35?", app\xE2t pr\xE8s de la surface":"",s=n.onlyNight?", seulement la nuit":n.night?", surtout la nuit":"";return`Indice : plut\xF4t ${t}${i}, ${yb[e]}${s}.`}var om="lac-peche-v1",bb=12,Bh=3,zd=()=>({rig:{...Ki},off:[...Yi]});function am(){return{xp:0,journal:{},kept:0,released:0,catches:0,rig:{...Ki},vifs:0,vifGift:!1,guideDone:!1,setups:[{rig:{...Ki},off:[]},zd(),zd()],active:0,gift:!1,challenges:{},kit:JSON.parse(JSON.stringify(Mo)),keepnet:[],tuto:0,tutoDone:!1,log:[]}}var zh=class{constructor(){this.d=am();try{let e=localStorage.getItem(om);if(e){let t=JSON.parse(e);if(Object.assign(this.d,t),!t.rig){let i=t.bait==="cuillere"?"cuillere":t.bait==="mouche"?"mouche":"perche";this.d.rig=Ua(i,this.level,this.d.gift)||{...Ki},t.rod==="carbone"&&this.level>=4&&(this.d.rig.rod="carbone")}Array.isArray(t.setups)||(this.d.setups=null)}}catch{}this._setups(),this.d.kit=Dh(this.d.kit),Array.isArray(this.d.keepnet)||(this.d.keepnet=[]),this.d.keepnet=this.d.keepnet.filter(e=>e&&xo[e.id]).slice(0,Us),this._vifGift()}_setups(){let e=this.d;for((!Array.isArray(e.setups)||!e.setups.length)&&(e.setups=[{rig:e.rig,off:[]}]);e.setups.length<Bh;)e.setups.push(zd());e.setups.length=Bh,e.setups=e.setups.map(t=>({rig:cs(t&&t.rig,this.level,e.gift),off:(t&&Array.isArray(t.off)?t.off:[]).filter((i,s,r)=>Yi.includes(i)&&r.indexOf(i)===s)})),e.active=Math.max(0,Math.min(Bh-1,e.active|0)),e.rig=e.setups[e.active].rig}save(){try{localStorage.setItem(om,JSON.stringify(this.d))}catch{}}get level(){return W0(this.d.xp)}get xpLevelStart(){return Fa[this.level-1]}get xpNext(){return Fa[this.level]??null}has(e,t){return ei(e,t,this.level,this.d.gift)}_vifGift(){return!this.d.vifGift&&this.has("bait","alevin")?(this.d.vifGift=!0,this.d.vifs=Math.max(this.d.vifs,6),!0):!1}useVif(){return this.d.vifs<=0?!1:(this.d.vifs--,this.save(),!0)}setRig(e,t=!0){return this.d.rig=cs(e,this.level,this.d.gift),this.setup.rig=this.d.rig,t&&this.save(),this.d.rig}get setup(){return this.d.setups[this.d.active]}missing(e=this.d.active){let t=this.d.setups[e];return q0(t.rig.mode).filter(i=>t.off.includes(i))}setOff(e,t=!0){this.setup.off=Yi.filter(i=>e.includes(i)),t&&this.save()}selectSetup(e){return this.d.active=Math.max(0,Math.min(Bh-1,e|0)),this.d.rig=this.setup.rig,this.save(),this.d.rig}get kit(){return this.d.kit}wears(e){return this.d.kit.wear.includes(e)}carries(e){return this.d.kit.carry.includes(e)}packed(e){return!e||this.d.kit.boxes.includes(e)}setFeet(e){this.d.kit.feet=e,this.d.kit=Dh(this.d.kit),this.save()}toggleKit(e,t){let i=this.d.kit[e],s=i.indexOf(t);if(s>=0)i.splice(s,1);else{if(e==="boxes"&&(i.length>=Eo||!gr[t]))return!1;i.push(t)}return this.d.kit=Dh(this.d.kit),this.save(),!0}get keepnetFull(){return this.d.keepnet.length>=Us}releaseKeepnet(){let e=this.d,t=e.keepnet.length;if(!t)return null;let i=new Set(hr(this.level,e.gift)),s=this.level,r=0,o=0;for(let h of e.keepnet)r+=Math.max(1,Math.round(h.xp*.25)),o+=h.kg;e.xp+=r,e.kept=Math.max(0,e.kept-t),e.released+=t;for(let h of e.log)h.net&&(h.kept=!1,delete h.net);e.keepnet=[];let a=[];if(e.released>=5&&!e.challenges.release5){e.challenges.release5=!0;let h=vo.find(d=>d.id==="release5");e.xp+=h.xp,a.push(h)}let l=hr(this.level,e.gift).filter(h=>!i.has(h)),c=this._vifGift();return this.save(),{n:t,xp:r,kg:o,done:a,levelUp:this.level>s?this.level:0,unlocked:l,vifGift:c}}addCatch(e,t,i){let s=this.d,r=e.sp,o=new Set(hr(this.level,s.gift)),a=this.level,l=s.journal[r.id]||(s.journal[r.id]={n:0,kg:0,cm:0}),c=l.n===0,h=!c&&e.kg>l.kg;l.n++,e.kg>l.kg&&(l.kg=e.kg,l.cm=e.cm),s.catches++,t?s.kept++:s.released++;let d=r.xp*(.6+.8*(e.kg-r.min)/(r.max-r.min));c&&(d*=1.5),h&&(d*=1.3),t||(d*=1.25),d=Math.max(1,Math.round(d)),s.xp+=d;let u=!1;t&&(r.id==="gardon"||r.id==="perche")&&e.kg<=.2&&this.has("bait","alevin")&&s.vifs<bb&&(s.vifs++,u=!0);let f=[],m=_=>{if(!s.challenges[_]){s.challenges[_]=!0;let w=vo.find(y=>y.id===_);s.xp+=w.xp,f.push(w)}};m("first"),e.kg>=1&&m("kilo"),r.id==="brochet"&&i.bait==="cuillere"&&m("pike_spoon"),r.id==="brochet"&&i.bait==="alevin"&&m("pike_live"),(r.id==="truite"||r.id==="doree")&&i.bait==="mouche"&&m("trout_fly"),i.sunY<-.01&&m("dusk"),s.released>=5&&m("release5"),["gardon","perche","truite","brochet","omble"].every(_=>s.journal[_])&&m("all"),r.id==="doree"&&m("legend"),(r.id==="carpe"||r.id==="tanche"||r.id==="reine")&&i.mode==="fond"&&m("fond"),e.kg>=5&&m("heavy"),r.id==="lotte"&&m("night"),r.id==="cristivomer"&&m("deep"),an.filter(_=>!_.legendary).every(_=>s.journal[_.id])&&m("all2"),r.id==="reine"&&m("queen");let v=t&&!u&&i.keepnet&&s.keepnet.length<Us;v&&s.keepnet.push({id:r.id,kg:+e.kg.toFixed(3),cm:Math.round(e.cm),xp:d}),s.log.unshift({id:r.id,kg:+e.kg.toFixed(3),cm:Math.round(e.cm),kept:t,...v?{net:!0}:{}}),s.log.length=Math.min(s.log.length,12);let p=hr(this.level,s.gift).filter(_=>!o.has(_)),g=this._vifGift();return this.save(),{xp:d,newSpecies:c,record:h,done:f,levelUp:this.level>a?this.level:0,unlocked:p,vif:u,vifGift:g,vifs:s.vifs,net:v,netN:s.keepnet.length}}finishGuide(){let e=this.d,t=!e.guideDone,i=new Set(hr(this.level,e.gift)),s=this.level;e.guideDone=!0;let r=null;e.challenges.rig||(e.challenges.rig=!0,r=vo.find(l=>l.id==="rig"),e.xp+=r.xp);let o=hr(this.level,e.gift).filter(l=>!i.has(l)),a=this._vifGift();return this.save(),{first:t,challenge:r,levelUp:this.level>s?this.level:0,unlocked:o,vifGift:a}}speciesList(){return an.map(e=>({sp:e,j:this.d.journal[e.id]||null}))}reset(){this.d=am(),this.save()}};var Lt=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Mb=new Set(["line","float","hook","spoon","bombette","plomb","lead","depth","drag"]),lm={ver:"tous poissons",asticot:"gardon, chevesne",mais:"carpe, tanche",bouillette:"grosses carpes",alevin:"brochet"},xr=n=>(n<2?Math.round(n*100)/100:Math.round(n*10)/10).toString().replace(".",",")+" g",Os=n=>Math.max(0,Math.min(100,n*100)).toFixed(1)+"%",Wn=[{id:"intro",title:"Monter sa canne",text:"Monter une canne, c'est assembler les pi\xE8ces dans l'ordre : la canne, le moulinet, le fil qu'on passe dans les anneaux, puis le flotteur, les plombs, le bas de ligne, l'hame\xE7on et l'app\xE2t. Ensuite on r\xE8gle la profondeur et le frein. On le fait ensemble, pi\xE8ce par pi\xE8ce, et le sch\xE9ma montre chaque \xE9tape.",btn:"Commencer"},{id:"rod",sec:"rod",title:"La canne",text:"Choisis ta canne. Regarde sa <b>puissance</b> (par exemple 2\u201312 g) : c'est le poids qu'elle lance bien. Trop l\xE9ger, elle ne se plie pas et lance court. Trop lourd, elle peut casser. Pour p\xEAcher au flotteur, la canne bambou est parfaite.",ok:n=>n.g.touched.rod,okText:n=>`${n.rod.name} : elle lance bien de ${n.rod.cw[0]} \xE0 ${n.rod.cw[1]} g. Retiens ces chiffres, on va peser le montage.`},{id:"reel",sec:"reel",title:"Le moulinet",text:"Fixe le moulinet sous la canne. Son chiffre (1000, 2500, 4000) est sa taille : plus il est gros, plus il contient de fil et plus son <b>frein</b> peut serrer fort. Un 2500 va bien avec une canne l\xE9g\xE8re.",ok:n=>n.g.touched.reel,okText:n=>`${n.reel.name} fix\xE9 : son frein serre jusqu'\xE0 ${n.reel.maxDrag} kg.`},{id:"line",sec:"line",title:"Le fil",text:"Remplis la bobine avec le <b>corps de ligne</b>. Plus le fil est \xE9pais, plus il est solide, mais plus les poissons le voient et moins tu lances loin. Pour d\xE9buter, 0,18 mm (3,6 kg) est un bon choix.",ok:n=>n.g.touched.line,okText:n=>`${ti(n.rig.line)} : il tient ${ci(n.mainKg)}. Ta bobine en contient environ ${n.capacity} m.`},{id:"thread",title:"Passer le fil dans les anneaux",text:"Passe le fil dans les anneaux, du plus gros (pr\xE8s du moulinet) au plus petit (le scion, au bout). <b>Touche les anneaux dans l'ordre</b>, sur le sch\xE9ma ou ci-dessous : du plus gros au plus petit.",ok:n=>n.g.threaded>=5,okText:()=>"Le fil passe dans tous les anneaux jusqu'au scion. Un anneau oubli\xE9 et le fil frotte, s'use et casse."},{id:"float",sec:"term",title:"Le flotteur",text:"Enfile le flotteur sur le fil. Son poids en grammes est sa <b>portance</b> : le poids de plomb qu'il peut porter. Petit flotteur : plus sensible. Gros flotteur : plus stable, il porte plus loin et il est obligatoire pour un vif. Prends un 2 g.",ok:n=>n.g.touched.float,okText:n=>`Flotteur de ${n.rig.float} g : il peut porter environ ${n.rig.float} g de plomb.`},{id:"lead",sec:"lead",title:"La plomb\xE9e",text:"Pince les plombs sous le flotteur. C'est le plus important pour bien <b>g\xE9rer le poids</b> : vise 85 \xE0 100 % de sa portance, pour que seule l'antenne d\xE9passe de l'eau. Pas assez : il se couche et les touches se voient mal. Trop : il coule. Regarde le flotteur sur le sch\xE9ma.",ok:(n,e)=>e.balance&&e.balance.state==="parfait",hint:n=>({sous:"Il est couch\xE9 : ajoute du plomb.",moyen:"Il d\xE9passe encore trop : un peu plus de plomb.",coule:"Trop de plomb : il coule ! Enl\xE8ves-en un peu."})[n.balance.state],okText:n=>`${xr(n.rig.lead)} pour un flotteur de ${n.rig.float} g : seule l'antenne d\xE9passe. La moindre touche le fera bouger.`},{id:"term",sec:"leader",also:["hook"],title:"Bas de ligne et hame\xE7on",text:"Attache le <b>bas de ligne</b> : un fil un peu plus fin au bout de la ligne. Il est plus discret, et si tu accroches le fond, tu ne perds que lui. Puis choisis l'<b>hame\xE7on</b> : plus le num\xE9ro est grand, plus il est petit. N\xB016 pour les gardons, n\xB012 pour les perches, n\xB04 pour les vifs.",ok:n=>n.rig.leader!=="aucun"&&n.g.touched.hook,hint:(n,e)=>e.rig.leader==="aucun"?"Choisis un bas de ligne.":"Choisis un hame\xE7on.",okText:n=>`Bas de ligne ${n.rig.leader==="acier"?"en acier":"fluoro de "+ti(n.leaderD)}, hame\xE7on n\xB0${n.rig.hook}.`},{id:"bait",sec:"bait",title:"L'app\xE2t",text:"Accroche l'app\xE2t sur l'hame\xE7on. Le ver pla\xEEt \xE0 presque tous les poissons. L'alevin, un petit poisson vivant, attire les brochets. Il se d\xE9bloque au niveau 2.",ok:n=>n.g.touched.bait,okText:n=>n.rig.bait==="alevin"?"Vif piqu\xE9 par la l\xE8vre : il reste vivant et nage sous le flotteur.":"Ver bien piqu\xE9 : la pointe de l'hame\xE7on d\xE9passe un peu pour bien ferrer."},{id:"depth",sec:"depth",title:"La profondeur",text:"R\xE8gle la <b>profondeur</b> : la distance entre le flotteur et l'hame\xE7on. Au bout du ponton, il y a environ 4 \xE0 6 m d'eau. R\xE8gle entre 2,5 et 3,5 m pour p\xEAcher entre deux eaux, l\xE0 o\xF9 chassent les perches. Apr\xE8s chaque lancer, la sonde t'indique le fond.",ok:n=>n.rig.depth>=2.45&&n.rig.depth<=3.55,hint:(n,e)=>e.rig.depth<2.45?"Un peu plus profond.":"Un peu moins profond.",okText:n=>`Ton app\xE2t p\xEAchera \xE0 ${Xt(n.rig.depth)} m sous la surface.`},{id:"drag",sec:"drag",title:"Le frein",text:"R\xE8gle le <b>frein</b> du moulinet : quand un poisson tire fort, il laisse filer du fil avant que le fil casse. La r\xE8gle : environ <b>un tiers</b> de la solidit\xE9 du maillon le plus faible. Trop serr\xE9 : le fil casse. Trop desserr\xE9 : tu ne ram\xE8nes jamais le poisson.",ok:(n,e)=>e.dragRatio>=.245&&e.dragRatio<=.405,hint:n=>n.dragRatio<.245?`Serre un peu (vise ${Xt(n.strength/3)} kg).`:`Desserre un peu (vise ${Xt(n.strength/3)} kg).`,okText:n=>`Frein \xE0 ${ci(n.rig.drag)} : il glisse bien avant les ${ci(n.strength)} qui cassent le fil. En combat, le trait blanc de la jauge de tension montre ce r\xE9glage.`},{id:"end",title:"Ta canne est mont\xE9e !",text:"Bravo ! Regarde les conseils du moniteur : tout est au vert. Reviens ici quand tu veux pour changer de montage selon le poisson que tu cherches. Les montages tout pr\xEAts t'aident aussi. Ferme l'atelier et va p\xEAcher !",btn:"Terminer"}],ln=Object.fromEntries(Wn.map((n,e)=>[n.id,e])),Rn=520,Cn=250,Ve=112,Et=330,Hh=28*Math.PI/180,Gh=[46,104],Vd=[[.3,6.5],[.46,5],[.6,4],[.73,3.2],[.86,2.6]],Sb={bambou:3,lancer:2.4,carbone:3.6,feeder:3.6},Wd={bambou:"#b89a5a",lancer:"#45628c",carbone:"#26302c",feeder:"#2a5a3e"},wb={r1000:.82,r2500:1,r4000:1.2,r6000:1.38};function cm(n,e,t,i){let s=r=>r.toFixed(1);if(n==="asticot"){let r="";for(let[o,a,l]of[[-2,4,-20],[3,7,25],[-1,10,-8]])r+=`<ellipse cx="${s(e+o)}" cy="${s(t+i*.5+a)}" rx="4.6" ry="1.9" fill="#efe6cf" stroke="#b9ab88" stroke-width=".5" transform="rotate(${l} ${s(e+o)} ${s(t+i*.5+a)})"/>`;return r}return n==="mais"?`<circle cx="${s(e+1)}" cy="${s(t+i*.4)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/><circle cx="${s(e+2)}" cy="${s(t+i*.4+6)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/>`:n==="bouillette"?`<line x1="${s(e)}" y1="${s(t+i*1.5)}" x2="${s(e-3)}" y2="${s(t+i*1.5+6)}" stroke="#d8d4c8" stroke-width=".8"/><circle cx="${s(e-4)}" cy="${s(t+i*1.5+11)}" r="6" fill="#c9855a" stroke="#8a4f2e" stroke-width=".8"/><circle cx="${s(e-6)}" cy="${s(t+i*1.5+9)}" r="1.4" fill="#e4b28a"/>`:`<path d="M${s(e-1)} ${s(t+1)} c6 3 -5 6 1 9 s-5 6 2 9 s-6 3 -2 7" fill="none" stroke="#d98a96" stroke-width="3" stroke-linecap="round"/>`}function Eb(n,e){let t=n.rig,i=N=>e.gi===null||e.gi>=ln[N],s=e.off||[],r=N=>!s.includes(N),o=N=>e.hl===N?" hl":"",a=58*Sb[t.rod],l=Math.cos(Hh),c=-Math.sin(Hh),h=Math.sin(Hh),d=Math.cos(Hh),u=(N,L=0)=>[Gh[0]+l*a*N+h*L,Gh[1]+c*a*N+d*L],f=u(1),m=e.bottom,v=(Cn-10-Ve)/Math.max(5,m+1.4),p=N=>Ve+N*v,g=N=>Math.max(.8,m+(N-Et)*.006),_=.7+(t.line-.14)*7,w=[];w.push(`<defs>
    <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21606b"/><stop offset="1" stop-color="#0d282c"/></linearGradient>
    <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0.47" stop-color="#e0471f"/><stop offset="0.47" stop-color="#f0ece0"/></linearGradient>
  </defs>`),w.push(`<rect x="0" y="${Ve}" width="${Rn}" height="${Cn-Ve}" fill="url(#wg)"/>`);let y=`M0 ${p(g(0)).toFixed(1)}`;for(let N=40;N<=Rn;N+=40)y+=` L${N} ${(p(g(N))+Math.sin(N*.07)*2).toFixed(1)}`;if(w.push(`<path d="${y} L${Rn} ${Cn} L0 ${Cn}Z" fill="#3a3122"/>`),w.push(`<g fill="#5d4530"><rect x="14" y="${Ve-4}" width="6" height="${Cn-Ve}"/><rect x="92" y="${Ve-4}" width="6" height="${Cn-Ve}"/></g>`),w.push(`<rect x="0" y="${Ve-12}" width="128" height="8" rx="1.5" fill="#7a5a3a"/>`),!r("rod")){let N=u(1);return w.push(`<line x1="${Gh[0]}" y1="${Gh[1]}" x2="${N[0].toFixed(1)}" y2="${N[1].toFixed(1)}" stroke="#cfd8d2" stroke-opacity=".55" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>`),w.push(`<rect x="0" y="${Ve}" width="${Rn}" height="${Cn-Ve}" fill="rgba(28,86,98,.38)"/><line x1="0" y1="${Ve}" x2="${Rn}" y2="${Ve}" stroke="#a9d8dd" stroke-opacity=".6" stroke-width="1.2"/>`),w.push(`<text class="lbl" x="${Rn/2+40}" y="${Ve-40}" text-anchor="middle">Emplacement vide</text><text class="lbl sm" x="${Rn/2+40}" y="${Ve-22}" text-anchor="middle">Commence par choisir une canne</text>`),`<svg viewBox="0 0 ${Rn} ${Cn}" role="img" aria-label="Sch\xE9ma du montage : porte-canne vide">${w.join("")}</svg>`}let E=Wd[t.rod],b=(N,L,H,$)=>{let j=u(N),re=u(L);return`<line x1="${j[0].toFixed(1)}" y1="${j[1].toFixed(1)}" x2="${re[0].toFixed(1)}" y2="${re[1].toFixed(1)}" stroke="${$}" stroke-width="${H}" stroke-linecap="round"/>`},x=b(0,.2,6.5,"#a8825a")+b(.2,.45,4.2,E)+b(.45,.75,3,E)+b(.75,1,1.9,E);if(t.rod==="bambou")for(let N=.3;N<1;N+=.14){let L=u(N,-2.6),H=u(N,2.6);x+=`<line x1="${L[0].toFixed(1)}" y1="${L[1].toFixed(1)}" x2="${H[0].toFixed(1)}" y2="${H[1].toFixed(1)}" stroke="#7e6532" stroke-width="1.2"/>`}if(Vd.forEach(([N,L],H)=>{let $=u(N,L+2),j=e.gi===null||e.gi>ln.thread||H<e.threaded,re=e.gi===ln.thread&&H===e.threaded;x+=`<circle class="ring${re?" next":""}" cx="${$[0].toFixed(1)}" cy="${$[1].toFixed(1)}" r="${L}" fill="none" stroke="${j?"#d8d6cf":"#8c8f8a"}" stroke-width="1.4"/>`,e.gi===ln.thread&&(x+=`<circle data-ring="${H}" cx="${$[0].toFixed(1)}" cy="${$[1].toFixed(1)}" r="15" fill="transparent" class="hit"/><text class="rn" x="${$[0].toFixed(1)}" y="${($[1]+L+13).toFixed(1)}">${H+1}</text>`)}),w.push(`<g class="part${o("rod")}${o("rings")}">${x}</g>`),i("rod")){let N=u(.56,-9);w.push(`<text class="lbl" x="${N[0].toFixed(1)}" y="${N[1].toFixed(1)}" text-anchor="middle" transform="rotate(-28 ${N[0].toFixed(1)} ${N[1].toFixed(1)})">${Lt(n.rod.short)} \xB7 ${n.rod.cw[0]}\u2013${n.rod.cw[1]} g</text>`)}let S=wb[t.reel]||1,P=u(.12,17*S);if(i("reel")&&r("reel")){let[N,L]=P,H=10*S,$=u(.12,2),j=`<line x1="${$[0].toFixed(1)}" y1="${$[1].toFixed(1)}" x2="${N.toFixed(1)}" y2="${L.toFixed(1)}" stroke="#3b3d3f" stroke-width="3"/>`;j+=`<circle cx="${N.toFixed(1)}" cy="${L.toFixed(1)}" r="${H.toFixed(1)}" fill="#2f3234" stroke="#9a9c98" stroke-width="1.2"/>`,i("line")&&r("line")&&(j+=`<circle cx="${N.toFixed(1)}" cy="${L.toFixed(1)}" r="${(H*.68).toFixed(1)}" fill="none" stroke="#e8e5d8" stroke-width="${(H*.38).toFixed(1)}" opacity=".85"/>`),j+=`<circle cx="${N.toFixed(1)}" cy="${L.toFixed(1)}" r="${(H*.28).toFixed(1)}" fill="#c9cbc6" class="knob${e.hl==="drag"?" hl":""}"/>`,j+=`<line x1="${(N+H).toFixed(1)}" y1="${L.toFixed(1)}" x2="${(N+H+6).toFixed(1)}" y2="${(L+8).toFixed(1)}" stroke="#9a9c98" stroke-width="2"/><circle cx="${(N+H+6).toFixed(1)}" cy="${(L+8).toFixed(1)}" r="2.6" fill="#6a4a2a"/>`,w.push(`<g class="part${o("reel")}${o("drag")}">${j}</g>`),w.push(`<text class="lbl sm" x="${(N-4).toFixed(1)}" y="${(L+H+15).toFixed(1)}" text-anchor="middle">${Lt(n.reel.short)}</text>`)}let C=(e.gi===null||e.gi>ln.thread)&&r("line"),F=[];if(i("thread")&&r("line")){F.push([P[0]+2,P[1]-10*S*.5]);let N=C?5:e.threaded;for(let L=0;L<N;L++){let[H,$]=Vd[L];F.push(u(H,$+2))}if(C)F.push(f);else if(N>0){let L=F[F.length-1];F.push([L[0]+4,L[1]+14])}}let k=`fill="none" stroke="#ecebe2" stroke-opacity=".9" stroke-width="${_.toFixed(2)}"`;F.length>1&&w.push(`<polyline class="part${o("line")}" points="${F.map(N=>N.map(L=>L.toFixed(1)).join(",")).join(" ")}" ${k}/>`),i("line")&&e.gi!==null&&e.gi<=ln.line&&w.push(`<text class="lbl sm" x="${(P[0]+20).toFixed(1)}" y="${(P[1]+4).toFixed(1)}">Fil ${ti(t.line)}</text>`);let B=[],D=[],G=[],W=t.leader==="acier"?'stroke="#a7b0b5" stroke-width="1.7" stroke-dasharray="3 1.6"':t.leader==="fluoro"?`stroke="#a8e6ff" stroke-width="${Math.max(.6,_*.8).toFixed(2)}"`:`stroke="#ecebe2" stroke-width="${_.toFixed(2)}"`,U=C&&r("term");if(n.mode==="flotteur"&&U&&i("float")){let N=Math.cbrt(t.float/2),L=4.2*N,H=10*N,$=12*N,j=i("lead")?n.balance.state:"sous",re=Ve+H*.25,K=0;j==="parfait"&&(re=Ve+H-1),j==="sous"&&(re=Ve-1.5,K=74),j==="coule"&&(re=Ve+30+H);let J=K?[Et-H,re]:[Et,re-H-$],oe=[(f[0]+J[0])/2,Math.max(f[1],J[1])+26];D.push(`<path class="part${o("line")}" d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} Q${oe[0].toFixed(1)} ${oe[1].toFixed(1)} ${J[0].toFixed(1)} ${J[1].toFixed(1)}" ${k}/>`);let be=(mt,bt)=>(1-mt)*(1-mt)*f[bt]+2*(1-mt)*mt*oe[bt]+mt*mt*J[bt];G.push(`<text class="lbl sm" x="${(be(.45,0)-6).toFixed(1)}" y="${(be(.45,1)+4).toFixed(1)}" text-anchor="end">Fil ${ti(t.line)}</text>`);let ae=g(Et),Fe=Math.min(t.depth,ae),je=K?[Et+H*.9,re+2]:[Et,re+H+7*N],Ae=p(Fe),Be=Et;if(i("lead")){let mt=`<line x1="${je[0].toFixed(1)}" y1="${je[1].toFixed(1)}" x2="${Et}" y2="${(K?je[1]+6:je[1]).toFixed(1)}" ${k}/>`,bt=i("term"),ni=bt?Math.max(16,(Ae-Ve)*.2):0,xt=Math.max(je[1]+8,Ae-ni);mt+=`<line x1="${Et}" y1="${(K?je[1]+6:je[1]).toFixed(1)}" x2="${Et}" y2="${xt.toFixed(1)}" ${k}/>`,t.depth>ae+.05&&bt?(Be=Et+Math.min(60,(t.depth-ae)*v),mt+=`<line x1="${Et}" y1="${xt.toFixed(1)}" x2="${Et}" y2="${(Ae-1).toFixed(1)}" ${W}/><line x1="${Et}" y1="${(Ae-1).toFixed(1)}" x2="${Be.toFixed(1)}" y2="${(p(g(Be))-1).toFixed(1)}" ${W}/>`):bt&&(mt+=`<line x1="${Et}" y1="${xt.toFixed(1)}" x2="${Et}" y2="${Ae.toFixed(1)}" ${W}/><circle cx="${Et}" cy="${xt.toFixed(1)}" r="1.8" fill="none" stroke="#cfcfcf" stroke-width="1"/>`);let Yt=Math.min(12,Math.round(t.lead/.25)),zt=Ve+(xt-Ve)*.62,hi="";for(let ct=0;ct<Yt;ct++)hi+=`<circle cx="${Et}" cy="${(zt+(ct-(Yt-1)/2)*5.2).toFixed(1)}" r="2.5" fill="#8d9296" stroke="#5c6064" stroke-width=".6"/>`;if(mt+=`<g class="part${o("lead")}">${hi}</g>`,B.push(mt),Yt&&G.push(`<text class="lbl sm" x="${Et+9}" y="${(zt+4).toFixed(1)}">Plombs ${xr(t.lead)}</text>`),bt&&r("hook")){let ct=t.depth>ae+.05?p(g(Be))-4:Ae,Ct=[4,5.5,7,9][n.hookSize-1],V=`<path d="M${Be.toFixed(1)} ${(ct-1).toFixed(1)} L${Be.toFixed(1)} ${(ct+Ct*.9).toFixed(1)} Q${Be.toFixed(1)} ${(ct+Ct*1.6).toFixed(1)} ${(Be+Ct*.6).toFixed(1)} ${(ct+Ct*1.6).toFixed(1)} Q${(Be+Ct*1.15).toFixed(1)} ${(ct+Ct*1.5).toFixed(1)} ${(Be+Ct*1.05).toFixed(1)} ${(ct+Ct*.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`,Si=i("bait")&&r("bait");if(Si)if(t.bait==="alevin"){let At=Be+2,fe=ct+Ct*.9;V=`<g><ellipse cx="${(At+13).toFixed(1)}" cy="${fe.toFixed(1)}" rx="12" ry="4.2" fill="#c3ccc9"/><path d="M${(At+24).toFixed(1)} ${fe.toFixed(1)} l7 -5 v10z" fill="#9fa9a6"/><circle cx="${(At+4).toFixed(1)}" cy="${(fe-1).toFixed(1)}" r="1.1" fill="#1a1a1a"/><path d="M${(At+8).toFixed(1)} ${(fe-3.5).toFixed(1)} h12" stroke="#7d8a86" stroke-width="1"/></g>`+V}else V+=cm(t.bait,Be,ct,Ct);B.push(`<g class="part${o("hook")}${o("bait")}">${V}</g>`);let Ft=Be+(t.bait==="alevin"&&Si?40:14);G.push(`<text class="lbl sm" x="${Ft.toFixed(1)}" y="${(ct+6).toFixed(1)}">Hame\xE7on n\xB0${t.hook}${Si?" \xB7 "+Ds[t.bait].toLowerCase():""}</text>`)}if(bt&&t.leader!=="aucun"&&G.push(`<text class="lbl sm" x="${Et-8}" y="${(xt+10).toFixed(1)}" text-anchor="end">${t.leader==="acier"?"Acier":"Fluoro"}</text>`),i("depth")){let ct=Et-34;G.push(`<g class="part${o("depth")}"><line x1="${ct}" y1="${Ve+2}" x2="${ct}" y2="${Ae.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${ct-4}" y1="${Ve+2}" x2="${ct+4}" y2="${Ve+2}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${ct-4}" y1="${Ae.toFixed(1)}" x2="${ct+4}" y2="${Ae.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/>
          <text class="lbl dep" x="${ct-6}" y="${((Ve+Ae)/2+5).toFixed(1)}" text-anchor="end">${Xt(t.depth)} m</text></g>`)}}let lt=`<g class="part${o("float")}" transform="translate(${Et} ${re.toFixed(1)}) rotate(${K})">
      <line x1="0" y1="${H.toFixed(1)}" x2="0" y2="${(H+7*N).toFixed(1)}" stroke="#222" stroke-width="1.3"/>
      <rect x="-0.9" y="${(-H-$).toFixed(1)}" width="1.8" height="${$.toFixed(1)}" fill="#ff7a1a"/>
      <ellipse cx="0" cy="0" rx="${L.toFixed(1)}" ry="${H.toFixed(1)}" fill="url(#fg)" stroke="#5a2a18" stroke-width=".6"/></g>`;j==="coule"?B.push(lt):D.push(lt);let Je={parfait:["ok","Bien \xE9quilibr\xE9"],moyen:["warn","D\xE9passe trop"],sous:["warn","Couch\xE9 : pas assez de plomb"],coule:["bad","Il coule : trop de plomb !"]}[j];G.push(`<text class="lbl" x="${Et+14}" y="${Ve-30}">Flotteur ${t.float} g</text>`),i("lead")&&G.push(`<text class="lbl st ${Je[0]}" x="${Et+14}" y="${Ve-14}">${Je[1]}</text>`)}else if(n.mode==="leurre"&&U){let N=[.8,1,1.25][t.spoon-1],L=Et-30,H=Et+70,$=p(Math.min(1.6,g(Et)-.4));D.push(`<path d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} Q${((f[0]+L)/2).toFixed(1)} ${(Ve-6).toFixed(1)} ${L} ${Ve}" ${k}/>`);let j=H-26,re=Ve+($-Ve)*(j-L)/(H-L);B.push(`<line x1="${L}" y1="${Ve}" x2="${j.toFixed(1)}" y2="${re.toFixed(1)}" ${k}/><line x1="${j.toFixed(1)}" y1="${re.toFixed(1)}" x2="${H-8}" y2="${($-1).toFixed(1)}" ${W}/>`),B.push(`<g class="part${o("spoon")}" transform="translate(${H} ${$.toFixed(1)}) rotate(14) scale(${N})">
      <ellipse cx="2" cy="-3" rx="7.5" ry="4.2" fill="#dcd9cf" stroke="#9a978f" stroke-width=".7"/>
      <rect x="-8" y="-1.6" width="16" height="3.2" rx="1.5" fill="#9b1d14"/>
      <path d="M8 0 l5 0 M13 0 q4 0 4 4 M13 0 q4 0 4 -4 M13 0 q1 5 -2 6" stroke="#cfcfc9" stroke-width="1" fill="none"/></g>`),G.push(`<text class="lbl" x="${H+22}" y="${($+4).toFixed(1)}">Cuill\xE8re n\xB0${t.spoon} \xB7 ${lr[t.spoon-1].g} g</text>`),G.push(`<text class="lbl sm" x="${(H-6).toFixed(1)}" y="${($+26).toFixed(1)}">\u2190 mouline doucement</text>`),G.push(`<text class="lbl sm" x="${((f[0]+L)/2).toFixed(1)}" y="${(Ve-16).toFixed(1)}">Fil ${ti(t.line)}</text>`)}else if(n.mode==="bombette"&&U){let N=6*Math.cbrt(t.bombette/10),L=Et-20,H=Et+150;D.push(`<path d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} Q${((f[0]+L)/2).toFixed(1)} ${(Ve-8).toFixed(1)} ${(L-N).toFixed(1)} ${Ve-1}" ${k}/>`),D.push(`<path d="M${(L+N).toFixed(1)} ${Ve-.5} q40 -3 75 0 t${(H-L-N-75).toFixed(1)} 0" fill="none" ${W}/>`),D.push(`<g class="part${o("bombette")}"><circle cx="${L}" cy="${Ve}" r="${N.toFixed(1)}" fill="rgba(225,240,236,.28)" stroke="#e8f2ee" stroke-width="1"/><path d="M${(L-N).toFixed(1)} ${Ve} a${N.toFixed(1)} ${N.toFixed(1)} 0 0 0 ${(2*N).toFixed(1)} 0z" fill="rgba(90,160,180,.6)"/></g>`),D.push(`<g transform="translate(${H} ${Ve-2})"><ellipse cx="0" cy="0" rx="4.5" ry="1.8" fill="#5a3d22"/><path d="M-1 -1 l-2 -8 M1 -1 l2 -8" stroke="#f3f0e6" stroke-width="1.6"/><path d="M-4 0 h8" stroke="#a07a4a" stroke-width="1"/></g>`),G.push(`<text class="lbl" x="${L-10}" y="${Ve-22}" text-anchor="middle">Bombette ${t.bombette} g</text>`),G.push(`<text class="lbl sm" x="${(L+H)/2}" y="${Ve+18}" text-anchor="middle">bas de ligne ~1,5 m</text>`),G.push(`<text class="lbl" x="${H}" y="${Ve-16}" text-anchor="middle">Mouche</text>`)}else if(n.mode==="fond"&&U){let N=Et-40,L=Et+60,H=p(g(L))-5;D.push(`<path class="part${o("line")}" d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} Q${((f[0]+N)/2).toFixed(1)} ${(Ve-4).toFixed(1)} ${N} ${Ve}" ${k}/>`),B.push(`<line x1="${N}" y1="${Ve}" x2="${L-3}" y2="${(H-5).toFixed(1)}" ${k}/>`);let $=Math.cbrt(t.plomb/20);B.push(`<g class="part${o("plomb")}" transform="translate(${L} ${H.toFixed(1)}) scale(${$.toFixed(2)})"><path d="M0 -9 C5 -9 7 2 6 4 C5 7 -5 7 -6 4 C-7 2 -5 -9 0 -9z" fill="#8d9296" stroke="#5c6064" stroke-width=".8"/><circle cx="0" cy="-10" r="1.6" fill="none" stroke="#cfcfcf" stroke-width="1"/></g>`);let j=L+46,re=p(g(j))-12;B.push(`<path d="M${L+3} ${(H-2).toFixed(1)} Q${L+24} ${(H+3).toFixed(1)} ${j} ${re.toFixed(1)}" fill="none" ${W}/>`);let K=[4,5.5,7,9][n.hookSize-1],J=`<path d="M${j} ${(re-1).toFixed(1)} L${j} ${(re+K*.9).toFixed(1)} Q${j} ${(re+K*1.6).toFixed(1)} ${(j+K*.6).toFixed(1)} ${(re+K*1.6).toFixed(1)} Q${(j+K*1.15).toFixed(1)} ${(re+K*1.5).toFixed(1)} ${(j+K*1.05).toFixed(1)} ${(re+K*.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;r("hook")&&(B.push(`<g class="part${o("hook")}${o("bait")}">${r("bait")?cm(t.bait,j,re,K):""}${J}</g>`),G.push(`<text class="lbl sm" x="${j+14}" y="${(re+26).toFixed(1)}" text-anchor="end">Hame\xE7on n\xB0${t.hook}${r("bait")?" \xB7 "+Ds[t.bait].toLowerCase():""}</text>`)),G.push(`<text class="lbl" x="${L}" y="${(H-18).toFixed(1)}" text-anchor="middle">Plomb ${t.plomb} g</text>`),G.push(`<text class="lbl sm" x="${((f[0]+N)/2).toFixed(1)}" y="${(Ve-14).toFixed(1)}">Fil ${ti(t.line)}</text>`),G.push(`<g class="part${o("rod")}"><circle cx="${f[0].toFixed(1)}" cy="${f[1].toFixed(1)}" r="7" fill="none" stroke="#ffc65c" stroke-width="1.3" stroke-dasharray="3 2"/><text class="lbl sm" x="${(f[0]+10).toFixed(1)}" y="${(f[1]+4).toFixed(1)}">Scion : surveille-le !</text></g>`)}else C&&D.push(`<line x1="${f[0].toFixed(1)}" y1="${f[1].toFixed(1)}" x2="${(f[0]+6).toFixed(1)}" y2="${(f[1]+26).toFixed(1)}" ${k}/>`);return w.push(B.join("")),w.push(`<rect x="0" y="${Ve}" width="${Rn}" height="${Cn-Ve}" fill="rgba(28,86,98,.38)"/>`),w.push(`<line x1="0" y1="${Ve}" x2="${Rn}" y2="${Ve}" stroke="#a9d8dd" stroke-opacity=".6" stroke-width="1.2"/>`),w.push(D.join("")),w.push(G.join("")),w.push(`<text class="lbl sm" x="8" y="${Cn-8}">Fond \u2248 ${Xt(m)} m${e.sonde?" (ton dernier lancer)":" (bout du ponton)"}</text>`),`<svg viewBox="0 0 ${Rn} ${Cn}" role="img" aria-label="Sch\xE9ma du montage">${w.join("")}</svg>`}var hm=["lead","depth","drag"],Hd={flotteur:"float",fond:"plomb",leurre:"spoon",bombette:"bombette"},Gd={rod:"rod",reel:"reel",line:"line",float:"term",plomb:"term",spoon:"term",bombette:"term",lead:"lead",leader:"leader",hook:"hook",bait:"bait",depth:"depth",drag:"drag"},Tb={rod:"term",reel:"line",drag:"line",leader:"term",hook:"bait",line:"bait"},Vh={rod:"Canne",reel:"Moulinet",line:"Fil",term:"Bout de ligne",leader:"Bas de ligne",hook:"Hame\xE7on",bait:"App\xE2t",lead:"Plomb\xE9e",depth:"Profondeur",drag:"Frein"},um={flotteur:"Flotteur",fond:"Plomb de fond",leurre:"Cuill\xE8re",bombette:"Bombette + mouche"},Ab={flotteur:"float",fond:"plomb",leurre:"spoon",bombette:"bombette"},Rb={rod:"rod",reel:"reel",line:"line",term:"float",lead:"lead",leader:"term",hook:"term",bait:"bait",depth:"depth",drag:"drag"},dm={rod:"Sa <b>puissance</b> (en grammes) est le poids qu'elle lance bien. Tout le reste du montage se r\xE8gle sur elle.",reel:"Plus il est gros, plus il contient de fil et plus son <b>frein</b> serre fort.",line:"Le corps de ligne. Plus \xE9pais : plus solide, mais plus visible, et il lance moins loin.",term:"Ce que tu mets au bout du fil donne ta technique : flotteur et app\xE2t naturel, plomb pos\xE9 au fond, cuill\xE8re \xE0 mouliner, ou bombette et mouche.",leader:"Le bout de ligne juste avant l'hame\xE7on ou le leurre. Facultatif, mais plus discret ; l'acier r\xE9siste aux dents du brochet.",hook:"Plus le num\xE9ro est grand, plus l'hame\xE7on est petit. Il doit aller avec l'app\xE2t et la bouche du poisson.",bait:"Ce que le poisson va manger. Chaque app\xE2t attire d'autres poissons.",lead:n=>`Les plombs pinc\xE9s sous le flotteur. Vise 85 \xE0 100 % de sa portance (${xr(n.rig.float*.85)} \xE0 ${n.rig.float} g) : seule l'antenne d\xE9passe.`,depth:"Distance entre le flotteur et l'hame\xE7on : \xE0 quelle hauteur d'eau p\xEAche ton app\xE2t.",drag:n=>`Il laisse filer le fil avant qu'il casse. R\xE8gle : <b>un tiers</b> de la solidit\xE9 (${ci(n.strength)} \u2192 ${Xt(n.strength/3)} kg).`,presets:"Des montages complets, pr\xEAts \xE0 p\xEAcher. Ils remplacent celui de la canne en main."},Cb={.14:"Tr\xE8s discret : gardons, chevesnes",.18:"Polyvalent : perches, truites",.22:"Solide : belles perches, petits brochets",.28:"Brochets et carpes",.35:"Carpes et poissons g\xE9ants"},Pb={1:"Tr\xE8s sensible, pour les poissons m\xE9fiants",2:"Polyvalent, le plus courant",4:"Stable, il porte un vif",8:"Gros vif, il p\xEAche loin"},Ib={1:"Perches et truites",2:"Polyvalente",3:"Brochets et grosses truites"},Lb={10:"Pr\xE8s du bord",20:"Polyvalent",40:"Tr\xE8s loin, il faut une canne puissante"},Fb={16:"Asticots, petits gardons",12:"Ver : perches et gardons",8:"Ma\xEFs, belles perches, tanches",4:"Vifs et bouillettes"},Db={gardon:"float",perche:"float",cuillere:"spoon",vif:"alevin",mouche:"bombette",carpe:"plomb",chevesne:"asticot"},fm={ok:"\u2713",warn:"!",bad:"\u2715",empty:"+",lock:"",opt:""},Wh={bad:0,warn:1,ok:2,info:2},Nb=n=>n.charAt(0).toLowerCase()+n.slice(1),bi=n=>`<svg class="ico" viewBox="0 0 32 32" aria-hidden="true">${n}</svg>`,Mi={rod:n=>`<path d="M5 27L27 5" stroke="${n}" stroke-width="2.4" stroke-linecap="round"/><path d="M5 27l5.5-5.5" stroke="#a8825a" stroke-width="5" stroke-linecap="round"/><circle cx="15.5" cy="16.5" r="1.7" fill="none" stroke="#d8d6cf" stroke-width="1.2"/><circle cx="21" cy="11" r="1.3" fill="none" stroke="#d8d6cf" stroke-width="1.2"/>`,reel:'<circle cx="14" cy="18" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="18" r="3.2" fill="currentColor"/><path d="M14 10V5h8M22 18h5v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="25" r="2" fill="#a8825a"/>',line:'<rect x="8" y="5" width="16" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 10.5h12M10 14.5h12M10 18.5h12M10 22.5h12" stroke="#ecebe2" stroke-width="1.4" opacity=".75"/>',float:'<path d="M16 2v8" stroke="#ff7a1a" stroke-width="2.6" stroke-linecap="round"/><path d="M16 9c3.5 0 5.2 5 5.2 8.2 0 3-2.2 8.8-5.2 8.8s-5.2-5.8-5.2-8.8C10.8 14 12.5 9 16 9z" fill="#e0471f"/><path d="M10.8 17.2h10.4c0 3-2.2 8.8-5.2 8.8s-5.2-5.8-5.2-8.8z" fill="#f0ece0"/><path d="M16 26v4" stroke="currentColor" stroke-width="1.6"/>',plomb:'<circle cx="16" cy="5.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 8c4.5 0 7 12 6.5 15.5S9.5 27 9.5 23.5 11.5 8 16 8z" fill="#8d9296" stroke="#c9cdd0" stroke-width="1"/>',spoon:'<g transform="rotate(-28 14 13)"><ellipse cx="14" cy="13" rx="6" ry="9.5" fill="#dcd9cf" stroke="#9a978f"/><rect x="10.5" y="11.5" width="7" height="3" rx="1.5" fill="#9b1d14"/></g><path d="M19 22l3 3.5m0 0c2.2 0 3.2 1.2 3.2 3.2m-3.2-3.2c0 2.2-1.2 3.2-3.2 3.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',bombette:'<path d="M2 16h7.5M22.5 16H30" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="16" r="6.5" fill="rgba(225,240,236,.22)" stroke="#e8f2ee" stroke-width="1.5"/><path d="M9.5 16a6.5 6.5 0 0 0 13 0z" fill="rgba(90,160,180,.85)"/>',leader:'<path d="M16 2v9" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="11" width="5" height="6" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 17v13" stroke="#a8e6ff" stroke-width="1.8" stroke-dasharray="3 2"/>',hook:'<circle cx="19" cy="5" r="2.3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M19 7.3v13.7a6 6 0 0 1-12 0v-2.5l3.6 2.8" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',ver:'<path d="M5 22c3-6 6 2 9-4s6 2 9-4 4-4 4-4" fill="none" stroke="#d98a96" stroke-width="3.6" stroke-linecap="round"/>',asticot:'<ellipse cx="11" cy="11" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(-20 11 11)"/><ellipse cx="20" cy="17.5" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(25 20 17.5)"/><ellipse cx="12.5" cy="23.5" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(-8 12.5 23.5)"/>',mais:'<circle cx="12" cy="12.5" r="5.4" fill="#f2c230" stroke="#b98a12"/><circle cx="19.5" cy="20" r="5.4" fill="#f2c230" stroke="#b98a12"/>',bouillette:'<circle cx="16" cy="17" r="9" fill="#c9855a" stroke="#8a4f2e" stroke-width="1.2"/><circle cx="12.5" cy="13.5" r="2.3" fill="#e4b28a"/>',alevin:'<ellipse cx="14" cy="16" rx="10" ry="4.8" fill="#c3ccc9"/><path d="M23 16l7-5.5v11z" fill="#9fa9a6"/><circle cx="8" cy="15" r="1.4" fill="#1a1a1a"/>',lead:'<path d="M16 2v28" stroke="currentColor" stroke-width="1.4"/><circle cx="16" cy="10.5" r="3.1" fill="#8d9296"/><circle cx="16" cy="17.5" r="3.1" fill="#8d9296"/><circle cx="16" cy="24" r="2.5" fill="#8d9296"/>',depth:'<path d="M3 8.5c3-2 5 2 8 0s5 2 8 0 5 2 8 0" fill="none" stroke="#a9d8dd" stroke-width="1.7"/><path d="M16 12v15m-4.5-4.5L16 27l4.5-4.5" fill="none" stroke="#ffc65c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',drag:'<circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="16" r="4" fill="currentColor"/><path d="M16 3v3.5M16 25.5V29M3 16h3.5M25.5 16H29" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',presets:'<rect x="5" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 11.5h12M10 16h12M10 20.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'},pm="(max-width: 979px), (max-height: 559px)",$a=()=>typeof matchMedia=="function"&&matchMedia(pm).matches,kb=()=>typeof matchMedia=="function"&&matchMedia("(max-height: 559px) and (orientation: landscape)").matches,$h=class{constructor({root:e,title:t,fishing:i,progress:s,isTouch:r,onEvent:o,place:a}){if(Object.assign(this,{root:e,title:t,fishing:i,progress:s,isTouch:r,onEvent:o||(()=>{})}),this.place=a||{home:()=>!0,go:()=>{}},this.rig={...s.d.rig},this.g=null,this.note="",this.sel=null,this.sheet=!1,e.addEventListener("click",l=>this._click(l)),e.addEventListener("input",l=>this._input(l)),e.addEventListener("change",l=>this._change(l)),typeof matchMedia=="function"){let l=matchMedia(pm);l.addEventListener&&l.addEventListener("change",()=>this._sheetUI())}}get level(){return this.progress.level}get field(){return!this.g&&!this.place.home()}_away(e,t){if(!this.field)return null;let i=this.rig;if(e==="rod"||e==="reel"||e==="line")return!this.off.includes(e)&&String(i[e])===String(t)?null:"\xC0 l'\xE9tabli";let s=To(e,t);return!s||this.progress.packed(s)||e==="term"&&!this.off.includes("term")&&this._isItemOn({k:e,v:String(t)})||e!=="term"&&!this.off.includes(e)&&String(i[e])===String(t)?null:"Au chalet"}_fieldPreset(e){let t=Ua(e,this.level,this.progress.d.gift);if(!t)return{rig:null,why:null};if(!this.field)return{rig:t,why:null};if(["rod","reel","line"].some(o=>this.off.includes(o)))return{rig:null,why:"Canne \xE0 finir \xE0 l'\xE9tabli"};let i={...t,rod:this.rig.rod,reel:this.rig.reel,line:this.rig.line},r=[To("mode",i.mode),Ba(i.mode)?To("hook",i.hook):null,Ba(i.mode)?To("bait",i.bait):null,To("leader",i.leader)].find(o=>o&&!this.progress.packed(o));return r?{rig:null,why:`${gr[r].short} au chalet`}:(i.drag=Math.min(En[i.reel].maxDrag,Math.round(ur(i).strength*.32*10)/10),{rig:i,why:null})}has(e,t){return ei(e,t,this.level,this.progress.d.gift)}lockTxt(e,t,i){return e==="spoon"&&t===1&&!this.progress.d.gift&&this.level<2?"Tuto ou niv. 2":`Niv. ${i}`}analysis(e=this.rig){return ur(e,{vifs:this.progress.d.vifs})}get off(){return this.g?[]:this.progress.setup.off}_isOn(e,t=this.off){return!Yi.includes(e)||!t.includes(e)}_blocked(e,t=this.off){let i=null;for(let s=Oa[e];s;s=Oa[s])t.includes(s)&&(i=s);return i}_usable(e,t=this.off){return this._isOn(e,t)&&!this._blocked(e,t)}_dependsOn(e,t){for(let i=Oa[e];i;i=Oa[i])if(i===t)return!0;return!1}_slotList(e=this.rig.mode){return{parts:["rod","reel","line","term","leader",...Ba(e)?["hook","bait"]:[]],tune:[...e==="flotteur"?["lead","depth"]:[],"drag"]}}_selectable(e){if(e==="presets")return!0;let t=this._slotList();return t.parts.includes(e)||t.tune.includes(e)}_firstMissing(){let e=this.off,t=this._slotList().parts;return Yi.find(i=>e.includes(i)&&t.includes(i))||null}_checksOf(e,t=this.off){return e.checks.filter(i=>{let s=Gd[i.key]||"rod";if(!this._usable(s,t))return!1;let r=Tb[i.key];return r&&!this._usable(r,t)?!1:this._reached(i.key)})}_issues(e,t){let i=new Map;for(let s of this._checksOf(e,t))(s.lvl==="bad"||s.lvl==="warn")&&i.set(s.lvl+"|"+s.title,s);return i}render(){this.g||(this.rig={...this.fishing.rig});let e=this.fishing.busy;this.title.textContent="Atelier de montage",!this.g&&(!this.sel||!this._selectable(this.sel))&&(this.sel=this._firstMissing()||"rod");let t=this.sel==="presets";this.root.innerHTML=`
      <div class="ws${this.g?" guiding":""}">
        <div class="wstop">${this.g?"":`
          <div class="wsrack" role="group" aria-label="Porte-cannes">${this._rack()}</div>
          <div class="wsacts">
            <button class="wspbtn${t?" sel":""}" data-sel="presets">${bi(Mi.presets)}<span class="lg">Montages tout pr\xEAts</span><span class="sh">Tout pr\xEAts</span></button>
            <button class="primary wsguide" data-g="start" ${e?"disabled":""}>${this.progress.d.guideDone?"":'<span class="new">Nouveau</span> '}<span class="lg">Guide de montage</span><span class="sh">Guide</span></button>
          </div>`}</div>
        ${e?`<p class="warn wsbusy">Ta ligne est \xE0 l'eau : ram\xE8ne-la (${dt.device==="touch"?"<b>Ramener</b>":Re("reel")}) pour changer ton montage.</p>`:""}
        ${this.field&&!e?`<p class="wsfield"><span><b>Au bord de l'eau</b> : tu montes ce qu'il y a dans ton gilet. Canne, moulinet et fil se changent \xE0 l'\xE9tabli du chalet.</span><button data-go="home">Aller au chalet</button></p>`:""}
        <div class="wsgrid">
          <div class="wsslots" role="group" aria-label="Emplacements de la canne"></div>
          <div class="wsmid">
            <div class="wsview"><div class="wsdiag"></div><div class="wsstate" aria-live="polite"></div></div>
            <div class="wsstats"></div>
            <div class="wschecks"></div>
          </div>
          <div class="wscat" role="region" aria-label="Catalogue des pi\xE8ces"></div>
        </div>
        <div class="wsback" data-sheet="close"></div>
      </div>`,this._slots(),this._cat(),this._live(),this._sheetUI()}_refresh(e=!0){let t=this.root.querySelector(".wsrack");t&&(t.innerHTML=this._rack()),this._slots(),this._cat(e),this._live()}_rack(){let e=this.progress.d,t=this.fishing.busy;return e.setups.map((i,s)=>{let r=this.progress.missing(s),o=i.off.includes("rod")?"empty":r.length?"bad":"ok",a=o==="empty"?"Vide":o==="bad"?`Il manque ${r.length} pi\xE8ce${r.length>1?"s":""}`:`${Tn[i.rig.rod].short} \xB7 ${this._short(i.rig)}`,l=s===e.active,c={empty:"vide",bad:"pas pr\xEAte",ok:"pr\xEAte"}[o];return`<button class="rk st-${o}${l?" on":""}" data-setup="${s}" ${l?'aria-current="true"':""} ${t&&!l?"disabled":""} aria-label="Canne ${s+1}, ${c}${l?", en main":""}"><i class="dot"></i><span><b>Canne ${s+1}</b><em>${Lt(a)}</em></span>${l?"<small>En main</small>":""}</button>`}).join("")}_short(e){return e.mode==="leurre"?`cuill\xE8re n\xB0${e.spoon}`:e.mode==="bombette"?"mouche":`${e.mode==="fond"?"fond":"flotteur"} \xB7 ${Ds[e.bait].toLowerCase()}`}_icon(e,t=this.rig){return bi(e==="rod"?Mi.rod(Wd[t.rod]):e==="term"?Mi[Ab[t.mode]]:e==="bait"?Mi[t.bait]:Mi[e])}_val(e,t){let i=t.rig;switch(e){case"rod":return[t.rod.short,`puissance ${t.rod.cw[0]}\u2013${t.rod.cw[1]} g`];case"reel":return[t.reel.name.replace(/^Moulinet /,""),`frein ${t.reel.maxDrag} kg max`];case"line":return[ti(i.line),`${ci(t.mainKg)} \xB7 ${t.capacity} m`];case"term":return i.mode==="flotteur"?[`${i.float} g`,"portance"]:i.mode==="fond"?[`${i.plomb} g`,"plomb coulissant"]:i.mode==="leurre"?[`n\xB0${i.spoon}`,Vn(lr[i.spoon-1].g)]:[`${i.bombette} g`,"avec une mouche"];case"leader":return i.leader==="aucun"?["Aucun","facultatif"]:i.leader==="acier"?["Acier","9 kg, anti-dents"]:["Fluoro",ti(t.leaderD)];case"hook":return[`n\xB0${i.hook}`,["petit","moyen","gros","tr\xE8s gros"][(t.hookSize||2)-1]];case"bait":return[Ds[i.bait],i.bait==="alevin"?`${this.progress.d.vifs} dans le seau`:lm[i.bait]];case"lead":return[xr(i.lead),`${Math.round(i.lead/i.float*100)} % de la portance`];case"depth":return[`${Xt(i.depth)} m`,"sous le flotteur"];default:return[ci(i.drag),`${Math.round(t.dragRatio*100)} % de la solidit\xE9`]}}_slots(){let e=this.root.querySelector(".wsslots");if(!e)return;let t=this.analysis(),i=this._checksOf(t),{parts:s,tune:r}=this._slotList();e.innerHTML=`<h5>Pi\xE8ces</h5>${s.map(o=>this._slotBtn(o,t,i)).join("")}<h5>R\xE9glages</h5>${r.map(o=>this._slotBtn(o,t,i)).join("")}`}_slotBtn(e,t,i){let s=t.rig,r=this._isOn(e),o=e==="term"&&r?um[s.mode]:Vh[e],a=null,l="",c="",h=!1,d=!1;if(this.g){let f=Wn[this.g.i];d=f.sec===e||(f.also||[]).includes(e),this.g.i<ln[Rb[e]]?(a="lock",l="\xC0 venir",c="plus tard dans le guide",h=!0):h=!d}if(!a){let f=this._blocked(e);if(f)a="lock",l="Pas encore",c=`monte d'abord ${hs(f,s.mode)}`;else if(!r)a="empty",l="Vide",c=this.isTouch?"touche pour choisir":"choisis une pi\xE8ce";else{[l,c]=this._val(e,t);let m=i.filter(v=>Gd[v.key]===e).sort((v,p)=>Wh[v.lvl]-Wh[p.lvl]);a=m.length?m[0].lvl==="info"?"ok":m[0].lvl:"ok",e==="leader"&&s.leader==="aucun"&&a==="ok"&&(a="opt")}}let u=this.g?d:this.sel===e;return`<button class="slot st-${a}${u?" sel":""}${d?" focus":""}" data-slot="${e}" ${h?"disabled":""} aria-label="${Lt(o)} : ${Lt(l)}, ${Lt(c)}"><span class="sic">${this._icon(e)}</span><span class="stx"><small>${Lt(o)}</small><b>${Lt(l)}</b><em>${Lt(c)}</em></span><span class="sst" aria-hidden="true">${fm[a]}</span></button>`}_cat(e=!1){let t=this.root.querySelector(".wscat");if(!t)return;let i=t.scrollTop;t.innerHTML=this.g?this._catGuide():this.sel==="presets"?this._catPresets():this._catSlot(this.sel),t.scrollTop=e?i:0}_catHead(e,t,i){return`<div class="cathead"><span class="sic">${e}</span><div class="cht"><small>${t}</small><h4>${Lt(i)}</h4></div><button class="catx" data-sheet="close" aria-label="Fermer le catalogue">\u2715</button></div>`}_catSlot(e){let t=this.analysis(),i=t.rig,s=this.fishing.busy,r=this._isOn(e),o=this._blocked(e),a=hm.includes(e),l=e==="term"&&r?um[i.mode]:Vh[e],c=this._catHead(this._icon(e),`Canne ${this.progress.d.active+1} \xB7 ${a?"r\xE9glage":r?"emplacement":"emplacement vide"}`,l),h=dm[e];if(c+=`<p class="help">${typeof h=="function"?h(t):h}</p>`,this.field&&["rod","reel","line"].includes(e)&&(c+=`<p class="catfield">${r?"Pour en changer":"Pour la monter"}, passe \xE0 l'\xE9tabli du chalet.</p>`),o&&(c+=`<div class="catblk"><span>Monte d'abord ${hs(o,i.mode)}.</span><button data-slot="${o}">${Vh[o]}</button></div>`),a)return c+(o?"":this._tune(e,t));if(r&&!o&&e!=="leader"&&!s&&!(this.field&&["rod","reel","line"].includes(e))){let u=this._slotList().parts,m=Yi.filter(p=>this._dependsOn(p,e)&&this._isOn(p)&&u.includes(p)).length,v=m>1?"s":"";c+=`<button class="catrm" data-rm="${e}">${e==="rod"?"D\xE9monter toute la canne":`Retirer ${hs(e,i.mode)}${m?` <small>et ${m} pi\xE8ce${v} mont\xE9e${v} dessus</small>`:""}`}</button>`}let d=this._issues(t,this.off);for(let u of this._items(e))c+=`<div class="cgroup">${u.title?`<h5>${u.title}</h5>`:""}<div class="items">${u.items.map(f=>this._itemBtn(f,e,t,d,!!o||s)).join("")}</div></div>`;return c}_items(e){let t=this.rig,i=(r,o,a,l,c,h,d,u)=>({k:r,v:String(o),name:a,stats:l,desc:c,has:h,lock:d,icon:u}),s=En[t.reel];switch(e){case"rod":return[{items:Object.values(Tn).map(r=>i("rod",r.id,r.name,`Puissance ${r.cw[0]}\u2013${r.cw[1]} g \xB7 frein max ${r.maxDrag} kg`,r.desc.replace(/\s*Puissance .*$/,""),this.has("rod",r.id),this.lockTxt("rod",r.id,r.level),bi(Mi.rod(Wd[r.id]))))}];case"reel":return[{items:Object.values(En).map(r=>i("reel",r.id,r.name,`Frein max ${r.maxDrag} kg \xB7 ${Math.round(r.k/(t.line*t.line))} m de ${ti(t.line)}`,r.desc,this.has("reel",r.id),this.lockTxt("reel",r.id,r.level),bi(Mi.reel)))}];case"line":return[{items:Mh.map(r=>i("line",r.d,`Nylon ${ti(r.d)}`,`Solidit\xE9 ${ci(bh(r.d))} \xB7 ${Math.round(s.k/(r.d*r.d))} m sur le ${s.short}`,Cb[r.d],this.has("line",r.d),this.lockTxt("line",r.d,r.level),bi(Mi.line)))}];case"term":{let r=[{title:"Flotteurs \xB7 app\xE2t naturel",items:Sh.map(c=>i("term","flotteur:"+c.g,`Flotteur ${c.g} g`,`Portance ${c.g} g`,Pb[c.g],this.has("float",c.g),this.lockTxt("float",c.g,c.level),bi(Mi.float)))}];if(this.g)return r;let o=this.has("mode","fond"),a=this.has("mode","leurre"),l=this.has("mode","bombette");return r.push({title:"Plombs de fond",items:ka.map(c=>i("term","fond:"+c.g,`Plomb ${c.g} g`,"Pos\xE9 au fond, surveille le scion",Lb[c.g],o&&this.has("plomb",c.g),`Niv. ${Math.max(3,c.level)}`,bi(Mi.plomb)))}),r.push({title:"Leurres",items:lr.map(c=>i("term","leurre:"+c.n,`Cuill\xE8re n\xB0${c.n}`,`${c.g} g \xB7 \xE0 mouliner`,Ib[c.n],a&&this.has("spoon",c.n),this.lockTxt("spoon",c.n,c.level),bi(Mi.spoon)))}),r.push({title:"Bombette et mouche",items:Fd.map(c=>i("term","bombette:"+c.g,`Bombette ${c.g} g`,"Mouche en surface",c.g<=6?"Pour une canne l\xE9g\xE8re":"Lance plus loin",l,`Niv. ${c.level}`,bi(Mi.bombette)))}),r}case"leader":{let r=ti(Math.max(.12,Math.round((t.line-.02)*100)/100)),o={aucun:["Fil direct jusqu'au bout","Le plus simple"],fluoro:[`Fluorocarbone ${r}`,"Plus fin et plus discret ; si \xE7a accroche, tu ne perds que lui"],acier:["C\xE2ble d'acier, 9 kg","Les dents du brochet ne le coupent pas"]};return[{items:Object.values(Na).map(a=>i("leader",a.id,a.id==="aucun"?"Aucun bas de ligne":a.id==="fluoro"?"Fluoro fin":"Bas de ligne acier",o[a.id][0],o[a.id][1],this.has("leader",a.id),`Niv. ${a.level}`,bi(Mi.leader)))}]}case"hook":return[{items:Da.map(r=>i("hook",r.n,`Hame\xE7on n\xB0${r.n}`,["Petit","Moyen","Gros","Tr\xE8s gros"][r.size-1],Fb[r.n],this.has("hook",r.n),this.lockTxt("hook",r.n,r.level),bi(Mi.hook)))}];default:{let r=this.progress.d.vifs;return[{items:(yo[t.mode]||yo.flotteur).map(o=>i("bait",o,o==="alevin"?"Alevin (vif)":Ds[o],o==="alevin"&&this.has("bait",o)?`${r} vif${r>1?"s":""} dans le seau`:`Pour : ${lm[o]}`,o==="alevin"?"Garde de petits gardons ou perches pour remplir le seau":"",this.has("bait",o),`Niv. ${cr[o]}`,bi(Mi[o])))}]}}}_isItemOn(e){let t=this.rig;if(e.k==="term"){let[i,s]=e.v.split(":");return t.mode===i&&String(t[Hd[i]])===s}return String(t[e.k])===e.v}_itemBtn(e,t,i,s,r){let o=this._isOn(t)&&this._isItemOn(e),a=e.has&&!o?this._away(e.k,e.v):null,l=null;e.has&&!r&&!this.g&&!a&&(l=o?this._fitOn(t,i):this._fit(e.k,e.v,t,s));let c=l?`<span class="fit ${l.lvl}">${fm[l.lvl]} ${Lt(l.text)}</span>`:"",h=o?'<span class="itag">Mont\xE9</span>':e.has?a?`<span class="itag home">${Lt(a)}</span>`:"":`<span class="itag lock">${Lt(e.lock)}</span>`;return`<button class="item${o?" on":""}${l?" f-"+l.lvl:""}${a?" away":""}" data-k="${e.k}" data-v="${Lt(e.v)}" ${!e.has||r||a?"disabled":""}><span class="iic">${e.icon}</span><span class="itx"><b>${Lt(e.name)}</b><em>${Lt(e.stats)}</em>${e.desc?`<small>${Lt(e.desc)}</small>`:""}${c}</span>${h}</button>`}_fitOn(e,t){let i=this._checksOf(t).filter(s=>Gd[s.key]===e&&(s.lvl==="bad"||s.lvl==="warn")).sort((s,r)=>Wh[s.lvl]-Wh[r.lvl]);return i.length?{lvl:i[0].lvl,text:i[0].title}:{lvl:"ok",text:"Va bien avec ton montage"}}_fit(e,t,i,s){let r=cs(this._mutate({...this.rig},e,t),this.level,this.progress.d.gift),o=this.off.filter(u=>u!==i),a=this._issues(this.analysis(r),o),l=[...a.entries()].filter(([u])=>!s.has(u)).map(([,u])=>u),c=l.find(u=>u.lvl==="bad"),h=l.find(u=>u.lvl==="warn");if(c)return{lvl:"bad",text:c.title};if(h)return{lvl:"warn",text:h.title};let d=[...s.entries()].filter(([u])=>!a.has(u)).map(([,u])=>u);return d.length?{lvl:"ok",text:"R\xE8gle : "+Nb(d[0].title)}:{lvl:"ok",text:"Compatible"}}_slider(e,t,i,s,r,o,a,l){let c=this.fishing.busy?"disabled":"";return`<div class="sl">
      <button class="stp" data-k="${e}" data-d="${-r}" aria-label="${t} : moins" ${c}>\u2212</button>
      <span class="slw">${l?`<i class="zone" style="left:${Os((l[0]-i)/(s-i))};width:${Os((l[1]-l[0])/(s-i))}"></i>`:""}<input type="range" data-k="${e}" min="${i}" max="${s}" step="${r}" value="${o}" aria-label="${t}" ${c}></span>
      <button class="stp" data-k="${e}" data-d="${r}" aria-label="${t} : plus" ${c}>+</button>
      <output data-o="${e}">${a}</output></div>`}_tune(e,t){let i=t.rig,s=this.fishing.busy?"disabled":"",r='<div class="tune">';if(e==="lead"){let o=Math.max(2,Math.round(i.float*1.5)),a=i.float<=1?.05:.1;r+=this._slider("lead","Plomb\xE9e",0,o,a,i.lead,this._out("lead",t),[i.float*.85,i.float]),this.g||(r+=`<div class="quick"><button data-quick="lead" data-val="${Math.round(i.float*.92/a)*a}" ${s}>\xC9quilibrer : ${xr(Math.round(i.float*.92/a)*a)}</button></div>`)}else if(e==="depth"){if(r+=this._slider("depth","Profondeur",.3,8,.1,i.depth,this._out("depth",t)),!this.g){let o=this.fishing.lastCast,a=o&&o.ok&&o.depth>.5?o.depth:null,l=[["Sous la surface",.8],["Entre deux eaux",2.5],[a?"Pr\xE8s du fond (sonde)":"Pr\xE8s du fond",a?Math.max(.5,a-.3):4.5]];r+=`<div class="quick">${l.map(([c,h])=>`<button data-quick="depth" data-val="${Math.round(h*10)/10}" ${s}>${c} \xB7 ${Xt(h)} m</button>`).join("")}</div>`}}else{let o=t.reel.maxDrag,a=Math.min(o,Math.round(t.strength/3*10)/10);r+=this._slider("drag","Frein",.2,o,.1,i.drag,this._out("drag",t),[Math.min(o,t.strength*.25),Math.min(o,t.strength*.4)]),this.g||(r+=`<div class="quick"><button data-quick="drag" data-val="${a}" ${s}>Un tiers : ${ci(a)}</button></div>`)}return r+"</div>"}_catPresets(){let e=this.fishing.busy,t=dt.device==="kbm",i=this._catHead(bi(Mi.presets),`Canne ${this.progress.d.active+1}`,"Montages tout pr\xEAts")+`<p class="help">${dm.presets}</p><div class="items">`;return this.field&&(i+=`<p class="catfield">Au bord de l'eau, le montage se fait sur ta canne, ton moulinet et ton fil, avec les bo\xEEtes de ton gilet.</p>`),i+=wh.map((s,r)=>{let o=!!Ua(s.id,this.level,this.progress.d.gift),a=o?this._fieldPreset(s.id):{rig:null,why:null},l=!!a.rig,c=o?a.why?`<span class="itag home">${Lt(a.why)}</span>`:"":'<span class="itag lock">Verrouill\xE9</span>';return`<button class="item pre${a.why?" away":""}" data-preset="${s.id}" ${l&&!e?"":"disabled"}><span class="iic">${bi(Mi[Db[s.id]])}</span><span class="itx"><b>${t?`<kbd>${r+1}</kbd> `:""}${Lt(s.name)}</b><small>${Lt(s.desc)}</small></span>${c}</button>`}).join(""),i+"</div>"}_catGuide(){let e=Wn[this.g.i],t="";if(e.sec){let i=this.analysis();for(let s of[e.sec,...e.also||[]]){if(t+=`<div class="gsec" data-sec="${s}"><h5>${s==="term"?"Flotteurs":Vh[s]}</h5>`,hm.includes(s))t+=this._tune(s,i);else for(let r of this._items(s))t+=`<div class="items">${r.items.map(o=>this._itemBtn(o,s,i,null,this.fishing.busy)).join("")}</div>`;t+="</div>"}}return`<div class="gbar"><b>Guide \xB7 \xE9tape ${this.g.i+1}/${Wn.length}</b><span class="gprog"><i style="width:${Os(this.g.i/(Wn.length-1))}"></i></span><button data-g="quit">Quitter</button></div>${this._bubble(e,t)}`}_bubble(e,t=""){let i=this.analysis(),s=e.ok?e.ok(this,i):!0,r="";e.ok&&(s?r=`<p class="gok">\u2713 ${e.okText(i,this)}</p>`:this.g.msg?r=`<p class="gno">${this.g.msg}</p>`:e.hint&&this._touchedStep(e)&&(r=`<p class="gno">${e.hint(i,this)}</p>`));let o=e.btn?`<button class="primary" data-g="next">${e.btn}</button>`:`<button class="${s?"primary":""}" data-g="next" ${s?"":"disabled"}>Suivant</button>`,a=e.id==="thread"?`<div class="rings" role="group" aria-label="Anneaux de la canne">${[2,0,4,1,3].map(l=>{let c=Math.round(Vd[l][1]*4.2),h=l<this.g.threaded;return`<button class="ringbtn${h?" done":""}" data-ring="${l}" ${h?"disabled":""} aria-label="Anneau ${["le plus gros","gros","moyen","petit","le plus petit"][l]}"><i style="width:${c}px;height:${c}px"></i></button>`}).join("")}</div>`:"";return`<div class="gbub" data-step="${e.id}"><h4>${Lt(e.title)}</h4><p class="gt">${e.text}</p>${a}${t}<div class="gfb">${r}</div><div class="gbtn">${o}</div></div>`}_touchedStep(e){return e.id==="lead"?this.rig.lead>0:e.id==="depth"?this.g.touched.depth:e.id==="drag"?this.g.touched.drag:e.id==="term"?this.g.touched.leader||this.g.touched.hook:!1}_out(e,t){let i=this.rig;return e==="lead"?`${xr(i.lead)} \xB7 ${Math.round(i.lead/i.float*100)} %`:e==="depth"?`${Xt(i.depth)} m`:`${ci(i.drag)} \xB7 ${Math.round(t.dragRatio*100)} %`}_live(){let e=this.analysis(),t=this.root.querySelector(".wsdiag");if(!t)return;let i=this.fishing.lastCast,s=i&&i.ok&&i.depth>.5;t.innerHTML=Eb(e,{gi:this.g?this.g.i:null,threaded:this.g?this.g.threaded:5,hl:this.g?this._hl():null,bottom:s?i.depth:5,sonde:s,off:this.off}),this.root.querySelector(".wsstate").innerHTML=this._state(e),this.root.querySelector(".wsstats").innerHTML=this._stats(e),this.root.querySelector(".wschecks").innerHTML=this._checks(e);for(let r of this.root.querySelectorAll("output[data-o]"))r.textContent=this._out(r.dataset.o,e);if(this.g){let r=Wn[this.g.i],o=this.root.querySelector(".gbub");if(o&&r.ok){let a=document.createElement("div");a.innerHTML=this._bubble(r);let l=a.firstElementChild;o.querySelector(".gfb").innerHTML=l.querySelector(".gfb").innerHTML,o.querySelector(".gbtn").innerHTML=l.querySelector(".gbtn").innerHTML;let c=o.querySelector(".rings"),h=l.querySelector(".rings");c&&h&&(c.innerHTML=h.innerHTML)}}}_hl(){let e=Wn[this.g.i].id;return{rod:"rod",reel:"reel",line:"line",thread:"rings",float:"float",lead:"lead",term:"hook",bait:"bait",depth:"depth",drag:"drag"}[e]||null}_state(e){if(this.g)return"";let t=this.progress.missing(),i=this.progress.d.active+1,s,r,o;if(t.includes("rod"))s="empty",r=`Canne ${i} : porte-canne vide`,o="Choisis une canne pour commencer le montage.";else if(t.length)s="bad",r=`Canne ${i} pas pr\xEAte`,o=`Il manque ${_o(t.map(a=>hs(a,e.mode)))}.`;else{let a=this._checksOf(e),l=a.filter(h=>h.lvl==="bad").length,c=a.filter(h=>h.lvl==="warn").length;s="ok",r=`Canne ${i} pr\xEAte \xE0 p\xEAcher`,o=l?`${l} probl\xE8me${l>1?"s":""} : lis les conseils du moniteur.`:c?`${c} point${c>1?"s":""} \xE0 am\xE9liorer.`:"Montage bien \xE9quilibr\xE9."}return`<div class="wsst ${s}"><i class="dot"></i><div><b>${r}</b><span>${o}</span></div></div>${this.note?`<p class="wsnote">${this.note}</p>`:""}`}_stats(e){if(!this.g&&this.progress.missing().length)return'<p class="wsmiss">Monte toutes les pi\xE8ces pour voir les jauges : poids \xE0 lancer, plomb\xE9e, frein, distance\u2026</p>';let t=e.rig,i=(d,u,f,m,v,p,g,_)=>`<div class="gg">
      <div class="gl"><span>${d}</span><b class="${_}">${u}</b></div>
      <div class="gb"><i class="gz" style="left:${Os(m[0]/f)};width:${Os((m[1]-m[0])/f)}"></i>${v<f?`<i class="gr" style="left:${Os(v/f)}"></i>`:""}<i class="gm ${_}" style="left:${Os(p/f)}"></i></div>
      <div class="gs">${g}</div></div>`,s=(d,u,f)=>`<div class="sb"><span>${d}</span><em>${f}</em><i><b style="width:${Os(u)}"></b></i></div>`,r=e.rod.cw,o=e.overload?"bad":e.castW<r[0]||e.castW>r[1]?"warn":"ok",a=i("Poids \xE0 lancer",Vn(e.castW),Math.max(r[1]*1.5,e.castW*1.1),r,r[1]*1.2,e.castW,`Puissance de la canne : ${r[0]} \xE0 ${r[1]} g`,o);if(e.float&&(!this.g||this.g.i>=ln.lead)){let d=e.balance.state;a+=i("Plomb\xE9e / portance",`${xr(t.lead)} / ${t.float} g`,t.float*1.35,[t.float*.85,t.float],t.float*1.04,Math.min(t.lead,t.float*1.35),{parfait:"Seule l'antenne d\xE9passe",moyen:"Il d\xE9passe trop de l'eau",sous:"Il se couche sur l'eau",coule:"Il coule !"}[d],d==="parfait"?"ok":d==="coule"?"bad":"warn")}let l=e.dragRatio>.6?"bad":e.dragRatio>.45||e.dragRatio<.18?"warn":"ok";(!this.g||this.g.i>=ln.drag)&&(a+=i("Frein",`${ci(t.drag)} \xB7 ${Math.round(e.dragRatio*100)} %`,e.strength,[e.strength*.25,e.strength*.4],e.strength*.6,Math.min(t.drag,e.strength),`Le fil casse \xE0 ${ci(e.strength)}${e.weakest==="leader"?" (bas de ligne)":""}`,l));let c=e.scores.discret,h=e.fond?s("Scion",e.scores.sens,e.tipSens>=1.5?"tr\xE8s sensible":e.tipSens>=1?"sensible":"raide"):"";return a+=`<div class="sbs">${s("Distance",e.scores.dist,`\u2248 ${Math.round(e.castDist+4)} m`)}${s("Solidit\xE9",e.scores.solid,ci(e.strength))}${s("Discr\xE9tion",c,c>.7?"tr\xE8s discret":c>.45?"discret":c>.25?"assez visible":"tr\xE8s visible")}${s("Fil en bobine",Math.min(1,e.capacity/400),e.capacity+" m")}${h}</div>`,a}_reached(e){if(!this.g)return!0;let t={rod:"rod",reel:"reel",line:"line",float:"float",lead:"lead",leader:"term",hook:"term",bait:"bait",depth:"depth",drag:"drag"}[e];return!t||this.g.i>ln[t]||this.g.i===ln[t]&&this._stepOk()}_stepOk(){let e=Wn[this.g.i];return!e.ok||!!e.ok(this,this.analysis())}_checks(e){let t={bad:"\u2715",warn:"!",ok:"\u2713",info:"i"},i={bad:0,warn:1,ok:2,info:3},s=this._checksOf(e).sort((l,c)=>i[l.lvl]-i[c.lvl]);if(!s.length)return"";let r=s.filter(l=>l.lvl==="bad").length,o=s.filter(l=>l.lvl==="warn").length;return`<h4>Conseils du moniteur \xB7 ${r?`<b class="bad">${r} probl\xE8me${r>1?"s":""}</b>`:o?`<b class="warn">${o} point${o>1?"s":""} \xE0 am\xE9liorer</b>`:'<b class="ok">Montage \xE9quilibr\xE9</b>'}</h4><ul>${s.map(l=>`<li class="${l.lvl}"><span class="ci" aria-hidden="true">${t[l.lvl]}</span><div><b>${Lt(l.title)}</b> ${Lt(l.text)}</div></li>`).join("")}</ul>`}_sheetUI(){let e=this.root.querySelector(".ws");if(!e)return;let t=!!this.g||this.sheet;e.classList.toggle("sheet",t);let i=t&&!this.g&&$a();for(let s of e.querySelectorAll(".wstop, .wsslots, .wsview, .wsstats, .wschecks"))s.toggleAttribute("inert",i)}_openSheet(e){if(this.sheet=e&&$a(),this._sheetUI(),this.sheet)this._showDiagram();else if(dt.device==="pad"){let t=this.root.querySelector(`.slot[data-slot="${this.sel}"]`)||this.root.querySelector(".wspbtn");t&&dt.focusEl(t)}}_showDiagram(){let e=this.root.closest(".mcard"),t=this.root.querySelector(".wsview");if(!e||!t||!$a()||kb())return;let i=t.getBoundingClientRect().top-e.getBoundingClientRect().top;i>24&&(e.scrollTop+=i)}back(e=!1){if(!this.g&&this.sheet&&$a())return this._openSheet(!1),!0;let t=document.activeElement;if(e&&!this.g&&t&&t.closest&&t.closest(".wscat")){let i=this.root.querySelector(`.slot[data-slot="${this.sel}"]`)||this.root.querySelector(".wspbtn");if(i)return dt.focusEl(i),!0}return!1}select(e){if(this.g||!this._selectable(e))return;let t=this.sel!==e;this.sel=e;for(let s of this.root.querySelectorAll(".slot"))s.classList.toggle("sel",s.dataset.slot===e);let i=this.root.querySelector(".wspbtn");if(i&&i.classList.toggle("sel",e==="presets"),t&&this._cat(),this._openSheet(!0),dt.device==="pad"){let s=this.root.querySelector(".wscat .item.on:not([disabled])")||this.root.querySelector(".wscat button:not([disabled]):not(.catx)");s&&dt.focusEl(s)}}_apply(e=!0){this.rig=cs(this.rig,this.level,this.progress.d.gift),!this.g&&(this.fishing.setRig(this.rig,e),this.rig={...this.fishing.rig})}_mutate(e,t,i){if(t==="term"){let o=String(i),a=o.indexOf(":"),l=o.slice(0,a),c=Number(o.slice(a+1));return this._mutate(e,"mode",l),l==="flotteur"?this._mutate(e,"float",c):e[Hd[l]]=c,e}Mb.has(t)&&(i=Number(i));let s=e[t],r=!this.g;return e[t]=i,t==="float"&&s!==i&&r&&s>0&&(e.lead=Math.round(e.lead/s*i*20)/20),t==="bait"&&i==="alevin"&&r&&(e.float<4&&this.has("float",4)&&(e.float=4,e.lead=3.6),e.hook!==4&&this.has("hook",4)&&(e.hook=4)),t==="bait"&&i==="bouillette"&&r&&e.hook>8&&(e.hook=8),t==="mode"&&i==="fond"&&s!=="fond"&&r&&!yo.fond.includes(e.bait)&&(e.bait="ver"),e}set(e,t){if(this.fishing.busy||!this.g&&this._blocked(e)||this._away(e,t))return;let i=!this.g&&Yi.includes(e)&&this.off.includes(e);if(this._mutate(this.rig,e,t),this.g&&(this.g.touched[e==="term"?Hd[this.rig.mode]:e]=!0,this.g.msg=""),this.note="",i&&this.progress.setOff(this.off.filter(r=>r!==e),!1),i&&e==="line"){let r=this.analysis(cs(this.rig,this.level,this.progress.d.gift)).strength;this.rig.drag=Math.min(En[this.rig.reel].maxDrag,Math.round(r/3*10)/10)}this._apply();let s=!1;if(i){let r=this._firstMissing();r&&(this.sel=r,s=!0)}this._refresh(!s),this._focusAfter(s?".wscat .item:not([disabled])":`.item[data-k="${e}"][data-v="${t}"]`),this.onEvent("rig",this.rig)}remove(e){if(this.fishing.busy||this.g||!Yi.includes(e)||this.field&&["rod","reel","line"].includes(e))return;let t=new Set(this.off);t.add(e);for(let i of Yi)this._dependsOn(i,e)&&t.add(i);this.progress.setOff([...t],!1),this.note="",this._apply(),this._refresh(!0),this._focusAfter(".wscat .item:not([disabled])"),this.onEvent("rig",this.rig)}selectSetup(e){this.g||e===this.progress.d.active||this.fishing.busy||(this.fishing.selectSetup(e),this.rig={...this.fishing.rig},this.note="",this.sel=this._firstMissing()||this.sel,this.render(),this._focusAfter(`.rk[data-setup="${e}"]`),this.onEvent("setup",e))}_focusAfter(e){let t=this.root.querySelector(e);t&&(dt.device==="pad"?dt.focusEl(t):this._kbd&&t.focus({preventScroll:!0}))}_quick(e,t){this.fishing.busy||(this.rig[e]=Number(t),this._apply(!0),this._slots(),this._cat(!0),this._live(),this.onEvent("rig",this.rig))}preset(e){if(this.fishing.busy||this.g)return!1;let t=this._fieldPreset(e).rig;if(!t)return!1;this.rig=t,this.progress.setOff([],!1),this._apply();let i=wh.find(s=>s.id===e);return this.note=`<b>${Lt(i.name)}</b> mont\xE9 sur la canne ${this.progress.d.active+1} : ${Lt(i.desc)}`,this.sheet=!1,this.render(),this.onEvent("preset",e),!0}presetIndex(e){let t=wh[e];return t?this.preset(t.id):!1}startGuide(){if(this.fishing.busy)return;this.saved={...this.fishing.rig};let e=this.fishing.rig;this.rig=cs({...Ki,rod:e.rod,reel:e.reel,line:e.line,mode:"flotteur",lead:0,depth:1,leader:"aucun",hook:12,bait:"ver",drag:99},this.level,this.progress.d.gift),this.g={i:0,threaded:0,touched:{},msg:""},this.render(),this._showDiagram()}quitGuide(e=!0){this.g&&(this.g=null,this.sheet=!1,e&&this.saved&&this.fishing.setRig(this.saved),this.render())}nextStep(){let e=this.g;if(!e)return;let t=Wn[e.i];if(t.ok&&!t.ok(this,this.analysis()))return;if(e.i===Wn.length-1){this._finishGuide();return}e.i++,e.msg="",this.render();let i=this.root.querySelector(".slot.focus");if(i&&!$a()&&i.scrollIntoView({block:"nearest"}),this._showDiagram(),dt.device==="pad"){let s=this.root.querySelector('.wscat .item:not([disabled]), .wscat .ringbtn:not([disabled]), .wscat .stp:not([disabled]), .wscat [data-g="next"]:not([disabled])');s&&dt.focusEl(s)}}_finishGuide(){let e={...this.rig};this.g=null,this.sheet=!1,this.progress.setOff([],!1),this.fishing.setRig(e),this.rig={...this.fishing.rig};let t=this.progress.finishGuide(),i=t.challenge?`D\xE9fi r\xE9ussi : <b>${Lt(t.challenge.name)}</b> (+${t.challenge.xp} XP). `:"";t.levelUp&&(i+=`<b>Niveau ${t.levelUp} !</b> `),t.unlocked.length&&(i+=`D\xE9bloqu\xE9 : ${t.unlocked.map(s=>`<b>${Lt(s)}</b>`).join(", ")}. `),t.vifGift&&(i+="Cadeau : <b>6 alevins</b> dans ton seau \xE0 vifs. "),this.note=i+"Ta canne est mont\xE9e, va p\xEAcher !",this.render(),this.onEvent("guide",t)}_thread(e){let t=this.g;if(!(!t||t.i!==ln.thread||t.threaded>=5)){if(e===t.threaded)t.threaded++,t.msg="";else{if(e<t.threaded)return;t.msg=t.threaded===0?"Pas celui-l\xE0 : commence par le plus gros anneau, pr\xE8s du moulinet.":"Tu as saut\xE9 un anneau ! Il faut les passer tous, du plus gros au plus petit."}this._live()}}_click(e){let t=e.target;this._kbd=e.detail===0;let i=t.closest&&t.closest("[data-ring]");if(i){this._thread(Number(i.getAttribute("data-ring")));return}if(t.closest("[data-sheet]")){this._openSheet(!1);return}let s=t.closest("button");if(!s||s.disabled)return;let r=s.dataset;if(r.go==="home"){this.place.go();return}if(r.g==="start"){this.startGuide();return}if(r.g==="quit"){this.quitGuide();return}if(r.g==="next"){this.nextStep();return}if(r.setup!==void 0){this.selectSetup(Number(r.setup));return}if(r.sel){this.select(r.sel);return}if(r.slot){this.select(r.slot);return}if(r.rm){this.remove(r.rm);return}if(r.quick){this._quick(r.quick,r.val);return}if(r.preset){this.preset(r.preset);return}if(r.k&&s.classList.contains("item")){this.set(r.k,r.v);return}if(s.classList.contains("stp")){let o=r.k,a=this.root.querySelector(`input[data-k="${o}"]`);if(!a||this.fishing.busy)return;let l=Number(r.d),c=Math.min(Number(a.max),Math.max(Number(a.min),Math.round((this.rig[o]+l)/Math.abs(l))*Math.abs(l)));a.value=String(c),this._slide(o,c,!0)}}_input(e){let t=e.target;t.type!=="range"||!t.dataset.k||this._slide(t.dataset.k,Number(t.value),!1)}_change(e){let t=e.target;t.type!=="range"||!t.dataset.k||(this._apply(!0),this.onEvent("rig",this.rig))}_slide(e,t,i){this.fishing.busy||(this.rig[e]=Math.round(t*100)/100,this.g&&(this.g.touched[e]=!0,this.g.msg=""),this.rig=cs(this.rig,this.level,this.progress.d.gift),this.g||(this.fishing.setRig(this.rig,i),this.rig={...this.fishing.rig}),this._slots(),this._live())}onClose(){this.note="",this.sheet=!1}};var mm=n=>`<kbd>${n}</kbd>`,qa={x:Oe.x+Oe.ux*(Oe.len+13)+Oe.uz*4,z:Oe.z+Oe.uz*(Oe.len+13)-Oe.ux*4},Ub=new R(Oe.x+Oe.ux*(Oe.len-1.5),Oe.top+.9,Oe.z+Oe.uz*(Oe.len-1.5)),Bt=[{id:"intro",info:!0,title:"Bienvenue au lac !",d:`Ce tutoriel t'apprend tout le jeu, une \xE9tape \xE0 la fois : se d\xE9placer, lancer, ferrer, combattre un poisson, puis tout le reste. Chaque \xE9tape se valide toute seule quand tu la r\xE9ussis.<br>Appuie sur ${Re("next")} pour continuer. ${Re("skip")} passe une \xE9tape.`,t:"Ce tutoriel t'apprend tout le jeu, une \xE9tape \xE0 la fois. Chaque \xE9tape se valide toute seule quand tu la r\xE9ussis.<br><b>R\xE9duire</b> range ce panneau, <b>Passer</b> saute une \xE9tape."},{id:"look",title:"Regarder autour de toi",d:"Bouge la souris pour tourner la t\xEAte. Fais un tour d'horizon !",p:`Pousse le stick droit ${Re("look")} pour tourner la t\xEAte. Fais un tour d'horizon !`,t:"Fais glisser ton doigt sur la moiti\xE9 droite de l'\xE9cran pour tourner la t\xEAte.",enter:n=>{n.s.l0=n.player.lookAmount},check:n=>n.player.lookAmount-n.s.l0>(n.isTouch?1.5:2.2)},{id:"walk",title:"Marcher",d:`Marche avec ${Re("move")} (ou les fl\xE8ches) : avancer, reculer, aller sur les c\xF4t\xE9s.`,p:`Pousse le stick gauche ${Re("move")} pour marcher.`,t:"Pose ton pouce dans le cercle en bas \xE0 gauche, puis fais-le glisser vers o\xF9 tu veux aller.",enter:n=>{n.s.m0=n.player.moved},check:n=>n.player.moved-n.s.m0>8},{id:"run",title:"Courir",d:`Maintiens ${Re("run")} en avan\xE7ant pour courir.`,p:`Pousse le stick gauche \xE0 fond et clique dessus ${Re("run")} pour courir.`,t:"Pousse ton pouce jusqu'au bord du cercle, ou active le bouton <b>Courir</b>.",enter:n=>{n.s.r0=n.player.ranTime},check:n=>n.player.ranTime-n.s.r0>1.5},{id:"jump",title:"Sauter",d:`Appuie sur ${Re("jump")} pour sauter. Pratique pour grimper sur les rochers.`,t:"Touche le bouton <b>Sauter</b>.",on:{jump:()=>!0}},{id:"dock",title:"Va au bout du ponton",d:`Le ponton en bois avance dans le lac : au bout, l'eau est plus profonde et les poissons plus nombreux. Suis le rep\xE8re orange, ou appuie sur ${Re("go")} pour y aller directement.`,t:"Au bout du ponton, l'eau est plus profonde. Suis le rep\xE8re orange, ou touche <b>M'y emmener</b>.",go:!0,marker:()=>({pos:Ub,label:"Bout du ponton"}),check:n=>rr(n.player.pos.x,n.player.pos.z)&&yd(n.player.pos.x,n.player.pos.z).a>Oe.len-4},{id:"rod",title:"Sortir la canne",d:`Appuie sur ${Re("rod")} pour sortir ta canne. Le bouchon rouge pend au bout du fil.`,t:"Touche le bouton <b>Canne</b>.",enter:n=>{n.fishing.state!=="off"&&n.done()},on:{rod:n=>n}},{id:"cast",title:"Lancer",d:`Tourne-toi vers le large. Maintiens ${Re("action")} (ou ${mm("E")}) pour <b>lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,p:`Tourne-toi vers le large. Maintiens ${Re("action")} pour <b>lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,t:"Tourne-toi vers le large. Maintiens le gros bouton <b>Lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut.",enter:n=>{let e=n.fishing.gear;(n.fishing.rig.mode!=="flotteur"||n.fishing.baitId!=="ver"||e.balance&&e.balance.state==="coule"||e.overload)&&n.fishing.useStarterRig(),n.fishing.tuto={forcedBite:{sp:"perche",kg:.42,nibbles:2,window:2.8,delay:3.2},fightOpts:{forgiving:!0,minStam:.4,noLand:!0}},n.fishing.state==="waiting"&&n.done()},on:{cast:(n,e)=>(n.ok||e.extra("Ton bouchon doit tomber dans l'eau assez profonde : vise plus loin."),n.ok)}},{id:"wait",title:"Attendre la touche",d:"Regarde ton bouchon. Quand il tremble un peu, c'est un poisson qui go\xFBte l'app\xE2t : <b>ne fais rien encore</b> !",on:{nibble:()=>!0,early:(n,e)=>{e.extra("Trop t\xF4t ! Attends que le bouchon s'enfonce compl\xE8tement.")}},retreat:"cast"},{id:"strike",title:"Ferrer",d:`Quand le bouchon <b>s'enfonce sous l'eau</b>, appuie tout de suite sur ${Re("action")} pour <b>ferrer</b> : \xE7a plante l'hame\xE7on.`,t:"Quand le bouchon <b>s'enfonce sous l'eau</b>, touche tout de suite <b>Ferrer</b> : \xE7a plante l'hame\xE7on.",on:{hook:()=>!0,early:(n,e)=>e.extra("Trop t\xF4t : le bouchon n'avait pas coul\xE9. Le poisson revient, attends le bon moment."),late:(n,e)=>e.extra("Un peu trop tard ! Pas grave, il va revenir. Sois pr\xEAt.")},retreat:"cast"},{id:"reel",title:"Mouliner",d:`Le poisson est accroch\xE9 ! Maintiens ${Re("action")} pour <b>mouliner</b> et le rapprocher.`,t:"Le poisson est accroch\xE9 ! Maintiens <b>Mouliner</b>.",highlight:"#fightbox",check:n=>n.fishing.stats.reelGain>4},{id:"tension",title:"Surveiller la tension",d:`Le poisson d\xE9marre ! Si la jauge de tension passe <b>dans le rouge</b>, rel\xE2che ${Re("action")}, sinon la ligne casse. Le frein du moulinet lui laisse prendre du fil. Reprends quand la jauge redescend.`,t:"Le poisson d\xE9marre ! Si la jauge passe <b>dans le rouge</b>, rel\xE2che <b>Mouliner</b>, sinon la ligne casse. Reprends quand elle redescend.",highlight:"#fightbox",enter:n=>{n.fishing.stats.high=!1,n.fishing.stats.relaxed=!1,n.s.rush=0,n.s.t=0},tick:(n,e)=>{let t=n.fishing.fight;t&&(n.s.t+=e,n.s.rush-=e,!n.fishing.stats.high&&n.s.rush<=0&&(t.forceRush(),n.s.rush=3.5))},check:n=>n.fishing.stats.high&&n.fishing.stats.relaxed||n.s.t>11},{id:"counter",title:"Contrer le poisson",d:`La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Penche ta canne <b>du c\xF4t\xE9 oppos\xE9</b> avec ${Re("lean")} (ou la souris). Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,p:`La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Penche ta canne <b>du c\xF4t\xE9 oppos\xE9</b> avec le stick gauche ${Re("lean")}. Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,t:"La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Pose ton pouce \xE0 gauche de l'\xE9cran (le joystick) et pousse-le <b>du c\xF4t\xE9 oppos\xE9</b> pour pencher la canne. Le cadre devient vert quand c'est bon.",highlight:"#fightbox",enter:n=>{n.fishing.stats.counterT=0,n.s.side=0},tick:(n,e)=>{let t=n.fishing.fight;t&&(n.s.side-=e,n.s.side<=0&&(t.sideTarget=t.sideTarget>0?-1:1,t.sideT=99,n.s.side=4))},check:n=>n.fishing.stats.counterT>2,exit:n=>{let e=n.fishing.fight;e&&(e.opts.minStam=0,e.opts.noLand=!1,e.sideT=2)}},{id:"land",title:"Sortir le poisson",d:"Continue : mouline quand la tension est verte, rel\xE2che dans le rouge, contre ses d\xE9parts. Quand il est fatigu\xE9, ram\xE8ne-le jusqu'au ponton !",t:"Continue : mouline quand la tension est verte, rel\xE2che dans le rouge, contre ses d\xE9parts. Ram\xE8ne-le jusqu'\xE0 toi !",highlight:"#fightbox",enter:n=>{let e=n.fishing.fight;e&&(e.opts.minStam=0,e.opts.noLand=!1)},on:{landed:()=>!0}},{id:"decide",title:"Garder ou rel\xE2cher",d:`Bravo, ta premi\xE8re prise ! Regarde sa fiche : esp\xE8ce, poids, taille. Appuie sur ${Re("keep")} pour la garder ou ${Re("release")} pour la rel\xE2cher. Rel\xE2cher rapporte plus d'exp\xE9rience.`,t:"Bravo, ta premi\xE8re prise ! Touche <b>Garder</b> ou <b>Rel\xE2cher</b>. Rel\xE2cher rapporte plus d'exp\xE9rience.",on:{decided:()=>!0},exit:n=>{n.fishing.tuto=null}},{id:"journal",title:"Ton carnet de p\xEAche",d:`Appuie sur ${Re("journal")} pour ouvrir ton carnet : esp\xE8ces trouv\xE9es, records, niveau et d\xE9fis. Appuie \xE0 nouveau sur ${Re("journal")} pour le fermer.`,p:`Appuie sur ${Re("journal")} pour ouvrir ton carnet : esp\xE8ces trouv\xE9es, records, niveau et d\xE9fis. Referme-le avec ${Re("close")}.`,t:"Touche le <b>carnet</b> (l'ic\xF4ne livre, en haut), regarde tes prises, puis ferme-le.",highlight:"#journalBtn",enter:n=>{n.s.opened=!1},on:{journal:(n,e)=>(n&&(e.s.opened=!0),!n&&e.s.opened)}},{id:"bait",title:"L'atelier de montage",d:`Ici, tu montes ta canne toi-m\xEAme : moulinet, fil, flotteur, plombs, hame\xE7on, app\xE2t, frein\u2026 Appuie sur ${Re("bag")} pour ouvrir l'<b>atelier de montage</b>, puis sur <b>Guide de montage</b> : il t'apprend \xE0 monter ta canne pi\xE8ce par pi\xE8ce. Si ta ligne est \xE0 l'eau, ram\xE8ne-la d'abord avec ${Re("reel")}.`,t:"Ici, tu montes ta canne toi-m\xEAme. Touche l'<b>hame\xE7on</b> en haut pour ouvrir l'atelier de montage, puis sur <b>Guide</b> : il t'apprend \xE0 monter ta canne pi\xE8ce par pi\xE8ce. Ram\xE8ne d'abord ta ligne si elle est \xE0 l'eau.",highlight:"#bagBtn",enter:n=>{n.progress.d.gift||(n.progress.d.gift=!0,n.progress.save())},on:{guide:()=>!0,bag:(n,e)=>n&&e.progress.d.guideDone}},{id:"lure",title:"P\xEAcher au leurre",d:`Cadeau : une <b>cuill\xE8re tournante</b> ! Ouvre l'atelier (${Re("bag")}), puis <b>Montages tout pr\xEAts</b> et <b>Cuill\xE8re</b> (ou la touche ${mm("3")}). Lance-la, puis <b>maintiens ${Re("action")} pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si \xE7a tape, rel\xE2che et appuie \xE0 nouveau pour ferrer.`,p:`Cadeau : une <b>cuill\xE8re tournante</b> ! Ouvre l'atelier (${Re("bag")}), puis <b>Montages tout pr\xEAts</b> et <b>Cuill\xE8re</b>. Lance-la, puis <b>maintiens ${Re("action")} pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si \xE7a tape, rel\xE2che et appuie \xE0 nouveau pour ferrer.`,t:"Cadeau : une <b>cuill\xE8re tournante</b> ! Dans l'atelier (l'hame\xE7on en haut), touche <b>Tout pr\xEAts</b> puis <b>Cuill\xE8re</b>. Lance-la, puis <b>maintiens Mouliner pour la ramener doucement</b>. Si \xE7a tape, rel\xE2che et touche <b>Ferrer</b>.",enter:n=>{n.progress.d.gift||(n.progress.d.gift=!0,n.progress.save()),n.toast("Cadeau : une cuill\xE8re tournante !"),n.s.l0=n.fishing.stats.lureT},check:n=>n.fishing.baitId==="cuillere"&&n.fishing.stats.lureT-n.s.l0>4,progress:n=>Math.min(1,(n.fishing.stats.lureT-n.s.l0)/4)},{id:"hour",title:"L'heure de la p\xEAche",d:`Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule, et la truite dor\xE9e ne sort qu'\xE0 l'heure dor\xE9e. Change l'heure avec ${Re("hour")} ou avec le curseur <b>Heure</b> en haut.`,p:`Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule, et certains ne sortent que la nuit. Change l'heure avec la croix ${Re("hour")}.`,t:"Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule. Touche l'<b>heure</b> en haut, puis fais glisser le curseur.",highlight:".time",enter:n=>{n.s.h0=n.getHour()},check:n=>Math.abs(n.getHour()-n.s.h0)>=.5},{id:"rise",title:"Les gobages",d:`Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance pr\xE8s de ces ronds (suis le rep\xE8re) pour avoir plus de touches. ${Re("reel")} ram\xE8ne ta ligne si elle est \xE0 l'eau.`,t:"Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance pr\xE8s de ces ronds (suis le rep\xE8re). <b>Ramener</b> r\xE9cup\xE8re ta ligne.",marker:()=>({pos:new R(qa.x,.4,qa.z),label:"Gobages"}),enter:n=>{n.fishing.tuto={riseAt:qa},n.fishing.riseClock=.5},on:{cast:(n,e)=>{if(!n.ok)return!1;let t=Math.hypot(n.pos.x-qa.x,n.pos.z-qa.z);return t>9&&e.extra(`Presque ! Tu es tomb\xE9 \xE0 ${Math.round(t)} m des ronds. Vise le rep\xE8re.`),t<=9}},exit:n=>{n.fishing.tuto=null}},{id:"photo",title:"Mode photo",d:`Appuie sur ${Re("photo")} pour cacher l'interface et profiter du paysage. Appuie encore sur ${Re("photo")} pour la retrouver.`,t:"Touche l'<b>appareil photo</b> en haut pour cacher l'interface, puis le bouton <b>\xD7</b> pour la retrouver.",enter:n=>{n.s.on=!1},on:{photo:(n,e)=>(n&&(e.s.on=!0),!n&&e.s.on)}},{id:"end",info:!0,title:"Tu es pr\xEAt !",d:`Bravo, tu connais tout le jeu. Tes objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b>, \xE0 l'heure dor\xE9e au-dessus des eaux profondes, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. \xC0 partir du niveau 3, essaie la p\xEAche au fond !<br>Ton <b>chalet</b> est pr\xE8s du d\xE9part : v\xEAtements chauds et mat\xE9riel dans le coffre, \xE9tabli pour tes cannes, lit pour passer au matin (${Re("use")} pour ouvrir).<br>${Re("menu")} menu \xB7 ${Re("sound")} son \xB7 ${Re("journal")} carnet \xB7 ${Re("bag")} atelier de montage. Bonne p\xEAche !`,p:`Bravo, tu connais tout le jeu. Tes objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b>, \xE0 l'heure dor\xE9e au-dessus des eaux profondes, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. \xC0 partir du niveau 3, essaie la p\xEAche au fond !<br>Ton <b>chalet</b> est pr\xE8s du d\xE9part : v\xEAtements chauds et mat\xE9riel dans le coffre, \xE9tabli pour tes cannes, lit pour passer au matin (${Re("use")} pour ouvrir).<br>${Re("menu")} menu \xB7 ${Re("journal")} carnet \xB7 ${Re("bag")} atelier de montage. Bonne p\xEAche !`,t:"Bravo, tu connais tout le jeu. Objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b> \xE0 l'heure dor\xE9e, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. Ton <b>chalet</b> est pr\xE8s du d\xE9part : coffre \xE0 v\xEAtements, \xE9tabli, lit. Bonne p\xEAche !",button:"Terminer"}],RT=Bt.length,Ob=["reel","tension","counter","land"],qh=class{constructor({fishing:e,player:t,progress:i,camera:s,isTouch:r,audio:o,getHour:a,toast:l,travel:c}){Object.assign(this,{fishing:e,player:t,progress:i,camera:s,isTouch:r,audio:o,getHour:a,toast:l,travel:c});let h=d=>document.getElementById(d);this.el={box:h("tuto"),num:h("tutoNum"),title:h("tutoTitle"),text:h("tutoText"),extra:h("tutoExtra"),bar:h("tutoBar"),next:h("tutoNext"),skip:h("tutoSkip"),quit:h("tutoQuit"),marker:h("marker"),mlabel:h("mLabel"),mdist:h("mDist"),pill:h("tutoPill"),pnum:h("tutoPillNum"),ptitle:h("tutoPillTitle"),min:h("tutoMin"),go:h("tutoGo")},this.mini=!1,this.autoMinT=0,this.i=-1,this.s={},this.active=!1,this.doneT=0,this.hl=null,this.el.next.addEventListener("click",()=>this.info()),this.el.skip.addEventListener("click",()=>this.skip()),this.el.quit.addEventListener("click",()=>this.quit()),this.el.min.addEventListener("click",()=>{this.mini=!0,this.autoMinT=0}),this.el.pill.addEventListener("click",()=>{this.mini=!1,this.autoMinT=0}),this.el.go.addEventListener("click",()=>{this.travel&&this.travel()}),this.el.row=this.el.box.querySelector(".trow"),this.el.go.innerHTML=`M'y emmener ${Re("go")}`,this.el.skip.innerHTML=`Passer l'\xE9tape ${Re("skip")}`,r&&(this.el.box.querySelector(".thead").prepend(this.el.skip),this.el.skip.innerHTML=`Passer ${Re("skip")}`,this.el.quit.textContent="Quitter"),this._p=new R}start(e=0){this.active=!0,this.progress.d.tutoDone=!1,e>=7&&e<=14&&(e=6),this.go(e)}go(e){let t=Bt[this.i];if(t&&t.exit&&this.i!==e&&t.exit(this),this.i=e,e>=Bt.length){this.finish();return}this.progress.d.tuto=e,this.progress.save(),this.s={},this.doneT=0;let i=Bt[e],s=this.el;s.box.hidden=!1,s.box.classList.remove("ok"),s.num.textContent=this.isTouch?`\xC9tape ${e+1}/${Bt.length}`:`Tutoriel \xB7 \xE9tape ${e+1} / ${Bt.length}`,s.title.textContent=i.title,s.text.innerHTML=this.textFor(i),s.extra.textContent="",s.bar.style.transform=`scaleX(${(e/(Bt.length-1)).toFixed(3)})`,s.next.hidden=!i.info,s.next.innerHTML=`${i.button||"Continuer"} ${Re("next")}`,dt.refresh(s.box),s.skip.hidden=!!i.info,s.go.hidden=!i.go,s.row.hidden=this.isTouch&&s.next.hidden&&s.go.hidden,s.pnum.textContent=`${e+1}/${Bt.length}`,s.ptitle.textContent=i.title,document.body.classList.add("tuto-on"),this.mini=!1;let r=s.text.textContent.length;this.autoMinT=this.isTouch&&!i.info&&this.shortScreen()?Math.min(12,Math.max(7,4+r/20)):0,this.setHighlight(i.highlight||null),i.enter&&i.enter(this)}shortScreen(){return innerHeight<560&&innerWidth>innerHeight}textFor(e){let t=dt.device;return t==="touch"&&e.t?e.t:t==="pad"&&e.p?e.p:e.d}refresh(){!this.active||!Bt[this.i]||(this.doneT<=0&&(this.el.text.innerHTML=this.textFor(Bt[this.i])),dt.refresh(this.el.box))}isInfo(){return!!(Bt[this.i]&&Bt[this.i].info)}canGo(){return!!(Bt[this.i]&&Bt[this.i].go&&this.travel&&this.doneT<=0)}setHighlight(e){this.hl&&this.hl.forEach(t=>t.classList.remove("tuto-hl")),this.hl=e?[...document.querySelectorAll(e)]:null,this.hl&&this.hl.forEach(t=>t.classList.add("tuto-hl"))}extra(e){this.el.extra.textContent=e}done(){this.doneT>0||!this.active||(this.doneT=.9,this.el.box.classList.add("ok"),this.el.extra.textContent="R\xE9ussi !",this.el.ptitle.textContent="R\xE9ussi !",this.audio.chime("step"))}info(){this.active&&Bt[this.i]&&Bt[this.i].info&&this.go(this.i+1)}skip(){this.active&&!Bt[this.i].info&&this.go(this.i+1)}quit(){Bt[this.i]&&Bt[this.i].exit&&Bt[this.i].exit(this),this.fishing.tuto=null,this.progress.d.gift||(this.progress.d.gift=!0),this.finish()}finish(){this.active=!1,this.progress.d.tutoDone=!0,this.progress.d.tuto=0,this.progress.save(),this.el.box.hidden=!0,this.el.box.classList.remove("mini"),document.body.classList.remove("tuto-on"),this.el.marker.hidden=!0,this.setHighlight(null),this.fishing.tuto=null}event(e,t){if(!this.active||this.doneT>0)return;let i=Bt[this.i];if(i){if(i.retreat&&(e==="retrieved"||e==="state"&&t==="ready")){this.go(Bt.findIndex(s=>s.id===i.retreat));return}if(Ob.includes(i.id)){if(e==="landed"&&i.id!=="land"){this.go(Bt.findIndex(s=>s.id==="decide"));return}if(e==="lost"||e==="state"&&(t==="ready"||t==="off")){this.go(Bt.findIndex(s=>s.id==="cast")),this.extra("Le poisson s'est \xE9chapp\xE9. Relance, il va revenir !");return}}i.on&&i.on[e]&&i.on[e](t,this)&&this.done()}}key(e,t){if(!this.active)return!1;if(e==="Enter"||e==="NumpadEnter"){if(this.isInfo())return this.info(),!0;if(this.canGo())return this.travel(),!0}return t?(this.skip(),!0):!1}update(e){if(!this.active)return;let t=Bt[this.i];this.autoMinT>0&&(this.autoMinT-=e,this.autoMinT<=0&&(this.mini=!0));let i=this.fishing.state==="landing"||this.fishing.state==="caught";this.el.box.classList.toggle("mini",this.mini||i),this.doneT>0?(this.doneT-=e,this.doneT<=0&&this.go(this.i+1)):t&&(t.tick&&t.tick(this,e),t.check&&t.check(this)&&this.done());let s=t&&t.marker&&this.doneT<=0?t.marker(this):null,r=this.el.marker;if(!s){r.hidden=!0;return}r.hidden=!1;let o=this._p.copy(s.pos).project(this.camera),a=o.z>1,l=o.x,c=o.y;a&&(l=-l,c=-c);let h=a||Math.abs(l)>.9||Math.abs(c)>.72;if(h){let p=Math.max(Math.abs(l)/.86,Math.abs(c)/.68);l/=p,c/=p}let d=innerWidth,u=innerHeight,f=(l*.5+.5)*d,m=(-c*.5+.5)*u;if(h&&!this.el.box.hidden){let p=this.el.box.getBoundingClientRect();f>p.left-70&&f<p.right+70&&m>p.top-10&&m<p.bottom+70&&(p.bottom+80<u-20?m=p.bottom+80:f=p.right+80)}f=rt.clamp(f,64,d-64),m=rt.clamp(m,70,u-12),r.style.transform=`translate(${f.toFixed(0)}px, ${m.toFixed(0)}px)`,r.classList.toggle("off",h);let v=Math.hypot(s.pos.x-this.player.pos.x,s.pos.z-this.player.pos.z);this.el.mlabel.textContent=h?(l<0?"\u25C0 ":"")+s.label+(l<0?"":" \u25B6"):s.label,this.el.mdist.textContent=Math.round(v)+" m"}};var Ee=2.5,ke=3,Le=.1,Ro=2.47,Pn=4,_r=(Pn-2.5)/Ee,vr=1.7,yr=ke+Le,Ui=yr+vr,Vt={x0:.35,x1:1.3,h:2.02},hn=(Vt.x0+Vt.x1)/2,Bs=1.5,Bi={x:-2.2,z:.4},$d=n=>Pn-_r*Math.abs(n),zs=1.1,Bb=[{id:"door",x:hn,z:ke+Le/2,r:1.7,any:!0},{id:"rack",x:-1.45,z:-2.75,r:1.8},{id:"chest",x:.15,z:-2.72,r:1.6},{id:"bed",x:2,z:-1.95,r:1.8},{id:"bench",x:2.15,z:1.15,r:1.7}],Xa={uFire:{value:new ft(0,0,0,0)},uFireCol:{value:new we(1,.56,.3)},uRoom:{value:new ft(_t.x,_t.z,_t.cos,_t.sin)},uRoomY:{value:0},uRoomAmb:{value:.6},uLant:{value:new ft(0,0,0,0)}};function Xd(n){Object.assign(n.uniforms,Xa),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uFire, uRoom, uLant; uniform vec3 uFireCol; uniform float uRoomY, uRoomAmb;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec2 rq = vW.xz - uRoom.xy;
      float rlx = rq.x * uRoom.z - rq.y * uRoom.w, rlz = rq.x * uRoom.w + rq.y * uRoom.z, rly = vW.y - uRoomY;
      // dans la pi\xE8ce seulement (pas la face ext\xE9rieure des murs ni le dessus du toit)
      float inRoom = step(abs(rlx), 2.53) * step(abs(rlz), 3.03) * step(rly, ${Pn.toFixed(2)} - ${_r.toFixed(3)} * abs(rlx) + 0.03) * step(-0.08, rly);
      if (inRoom > 0.5) {
        vec3 roomAdd = vec3(0.0);
        if (uFire.w > 0.0) {
          vec3 fl = uFire.xyz - vW; float fd = max(length(fl), 1e-3);
          vec3 fn = normalize((viewMatrix * vec4(fl / fd, 0.0)).xyz);
          float fw = uFire.w / (1.0 + fd * fd * 0.6);
          // lueur directe + un peu de lumi\xE8re renvoy\xE9e par les murs dans toute la pi\xE8ce
          roomAdd += uFireCol * (fw * (0.3 + 0.7 * saturate(dot(normal, fn))) + uFire.w * 0.07);
        }
        if (uLant.w > 0.0) {
          vec3 ll = uLant.xyz - vW; float ld = max(length(ll), 1e-3);
          vec3 lnv = normalize((viewMatrix * vec4(ll / ld, 0.0)).xyz);
          roomAdd += vec3(1.0, 0.68, 0.38) * uLant.w / (1.0 + ld * ld * 1.3) * (0.35 + 0.65 * saturate(dot(normal, lnv)));
        }
        totalEmissiveRadiance += diffuseColor.rgb * roomAdd;
      }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      reflectedLight.indirectDiffuse *= mix(1.0, uRoomAmb, inRoom);
      reflectedLight.indirectSpecular *= mix(1.0, uRoomAmb * 0.8, inRoom);`)}function zb(){let n=new yt({vertexColors:!0,roughness:.78,metalness:0});return n.onBeforeCompile=e=>{qt(e),Xd(e)},n.customProgramCacheKey=()=>"chalet-paint-v1",n}var Hb="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Gb=`
  uniform float uTime, uI; uniform float uSeed; varying vec2 vUv;
  float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
  void main() {
    vec2 uv = vUv;
    float t = uTime + uSeed * 7.0;
    float nn = n(vec2(uv.x * 4.0 + uSeed * 3.0, uv.y * 3.0 - t * 3.2)) * 0.6 + n(vec2(uv.x * 9.0 + 3.0, uv.y * 6.0 - t * 5.0)) * 0.4;
    float w = abs(uv.x - 0.5) * 2.0 + (nn - 0.5) * 0.45 * uv.y;
    float shape = (1.0 - uv.y) * (1.0 - smoothstep(0.2 + 0.55 * (1.0 - uv.y), 1.0, w));
    float f = smoothstep(0.1, 0.65, shape * (0.55 + 0.9 * nn) - uv.y * 0.2);
    vec3 col = mix(vec3(0.9, 0.16, 0.02), vec3(1.0, 0.66, 0.25), f);
    gl_FragColor = vec4(col * f * uI * 2.4, 1.0);
  }`,gm=new Ye,xm=new Wt,vm=new xi,Vb=new R(1,1,1),Wb=new R;function In(n,e,t,i,s=0,r=0,o=0){return vm.set(s,r,o,"YXZ"),xm.setFromEuler(vm),gm.compose(Wb.set(e,t,i),xm,Vb),n.applyMatrix4(gm),n}function qd(n,e){let t=n.attributes.position.count,i=new Float32Array(t*3);for(let s=0;s<t;s++)i[s*3]=e[0],i[s*3+1]=e[1],i[s*3+2]=e[2];return n.setAttribute("color",new Ke(i,3)),n}var et=(n,e,t)=>[Math.pow(n,2.2),Math.pow(e,2.2),Math.pow(t,2.2)];function ym(n,e,t,i,s){let r=[],o=[],a=[],l=[],c=e/2,h=(m,v,p)=>{let g=r.length/3;m.forEach((_,w)=>{r.push(_[0],_[1],_[2]),o.push(v[0],v[1],v[2]),a.push(p[w][0],p[w][1])});for(let _=1;_<m.length-1;_++)l.push(g,g+_,g+_+1)};h(n.map(([m,v])=>[m,v,c]),[0,0,1],n.map(([m,v])=>[m/zs,v/zs])),h([...n].reverse().map(([m,v])=>[m,v,-c]),[0,0,-1],[...n].reverse().map(([m,v])=>[m/zs,v/zs]));for(let m=0;m<n.length;m++){let v=n[m],p=n[(m+1)%n.length],g=p[0]-v[0],_=p[1]-v[1],w=Math.hypot(g,_),y=[_/w,-g/w,0];h([[v[0],v[1],c],[v[0],v[1],-c],[p[0],p[1],-c],[p[0],p[1],c]],y,[[0,0],[0,e/zs],[w/zs,e/zs],[w/zs,0]])}let d=new tt;d.setAttribute("position",new We(r,3)),d.setAttribute("normal",new We(o,3)),d.setAttribute("uv",new We(a,2)),d.setIndex(l);let u=r.length/3,f=new Float32Array(u*3);for(let m=0;m<u;m++)f[m*3]=t,f[m*3+1]=i,f[m*3+2]=s;return d.setAttribute("aWood",new Ke(f,3)),d}function _m(n,e,t){let i=[];for(let[s,r]of n){if(t<=s||e>=r){i.push([s,r]);continue}e>s&&i.push([s,e]),t<r&&i.push([t,r])}return i}var Hs=class{constructor(e){this.r=Li(e),this.wood=[],this.stone=[],this.paint=[]}board(e,t,i,s,r,o,a=0,l=0,c=0,h=null,d=this.wood){let u=this.r;d.push(In(go(e,t,i,u()*7,u()*7,h??.82+u()*.3),s,r,o,a,l,c))}rock(e,t,i,s,r,o,a=0){this.board(e,t,i,s,r,o,0,a,0,.78+this.r()*.3,this.stone)}box(e,t,i,s,r,o,a,l=0,c=0,h=0,d=this.paint){d.push(In(qd(new Ri(e,t,i),s),r,o,a,l,c,h))}cyl(e,t,i,s,r,o,a,l=0,c=0,h=0,d=10,u=this.paint){u.push(In(qd(new Ot(e,t,i,d),s),r,o,a,l,c,h))}torus(e,t,i,s,r,o,a=0,l=0,c=0,h=this.paint){h.push(In(qd(new yn(e,t,6,20),i),s,r,o,a,l,c))}};function cn(n,e,t=!0){if(!n.length)return null;let i=Sn(n);n.forEach(r=>r.dispose()),i.computeBoundingSphere();let s=new He(i,e);return s.castShadow=t,s.receiveShadow=!0,s}var Xh=class{constructor(e,t,i){this.scene=e,this.field=t,this.world=new Gt,this.world.position.set(_t.x,0,_t.z),this.world.rotation.y=_t.yaw;let s=-1e9,r=1e9;for(let a=-ke-Le-.3;a<=Ui+.2;a+=.35)for(let l=-Ee-Le-.3;l<=Ee+Le+.3;l+=.35){let c=this.toWorld(l,a),h=t.sample(c.x,c.z);s=Math.max(s,h),r=Math.min(r,h)}this.floorY=s+.32,this.lowY=r,this.world.position.y=this.floorY,Xa.uRoomY.value=this.floorY;let o=1e9;for(let a=Ui;a<=Ui+1.6;a+=.3){let l=this.toWorld(hn,a);o=Math.min(o,t.sample(l.x,l.z))}this.stepsN=Math.max(1,Math.ceil((this.floorY-o)/.19)),this.stepH=(this.floorY-o)/(this.stepsN+1e-4),this.stepsEnd=Ui+this.stepsN*.3,this.mat={wood:yh(i.woodA,i.woodN,"chalet-wood-v1",Xd),stone:yh(i.rockA,i.rockN,"chalet-stone-v1",Xd),paint:zb(),glassOut:new yt({color:725010,roughness:.08,metalness:.1,emissive:new we(0,0,0)}),glassIn:new tn({color:10137792}),glow:new tn({color:new we(2.2,1.2,.45)}),flame:new pt({uniforms:{uTime:ye.uTime,uI:{value:1},uSeed:{value:0}},vertexShader:Hb,fragmentShader:Gb,transparent:!0,blending:$i,depthWrite:!1,side:Jt})},this.inner=new Gt,this.world.add(this.inner),this._build(),this._buildInterior(),this._buildProps(),this._colliders(),e.add(this.world),this.doorOpen=!1,this.doorT=0,this.chestT=0,this.chestOpen=!1,this.fireOn=!0,this.fireI=0,this._rackSig="",this._kitSig=""}toWorld(e,t){return{x:_t.x+e*_t.cos+t*_t.sin,z:_t.z-e*_t.sin+t*_t.cos}}_build(){let e=new Hs(4242),t=()=>.78+e.r()*.28,i=[{a:Vt.x0,b:Vt.x1,y0:-1,y1:Vt.h},{a:-1.75,b:-.65,y0:.95,y1:1.9}],s=[{a:-2.1,b:-1,y0:.95,y1:1.85}],r=[{a:.65,b:1.65,y0:1.1,y1:1.85}];this.windows=[];let o=.2,a=(U,N)=>{for(let L=0;L<Ro-.005;L+=o){let H=Math.min(L+o,Ro),$=[[-Ee-Le,Ee+Le]];for(let j of N)L<j.y1-.01&&H>j.y0+.01&&($=_m($,j.a,j.b));for(let[j,re]of $)re-j>.03&&e.board(re-j,H-L+.014,Le,(j+re)/2,L+(H-L)/2,U,0,0,0,t())}for(let L=2.5;L<Pn-.02;L+=o){let H=Math.min(L+o,Pn),$=(Pn-L)/_r,j=(Pn-H)/_r,re=j>.01?[[-$,L],[$,L],[j,H],[-j,H]]:[[-$,L],[$,L],[0,H]];e.wood.push(In(ym(re,Le,e.r()*7,e.r()*7,t()),0,0,U))}e.board(2*(Ee+Le)+.06,.12,Le+.05,0,2.5,U,0,0,0,.6)},l=(U,N)=>{for(let L=0;L<Ro-.005;L+=o){let H=Math.min(L+o,Ro),$=[[-ke-Le,ke+Le]];for(let j of N)L<j.y1-.01&&H>j.y0+.01&&($=_m($,j.a,j.b));for(let[j,re]of $)re-j>.03&&e.board(re-j,H-L+.014,Le,U,L+(H-L)/2,(j+re)/2,0,Math.PI/2,0,t())}};a(ke+Le/2,i),a(-ke-Le/2,[]),l(-Ee-Le/2,s),l(Ee+Le/2,r);for(let U of[-1,1])for(let N of[-1,1])e.board(Ro+.02,.17,.17,U*(Ee+Le/2),Ro/2,N*(ke+Le/2),0,0,Math.PI/2,.62);let c=et(.16,.26,.2),h=et(.82,.78,.66),d=(U,N,L,H)=>{let $=L.b-L.a,j=L.y1-Math.max(0,L.y0),re=Math.max(0,L.y0)+j/2,K=(L.a+L.b)/2,J=(be,ae,Fe,je,Ae,Be)=>U?e.box(be,ae,Fe,c,je,Ae,Be):e.box(Fe,ae,be,c,Be,Ae,je),oe=Le+.07;J($+.16,.09,oe,K,L.y1+.045,N),H||J($+.2,.07,oe+.06,K,L.y0-.035,N),J(.08,j,oe,L.a-.04,re,N),J(.08,j,oe,L.b+.04,re,N),H||(J(.04,j,.06,K,re,N),J($,.04,.06,K,re+j*.1,N),this.windows.push({alongX:U,wc:N,c:K,cy:re,w:$,h:j}))};d(!0,ke+Le/2,i[0],!0),d(!0,ke+Le/2,i[1],!1),d(!1,-Ee-Le/2,s[0],!1),d(!1,Ee+Le/2,r[0],!1);let u=[],f=[];for(let U of this.windows){let N=Math.sign(U.wc),L=(H,$)=>{let j=new yi(U.w,U.h),re=H*.012;U.alongX?In(j,U.c,U.cy,U.wc+re,0,H>0?0:Math.PI,0):In(j,U.wc+re,U.cy,U.c,0,H>0?Math.PI/2:-Math.PI/2,0),$.push(j)};L(N,u),L(-N,f)}this.glassOut=new He(Sn(u),this.mat.glassOut),this.glassIn=new He(Sn(f),this.mat.glassIn),this.world.add(this.glassOut),this.inner.add(this.glassIn);for(let U=-ke-Le+.09;U<Ui-.02;U+=.175){let N=U<yr;e.board(2*(Ee+Le)+(N?0:.1),.05,.165,0,-.025,U,0,0,0,N?.72+e.r()*.2:.65+e.r()*.3)}for(let U=0;U<this.stepsN;U++){let N=-(U+1)*this.stepH,L=Ui+U*.3+.15;e.board(Bs,.05,.3,hn,N-.025,L,0,0,0,.7),e.board(Bs,this.stepH,.04,hn,N+this.stepH/2-.025,L-.13,0,0,0,.55)}for(let U of[-1,1]){let N=hn+U*(Bs/2+.03),L=this.stepsN*.3,H=this.stepsN*this.stepH,$=[[0,0],[0,-.25],[L,-H-.25],[L,-H]];e.wood.push(In(ym($,.06,e.r()*7,e.r()*7,.6),N,0,Ui,0,-Math.PI/2,0))}let m=this.floorY-this.lowY+.45,v=-m/2-.05;e.rock(2*(Ee+Le)+.16,m,.32,0,v,-ke-Le/2),e.rock(2*(Ee+Le)+.16,m,.32,0,v,ke+Le/2),e.rock(2*ke+.1,m,.32,-Ee-Le/2,v,0,Math.PI/2),e.rock(2*ke+.1,m,.32,Ee+Le/2,v,0,Math.PI/2);for(let U of[-Ee-Le/2,-.6,Ee+Le/2])e.rock(.3,m,.3,U,v,Ui-.15);e.board(2*(Ee+Le)+.1,.16,.08,0,-.13,Ui-.04,0,0,0,.6);for(let U of[-Ee-Le/2,Ee+Le/2])e.board(vr,.16,.08,U,-.13,yr+vr/2,0,Math.PI/2,0,.6);let p=Ui-.1;for(let U of[-Ee-.02,Ee+.02]){let N=$d(U)-.04;e.board(N,.13,.13,U,N/2,p,0,0,Math.PI/2,.66)}let g=(U,N,L)=>{e.board(N-U,.07,.09,(U+N)/2,.92,L,0,0,0,.7),e.board(N-U,.05,.06,(U+N)/2,.45,L,0,0,0,.7)},_=hn-Bs/2,w=hn+Bs/2;g(-Ee-.02,_,p),g(w,Ee+.02,p),e.board(.1,.95,.1,_,.47,p,0,0,0,.66),e.board(.1,.95,.1,w,.47,p,0,0,0,.66);for(let U of[-Ee-.02,Ee+.02])e.board(vr-.1,.07,.09,U,.92,yr+(vr-.1)/2,0,Math.PI/2,0,.7),e.board(vr-.1,.05,.06,U,.45,yr+(vr-.1)/2,0,Math.PI/2,0,.7);e.board(2*(Ee+.1),.14,.12,0,$d(Ee)-.1,p,0,0,0,.6);let y=-ke-Le-.38,E=Ui+.3,b=E-y,x=(y+E)/2,S=Ee+Le+.5,P=Math.atan(_r),C=S/Math.cos(P);for(let U of[-1,1]){let N=U*Math.sin(P),L=Math.cos(P),H=U*S/2,$=Pn-_r*S/2;e.board(C+.02,.07,b,H+N*.035,$+L*.035,x,0,0,-U*P,.42+e.r()*.06);for(let j=y+.15;j<E;j+=.42)e.board(C,.035,.05,H+N*.088,$+L*.088,j,0,0,-U*P,.36);e.board(b,.16,.04,U*(S+.01),$d(S)-.04,x,0,Math.PI/2,0,.5)}e.board(b+.04,.1,.22,0,Pn+.1,x,0,Math.PI/2,0,.34);for(let U of[y-.02,E+.02])for(let N of[-1,1])e.board(C+.06,.2,.04,N*S/2,Pn-_r*S/2+.02,U,0,0,-N*P,.55);let F=4.6+m;e.rock(.55,F,1.1,-Ee-Le-.3,F/2-m-.05,Bi.z,0),e.rock(.66,.12,1.2,-Ee-Le-.3,4.6,Bi.z,0),this.ext={wood:cn(e.wood,this.mat.wood),stone:cn(e.stone,this.mat.stone),paint:cn(e.paint,this.mat.paint)};for(let U of Object.values(this.ext))U&&this.world.add(U);let k=new Hs(77),B=Vt.x1-Vt.x0-.02,D=5;for(let U=0;U<D;U++)k.board(Vt.h-.02,B/D-.006,.05,(U+.5)*B/D,Vt.h/2,0,0,0,Math.PI/2,.72+k.r()*.2);for(let U of[.35,Vt.h-.35])k.board(B-.08,.12,.03,B/2,U,-.04,0,0,0,.6);let G=Math.hypot(B-.1,Vt.h-.7);k.board(G,.1,.03,B/2,Vt.h/2,-.04,0,0,Math.atan2(Vt.h-.7,B-.1),.6);let W=et(.08,.08,.08);k.box(.03,.14,.03,W,B-.1,1,.05),k.box(.03,.14,.03,W,B-.1,1,-.07);for(let U of[.35,Vt.h-.35])k.box(.32,.04,.012,W,.16,U,.032);this.door=new Gt,this.door.position.set(Vt.x0+.01,0,ke+Le/2);for(let U of[cn(k.wood,this.mat.wood),cn(k.paint,this.mat.paint)])U&&this.door.add(U);this.world.add(this.door)}_buildInterior(){let e=new Hs(9090),t=et(.09,.09,.1);for(let p of[-1.6,1.4])e.board(2*Ee,.16,.12,0,2.53,p,0,0,0,.6);e.board(2*ke,.14,.14,0,Pn-.12,0,0,Math.PI/2,0,.55);let i=Bi.x,s=Bi.z;e.rock(.6,.22,1.36,-Ee+.3,.11,s),e.rock(.5,.86,.22,-Ee+.25,.65,s-.56),e.rock(.5,.86,.22,-Ee+.25,.65,s+.56),e.rock(.12,.9,.9,-Ee+.06,.65,s),e.rock(.52,.3,1.36,-Ee+.26,1.23,s),e.board(1.5,.1,.24,-Ee+.4,1.42,s,0,Math.PI/2,0,.5),e.rock(.36,1.05,.9,-Ee+.18,1.95,s),e.cyl(.055,.055,.55,et(.2,.13,.08),i-.02,.29,s-.08,Math.PI/2,.3,0),e.cyl(.05,.05,.5,et(.18,.11,.07),i+.03,.29,s+.1,Math.PI/2,-.4,0),e.cyl(.045,.045,.45,et(.22,.14,.09),i,.37,s,Math.PI/2,1.2,0),e.box(.04,.32,.04,t,-Ee+.6,.38,s+.75);for(let p=0;p<7;p++)e.cyl(.06,.06,.42,et(.32+e.r()*.1,.22,.14),-Ee+.25+p%3*.13,.06+Math.floor(p/3)*.11,s+1.05,0,0,Math.PI/2,7);let r=2,o=-1.97;for(let[p,g]of[[1.52,-2.95],[2.47,-2.95],[1.52,-.98],[2.47,-.98]])e.board(.42,.07,.07,p,.21,g,0,0,Math.PI/2,.6);e.board(2,.14,.05,1.52,.3,o,0,Math.PI/2,0,.62),e.board(2,.14,.05,2.47,.3,o,0,Math.PI/2,0,.62),e.board(.98,.7,.05,r,.6,-2.96,0,0,0,.62),e.board(.98,.3,.05,r,.4,-.97,0,0,0,.62),e.box(.92,.16,1.92,et(.82,.8,.74),r,.43,o),e.box(.98,.05,1.3,et(.5,.1,.08),r,.535,o+.33);for(let p of[-1.5,-1.2,-.85])e.box(.99,.052,.07,et(.15,.2,.12),r,.537,o+p+1.6);e.box(.98,.18,.05,et(.5,.1,.08),r,.44,-1),e.box(.6,.1,.3,et(.88,.86,.82),r,.56,-2.72),e.board(.4,.4,.4,2.25,.2,-.62,0,0,0,.7),e.cyl(.07,.08,.04,t,2.25,.42,-.62),e.cyl(.04,.04,.02,t,2.25,.62,-.62),e.torus(.05,.006,t,2.25,.67,-.62);for(let p of[0,1,2,3])e.box(.008,.18,.008,t,2.25+Math.cos(p*1.57+.78)*.065,.53,-.62+Math.sin(p*1.57+.78)*.065);let a=In(new Ot(.045,.05,.15,10),2.25,.52,-.62);this.lantern=new He(a,this.mat.glow),this.inner.add(this.lantern);let l=.15,c=-2.72;e.board(1,.42,.5,l,.21,c,0,0,0,.55);for(let p of[-.38,.38])e.box(.05,.43,.51,t,l+p,.215,c);e.box(.08,.1,.02,et(.6,.5,.25),l,.36,c+.255),e.board(1.7,.08,.1,-1.45,1.5,-ke+.05,0,0,0,.55),e.board(1.7,.06,.24,-1.45,.04,-ke+.14,0,0,0,.55);for(let p of[-2.25,-.65])e.board(1.5,.06,.06,p,.78,-ke+.04,0,0,Math.PI/2,.5);e.box(1.68,.02,.02,t,-1.45,1.555,-ke+.1);let h=2.15,d=1.15;e.board(1.75,.07,.68,h,.88,d,0,Math.PI/2,0,.62);for(let[p,g]of[[1.86,.35],[2.44,.35],[1.86,1.95],[2.44,1.95]])e.board(.85,.07,.07,p,.425,g,0,0,Math.PI/2,.55);e.board(1.6,.04,.6,h,.25,d,0,Math.PI/2,0,.6),e.box(.14,.12,.2,t,1.9,.98,.6),e.box(.04,.04,.26,t,1.82,.98,.6),e.board(.03,.9,1.4,Ee-.02,1.5,d,0,0,0,.5);for(let p=0;p<5;p++)e.box(.02,.22+p%2*.08,.03,t,Ee-.06,1.55,.62+p*.26);[et(.75,.2,.12),et(.2,.42,.6),et(.85,.7,.2),et(.25,.5,.3)].forEach((p,g)=>e.box(.18,.06,.26,p,2.25,.95+g%2*.065,1.25+Math.floor(g/2)*.3));for(let p=0;p<3;p++)e.cyl(.04,.04,.05,[et(.7,.75,.8),et(.3,.6,.8),et(.9,.5,.2)][p],2,.945,1.45+p*.12,0,0,0,12);e.board(.34,.04,.34,1.45,.5,1.25,0,0,0,.6);for(let[p,g]of[[1.33,1.13],[1.57,1.13],[1.33,1.37],[1.57,1.37]])e.board(.48,.04,.04,p,.24,g,0,0,Math.PI/2,.55);e.box(1.8,.012,1.3,et(.3,.08,.06),.1,.007,.2),e.box(1.6,.014,1.1,et(.55,.36,.18),.1,.008,.2),e.box(1.3,.016,.8,et(.3,.08,.06),.1,.009,.2),e.board(.8,.09,.03,-.15,1.78,ke-.02,0,0,0,.55);for(let p of[-.35,.05])e.box(.02,.02,.09,t,p,1.76,ke-.07);this.int={wood:cn(e.wood,this.mat.wood,!1),stone:cn(e.stone,this.mat.stone,!1),paint:cn(e.paint,this.mat.paint,!1)};for(let p of Object.values(this.int))p&&this.inner.add(p);let f=new Hs(31);f.board(1.02,.08,.52,0,.04,.26,0,0,0,.5);for(let p of[-.38,.38])f.box(.05,.085,.53,t,p,.04,.26);this.lid=new Gt,this.lid.position.set(l,.42,c-.25);for(let p of[cn(f.wood,this.mat.wood,!1),cn(f.paint,this.mat.paint,!1)])p&&this.lid.add(p);this.inner.add(this.lid);let m=[];for(let p=0;p<3;p++)m.push(In(new yi(.5,.55),i,.56,s,0,p*Math.PI/3+.3,0));this.flames=new He(Sn(m),this.mat.flame),this.flames.renderOrder=3,this.inner.add(this.flames);let v=In(new yi(.5,.7),i,.3,s,-Math.PI/2,0,0);this.embers=new He(v,new tn({color:new we(1.6,.35,.05)})),this.inner.add(this.embers)}_buildProps(){let e=l=>{let c=new Hs(5);l(c);let h=cn(c.paint,this.mat.paint,!1);return this.inner.add(h),h},t=et(.86,.66,.1),i=et(.12,.17,.3),s=et(.2,.24,.14),r=et(.08,.16,.09),o=et(.32,.2,.12),a=(l,c,h)=>{l.box(.44,.62,.12,h,c,1.4,ke-.1),l.box(.12,.55,.1,h,c-.25,1.43,ke-.1,0,0,.12),l.box(.12,.55,.1,h,c+.25,1.43,ke-.1,0,0,-.12),l.box(.2,.12,.08,h,c,1.72,ke-.09)};this.props={veste:e(l=>a(l,-.35,t)),polaire:e(l=>a(l,.05,i)),waders:e(l=>{let h=-Ee+.08;l.box(.08,.5,.42,s,h,1.6,2.25);for(let d of[-.11,.11])l.box(.09,.85,.17,s,h,.95,2.25+d);for(let d of[-.11,.11])l.box(.12,.12,.24,r,h+.04,.48,2.25+d);l.box(.02,.4,.03,s,h,2,2.25-.15,.3),l.box(.02,.4,.03,s,h,2,2.25+.15,-.3)}),bottes:e(l=>{for(let c of[-.16,.02])l.box(.12,.08,.27,r,c,.04,2.62),l.box(.12,.36,.13,r,c,.26,2.55)}),chaussures:e(l=>{for(let c of[-.6,-.44])l.box(.11,.09,.26,o,c,.045,2.66),l.box(.11,.06,.12,o,c,.11,2.6)}),gants:e(l=>{l.box(.1,.025,.16,et(.15,.15,.15),2.3,.935,.7),l.box(.1,.025,.16,et(.15,.15,.15),2.18,.935,.78,0,.4,0)}),frontale:e(l=>{l.torus(.08,.012,et(.1,.1,.12),2.2,.935,1.95,Math.PI/2),l.box(.06,.04,.04,et(.75,.12,.08),2.2,.945,1.87)}),epuisette:e(l=>{let c=-Ee+.25,h=ke-.22,d=.18;l.cyl(.018,.018,1.7,et(.12,.12,.12),c,.85,h,-d*.6,0,d,8),l.torus(.24,.012,et(.12,.12,.12),c-Math.sin(d)*1.85,1.85,h-.2,.2,0,1.4),l.cyl(.23,.03,.42,et(.1,.18,.12),c-Math.sin(d)*1.85+.2,1.84,h-.2,0,0,1.4+Math.PI/2,10)}),bourriche:e(l=>{l.cyl(.18,.18,.5,et(.08,.17,.11),-Ee+.65,.25,ke-.28,0,0,0,12);for(let c of[.04,.25,.46])l.torus(.185,.012,et(.3,.3,.3),-Ee+.65,c,ke-.28,Math.PI/2)})},this.rods=null}_colliders(){let e=[],t=(a,l,c,h)=>e.push({x0:a,x1:l,z0:c,z1:h}),i=Le/2+.03;t(-Ee-Le,Vt.x0,ke-.03,ke+Le+.03),t(Vt.x1,Ee+Le,ke-.03,ke+Le+.03),t(-Ee-Le,Ee+Le,-ke-Le-.03,-ke+.03),t(-Ee-Le-.03,-Ee+.03,-ke-Le,ke+Le),t(Ee-.03,Ee+Le+.03,-ke-Le,ke+Le),t(-Ee-Le-.6,-Ee-Le,Bi.z-.55,Bi.z+.55),t(-Ee,-Ee+.58,Bi.z-.68,Bi.z+.68),t(-Ee,-Ee+.45,Bi.z+.72,Bi.z+1.3),t(1.48,Ee,-ke,-.94),t(2.05,Ee,-.82,-.42),t(-.35,.65,-ke,-2.47),t(-2.25,-.65,-ke,-2.78),t(1.82,Ee,.3,2);let s=Ui-.1,r=hn-Bs/2,o=hn+Bs/2;t(-Ee-.1,r+.05,s-.06,s+.06),t(o-.05,Ee+.1,s-.06,s+.06),t(-Ee-.1,-Ee+.06,yr,s),t(Ee-.06,Ee+.1,yr,s),this.boxes=e.map(a=>this._worldBox(a)),this.doorClosedBox=this._worldBox({x0:Vt.x0,x1:Vt.x1,z0:ke-.03,z1:ke+Le+.03}),this.doorOpenBox=this._worldBox({x0:Vt.x0-.03,x1:Vt.x0+.09,z0:ke-.95,z1:ke})}_worldBox(e){let t=(e.x0+e.x1)/2,i=(e.z0+e.z1)/2,s=this.toWorld(t,i);return{box:!0,x:s.x,z:s.z,c:_t.cos,s:_t.sin,hx:(e.x1-e.x0)/2,hz:(e.z1-e.z0)/2}}colliders(e,t,i){if(!(Math.hypot(e-_t.x,t-_t.z)>12)){for(let s of this.boxes)i.push(s);i.push(this.doorT<.5?this.doorClosedBox:this.doorOpenBox)}}ground(e,t){let i=Is(e,t);if(Math.abs(i.x)<=Ee+Le+.04&&i.z>=-ke-Le-.02&&i.z<=Ui)return this.floorY;if(i.z>Ui&&i.z<this.stepsEnd&&Math.abs(i.x-hn)<Bs/2){let s=Math.floor((i.z-Ui)/.3);return this.floorY-(s+1)*this.stepH}return null}local(e,t){return Is(e,t)}inside(e,t){let i=Is(e,t);return Math.abs(i.x)<Ee&&i.z>-ke&&i.z<ke}atHome(e,t){let i=Is(e,t);return Math.abs(i.x)<Ee+3&&i.z>-ke-3&&i.z<this.stepsEnd+3}fireNear(e,t){if(!this.fireOn||!this.inside(e,t))return 0;let i=Is(e,t);return Math.max(0,1-Math.hypot(i.x-Bi.x,i.z-Bi.z)/2.6)}benchSpot(){let e=this.toWorld(1.25,1.15),t=this.toWorld(2.2,1.15);return{x:e.x,z:e.z,y:this.floorY,yaw:Math.atan2(-(t.x-e.x),-(t.z-e.z))}}doorSpot(){let e=this.toWorld(hn,this.stepsEnd+1.2),t=this.toWorld(hn,ke);return{x:e.x,z:e.z,yaw:Math.atan2(-(t.x-e.x),-(t.z-e.z))}}target(e,t){if(Math.hypot(e.x-_t.x,e.z-_t.z)>9)return null;let i=this.inside(e.x,e.z),s=-Math.sin(t),r=-Math.cos(t),o=null,a=-1e9;for(let l of Bb){if(!l.any&&!i)continue;let c=this.toWorld(l.x,l.z),h=c.x-e.x,d=c.z-e.z,u=Math.hypot(h,d);if(u>l.r)continue;let f=u<.35?1:(h*s+d*r)/u;if(f<.45)continue;let m=f*1.2-u*.35;m>a&&(a=m,o=l)}return o?{id:o.id,...this.label(o.id)}:null}label(e){switch(e){case"door":return this.doorOpen?{text:"Fermer la porte",verb:"Fermer"}:{text:"Ouvrir la porte",verb:"Ouvrir"};case"rack":return{text:"Porte-cannes : choisir une canne",verb:"Cannes"};case"chest":return{text:"Coffre : v\xEAtements et mat\xE9riel",verb:"Coffre"};case"bed":return{text:"Dormir",verb:"Dormir"};default:return{text:"\xC9tabli : monter tes cannes",verb:"\xC9tabli"}}}toggleDoor(e){if(this.doorOpen&&e){let t=Is(e.x,e.z);if(t.x>Vt.x0-.45&&t.x<Vt.x1+.3&&t.z>ke-1.3&&t.z<ke+Le+.45)return!1}return this.doorOpen=!this.doorOpen,!0}setRack(e,t,i){let s=e.map((o,a)=>o.off.includes("rod")||i&&a===t?"-":o.rig.rod+(o.off.includes("reel")?"":"+")).join("|");if(s===this._rackSig)return;this._rackSig=s,this.rods&&(this.inner.remove(this.rods),this.rods.geometry.dispose(),this.rods=null);let r=new Hs(3);s.split("|").forEach((o,a)=>{if(o==="-")return;let l=o.replace("+",""),c=Tn[l],h=c?c.color:[.3,.3,.3],d=-1.95+a*.5,u=-ke+.17,f=-ke+.1,m=2.25,v=Math.atan2(u-f,m),p=g=>[d,g,u-(u-f)*g/m];r.cyl(.004,.012,m-.45,h,...p(.45+(m-.45)/2),v,0,0,7),r.cyl(.017,.016,.45,et(.62,.48,.32),...p(.24),v,0,0,8);for(let g=1;g<6;g++)r.torus(.012-g*.0012,.002,et(.7,.7,.7),...p(.7+g*.28),v+Math.PI/2,0,0);if(o.endsWith("+")){let[g,_,w]=p(.6);r.box(.022,.07,.03,et(.12,.12,.13),g,_,w+.03),r.cyl(.035,.035,.04,et(.25,.25,.27),g,_,w+.07,Math.PI/2,0,0,12),r.cyl(.028,.028,.045,et(.6,.62,.65),g,_,w+.075,Math.PI/2,0,0,12)}}),this.rods=cn(r.paint,this.mat.paint,!1),this.rods&&this.inner.add(this.rods)}setKit(e){let t=JSON.stringify(e);if(t===this._kitSig)return;this._kitSig=t;let i=this.props;for(let s of["veste","polaire","gants","frontale"])i[s].visible=!e.wear.includes(s);for(let s of["epuisette","bourriche"])i[s].visible=!e.carry.includes(s);i.bottes.visible=e.feet!=="bottes",i.waders.visible=e.feet!=="waders",i.chaussures.visible=e.feet!=="chaussures"}update(e,t){let i=Math.hypot(t.cam.x-_t.x,t.cam.z-_t.z);this.inner.visible=i<45;let s=1-Math.exp(-e*6);this.doorT+=((this.doorOpen?1:0)-this.doorT)*s,this.door.rotation.y=this.doorT*1.72,this.chestT+=((this.chestOpen?1:0)-this.chestT)*s,this.lid.rotation.x=-this.chestT*1.15,this.fireOn=t.fire,this.fireI+=((this.fireOn?1:0)-this.fireI)*(1-Math.exp(-e*1.5));let r=t.time,o=1+.16*Math.sin(r*13.1)+.1*Math.sin(r*7.3+1.2)+.07*Math.sin(r*23.7+.4),a=this.fireI*o,l=this.toWorld(Bi.x+.15,Bi.z);Xa.uFire.value.set(l.x,this.floorY+.55,l.z,a*1.25),this.flames.visible=this.inner.visible&&this.fireI>.05,this.mat.flame.uniforms.uI.value=this.fireI*(.9+.1*o),this.embers.material.color.setRGB(1.6,.35,.05).multiplyScalar(.25+.75*this.fireI*o);let c=t.night;this.mat.glassOut.emissive.setRGB(1,.45,.15).multiplyScalar(c*(.25+1.2*a)),this.mat.glassIn.color.copy(t.sky).multiplyScalar(1*(1-c)+.04),Xa.uRoomAmb.value=.34+.5*(1-c)+this.doorT*.12*(1-c),this.mat.glow.color.setRGB(2.4,1.3,.5).multiplyScalar(.15+.85*c);let h=this.toWorld(2.25,-.62);Xa.uLant.value.set(h.x,this.floorY+.55,h.z,.6*c)}};var Yh=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),un=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,Ya={chaussures:un('<path d="M3 16h7.5l3 1.6H21V20H3z"/><path d="M5 16v-5h4.5v5"/>'),bottes:un('<path d="M8 3h5.5v11.5L20 16.5V20H8z"/><path d="M8 7h5.5"/>'),waders:un('<path d="M7 3h10v7l-1 11h-3l-1-8-1 8H8L7 10z"/><path d="M7 7h10"/>'),veste:un('<path d="M8 4l4 2 4-2 4 4-3 3v9H7v-9L4 8z"/><path d="M12 6v14"/>'),polaire:un('<path d="M8 4h8l4 4-3 3v9H7v-9L4 8z"/><path d="M10 4l2 4 2-4"/>'),gants:un('<path d="M8 21v-6l-2.4-4 1.6-1.2L9 12V5.5h2V11V4.5h2V11V5.5h2V13l-1 8z"/>'),frontale:un('<path d="M4 13a8 8 0 0 1 16 0"/><rect x="9" y="10.5" width="6" height="5" rx="1.5"/><path d="M12 18.5V21M8.5 17.5l-1.8 1.8M15.5 17.5l1.8 1.8"/>'),epuisette:un('<circle cx="15" cy="8" r="5"/><path d="M11.5 11.5 3 20"/><path d="M12.5 4.5l5 7M11 9l7-3"/>'),bourriche:un('<ellipse cx="12" cy="5" rx="6" ry="2"/><path d="M6 5v13c0 1.1 2.7 2 6 2s6-.9 6-2V5"/><path d="M6 11.5c0 1.1 2.7 2 6 2s6-.9 6-2"/>'),box:un('<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M3 12h18M10 7V5h4v2"/>'),sun:un('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),moon:un('<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>')},Yd=n=>{let e=Math.floor(n),t=Math.floor((n-e)*60);return`${e} h ${String(t).padStart(2,"0")}`},$b=[{h:6,name:"L'aube",note:"l'heure o\xF9 tout se r\xE9veille",icon:"sun"},{h:9,name:"Le matin",note:"il fait d\xE9j\xE0 doux",icon:"sun"},{h:14,name:"L'apr\xE8s-midi",note:"le plus chaud de la journ\xE9e",icon:"sun"},{h:19,name:"Le soir",note:"le coup du soir, puis la nuit",icon:"moon"}],Kh=class{constructor(e){Object.assign(this,e),this.mode="chest",this.root.addEventListener("click",t=>this._click(t))}render(){let e=this.root.querySelector(":focus"),t=e&&e.dataset?e.dataset.id||e.dataset.sleep||e.dataset.act:null;if(this.title.textContent=this.mode==="bed"?"Dormir":"Coffre du chalet",this.root.innerHTML=this.mode==="bed"?this._bed():this._chest(),t){let i=this.root.querySelector(`[data-id="${t}"], [data-sleep="${t}"], [data-act="${t}"]`);i&&!i.disabled&&i.focus()}}_opt(e,t,i,s,r,o,a,l=!1){return`<button class="kopt${r?" on":""}" data-list="${e}" data-id="${t}" aria-pressed="${r}" ${l?"disabled":""}><span class="kic">${o}</span><span class="ktx"><b>${Yh(i)}</b><small>${Yh(s)}</small></span><span class="ktag">${Yh(a)}</span></button>`}_chest(){let e=this.progress,t=e.kit,i=e.level,s=this.getHour(),r=Ao(s),o=Nh(t),a=this.warmth.cold,l=a>.75?"Tu grelottes : r\xE9chauffe-toi pr\xE8s du feu.":a>.35?"Tu as froid : la canne tremble un peu.":r<o?"Ta tenue est trop l\xE9g\xE8re pour cette heure-ci.":"Tu es bien.",c=`<div class="kit">
      <div class="kwx"><span class="kt">${kh(r)}</span><span><b>${Yd(s)}</b> \xB7 ta tenue te garde au chaud jusqu'\xE0 <b>${kh(o)}</b>.<br>${l}</span></div>
      <div class="kcols"><div class="kcol">`;c+=`<section class="ksec"><h4>Aux pieds</h4><div class="kopts">${Object.values(So).map(m=>this._opt("feet",m.id,m.name,m.desc,t.feet===m.id,Ya[m.id],t.feet===m.id?"Aux pieds":"Au chalet")).join("")}</div></section>`,c+=`<section class="ksec"><h4>V\xEAtements</h4><div class="kopts">${Object.values(Fh).map(m=>{let v=t.wear.includes(m.id);return this._opt("wear",m.id,m.name,m.desc+(m.warm?` (+${m.warm} \xB0C)`:""),v,Ya[m.id],v?"Port\xE9":"Au chalet")}).join("")}</div></section></div><div class="kcol">`;let h=e.d.keepnet,d="";if(h.length){let m=h.reduce((p,g)=>p+g.kg,0),v=h.slice(0,6).map(p=>`${Yh(xo[p.id].name)} ${ar(p.kg)}`).join(", ");d=`<div class="knet"><p><b>Dans la bourriche : ${h.length} poisson${h.length>1?"s":""}</b> (${ar(m)})<br><small>${v}${h.length>6?"\u2026":""}</small></p><button class="primary" data-act="release">Tout rel\xE2cher</button></div>`}c+=`<section class="ksec"><h4>\xC0 emporter</h4><div class="kopts">${Object.values(Od).map(m=>{let v=t.carry.includes(m.id);return this._opt("carry",m.id,m.name,m.desc,v,Ya[m.id],v?"Emport\xE9":"Au chalet")}).join("")}</div>${d}</section>`;let u=t.boxes.length,f=u>=Eo;return c+=`<section class="ksec kvest"><h4>Gilet <span class="kcount${f?" full":""}">${u}/${Eo} places</span></h4>
      <p class="khelp">Au bord de l'eau, tu ne montes que ce qui est dans ton gilet. Canne, moulinet et fil se changent ici, \xE0 l'\xE9tabli.</p>
      <div class="kopts kboxes">${Object.values(gr).map(m=>{let v=t.boxes.includes(m.id),p=i<m.level,g=v?"Pris":p?`Niv. ${m.level}`:f?"Gilet plein":"Au chalet";return this._opt("boxes",m.id,m.short,m.name,v,Ya.box,g,!v&&(p||f))}).join("")}</div></section>`,c+="</div></div></div>",c}_bed(){let e=this.getHour();return`<div class="kit ksleep">
      <p class="khelp">Il est <b>${Yd(e)}</b>. Une bonne nuit te r\xE9chauffe compl\xE8tement. Dormir jusqu'\xE0 :</p>
      <div class="kopts">${$b.map(t=>`<button class="kopt" data-sleep="${t.h}"><span class="kic">${Ya[t.icon]}</span><span class="ktx"><b>${t.name}</b><small>${Yd(t.h)} \xB7 ${t.note} (${kh(Ao(t.h))})</small></span></button>`).join("")}</div>
    </div>`}_click(e){let t=e.target.closest("button");if(!t||t.disabled||!this.root.contains(t))return;if(t.dataset.sleep){this.onSleep(parseFloat(t.dataset.sleep));return}if(t.dataset.act==="release"){this.onRelease(),this.render();return}let i=t.dataset.list,s=t.dataset.id;if(!i)return;let r=this.progress;i==="feet"?r.setFeet(s):r.toggleKit(i,s),this.onChange(r.kit,i,s),this.render()}};var nt=n=>document.getElementById(n),ie={menu:nt("menu"),bar:nt("bar"),status:nt("status"),play:nt("play"),title:nt("menuTitle"),hud:nt("hud"),hour:nt("hour"),hourVal:nt("hourVal"),fps:nt("fps"),sound:nt("sound"),photo:nt("photo"),full:nt("full"),pause:nt("pauseBtn"),hint:nt("hint"),touch:nt("touch"),knob:nt("knob"),joy:nt("joy"),run:nt("runBtn"),jump:nt("jumpBtn"),quality:nt("quality"),err:nt("err"),journalBtn:nt("journalBtn"),bagBtn:nt("bagBtn"),rodBtn:nt("rodBtn"),actBtn:nt("actBtn"),reelBtn:nt("reelBtn"),card:nt("card"),photoExit:nt("photoExit"),tutoReplay:nt("tutoReplay"),resetAll:nt("resetAll"),journal:nt("journal"),bag:nt("bag"),bbody:nt("bbody"),timeBox:nt("timeBox"),fade:nt("fade"),fullMenu:nt("fullMenu"),soundMenu:nt("soundMenu"),kit:nt("kit"),kbody:nt("kbody"),useBtn:nt("useBtn")},$n=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;document.body.classList.toggle("touch",$n);dt.applyBodyClass();function wm(n){console.error(n),ie.err.textContent="Impossible de lancer la 3D sur cet appareil : "+(n&&n.message?n.message:n),ie.err.hidden=!1}var Oi;try{Oi=new th({canvas:nt("c"),antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(n){throw wm(n),n}Oi.toneMapping=tr;Oi.shadowMap.enabled=!0;Oi.shadowMap.type=Qs;Oi.setClearColor(0);var ii=new Zs;ii.environmentIntensity=.8;var Kt=new gi(68,innerWidth/innerHeight,.06,5e3);ii.add(Kt);var M={qname:null,q:null,field:null,tex:null,forestTex:null,treeList:null,terrain:null,grass:[],forest:null,rocks:null,pollen:null,lake:null,sky:null,sunVis:null,composer:null,bloom:null,finalPass:null,player:null,audio:new vh,started:!1,paused:!0,photo:!1,dyn:1,envDirty:!1,envTimer:0,exposure:.5,time:0,baseFov:68,maxDt:.05,fishing:null,hud:null,progress:null,tuto:null,dock:null};function br(n,e){ie.bar.style.width=Math.round(n*100)+"%",e&&(ie.status.textContent=e)}var Ka=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function qb(){br(.02,"Sculpture du relief\u2026"),await Ka();let n=new ch;await n.generate(e=>br(.02+e*.5)),M.field=n,ye.uHeight.value=n.texture(),br(.55,"Peinture des textures\u2026"),await Ka(),M.tex=new uh(Oi).bakeAll(),ye.uMacro.value=M.tex.macro,br(.68,"Plantation de la for\xEAt\u2026"),await Ka(),M.forestTex=M0(n),M.treeList=S0(n),br(.8,"Lever du soleil\u2026"),await Ka(),M.sky=new gh(Oi,ii),M.sunVis=new hh(Oi,ye.uHeight.value),M.terrainMat=_0(M.tex,M.forestTex),M.lake=new ph(M.tex.waterN),ii.add(M.lake),ii.add(I0()),M.dock=F0(n,M.tex),ii.add(M.dock),M.chalet=new Xh(ii,n,M.tex),M.player=new xh(Kt,n,Oi.domElement),M.player.yaw=Math.atan2(-(Ii.x-Tt.x),-(Ii.z-Tt.z))+.05,M.player.getColliders=(e,t,i)=>{M.forest&&M.forest.colliders(e,t,i),M.rocks&&M.rocks.colliders(e,t,i),M.chalet.colliders(e,t,i)},M.player.extraGround=(e,t)=>M.chalet.ground(e,t),M.player.onDeep=eM,M.player.onStep=(e,t,i)=>M.audio.step(e,t,i),M.player.onLateLock=()=>{ds()&&(M.relock=!0)},M.player.onUnlock=()=>{!M.paused&&!ds()&&Mr()},M.player.bindTouch(ie.touch,ie.knob,ie.joy),M.progress=new zh,M.hud=new Oh($n),M.fishing=new Uh({scene:ii,camera:Kt,player:M.player,field:n,audio:M.audio,progress:M.progress,sky:M.sky}),M.tuto=new qh({fishing:M.fishing,player:M.player,progress:M.progress,camera:Kt,isTouch:$n,audio:M.audio,getHour:()=>parseFloat(ie.hour.value),toast:e=>M.hud.toast(e,"gift",3.5),travel:jb}),M.fishing.noRodHere=()=>M.chalet.inside(M.player.pos.x,M.player.pos.z)?"Pas de canne d\xE9ploy\xE9e dans le chalet : sors d'abord.":null,M.warmth=new Lh,M.kit=new Kh({root:ie.kbody,title:ie.kit.querySelector("h2"),progress:M.progress,warmth:M.warmth,getHour:()=>parseFloat(ie.hour.value),onChange:(e,t)=>{tf(),M.audio.rustle(),(t==="feet"||t==="wear")&&M.hud.temp(Ao(parseFloat(ie.hour.value)),M.warmth.cold)},onSleep:Rm,onRelease:Cm}),M.workshop=new $h({root:ie.bbody,title:ie.bag.querySelector("h2"),fishing:M.fishing,progress:M.progress,isTouch:$n,place:{home:()=>M.chalet.atHome(M.player.pos.x,M.player.pos.z),go:Pm},onEvent:(e,t)=>{e==="guide"&&(M.hud.level(M.progress),Qh()),M.tuto.event(e,t)}}),M.fishing.on(Zb),M.player.onJump=()=>M.tuto.event("jump"),M.hud.level(M.progress),M.hud.bait(M.fishing.rig,M.progress.d.vifs,M.progress.missing()),Qh(),tf(),Io(parseFloat(ie.hour.value)),br(.9,"Mise en place\u2026"),await Ka(),nf(Yb()),M.player.update(0),Xb(),br(1,""),ie.status.textContent="",ie.menu.classList.add("ready"),ie.play.disabled=!1,ie.play.focus()}function Xb(){let n=Ch(an[0]);n.frustumCulled=!1,n.position.set(Kt.position.x,M.field.sample(Kt.position.x,Kt.position.z)-25,Kt.position.z),ii.add(n);try{M.composer.render(0)}catch{}ii.remove(n),n.material.dispose(),an.forEach((e,t)=>setTimeout(()=>nm(e),400+t*120))}function Yb(){let n=null;try{n=localStorage.getItem("lac-qualite")}catch{}return _d[n]?n:f0()}function nf(n){let e=_d[n];M.qname=n,M.q=e;try{localStorage.setItem("lac-qualite",n)}catch{}for(let s of ie.quality.querySelectorAll("button"))s.setAttribute("aria-pressed",s.dataset.q===n?"true":"false");M.terrain&&(ii.remove(M.terrain),M.terrain.geometry.dispose()),M.terrain=new He(y0(M.field,e.terrainSeg),M.terrainMat),M.terrain.receiveShadow=!0,ii.add(M.terrain);for(let s of M.grass)ii.remove(s),s.geometry.dispose(),s.material.dispose();M.grass=[Td(e.grassNear,M.forestTex)],e.grassFar&&M.grass.push(Td(e.grassFar,M.forestTex)),M.grass.forEach(s=>ii.add(s)),M.forest&&M.forest.dispose(),M.forest=new dh(ii,M.treeList,M.tex,e),M.forest.update(M.player.pos,!0),M.rocks&&M.rocks.dispose(),M.rocks=new fh(ii,M.field,M.tex,e.rocks),M.pollen&&(ii.remove(M.pollen),M.pollen.geometry.dispose(),M.pollen.material.dispose()),M.pollen=P0(e.particles),ii.add(M.pollen),M.pollen.renderOrder=2,M.lake.hidden=[...M.grass,M.pollen,M.sky.stars,...M.fishing.fx.hiddenInReflection];let t=M.sky.sun;t.shadow.mapSize.set(e.shadow,e.shadow),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null),M.composer&&(M.composer.renderTarget1.dispose(),M.composer.renderTarget2.dispose());let i=new It(4,4,{type:kt,samples:e.msaa});M.composer=new rh(Oi,i),M.composer.addPass(new oh(ii,Kt)),M.bloom=null,e.bloom&&(M.bloom=new uo(new _e(256,256),.14,.22,1.6),Kb(M.bloom),M.composer.addPass(M.bloom)),M.composer.addPass(new ah),M.finalPass=new ho({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 d = vUv - 0.5;
        c.rgb *= 1.0 - dot(d, d) * 0.6;
        float n = fract(sin(dot(vUv * 913.7 + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
        c.rgb += (n - 0.5) * 0.014;
        gl_FragColor = c;
      }`}),M.composer.addPass(M.finalPass),Jh(),M.forest.update(M.player.pos,!0)}function Kb(n){let e=n.highPassUniforms;e.smoothWidth.value=1.2,e.uExposure={value:1},e.uMaxL={value:1.5},n.materialHighPassFilter.fragmentShader=`
    uniform sampler2D tDiffuse; uniform float luminosityThreshold; uniform float smoothWidth;
    uniform float uExposure; uniform float uMaxL;
    varying vec2 vUv;
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec3 c = min(texture2D(tDiffuse, vUv).rgb, vec3(6.0e4)) * uExposure;
      vec3 o = c * smoothstep(luminosityThreshold, luminosityThreshold + smoothWidth, lum(c));
      o *= min(1.0, uMaxL / max(lum(o), 1e-4));
      gl_FragColor = vec4(o / max(uExposure, 1e-4), 1.0);
    }`,n.materialHighPassFilter.needsUpdate=!0}function Jh(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,M.q?M.q.pixelRatio:1)*M.dyn;Kt.aspect=n/e,M.baseFov=n/e<.8?78:68,Kt.fov=M.baseFov,Kt.updateProjectionMatrix(),M.fishing&&M.fishing.fx.setPixelScale(3.1*e*t/720),Oi.setPixelRatio(t),M.sky&&M.sky.setPixelRatio(t),Oi.setSize(n,e,!1),M.composer&&(M.composer.setPixelRatio(t),M.composer.setSize(n,e)),M.lake&&M.q&&M.lake.setSize(n*t,e*t,M.q.water)}addEventListener("resize",Jh);function Io(n){M.sky.setHour(n),ye.uSunVis.value=M.sunVis.bake(M.sky.dir),M.envDirty=!0,M.envTimer=.3;let e=Math.floor(n),t=Math.floor((n-e)*60);ie.hourVal.textContent=$n?`${e}h${String(t).padStart(2,"0")}`:`${e} h ${String(t).padStart(2,"0")}`,M.audio.day=rt.smoothstep(M.sky.dir.y,-.05,.12)}ie.hour.addEventListener("input",()=>Io(parseFloat(ie.hour.value)));ie.quality.addEventListener("click",n=>{let e=n.target.closest("button[data-q]");!e||e.dataset.q===M.qname||!M.field||(ie.status.textContent="Changement de qualit\xE9\u2026",setTimeout(()=>{nf(e.dataset.q),ie.status.textContent=""},30))});var Em=n=>{let e=n&&n.nodeType===1?n:n&&n.parentElement;return!(e&&e.closest("input, textarea"))};document.addEventListener("selectstart",n=>{Em(n.target)&&n.preventDefault()});document.addEventListener("contextmenu",n=>{Em(n.target)&&n.preventDefault()});async function Po(){if(!M.field)return;M.audio.start(),ie.status.textContent="";let n=!M.started;M.started=!0,M.paused=!1,M.player.enabled=!0,ie.menu.classList.add("hidden"),ie.title.textContent="Pause",ie.play.textContent="Reprendre",document.body.classList.add("playing");let e=!0;!$n&&dt.device!=="pad"&&(e=await M.player.lock()),M.lockFailed=!e,(n||M.tutoRestart)&&!M.progress.d.tutoDone&&M.tuto.start(M.tutoRestart?0:M.progress.d.tuto),M.tutoRestart=!1,Qh();let t="";e?M.tuto.active||(t=dt.device==="touch"?"Touche Canne pour p\xEAcher \xB7 carnet et atelier de montage en haut":`${Re("rod")} canne \xB7 ${Re("action")} lancer, ferrer, mouliner \xB7 ${Re("use")} ouvrir (chalet) \xB7 ${Re("journal")} carnet \xB7 ${Re("bag")} montage \xB7 ${Re("menu")} menu`):t="Souris non captur\xE9e : clic maintenu pour regarder (clic droit quand la canne est sortie)",ie.hint.innerHTML=t,ie.hint.classList.toggle("show",!!t),clearTimeout(M.hintT),M.hintT=setTimeout(()=>ie.hint.classList.remove("show"),7e3)}function Mr(){M.paused=!0,M.player.enabled=!1,M.player.keys.clear(),M.fishing&&M.fishing.release(),ie.actBtn.classList.remove("held"),ie.menu.classList.remove("hidden"),document.body.classList.remove("playing"),Qa(),Qh(),document.pointerLockElement&&document.exitPointerLock()}function Qh(){M.progress&&(ie.tutoReplay.hidden=!M.started&&!M.progress.d.tutoDone&&M.progress.d.tuto===0,ie.resetAll.hidden=M.progress.d.catches===0&&!M.started)}function Zb(n,e){let t=M.hud;n==="toast"&&t.toast(e.html||e.text,e.kind,e.dur,!!e.html),n==="nibble"&&dt.rumble(0,.3,90),n==="bite"&&dt.rumble(.55,.8,260),n==="hook"&&dt.rumble(.9,.4,220),n==="cast"&&dt.rumble(.15,.35,120),n==="landed"&&dt.rumble(.25,.25,160),n==="lost"&&dt.rumble(1,1,380),n==="state"&&(document.body.classList.toggle("rod",e!=="off"),(e==="charging"||e==="off"||e==="fight")&&t.hideCard()),n==="landed"&&t.showCard(e.fish,e),n==="decided"&&(t.cardResult(e),t.level(M.progress),e.levelUp&&t.toast(`Niveau ${e.levelUp} !`,"gift",3),t.bait(M.fishing.rig,M.progress.d.vifs,M.progress.missing()),M.hud.isOpen("bag")&&M.workshop.render()),(n==="gear"||n==="run")&&t.bait(M.fishing.rig,M.progress.d.vifs,M.progress.missing()),n==="state"&&(e==="ready"||e==="waiting")&&M.hud.isOpen("bag")&&M.workshop.render(),M.tuto.event(n,e)}function zi(n,e){let t=e!==void 0?e:!M.hud.isOpen(n);if(t&&(Qa(n),n==="journal"?M.hud.renderJournal(M.progress):n==="kit"?M.kit.render():M.workshop.render(),M.fishing.release()),M.hud.isOpen(n)===t)return;M.hud.open(n,t),n==="bag"&&!t&&M.workshop.onClose(),n==="kit"&&!t&&M.chalet.chestOpen&&(M.chalet.chestOpen=!1,M.audio.thud(.7));let i=ds();document.body.classList.toggle("modal-on",i),i?(M.player.keys.clear(),M.player.enabled=!1,document.pointerLockElement&&(M.relock=!0,document.exitPointerLock())):M.started&&!M.paused&&(M.player.enabled=!0,M.relock&&!$n&&M.player.lock(),M.relock=!1),M.tuto.event(n,t)}function Qa(n){for(let e of["journal","bag","kit"])e!==n&&M.hud&&M.hud.isOpen(e)&&zi(e,!1)}var ds=()=>M.hud&&(M.hud.isOpen("journal")||M.hud.isOpen("bag")||M.hud.isOpen("kit"));ie.play.addEventListener("click",Po);ie.pause.addEventListener("click",Mr);function sf(){M.audio.setMuted(!M.audio.muted);let n=M.audio.muted?"Son coup\xE9":"Son";ie.sound.setAttribute("aria-pressed",M.audio.muted?"false":"true"),ie.sound.setAttribute("aria-label",n),ie.sound.querySelector(".lb").textContent=n,ie.soundMenu.textContent=M.audio.muted?"Son : coup\xE9":"Son : activ\xE9"}ie.sound.addEventListener("click",sf);ie.soundMenu.addEventListener("click",sf);ie.photo.addEventListener("click",()=>Ja());ie.photoExit.addEventListener("click",()=>Ja());ie.journalBtn.addEventListener("click",()=>zi("journal"));ie.bagBtn.addEventListener("click",()=>zi("bag"));for(let n of["journal","bag","kit"])ie[n].addEventListener("click",e=>{(e.target===ie[n]||e.target.closest("[data-close]"))&&zi(n,!1)});ie.journal.addEventListener("click",n=>{n.target.closest('[data-act="release"]')&&(Cm(),M.hud.renderJournal(M.progress))});ie.useBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),el()});var Qd=null;document.addEventListener("pointerdown",n=>{Qd=n.target},!0);for(let n of["kit","bag","journal"])document.getElementById(n).addEventListener("click",e=>{e.detail>0&&Qd&&!e.currentTarget.contains(Qd)&&(e.stopPropagation(),e.preventDefault())},!0);ie.card.addEventListener("click",n=>{n.target.closest("#keepBtn")&&M.fishing.decide(!0),n.target.closest("#relBtn")&&M.fishing.decide(!1)});ie.tutoReplay.addEventListener("click",()=>{M.progress.d.tutoDone=!1,M.progress.d.tuto=0,M.progress.save(),M.tutoRestart=!0,M.tuto.active&&M.tuto.finish(),Po()});ie.resetAll.addEventListener("click",()=>{if(ie.resetAll.dataset.confirm!=="1"){ie.resetAll.dataset.confirm="1",ie.resetAll.textContent="Effacer toute la progression ? Clique pour confirmer",setTimeout(()=>{ie.resetAll.dataset.confirm="",ie.resetAll.textContent="Nouvelle partie"},4e3);return}ie.resetAll.dataset.confirm="",ie.resetAll.textContent="Nouvelle partie",M.fishing.busy&&M.fishing.reelIn(),M.progress.reset(),M.fishing.setRig({...Ki},!0,!0),tf(),M.warmth.cold=0,M.workshop.g&&M.workshop.quitGuide(!1),M.hud.level(M.progress),M.tutoRestart=!0,M.tuto.active&&M.tuto.finish(),Po()});ie.rodBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),M.fishing.toggleRod()});ie.reelBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),M.fishing.reelIn()});ie.actBtn.addEventListener("pointerdown",n=>{n.stopPropagation();try{ie.actBtn.setPointerCapture(n.pointerId)}catch{}ie.actBtn.classList.add("held"),M.fishing.press()});var Tm=()=>{ie.actBtn.classList.remove("held"),M.fishing.release()};ie.actBtn.addEventListener("pointerup",Tm);ie.actBtn.addEventListener("pointercancel",Tm);Oi.domElement.addEventListener("pointerdown",n=>{n.pointerType==="touch"||M.paused||!M.started||ds()||(!M.player.locked&&!$n&&!M.lockFailed&&M.player.lock().then(e=>{e||(M.lockFailed=!0)}),n.button===0&&(el()||(M.player.locked||M.fishing.state!=="off")&&M.fishing.press()))});addEventListener("pointerup",n=>{n.pointerType==="touch"||n.button!==0||M.fishing&&M.fishing.release()});async function Am(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ie.full.hidden=!0,ie.fullMenu.hidden=!0}}ie.full.addEventListener("click",Am);ie.fullMenu.addEventListener("click",Am);ie.fullMenu.hidden=!($n&&document.fullscreenEnabled);if($n){let n=0,e=()=>{clearTimeout(n),ie.timeBox.classList.remove("open")},t=o=>{clearTimeout(n),n=setTimeout(e,o)};ie.timeBox.addEventListener("click",o=>{o.target.closest(".pop")||(o.preventDefault(),ie.timeBox.classList.toggle("open")?t(5e3):e())}),ie.hour.addEventListener("input",()=>t(2500));let i=null,s=o=>{let a=ie.hour.getBoundingClientRect(),l=parseFloat(ie.hour.min),c=parseFloat(ie.hour.max),h=l+rt.clamp((o-a.left)/a.width,0,1)*(c-l);ie.hour.value=String(h),Io(h),t(2500)};ie.hour.addEventListener("pointerdown",o=>{if(o.pointerType==="touch"){o.preventDefault(),i=o.pointerId;try{ie.hour.setPointerCapture(o.pointerId)}catch{}s(o.clientX)}}),ie.hour.addEventListener("pointermove",o=>{o.pointerId===i&&s(o.clientX)});let r=o=>{o.pointerId===i&&(i=null)};ie.hour.addEventListener("pointerup",r),ie.hour.addEventListener("pointercancel",r),document.addEventListener("pointerdown",o=>{ie.timeBox.contains(o.target)||e()},!0)}function jb(){M.fishing.busy||(ie.fade.classList.add("on"),setTimeout(()=>{let n=M.player;n.pos.set(Oe.x+Oe.ux*(Oe.len-2),Oe.top,Oe.z+Oe.uz*(Oe.len-2)),n.vel.set(0,0,0),n.yaw=Math.atan2(-Oe.ux,-Oe.uz),n.pitch=-.03,ie.fade.classList.remove("on")},420))}function Ja(){M.photo=!M.photo,document.body.classList.toggle("photo",M.photo),M.tuto&&M.tuto.event("photo",M.photo)}ie.run.addEventListener("pointerdown",n=>{n.stopPropagation(),M.player.touchRun=!M.player.touchRun,ie.run.setAttribute("aria-pressed",String(M.player.touchRun))});ie.jump.addEventListener("pointerdown",n=>{n.stopPropagation(),M.player.jumpReq=!0});var ji=(n,e)=>n.key&&n.key.length===1&&/[a-z]/i.test(n.key)?n.key.toLowerCase()===e:n.code==="Key"+e.toUpperCase();addEventListener("keydown",n=>{if(!M.started)return;if(n.code==="Escape"&&!M.paused&&!M.player.locked){ds()?M.hud.isOpen("bag")&&M.workshop.back()||Qa():Mr();return}if(M.paused)return;if(M.tuto.key(n.code,ji(n,"p"))){n.preventDefault();return}let e=M.fishing;if(!n.repeat&&(ji(n,"f")&&e.toggleRod(),ji(n,"e")&&!ds()&&!el()&&e.press(),ji(n,"r")&&e.reelIn(),ji(n,"g")&&e.decide(!0),ji(n,"j")&&zi("journal"),ji(n,"b")&&zi("bag"),M.hud.isOpen("bag"))){let t=/^(?:Digit|Numpad)([1-7])$/.exec(n.code);t&&!M.workshop.g&&(M.fishing.busy?M.hud.toast(`Ram\xE8ne d'abord ta ligne ${Re("reel")}`,"warn",2.6,!0):M.workshop.presetIndex(Number(t[1])-1))}ji(n,"h")&&Ja(),ji(n,"m")&&sf(),(ji(n,"t")||ji(n,"y"))&&ef(ji(n,"t")?.25:-.25)});addEventListener("keyup",n=>{ji(n,"e")&&M.fishing&&M.fishing.release()});function ef(n){let e=parseFloat(ie.hour.value)+n;ie.hour.value=String(rt.clamp(e,parseFloat(ie.hour.min),parseFloat(ie.hour.max))),Io(parseFloat(ie.hour.value))}var Zi={held:!1,hourT:0,useA:!1};function Jb(){return ie.menu.classList.contains("hidden")?M.hud&&M.hud.isOpen("kit")?ie.kit:M.hud&&M.hud.isOpen("bag")?ie.bag:M.hud&&M.hud.isOpen("journal")?ie.journal:null:ie.menu}function Qb(n){let e=dt,t=M.player,i=M.fishing;if(M.padLean=0,t.pad.set(0,0),!e.poll(n)||!i)return;let s=Jb();if(s){if(Zi.held&&(Zi.held=!1,i.release()),e.pressed("MENU")){M.paused?Po():Mr();return}if(s!==ie.menu&&e.pressed("LB")){zi("bag");return}if(s!==ie.menu&&e.pressed("RB")){zi("journal");return}e.navigate(s,n,()=>{s===ie.menu?M.started&&Po():(s!==ie.bag||!M.workshop.back(!0))&&Qa()});return}if(e.navigate(null,n),!M.started||M.paused)return;if(e.pressed("MENU")){Mr();return}if(M.photo&&(e.pressed("B")||e.pressed("VIEW"))){Ja();return}let r=M.tuto,o=i.state==="fight";t.pad.set(e.ls.x,-e.ls.y),e.pressed("L3")&&(t.padRun=!t.padRun),Math.hypot(e.ls.x,e.ls.y)<.15&&(t.padRun=!1);let a=e.rs.x*Math.abs(e.rs.x),l=e.rs.y*Math.abs(e.rs.y);(a||l)&&t.look(o?0:a*2.6*n/t.sens,l*1.7*n/t.sens),o&&(M.padLean=rt.clamp(e.ls.x+e.rs.x,-1,1));let c=r.active&&r.isInfo();e.pressed("A")&&(c?r.info():el()?Zi.useA=!0:i.state==="off"&&(t.jumpReq=!0)),e.down("A")||(Zi.useA=!1);let h=i.state!=="off"&&(e.down("RT")||e.down("A")&&!c&&!Zi.useA);h&&!Zi.held?(Zi.held=!0,i.press()):!h&&Zi.held&&(Zi.held=!1,i.release()),e.pressed("RT")&&i.state==="off"&&(i.press(),i.release()),e.pressed("Y")&&i.toggleRod(),e.pressed("B")&&i.reelIn(),e.pressed("X")&&(i.state==="caught"?i.decide(!0):r.active&&r.canGo()&&r.travel()),e.pressed("LB")&&zi("bag"),e.pressed("RB")&&zi("journal"),e.pressed("VIEW")&&Ja(),e.pressed("UP")&&r.active&&r.skip();let d=(e.down("RIGHT")?1:0)-(e.down("LEFT")?1:0);if(d&&(e.pressed("RIGHT")||e.pressed("LEFT"))?(ef(d*.25),Zi.hourT=.45):d&&(Zi.hourT-=n,Zi.hourT<=0&&(ef(d*.25),Zi.hourT=.12)),o&&i.fight){let u=i.fight;e.hum(rt.clamp((u.tension-.7)*2.4,0,1),u.slipping?.45:rt.clamp(u.tension*.22,0,.25))}}dt.on(n=>{n==="device"&&(M.hud&&M.hud.refresh(),M.tuto&&M.tuto.refresh(),M.hud&&M.hud.isOpen("bag")&&M.workshop.render(),ie.hint.classList.contains("show")&&ie.hint.classList.remove("show")),n==="disconnect"&&M.started&&!M.paused&&(Mr(),ie.status.textContent="Manette d\xE9connect\xE9e : rebranche-la, puis appuie sur P\xEAcher.")});function tf(){let n=M.progress.kit;M.player.maxWade=So[n.feet].depth,M.chalet.setKit(n)}var bm=-1e9;function eM(){let n=performance.now();if(n-bm<3500)return;bm=n;let e=M.progress.kit.feet,t=e==="chaussures"?"Avec tes chaussures, tu restes au sec. Tes bottes sont dans le coffre du chalet.":e==="bottes"?"Trop profond pour tes bottes ! Avec les waders (coffre du chalet), tu peux entrer jusqu'\xE0 la taille.":"Stop : l'eau t'arrive \xE0 la taille, et plus loin le fond se d\xE9robe.";M.hud.toast(t,"warn",3.2)}function el(){let n=M.use;if(!n||!M.started||M.paused||ds())return!1;let e=M.chalet,t=M.player;return n.id==="door"?e.toggleDoor(t.pos)?M.audio.door(e.doorOpen):M.hud.toast("\xC9carte-toi de l'encadrement pour fermer la porte","info",2.2):n.id==="rack"||n.id==="bench"?zi("bag",!0):n.id==="chest"?(e.chestOpen=!0,M.audio.thud(.5),M.kit.mode="chest",zi("kit",!0)):n.id==="bed"&&(M.kit.mode="bed",zi("kit",!0)),M.use=null,M.hud.use(null),!0}function Rm(n){Qa(),ie.fade.classList.add("on"),setTimeout(()=>{ie.hour.value=String(rt.clamp(n,parseFloat(ie.hour.min),parseFloat(ie.hour.max))),Io(parseFloat(ie.hour.value)),M.warmth.cold=0,M.warmth.warned=0,ie.fade.classList.remove("on"),M.hud.toast(`Bien dormi ! Il est ${ie.hourVal.textContent}.`,"gift",3),M.tuto.event("sleep",n)},700)}function Cm(){let n=M.progress.releaseKeepnet();if(!n)return;let e=n.n>1?"s":"";M.audio.chime(n.levelUp?"level":"step");let t=M.player;if(M.field.sample(t.pos.x,t.pos.z)<1.2){let s=t.pos.x-Math.sin(t.yaw)*1.5,r=t.pos.z-Math.cos(t.yaw)*1.5;M.fishing.fx.splash(s,r,10,.6),M.fishing.fx.ring(s,r,.5),M.audio.plop(.5,2)}let i=`${n.n} poisson${e} rel\xE2ch\xE9${e}, bien vivant${e} : +${n.xp} XP`;n.levelUp&&(i+=` \xB7 Niveau ${n.levelUp} !`);for(let s of n.done)i+=` \xB7 D\xE9fi : ${s.name}`;M.hud.toast(i,"gift",3.6),M.hud.level(M.progress)}function Pm(){if(M.fishing.busy){M.hud.toast(`Ram\xE8ne d'abord ta ligne ${Re("reel")}`,"warn",2.6,!0);return}ie.fade.classList.add("on"),setTimeout(()=>{let n=M.chalet.benchSpot(),e=M.player;M.fishing.state==="ready"&&M.fishing.toggleRod(),e.pos.set(n.x,n.y,n.z),e.vel.set(0,0,0),e.yaw=n.yaw,e.pitch=-.22,ie.fade.classList.remove("on"),M.hud.isOpen("bag")&&M.workshop.render()},420)}var Kd=new R,Zd=0,jd=0;function tM(n){let e=M.chalet,t=M.player,i=M.fishing,s=M.progress.kit,r=parseFloat(ie.hour.value),o=Ao(r),a=rt.smoothstep(-M.sky.dir.y,-.04,.09);e.update(n,{time:M.time,cam:Kt.position,night:a,fire:o<13||a>.3,sky:ye.uFogSide.value}),e.setRack(M.progress.d.setups,M.progress.d.active,i.state!=="off");let l=M.progress.wears("frontale")&&!e.inside(t.pos.x,t.pos.z);jd+=((l?a:0)-jd)*(1-Math.exp(-n*5));let c=jd;if(ye.uLampI.value=c*2.4,c>0&&(Kt.getWorldDirection(Kd),Kd.y-=.2,ye.uLampDir.value.copy(Kd.normalize()),ye.uLampPos.value.copy(Kt.position).y+=.06),!M.started||M.paused)return;let h=e.inside(t.pos.x,t.pos.z);if(h&&i.state==="ready"&&i.toggleRod(),!M.tuto.active){let u=M.warmth.update(n,{temp:o,comfort:Nh(s),inside:h,fire:e.fireNear(t.pos.x,t.pos.z),wade:Math.max(0,-t.pos.y),waders:s.feet==="waders"});u==="cold"&&M.hud.toast("Tu as froid : ta canne tremble et tes lancers partent de travers. Mets une polaire ou ta veste (coffre du chalet), ou r\xE9chauffe-toi pr\xE8s du feu.","warn",5),u==="freeze"&&M.hud.toast("Tu grelottes ! Rentre au chalet te r\xE9chauffer pr\xE8s du feu.","warn",4.5)}i.tremble=M.warmth.tremble(s),Zd-=n,Zd<=0&&(Zd=.25,M.hud.temp(o,M.warmth.cold));let d=!ds()&&!M.photo&&(i.state==="off"||i.state==="ready");M.use=d?e.target(t.pos,t.yaw):null,M.hud.use(M.use)}var Mm=performance.now(),Za=0,Zh=0,ja=0,Co=0,Jd=4,Sm=-1e9,jh=0;function Im(n){if(requestAnimationFrame(Im),!M.composer)return;let e=Math.max(0,(n-Mm)/1e3),t=Math.min(e,M.maxDt);if(Mm=n,M.time+=t,ye.uTime.value=M.time,M.started||(M.player.yaw+=Math.sin(M.time*.12)*6e-4),Qb(t),M.fishing&&(M.player.joyLean=M.fishing.state==="fight"),M.player.update(M.paused?0:t),M.started&&!M.paused){let r=M.player.keys,o=M.fishing,a=M.player,l=(r.has("KeyD")||r.has("ArrowRight")?1:0)-(r.has("KeyA")||r.has("ArrowLeft")?1:0);o.leanKeys=o.state==="fight"?rt.clamp(l+(M.padLean||0)+(a.joyLean?a.joy.x:0),-1,1):0,o.exposure=M.exposure,o.update(t),M.tuto.update(t)}if(M.fishing&&M.started){let r=M.fishing,o=M.hud;o.prompt(r.state,r.baitId,r),o.power(r.state==="charging"?r.power:null),o.fight(r.state==="fight"?r.fight:null,r.lean),o.tick(t),document.body.classList.toggle("fighting",r.state==="fight"),document.body.classList.toggle("caught",r.state==="landing"||r.state==="caught"||o.el.card.classList.contains("show")),!M.walked&&M.player.moved>40&&(M.walked=!0,document.body.classList.add("walked"));let a=M.baseFov*(1-.13*r.zoom);Math.abs(Kt.fov-a)>.01&&(Kt.fov=a,Kt.updateProjectionMatrix())}M.chalet&&tM(t),ye.uCamPos.value.copy(Kt.position),ye.uPlayer.value.copy(M.player.pos),M.forest.update(Kt.position),M.sky.followShadow(M.player.pos,M.q.shadowSize),M.sky.tick(M.time),M.envDirty&&(M.envTimer-=t,M.envTimer<=0&&(M.sky.updateEnvironment(),M.envDirty=!1)),M.exposure+=(M.sky.exposure-M.exposure)*(1-Math.exp(-t*2.5)),Oi.toneMappingExposure=M.exposure,M.finalPass.uniforms.uTime.value=M.time,M.bloom&&(M.bloom.highPassUniforms.uExposure.value=M.exposure,M.bloom.strength=.12+.06*rt.smoothstep(.25-M.sky.dir.y,0,.25));let i=.5+.5*Math.sin(M.time*.23)*Math.sin(M.time*.071+1.3),s=rt.smoothstep(4-M.field.sample(M.player.pos.x,M.player.pos.z),0,3.5);if(M.audio.update(M.time,i,s),ds()){if(jh+=e,jh<1/12)return;jh=0,M.composer.render(t),Za=0,Zh=0;return}if(jh=0,M.composer.render(t),Za+=e,Zh++,Za>1){let r=Zh/Za;ie.fps.textContent=Math.round(r)+" i/s",M.started&&!M.paused&&(r<38?(ja++,Co=0):r>57?(Co++,ja=0):(ja=0,Co=0),ja>=2&&M.dyn>.6&&(M.dyn=Math.max(.6,M.dyn-.1),Jh(),ja=0,Co=0,n-Sm<15e3&&(Jd=Math.min(30,Jd*2))),Co>=Jd&&M.dyn<1&&(M.dyn=Math.min(1,M.dyn+.1),Jh(),Co=0,Sm=n)),Za=0,Zh=0}}qb().then(()=>requestAnimationFrame(Im)).catch(wm);window.__lac={S:M,U:ye,scene:ii,camera:Kt,renderer:Oi,setHour:Io,applyQuality:nf,start:Po,pause:Mr,toggleModal:zi,input:dt,useTarget:el,sleepUntil:Rm,goHome:Pm};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
