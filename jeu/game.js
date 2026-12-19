(()=>{var Id=0,wh=1,Ld=2;var As=1,Dd=2,yr=3,is=0,ai=1,ii=2,Dn=0,br=1,Fn=2,Th=3,Eh=4,gl=5;var Rs=100,Fd=101,Nd=102,Ud=103,kd=104,Bd=200,Mo=201,Od=202,zd=203,Ah=204,Mr=205,Hd=206,Gd=207,Vd=208,Wd=209,$d=210,qd=211,Xd=212,Yd=213,Zd=214,Ba=0,Oa=1,za=2,ar=3,Ha=4,Ga=5,Va=6,Wa=7,Rh=0,Kd=1,jd=2,dn=0,So=1,wo=2,To=3,Cs=4,Eo=5,Ao=6,Ro=7;var Ch=300,Ps=301,Sr=302,xl=303,vl=304,an=1e3,ki=1001,$a=1002,ti=1003,Jd=1004;var Co=1005;var wt=1006,_l=1007;var Oi=1008;var pi=1009,Ph=1010,Ih=1011,wr=1012,yl=1013,Ji=1014,zi=1015,Tt=1016,bl=1017,Ml=1018,Is=1020,Lh=35902,Dh=35899,Fh=1021,Nh=1022,Li=1023,Cn=1026,Nn=1027,ns=1028,Sl=1029,ss=1030,wl=1031;var Tl=1033,Po=33776,Io=33777,Lo=33778,Do=33779,El=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,Fl=37489,Fo=37490,Nl=37491,Ul=37808,kl=37809,Bl=37810,Ol=37811,zl=37812,Hl=37813,Gl=37814,Vl=37815,Wl=37816,$l=37817,ql=37818,Xl=37819,Yl=37820,Zl=37821,Kl=36492,jl=36494,Jl=36495,Ql=36283,ec=36284,No=36285,tc=36286;var eo=2300,qa=2301,Ua=2302,gh=2303,xh=2400,vh=2401,_h=2402;var Qd=3200;var ic=0,ef=1,Un="",qt="srgb",to="srgb-linear",io="linear",ut="srgb";var ka=7680;var tf=519,nf=512,sf=513,rf=514,Uh=515,of=516,af=517,kh=518,Bh=519,Oh=35044,fn=35048;var zh="300 es",Bi=2e3,lr=2001;function tm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function im(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lf(){let n=no("canvas");return n.style.display="block",n}var Ju={},cr=null;function so(...n){let e="THREE."+n.shift();cr?cr("log",e,...n):console.log(e,...n)}function cf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=cf(n);let e="THREE."+n.shift();if(cr)cr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=cf(n);let e="THREE."+n.shift();if(cr)cr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ms(...n){let e=n.join(" ");e in Ju||(Ju[e]=!0,Ue(...n))}function hf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var uf={[Ba]:Ba,[za]:Va,[Ha]:Ha,[ar]:Ga,[Oa]:Oa,[Va]:za,[Wa]:Wa,[Ga]:ar},ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,Jr=Math.PI/180,hr=180/Math.PI;function rs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[t&63|128]+di[t>>8&255]+"-"+di[t>>16&255]+di[t>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Hh(n,e){return(n%e+e)%e}function nm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function sm(n,e,t){return n!==e?(t-n)/(e-n):0}function Qr(n,e,t){return(1-t)*n+t*e}function rm(n,e,t,i){return Qr(n,e,1-Math.exp(-t*i))}function om(n,e=1){return e-Math.abs(Hh(n,e*2)-e)}function am(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function lm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function hm(n,e){return n+Math.random()*(e-n)}function um(n){return n*(.5-Math.random())}function dm(n){n!==void 0&&(Qu=n);let e=Qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(n){return n*Jr}function pm(n){return n*hr}function mm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function gm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(n,e){if(e.constructor===Float32Array)return n;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Wh(n,e){if(e.constructor===Float32Array)return n;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var st={DEG2RAD:Jr,RAD2DEG:hr,generateUUID:rs,clamp:Qe,euclideanModulo:Hh,mapLinear:nm,inverseLerp:sm,lerp:Qr,damp:rm,pingpong:om,smoothstep:am,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:um,seededRandom:dm,degToRad:fm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:Gh,setQuaternionFromProperEuler:xm,normalize:Wh,denormalize:Vh},Zh=class Zh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zh.prototype.isVector2=!0;var ve=Zh,Ht=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kh=class Kh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;var C=Kh,Yc=new C,ed=new Ht,jh=class jh{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],m=s[3],g=s[6],y=s[1],w=s[4],v=s[7],S=s[2],b=s[5],x=s[8];return r[0]=o*_+a*y+l*S,r[3]=o*m+a*w+l*b,r[6]=o*g+a*v+l*x,r[1]=c*_+h*y+u*S,r[4]=c*m+h*w+u*b,r[7]=c*g+h*v+u*x,r[2]=d*_+f*y+p*S,r[5]=d*m+f*w+p*b,r[8]=d*g+f*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jh.prototype.isMatrix3=!0;var He=jh,Zc=new He,td=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let n={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[to]:{primaries:e,whitePoint:i,transfer:io,toXYZ:td,fromXYZ:id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:td,fromXYZ:id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var tt=vm();function Rn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=no("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rn(t[i]/255)*255):t[i]=Rn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_m=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kc(s[o].image)):r.push(Kc(s[o]))}else r=Kc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var ym=0,jc=new C,_i=class n extends ln{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ki,s=ki,r=wt,o=Oi,a=Li,l=pi,c=n.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=rs(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case an:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case an:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=Ch;_i.DEFAULT_ANISOTROPY=1;var Jh=class Jh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(f+1)/2,S=(g+1)/2,b=(h+d)/4,x=(u+_)/4,M=(p+m)/4;return w>v&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=x/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=M/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jh.prototype.isVector4=!0;var vt=Jh,Ya=class extends ln{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bt=class extends Ya{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ro=class extends _i{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends _i{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ml=class ml{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,Mm)}lookAt(e,t,i){let s=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Wn.crossVectors(i,Ai),Wn.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Wn.crossVectors(i,Ai)),Wn.normalize(),la.crossVectors(Ai,Wn),s[0]=Wn.x,s[4]=la.x,s[8]=Ai.x,s[1]=Wn.y,s[5]=la.y,s[9]=Ai.y,s[2]=Wn.z,s[6]=la.z,s[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],y=i[3],w=i[7],v=i[11],S=i[15],b=s[0],x=s[4],M=s[8],L=s[12],R=s[1],I=s[5],U=s[9],O=s[13],D=s[2],F=s[6],N=s[10],B=s[14],X=s[3],H=s[7],q=s[11],Q=s[15];return r[0]=o*b+a*R+l*D+c*X,r[4]=o*x+a*I+l*F+c*H,r[8]=o*M+a*U+l*N+c*q,r[12]=o*L+a*O+l*B+c*Q,r[1]=h*b+u*R+d*D+f*X,r[5]=h*x+u*I+d*F+f*H,r[9]=h*M+u*U+d*N+f*q,r[13]=h*L+u*O+d*B+f*Q,r[2]=p*b+_*R+m*D+g*X,r[6]=p*x+_*I+m*F+g*H,r[10]=p*M+_*U+m*N+g*q,r[14]=p*L+_*O+m*B+g*Q,r[3]=y*b+w*R+v*D+S*X,r[7]=y*x+w*I+v*F+S*H,r[11]=y*M+w*U+v*N+S*q,r[15]=y*L+w*O+v*B+S*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],y=l*f-c*d,w=a*f-c*u,v=a*d-l*u,S=o*f-c*h,b=o*d-l*h,x=o*u-a*h;return t*(_*y-m*w+g*v)-i*(p*y-m*S+g*b)+s*(p*w-_*S+g*x)-r*(p*v-_*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],y=t*a-i*o,w=t*l-s*o,v=t*c-r*o,S=i*l-s*a,b=i*c-r*a,x=s*c-r*l,M=h*_-u*p,L=h*m-d*p,R=h*g-f*p,I=u*m-d*_,U=u*g-f*_,O=d*g-f*m,D=y*O-w*U+v*I+S*R-b*L+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=(a*O-l*U+c*I)*F,e[1]=(s*U-i*O-r*I)*F,e[2]=(_*x-m*b+g*S)*F,e[3]=(d*b-u*x-f*S)*F,e[4]=(l*R-o*O-c*L)*F,e[5]=(t*O-s*R+r*L)*F,e[6]=(m*v-p*x-g*w)*F,e[7]=(h*x-d*v+f*w)*F,e[8]=(o*U-a*R+c*M)*F,e[9]=(i*R-t*U-r*M)*F,e[10]=(p*b-_*v+g*y)*F,e[11]=(u*v-h*b-f*y)*F,e[12]=(a*L-o*I-l*M)*F,e[13]=(t*I-i*L+s*M)*F,e[14]=(_*w-p*S-m*y)*F,e[15]=(h*S-u*w+d*y)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,m=o*u,g=a*u,y=l*c,w=l*h,v=l*u,S=i.x,b=i.y,x=i.z;return s[0]=(1-(_+g))*S,s[1]=(f+v)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+w)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$i.copy(this);let c=1/o,h=1/a,u=1/l;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,t.setFromRotationMatrix($i),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Bi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===lr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Bi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===lr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ml.prototype.isMatrix4=!0;var Xe=ml,Vs=new C,$i=new Xe,bm=new C(0,0,0),Mm=new C(1,1,1),Wn=new C,la=new C,Ai=new C,nd=new Xe,sd=new Ht,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sd.setFromEuler(this),this.setFromQuaternion(sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,rd=new C,Ws=new Ht,bn=new Xe,ca=new C,Gr=new C,wm=new C,Tm=new Ht,od=new C(1,0,0),ad=new C(0,1,0),ld=new C(0,0,1),cd={type:"added"},Em={type:"removed"},$s={type:"childadded",child:null},Jc={type:"childremoved",child:null},Xt=class n extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new yi,i=new Ht,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new He}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return rd.copy(e).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ca.copy(e):ca.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Gr,ca,this.up):bn.lookAt(ca,Gr,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(bn),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cd),$s.child=e,this.dispatchEvent($s),$s.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new C(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Qc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=Hh(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Qc(o,r,e+1/3),this.g=Qc(o,r,e),this.b=Qc(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return tt.workingToColorSpace(fi.copy(this),e),Math.round(Qe(fi.r*255,0,255))*65536+Math.round(Qe(fi.g*255,0,255))*256+Math.round(Qe(fi.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(fi.copy(this),t);let i=fi.r,s=fi.g,r=fi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=qt){tt.workingToColorSpace(fi.copy(this),e);let t=fi.r,i=fi.g,s=fi.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(ha);let i=Qr($n.h,ha.h,t),s=Qr($n.s,ha.s,t),r=Qr($n.l,ha.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new Te;Te.NAMES=df;var Ss=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qi=new C,Mn=new C,eh=new C,Sn=new C,qs=new C,Xs=new C,hd=new C,th=new C,ih=new C,nh=new C,sh=new vt,rh=new vt,oh=new vt,En=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qi.subVectors(e,t),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qi.subVectors(s,t),Mn.subVectors(i,t),eh.subVectors(e,t);let o=qi.dot(qi),a=qi.dot(Mn),l=qi.dot(eh),c=Mn.dot(Mn),h=Mn.dot(eh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(o,Sn.y),l.addScaledVector(a,Sn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,i),oh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(e,t,i,s){return qi.subVectors(i,t),Mn.subVectors(e,t),qi.cross(Mn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),qi.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,i),Xs.subVectors(r,i),th.subVectors(e,i);let l=qs.dot(th),c=Xs.dot(th);if(l<=0&&c<=0)return t.copy(i);ih.subVectors(e,s);let h=qs.dot(ih),u=Xs.dot(ih);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(qs,o);nh.subVectors(e,r);let f=qs.dot(nh),p=Xs.dot(nh);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Xs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return hd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(hd,a);let g=1/(m+_+d);return o=_*g,a=d*g,t.copy(i).addScaledVector(qs,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ua.copy(i.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),da.subVectors(this.max,Vr),Ys.subVectors(e.a,Vr),Zs.subVectors(e.b,Vr),Ks.subVectors(e.c,Vr),qn.subVectors(Zs,Ys),Xn.subVectors(Ks,Zs),vs.subVectors(Ys,Ks);let t=[0,-qn.z,qn.y,0,-Xn.z,Xn.y,0,-vs.z,vs.y,qn.z,0,-qn.x,Xn.z,0,-Xn.x,vs.z,0,-vs.x,-qn.y,qn.x,0,-Xn.y,Xn.x,0,-vs.y,vs.x,0];return!ah(t,Ys,Zs,Ks,da)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,Ys,Zs,Ks,da))?!1:(fa.crossVectors(qn,Xn),t=[fa.x,fa.y,fa.z],ah(t,Ys,Zs,Ks,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wn=[new C,new C,new C,new C,new C,new C,new C,new C],Xi=new C,ua=new cn,Ys=new C,Zs=new C,Ks=new C,qn=new C,Xn=new C,vs=new C,Vr=new C,da=new C,fa=new C,_s=new C;function ah(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_s.fromArray(n,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var An=Rm();function Rm(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Cm(n){Math.abs(n)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),n=Qe(n,-65504,65504),An.floatView[0]=n;let e=An.uint32View[0],t=e>>23&511;return An.baseTable[t]+((e&8388607)>>An.shiftTable[t])}function Pm(n){let e=n>>10;return An.uint32View[0]=An.mantissaTable[An.offsetTable[e]+(n&1023)]+An.exponentTable[e],An.floatView[0]}var ao=class{static toHalfFloat(e){return Cm(e)}static fromHalfFloat(e){return Pm(e)}},zt=new C,pa=new ve,Im=0,it=class extends ln{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wh(e,this.array)}};var lo=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var co=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},Lm=new cn,Wr=new C,lh=new C,oi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Wr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(lh)),this.expandByPoint(Wr.copy(e.center).sub(lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dm=0,Ui=new Xe,ch=new Xt,js=new C,Ri=new cn,$r=new cn,Qt=new C,nt=class n extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?co:lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Ri.min,$r.min),Ri.expandByPoint(Qt),Qt.addVectors(Ri.max,$r.max),Ri.expandByPoint(Qt)):(Ri.expandByPoint($r.min),Ri.expandByPoint($r.max))}Ri.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qt.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(e,c),Qt.add(js)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new it(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new C,l[L]=new C;let h=new C,u=new C,d=new C,f=new ve,p=new ve,_=new ve,m=new C,g=new C;function y(L,R,I){c[L]=c[R]=c[I]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),a[L].add(m),a[R].add(m),a[I].add(m),l[L].add(g),l[R].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,R=w.length;L<R;++L){let I=w[L],U=I.start,O=I.count;for(let D=U,F=U+O;D<F;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new C,S=new C,b=new C,x=new C;function M(L){b.fromBufferAttribute(s,L),x.copy(b);let R=a[L];v.copy(R),v.sub(b.multiplyScalar(b.dot(R))).normalize(),S.crossVectors(x,R);let U=S.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,U)}for(let L=0,R=i.count;L<R;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new it(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ud(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=rs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var vi=new C,fr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?nc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wh(e,this.data.array)}},hh=new C,Fm=new C,Nm=new He,Ci=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hh.subVectors(i,t).cross(Fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Nm.getNormalMatrix(e),s=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Um=0,Yi=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=br,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Mr,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends Yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js,qr=new C,Qs=new C,er=new C,tr=new ve,Xr=new ve,ff=new Xe,ma=new C,Yr=new C,ga=new C,dd=new ve,uh=new ve,fd=new ve,ws=class extends Xt{constructor(e=new Zn){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ho(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new fr(i,3,0,!1)),Js.setAttribute("uv",new fr(i,2,3,!1))}this.geometry=Js,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),ff.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-er.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;xa(ma.set(-.5,-.5,0),er,o,Qs,s,r),xa(Yr.set(.5,-.5,0),er,o,Qs,s,r),xa(ga.set(.5,.5,0),er,o,Qs,s,r),dd.set(0,0),uh.set(1,0),fd.set(1,1);let a=e.ray.intersectTriangle(ma,Yr,ga,!1,qr);if(a===null&&(xa(Yr.set(-.5,.5,0),er,o,Qs,s,r),uh.set(0,1),a=e.ray.intersectTriangle(ma,ga,Yr,!1,qr),a===null))return;let l=e.ray.origin.distanceTo(qr);l<e.near||l>e.far||t.push({distance:l,point:qr.clone(),uv:En.getInterpolation(qr,ma,Yr,ga,dd,uh,fd,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function xa(n,e,t,i,s,r){tr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Xr.x=r*tr.x-s*tr.y,Xr.y=s*tr.x+r*tr.y):Xr.copy(tr),n.copy(e),n.x+=Xr.x,n.y+=Xr.y,n.applyMatrix4(ff)}var Tn=new C,dh=new C,va=new C,_a=new C,pr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){dh.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=_a.dot(this.direction),l=-_a.dot(va),c=_a.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dh).addScaledVector(va,d),f}intersectSphere(e,t){if(e.radius<0)return null;Tn.subVectors(e.center,this.origin);let i=Tn.dot(this.direction),s=Tn.dot(Tn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=i.x-o.x,y=i.y-o.y,w=i.z-o.z,v=Math.abs(l),S=Math.abs(c),b=Math.abs(h),x,M,L,R,I,U,O,D,F,N,B,X;if(v>=S&&v>=b?(L=l,U=u,F=p,X=g,l>=0?(x=c,M=h,R=d,I=f,O=_,D=m,N=y,B=w):(x=h,M=c,R=f,I=d,O=m,D=_,N=w,B=y)):S>=b?(L=c,U=d,F=_,X=y,c>=0?(x=h,M=l,R=f,I=u,O=m,D=p,N=w,B=g):(x=l,M=h,R=u,I=f,O=p,D=m,N=g,B=w)):(L=h,U=f,F=m,X=w,h>=0?(x=l,M=c,R=u,I=d,O=p,D=_,N=g,B=y):(x=c,M=l,R=d,I=u,O=_,D=p,N=y,B=g)),L===0)return null;let H=x/L,q=M/L,Q=1/L,ge=R-H*U,Ie=I-q*U,K=O-H*F,te=D-q*F,de=N-H*X,_e=B-q*X,se=de*te-_e*K,we=ge*_e-Ie*de,at=K*Ie-te*ge;if(s){if(se<0||we<0||at<0)return null}else if((se<0||we<0||at<0)&&(se>0||we>0||at>0))return null;let Le=se+we+at;if(Le===0)return null;let Be=Q*(se*U+we*F+at*X);return(Le>0?Be<0:Be>0)?null:this.at(Be/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pd=new Xe,ys=new pr,ya=new oi,md=new C,ba=new C,Ma=new C,Sa=new C,fh=new C,wa=new C,gd=new C,Ta=new C,Ve=class extends Xt{constructor(e=new nt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(fh.fromBufferAttribute(u,e),o?wa.addScaledVector(fh,h):wa.addScaledVector(fh.sub(t),h))}t.add(wa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(ya.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ya,md)===null||ys.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),ys.copy(e.ray).applyMatrix4(pd),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=w;v<S;v+=3){let b=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);s=Ea(this,g,e,i,c,h,u,b,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);s=Ea(this,o,e,i,c,h,u,y,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=w;v<S;v+=3){let b=v,x=v+1,M=v+2;s=Ea(this,g,e,i,c,h,u,b,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=m,w=m+1,v=m+2;s=Ea(this,o,e,i,c,h,u,y,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function km(n,e,t,i,s,r,o,a){let l;if(e.side===ai?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===is,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:n}}function Ea(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ba),n.getVertexPosition(l,Ma),n.getVertexPosition(c,Sa);let h=km(n,e,t,i,ba,Ma,Sa,gd);if(h){let u=new C;En.getBarycoord(gd,ba,Ma,Sa,u),s&&(h.uv=En.getInterpolatedAttribute(s,a,l,c,u,new ve)),r&&(h.uv1=En.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=En.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};En.getNormal(ba,Ma,Sa,d.normal),h.face=d,h.barycoord=u}return h}var Zi=class extends _i{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ti,h=ti,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class extends it{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new Xe,xd=new Xe,Aa=[],vd=new cn,Bm=new Xe,Zr=new Ve,Kr=new oi,un=class extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ir),vd.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ir),Kr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),xd.multiplyMatrices(i,ir),Zr.matrixWorld=xd,Zr.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(s*this.count),s,this.count,ns,zi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new oi,Om=new ve(.5,.5),Ra=new C,jn=class{constructor(e=new Ci,t=new Ci,i=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],w=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,g-p,S-y).normalize(),s[1].setComponents(c+o,f+h,g+p,S+y).normalize(),s[2].setComponents(c+a,f+u,g+_,S+w).normalize(),s[3].setComponents(c-a,f-u,g-_,S-w).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,S-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,S-v).normalize(),t===Bi)s[5].setComponents(c+l,f+d,g+m,S+v).normalize();else if(t===lr)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=Om.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new Xe,Ka=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new jn),i[s].setFromProjectionMatrix(_d,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new jn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var mr=class extends Yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ja=new C,Ja=new C,yd=new Xe,jr=new pr,Ca=new oi,ph=new C,bd=new C,gr=class extends Xt{constructor(e=new nt,t=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ja.fromBufferAttribute(t,s-1),Ja.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ja.distanceTo(Ja);e.setAttribute("lineDistance",new ze(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;yd.copy(s).invert(),jr.copy(e.ray).applyMatrix4(yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),y=h.getX(_+1),w=Pa(this,e,jr,l,g,y,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=Pa(this,e,jr,l,_,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=Pa(this,e,jr,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Pa(this,e,jr,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ja.fromBufferAttribute(a,s),Ja.fromBufferAttribute(a,r),t.distanceSqToSegment(ja,Ja,ph,bd)>i)return;ph.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ph);if(!(c<e.near||c>e.far))return{distance:c,point:bd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Qa=class extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Md=new Xe,yh=new pr,Ia=new oi,La=new C,Ts=class extends Xt{constructor(e=new nt,t=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Md.copy(s).invert(),yh.copy(e.ray).applyMatrix4(Md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);La.fromBufferAttribute(u,m),Sd(La,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)La.fromBufferAttribute(u,p),Sd(La,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sd(n,e,t,i,s,r,o){let a=yh.distanceSqToPoint(n);if(a<t){let l=new C;yh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var uo=class extends _i{constructor(e=[],t=Ps,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ki=class extends _i{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends _i{constructor(e,t,i=Ji,s,r,o,a=ti,l=ti,c,h=Cn,u=1){if(h!==Cn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fo=class extends Pn{constructor(e,t=Ji,i=Ps,s,r,o=ti,a=ti,l,c=Cn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends _i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Si=class n extends nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function p(_,m,g,y,w,v,S,b,x,M,L){let R=v/x,I=S/M,U=v/2,O=S/2,D=b/2,F=x+1,N=M+1,B=0,X=0,H=new C;for(let q=0;q<N;q++){let Q=q*I-O;for(let ge=0;ge<F;ge++){let Ie=ge*R-U;H[_]=Ie*y,H[m]=Q*w,H[g]=D,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),u.push(ge/x),u.push(1-q/M),B+=1}}for(let q=0;q<M;q++)for(let Q=0;Q<x;Q++){let ge=d+Q+F*q,Ie=d+Q+F*(q+1),K=d+(Q+1)+F*(q+1),te=d+(Q+1)+F*q;l.push(ge,Ie,te),l.push(Ie,K,te),X+=6}a.addGroup(f,X,L),f+=X,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ft=class n extends nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=i/2,g=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(f,2));function y(){let v=new C,S=new C,b=0,x=(t-e)/i;for(let M=0;M<=r;M++){let L=[],R=M/r,I=R*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,D=O*l+a,F=Math.sin(D),N=Math.cos(D);S.x=I*F,S.y=-R*i+m,S.z=I*N,u.push(S.x,S.y,S.z),v.set(F,x,N).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-R),L.push(p++)}_.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let R=_[L][M],I=_[L+1][M],U=_[L+1][M+1],O=_[L][M+1];(e>0||L!==0)&&(h.push(R,I,O),b+=3),(t>0||L!==r-1)&&(h.push(I,U,O),b+=3)}c.addGroup(g,b,0),g+=b}function w(v){let S=p,b=new ve,x=new C,M=0,L=v===!0?e:t,R=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let I=p;for(let U=0;U<=s;U++){let D=U/s*l+a,F=Math.cos(D),N=Math.sin(D);x.x=L*N,x.y=m*R,x.z=L*F,u.push(x.x,x.y,x.z),d.push(0,R,0),b.x=F*.5+.5,b.y=N*.5*R+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let O=S+U,D=I+U;v===!0?h.push(D,D+1,O):h.push(D+1,D,O),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var el=class n extends nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new C,v=new C,S=new C;for(let b=0;b<t.length;b+=3)f(t[b+0],w),f(t[b+1],v),f(t[b+2],S),l(w,v,S,y)}function l(y,w,v,S){let b=S+1,x=[];for(let M=0;M<=b;M++){x[M]=[];let L=y.clone().lerp(v,M/b),R=w.clone().lerp(v,M/b),I=b-M;for(let U=0;U<=I;U++)U===0&&M===b?x[M][U]=L:x[M][U]=L.clone().lerp(R,U/I)}for(let M=0;M<b;M++)for(let L=0;L<2*(b-M)-1;L++){let R=Math.floor(L/2);L%2===0?(d(x[M][R+1]),d(x[M+1][R]),d(x[M][R])):(d(x[M][R+1]),d(x[M+1][R+1]),d(x[M+1][R]))}}function c(y){let w=new C;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(y),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let y=new C;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let v=m(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let w=o[y+0],v=o[y+2],S=o[y+4],b=Math.max(w,v,S),x=Math.min(w,v,S);b>.9&&x<.1&&(w<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let v=y*3;w.x=e[v+0],w.y=e[v+1],w.z=e[v+2]}function p(){let y=new C,w=new C,v=new C,S=new C,b=new ve,x=new ve,M=new ve;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),b.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),S.copy(y).add(w).add(v).divideScalar(3);let I=m(S);_(b,R+0,y,I),_(x,R+2,w,I),_(M,R+4,v,I)}}function _(y,w,v,S){S<0&&y.x===1&&(o[w]=y.x-1),v.x===0&&v.z===0&&(o[w]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var mo=class n extends el{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jn=class n extends nt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new C,d=new ve,f=new C,p=new C,_=new C,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=t;y++){let w=i+y*h*s,v=Math.sin(w),S=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*S,o.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);let x=l[3*b+0]*v,M=l[3*b+1],L=l[3*b+0]*S;c.push(x,M,L)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let v=w+y*e.length,S=v,b=v+e.length,x=v+e.length+1,M=v+1;r.push(S,b,M),r.push(x,M,b)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Pi=class n extends nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let w=0;w<c;w++){let v=w*u-r;p.push(v,-y,0),_.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,v=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;f.push(w,v,b),f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var In=class n extends nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let y=[],w=g/i,v=o+w*a,S=e*Math.cos(v),b=Math.sqrt(e*e-S*S),x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let L=M/t,R=s+L*r;u.x=-b*Math.cos(R),u.y=S,u.z=b*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(L+x,1-w),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=h[g][y+1],v=h[g][y],S=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&f.push(w,v,b),(g!==i-1||l<Math.PI)&&f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ln=class n extends nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,y,v),l.push(y,w,v)}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ls(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(wd(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mi(n){let e={};for(let t=0;t<n.length;t++){let i=Ls(n[t]);for(let s in i)e[s]=i[s]}return e}function wd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $h(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Qi={clone:Ls,merge:mi},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(s.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xr=class extends ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mt=class extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},go=class extends mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var tl=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Da(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Qn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=e,a=2*t-i;break;case _h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:o=e,l=2*i-t;break;case _h:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*_+.5*p,v=f*m-f*_;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+w*o[l+S]+v*o[u+S];return r}},sl=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},rl=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends Qn{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],w=u[g+1],v=e*d+p*2,S=h[v],b=h[v+1],x=Wm(i,t,y,S,s);r[p]=pf(x,_,w,b,m)}return r}};function pf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Vm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Wm(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=pf(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Vm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Da(e.settings)&&(i.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Da(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Da(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Oe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&im(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Td(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ed(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=qa;var es=class extends Ii{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=eo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};al.prototype.ValueTypeName="color";var ll=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};ll.prototype.ValueTypeName="number";var cl=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ht.slerpFlat(r,0,o,c-a,o,c,l);return r}},xo=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ii{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=eo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new ul,dl=class{constructor(e){this.manager=e!==void 0?e:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_o=class extends vo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new Xe,Ad=new C,Rd=new C,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ad),Rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fa=new C,Na=new Ht,on=new C,yo=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Na,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Na,on.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fa,Na,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Na,on.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yn=new C,Cd=new ve,Pd=new ve,ri=class extends yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Pd),t.subVectors(Pd,Cd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ji=class extends yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends fl{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Es=class extends nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var sr=-90,rr=1,_r=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new ri(sr,rr,e,t);r.layers=this.layers,this.add(r);let o=new ri(sr,rr,e,t);o.layers=this.layers,this.add(o);let a=new ri(sr,rr,e,t);a.layers=this.layers,this.add(a);let l=new ri(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new ri(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pl=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=$m.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function $m(){this._document.hidden===!1&&this.reset()}var qh="\\[\\]\\.:\\/",qm=new RegExp("["+qh+"]","g"),Xh="[^"+qh+"]",Xm="[^"+qh.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",Xh),Zm=/(WCOD+)?/.source.replace("WCOD",Xm),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),Jm=new RegExp("^"+Ym+Zm+Km+jm+"$"),Qm=["material","materials","bones","map"],Mh=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(e){let t=Jm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Mh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ky=new Float32Array(1);var Qh=class Qh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Qh.prototype.isMatrix2=!0;var Sh=Qh;function Yh(n,e,t,i){let s=e0(i);switch(t){case Fh:return n*e;case ns:return n*e/s.components*s.byteLength;case Sl:return n*e/s.components*s.byteLength;case ss:return n*e*2/s.components*s.byteLength;case wl:return n*e*2/s.components*s.byteLength;case Nh:return n*e*3/s.components*s.byteLength;case Li:return n*e*4/s.components*s.byteLength;case Tl:return n*e*4/s.components*s.byteLength;case Po:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(n,16)*Math.max(e,8)/4;case El:case Rl:return Math.max(n,8)*Math.max(e,8)/2;case Pl:case Il:case Dl:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Fo:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Kl:case jl:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ql:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*8;case No:case tc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(n){switch(n){case pi:case Ph:return{byteLength:1,components:1};case wr:case Ih:case Tt:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case Ji:case yl:case zi:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kf(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function r0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var o0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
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
#endif`,$0=`#ifdef USE_FOG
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#endif`,J0=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,ng=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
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
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,kx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:d0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:_0,bumpmap_pars_fragment:y0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:E0,color_pars_vertex:A0,color_vertex:R0,common:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:F0,colorspace_fragment:N0,colorspace_pars_fragment:U0,envmap_fragment:k0,envmap_common_pars_fragment:B0,envmap_pars_fragment:O0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:j0,envmap_vertex:H0,fog_vertex:G0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:$0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:X0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:Z0,lights_pars_begin:K0,lights_toon_fragment:J0,lights_toon_pars_fragment:Q0,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ig,lights_physical_pars_fragment:ng,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,lightprobes_pars_fragment:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:vg,morphcolor_vertex:_g,morphnormal_vertex:yg,morphtarget_pars_vertex:bg,morphtarget_vertex:Mg,normal_fragment_begin:Sg,normal_fragment_maps:wg,normal_pars_fragment:Tg,normal_pars_vertex:Eg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Fg,premultiplied_alpha_fragment:Ng,project_vertex:Ug,dithering_fragment:kg,dithering_pars_fragment:Bg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Wg,skinbase_vertex:$g,skinning_pars_vertex:qg,skinning_vertex:Xg,skinnormal_vertex:Yg,specularmap_fragment:Zg,specularmap_pars_fragment:Kg,tonemapping_fragment:jg,tonemapping_pars_fragment:Jg,transmission_fragment:Qg,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:ix,uv_vertex:nx,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:dx,distance_vert:fx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:vx,meshbasic_vert:_x,meshbasic_frag:yx,meshlambert_vert:bx,meshlambert_frag:Mx,meshmatcap_vert:Sx,meshmatcap_frag:wx,meshnormal_vert:Tx,meshnormal_frag:Ex,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Dx,points_frag:Fx,shadow_vert:Nx,shadow_frag:Ux,sprite_vert:kx,sprite_frag:Bx},be={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},mn={basic:{uniforms:mi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:mi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:mi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:mi([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:mi([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:mi([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:mi([be.points,be.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:mi([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:mi([be.common,be.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:mi([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:mi([be.sprite,be.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:mi([be.common,be.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:mi([be.lights,be.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};mn.physical={uniforms:mi([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var sc={r:0,b:0,g:0},Ox=new Xe,Bf=new He;Bf.set(-1,0,0,0,1,0,0,0,1);function zx(n,e,t,i,s,r){let o=new Te(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let v=y.backgroundBlurriness>0;w=e.get(w,v)}return w}function p(y){let w=!1,v=f(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,w){let v=f(w);v&&v.isCubeTexture?(c===void 0&&(c=new Ve(new Si(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:Ls(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=tt.getTransfer(v.colorSpace)!==ut,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ve(new Pi(2,2),new ft({name:"BackgroundMaterial",uniforms:Ls(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=tt.getTransfer(v.colorSpace)!==ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(sc,$h(n)),t.buffers.color.setClear(sc.r,sc.g,sc.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function Hx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,U,O,D,F){let N=!1,B=u(I,D,O,U);r!==B&&(r=B,c(r.object)),N=f(I,D,O,F),N&&p(I,D,O,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(I,U,O,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,U,O,D){let F=D.wireframe===!0,N=i[U.id];N===void 0&&(N={},i[U.id]=N);let B=I.isInstancedMesh===!0?I.id:0,X=N[B];X===void 0&&(X={},N[B]=X);let H=X[O.id];H===void 0&&(H={},X[O.id]=H);let q=H[F];return q===void 0&&(q=d(l()),H[F]=q),q}function d(I){let U=[],O=[],D=[];for(let F=0;F<t;F++)U[F]=0,O[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,U,O,D){let F=r.attributes,N=U.attributes,B=0,X=O.getAttributes();for(let H in X)if(X[H].location>=0){let Q=F[H],ge=N[H];if(ge===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),Q===void 0||Q.attribute!==ge||ge&&Q.data!==ge.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(I,U,O,D){let F={},N=U.attributes,B=0,X=O.getAttributes();for(let H in X)if(X[H].location>=0){let Q=N[H];Q===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let ge={};ge.attribute=Q,Q&&Q.data&&(ge.data=Q.data),F[H]=ge,B++}r.attributes=F,r.attributesNum=B,r.index=D}function _(){let I=r.newAttributes;for(let U=0,O=I.length;U<O;U++)I[U]=0}function m(I){g(I,0)}function g(I,U){let O=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;O[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),F[I]!==U&&(n.vertexAttribDivisor(I,U),F[I]=U)}function y(){let I=r.newAttributes,U=r.enabledAttributes;for(let O=0,D=U.length;O<D;O++)U[O]!==I[O]&&(n.disableVertexAttribArray(O),U[O]=0)}function w(I,U,O,D,F,N,B){B===!0?n.vertexAttribIPointer(I,U,O,F,N):n.vertexAttribPointer(I,U,O,D,F,N)}function v(I,U,O,D){_();let F=D.attributes,N=O.getAttributes(),B=U.defaultAttributeValues;for(let X in N){let H=N[X];if(H.location>=0){let q=F[X];if(q===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let Q=q.normalized,ge=q.itemSize,Ie=e.get(q);if(Ie===void 0)continue;let K=Ie.buffer,te=Ie.type,de=Ie.bytesPerElement,_e=te===n.INT||te===n.UNSIGNED_INT||q.gpuType===yl;if(q.isInterleavedBufferAttribute){let se=q.data,we=se.isInterleavedBuffer===!0?se.stride:se.itemSize,at=q.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Le=0;Le<H.locationSize;Le++)g(H.location+Le,se.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Le=0;Le<H.locationSize;Le++)m(H.location+Le);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Le=0;Le<H.locationSize;Le++)w(H.location+Le,ge/H.locationSize,te,Q,we*de,(at+ge/H.locationSize*Le)*de,_e)}else{if(q.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)g(H.location+se,q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let se=0;se<H.locationSize;se++)m(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,K);for(let se=0;se<H.locationSize;se++)w(H.location+se,ge/H.locationSize,te,Q,ge*de,ge/H.locationSize*se*de,_e)}}else if(B!==void 0){let Q=B[X];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(H.location,Q);break;case 3:n.vertexAttrib3fv(H.location,Q);break;case 4:n.vertexAttrib4fv(H.location,Q);break;default:n.vertexAttrib1fv(H.location,Q)}}}}y()}function S(){L();for(let I in i){let U=i[I];for(let O in U){let D=U[O];for(let F in D){let N=D[F];for(let B in N)h(N[B].object),delete N[B];delete D[F]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let O in U){let D=U[O];for(let F in D){let N=D[F];for(let B in N)h(N[B].object),delete N[B];delete D[F]}}delete i[I.id]}function x(I){for(let U in i){let O=i[U];for(let D in O){let F=O[D];if(F[I.id]===void 0)continue;let N=F[I.id];for(let B in N)h(N[B].object),delete N[B];delete F[I.id]}}}function M(I){for(let U in i){let O=i[U],D=I.isInstancedMesh===!0?I.id:0,F=O[D];if(F!==void 0){for(let N in F){let B=F[N];for(let X in B)h(B[X].object),delete B[X];delete F[N]}delete O[D],Object.keys(O).length===0&&delete i[U]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Gx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Vx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Li&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Tt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pi&&x!==zi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:S,samples:b}}function Wx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ci,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,w=y*4,v=g.clippingState||null;l.value=v,v=h(p,d,w,f);for(let S=0;S!==w;++S)v[S]=t[S];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,v=f;w!==_;++w,v+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Bo=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new ft({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:Dn});r.uniforms.tEquirect.value=t;let o=new Ve(s,r),a=t.minFilter;return t.minFilter===Oi&&(t.minFilter=wt),new _r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},gf=256,$x=3,qx=20,Of=256,zf=16,Xx=3,Yx=new C,Zx=new Te,Er=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Ve(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Yx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Zx));let m=new _r(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gf,Gh(e))}_fromTexture(e,t){e.mapping===Ps||e.mapping===Sr?this._setSize(e.image.length===0?gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=xf(e,!1,!1),i=Math.log2(e)-$x;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ps||e.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Kx(),this._integrationMaterial=jx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Xx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Of*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function xf(n,e,t){return new Bo(n,{minFilter:Oi,generateMipmaps:e,type:Tt,colorSpace:to,depthBuffer:t})}function Oo(n,e,t){return new ft({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:ai,blending:Dn,depthTest:!1,depthWrite:!1})}function Kx(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function jx(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function Jx(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function vf(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===xl||f===vl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Bo(p.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===xl||f===vl,_=f===Ps||f===Sr;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Er(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Er(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===xl?d.mapping=Ps:f===vl&&(d.mapping=Sr),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ev(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ms("WebGLRenderer: "+i+" extension not supported."),s}}}function tv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?co:lo,v=new w(Math.ceil(y/3)*6,1),S=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,L=0;M<y;M+=3){let R=x[M+0],I=x[M+1],U=x[M+2];S[L++]=R,S[L++]=I,S[L++]=I,S[L++]=U,S[L++]=U,S[L++]=R}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let L=x+0,R=x+1,I=x+2;S[M++]=L,S[M++]=R,S[M++]=R,S[M++]=I,S[M++]=I,S[M++]=L}}v.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,v)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function iv(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function sv(n,e,t){let i=new WeakMap,s=new vt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let L=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let v=a.attributes.position.count*w,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*S*4*u),x=new ro(b,v,S,u);x.type=zi,x.needsUpdate=!0;let M=w*4;for(let R=0;R<u;R++){let I=m[R],U=g[R],O=y[R],D=v*S*4*R;for(let F=0;F<I.count;F++){let N=F*M;f===!0&&(s.fromBufferAttribute(I,F),b[D+N+0]=s.x,b[D+N+1]=s.y,b[D+N+2]=s.z,b[D+N+3]=0),p===!0&&(s.fromBufferAttribute(U,F),b[D+N+4]=s.x,b[D+N+5]=s.y,b[D+N+6]=s.z,b[D+N+7]=0),_===!0&&(s.fromBufferAttribute(O,F),b[D+N+8]=s.x,b[D+N+9]=s.y,b[D+N+10]=s.z,b[D+N+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ve(v,S)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function rv(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ov={[So]:"LINEAR_TONE_MAPPING",[wo]:"REINHARD_TONE_MAPPING",[To]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[Ro]:"NEUTRAL_TONE_MAPPING",[Eo]:"CUSTOM_TONE_MAPPING"};function av(n,e,t,i,s,r){let o=new bt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new nt;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let u=new xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ve(h,u),f=new ji(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,w=[],v=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(S,b)}},this.setEffects=function(S){w=S,v=w.length>0&&w[0].isRenderPass===!0;let b=o.width,x=o.height;w.length>0&&a===null&&(a=new bt(b,x,{type:Tt,depthBuffer:!1,stencilBuffer:!1}),l=new bt(b,x,{type:Tt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(L=>L.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Pn(b,x),r===!0&&(c.format=Nn,c.type=Is)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let L=0;L<w.length;L++){let R=w[L];R.setSize&&R.setSize(b,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===dn&&w.length===0)return!1;if(y=b,b!==null){let x=b.width,M=b.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return v===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=dn,!0},this.hasRenderPass=function(){return v},this.end=function(S,b){S.toneMapping=g,m=!0;let x=o,M=a;for(let L=0;L<w.length;L++){let R=w[L];R.enabled!==!1&&(R.render(S,M,x,b),R.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},tt.getTransfer(p)===ut&&(u.defines.SRGB_TRANSFER="");let L=ov[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Hf=new _i,Gf=new Pn(1,1),Vf=new fo(1),Wf=new ro,$f=new Za,qf=new uo,yf=[],bf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),wf=new Float32Array(4);function Ar(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ac(n,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;wf.set(i),n.uniformMatrix2fv(this.addr,!1,wf),Zt(t,i)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Sf.set(i),n.uniformMatrix3fv(this.addr,!1,Sf),Zt(t,i)}}function pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Mf.set(i),n.uniformMatrix4fv(this.addr,!1,Mf),Zt(t,i)}}function mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function _v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function lc(n){return n.version===0&&(n.compareFunction=Bh,n.needsUpdate=!0),n}function Sv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=lc(Gf):r=Hf,t.setTexture2D(e||r,s)}function wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$f,s)}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=lc(Vf):r=qf,t.setTextureCube(e||r,s)}function Ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wf,s)}function Av(n){switch(n){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return vv;case 5125:return _v;case 36294:return yv;case 36295:return bv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Ev}}function Rv(n,e){n.uniform1fv(this.addr,e)}function Cv(n,e){let t=Ar(e,this.size,2);n.uniform2fv(this.addr,t)}function Pv(n,e){let t=Ar(e,this.size,3);n.uniform3fv(this.addr,t)}function Iv(n,e){let t=Ar(e,this.size,4);n.uniform4fv(this.addr,t)}function Lv(n,e){let t=Ar(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Dv(n,e){let t=Ar(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fv(n,e){let t=Ar(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nv(n,e){n.uniform1iv(this.addr,e)}function Uv(n,e){n.uniform2iv(this.addr,e)}function kv(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function Ov(n,e){n.uniform1uiv(this.addr,e)}function zv(n,e){n.uniform2uiv(this.addr,e)}function Hv(n,e){n.uniform3uiv(this.addr,e)}function Gv(n,e){n.uniform4uiv(this.addr,e)}function Vv(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=lc(Gf):o=Hf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wv(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$f,r[o])}function $v(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=lc(Vf):o=qf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qv(n,e,t){let i=this.cache,s=e.length,r=ac(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wf,r[o])}function Xv(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Fv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return kv;case 35669:case 35673:return Bv;case 5125:return Ov;case 36294:return zv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return qv}}var iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}},nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Tf(n,e){n.seq.push(e),n.map[e.id]=e}function Yv(n,e,t){let i=n.name,s=i.length;for(eu.lastIndex=0;;){let r=eu.exec(i),o=eu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tf(t,c===void 0?new iu(a,n,e):new nu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new su(a),Tf(t,u)),t=u}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Yv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ef(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zv=37297,Kv=0;function jv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Af=new He;function Jv(n){tt._getMatrix(Af,tt.workingColorSpace,n);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case io:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+jv(n.getShaderSource(e),a)}else return r}function Qv(n,e){let t=Jv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e_={[So]:"Linear",[wo]:"Reinhard",[To]:"Cineon",[Cs]:"ACESFilmic",[Ao]:"AgX",[Ro]:"Neutral",[Eo]:"Custom"};function t_(n,e){let t=e_[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new C;function i_(){tt.getLuminanceCoefficients(rc);let n=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function s_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function r_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ko(n){return n!==""}function Cf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(o_,a_)}function a_(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ru(t)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(n){return n.replace(l_,c_)}function c_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var h_={[As]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function u_(n){return h_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d_={[Sr]:"ENVMAP_MODE_REFRACTION"};function f_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":d_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p_={[Rh]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function m_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":p_[n.combine]||"ENVMAP_BLENDING_NONE"}function g_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=u_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(t),u=m_(t),d=n_(t),f=s_(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ko).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(_=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dn?"#define TONE_MAPPING":"",t.toneMapping!==dn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==dn?t_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),i_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=ru(o),o=Cf(o,t),o=Pf(o,t),a=ru(a),a=Cf(a,t),a=Pf(a,t),o=If(o),a=If(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,w=g+m+a,v=Ef(s,s.VERTEX_SHADER,y),S=Ef(s,s.FRAGMENT_SHADER,w);s.attachShader(p,v),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(S)||"",D=I.trim(),F=U.trim(),N=O.trim(),B=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,S);else{let H=Rf(s,v,"vertex"),q=Rf(s,S,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+H+`
`+q)}else D!==""?Ue("WebGLProgram: Program Info Log:",D):(F===""||N==="")&&(X=!1);X&&(R.diagnostics={runnable:B,programLog:D,vertexShader:{log:F,prefix:_},fragmentShader:{log:N,prefix:m}})}s.deleteShader(v),s.deleteShader(S),x=new Tr(s,p),M=r_(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Zv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var x_=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new au(e),t.set(e,i)),i}},au=class{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}};function v_(n){return n===ss||n===Fo||n===No}function __(n,e,t,i,s,r){let o=new oo,a=new ou,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,L,R,I,U){let O=R.fog,D=I.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||F,N),X=d[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=q!==void 0?q.length:0,ge=0;D.morphAttributes.position!==void 0&&(ge=1),D.morphAttributes.normal!==void 0&&(ge=2),D.morphAttributes.color!==void 0&&(ge=3);let Ie,K,te,de;if(X){let ye=mn[X];Ie=ye.vertexShader,K=ye.fragmentShader}else{Ie=x.vertexShader,K=x.fragmentShader;let ye=a.getVertexShaderStage(x),xt=a.getFragmentShaderStage(x);a.update(x,ye,xt),te=ye.id,de=xt.id}let _e=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,at=I.isBatchedMesh===!0,Le=!!x.map,Be=!!x.matcap,qe=!!B,Ze=qe&&B.isPMREMTexture===!0,_t=!!x.aoMap,Mt=!!x.lightMap,kt=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,Je=!!x.displacementMap,ht=!!x.emissiveMap,Bt=!!x.metalnessMap,ni=!!x.roughnessMap,Nt=x.anisotropy>0,G=x.clearcoat>0,Ni=x.diffuseRoughness>0,Pt=x.dispersion>0,It=x.retroreflectivity>0,xe=x.iridescence>0,$t=x.sheen>0,ke=x.transmission>0,Ge=Nt&&!!x.anisotropyMap,P=G&&!!x.clearcoatMap,T=G&&!!x.clearcoatNormalMap,W=G&&!!x.clearcoatRoughnessMap,re=Ni&&!!x.diffuseRoughnessMap,ie=xe&&!!x.iridescenceMap,le=xe&&!!x.iridescenceThicknessMap,pe=$t&&!!x.sheenColorMap,j=$t&&!!x.sheenRoughnessMap,J=!!x.specularMap,he=!!x.specularColorMap,k=!!x.specularIntensityMap,ee=ke&&!!x.transmissionMap,Z=ke&&!!x.thicknessMap,ue=!!x.gradientMap,ae=!!x.alphaMap,ce=x.alphaTest>0,De=!!x.alphaHash,je=!!x.extensions,oe=dn;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Fe=Ze?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ke={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:K,defines:x.defines,customVertexShaderID:te,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:at,batchingColor:at&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:Be,envMap:qe,envMapMode:qe&&B.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Fe.length-1:null,envMapSize:Ze?Fe[0].width:null,aoMap:_t,lightMap:Mt,bumpMap:kt,normalMap:gt,displacementMap:Je,emissiveMap:ht,normalMapObjectSpace:gt&&x.normalMapType===ef,normalMapTangentSpace:gt&&x.normalMapType===ic,packedNormalMap:gt&&x.normalMapType===ic&&v_(x.normalMap.format),metalnessMap:Bt,roughnessMap:ni,anisotropy:Nt,anisotropyMap:Ge,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Ni,diffuseRoughnessMap:re,dispersion:Pt,retroreflection:It,iridescence:xe,iridescenceMap:ie,iridescenceThicknessMap:le,sheen:$t,sheenColorMap:pe,sheenRoughnessMap:j,specularMap:J,specularColorMap:he,specularIntensityMap:k,transmission:ke,transmissionMap:ee,thicknessMap:Z,gradientMap:ue,opaque:x.transparent===!1&&x.blending===br&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:De,combine:x.combine,mapUv:Le&&f(x.map.channel),aoMapUv:_t&&f(x.aoMap.channel),lightMapUv:Mt&&f(x.lightMap.channel),bumpMapUv:kt&&f(x.bumpMap.channel),normalMapUv:gt&&f(x.normalMap.channel),displacementMapUv:Je&&f(x.displacementMap.channel),emissiveMapUv:ht&&f(x.emissiveMap.channel),metalnessMapUv:Bt&&f(x.metalnessMap.channel),roughnessMapUv:ni&&f(x.roughnessMap.channel),anisotropyMapUv:Ge&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:he&&f(x.specularColorMap.channel),specularIntensityMapUv:k&&f(x.specularIntensityMap.channel),transmissionMapUv:ee&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||Nt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Le||ae),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ii,flipSided:x.side===ai,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)M.push(L),M.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=d[x.type],L;if(M){let R=mn[M];L=Qi.clone(R.uniforms)}else L=x.uniforms;return L}function w(x,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new g_(n,M,x,s),c.push(L),h.set(M,L)),L}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:b}}function y_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function b_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ff(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,f,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,f,p,_,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,_,m,g){let y=a(d,f,p,_,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||b_),i.length>1&&i.sort(f||Df),s.length>1&&s.sort(f||Df)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function M_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ff,n.set(i,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function S_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Te};break;case"SpotLight":t={position:new C,direction:new C,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function w_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var T_=0;function E_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function A_(n){let e=new S_,t=w_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new Xe,o=new Xe;function a(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,y=0,w=0,v=0,S=0,b=0,x=0,M=0,L=0,R=0;c.sort(E_);for(let U=0,O=c.length;U<O;U++){let D=c[U],F=D.color,N=D.intensity,B=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ss?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],N);R++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=X;let ge=q.getViewportCount();for(let Ie=0;Ie<ge;Ie++)i.sunShadowMatrix[_+Ie]=q.getMatrix(Ie),i.sunShadowCascade[_+Ie]=q._cascadeData[Ie];_+=ge,p++}i.sun[f]=H,f++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=D.shadow.matrix,S++}i.directional[m]=H,m++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(F).multiplyScalar(N),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[y]=H;let q=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,q.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[y]=q.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[y]=Q,i.spotShadowMap[y]=X,x++}y++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(F).multiplyScalar(N),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=H,w++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=H,g++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(N),H.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[v]=H,v++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==w||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==M||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=y,I.rectAreaLength=w,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=M,I.numLightProbes=R,i.version=T_++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Nf(n){let e=new A_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nf(n),e.set(s,[a])):r>=o.length?(a=new Nf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`,I_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],L_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Uf=new Xe,Uo=new C,tu=new C;function D_(n,e,t){let i=new jn,s=new ve,r=new ve,o=new vt,a=new tl,l=new il,c={},h=t.maxTextureSize,u={[is]:ai,[ai]:is,[ii]:ii},d=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:C_,fragmentShader:P_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new nt;p.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ve(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(b,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Dd&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Dn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=b.length;D<F;D++){let N=b[D],B=N.shadow;if(B===void 0){Ue("WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===yr){if(N.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new bt(s.x,s.y,{format:ss,type:Tt,minFilter:wt,magFilter:wt,generateMipmaps:!1}),B.map.texture.name=N.name+".shadowMap",B.map.depthTexture=new Pn(s.x,s.y,zi),B.map.depthTexture.name=N.name+".shadowMapDepth",B.map.depthTexture.format=Cn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ti,B.map.depthTexture.magFilter=ti}else N.isPointLight?(B.map=new Bo(s.x),B.map.depthTexture=new fo(s.x,Ji)):(B.map=new bt(s.x,s.y),B.map.depthTexture=new Pn(s.x,s.y,Ji)),B.map.depthTexture.name=N.name+".shadowMap",B.map.depthTexture.format=Cn,this.type===As?(B.map.depthTexture.compareFunction=H?kh:Uh,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ti,B.map.depthTexture.magFilter=ti);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();N.isPointLight!==!0&&B.updateMatrices(N,M);let Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ge=0;ge<q;ge++){let Ie=B.getCamera(ge);if(N.isPointLight){let K=B.camera,te=B.matrix,de=N.distance||K.far;de!==K.far&&(K.far=de,K.updateProjectionMatrix()),Uo.setFromMatrixPosition(N.matrixWorld),K.position.copy(Uo),tu.copy(K.position),tu.add(I_[ge]),K.up.copy(L_[ge]),K.lookAt(tu),K.updateMatrixWorld(),te.makeTranslation(-Uo.x,-Uo.y,-Uo.z),Uf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Uf,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(B.map),n.clear());let K=B.getViewport(ge);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o)}i=B.getFrustum(ge),v(x,M,Ie,N,Q,this.type)}B.isPointLightShadow!==!0&&this.type===yr&&y(B,M),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,I)};function y(b,x){let M=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new bt(s.x,s.y,{format:ss,type:Tt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,M,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,M,f,_,null)}function w(b,x,M,L){let R=null,I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,O=x.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let F=D[O];F===void 0&&(F=R.clone(),D[O]=F,x.addEventListener("dispose",S)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,L===yr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=n.properties.get(R);U.light=M}return R}function v(b,x,M,L,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===yr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let D=e.update(b),F=b.material;if(Array.isArray(F)){let N=D.groups;for(let B=0,X=N.length;B<X;B++){let H=N[B],q=F[H.materialIndex];if(q&&q.visible){let Q=w(b,q,L,I);b.onBeforeShadow(n,b,x,M,D,Q,H),n.renderBufferDirect(M,null,D,Q,b,H),b.onAfterShadow(n,b,x,M,D,Q,H)}}}else if(F.visible){let N=w(b,F,L,I);b.onBeforeShadow(n,b,x,M,D,N,null),n.renderBufferDirect(M,null,D,N,b,null),b.onAfterShadow(n,b,x,M,D,N,null)}}let O=b.children;for(let D=0,F=O.length;D<F;D++)v(O[D],x,M,L,R,I)}function S(b){b.target.removeEventListener("dispose",S);for(let M in c){let L=c[M],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function F_(n,e){function t(){let k=!1,ee=new vt,Z=null,ue=new vt(0,0,0,0);return{setMask:function(ae){Z!==ae&&!k&&(n.colorMask(ae,ae,ae,ae),Z=ae)},setLocked:function(ae){k=ae},setClear:function(ae,ce,De,je,oe){oe===!0&&(ae*=je,ce*=je,De*=je),ee.set(ae,ce,De,je),ue.equals(ee)===!1&&(n.clearColor(ae,ce,De,je),ue.copy(ee))},reset:function(){k=!1,Z=null,ue.set(-1,0,0,0)}}}function i(){let k=!1,ee=!1,Z=null,ue=null,ae=null;return{setReversed:function(ce){if(ee!==ce){let De=e.get("EXT_clip_control");ce?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ee=ce;let je=ae;ae=null,this.setClear(je)}},getReversed:function(){return ee},setTest:function(ce){ce?se(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!k&&(n.depthMask(ce),Z=ce)},setFunc:function(ce){if(ee&&(ce=uf[ce]),ue!==ce){switch(ce){case Ba:n.depthFunc(n.NEVER);break;case Oa:n.depthFunc(n.ALWAYS);break;case za:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Ga:n.depthFunc(n.GEQUAL);break;case Va:n.depthFunc(n.GREATER);break;case Wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ce}},setLocked:function(ce){k=ce},setClear:function(ce){ae!==ce&&(ae=ce,ee&&(ce=1-ce),n.clearDepth(ce))},reset:function(){k=!1,Z=null,ue=null,ae=null,ee=!1}}}function s(){let k=!1,ee=null,Z=null,ue=null,ae=null,ce=null,De=null,je=null,oe=null;return{setTest:function(Fe){k||(Fe?se(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(Fe){ee!==Fe&&!k&&(n.stencilMask(Fe),ee=Fe)},setFunc:function(Fe,Ke,ye){(Z!==Fe||ue!==Ke||ae!==ye)&&(n.stencilFunc(Fe,Ke,ye),Z=Fe,ue=Ke,ae=ye)},setOp:function(Fe,Ke,ye){(ce!==Fe||De!==Ke||je!==ye)&&(n.stencilOp(Fe,Ke,ye),ce=Fe,De=Ke,je=ye)},setLocked:function(Fe){k=Fe},setClear:function(Fe){oe!==Fe&&(n.clearStencil(Fe),oe=Fe)},reset:function(){k=!1,ee=null,Z=null,ue=null,ae=null,ce=null,De=null,je=null,oe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,w=null,v=null,S=null,b=null,x=null,M=new Te(0,0,0),L=0,R=!1,I=null,U=null,O=null,D=null,F=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=X>=2);let q=null,Q={},ge=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),K=new vt().fromArray(ge),te=new vt().fromArray(Ie);function de(k,ee,Z,ue){let ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(k,ce),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<Z;De++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(ee+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}let _e={};_e[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(ar),kt(!1),gt(wh),se(n.CULL_FACE),_t(Dn);function se(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function we(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function at(k,ee){return d[k]!==ee?(n.bindFramebuffer(k,ee),d[k]=ee,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ee),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Le(k,ee){let Z=p,ue=!1;if(k){Z=f.get(ee),Z===void 0&&(Z=[],f.set(ee,Z));let ae=k.textures;if(Z.length!==ae.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,De=ae.length;ce<De;ce++)Z[ce]=n.COLOR_ATTACHMENT0+ce;Z.length=ae.length,ue=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ue=!0);ue&&n.drawBuffers(Z)}function Be(k){return _!==k?(n.useProgram(k),_=k,!0):!1}let qe={[Rs]:n.FUNC_ADD,[Fd]:n.FUNC_SUBTRACT,[Nd]:n.FUNC_REVERSE_SUBTRACT};qe[Ud]=n.MIN,qe[kd]=n.MAX;let Ze={[Bd]:n.ZERO,[Mo]:n.ONE,[Od]:n.SRC_COLOR,[Ah]:n.SRC_ALPHA,[$d]:n.SRC_ALPHA_SATURATE,[Vd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[Mr]:n.ONE_MINUS_SRC_ALPHA,[Wd]:n.ONE_MINUS_DST_COLOR,[Gd]:n.ONE_MINUS_DST_ALPHA,[qd]:n.CONSTANT_COLOR,[Xd]:n.ONE_MINUS_CONSTANT_COLOR,[Yd]:n.CONSTANT_ALPHA,[Zd]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(k,ee,Z,ue,ae,ce,De,je,oe,Fe){if(k===Dn){m===!0&&(we(n.BLEND),m=!1);return}if(m===!1&&(se(n.BLEND),m=!0),k!==gl){if(k!==g||Fe!==R){if((y!==Rs||S!==Rs)&&(n.blendEquation(n.FUNC_ADD),y=Rs,S=Rs),Fe)switch(k){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fn:n.blendFunc(n.ONE,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",k);break}else switch(k){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Th:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",k);break}w=null,v=null,b=null,x=null,M.set(0,0,0),L=0,g=k,R=Fe}return}ae=ae||ee,ce=ce||Z,De=De||ue,(ee!==y||ae!==S)&&(n.blendEquationSeparate(qe[ee],qe[ae]),y=ee,S=ae),(Z!==w||ue!==v||ce!==b||De!==x)&&(n.blendFuncSeparate(Ze[Z],Ze[ue],Ze[ce],Ze[De]),w=Z,v=ue,b=ce,x=De),(je.equals(M)===!1||oe!==L)&&(n.blendColor(je.r,je.g,je.b,oe),M.copy(je),L=oe),g=k,R=!1}function Mt(k,ee){k.side===ii?we(n.CULL_FACE):se(n.CULL_FACE);let Z=k.side===ai;ee&&(Z=!Z),kt(Z),k.blending===br&&k.transparent===!1?_t(Dn):_t(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ue=k.stencilWrite;a.setTest(ue),ue&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ht(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(k){I!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),I=k)}function gt(k){k!==Id?(se(n.CULL_FACE),k!==U&&(k===wh?n.cullFace(n.BACK):k===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),U=k}function Je(k){k!==O&&(B&&n.lineWidth(k),O=k)}function ht(k,ee,Z){k?(se(n.POLYGON_OFFSET_FILL),(D!==ee||F!==Z)&&(D=ee,F=Z,o.getReversed()&&(ee=-ee,Z=-Z),n.polygonOffset(ee,Z))):we(n.POLYGON_OFFSET_FILL)}function Bt(k){k?se(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function ni(k){k===void 0&&(k=n.TEXTURE0+N-1),q!==k&&(n.activeTexture(k),q=k)}function Nt(k,ee,Z){Z===void 0&&(q===null?Z=n.TEXTURE0+N-1:Z=q);let ue=Q[Z];ue===void 0&&(ue={type:void 0,texture:void 0},Q[Z]=ue),(ue.type!==k||ue.texture!==ee)&&(q!==Z&&(n.activeTexture(Z),q=Z),n.bindTexture(k,ee||_e[k]),ue.type=k,ue.texture=ee)}function G(){let k=Q[q];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ni(){try{n.compressedTexImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function It(){try{n.texSubImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function xe(){try{n.texSubImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function Ge(){try{n.texStorage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function P(){try{n.texStorage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function T(){try{n.texImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function W(){try{n.texImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function re(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function ie(k,ee){u[k]!==ee&&(n.pixelStorei(k,ee),u[k]=ee)}function le(k){K.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function pe(k){te.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function j(k,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let ue=Z.get(k);ue===void 0&&(ue=n.getUniformBlockIndex(ee,k.name),n.uniformBlockBinding(ee,ue,ue),Z.set(k,ue))}function J(k,ee,Z){let ae=c.get(ee).get(k);l[ae]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,Z),l[ae]=Z)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,Q={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,w=null,v=null,S=null,b=null,x=null,M=new Te(0,0,0),L=0,R=!1,I=null,U=null,O=null,D=null,F=null,K.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:we,bindFramebuffer:at,drawBuffers:Le,useProgram:Be,setBlending:_t,setMaterial:Mt,setFlipSided:kt,setCullFace:gt,setLineWidth:Je,setPolygonOffset:ht,setScissorTest:Bt,activeTexture:ni,bindTexture:Nt,unbindTexture:G,compressedTexImage2D:Ni,compressedTexImage3D:Pt,texImage2D:T,texImage3D:W,pixelStorei:ie,getParameter:re,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:Ge,texStorage3D:P,texSubImage2D:It,texSubImage3D:xe,compressedTexSubImage2D:$t,compressedTexSubImage3D:ke,scissor:le,viewport:pe,reset:he}}function N_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):no("canvas")}function y(P,T,W){let re=1,ie=Ge(P);if((ie.width>W||ie.height>W)&&(re=W/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let le=Math.floor(re*ie.width),pe=Math.floor(re*ie.height);d===void 0&&(d=g(le,pe));let j=T?g(le,pe):d;return j.width=le,j.height=pe,j.getContext("2d").drawImage(P,0,0,le,pe),Ue("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+le+"x"+pe+")."),j}else return"data"in P&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function w(P){return P.generateMipmaps}function v(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,T,W,re,ie,le=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(W===n.FLOAT&&(j=n.R32F),W===n.HALF_FLOAT&&(j=n.R16F),W===n.UNSIGNED_BYTE&&(j=n.R8),W===n.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),W===n.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.R8UI),W===n.UNSIGNED_SHORT&&(j=n.R16UI),W===n.UNSIGNED_INT&&(j=n.R32UI),W===n.BYTE&&(j=n.R8I),W===n.SHORT&&(j=n.R16I),W===n.INT&&(j=n.R32I)),T===n.RG&&(W===n.FLOAT&&(j=n.RG32F),W===n.HALF_FLOAT&&(j=n.RG16F),W===n.UNSIGNED_BYTE&&(j=n.RG8),W===n.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),W===n.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RG8UI),W===n.UNSIGNED_SHORT&&(j=n.RG16UI),W===n.UNSIGNED_INT&&(j=n.RG32UI),W===n.BYTE&&(j=n.RG8I),W===n.SHORT&&(j=n.RG16I),W===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGB8UI),W===n.UNSIGNED_SHORT&&(j=n.RGB16UI),W===n.UNSIGNED_INT&&(j=n.RGB32UI),W===n.BYTE&&(j=n.RGB8I),W===n.SHORT&&(j=n.RGB16I),W===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),W===n.UNSIGNED_INT&&(j=n.RGBA32UI),W===n.BYTE&&(j=n.RGBA8I),W===n.SHORT&&(j=n.RGBA16I),W===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),W===n.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let J=le?io:tt.getTransfer(ie);W===n.FLOAT&&(j=n.RGBA32F),W===n.HALF_FLOAT&&(j=n.RGBA16F),W===n.UNSIGNED_BYTE&&(j=J===ut?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),W===n.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(P,T){let W;return P?T===null||T===Ji||T===Is?W=n.DEPTH24_STENCIL8:T===zi?W=n.DEPTH32F_STENCIL8:T===wr&&(W=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===Is?W=n.DEPTH_COMPONENT24:T===zi?W=n.DEPTH_COMPONENT32F:T===wr&&(W=n.DEPTH_COMPONENT16),W}function M(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==wt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),_.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function I(P){O(P.target)}function U(P){D(P.target)}function O(P){P.removeEventListener("dispose",I),R(P),N(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",U),R(P),X(P)}function F(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):O(T))}p.clear(),u.clear()}function N(P){let T=i.get(P);if(T.__webglInit===void 0)return;let W=P.source,re=f.get(W);if(re){let ie=re[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&B(P),Object.keys(re).length===0&&f.delete(W)}i.remove(P)}function B(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let W=P.source,re=f.get(W);delete re[T.__cacheKey],o.memory.textures--}function X(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&O(W),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let le=0;le<T.__webglFramebuffer[ie].length;le++)n.deleteFramebuffer(T.__webglFramebuffer[ie][le]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=P.textures;for(let ie=0,le=re.length;ie<le;ie++){let pe=i.get(re[ie]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(re[ie])}i.remove(P)}let H=0;function q(){H=0}function Q(){return H}function ge(P){H=P}function Ie(){let P=H;return P>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function K(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function te(P,T){let W=i.get(P);if(P.isVideoTexture&&$t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let re=P.image;if(re===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function de(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Mt(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function _e(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Mt(W,P,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function se(P,T){let W=i.get(P);if(P.version>0&&W.__version!==P.version){kt(W,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let we={[an]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[$a]:n.MIRRORED_REPEAT},at={[ti]:n.NEAREST,[Jd]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[wt]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},Le={[nf]:n.NEVER,[Bh]:n.ALWAYS,[sf]:n.LESS,[Uh]:n.LEQUAL,[rf]:n.EQUAL,[kh]:n.GEQUAL,[of]:n.GREATER,[af]:n.NOTEQUAL};function Be(P,T){if(T.type===zi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===wt||T.magFilter===_l||T.magFilter===Co||T.magFilter===Oi||T.minFilter===wt||T.minFilter===_l||T.minFilter===Co||T.minFilter===Oi)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,we[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,we[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,we[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,at[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,at[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ti||T.minFilter!==Co&&T.minFilter!==Oi||T.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function qe(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),L(T));let re=T.source,ie=f.get(re);ie===void 0&&(ie={},f.set(re,ie));let le=K(T);if(le!==P.__cacheKey){ie[le]===void 0&&(ie[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[le].usedTimes++;let pe=ie[P.__cacheKey];pe!==void 0&&(ie[P.__cacheKey].usedTimes--,pe.usedTimes===0&&B(T)),P.__cacheKey=le,P.__webglTexture=ie[le].texture}return W}function Ze(P,T,W){return Math.floor(Math.floor(P/W)/T)}function _t(P,T,W,re){let le=P.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,re,T.data);else{le.sort((k,ee)=>k.start-ee.start);let pe=0;for(let k=1;k<le.length;k++){let ee=le[pe],Z=le[k],ue=ee.start+ee.count,ae=Ze(Z.start,T.width,4),ce=Ze(ee.start,T.width,4);Z.start<=ue+1&&ae===ce&&Ze(Z.start+Z.count-1,T.width,4)===ae?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++pe,le[pe]=Z)}le.length=pe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let k=0,ee=le.length;k<ee;k++){let Z=le[k],ue=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),ce=ue%T.width,De=Math.floor(ue/T.width),je=ae,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,ce,De,je,oe,W,re,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Mt(P,T,W){let re=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=n.TEXTURE_3D);let ie=qe(P,T),le=T.source;t.bindTexture(re,P.__webglTexture,n.TEXTURE0+W);let pe=i.get(le);if(le.version!==pe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let oe=tt.getPrimaries(tt.workingColorSpace),Fe=T.colorSpace===Un?null:tt.getPrimaries(T.colorSpace),Ke=T.colorSpace===Un||oe===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let J=y(T.image,!1,s.maxTextureSize);J=ke(T,J);let he=r.convert(T.format,T.colorSpace),k=r.convert(T.type),ee=b(T.internalFormat,he,k,T.normalized,T.colorSpace,T.isVideoTexture);Be(re,T);let Z,ue=T.mipmaps,ae=T.isVideoTexture!==!0,ce=pe.__version===void 0||ie===!0,De=le.dataReady,je=M(T,J);if(T.isDepthTexture)ee=x(T.format===Nn,T.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,ee,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,ee,J.width,J.height,0,he,k,null));else if(T.isDataTexture)if(ue.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,je,ee,ue[0].width,ue[0].height);for(let oe=0,Fe=ue.length;oe<Fe;oe++)Z=ue[oe],ae?De&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,he,k,Z.data):t.texImage2D(n.TEXTURE_2D,oe,ee,Z.width,Z.height,0,he,k,Z.data);T.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,je,ee,J.width,J.height),De&&_t(T,J,he,k)):t.texImage2D(n.TEXTURE_2D,0,ee,J.width,J.height,0,he,k,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,ee,ue[0].width,ue[0].height,J.depth);for(let oe=0,Fe=ue.length;oe<Fe;oe++)if(Z=ue[oe],T.format!==Li)if(he!==null)if(ae){if(De)if(T.layerUpdates.size>0){let Ke=Yh(Z.width,Z.height,T.format,T.type);for(let ye of T.layerUpdates){let xt=Z.data.subarray(ye*Ke/Z.data.BYTES_PER_ELEMENT,(ye+1)*Ke/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,Z.width,Z.height,1,he,xt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,J.depth,he,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ee,Z.width,Z.height,J.depth,0,Z.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,J.depth,he,k,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ee,Z.width,Z.height,J.depth,0,he,k,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,je,ee,ue[0].width,ue[0].height);for(let oe=0,Fe=ue.length;oe<Fe;oe++)Z=ue[oe],T.format!==Li?he!==null?ae?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,he,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ee,Z.width,Z.height,0,Z.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?De&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,he,k,Z.data):t.texImage2D(n.TEXTURE_2D,oe,ee,Z.width,Z.height,0,he,k,Z.data)}else if(T.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,ee,J.width,J.height,J.depth),De)if(T.layerUpdates.size>0){let oe=Yh(J.width,J.height,T.format,T.type);for(let Fe of T.layerUpdates){let Ke=J.data.subarray(Fe*oe/J.data.BYTES_PER_ELEMENT,(Fe+1)*oe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,J.width,J.height,1,he,k,Ke)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,k,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,J.width,J.height,J.depth,0,he,k,J.data);else if(T.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,je,ee,J.width,J.height,J.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,k,J.data)):t.texImage3D(n.TEXTURE_3D,0,ee,J.width,J.height,J.depth,0,he,k,J.data);else if(T.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,je,ee,J.width,J.height);else{let oe=J.width,Fe=J.height;for(let Ke=0;Ke<je;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,ee,oe,Fe,0,he,k,null),oe>>=1,Fe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),J.parentNode!==oe){oe.appendChild(J),u.add(T),oe.onpaint=Fe=>{let Ke=Fe.changedElements;for(let ye of u)Ke.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let Ke=n.RGBA,ye=n.RGBA,xt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ke,ye,xt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&ce){let oe=Ge(ue[0]);t.texStorage2D(n.TEXTURE_2D,je,ee,oe.width,oe.height)}for(let oe=0,Fe=ue.length;oe<Fe;oe++)Z=ue[oe],ae?De&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,he,k,Z):t.texImage2D(n.TEXTURE_2D,oe,ee,he,k,Z);T.generateMipmaps=!1}else if(ae){if(ce){let oe=Ge(J);t.texStorage2D(n.TEXTURE_2D,je,ee,oe.width,oe.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,k,J)}else t.texImage2D(n.TEXTURE_2D,0,ee,he,k,J);w(T)&&T.mipmapsAutoUpdate===!0&&v(re),pe.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function kt(P,T,W){if(T.image.length!==6)return;let re=qe(P,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let le=i.get(ie);if(ie.version!==le.__version||re===!0){t.activeTexture(n.TEXTURE0+W);let pe=tt.getPrimaries(tt.workingColorSpace),j=T.colorSpace===Un?null:tt.getPrimaries(T.colorSpace),J=T.colorSpace===Un||pe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let ye=0;ye<6;ye++)!he&&!k?ee[ye]=y(T.image[ye],!0,s.maxCubemapSize):ee[ye]=k?T.image[ye].image:T.image[ye],ee[ye]=ke(T,ee[ye]);let Z=ee[0],ue=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),ce=b(T.internalFormat,ue,ae,T.normalized,T.colorSpace),De=T.isVideoTexture!==!0,je=le.__version===void 0||re===!0,oe=ie.dataReady,Fe=M(T,Z);Be(n.TEXTURE_CUBE_MAP,T);let Ke;if(T.isDepthTexture){if(ce=x(T.format===Nn,T.type),je)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,Z.width,Z.height,0,ue,ae,null)}else if(he){De&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,ce,Z.width,Z.height);for(let ye=0;ye<6;ye++){Ke=ee[ye].mipmaps;for(let xt=0;xt<Ke.length;xt++){let jt=Ke[xt];T.format!==Li?ue!==null?De?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt,0,0,jt.width,jt.height,ue,jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt,ce,jt.width,jt.height,0,jt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt,0,0,jt.width,jt.height,ue,ae,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt,ce,jt.width,jt.height,0,ue,ae,jt.data)}}}else{if(Ke=T.mipmaps,De&&je){Ke.length>0&&Fe++;let ye=Ge(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,ce,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(k){De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ee[ye].width,ee[ye].height,ue,ae,ee[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,ee[ye].width,ee[ye].height,0,ue,ae,ee[ye].data);for(let xt=0;xt<Ke.length;xt++){let Gn=Ke[xt].image[ye].image;De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt+1,0,0,Gn.width,Gn.height,ue,ae,Gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt+1,ce,Gn.width,Gn.height,0,ue,ae,Gn.data)}}else{De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ue,ae,ee[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,ue,ae,ee[ye]);for(let xt=0;xt<Ke.length;xt++){let jt=Ke[xt];De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt+1,0,0,ue,ae,jt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt+1,ce,ue,ae,jt.image[ye])}}}w(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),le.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function gt(P,T,W,re,ie,le){let pe=r.convert(W.format,W.colorSpace),j=r.convert(W.type),J=b(W.internalFormat,pe,j,W.normalized,W.colorSpace),he=i.get(T),k=i.get(W);if(k.__renderTarget=T,!he.__hasExternalTextures){let ee=Math.max(1,T.width>>le),Z=Math.max(1,T.height>>le);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,le,J,ee,Z,T.depth,0,pe,j,null):t.texImage2D(ie,le,J,ee,Z,0,pe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ie,k.__webglTexture,0,It(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ie,k.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(P,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let re=T.depthTexture,ie=re&&re.isDepthTexture?re.type:null,le=x(T.stencilBuffer,ie),pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(T),le,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(T),le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,le,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,P)}else{let re=T.textures;for(let ie=0;ie<re.length;ie++){let le=re[ie],pe=r.convert(le.format,le.colorSpace),j=r.convert(le.type),J=b(le.internalFormat,pe,j,le.normalized,le.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(T),J,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(T),J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(P,T,W){let re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(T.depthTexture);ie.__renderTarget=T;let le=re?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),re?se(T.depthTexture,0):te(T.depthTexture,0);let pe=ie.__webglTexture,j=It(T),J=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,he=T.depthTexture.format===Nn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Cn)xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,pe,0);else if(T.depthTexture.format===Nn)xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(P){let T=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=re}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)ht(T.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?ht(T.__webglFramebuffer[0],P,0):ht(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=n.createRenderbuffer(),Je(T.__webglDepthbuffer[re],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,le)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Je(T.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ni(P,T,W){let re=i.get(P);T!==void 0&&gt(re.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Bt(P)}function Nt(P){let T=P.texture,W=i.get(P),re=i.get(T);P.addEventListener("dispose",U),L(P);let ie=P.textures,le=P.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=T.version,o.memory.textures++),le){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let J=0;J<T.mipmaps.length;J++)W.__webglFramebuffer[j][J]=n.createFramebuffer()}else W.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[j]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pe)for(let j=0,J=ie.length;j<J;j++){let he=i.get(ie[j]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&xe(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){let J=ie[j];W.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let he=r.convert(J.format,J.colorSpace),k=r.convert(J.type),ee=b(J.internalFormat,he,k,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),Z=It(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ee,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,W.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Je(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Be(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)gt(W.__webglFramebuffer[j][J],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else gt(W.__webglFramebuffer[j],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let j=0,J=ie.length;j<J;j++){let he=ie[j],k=i.get(he),ee=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),Be(ee,he),gt(W.__webglFramebuffer,P,he,n.COLOR_ATTACHMENT0+j,ee,0),w(he)&&v(ee)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),Be(j,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)gt(W.__webglFramebuffer[J],P,T,n.COLOR_ATTACHMENT0,j,J);else gt(W.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,j,0);w(T)?v(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Bt(P)}function G(P){let T=P.textures;for(let W=0,re=T.length;W<re;W++){let ie=T[W];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let le=S(P),pe=i.get(ie).__webglTexture;t.bindTexture(le,pe),v(le),t.unbindTexture()}}}let Ni=[];function Pt(P){if(P.samples>0){if(xe(P)===!1){let T=P.textures,W=P.width,re=P.height,ie=n.COLOR_BUFFER_BIT,le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(P),j=T.length>1;if(j)for(let he=0;he<T.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<T.length;he++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let k=i.get(T[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,W,re,0,0,W,re,ie,n.NEAREST),l===!0&&(Ni.length=0,Ni.push(n.COLOR_ATTACHMENT0+he),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ni.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ni))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<T.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let k=i.get(T[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function It(P){return Math.min(s.maxSamples,P.samples)}function xe(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $t(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ke(P,T){let W=P.colorSpace,re=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==to&&W!==Un&&(tt.getTransfer(W)===ut?(re!==Li||ie!==pi)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",W)),T}function Ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=ge,this.setTexture2D=te,this.setTexture2DArray=de,this.setTexture3D=_e,this.setTextureCube=se,this.rebindTextures=ni,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=xe,this.dispose=F}function U_(n,e){function t(i,s=Un){let r,o=tt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return n.BYTE;if(i===Ih)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===yl)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===Tt)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===Li)return n.RGBA;if(i===Cn)return n.DEPTH_COMPONENT;if(i===Nn)return n.DEPTH_STENCIL;if(i===ns)return n.RED;if(i===Sl)return n.RED_INTEGER;if(i===ss)return n.RG;if(i===wl)return n.RG_INTEGER;if(i===Tl)return n.RGBA_INTEGER;if(i===Po||i===Io||i===Lo||i===Do)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Al||i===Rl||i===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Il||i===Ll||i===Dl||i===Fl||i===Fo||i===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Il)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ll)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dl)return r.COMPRESSED_R11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fo)return r.COMPRESSED_RG11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===kl||i===Bl||i===Ol||i===zl||i===Hl||i===Gl||i===Vl||i===Wl||i===$l||i===ql||i===Xl||i===Yl||i===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===jl||i===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Kl)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===ec||i===No||i===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ft({vertexShader:k_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends ln{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new lu,g={},y=t.getContextAttributes(),w=null,v=null,S=[],b=[],x=new ve,M=null,L=null,R=new ri;R.viewport=new vt;let I=new ri;I.viewport=new vt;let U=[R,I],O=new pl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=S[K];return te===void 0&&(te=new dr,S[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=S[K];return te===void 0&&(te=new dr,S[K]=te),te.getGripSpace()},this.getHand=function(K){let te=S[K];return te===void 0&&(te=new dr,S[K]=te),te.getHandSpace()};function N(K){let te=b.indexOf(K.inputSource);if(te===-1)return;let de=S[te];de!==void 0&&(de.update(K.inputSource,K.frame,c||o),de.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let K=0;K<S.length;K++){let te=b[K];te!==null&&(b[K]=null,S[K].disconnect(te))}D=null,F=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,v=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,_e=null,se=null;y.depth&&(se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?Nn:Cn,_e=y.stencil?Is:Ji);let we={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new bt(d.textureWidth,d.textureHeight,{format:Li,type:pi,depthTexture:new Pn(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new bt(f.framebufferWidth,f.framebufferHeight,{format:Li,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(K){for(let te=0;te<K.removed.length;te++){let de=K.removed[te],_e=b.indexOf(de);_e>=0&&(b[_e]=null,S[_e].disconnect(de))}for(let te=0;te<K.added.length;te++){let de=K.added[te],_e=b.indexOf(de);if(_e===-1){for(let we=0;we<S.length;we++)if(we>=b.length){b.push(de),_e=we;break}else if(b[we]===null){b[we]=de,_e=we;break}if(_e===-1)break}let se=S[_e];se&&se.connect(de)}}function H(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let te=K.near,de=K.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(de=m.depthFar)),O.near=I.near=R.near=te,O.far=I.far=R.far=de,(D!==O.near||F!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,F=O.far),O.layers.mask=K.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let _e=K.parent,se=O.cameras;H(O,_e);for(let we=0;we<se.length;we++)H(se[we],_e);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),q(K,O,_e)};function q(K,te,de){de===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(K){return g[K]};let Q=null;function ge(K,te){if(h=te.getViewerPose(c||o),p=te,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let _e=!1;de.length!==O.cameras.length&&(O.cameras.length=0,_e=!0);for(let Le=0;Le<de.length;Le++){let Be=de[Le],qe=null;if(f!==null)qe=f.getViewport(Be);else{let _t=u.getViewSubImage(d,Be);qe=_t.viewport,Le===0&&(e.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(v))}let Ze=U[Le];Ze===void 0&&(Ze=new ri,Ze.layers.enable(Le),Ze.viewport=new vt,U[Le]=Ze),Ze.matrix.fromArray(Be.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Be.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(qe.x,qe.y,qe.width,qe.height),Le===0&&(O.matrix.copy(Ze.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),_e===!0&&O.cameras.push(Ze)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Le=u.getDepthInformation(de[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Le=0;Le<de.length;Le++){let Be=de[Le].camera;if(Be){let qe=g[Be];qe||(qe=new po,g[Be]=qe);let Ze=u.getCameraImage(Be);qe.sourceTexture=Ze}}}}for(let de=0;de<S.length;de++){let _e=b[de],se=S[de];_e!==null&&se!==void 0&&se.update(_e,te,c||o)}Q&&Q(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let Ie=new kf;Ie.setAnimationLoop(ge),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}},O_=new Xe,Xf=new He;Xf.set(-1,0,0,0,1,0,0,0,1);function z_(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,$h(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ai&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ai&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,v=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ai&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H_(n,e,t,i){let s={},r={};function o(y,w){let v=w.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,w){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let S=w.program;i.updateUBOMapping(y,S);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let w=n.createBuffer(),v=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,x=v.length;b<x;b++){let M=v[b];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)h(M[L],b,L,S);else h(M,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,v,S){if(d(y,w,v,S)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let L=0;L<x.length;L++){let R=x[L],I=_(R,!0);u(R,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function u(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function d(y,w,v,S){let b=y.value,x=w+"_"+v;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let M=S[x],L=!1;for(let R=0;R<b.length;R++)f(b[R],M,R)===!0&&(L=!0);return L}return f(b,S,x)}function f(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let S=w[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let w=y.uniforms,v=0,S=16;for(let x=0,M=w.length;x<M;x++){let L=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,I=L.length;R<I;R++){let U=L[R],O=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(w[x])||Array.isArray(U.value),F=v;for(let B=0,X=O.length;B<X;B++){let H=O[B],q=_(H,D),Q=v%S,ge=Q%q.boundary,Ie=Q+ge;v+=ge,Ie!==0&&S-Ie<q.storage&&(v+=S-Ie),B===0&&(F=v),v+=q.storage}let N=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new N((v-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let b=v%S;return b>0&&(v+=S-b),y.__size=v,y.__cache={},this}function _(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pn=null;function V_(){return pn===null&&(pn=new Zi(G_,16,16,ss,Tt),pn.name="DFG_LUT",pn.minFilter=wt,pn.magFilter=wt,pn.wrapS=ki,pn.wrapT=ki,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}var oc=class{constructor(e={}){let{canvas:t=lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=f,m=new Set([Tl,wl,Sl]),g=new Set([pi,Ji,wr,Is,bl,Ml]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,b=null,x=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,O=null,D=null,F=null;this._outputColorSpace=qt;let N=0,B=0,X=null,H=-1,q=null,Q=new vt,ge=new vt,Ie=null,K=new Te(0),te=0,de=t.width,_e=t.height,se=1,we=null,at=null,Le=new vt(0,0,de,_e),Be=new vt(0,0,de,_e),qe=!1,Ze=new jn,_t=new Ka,Mt=!1,kt=!1,gt=new Xe,Je=new C,ht=new vt,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ni=!1;function Nt(){return X===null?se:1}let G=i;function Ni(E,z){return t.getContext(E,z)}let Pt,It,xe,$t,ke,Ge,P,T,W,re,ie,le,pe,j,J,he,k,ee,Z,ue,ae,ce,De;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){let z="webgl2";if(G=Ni(z,E),G===null)throw Ni(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(E){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Oe("WebGLRenderer: "+E.message),E}function je(){Pt=new ev(G),Pt.init(),ae=new U_(G,Pt),It=new Vx(G,Pt,e,ae),xe=new F_(G,Pt),It.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),O=G.createFramebuffer(),D=G.createFramebuffer(),F=G.createFramebuffer(),$t=new nv(G),ke=new y_,Ge=new N_(G,Pt,xe,ke,It,ae,$t),P=new Qx(R),T=new r0(G),ce=new Hx(G,T),W=new tv(G,T,$t,ce),re=new rv(G,W,T,ce,$t),ee=new sv(G,It,Ge),J=new Wx(ke),ie=new __(R,P,Pt,It,ce,J),le=new z_(R,ke),pe=new M_,j=new R_(Pt),k=new zx(R,P,xe,re,p,l),he=new D_(R,re,It),De=new H_(G,$t,It,xe),Z=new Gx(G,Pt,$t),ue=new iv(G,Pt,$t),$t.programs=ie.programs,R.capabilities=It,R.extensions=Pt,R.properties=ke,R.renderLists=pe,R.shadowMap=he,R.state=xe,R.info=$t}_!==pi&&(L=new av(_,t.width,t.height,a,s,r));let oe=new cu(R,G);this.xr=oe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=Pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(E){E!==void 0&&(se=E,this.setSize(de,_e,!1))},this.getSize=function(E){return E.set(de,_e)},this.setSize=function(E,z,Y=!0){if(oe.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,_e=z,t.width=Math.floor(E*se),t.height=Math.floor(z*se),Y===!0&&(t.style.width=E+"px",t.style.height=z+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(de*se,_e*se).floor()},this.setDrawingBufferSize=function(E,z,Y){de=E,_e=z,se=Y,t.width=Math.floor(E*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(_===pi){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(Le)},this.setViewport=function(E,z,Y,V){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,z,Y,V),xe.viewport(Q.copy(Le).multiplyScalar(Nt()).round())},this.getScissor=function(E){return E.copy(Be)},this.setScissor=function(E,z,Y,V){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,z,Y,V),xe.scissor(ge.copy(Be).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(E){xe.setScissorTest(qe=E)},this.setOpaqueSort=function(E){we=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let V=0;if(E){let $=!1;if(X!==null){let me=X.texture.format;$=m.has(me)}if($){let me=X.texture.type,Ee=g.has(me),fe=k.getClearColor(),Me=k.getClearAlpha(),Pe=fe.r,$e=fe.g,rt=fe.b;Ee?(y[0]=Pe,y[1]=$e,y[2]=rt,y[3]=Me,G.clearBufferuiv(G.COLOR,0,y)):(w[0]=Pe,w[1]=$e,w[2]=rt,w[3]=Me,G.clearBufferiv(G.COLOR,0,w))}else V|=G.COLOR_BUFFER_BIT}z&&(V|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&G.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),k.dispose(),pe.dispose(),j.dispose(),Ge.dispose(),ke.dispose(),P.dispose(),re.dispose(),W.dispose(),ce.dispose(),De.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Gu),oe.removeEventListener("sessionend",Vu),ms.stop()};function Fe(E){E.preventDefault(),so("WebGLRenderer: Context Lost."),I=!0}function Ke(){so("WebGLRenderer: Context Restored."),I=!1;let E=$t.autoReset,z=he.enabled,Y=he.autoUpdate,V=he.needsUpdate,$=he.type;je(),$t.autoReset=E,he.enabled=z,he.autoUpdate=Y,he.needsUpdate=V,he.type=$}function ye(E){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xt(E){let z=E.target;z.removeEventListener("dispose",xt),jt(z)}function jt(E){Gn(E),ke.remove(E)}function Gn(E){let z=ke.get(E).programs;z!==void 0&&(z.forEach(function(Y){ie.releaseProgram(Y)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,V,$,me){z===null&&(z=Bt);let Ee=$.isMesh&&$.matrixWorld.determinantAffine()<0,fe=Jp(E,z,Y,V,$);xe.setMaterial(V,Ee);let Me=Y.index,Pe=1;if(V.wireframe===!0){if(Me=W.getWireframeAttribute(Y),Me===void 0)return;Pe=2}let $e=Y.drawRange,rt=Y.attributes.position,Ae=$e.start*Pe,ot=($e.start+$e.count)*Pe;me!==null&&(Ae=Math.max(Ae,me.start*Pe),ot=Math.min(ot,(me.start+me.count)*Pe)),Me!==null?(Ae=Math.max(Ae,0),ot=Math.min(ot,Me.count)):rt!=null&&(Ae=Math.max(Ae,0),ot=Math.min(ot,rt.count));let Ot=ot-Ae;if(Ot<0||Ot===1/0)return;ce.setup($,V,fe,Y,Me);let St,yt=Z;if(Me!==null&&(St=T.get(Me),yt=ue,yt.setIndex(St)),$.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*Nt()),yt.setMode(G.LINES)):yt.setMode(G.TRIANGLES);else if($.isLine){let hi=V.linewidth;hi===void 0&&(hi=1),xe.setLineWidth(hi*Nt()),$.isLineSegments?yt.setMode(G.LINES):$.isLineLoop?yt.setMode(G.LINE_LOOP):yt.setMode(G.LINE_STRIP)}else $.isPoints?yt.setMode(G.POINTS):$.isSprite&&yt.setMode(G.TRIANGLES);if($.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))yt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let hi=$._multiDrawStarts,Re=$._multiDrawCounts,xi=$._multiDrawCount,dt=Me?T.get(Me).bytesPerElement:1,gs=ke.get(V).currentProgram.getUniforms();for(let ui=0;ui<xi;ui++)gs.setValue(G,"_gl_DrawID",ui),yt.render(hi[ui]/dt,Re[ui])}else if($.isInstancedMesh)yt.renderInstances(Ae,Ot,$.count);else if(Y.isInstancedBufferGeometry){let hi=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,hi);yt.renderInstances(Ae,Ot,Re)}else yt.render(Ae,Ot)};function Hu(E,z,Y,V){U!==null&&E.isNodeMaterial&&U.setObject(V,E),Mt===!0&&J.setState(E,Y,!1),E.transparent===!0&&E.side===ii&&E.forceSinglePass===!1?(E.side=ai,E.needsUpdate=!0,Hr(E,z,V),E.side=is,E.needsUpdate=!0,Hr(E,z,V),E.side=ii):Hr(E,z,V)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),U!==null&&U.renderStart(E,z,Y),b=j.get(Y),b.init(z),M.push(b),Y.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),E!==Y&&E.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),kt=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,kt),Mt===!0&&J.setGlobalState(this.clippingPlanes,z),U!==null&&he.render(b.state.shadowsArray,Y,z);let V=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let me=$.material;if(me)if(Array.isArray(me))for(let Ee=0;Ee<me.length;Ee++){let fe=me[Ee];Hu(fe,Y,z,$),V.add(fe)}else Hu(me,Y,z,$),V.add(me)}),b=M.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(E,z,Y=null){let V=this.compile(E,z,Y);return new Promise($=>{function me(){if(V.forEach(function(Ee){let Me=ke.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&V.delete(Ee)}),V.size===0){$(E);return}setTimeout(me,10)}Pt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let qc=null;function Kp(E){qc&&qc(E)}function Gu(){ms.stop()}function Vu(){ms.start()}let ms=new kf;ms.setAnimationLoop(Kp),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(E){qc=E,oe.setAnimationLoop(E),E===null?ms.stop():ms.start()},oe.addEventListener("sessionstart",Gu),oe.addEventListener("sessionend",Vu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(E,z);let Y=oe.enabled===!0&&oe.isPresenting===!0,V=L!==null&&(X===null||Y)&&L.begin(R,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,X),b=j.get(E,M.length),b.init(z),b.state.textureUnits=Ge.getTextureUnits(),M.push(b),gt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?_t.setFromArrayCamera(z):Ze.setFromProjectionMatrix(gt,Bi,z.reversedDepth),kt=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,kt),S=pe.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&Xc(Ee,z,-1/0,R.sortObjects)}Xc(E,z,0,R.sortObjects),S.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(we,at),ni=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ni&&k.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&J.beginShadows();let $=b.state.shadowsArray;if(he.render($,E,z),Mt===!0&&J.endShadows(),(V&&L.hasRenderPass())===!1){let Ee=S.opaque,fe=S.transmissive;if(b.setupLights(),z.isArrayCamera){let Me=z.cameras;if(fe.length>0)for(let Pe=0,$e=Me.length;Pe<$e;Pe++){let rt=Me[Pe];$u(Ee,fe,E,rt)}ni&&k.render(E);for(let Pe=0,$e=Me.length;Pe<$e;Pe++){let rt=Me[Pe];Wu(S,E,rt,rt.viewport)}}else fe.length>0&&$u(Ee,fe,E,z),ni&&k.render(E),Wu(S,E,z)}X!==null&&B===0&&(Ge.updateMultisampleRenderTarget(X),Ge.updateRenderTargetMipmap(X)),V&&L.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),ce.resetDefaultState(),H=-1,q=null,M.pop(),M.length>0?(b=M[M.length-1],Ge.setTextureUnits(b.state.textureUnits),Mt===!0&&J.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,U!==null&&U.renderEnd()};function Xc(E,z,Y,V){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Ee=z.isArrayCamera?_t:Ze;if(!E.frustumCulled||E.intersectsFrustum(Ee)){V&&ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(gt);let fe=re.update(E),Me=E.material;Me.visible&&S.push(E,fe,Me,Y,ht.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Ee=z.isArrayCamera?_t:Ze;if(!E.frustumCulled||E.intersectsFrustum(Ee)){let fe=re.update(E),Me=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ht.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ht.copy(fe.boundingSphere.center)),ht.applyMatrix4(E.matrixWorld).applyMatrix4(gt)),Array.isArray(Me)){let Pe=fe.groups;for(let $e=0,rt=Pe.length;$e<rt;$e++){let Ae=Pe[$e],ot=Me[Ae.materialIndex];ot&&ot.visible&&S.push(E,fe,ot,Y,ht.z,Ae,z)}}else Me.visible&&S.push(E,fe,Me,Y,ht.z,null,z)}}}let me=E.children;for(let Ee=0,fe=me.length;Ee<fe;Ee++)Xc(me[Ee],z,Y,V)}function Wu(E,z,Y,V){let{opaque:$,transmissive:me,transparent:Ee}=E;b.setupLightsView(Y),Mt===!0&&J.setGlobalState(R.clippingPlanes,Y),V&&xe.viewport(Q.copy(V)),$.length>0&&oa($,z,Y),me.length>0&&oa(me,z,Y),Ee.length>0&&oa(Ee,z,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function $u(E,z,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Ae=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new bt(1,1,{generateMipmaps:!0,type:Ae?Tt:pi,minFilter:Oi,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let me=b.state.transmissionRenderTarget[V.id],Ee=V.viewport||Q;me.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(K),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),ni&&k.render(Y);let $e=R.toneMapping;R.toneMapping=dn;let rt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),Mt===!0&&J.setGlobalState(R.clippingPlanes,V),oa(E,Y,V),Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let ot=0,Ot=z.length;ot<Ot;ot++){let St=z[ot],{object:yt,geometry:hi,material:Re,group:xi}=St;if(Re.side===ii&&yt.layers.test(V.layers)){let dt=Re.side;Re.side=ai,Re.needsUpdate=!0,qu(yt,Y,V,hi,Re,xi),Re.side=dt,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me))}R.setRenderTarget(fe,Me,Pe),R.setClearColor(K,te),rt!==void 0&&(V.viewport=rt),R.toneMapping=$e}function oa(E,z,Y){let V=z.isScene===!0?z.overrideMaterial:null;for(let $=0,me=E.length;$<me;$++){let Ee=E[$],{object:fe,geometry:Me,group:Pe}=Ee,$e=Ee.material;$e.allowOverride===!0&&V!==null&&($e=V),fe.layers.test(Y.layers)&&qu(fe,z,Y,Me,$e,Pe)}}function qu(E,z,Y,V,$,me){U!==null&&$.isNodeMaterial&&U.setObject(E,$),E.onBeforeRender(R,z,Y,V,$,me),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(R,z,Y,V,E,me),$.transparent===!0&&$.side===ii&&$.forceSinglePass===!1?($.side=ai,$.needsUpdate=!0,R.renderBufferDirect(Y,z,V,$,E,me),$.side=is,$.needsUpdate=!0,R.renderBufferDirect(Y,z,V,$,E,me),$.side=ii):R.renderBufferDirect(Y,z,V,$,E,me),E.onAfterRender(R,z,Y,V,$,me)}function Xu(E){let z=0;for(let Y of E)Y.texture!==null&&z++;return z}function Hr(E,z,Y){z.isScene!==!0&&(z=Bt);let V=ke.get(E),$=b.state.lights,me=b.state.shadowsArray,Ee=$.state.version,fe=ie.getParameters(E,$.state,me,z,Y,b.state.lightProbeGridArray),Me=ie.getProgramCacheKey(fe),Pe=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=P.get(E.envMap||V.environment,$e),V.envMapRotation=V.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",xt),Pe=new Map,V.programs=Pe,V.programVariants=new Map);let rt=Pe.get(Me);if(rt!==void 0){if(V.currentProgram===rt&&V.lightsStateVersion===Ee)return Zu(E,fe),rt}else fe.uniforms=ie.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,Y,fe),E.onBeforeCompile(fe,R),rt=ie.acquireProgram(fe,Me),Pe.set(Me,rt),V.uniforms=fe.uniforms;let Ae=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=J.uniform),Zu(E,fe),V.needsLights=em(E),V.lightsStateVersion=Ee,V.needsLights&&(Ae.ambientLightColor.value=$.state.ambient,Ae.lightProbe.value=$.state.probe,Ae.sunLights.value=$.state.sun,Ae.sunLightShadows.value=$.state.sunShadow,Ae.directionalLights.value=$.state.directional,Ae.directionalLightShadows.value=$.state.directionalShadow,Ae.spotLights.value=$.state.spot,Ae.spotLightShadows.value=$.state.spotShadow,Ae.rectAreaLights.value=$.state.rectArea,Ae.ltc_1.value=$.state.rectAreaLTC1,Ae.ltc_2.value=$.state.rectAreaLTC2,Ae.pointLights.value=$.state.point,Ae.pointLightShadows.value=$.state.pointShadow,Ae.hemisphereLights.value=$.state.hemi,Ae.sunShadowMatrix.value=$.state.sunShadowMatrix,Ae.sunShadowCascade.value=$.state.sunShadowCascade,Ae.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ae.spotLightMatrix.value=$.state.spotLightMatrix,Ae.spotLightMap.value=$.state.spotLightMap,Ae.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=Xu(b.state.lightProbeGridArray),V.currentProgram=rt,V.uniformsList=null,rt}function jp(E,z,Y,V,$){let me=ke.get(E),Ee=me.currentProgram.id+","+V+","+$,fe=me.programVariants.get(Ee);return fe===void 0?(fe=Hr(E,z,Y),me.programVariants.set(Ee,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=$),fe}function Yu(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Zu(E,z){let Y=ke.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Jp(E,z,Y,V,$){z.isScene!==!0&&(z=Bt),Ge.resetTextureUnits();let me=z.fog,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,fe=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:tt.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pe=P.get(V.envMap||Ee,Me),$e=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,rt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,Ot=!!Y.morphAttributes.color,St=dn;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(St=R.toneMapping);let yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,hi=yt!==void 0?yt.length:0,Re=ke.get(V),xi=b.state.lights;if(Mt===!0&&(kt===!0||E!==q)){let Dt=E===q&&V.id===H;J.setState(V,E,Dt)}let dt=!1,gs=!1;V.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==xi.state.version||$.isBatchedMesh&&Re.batching===!1||!$.isBatchedMesh&&Re.batching===!0||$.isBatchedMesh&&Re.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Re.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Re.instancing===!1||!$.isInstancedMesh&&Re.instancing===!0||$.isSkinnedMesh&&Re.skinning===!1||!$.isSkinnedMesh&&Re.skinning===!0||$.isInstancedMesh&&Re.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Re.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Re.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Re.instancingMorph===!1&&$.morphTexture!==null||Re.envMap!==Pe||V.fog===!0&&Re.fog!==me||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==J.numPlanes||Re.numIntersection!==J.numIntersection)||Re.vertexAlphas!==$e||Re.vertexTangents!==rt||Re.morphTargets!==Ae||Re.morphNormals!==ot||Re.morphColors!==Ot||Re.morphTargetsCount!==hi||Re.numLightProbeGrids!==Xu(b.state.lightProbeGridArray)?dt=!0:(Re.outputColorSpace!==fe||Re.toneMapping!==St)&&(gs=!0):(dt=!0,Re.__version=V.version);let ui=Re.currentProgram;(dt===!0||gs===!0)&&(ui=gs===!0?jp(V,z,$,fe,St):Hr(V,z,$),U&&V.isNodeMaterial&&U.onUpdateProgram(V,ui,Re));let aa=!1,Vn=!1,xs=!1,ct=ui.getUniforms(),si=Re.uniforms;if(xe.useProgram(ui.program)&&(aa=!0,Vn=!0,xs=!0),V.id!==H&&(H=V.id,Vn=!0),aa||q!==E){xe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ct.setValue(G,"projectionMatrix",E.projectionMatrix),ct.setValue(G,"viewMatrix",E.matrixWorldInverse);let Jt=ct.map.cameraPosition;Jt!==void 0&&Jt.setValue(G,Je.setFromMatrixPosition(E.matrixWorld)),It.logarithmicDepthBuffer&&ct.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ct.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Vn=!0,xs=!0)}if(Re.needsLights&&(xi.state.sunShadowMap.length>0&&ct.setValue(G,"sunShadowMap",xi.state.sunShadowMap,Ge),xi.state.directionalShadowMap.length>0&&ct.setValue(G,"directionalShadowMap",xi.state.directionalShadowMap,Ge),xi.state.spotShadowMap.length>0&&ct.setValue(G,"spotShadowMap",xi.state.spotShadowMap,Ge),xi.state.pointShadowMap.length>0&&ct.setValue(G,"pointShadowMap",xi.state.pointShadowMap,Ge)),$.isSkinnedMesh){ct.setOptional(G,$,"bindMatrix"),ct.setOptional(G,$,"bindMatrixInverse");let Dt=$.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ct.setValue(G,"boneTexture",Dt.boneTexture,Ge))}$.isBatchedMesh&&(ct.setOptional(G,$,"batchingTexture"),ct.setValue(G,"batchingTexture",$._matricesTexture,Ge),ct.setOptional(G,$,"batchingIdTexture"),ct.setValue(G,"batchingIdTexture",$._indirectTexture,Ge),ct.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&ct.setValue(G,"batchingColorTexture",$._colorsTexture,Ge));let Wi=Y.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&ee.update($,Y,ui),(Vn||Re.receiveShadow!==$.receiveShadow)&&(Re.receiveShadow=$.receiveShadow,ct.setValue(G,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(si.envMapIntensity.value=z.environmentIntensity),si.dfgLUT!==void 0&&(si.dfgLUT.value=V_()),Vn){if(ct.setValue(G,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Qp(si,xs),me&&V.fog===!0&&le.refreshFogUniforms(si,me),le.refreshMaterialUniforms(si,V,se,_e,b.state.transmissionRenderTarget[E.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Dt=v,Jt=0;for(let yn of b.state.lightProbeGridArray)yn.texture!==null&&(Dt.textures[Jt]=yn.texture,Dt.min[Jt]=yn.boundingBox.min,Dt.max[Jt]=yn.boundingBox.max,Dt.resolution[Jt]=yn.resolution,Jt++);for(let yn in Dt)Dt[yn].length=Jt;si.probesSH.value=Dt.textures,si.probesMin.value=Dt.min,si.probesMax.value=Dt.max,si.probesResolution.value=Dt.resolution}Tr.upload(G,Yu(Re),si,Ge)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Tr.upload(G,Yu(Re),si,Ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ct.setValue(G,"center",$.center),ct.setValue(G,"modelViewMatrix",$.modelViewMatrix),ct.setValue(G,"normalMatrix",$.normalMatrix),ct.setValue(G,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){let Dt=V.uniformsGroups;for(let Jt=0,yn=Dt.length;Jt<yn;Jt++){let ju=Dt[Jt];De.update(ju,ui),De.bind(ju,ui)}}return ui}function Qp(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function em(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,z,Y){let V=ke.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=z,ke.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Y=ke.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Y=0){X=E,N=z,B=Y;let V=null,$=!1,me=!1;if(E){let fe=ke.get(E);if(fe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(G.FRAMEBUFFER,fe.__webglFramebuffer),Q.copy(E.viewport),ge.copy(E.scissor),Ie=E.scissorTest,xe.viewport(Q),xe.scissor(ge),xe.setScissorTest(Ie),H=-1;return}else if(fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(fe.__hasExternalTextures)Ge.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(fe.__boundDepthTexture!==$e){if($e!==null&&ke.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let Me=E.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Pe=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[z])?V=Pe[z][Y]:V=Pe[z],$=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?V=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?V=Pe[Y]:V=Pe,Q.copy(E.viewport),ge.copy(E.scissor),Ie=E.scissorTest}else Q.copy(Le).multiplyScalar(se).floor(),ge.copy(Be).multiplyScalar(se).floor(),Ie=qe;if(Y!==0&&(V=O),xe.bindFramebuffer(G.FRAMEBUFFER,V)&&xe.drawBuffers(E,V),xe.viewport(Q),xe.scissor(ge),xe.setScissorTest(Ie),$){let fe=ke.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,fe.__webglTexture,Y)}else if(me){let fe=z;for(let Me=0;Me<E.textures.length;Me++){let Pe=ke.get(E.textures[Me]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,Y,fe)}}else if(E!==null&&Y!==0){let fe=ke.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fe.__webglTexture,Y)}H=-1};function Ku(E){let z=ke.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=It.textureFormatReadable(E.format),z.__typeReadable=It.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Y,V,$,me,Ee,fe=0){if(!(E&&E.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me){xe.bindFramebuffer(G.FRAMEBUFFER,Me);try{let Pe=E.textures[fe],$e=Pe.format,rt=Pe.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);let Ae=Ku(Pe);if(Ae.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-V&&Y>=0&&Y<=E.height-$&&G.readPixels(z,Y,V,$,ae.convert($e),ae.convert(rt),me)}finally{let Pe=X!==null?ke.get(X).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,V,$,me,Ee,fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me)if(z>=0&&z<=E.width-V&&Y>=0&&Y<=E.height-$){xe.bindFramebuffer(G.FRAMEBUFFER,Me);let Pe=E.textures[fe],$e=Pe.format,rt=Pe.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);let Ae=Ku(Pe);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ot),G.bufferData(G.PIXEL_PACK_BUFFER,me.byteLength,G.STREAM_READ),G.readPixels(z,Y,V,$,ae.convert($e),ae.convert(rt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ot=X!==null?ke.get(X).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Ot);let St=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await hf(G,St,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ot),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,me),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ot),G.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){let V=Math.pow(2,-Y),$=Math.floor(E.image.width*V),me=Math.floor(E.image.height*V),Ee=z!==null?z.x:0,fe=z!==null?z.y:0;Ge.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,Ee,fe,$,me),xe.unbindTexture()},this.copyTextureToTexture=function(E,z,Y=null,V=null,$=0,me=0){let Ee,fe,Me,Pe,$e,rt,Ae,ot,Ot,St=E.isCompressedTexture?E.mipmaps[me]:E.image;if(Y!==null)Ee=Y.max.x-Y.min.x,fe=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Pe=Y.min.x,$e=Y.min.y,rt=Y.isBox3?Y.min.z:0;else{let ct=Math.pow(2,-$);Ee=Math.floor(St.width*ct),fe=Math.floor(St.height*ct),E.isDataArrayTexture?Me=St.depth:E.isData3DTexture?Me=Math.floor(St.depth*ct):Me=1,Pe=0,$e=0,rt=0}V!==null?(Ae=V.x,ot=V.y,Ot=V.z):(Ae=0,ot=0,Ot=0);let yt=ae.convert(z.format),hi=ae.convert(z.type),Re;z.isData3DTexture?(Ge.setTexture3D(z,0),Re=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ge.setTexture2DArray(z,0),Re=G.TEXTURE_2D_ARRAY):(Ge.setTexture2D(z,0),Re=G.TEXTURE_2D),xe.activeTexture(G.TEXTURE0),xe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),xe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xe.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let xi=xe.getParameter(G.UNPACK_ROW_LENGTH),dt=xe.getParameter(G.UNPACK_IMAGE_HEIGHT),gs=xe.getParameter(G.UNPACK_SKIP_PIXELS),ui=xe.getParameter(G.UNPACK_SKIP_ROWS),aa=xe.getParameter(G.UNPACK_SKIP_IMAGES);xe.pixelStorei(G.UNPACK_ROW_LENGTH,St.width),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,St.height),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,Pe),xe.pixelStorei(G.UNPACK_SKIP_ROWS,$e),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,rt);let Vn=E.isDataArrayTexture||E.isData3DTexture,xs=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let ct=ke.get(E),si=ke.get(z),Wi=ke.get(ct.__renderTarget),Dt=ke.get(si.__renderTarget);xe.bindFramebuffer(G.READ_FRAMEBUFFER,Wi.__webglFramebuffer),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Jt=0;Jt<Me;Jt++)Vn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,$,rt+Jt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(z).__webglTexture,me,Ot+Jt)),G.blitFramebuffer(Pe,$e,Pe+Ee,$e+fe,Ae,ot,Ae+Ee,ot+fe,G.DEPTH_BUFFER_BIT,G.NEAREST);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||ke.has(E)){let ct=ke.get(E),si=ke.get(z);xe.bindFramebuffer(G.READ_FRAMEBUFFER,D),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let Wi=0;Wi<Me;Wi++)Vn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ct.__webglTexture,$,rt+Wi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ct.__webglTexture,$),xs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,si.__webglTexture,me,Ot+Wi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,si.__webglTexture,me),$!==0?G.blitFramebuffer(Pe,$e,Pe+Ee,$e+fe,Ae,ot,Ae+Ee,ot+fe,G.COLOR_BUFFER_BIT,G.NEAREST):xs?G.copyTexSubImage3D(Re,me,Ae,ot,Ot+Wi,Pe,$e,Ee,fe):G.copyTexSubImage2D(Re,me,Ae,ot,Pe,$e,Ee,fe);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else xs?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Re,me,Ae,ot,Ot,Ee,fe,Me,yt,hi,St.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Re,me,Ae,ot,Ot,Ee,fe,Me,yt,St.data):G.texSubImage3D(Re,me,Ae,ot,Ot,Ee,fe,Me,yt,hi,St):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,me,Ae,ot,Ee,fe,yt,hi,St.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,me,Ae,ot,St.width,St.height,yt,St.data):G.texSubImage2D(G.TEXTURE_2D,me,Ae,ot,Ee,fe,yt,hi,St);xe.pixelStorei(G.UNPACK_ROW_LENGTH,xi),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,dt),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,gs),xe.pixelStorei(G.UNPACK_SKIP_ROWS,ui),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,aa),me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Re),xe.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){N=0,B=0,X=null,xe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Rr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},W_=new ji(-1,1,1,-1,0,1),hu=class extends nt{constructor(){super(),this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}},$_=new hu,os=class{constructor(e){this._mesh=new Ve($_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,W_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cr=class extends Di{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qi.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new os(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var zo=class extends Di{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},cc=class extends Di{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var hc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cr(Rr),this.copyPass.material.blending=Dn,this.timer=new bo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zo!==void 0&&(o instanceof zo?i=!0:o instanceof cc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uc=class extends Di{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Yf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pr=class n extends Di{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(r,o,{type:Tt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new bt(r,o,{type:Tt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new bt(r,o,{type:Tt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Yf;this.highPassUniforms=Qi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qi.clone(Rr.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:Rr.vertexShader,fragmentShader:Rr.fragmentShader,premultipliedAlpha:!0,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new Kn,this._fsQuad=new os(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ft({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Pr.BlurDirectionX=new ve(1,0);Pr.BlurDirectionY=new ve(0,1);var Ho={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dc=class extends Di{constructor(){super(),this.isOutputPass=!0,this.uniforms=Qi.clone(Ho.uniforms),this.material=new xr({name:Ho.name,uniforms:this.uniforms,vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader}),this._fsQuad=new os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===So?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===To?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Eo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wi={x:0,z:-95},Lt={x:34,z:74,yaw:.12},fc=520,Ne=(()=>{let n=wi.x-Lt.x,e=wi.z-Lt.z,t=Math.hypot(n,e),i=n/t,s=e/t,r=43.2;return{x:Lt.x+i*r,z:Lt.z+s*r,ux:i,uz:s,len:19,half:1.2,top:1}})();function uu(n,e){let t=n-Ne.x,i=e-Ne.z;return{a:t*Ne.ux+i*Ne.uz,c:t*Ne.uz-i*Ne.ux}}function Ds(n,e,t=0){let{a:i,c:s}=uu(n,e);return i>-t&&i<Ne.len+t&&Math.abs(s)<Ne.half+t}var du={basse:{label:"Basse",pixelRatio:1,terrainSeg:256,msaa:0,grassNear:{count:4e4,tile:26,range:[9,13,0,0],width:.06,segs:2},grassFar:null,trees:2200,treeNear:80,shadow:1024,shadowSize:55,water:.35,bloom:!1,particles:120,rocks:160},moyenne:{label:"Moyenne",pixelRatio:1.25,terrainSeg:384,msaa:4,grassNear:{count:11e4,tile:34,range:[12,17,0,0],width:.042,segs:3},grassFar:{count:5e4,tile:96,range:[34,46,12,16],width:.1,segs:1},trees:3600,treeNear:130,shadow:2048,shadowSize:80,water:.5,bloom:!0,particles:260,rocks:240},haute:{label:"Haute",pixelRatio:1.75,terrainSeg:512,msaa:4,grassNear:{count:18e4,tile:40,range:[15,20,0,0],width:.038,segs:3},grassFar:{count:8e4,tile:120,range:[44,58,15,19],width:.09,segs:1},trees:4600,treeNear:170,shadow:4096,shadowSize:110,water:.6,bloom:!0,particles:360,rocks:300}};function Zf(){let n=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700;return n||e?"basse":"moyenne"}var Se={uTime:{value:0},uHeight:{value:null},uSunVis:{value:null},uMacro:{value:null},uSunDir:{value:new C(0,1,0)},uSunCol:{value:new Te(1,1,1)},uMoonDir:{value:new C(-.056,.259,-.96).normalize()},uMoonCol:{value:new Te(0,0,0)},uFogAway:{value:new Te},uFogSide:{value:new Te},uFogSun:{value:new Te},uFogDensity:{value:1/5200},uFogFalloff:{value:1/140},uCamPos:{value:new C},uPlayer:{value:new C}},fu=n=>n.toFixed(4),kn=`
#define WORLD ${fu(1600)}
#define HALFW ${fu(800)}
#define HMRES ${fu(1024)}
vec2 hmUV(vec2 xz) { return ((xz + HALFW) / WORLD * (HMRES - 1.0) + 0.5) / HMRES; }
vec2 worldUV(vec2 xz) { return (xz + HALFW) / WORLD; }
`,pu=`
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
`,mu=`
uniform sampler2D uSunVis;
float sunVisAt(vec3 wpos) {
  return texture2D(uSunVis, worldUV(wpos.xz)).r;
}
`,q_=`
{
  vec4 _wp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
  _wp = instanceMatrix * _wp;
  #endif
  vW = (modelMatrix * _wp).xyz;
}
`;function X_({translucency:n,noSunVis:e}){let t=Ye.lights_fragment_begin,i="getDirectionalLightInfo( directionalLight, directLight );";if(!t.includes(i))throw new Error("lights_fragment_begin: hook introuvable");if(t=t.replace(i,i+`
 directLight.color *= sunVisF;`),n){let s="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",r=t.indexOf("NUM_DIR_LIGHTS > 0"),o=t.indexOf(s,r);if(r<0||o<0)throw new Error("lights_fragment_begin: boucle directionnelle introuvable");t=t.slice(0,o+s.length)+`
      {
        float bt = pow(saturate(dot(-geometryViewDir, directLight.direction)), 5.0);
        float wrap = saturate(dot(geometryNormal, directLight.direction) * 0.5 + 0.5);
        reflectedLight.directDiffuse += directLight.color * vTransColor * (bt * 1.6 + wrap * 0.18);
      }`+t.slice(o+s.length)}return(e?`float sunVisF = 1.0;
`:`float sunVisF = sunVisAt(vW);
`)+t}var Y_=Ye.normal_fragment_begin.replace("normal *= faceDirection;","");function Gt(n,e={}){let t=n.uniforms;if(t.uSunVis=Se.uSunVis,t.uFogAway=Se.uFogAway,t.uFogSide=Se.uFogSide,t.uFogSun=Se.uFogSun,t.uSunDir=Se.uSunDir,t.uFogDensity=Se.uFogDensity,t.uFogFalloff=Se.uFogFalloff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
`+q_),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+kn+mu+pu).replace("#include <lights_fragment_begin>",X_(e)).replace("#include <fog_fragment>","gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);"),e.spec){let[i,s]=e.spec;n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      material.specularColor *= ${i.toFixed(3)}; material.specularColorBlended *= ${i.toFixed(3)}; material.specularF90 = ${s.toFixed(3)};`)}e.noFlip&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",Y_))}var Z_=.5*(Math.sqrt(3)-1),Go=(3-Math.sqrt(3))/6;function Gi(n=1){let e=new Uint8Array(512),t=new Uint8Array(256);for(let o=0;o<256;o++)t[o]=o;let i=n>>>0,s=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let o=255;o>0;o--){let a=Math.floor(s()*(o+1)),l=t[o];t[o]=t[a],t[a]=l}for(let o=0;o<512;o++)e[o]=t[o&255];let r=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]);return function(a,l){let c=(a+l)*Z_,h=Math.floor(a+c),u=Math.floor(l+c),d=(h+u)*Go,f=a-(h-d),p=l-(u-d),_=f>p?1:0,m=1-_,g=f-_+Go,y=p-m+Go,w=f-1+2*Go,v=p-1+2*Go,S=h&255,b=u&255,x=0,M=.5-f*f-p*p;if(M>0){let I=(e[S+e[b]]&7)*2;M*=M,x+=M*M*(r[I]*f+r[I+1]*p)}let L=.5-g*g-y*y;if(L>0){let I=(e[S+_+e[b+m]]&7)*2;L*=L,x+=L*L*(r[I]*g+r[I+1]*y)}let R=.5-w*w-v*v;if(R>0){let I=(e[S+1+e[b+1]]&7)*2;R*=R,x+=R*R*(r[I]*w+r[I+1]*v)}return 70*x}}function Ti(n=7){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Vt=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};var gu=Gi(11),xu=Gi(23),jf=Gi(37),Jf=Gi(51);function K_(n,e,t,i){let s=0,r=1,o=1,a=0;for(let l=0;l<i;l++)s+=r*n(e*o,t*o),a+=r,r*=.5,o*=2.03;return s/a}function Qf(n,e,t,i){let s=0,r=.55,o=1,a=1;for(let l=0;l<i;l++){let c=1-Math.abs(n(e*o,t*o));c*=c,c*=a,a=Math.min(1,Math.max(0,c*1.8)),s+=c*r,r*=.5,o*=2.07}return s}function j_(n,e,t,i){let s=0,r=1,o=0,a=0,l=1,c=0,h=.01;for(let u=0;u<i;u++){let d=e*l+u*17.3,f=t*l-u*9.1,p=n(d,f);o+=(n(d+h,f)-p)/h,a+=(n(d,f+h)-p)/h,s+=r*p/(1+o*o+a*a),c+=r,r*=.5,l*=2.02}return s/c}var ep={x:Math.sin(.33),z:-Math.cos(.33)};function J_(n,e){let t=n+34*xu(n*.0028,e*.0028),i=e+34*xu(n*.0028+31.7,e*.0028-12.3),s=9+7*K_(gu,t*.0042,i*.0042,4)+.9*Jf(n*.045,e*.045),r=Math.hypot(n*.95,e+40),o=Vt(220,580,r+95*jf(n*.0021,e*.0021));if(o>0){let u=(n*ep.x+(e+40)*ep.z)/Math.max(1,Math.hypot(n,e+40)),d=Vt(.78,.97,u+.06*gu(n*.004,e*.004));o*=1-d*(.82-.4*Vt(480,760,r));let f=Qf(xu,t*.0019+3.1,i*.0019-1.7,4),p=j_(Jf,t*.0047+1.3,i*.0047+4.2,6),_=Qf(jf,t*.013+7.7,i*.013-2.2,3);s+=o*o*(20+215*Math.pow(f,1.3)+95*p)+o*40,s+=o*o*(_-.3)*18*(.4+f)}let a=n-wi.x,l=e-wi.z,c=Math.hypot(a*.72,l*1.05)+26*gu(n*.007+5.3,e*.007-3.1),h=1-Vt(105,205,c);if(h>0){let u=-9+Math.max(0,c-50)*.05;s=s*(1-h)+u*h}return s}var pc=class{constructor(){this.res=1024,this.data=new Float32Array(1024*1024),this.step=1600/1023}async generate(e){let{res:t,data:i,step:s}=this,r=performance.now();for(let o=0;o<t;o++){let a=-800+o*s,l=o*t;for(let c=0;c<t;c++)i[l+c]=J_(-800+c*s,a);performance.now()-r>40&&(e&&e(o/t),await new Promise(c=>setTimeout(c,0)),r=performance.now())}e&&e(1)}sample(e,t){let{res:i,data:s}=this,r=(e+800)/1600*(i-1),o=(t+800)/1600*(i-1);r=Math.min(i-1.001,Math.max(0,r)),o=Math.min(i-1.001,Math.max(0,o));let a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=l*i+a,d=s[u],f=s[u+1],p=s[u+i],_=s[u+i+1];return(d*(1-c)+f*c)*(1-h)+(p*(1-c)+_*c)*h}normal(e,t,i=new C,s=1.6){let r=this.sample(e+s,t)-this.sample(e-s,t),o=this.sample(e,t+s)-this.sample(e,t-s);return i.set(-r,2*s,-o).normalize()}texture(){let e=new Uint16Array(this.data.length);for(let i=0;i<e.length;i++)e[i]=ao.toHalfFloat(this.data[i]);let t=new Zi(e,1024,1024,ns,Tt);return t.minFilter=wt,t.magFilter=wt,t.wrapS=t.wrapT=ki,t.generateMipmaps=!1,t.needsUpdate=!0,t}},mc=class{constructor(e,t){this.renderer=e,this.rt=new bt(512,512,{type:Tt,depthBuffer:!1,minFilter:wt,magFilter:wt,generateMipmaps:!1}),this.mat=new ft({uniforms:{uHeight:{value:t},uSun:{value:new C(0,1,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:kn+`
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
        }`}),this.quad=new Ve(new Pi(2,2),this.mat),this.quad.frustumCulled=!1,this.cam=new ji(-1,1,1,-1,0,1)}bake(e){this.mat.uniforms.uSun.value.copy(e);let t=this.renderer.getRenderTarget();return this.renderer.setRenderTarget(this.rt),this.renderer.render(this.quad,this.cam),this.renderer.setRenderTarget(t),this.rt.texture}};var Q_=`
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
`,ey={grass:`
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
    }`},ty=`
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
}`,gc=class{constructor(e){this.renderer=e,this.cam=new ji(-1,1,1,-1,0,1),this.geo=new Pi(2,2),this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy())}bake(e,t,i,s=1){let r=new bt(i,i,{type:Tt,depthBuffer:!1,wrapS:an,wrapT:an,minFilter:Oi,magFilter:wt,generateMipmaps:!0,anisotropy:this.aniso}),o=new ft({uniforms:{uMode:{value:t},uStrength:{value:s},uSize:{value:i}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Q_+ey[e]+ty}),a=new Ve(this.geo,o);a.frustumCulled=!1;let l=this.renderer.getRenderTarget();return this.renderer.setRenderTarget(r),this.renderer.render(a,this.cam),this.renderer.setRenderTarget(l),o.dispose(),r.texture}bakeAll(e){let t={},i=[["grassA","grass",0,512],["grassN","grass",1,512,6],["rockA","rock",0,512],["rockN","rock",1,512,10],["pebA","pebbles",0,512],["pebN","pebbles",1,512,9],["barkA","bark",0,256],["barkN","bark",1,256,8],["waterN","water",1,512,9],["woodA","wood",0,256],["woodN","wood",1,256,5],["macro","macro",0,256]];return i.forEach(([s,r,o,a,l],c)=>{t[s]=this.bake(r,o,a,l||1),e&&e((c+1)/i.length)}),t.needles=iy(),t}};function iy(){let t=document.createElement("canvas");t.width=256,t.height=256;let i=document.createElement("canvas");i.width=256,i.height=256;let s=t.getContext("2d"),r=i.getContext("2d");s.fillStyle="rgb(38,58,30)",s.fillRect(0,0,256,256),r.fillStyle="#000",r.fillRect(0,0,256,256);let o=Ti(91);s.lineCap=r.lineCap="round";let a=[];for(let d=0;d<34;d++){let f=.04+o()*.75,p=(o()-.5)*1.7*(1-f*.4),_=(.22+o()*.3)*(1-f*.55);a.push({x:f*256,y:256/2+(o()-.5)*18*f,ang:p,len:_*256})}a.push({x:0,y:256/2,ang:0,len:256*.97});for(let d of a){let f=d.x+Math.cos(d.ang)*d.len,p=d.y+Math.sin(d.ang)*d.len;r.strokeStyle="#fff",s.strokeStyle="rgb(70,52,36)",r.lineWidth=s.lineWidth=2.2;for(let m of[s,r])m.beginPath(),m.moveTo(d.x,d.y),m.lineTo(f,p),m.stroke();let _=Math.floor(d.len/2.2);for(let m=0;m<_;m++){let g=m/_,y=d.x+(f-d.x)*g,w=d.y+(p-d.y)*g;for(let v of[-1,1]){let S=d.ang+v*(.75+o()*.5)+(o()-.5)*.3,b=(10+o()*10)*(1-g*.3),x=y+Math.cos(S)*b,M=w+Math.sin(S)*b,L=40+o()*50,R=24+o()*30,I=18+o()*22,U=g>.7&&o()<.5;s.strokeStyle=U?`rgb(${R+40},${L+45},${I+10})`:`rgb(${R},${L},${I})`,r.strokeStyle="#fff",s.lineWidth=r.lineWidth=1.5;for(let O of[s,r])O.beginPath(),O.moveTo(y,w),O.lineTo(x,M),O.stroke()}}}let l=s.getImageData(0,0,256,256).data,c=r.getImageData(0,0,256,256).data,h=new Uint8Array(256*256*4);for(let d=0;d<256*256;d++)h[d*4]=l[d*4],h[d*4+1]=l[d*4+1],h[d*4+2]=l[d*4+2],h[d*4+3]=c[d*4];let u=new Zi(h,256,256,Li);return u.colorSpace=qt,u.generateMipmaps=!0,u.minFilter=Oi,u.magFilter=wt,u.flipY=!1,u.anisotropy=4,u.needsUpdate=!0,u}function tp(n,e){let t=e+1,i=new Float32Array(t*t*3),s=new Float32Array(t*t*3),r=h=>h*(.35+.65*h*h),o=new C;for(let h=0;h<t;h++){let u=r(h/e*2-1)*800;for(let d=0;d<t;d++){let f=r(d/e*2-1)*800,p=(h*t+d)*3;i[p]=f,i[p+1]=n.sample(f,u),i[p+2]=u,n.normal(f,u,o),s[p]=o.x,s[p+1]=o.y,s[p+2]=o.z}}let a=new Uint32Array(e*e*6),l=0;for(let h=0;h<e;h++)for(let u=0;u<e;u++){let d=h*t+u,f=d+1,p=d+t,_=p+1;u+h&1?a.set([d,p,f,f,p,_],l):a.set([d,p,_,d,_,f],l),l+=6}let c=new nt;return c.setAttribute("position",new it(i,3)),c.setAttribute("normal",new it(s,3)),c.setIndex(new it(a,1)),c.computeBoundingSphere(),c}function ip(n,e){let t=new mt({roughness:1,metalness:0});return t.onBeforeCompile=i=>{Gt(i),Object.assign(i.uniforms,{tGrassA:{value:n.grassA},tGrassN:{value:n.grassN},tRockA:{value:n.rockA},tRockN:{value:n.rockN},tPebA:{value:n.pebA},tPebN:{value:n.pebN},uMacro:Se.uMacro,uForest:{value:e}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      `).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);")},t.customProgramCacheKey=()=>"terrain-v1",t}var ny=Gi(77),sy=Gi(91),ls=256;function np(n,e,t,i){let s=n.sample(e,t);n.normal(e,t,i);let r=1-i.y,o=.5+.5*(.7*ny(e*.0055,t*.0055)+.3*sy(e*.017,t*.017));o=Vt(.42,.62,o);let a=Math.hypot(e*.95,t+40);o=Math.max(o,Vt(250,330,a)*(1-Vt(420,520,a))*.85),o*=Vt(2.6,6.5,s),o*=1-Vt(120,175,s),o*=1-Vt(.38,.58,r);let l=Math.hypot(e-Lt.x,t-Lt.z);o*=Vt(40,95,l);let c=new ve(wi.x-Lt.x,wi.z-Lt.z).normalize(),h=(e-Lt.x)*c.x+(t-Lt.z)*c.y,u=Math.abs((e-Lt.x)*c.y-(t-Lt.z)*c.x);return h>0&&h<260&&(o*=Vt(40,90,u)),o}function sp(n){let e=new Uint8Array(ls*ls),t=new C,i=1600/ls;for(let r=0;r<ls;r++)for(let o=0;o<ls;o++){let a=-800+(o+.5)*i,l=-800+(r+.5)*i;e[r*ls+o]=Math.round(np(n,a,l,t)*255)}let s=new Zi(e,ls,ls,ns,pi);return s.minFilter=wt,s.magFilter=wt,s.generateMipmaps=!1,s.needsUpdate=!0,s}function rp(n){let e=Ti(2024),t=7.2,i=new C,s=[],r=Math.floor(1240/t);for(let o=0;o<r;o++)for(let a=0;a<r;a++){let l=-620+(a+e())*t,c=-620+(o+e())*t;if(Math.hypot(l,c+20)>640)continue;let h=np(n,l,c,i),u=.012*Vt(3,6,n.sample(l,c))*(1-Vt(.3,.5,1-i.y))*(1-Vt(100,150,n.sample(l,c))),d=Vt(45,100,Math.hypot(l-Lt.x,c-Lt.z)),f=h*.85+u*d;if(e()>f)continue;let p=n.sample(l,c);p<2.2||s.push({x:l,y:p,z:c,s:.55+e()*.7*(.6+.4*h),rot:e()*Math.PI*2,v:Math.floor(e()*3),pr:e(),tilt:(e()-.5)*.06})}return s.sort((o,a)=>o.pr-a.pr),s}function ry(n){let e=[];for(let s=0;s<n;s++){let r=s/n;e.push(-.5,r,0,.5,r,0)}e.push(0,1,0);let t=[];for(let s=0;s<n-1;s++){let r=s*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}let i=(n-1)*2;return t.push(i,i+1,i+2),{pos:e,idx:t}}function vu(n,e){let{count:t,tile:i,range:s,width:r,segs:o}=n,a=new Es,{pos:l,idx:c}=ry(o);a.setAttribute("position",new ze(l,3)),a.setAttribute("normal",new ze(new Array(l.length).fill(0).map((m,g)=>g%3===2?1:0),3)),a.setIndex(c);let h=new Float32Array(t*4),u=Ti(o*1e3+t),d=Math.ceil(Math.sqrt(t));for(let m=0;m<t;m++){let g=m%d,y=Math.floor(m/d);h[m*4]=((g+u())/d-.5)*i,h[m*4+1]=((y+u())/d-.5)*i,h[m*4+2]=u(),h[m*4+3]=u()}a.setAttribute("aOff",new hn(h,4)),a.instanceCount=t,a.boundingSphere=new oi(new C,1e6);let f=new mt({roughness:.82,metalness:0,side:ii}),p={uTile:{value:i},uRange:{value:new vt(...s)},uWidth:{value:r},uForest:{value:e}};f.onBeforeCompile=m=>{Gt(m,{translucency:!0,noFlip:!0,spec:[.6,.3]}),Object.assign(m.uniforms,p,{uHeight:Se.uHeight,uMacro:Se.uMacro,uCamPos:Se.uCamPos,uPlayer:Se.uPlayer,uTime:Se.uTime}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aOff;
        uniform sampler2D uHeight, uMacro, uForest;
        uniform vec3 uCamPos, uPlayer;
        uniform float uTime, uTile, uWidth;
        uniform vec4 uRange;
        varying vec3 vTransColor;
        varying vec3 vGrassCol;
        ${kn}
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
      `).replace("#include <begin_vertex>","vec3 transformed = bpos;"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTransColor;
varying vec3 vGrassCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vGrassCol;")},f.customProgramCacheKey=()=>"grass-v1";let _=new Ve(a,f);return _.frustumCulled=!1,_.receiveShadow=!0,_.castShadow=!1,_.userData.hideInReflection=!0,_}var Ir=16;function oy(n,e){let t=Ti(n),i=[],s=[],r=[],o=[],a=[],l=[],c=[],h=new C,u=(v,S,b,x,M,L)=>(i.push(v.x,v.y,v.z),s.push(S.x,S.y,S.z),r.push(b,x),o.push(M,M,M),a.push(L),i.length/3-1),d=e?5:8,f=e?3:7;for(let v=0;v<=f;v++){let S=v/f*Ir*.97,b=.36*Math.pow(1-S/Ir,1.15)+.03;for(let x=0;x<=d;x++){let M=x/d*Math.PI*2;u(new C(Math.cos(M)*b,S-.4,Math.sin(M)*b),h.set(Math.cos(M),.12,Math.sin(M)).normalize(),x/d*2,S/2.5,1,S/Ir*.12)}}for(let v=0;v<f;v++)for(let S=0;S<d;S++){let b=v*(d+1)+S,x=b+1,M=b+d+1,L=M+1;l.push(b,M,x,x,M,L)}let p=new C(0,1,0),_=e?1:2,m=(v,S,b,x,M,L)=>{let R=new C(0,-1,0),I=i.length/3;for(let U=0;U<=_;U++){let O=U/_,D=v.clone().addScaledVector(S,b*O).addScaledVector(R,b*.16*O*O);for(let F of[-1,1]){let N=D.clone().addScaledVector(x,F),B=new C(N.x,0,N.z),X=B.length();X>.001&&B.divideScalar(X);let H=B.multiplyScalar(.85).add(new C(0,.45+M*.5,0)).normalize(),q=(.42+.58*O)*(.62+.38*Math.sqrt(M))*L;u(N,H,O,F<0?0:1,q,(M*.35+O*.4)*Math.min(1,b/3))}}for(let U=0;U<_;U++){let O=I+U*2;c.push(O,O+1,O+2,O+1,O+3,O+2)}},g=1.8+t()*.6,y=e?1.3:.6;for(;g<Ir-.6;){let v=(g-1.8)/(Ir-1.8),S=Math.pow(1-v,.92)*4.3+.5,b=e?4:5+Math.floor(t()*3),x=t()*Math.PI*2;for(let M=0;M<b;M++){let L=x+M/b*Math.PI*2+(t()-.5)*.6,R=new C(Math.cos(L),0,Math.sin(L)),I=-.22-v*.12+(t()-.5)*.25,U=new C(R.x,I,R.z).normalize(),O=S*(.82+t()*.36),D=O*.5+.35,F=R.clone().multiplyScalar(.12).add(new C(0,g,0)),N=new C().crossVectors(U,p).normalize();N.applyAxisAngle(U,(t()-.5)*.6).multiplyScalar(D*.5);let B=.85+t()*.3;m(F,U,O,N,v,B);{let X=new C().crossVectors(U,N).normalize().multiplyScalar(D*.32);m(F,U,O*.9,X,v,B*.9)}}g+=y*(.8+t()*.45)}for(let v=0;v<(e?2:3);v++){let S=v/3*Math.PI,b=new C(Math.cos(S),0,Math.sin(S)).multiplyScalar(.45);m(new C(0,Ir-1.6,0),p,2,b,1,1)}let w=new nt;return w.setAttribute("position",new ze(i,3)),w.setAttribute("normal",new ze(s,3)),w.setAttribute("uv",new ze(r,2)),w.setAttribute("color",new ze(o,3)),w.setAttribute("aSway",new ze(a,1)),w.setIndex([...l,...c]),w.addGroup(0,l.length,0),w.addGroup(l.length,c.length,1),w.computeBoundingSphere(),w}var op=`
  #include <begin_vertex>
  {
    vec3 ip = vec3(instanceMatrix[3].x, 0.0, instanceMatrix[3].z);
    float ph = dot(ip.xz, vec2(0.07, 0.05));
    float w = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.25;
    transformed.x += w * aSway * 0.6;
    transformed.z += w * aSway * 0.25;
  }
`;function ay(n,e){let t=new mt({map:n.barkA,normalMap:n.barkN,roughness:.92,metalness:0});t.normalScale.set(1.2,1.2),t.onBeforeCompile=s=>{Gt(s),s.uniforms.uTime=Se.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uTime;`).replace("#include <begin_vertex>",op)},t.customProgramCacheKey=()=>"bark-v1";let i=new mt({map:n.needles,side:ii,vertexColors:!0,roughness:.78,metalness:0,alphaTest:.42,alphaToCoverage:e>0,color:new Te(.78,.86,.72)});return i.onBeforeCompile=s=>{Gt(s,{translucency:!0,noFlip:!0,spec:[.3,.12]}),s.uniforms.uTime=Se.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uTime;
varying vec3 vTransColor;`).replace("#include <begin_vertex>",op+`
vTransColor = vec3(0.07, 0.1, 0.02) * color.r;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTransColor;`).replace("#include <alphatest_fragment>",`diffuseColor.a = min(1.0, diffuseColor.a * (1.0 + 2.2 * smoothstep(15.0, 220.0, length(vW - cameraPosition))));
#include <alphatest_fragment>`)},i.customProgramCacheKey=()=>"leaf-v1-"+(e>0?"a2c":"at"),[t,i]}var xc=class{constructor(e,t,i,s){this.scene=e,this.trees=t.slice(0,s.trees),this.nearR=s.treeNear,this.mats=ay(i,s.msaa),this.meshes=[];let r=[0,0,0];for(let c of this.trees)r[c.v]++;let o=new Xe,a=new Ht,l=new yi;this.matrices=this.trees.map(c=>(l.set(c.tilt,c.rot,c.tilt*.7),a.setFromEuler(l),o.compose(new C(c.x,c.y,c.z),a,new C(c.s,c.s*(.9+c.pr*7%1*.25),c.s)).clone()));for(let c=0;c<3;c++){let h=[];for(let u=0;u<2;u++){let d=new un(oy(100+c*17,u),this.mats,Math.max(1,r[c]));d.count=0,d.castShadow=u===0,d.receiveShadow=!0,d.frustumCulled=!1,e.add(d),h.push(d)}this.meshes.push(h)}this.last=new C(1e9,0,0),this.grid=new Map;for(let c of this.trees){let h=Math.floor(c.x/8)+","+Math.floor(c.z/8);this.grid.has(h)||this.grid.set(h,[]),this.grid.get(h).push({x:c.x,z:c.z,r:.38*c.s+.25})}}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<36)return;this.last.copy(e);let i=this.nearR*this.nearR,s=this.meshes.map(r=>r.map(()=>0));this.trees.forEach((r,o)=>{let a=r.x-e.x,l=r.z-e.z,c=a*a+l*l<i?0:1;this.meshes[r.v][c].setMatrixAt(s[r.v][c]++,this.matrices[o])}),this.meshes.forEach((r,o)=>r.forEach((a,l)=>{a.count=s[o][l],a.instanceMatrix.needsUpdate=!0}))}colliders(e,t,i){let s=Math.floor(e/8),r=Math.floor(t/8);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.grid.get(s+a+","+(r+o));l&&i.push(...l)}}dispose(){for(let e of this.meshes)for(let t of e)this.scene.remove(t),t.geometry.dispose(),t.dispose();this.mats.forEach(e=>e.dispose())}};function Lr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new nt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ap(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=ap(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function ap(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new it(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function cp(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),_=d*p;for(let g=0;g<r;g++){let y=i?i.getX(g):g,w="";for(let v=0,S=a.length;v<S;v++){let b=a[v],x=n.getAttribute(b),M=x.itemSize;for(let L=0;L<M;L++)w+=`${Math.trunc(x[u[L]](y)*p+_)},`}w in t?h.push(t[w]):(l.push(y),t[w]=o,h.push(o),o++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,lp(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(y=>lp(y,l,c));return m.setIndex(h),m}function lp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function ly(n){let e=Gi(n),t=(c,h,u)=>(e(c,h)+e(h+3.1,u-7.7)+e(u-1.7,c+5.3))/3,i=new mo(1,3);i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=cp(i);let s=i.attributes.position,r=new C,o=new Float32Array(s.count*3),a=1+n%3*.18,l=1-n%2*.12;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c).normalize();let h=1+.38*t(r.x*1.1,r.y*1.1,r.z*1.1)+.12*t(r.x*3.4,r.y*3.4,r.z*3.4)+.04*t(r.x*8,r.y*8,r.z*8);h=Math.min(h,1.05+.25*t(r.x*.6+9,r.y*.6,r.z*.6)),r.multiplyScalar(h),r.x*=a,r.z*=l,r.y*=.66,r.y<-.2&&(r.y=-.2+(r.y+.2)*.3),s.setXYZ(c,r.x,r.y,r.z);let u=.45+.55*Vt(-.3,.45,r.y);o[c*3]=o[c*3+1]=o[c*3+2]=u}return i.setAttribute("color",new it(o,3)),i.computeVertexNormals(),i.computeBoundingSphere(),i}function cy(n){let e=new mt({vertexColors:!0,roughness:.85,metalness:0});return e.onBeforeCompile=t=>{Gt(t),Object.assign(t.uniforms,{tRockA:{value:n.rockA},tRockN:{value:n.rockN},uMacro:Se.uMacro}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      `).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = rr;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);")},e.customProgramCacheKey=()=>"rock-v1",e}var vc=class{constructor(e,t,i,s){this.scene=e;let r=Ti(555),o=new C,a=[],l=0;for(;a.length<s&&l++<s*200;){let d=r(),f=(r()-.5)*1100,p=(r()-.5)*1100;if(Math.hypot(f,p+20)>560||Ds(f,p,2.5))continue;let _=t.sample(f,p);t.normal(f,p,o);let m=1-o.y,g;if(d<.55){if(_<-.7||_>2.6)continue;g=.25+Math.pow(r(),2.2)*2.2}else if(d<.82){if(_<3||_>120||m>.3||r()>.35)continue;g=.35+Math.pow(r(),2)*2.2}else{if(m<.18||m>.55||_>200)continue;g=1.2+Math.pow(r(),1.5)*4.5}a.push({x:f,z:p,y:_-g*.22,s:g,rot:r()*Math.PI*2,v:Math.floor(r()*4),tilt:(r()-.5)*.4})}this.items=a,this.mat=cy(i),this.meshes=[];let c=new Xe,h=new Ht,u=new yi;for(let d=0;d<4;d++){let f=a.filter(_=>_.v===d),p=new un(ly(300+d*13),this.mat,Math.max(1,f.length));f.forEach((_,m)=>{u.set(_.tilt,_.rot,_.tilt*.5),h.setFromEuler(u),c.compose(new C(_.x,_.y,_.z),h,new C(_.s,_.s,_.s)),p.setMatrixAt(m,c)}),p.count=f.length,p.castShadow=!0,p.receiveShadow=!0,p.computeBoundingSphere(),e.add(p),this.meshes.push(p)}this.grid=new Map;for(let d of a){if(d.s<.6)continue;let f=Math.floor(d.x/8)+","+Math.floor(d.z/8);this.grid.has(f)||this.grid.set(f,[]),this.grid.get(f).push({x:d.x,z:d.z,r:d.s*1,top:d.y+d.s*.62})}}colliders(e,t,i){let s=Math.floor(e/8),r=Math.floor(t/8);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.grid.get(s+a+","+(r+o));l&&i.push(...l)}}dispose(){for(let e of this.meshes)this.scene.remove(e),e.geometry.dispose(),e.dispose();this.mat.dispose()}};var _c=class extends Ve{constructor(e){let t=new Pi(720,520),i=new bt(512,512,{type:Tt}),s=new Xe,r=new ft({uniforms:{mirrorSampler:{value:i.texture},normalSampler:{value:e},textureMatrix:{value:s},uTime:Se.uTime,uSunDir:Se.uSunDir,uSunCol:Se.uSunCol,uMoonDir:Se.uMoonDir,uMoonCol:Se.uMoonCol,uHeight:Se.uHeight,uSunVis:Se.uSunVis,uFogAway:Se.uFogAway,uFogSide:Se.uFogSide,uFogSun:Se.uFogSun,uFogDensity:Se.uFogDensity,uFogFalloff:Se.uFogFalloff},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 mirrorCoord;
        varying vec3 vW;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vW = wp.xyz;
          mirrorCoord = textureMatrix * wp;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:kn+mu+pu+`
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
        }`,transparent:!0,depthWrite:!1,blending:gl,blendSrc:Mo,blendDst:Mr,blendSrcAlpha:Mo,blendDstAlpha:Mr});super(t,r),this.rotation.x=-Math.PI/2,this.position.set(wi.x,0,wi.z),this.rt=i,this.textureMatrix=s,this.scale_=.5,this.hidden=[],this.renderOrder=1;let o=new Ci,a=new C,l=new C,c=new C,h=new Xe,u=new C,d=new vt,f=new C,p=new C,_=new vt,m=new ri;this.mirrorCam=m,this.onBeforeRender=(g,y,w)=>{if(w===m||(l.setFromMatrixPosition(this.matrixWorld),c.setFromMatrixPosition(w.matrixWorld),h.extractRotation(this.matrixWorld),a.set(0,0,1).applyMatrix4(h),f.subVectors(l,c),f.dot(a)>0))return;f.reflect(a).negate().add(l),h.extractRotation(w.matrixWorld),u.set(0,0,-1).applyMatrix4(h).add(c),p.subVectors(l,u).reflect(a).negate().add(l),m.position.copy(f),m.up.set(0,1,0).applyMatrix4(h).reflect(a),m.lookAt(p),m.far=w.far,m.updateMatrixWorld(),m.projectionMatrix.copy(w.projectionMatrix),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),o.setFromNormalAndCoplanarPoint(a,l).applyMatrix4(m.matrixWorldInverse),d.set(o.normal.x,o.normal.y,o.normal.z,o.constant);let v=m.projectionMatrix;_.x=(Math.sign(d.x)+v.elements[8])/v.elements[0],_.y=(Math.sign(d.y)+v.elements[9])/v.elements[5],_.z=-1,_.w=(1+v.elements[10])/v.elements[14],d.multiplyScalar(2/d.dot(_)),v.elements[2]=d.x,v.elements[6]=d.y,v.elements[10]=d.z+1-.003,v.elements[14]=d.w,m.projectionMatrixInverse.copy(v).invert();let S=g.getRenderTarget(),b=g.shadowMap.autoUpdate;this.visible=!1;for(let x of this.hidden)x.visible=!1;g.shadowMap.autoUpdate=!1,g.setRenderTarget(i),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(y,m),this.visible=!0;for(let x of this.hidden)x.visible=!0;g.shadowMap.autoUpdate=b,g.setRenderTarget(S)}}setSize(e,t,i){this.rt.setSize(Math.max(64,Math.round(e*i)),Math.max(64,Math.round(t*i)))}};var Dr=class n extends Ve{constructor(){let e=n.SkyShader,t=new ft({name:e.name,uniforms:Qi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:ai,depthWrite:!1});super(new Si(1,1,1),t),this.isSky=!0}};Dr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var gn={turbidity:3.2,rayleigh:1.4,mie:.0045,g:.82},_u=(n,e,t)=>Math.min(t,Math.max(e,n)),hy=[5804542996261093e-21,13562911419845635e-21,30265902468824876e-21],uy=[18399918514433978e-2,27798023919660528e-2,40790479543861094e-2];function up(n,e){let t=1e3*Math.max(0,1-Math.exp(-((1.6110731556870734-Math.acos(_u(e.y,-1,1)))/1.5))),i=hy.map(m=>m*gn.rayleigh),s=uy.map(m=>.434*(.2*gn.turbidity*1e-17)*m*gn.mie),r=Math.acos(Math.max(0,n.y)),o=1/(Math.cos(r)+.15*Math.pow(93.885-r*180/Math.PI,-1.253)),a=8400*o,l=1250*o,c=[0,1,2].map(m=>Math.exp(-(i[m]*a+s[m]*l))),h=n.x*e.x+n.y*e.y+n.z*e.z,u=3/(16*Math.PI)*(1+Math.pow(h*.5+.5,2)),d=gn.g*gn.g,f=1/(4*Math.PI)*((1-d)/Math.pow(1-2*gn.g*h+d,1.5)),p=[0,0,0],_=_u(Math.pow(1-e.y,5),0,1);for(let m=0;m<3;m++){let g=(i[m]*u+s[m]*f)/(i[m]+s[m]),y=Math.pow(t*g*(1-c[m]),1.5);y*=1+(Math.pow(t*g*c[m],.5)-1)*_,p[m]=(y+.1*c[m])*.04+[0,3e-4,75e-5][m]}return{L:p,Fex:c}}function yc(n,e){return up(n,e).L}function dy(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,20,64,64,64);t.addColorStop(0,"rgba(190,205,255,0.35)"),t.addColorStop(1,"rgba(190,205,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.beginPath(),e.arc(64,64,22,0,Math.PI*2),e.fillStyle="#f2f0e6",e.fill(),e.save(),e.clip();for(let[s,r,o,a]of[[56,56,8,.22],[70,60,6,.18],[62,72,7,.16],[74,74,4,.2],[52,68,4,.12],[69,50,3,.15]])e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fillStyle=`rgba(110,110,120,${a})`,e.fill();e.restore();let i=new Ki(n);return i.colorSpace=qt,i}var bc=class n{constructor(e,t){this.renderer=e,this.scene=t,this.sky=new Dr,this.sky.scale.setScalar(4e3),t.add(this.sky),this.envSky=new Dr,this.envSky.scale.setScalar(4e3),this.envScene=new Ss,this.envScene.add(this.envSky);for(let i of[this.sky,this.envSky]){let s=i.material.fragmentShader;if(!s.includes("gl_FragColor = vec4( texColor, 1.0 );"))throw new Error("Sky: point d'insertion manquant");i.material.fragmentShader=s.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor, vec3( 40.0 ) ), 1.0 );");let r=i.material.uniforms;r.turbidity.value=gn.turbidity,r.rayleigh.value=gn.rayleigh,r.mieCoefficient.value=gn.mie,r.mieDirectionalG.value=gn.g,r.cloudCoverage.value=.34,r.cloudDensity.value=.5,r.cloudElevation.value=.55,r.cloudScale.value=22e-5,r.cloudSpeed.value=25e-6}this.envSky.material.uniforms.showSunDisc.value=0,this.pmrem=new Er(e),this.envRT=null,this.sun=new vr(16777215,1),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,this.sun.shadow.radius=2.5,t.add(this.sun,this.sun.target),this.moon=new vr(10466303,0),this.moon.position.copy(Se.uMoonDir.value).multiplyScalar(1e3),this.moonFill=new _o(7309e3,724242,0),t.add(this.moon,this.moon.target,this.moonFill),this.moonDisc=new ws(new Zn({map:dy(),color:new Te(2.2,2.3,2.5),transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.moonDisc.position.copy(Se.uMoonDir.value).multiplyScalar(1800),this.moonDisc.scale.setScalar(64),this.moonDisc.renderOrder=-1,t.add(this.moonDisc),this.dir=new C,this.hour=18.9,this.exposure=.5}static sunDirection(e,t=new C){let i=(e-6)/14,s=st.degToRad(57*Math.sin(Math.PI*i)-3.5),r=st.degToRad(180-(e-13)*26.5);return t.set(Math.sin(r)*Math.cos(s),Math.sin(s),-Math.cos(r)*Math.cos(s))}setHour(e){this.hour=e;let t=n.sunDirection(e,this.dir);this.sky.material.uniforms.sunPosition.value.copy(t),this.envSky.material.uniforms.sunPosition.value.copy(t),Se.uSunDir.value.copy(t);let{Fex:i}=up(new C(t.x,Math.max(t.y,0),t.z).normalize(),t),r=22*st.smoothstep(t.y,.012,.085);this.sun.color.setRGB(i[0],i[1],i[2]);let o=Math.max(i[0],i[1],i[2]);this.sun.color.multiplyScalar(1/Math.max(o,1e-4)),this.sun.intensity=r*Math.pow(o,.6),Se.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);let a=st.smoothstep(-t.y,-.03,.12);this.moon.intensity=.9*a,this.moonFill.intensity=.35*a,Se.uMoonCol.value.copy(this.moon.color).multiplyScalar(this.moon.intensity),this.moonDisc.material.opacity=a,this.moonDisc.visible=a>.01;let l=.035,c=new ve(t.x,t.z).normalize(),h=(g,y)=>new C(g,l,y).normalize(),u=yc(h(c.x,c.y),t),d=yc(h(-c.y,c.x),t),f=yc(h(-c.x,-c.y),t);Se.uFogSun.value.setRGB(...u.map((g,y)=>Math.min(g,d[y]*1.6))),Se.uFogSide.value.setRGB(...d),Se.uFogAway.value.setRGB(...f),Se.uFogDensity.value=st.lerp(1/4200,1/11e3,st.smoothstep(t.y,.05,.6));let p=yc(new C(-c.x*.6,.8,-c.y*.6).normalize(),t),_=.2126*p[0]+.7152*p[1]+.0722*p[2],m=.2126*d[0]+.7152*d[1]+.0722*d[2];this.exposure=_u(.36/Math.pow(Math.max((_+m)*.5,1e-4),.75),.18,6)}updateEnvironment(){let e=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,5e3),this.scene.environment=this.envRT.texture,e&&e.dispose()}followShadow(e,t){let i=this.sun.shadow.camera;i.right!==t&&(i.left=-t,i.right=t,i.top=t,i.bottom=-t,i.near=1,i.far=1400,i.updateProjectionMatrix());let s=2*t/this.sun.shadow.mapSize.x,r=this.dir,o=new Xe().lookAt(new C,r.clone().negate(),new C(0,1,0)),a=o.clone().invert(),l=e.clone().applyMatrix4(a);l.x=Math.round(l.x/s)*s,l.y=Math.round(l.y/s)*s,l.applyMatrix4(o),this.sun.target.position.copy(l),this.sun.position.copy(l).addScaledVector(r,700),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld()}tick(e){this.sky.material.uniforms.time.value=e}};function dp(n){let e=Ti(4242),t=new Float32Array(n*3),i=new Float32Array(n),s=34;for(let l=0;l<n;l++)t[l*3]=(e()-.5)*s,t[l*3+1]=e(),t[l*3+2]=(e()-.5)*s,i[l]=e();let r=new nt;r.setAttribute("position",new it(t,3)),r.setAttribute("aRnd",new it(i,1));let o=new ft({uniforms:{uTime:Se.uTime,uCamPos:Se.uCamPos,uHeight:Se.uHeight,uSunDir:Se.uSunDir,uSunCol:Se.uSunCol,uSunVis:Se.uSunVis,uTile:{value:s},uScale:{value:1}},vertexShader:kn+`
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
      }`,transparent:!0,depthWrite:!1,blending:Fn}),a=new Ts(r,o);return a.frustumCulled=!1,a.userData.hideInReflection=!0,a.renderOrder=2,a}function fp(){let n=Gi(808),e=360,t=14,i=880,s=2700,r=-40,o=[],a=[];for(let u=0;u<=t;u++){let d=u/t,f=i+(s-i)*Math.pow(d,1.3);for(let p=0;p<=e;p++){let _=p/e*Math.PI*2,m=Math.cos(_),g=Math.sin(_),y=0,w=1,v=2.2,S=0;for(let M=0;M<5;M++)y+=w*(1-Math.abs(n(m*v+d*1.7*(M+1),g*v-d*1.3))),S+=w,w*=.5,v*=2.1;y/=S;let b=Math.pow(Math.sin(Math.PI*Math.min(1,d*1.15)),.7),x=-40+(90+330*Math.pow(y,2.2))*b*(d<.08?d/.08:1);o.push(m*f,x,r+g*f)}}for(let u=0;u<t;u++)for(let d=0;d<e;d++){let f=u*(e+1)+d,p=f+1,_=f+e+1,m=_+1;a.push(f,p,_,p,m,_)}let l=new nt;l.setAttribute("position",new ze(o,3)),l.setIndex(a),l.computeVertexNormals();let c=new mt({color:new Te(.055,.07,.06),roughness:1,metalness:0});c.onBeforeCompile=u=>{Gt(u,{noSunVis:!0}),u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`
      float snowH = smoothstep(190.0, 280.0, vW.y + 50.0 * sin(vW.x * 0.011) * sin(vW.z * 0.017));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.53, 0.6), snowH * 0.8);`)},c.customProgramCacheKey=()=>"horizon-v1";let h=new Ve(l,c);return h.frustumCulled=!1,h}var fy=1.68,Mc=class{constructor(e,t,i){this.camera=e,this.field=t,this.dom=i,this.pos=new C(Lt.x,t.sample(Lt.x,Lt.z),Lt.z),this.vel=new C,this.yaw=Lt.yaw,this.pitch=.02,this.onGround=!0,this.keys=new Set,this.joy=new ve,this.touchRun=!1,this.pad=new ve,this.padRun=!1,this.joyLean=!1,this.jumpReq=!1,this.enabled=!1,this.walkPhase=0,this.bob=0,this.locked=!1,this.dragging=!1,this.onStep=null,this.colliders=[],this.getColliders=null,this.sens=.0021,this.frozen=!1,this.lookHook=null,this.moved=0,this.ranTime=0,this.lookAmount=0,this.onJump=null,this._bind()}_bind(){let e=i=>{this.enabled&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),this.keys.add(i.code),i.code==="Space"&&(this.jumpReq=!0))},t=i=>this.keys.delete(i.code);window.addEventListener("keydown",e),window.addEventListener("keyup",t),window.addEventListener("blur",()=>this.keys.clear()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.dom,!this.locked&&this.enabled&&this.onUnlock&&this.onUnlock()}),document.addEventListener("mousemove",i=>{this.enabled&&(this.locked||this.dragging)&&this.look(i.movementX,i.movementY)}),this.dom.addEventListener("pointerdown",i=>{!this.enabled||i.pointerType==="touch"||!this.locked&&(i.button===2||!this.leftIsAction)&&(this.dragging=!0)}),this.dom.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("pointerup",i=>{i.pointerType!=="touch"&&(this.dragging=!1)})}look(e,t){this.lookHook&&this.lookHook(e,t)&&(e=0),this.lookAmount+=Math.hypot(e,t)*this.sens,this.yaw-=e*this.sens,this.pitch=st.clamp(this.pitch-t*this.sens,-1.45,1.45)}async lock(){try{let e=this.dom.requestPointerLock&&this.dom.requestPointerLock();return e&&e.catch&&await e,!0}catch{return!1}}bindTouch(e,t,i){let s=null,r=null,o=0,a=0,l=0,c=0,h=56;e.addEventListener("pointerdown",d=>{d.pointerType!=="touch"||!this.enabled||(e.setPointerCapture(d.pointerId),d.clientX<window.innerWidth*.45&&s===null&&(!this.frozen||this.joyLean)?(s=d.pointerId,o=d.clientX,a=d.clientY,i.style.transform=`translate(${o-60}px, ${a-60}px)`,i.classList.add("on"),t.style.transform="translate(0px, 0px)"):r===null&&(r=d.pointerId,l=d.clientX,c=d.clientY))}),e.addEventListener("pointermove",d=>{if(d.pointerId===s){let f=d.clientX-o,p=d.clientY-a,_=Math.hypot(f,p);_>h&&(f*=h/_,p*=h/_),t.style.transform=`translate(${f}px, ${p}px)`,this.joy.set(f/h,-p/h)}else d.pointerId===r&&(this.look((d.clientX-l)*1.5,(d.clientY-c)*1.5),l=d.clientX,c=d.clientY)});let u=d=>{d.pointerId===s&&(s=null,this.joy.set(0,0),i.classList.remove("on")),d.pointerId===r&&(r=null)};e.addEventListener("pointerup",u),e.addEventListener("pointercancel",u)}groundAt(e,t){let i=this.field.sample(e,t);return Ds(e,t)?Math.max(i,Ne.top):i}update(e){let t=this.keys,i=0,s=0;this.enabled&&!this.frozen&&((t.has("KeyW")||t.has("ArrowUp"))&&(s+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(s-=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(i-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(i+=1),i+=this.joy.x+this.pad.x,s+=this.joy.y+this.pad.y);let r=Math.hypot(i,s);r>1&&(i/=r,s/=r);let o=!this.frozen&&(t.has("ShiftLeft")||t.has("ShiftRight")||this.touchRun||this.padRun||this.joy.length()>.92),a=this.groundAt(this.pos.x,this.pos.z),l=a<.15,c=Ds(this.pos.x,this.pos.z)&&this.pos.y>Ne.top-.1,h=(o?6.2:2.7)*(l?.55:1),u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=(-u*s+d*i)*h,p=(-d*s-u*i)*h,_=this.onGround?10:2.5,m=1-Math.exp(-_*e);this.vel.x+=(f-this.vel.x)*m,this.vel.z+=(p-this.vel.z)*m,this.vel.y-=19*e,this.jumpReq&&this.onGround&&!this.frozen&&this.enabled&&(this.vel.y=5,this.onGround=!1,this.onJump&&this.onJump()),this.jumpReq=!1;let g=this.pos.x,y=this.pos.z,w=g+this.vel.x*e,v=y+this.vel.z*e,S=this.groundAt(w,v),b=Math.hypot(w-g,v-y);if(b>1e-5){let N=Math.max(a,this.pos.y-.05);((S-N)/b>.95&&S>N||S<-.85)&&(w=g,v=y,this.vel.x*=.2,this.vel.z*=.2)}this.colliders.length=0,this.getColliders&&this.getColliders(w,v,this.colliders);for(let N of this.colliders){let B=w-N.x,X=v-N.z,H=Math.hypot(B,X),q=N.r+.3;N.top!==void 0&&this.pos.y>N.top-.25||H<q&&H>1e-4&&(w=N.x+B/H*q,v=N.z+X/H*q)}let x=w,M=v+20,L=Math.hypot(x,M);L>fc&&(w=x/L*fc,v=M/L*fc-20),this.pos.x=w,this.pos.z=v,this.pos.y+=this.vel.y*e;let R=this.groundAt(w,v);for(let N of this.colliders){if(N.top===void 0)continue;Math.hypot(w-N.x,v-N.z)<N.r*.75&&this.pos.y>=N.top-.3&&(R=Math.max(R,N.top))}this.pos.y<=R?(this.pos.y=R,this.vel.y=0,this.onGround=!0):this.pos.y>R+.25?this.onGround=!1:this.vel.y<=0&&(this.pos.y=R,this.vel.y=0,this.onGround=!0);let I=Math.hypot(this.vel.x,this.vel.z);if(this.moved+=Math.hypot(w-g,v-y),o&&I>4&&(this.ranTime+=e),this.onGround&&I>.3){let N=this.walkPhase;this.walkPhase+=e*I*2.1,Math.floor(N/Math.PI)!==Math.floor(this.walkPhase/Math.PI)&&this.onStep&&this.onStep(o,l,c)}let U=this.onGround?Math.min(I/6,1):0;this.bob+=(U-this.bob)*(1-Math.exp(-6*e));let O=this.camera,D=Math.abs(Math.sin(this.walkPhase))*.055*this.bob,F=Math.cos(this.walkPhase)*.03*this.bob;O.position.set(this.pos.x+d*F,this.pos.y+fy+D,this.pos.z-u*F),O.rotation.set(this.pitch,this.yaw,0,"YXZ")}};var Sc=class{constructor(){this.ctx=null,this.muted=!1,this.day=1,this.nextBird=0}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination),this.master.gain.setTargetAtTime(this.muted?0:.9,t.currentTime,1.5);let i=t.sampleRate*4,s=t.createBuffer(1,i,t.sampleRate),r=t.createBuffer(1,i,t.sampleRate),o=s.getChannelData(0),a=r.getChannelData(0),l=0;for(let w=0;w<i;w++){let v=Math.random()*2-1;a[w]=v,l=(l+.02*v)/1.02,o[w]=l*3.5}this.white=r;let c=w=>{let v=t.createBufferSource();return v.buffer=w,v.loop=!0,v.start(),v},h=c(s);this.windLP=t.createBiquadFilter(),this.windLP.type="lowpass",this.windLP.frequency.value=380,this.windG=t.createGain(),this.windG.gain.value=.22,h.connect(this.windLP).connect(this.windG).connect(this.master);let u=c(r),d=t.createBiquadFilter();d.type="bandpass",d.frequency.value=2800,d.Q.value=.5,this.leavesG=t.createGain(),this.leavesG.gain.value=.012,u.connect(d).connect(this.leavesG).connect(this.master);let f=c(s),p=t.createBiquadFilter();p.type="bandpass",p.frequency.value=650,p.Q.value=1.4,this.waterG=t.createGain(),this.waterG.gain.value=0,f.connect(p).connect(this.waterG).connect(this.master);let _=t.createBuffer(1,t.sampleRate,t.sampleRate),m=_.getChannelData(0),g=Math.floor(t.sampleRate/16);for(let w=0;w<m.length;w++){let v=w%g;m[w]=v<240?(Math.random()*2-1)*Math.exp(-v/35):0}let y=(w,v)=>{let S=c(_),b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=w,b.Q.value=v;let x=t.createGain();return x.gain.value=0,S.connect(b).connect(x).connect(this.master),{src:S,g:x}};this.reelSnd=y(3200,1.2),this.dragSnd=y(5200,.9),this.dragSnd.src.playbackRate.value=4.2}_ok(){return this.ctx&&this.ctx.state==="running"}reel(e){if(!this._ok())return;let t=this.ctx.currentTime;this.reelSnd.g.gain.setTargetAtTime(e>0?.13:0,t,.03),e>0&&this.reelSnd.src.playbackRate.setTargetAtTime(.7+e*.8,t,.05)}drag(e,t=1){this._ok()&&this.dragSnd.g.gain.setTargetAtTime(e?.1*t:0,this.ctx.currentTime,.04)}_noise(e,t,i,s,r,o,a=.005){let l=this.ctx,c=l.createBufferSource();c.buffer=this.white;let h=l.createBiquadFilter();h.type=i,h.frequency.value=s,h.Q.value=r;let u=l.createGain();return u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(o,e+a),u.gain.exponentialRampToValueAtTime(4e-4,e+t),c.connect(h).connect(u).connect(this.master),c.start(e,Math.random()*3,t+.05),h}_tone(e,t,i,s,r,o="sine"){let a=this.ctx,l=a.createOscillator();l.type=o,l.frequency.setValueAtTime(t,e),l.frequency.exponentialRampToValueAtTime(i,e+s);let c=a.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(r,e+.008),c.gain.exponentialRampToValueAtTime(4e-4,e+s),l.connect(c).connect(this.master),l.start(e),l.stop(e+s+.05)}whoosh(e){if(!this._ok())return;let t=this.ctx.currentTime,i=this._noise(t,.35,"bandpass",900,1.5,.06+e*.08,.06);i.frequency.setValueAtTime(600,t),i.frequency.exponentialRampToValueAtTime(2400,t+.25)}plop(e=.3,t=10){if(!this._ok())return;let i=this.ctx.currentTime+Math.min(t/340,.15),s=Math.min(1,6/(t+3));this._tone(i,700-e*300,180,.12+e*.1,.09*s*(.6+e)),this._noise(i,.15+e*.35,"lowpass",1200+e*1500,.7,.08*s*(.4+e))}tick(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(e,1300,900,.06,.03)}bell(e=1){if(!this._ok())return;let t=this.ctx.currentTime,i=(s,r)=>{this._tone(t+s,2480,2465,.55,.03*r,"sine"),this._tone(t+s,3720,3700,.32,.016*r,"sine")};i(0,e),e>.6&&(i(.12,e*.9),i(.25,e*.75),i(.4,e*.6))}snap(){if(!this._ok())return;let e=this.ctx.currentTime;this._noise(e,.12,"highpass",2500,.7,.25,.002),this._tone(e,2400,300,.25,.05,"triangle")}chime(e){if(!this._ok())return;let t=this.ctx.currentTime,i={step:[[880,0],[1320,.09]],catch:[[523,0],[659,.1],[784,.2],[1047,.32]],level:[[392,0],[523,.12],[659,.24],[784,.36],[1047,.5]],bite:[[740,0],[740,.12]],fail:[[392,0],[311,.16]]}[e]||[];for(let[s,r]of i)this._tone(t+r,s,s*.998,e==="level"?.5:.3,e==="bite"?.05:.06,"triangle")}setMuted(e){this.muted=e,this.ctx&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.3)}update(e,t,i){if(!this.ctx||this.ctx.state!=="running")return;let s=this.ctx.currentTime;this.windLP.frequency.setTargetAtTime(260+t*520,s,.4),this.windG.gain.setTargetAtTime(.12+t*.22,s,.5),this.leavesG.gain.setTargetAtTime(.004+t*.02,s,.5),this.waterG.gain.setTargetAtTime(i*(.05+.03*Math.sin(e*.9)),s,.4),e>this.nextBird&&(this.nextBird=e+2.5+Math.random()*7/Math.max(this.day,.15),Math.random()<this.day&&this.bird())}bird(){let e=this.ctx,t=e.createStereoPanner?e.createStereoPanner():null,i=e.createGain();i.gain.value=0,t?(t.pan.value=Math.random()*1.6-.8,i.connect(t).connect(this.master)):i.connect(this.master);let s=.015+Math.random()*.03,r=2600+Math.random()*2400,o=2+Math.floor(Math.random()*5),a=e.currentTime+.05,l=Math.random();for(let c=0;c<o;c++){let h=e.createOscillator();h.type="sine";let u=r*(.9+Math.random()*.25),d=.05+Math.random()*.09;h.frequency.setValueAtTime(u,a),l<.5?h.frequency.exponentialRampToValueAtTime(u*1.45,a+d):h.frequency.exponentialRampToValueAtTime(u*.7,a+d);let f=e.createGain();f.gain.value=0,f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(s,a+.012),f.gain.exponentialRampToValueAtTime(5e-4,a+d),h.connect(f).connect(i),h.start(a),h.stop(a+d+.02),a+=d+.04+Math.random()*.12}i.gain.value=1}step(e,t,i){if(!this.ctx||this.ctx.state!=="running")return;let s=this.ctx;if(i){let h=s.currentTime;this._tone(h,160+Math.random()*40,90,.12,e?.12:.08),this._noise(h,.08,"bandpass",900,1.5,e?.06:.04,.003);return}let r=s.createBufferSource();r.buffer=this.white;let o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=t?700:1500+Math.random()*900,o.Q.value=t?1.2:.8;let a=s.createGain(),l=s.currentTime,c=(e?.09:.055)*(t?1.6:1);a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(c,l+.015),a.gain.exponentialRampToValueAtTime(5e-4,l+(t?.25:.14)),r.connect(o).connect(a).connect(this.master),r.start(l,Math.random()*3,.3)}};var pp=1.1;function wc(n,e,t,i,s,r){let o=new Si(n,e,t),a=o.attributes.uv,l=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let u=0;u<6;u++)for(let d=0;d<4;d++){let f=u*4+d;a.setXY(f,a.getX(f)*l[u][0]/pp,a.getY(f)*l[u][1]/pp)}let c=o.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h[u*3]=i,h[u*3+1]=s,h[u*3+2]=r;return o.setAttribute("aWood",new it(h,3)),o}function py(n){let e=new mt({roughness:.9,metalness:0});return e.onBeforeCompile=t=>{Gt(t),t.uniforms.tWoodA={value:n.woodA},t.uniforms.tWoodN={value:n.woodN},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aWood;
varying vec2 vWUv;
varying float vTint;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vWUv = uv + aWood.xy; vTint = aWood.z;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"wood-v1",e}function mp(n,e){let t=Ti(808),i=[],s=new Xe,r=new Ht,o=new yi,a=new C(1,1,1),l=Math.atan2(Ne.ux,Ne.uz),c=(g,y)=>({x:Ne.x+Ne.ux*g+Ne.uz*y,z:Ne.z+Ne.uz*g-Ne.ux*y}),h=(g,y,w,v,S,b=0,x=0,M=0)=>{let L=c(y,v);o.set(b,l+(S?Math.PI/2:0)+x,M,"YXZ"),r.setFromEuler(o),s.compose(new C(L.x,w,L.z),r,a),g.applyMatrix4(s),i.push(g)},u=Ne.top,d=.165,f=.014;for(let g=d/2;g<Ne.len;g+=d+f){let y=Ne.half*2+.06+(t()-.5)*.06,w=.78+t()*.32-(t()<.06?.2:0),v=wc(y,.038,d-t()*.01,t()*7,t()*7,w);h(v,g,u-.019+(t()-.5)*.008,(t()-.5)*.04,!1,0,(t()-.5)*.012,(t()-.5)*.012)}for(let g of[-.95,0,.95])h(wc(Ne.len,.17,.08,t()*5,t()*5,.75),Ne.len/2,u-.038-.085,g,!0);let p=[];for(let g=.3;g<=Ne.len-.1;g+=3.1)p.push(g);p.push(Ne.len-.12),p.forEach((g,y)=>{let w=y===p.length-1;for(let v of[-1.06,1.06]){let S=c(g,v),b=n.sample(S.x,S.z)-.6,x=w?u+.55:u-.04,M=x-b;if(M<.15)continue;let L=wc(M,.17,.17,t()*5,t()*5,.7+t()*.2);h(L,g,(x+b)/2,v,!1,0,0,Math.PI/2+(t()-.5)*.03)}h(wc(2.3,.15,.1,t()*5,t()*5,.72),g,u-.038-.17-.075,0,!1)});let _=Lr(i);i.forEach(g=>g.dispose()),_.computeBoundingSphere();let m=new Ve(_,py(e));return m.castShadow=!0,m.receiveShadow=!0,m}var en={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,VIEW:8,MENU:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},my={action:{key:["clic"],pad:["RT","A"]},rod:{key:["F"],pad:["Y"]},reel:{key:["R"],pad:["B"]},keep:{key:["G"],pad:["X"]},release:{key:["R"],pad:["B"]},jump:{key:["Espace"],pad:["A"]},run:{key:["Maj"],pad:["L3"]},bag:{key:["B"],pad:["LB"]},journal:{key:["J"],pad:["RB"]},photo:{key:["H"],pad:["VIEW"]},menu:{key:["\xC9chap"],pad:["MENU"]},sound:{key:["M"],pad:[]},hour:{key:["T","Y"],pad:["DPAD_H"]},next:{key:["Entr\xE9e"],pad:["A"]},go:{key:["Entr\xE9e"],pad:["X"]},skip:{key:["P"],pad:["UP"]},close:{key:["\xC9chap"],pad:["B"]},closeJournal:{key:["J"],pad:["B"]},closeBag:{key:["B"],pad:["B"]},presets:{key:["1\u20137"],pad:[]},move:{key:["KeyW","KeyA","KeyS","KeyD"],pad:["LS"]},look:{key:["souris"],pad:["RS"]},lean:{key:["KeyA","KeyD"],pad:["LS_H"]}},Tc=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),gp={A:["A","xa"],B:["B","xb"],X:["X","xx"],Y:["Y","xy"]},gy={A:["\u2715","pa"],B:["\u25CB","pb"],X:["\u25A1","px"],Y:["\u25B3","py"]},xp={xbox:{LB:"LB",RB:"RB",LT:"LT",RT:"RT",L3:"L3",R3:"R3",VIEW:"View",MENU:"Menu"},ps:{LB:"L1",RB:"R1",LT:"L2",RT:"R2",L3:"L3",R3:"R3",VIEW:"Create",MENU:"Options"}};function vp(n){let e=(t,i,s,r,o)=>`<rect x="${i}" y="${s}" width="${r}" height="${o}" rx="1.2" fill="${n.includes(t)?"currentColor":"rgba(255,255,255,.35)"}"/>`;return`<svg viewBox="0 0 18 18" aria-hidden="true">${e("u",6.5,.5,5,6.5)}${e("d",6.5,11,5,6.5)}${e("l",.5,6.5,6.5,5)}${e("r",11,6.5,6.5,5)}<rect x="6.5" y="6.5" width="5" height="5" fill="rgba(255,255,255,.35)"/></svg>`}var _p='<svg viewBox="0 0 14 20" aria-hidden="true"><rect x="1" y="1" width="12" height="18" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 1v7M1.5 8h11" stroke="currentColor" stroke-width="1.2"/><path d="M1.8 7.5V6.5a5.2 5.2 0 0 1 5.2-5.2v6.2z" fill="currentColor"/></svg>',yu=class{constructor(){if(this.touchCapable=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window),this.device=this.touchCapable?"touch":"kbm",this.padKind="xbox",this.padIndex=-1,this.listeners=[],this.layout={},this.cur=new Array(17).fill(!1),this.prev=new Array(17).fill(!1),this.ls={x:0,y:0},this.rs={x:0,y:0},this.rt=0,this.lt=0,this.connected=!1,this.rumbleOn=!0,this._rumbleT=0,this.repeat={dir:null,t:0},this.nav={key:null,x:0,y:0,el:null},typeof window>"u")return;this._guessLayout();let e=()=>this._setDevice("kbm");window.addEventListener("keydown",t=>{/^Key[A-Z]$/.test(t.code)&&t.key&&t.key.length===1&&(this.layout[t.code]=t.key.toUpperCase()),e()},!0),window.addEventListener("mousemove",t=>{Math.abs(t.movementX)+Math.abs(t.movementY)>3&&e()},!0),window.addEventListener("pointerdown",t=>this._setDevice(t.pointerType==="touch"?"touch":"kbm"),!0),window.addEventListener("gamepadconnected",t=>{this.connected=!0,t.gamepad&&this._kind(t.gamepad)}),window.addEventListener("gamepaddisconnected",t=>{t.gamepad.index===this.padIndex&&(this.padIndex=-1,this.connected=!1,this.cur.fill(!1),this.prev.fill(!1),this.ls.x=this.ls.y=this.rs.x=this.rs.y=0,this._emit("disconnect"),this.device==="pad"&&this._setDevice(this.touchCapable?"touch":"kbm"))})}on(e){this.listeners.push(e)}_emit(e,t){for(let i of this.listeners)i(e,t)}_setDevice(e){e!==this.device&&(this.device=e,typeof document<"u"&&(document.body.classList.remove("dev-kbm","dev-touch","dev-pad"),document.body.classList.add("dev-"+e),this.refresh(document)),this._emit("device",e))}applyBodyClass(){document.body.classList.add("dev-"+this.device)}_kind(e){let t=(e&&e.id||"").toLowerCase();this.padKind=/054c|playstation|dualsense|dualshock/.test(t)?"ps":"xbox"}async _guessLayout(){let e=(navigator.language||"").toLowerCase();/^fr(-fr|-be)?$/.test(e)&&Object.assign(this.layout,{KeyQ:"A",KeyA:"Q",KeyW:"Z",KeyZ:"W",KeyM:",",Semicolon:"M"}),/^de|^fr-ch/.test(e)&&Object.assign(this.layout,{KeyY:"Z",KeyZ:"Y"});try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap){let t=await navigator.keyboard.getLayoutMap();for(let i of["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyZ"])t.get(i)&&(this.layout[i]=t.get(i).toUpperCase());typeof document<"u"&&this.refresh(document)}}catch{}}keyName(e){return/^Key[A-Z]$/.test(e)?this.layout[e]||e.slice(3):e}tag(e){return`<span class="gl" data-a="${e}">${this.glyph(e)}</span>`}glyph(e,t=this.device){let i=my[e];if(!i)return"";if(t==="pad")return i.pad.length?this.padGlyph(i.pad[0]):"";if(t==="touch")return"";if(e==="move")return["KeyW","KeyA","KeyS","KeyD"].map(r=>this.keyName(r)).join("");let s=i.key;return e==="lean"?`<kbd>${Tc(this.keyName(s[0]))}</kbd><kbd>${Tc(this.keyName(s[1]))}</kbd>`:s[0]==="clic"?`<kbd class="ms">${_p}Clic</kbd>`:s[0]==="souris"?`<kbd class="ms">${_p}Souris</kbd>`:s.map(r=>`<kbd>${Tc(this.keyName(r))}</kbd>`).join(e==="hour"?" / ":"")}padGlyph(e){let t=this.padKind==="ps";if(gp[e]){let[i,s]=(t?gy:gp)[e];return`<span class="pg face ${s}">${i}</span>`}return xp.xbox[e]?`<span class="pg sh">${xp[this.padKind][e]}</span>`:e==="DPAD_H"?`<span class="pg dp">${vp("lr")}</span>`:["UP","DOWN","LEFT","RIGHT"].includes(e)?`<span class="pg dp">${vp(e[0].toLowerCase())}</span>`:e==="LS"||e==="RS"?`<span class="pg st">${e[0]}</span>`:e==="LS_H"?'<span class="pg st">L</span><span class="pg ar">\u25C0 \u25B6</span>':`<span class="pg sh">${Tc(e)}</span>`}refresh(e){for(let t of e.querySelectorAll(".gl[data-a]"))t.innerHTML=this.glyph(t.dataset.a)}poll(e){this.prev=this.cur.slice();let t=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[],i=this.padIndex>=0?t[this.padIndex]:null;for(let a of t)if(!(!a||!a.connected||i&&a.index===i.index)&&(a.buttons.some(l=>l.pressed)||a.axes.some(l=>Math.abs(l)>.6))){i=a;break}if(!i||!i.connected)return this.cur.fill(!1),this.ls.x=this.ls.y=this.rs.x=this.rs.y=0,this.rt=this.lt=0,!1;i.index!==this.padIndex&&(this.padIndex=i.index,this._kind(i),this.connected=!0);let s=i.buttons;for(let a=0;a<17;a++){let l=s[a];if(!l){this.cur[a]=!1;continue}a===en.LT||a===en.RT?this.cur[a]=l.value>(this.prev[a]?.25:.45)||l.pressed&&l.value===0:this.cur[a]=l.pressed}this.lt=s[en.LT]?s[en.LT].value:0,this.rt=s[en.RT]?s[en.RT].value:0;let r=(a,l)=>{let c=Math.hypot(a,l);if(c<.16)return[0,0];let h=Math.min(1,(c-.16)/.8)/c;return[a*h,l*h]};return[this.ls.x,this.ls.y]=r(i.axes[0]||0,i.axes[1]||0),[this.rs.x,this.rs.y]=r(i.axes[2]||0,i.axes[3]||0),(this.cur.some((a,l)=>a&&!this.prev[l])||Math.hypot(this.ls.x,this.ls.y)>.5||Math.hypot(this.rs.x,this.rs.y)>.5)&&this._setDevice("pad"),this._gp=i,this._rumbleT=Math.max(0,this._rumbleT-e),!0}down(e){return this.cur[en[e]]}pressed(e){return this.cur[en[e]]&&!this.prev[en[e]]}released(e){return!this.cur[en[e]]&&this.prev[en[e]]}navDir(e){let t=null;this.down("UP")||this.ls.y<-.6?t="up":this.down("DOWN")||this.ls.y>.6?t="down":this.down("LEFT")||this.ls.x<-.6?t="left":(this.down("RIGHT")||this.ls.x>.6)&&(t="right");let i=this.repeat;return t!==i.dir?(i.dir=t,i.t=.4,t):t?(i.t-=e,i.t<=0?(i.t=.12,t):null):null}rumble(e,t,i){if(!this.rumbleOn||this.device!=="pad"||!this._gp)return;let s=this._gp.vibrationActuator;if(!(!s||!s.playEffect))try{s.playEffect("dual-rumble",{startDelay:0,duration:i,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,t)})}catch{}}hum(e,t){this._rumbleT>0||(this._rumbleT=.11,(e>.02||t>.02)&&this.rumble(e,t,140))}navigate(e,t,i){if(e!==this.navRoot&&(this._clearFocus(),this.navRoot=e,this._enterT=.05),!e)return!1;let s=this._cands(e);if(this._enterT>0&&(this._enterT-=t,this._enterT<=0&&this.device==="pad"&&!s.includes(document.activeElement))){let a=e.querySelector("#play:not([disabled])")||s.find(l=>l.classList.contains("primary"))||s[0];a&&this._focus(a)}let r=document.activeElement;s.includes(r)||(r=null,this.nav.key&&(r=s.find(a=>yp(a)===this.nav.key)||null),!r&&this.nav.el&&this.device==="pad"&&(r=xy(s,this.nav.x,this.nav.y)),r&&this.device==="pad"&&this._focus(r));let o=this.navDir(t);if(o){let a=r?vy(s,r,o):e.querySelector("#play:not([disabled])")||s.find(l=>l.classList.contains("primary"))||s[0];return a&&this._focus(a),!0}if(this.pressed("A")&&r)return this._remember(r),r.click(),!0;if(this.pressed("B")&&i)return i(),!0;if(Math.abs(this.rs.y)>.1){let a=bp(r||e)||bp(e.querySelector(".mcard")||e);a&&(a.scrollTop+=this.rs.y*900*t)}return!1}_cands(e){return[...e.querySelectorAll("button, [data-nav]")].filter(t=>!t.disabled&&t.getClientRects().length>0&&!t.closest("[hidden]")&&getComputedStyle(t).visibility!=="hidden")}_focus(e){this.nav.el&&this.nav.el!==e&&this.nav.el.classList.remove("padfocus"),e.classList.add("padfocus"),e.focus({preventScroll:!0}),e.scrollIntoView({block:"nearest",inline:"nearest"}),this._remember(e)}_remember(e){let t=e.getBoundingClientRect();this.nav={key:yp(e),x:t.left+t.width/2,y:t.top+t.height/2,el:e}}_clearFocus(){this.nav.el&&this.nav.el.classList.remove("padfocus"),this.nav={key:null,x:0,y:0,el:null}}};function yp(n){if(n.id)return"#"+n.id;let e=Object.entries(n.dataset).map(([t,i])=>t+"="+i).join("|");return n.tagName+"|"+(e||n.textContent.trim().slice(0,40))}function bu(n){let e=n.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2,r:e}}function xy(n,e,t){let i=null,s=1/0;for(let r of n){let o=bu(r),a=Math.hypot(o.x-e,o.y-t);a<s&&(s=a,i=r)}return i}function vy(n,e,t){let i=bu(e),s=null,r=1/0;for(let o of n){if(o===e)continue;let a=bu(o),l=a.x-i.x,c=a.y-i.y,h,u,d;if(t==="up"||t==="down"?(h=t==="down"?c:-c,d=Math.min(i.r.right,a.r.right)-Math.max(i.r.left,a.r.left)>0,u=d?Math.abs(l)*.3:Math.abs(l)*2):(h=t==="right"?l:-l,d=Math.min(i.r.bottom,a.r.bottom)-Math.max(i.r.top,a.r.top)>0,u=d?Math.abs(c)*.3:Math.abs(c)*3),h<4)continue;let f=h+u;f<r&&(r=f,s=o)}return s}function bp(n){for(let e=n;e&&e!==document.body;e=e.parentElement){let t=getComputedStyle(e);if(/(auto|scroll)/.test(t.overflowY)&&e.scrollHeight>e.clientHeight+2)return e}return null}var Et=new yu,Ce=n=>Et.tag(n);var Sp={ver:{id:"ver",name:"Ver de terre",short:"Ver",level:1,float:!0,desc:"Sous un bouchon. Presque tous les poissons en veulent, surtout les gardons et les perches.",tip:"Lance, puis attends sans mouliner : surveille le bouchon."},cuillere:{id:"cuillere",name:"Cuill\xE8re tournante",short:"Cuill\xE8re",level:2,lure:!0,desc:"Leurre en m\xE9tal qui brille en tournant. Les carnassiers (brochet, perche, truite) l'attaquent.",tip:"Lance, puis mouline doucement : le leurre doit bouger pour attirer les poissons."},mouche:{id:"mouche",name:"Mouche s\xE8che",short:"Mouche",level:3,fly:!0,desc:"Flotte \xE0 la surface. Id\xE9ale pour les truites qui gobent, \xE0 l'aube et au cr\xE9puscule.",tip:"Pose-la pr\xE8s des ronds dans l'eau et ferre d\xE8s que l'eau \xE9clate."},alevin:{id:"alevin",name:"Alevin (vif)",short:"Vif",level:2,float:!0,live:!0,desc:"Un petit poisson vivant sous un gros flotteur : l'app\xE2t des brochets et des grosses perches.",tip:"Quand le flotteur part sur le c\xF4t\xE9, attends qu'il plonge pour ferrer : le brochet doit avaler le vif."},asticot:{id:"asticot",name:"Asticots",short:"Asticots",level:2,float:!0,desc:"Petites larves blanches tr\xE8s appr\xE9ci\xE9es des gardons, chevesnes et truites.",tip:"Deux ou trois sur un petit hame\xE7on, au flotteur ou au fond."},mais:{id:"mais",name:"Ma\xEFs doux",short:"Ma\xEFs",level:3,float:!0,desc:"Grains jaunes et sucr\xE9s : carpes, tanches et gros gardons en raffolent.",tip:"Deux grains sur un hame\xE7on moyen, pos\xE9s pr\xE8s du fond."},bouillette:{id:"bouillette",name:"Bouillette",short:"Bouillette",level:5,desc:"Boule de farine et d'\u0153ufs cuite, trop grosse pour les petits poissons : l'app\xE2t des grosses carpes.",tip:"Au fond, avec un fil solide. Les carpes mordent surtout le soir et la nuit."}},Bn=[{id:"gardon",name:"Gardon",latin:"Rutilus rutilus",min:.06,max:.75,K:1.35,depth:[.4,5],baits:{ver:1,cuillere:.06,mouche:.35,alevin:0,asticot:1.3,mais:.7,bouillette:0},layer:.8,hook:[1,2],shy:.8,freq:1,fight:.35,jump:0,nibbles:[2,4],window:.95,xp:8,desc:"Petit poisson argent\xE9 aux nageoires rouges. Il grignote plusieurs fois avant de mordre.",look:{h:.27,w:.1,hump:.38,ped:.08,back:"#3d4a44",side:"#c9ccc4",belly:"#f1efe6",fin:"#c4442c",pattern:0,metal:.55}},{id:"perche",name:"Perche",latin:"Perca fluviatilis",min:.1,max:1.7,K:1.45,depth:[.8,7],baits:{ver:.75,cuillere:1,mouche:.12,alevin:.55,asticot:.55,mais:.05,bouillette:0},layer:.6,hook:[2,3],shy:.4,freq:.85,fight:.55,jump:.05,nibbles:[1,3],window:1.05,xp:14,desc:"Ray\xE9e de noir, nageoires orange. Elle chasse en bande et attaque volontiers la cuill\xE8re.",look:{h:.29,w:.12,hump:.33,ped:.08,back:"#3b4a1f",side:"#9aa449",belly:"#e9e2c0",fin:"#e0662a",pattern:1,metal:.15,spiny:1}},{id:"truite",name:"Truite fario",latin:"Salmo trutta fario",min:.25,max:3.2,K:1.1,depth:[.8,8],baits:{ver:.35,cuillere:.75,mouche:1.3,alevin:.3,asticot:.6,mais:.1,bouillette:0},layer:.3,hook:[2,3],shy:1,freq:.55,fight:.8,jump:.45,nibbles:[0,1],window:.8,xp:26,golden:1.9,rise:2.6,desc:"Robe dor\xE9e ponctu\xE9e de rouge et de noir. Vive et sauteuse, elle gobe en surface au coucher du soleil.",look:{h:.22,w:.11,hump:.4,ped:.1,back:"#4b4a28",side:"#b39a55",belly:"#efe2bd",fin:"#8a7444",pattern:2,metal:.2,adipose:1}},{id:"brochet",name:"Brochet",latin:"Esox lucius",min:1,max:10,K:.68,depth:[1.5,10],baits:{ver:.03,cuillere:.95,mouche:0,alevin:1.8,asticot:0,mais:0,bouillette:0},layer:.5,hook:[3,4],shy:.2,freq:.32,fight:1,jump:.25,nibbles:[0,0],window:1.15,xp:44,desc:"Le grand pr\xE9dateur du lac. Il frappe les leurres avec violence : une ligne solide aide beaucoup.",look:{h:.15,w:.1,hump:.5,ped:.11,back:"#2f3a1c",side:"#6e7a3a",belly:"#e6e0c4",fin:"#8b6a34",pattern:3,metal:.1,pike:1}},{id:"omble",name:"Omble chevalier",latin:"Salvelinus alpinus",min:.3,max:3.5,K:1,depth:[5,14],baits:{ver:.5,cuillere:.7,mouche:.1,alevin:.35,asticot:.3,mais:.05,bouillette:0},layer:.9,hook:[2,3],shy:.9,freq:.22,fight:.75,jump:.1,nibbles:[0,2],window:.9,xp:60,desc:"Poisson des lacs d'altitude au ventre rouge vif. Il vit en profondeur : lance loin, l\xE0 o\xF9 c'est profond.",look:{h:.22,w:.11,hump:.4,ped:.1,back:"#2c3a3c",side:"#6f7c74",belly:"#d9512a",fin:"#c94a26",pattern:4,metal:.2,adipose:1}},{id:"doree",name:"Truite dor\xE9e",latin:"L\xE9gende du lac",min:1.8,max:4.6,K:1.12,depth:[3.5,14],baits:{ver:.2,cuillere:.6,mouche:1,alevin:.25,asticot:.2,mais:0,bouillette:0},layer:.45,hook:[2,3],shy:1,freq:.05,fight:1,jump:.55,nibbles:[0,0],window:.75,xp:250,onlyGolden:!0,legendary:!0,desc:"On raconte qu'elle ne mord qu'\xE0 l'heure dor\xE9e, quand le soleil fr\xF4le les cr\xEAtes, au-dessus des eaux profondes.",look:{h:.23,w:.11,hump:.4,ped:.1,back:"#8a6a1c",side:"#f0c040",belly:"#fff1c4",fin:"#e8a030",pattern:5,metal:.65,adipose:1}},{id:"chevesne",name:"Chevesne",latin:"Squalius cephalus",min:.15,max:2.8,K:1.15,depth:[.4,6],baits:{ver:.4,cuillere:.3,mouche:.8,alevin:.05,asticot:1.4,mais:.35,bouillette:0},layer:.2,hook:[1,3],shy:1,freq:.5,fight:.6,jump:.08,nibbles:[0,2],window:.85,xp:22,desc:"Grosse t\xEAte et \xE9cailles bord\xE9es de noir. Tr\xE8s m\xE9fiant, il croise juste sous la surface : fil fin et asticots.",look:{h:.23,w:.12,hump:.4,ped:.1,back:"#353d36",side:"#bfc2b6",belly:"#efece0",fin:"#a3462c",pattern:6,metal:.5}},{id:"tanche",name:"Tanche",latin:"Tinca tinca",min:.25,max:3.2,K:1.55,depth:[.6,4.5],baits:{ver:1,cuillere:0,mouche:0,alevin:0,asticot:.55,mais:.9,bouillette:.25},layer:1,hook:[2,3],shy:.6,freq:.45,fight:.65,jump:0,nibbles:[2,4],window:1.05,xp:30,golden:1.5,desc:"Robe vert olive et yeux rouges. Elle fouille la vase pr\xE8s du bord, surtout \xE0 l'aube : app\xE2t pos\xE9 au fond.",look:{h:.27,w:.13,hump:.42,ped:.15,back:"#26301a",side:"#5d6a2c",belly:"#b9a95a",fin:"#333a1d",pattern:7,metal:.15,round:1}},{id:"carpe",name:"Carpe commune",latin:"Cyprinus carpio",min:1,max:15,K:1.75,depth:[1,7],baits:{ver:.25,cuillere:0,mouche:0,alevin:0,asticot:.3,mais:1.2,bouillette:1.5},layer:1,hook:[2,4],shy:.7,freq:.32,fight:.95,jump:0,nibbles:[1,3],window:1.3,xp:50,night:1.8,desc:"Grosses \xE9cailles dor\xE9es et quatre barbillons. Tr\xE8s puissante, elle part loin : fil solide, frein bien r\xE9gl\xE9.",look:{h:.3,w:.14,hump:.38,ped:.11,back:"#3a3420",side:"#a17d39",belly:"#e3cf98",fin:"#6b4b2a",pattern:6,metal:.35,barbel:1}},{id:"cristivomer",name:"Cristivomer",latin:"Salvelinus namaycush",min:1,max:11,K:.95,depth:[6.5,14],baits:{ver:.15,cuillere:.8,mouche:0,alevin:1.1,asticot:0,mais:0,bouillette:0},layer:.95,hook:[3,4],shy:.5,freq:.1,fight:.95,jump:.05,nibbles:[0,1],window:1,xp:90,desc:"Le grand omble des lacs profonds, gris constell\xE9 de taches p\xE2les. Il ne quitte presque jamais le fond du lac.",look:{h:.2,w:.11,hump:.4,ped:.1,back:"#353b35",side:"#79827a",belly:"#e6e2d6",fin:"#6a675a",pattern:8,metal:.2,adipose:1}},{id:"lotte",name:"Lotte",latin:"Lota lota",min:.3,max:3,K:.62,depth:[3,14],baits:{ver:1,cuillere:.05,mouche:0,alevin:.7,asticot:.3,mais:0,bouillette:.05},layer:1,hook:[2,4],shy:.3,freq:.35,fight:.3,jump:0,nibbles:[1,3],window:1.1,xp:45,onlyNight:!0,desc:"Seule morue d'eau douce, marbr\xE9e comme une pierre. Elle ne sort que la nuit, au ras du fond.",look:{h:.12,w:.1,hump:.33,ped:.06,back:"#3d3721",side:"#7b6c39",belly:"#d9cfa6",fin:"#4a4128",pattern:9,metal:.05,lota:1,round:1,barbel:1}},{id:"reine",name:"La Reine du lac",latin:"Carpe miroir \xB7 L\xE9gende du lac",min:16,max:24,K:1.9,depth:[2,9],baits:{ver:0,cuillere:0,mouche:0,alevin:0,asticot:0,mais:.15,bouillette:1},layer:1,hook:[3,4],shy:.8,freq:.025,fight:1,jump:0,nibbles:[1,2],window:1.4,xp:400,onlyNight:!0,legendary:!0,desc:"Une carpe miroir gigantesque. Les anciens disent qu'elle ne sort que la nuit, et ne regarde que les bouillettes.",look:{h:.31,w:.15,hump:.38,ped:.11,back:"#4a3a18",side:"#c99a32",belly:"#f2dca4",fin:"#7c5427",pattern:10,metal:.55,barbel:1}}],Mu=Object.fromEntries(Bn.map(n=>[n.id,n]));function Su(n){return n<-.03?.75:n<.22?1.6:n>.6?.6:1}var Mp=n=>n>-.02&&n<.2;function _y(n,e){return e<n.depth[0]?Math.exp(-(n.depth[0]-e)*1.6):e>n.depth[1]?Math.exp(-(e-n.depth[1])*.8):1}function wu(n,e,t,i,s){return Bn.map(r=>{let o=r.freq*(r.baits[n]||0)*_y(r,e);return s&&(o*=s(r)),Mp(t)&&r.golden&&(o*=r.golden),r.onlyGolden&&!Mp(t)&&(o=0),r.onlyNight&&t>-.03&&(o=0),r.night&&t<-.03&&(o*=r.night),i&&(o*=r.rise||1.2),o})}function wp(n,e){let t=n.reduce((s,r)=>s+r,0);if(t<=0)return null;let i=e*t;for(let s=0;s<n.length;s++)if(i-=n[s],i<=0)return Bn[s];return Bn[n.length-1]}function Tp(n,e,t){let i=Math.pow(e,2.3);t>.97&&(i=.75+.25*e);let s=n.min+(n.max-n.min)*i,r=Math.cbrt(100*s*1e3/n.K);return{kg:s,cm:r}}var Tu=n=>n<1?Math.round(n*1e3)+" g":n.toFixed(2).replace(".",",")+" kg",Eu=n=>Math.round(n)+" cm",Vo=[0,50,130,250,420,650,950,1350,1900,2600,3500,4600,6e3,7700,9800];function Ep(n){let e=1;for(;e<Vo.length&&n>=Vo[e];)e++;return e}var Wo=[{id:"first",name:"Premier poisson",desc:"Attrape ton premier poisson.",xp:20},{id:"kilo",name:"Belle prise",desc:"Un poisson de plus d'1 kg.",xp:40},{id:"pike_spoon",name:"M\xE2choires",desc:"Un brochet \xE0 la cuill\xE8re.",xp:60},{id:"trout_fly",name:"Gobage r\xE9ussi",desc:"Une truite \xE0 la mouche.",xp:60},{id:"pike_live",name:"Au vif",desc:"Un brochet p\xEAch\xE9 au vif.",xp:60},{id:"rig",name:"Monteur",desc:"Monte ta canne avec le guide de l'atelier.",xp:30},{id:"dusk",name:"Cr\xE9puscule",desc:"Un poisson quand le soleil est couch\xE9.",xp:40},{id:"release5",name:"P\xEAcheur responsable",desc:"Rel\xE2che 5 poissons.",xp:50},{id:"all",name:"Collection",desc:"Gardon, perche, truite, brochet et omble.",xp:150},{id:"fond",name:"Le nez dans la vase",desc:"Une tanche ou une carpe p\xEAch\xE9e au fond.",xp:50},{id:"heavy",name:"Poids lourd",desc:"Un poisson de plus de 5 kg.",xp:120},{id:"night",name:"Oiseau de nuit",desc:"Une lotte, la nuit.",xp:70},{id:"deep",name:"Les abysses",desc:"Un cristivomer.",xp:120},{id:"all2",name:"Grand collectionneur",desc:"Toutes les esp\xE8ces du lac (sans les l\xE9gendes).",xp:300},{id:"legend",name:"La l\xE9gende",desc:"La truite dor\xE9e.",xp:300},{id:"queen",name:"La Reine",desc:"La carpe miroir g\xE9ante, une nuit.",xp:500}];var hs={bambou:{id:"bambou",name:"Canne bambou 3 m",short:"Bambou 3 m",cw:[2,12],cast:24,maxDrag:2,level:1,color:[.42,.33,.17],desc:"Souple et l\xE9g\xE8re, parfaite au flotteur. Puissance 2 \xE0 12 g."},lancer:{id:"lancer",name:"Canne lancer 2,4 m",short:"Lancer 2,4 m",cw:[5,25],cast:30,maxDrag:4,level:2,color:[.14,.2,.32],desc:"Nerveuse, faite pour les leurres et la bombette. Puissance 5 \xE0 25 g."},carbone:{id:"carbone",name:"Canne carbone 3,6 m",short:"Carbone 3,6 m",cw:[10,40],cast:34,maxDrag:7,level:4,color:[.05,.07,.06],desc:"Longue et puissante : gros flotteurs, vifs, brochets. Puissance 10 \xE0 40 g."},feeder:{id:"feeder",name:"Canne feeder 3,6 m",short:"Feeder 3,6 m",cw:[15,60],cast:38,maxDrag:6,level:3,color:[.1,.23,.16],desc:"Faite pour p\xEAcher au fond : son scion fin et fluo plie \xE0 la moindre touche. Puissance 15 \xE0 60 g."}},yy={bambou:1,lancer:.65,carbone:.6,feeder:1.8},cs={r1000:{id:"r1000",name:"Moulinet 1000",short:"1000",speed:2.1,maxDrag:3,k:3.2,level:3,desc:"Petit et l\xE9ger, pour les fils fins."},r2500:{id:"r2500",name:"Moulinet 2500",short:"2500",speed:2.5,maxDrag:5,k:6,level:1,desc:"Le moulinet \xE0 tout faire."},r4000:{id:"r4000",name:"Moulinet 4000",short:"4000",speed:3,maxDrag:9,k:12.5,level:4,desc:"Beaucoup de fil, frein puissant, ram\xE8ne vite."},r6000:{id:"r6000",name:"Moulinet carpe 6000",short:"6000",speed:3.2,maxDrag:12,k:24,level:5,desc:"\xC9norme bobine et frein tr\xE8s puissant : pour les carpes et les poissons g\xE9ants."}},by={.12:1.7,.14:2.3,.16:2.9,.18:3.6,.2:4.4,.22:5.3,.26:7.3,.28:8.5,.33:11.6,.35:12.9},Ec=n=>by[Math.round(n*100)/100]??95*Math.pow(n,1.9),Ac=[{d:.14,level:1},{d:.18,level:1},{d:.22,level:1},{d:.28,level:3},{d:.35,level:4}],Rc=[{g:1,level:1},{g:2,level:1},{g:4,level:1},{g:8,level:4}],Nr=[{n:16,size:1,level:1},{n:12,size:2,level:1},{n:8,size:3,level:1},{n:4,size:4,level:2}],us={aucun:{id:"aucun",name:"Aucun",level:1},fluoro:{id:"fluoro",name:"Fluoro fin",level:1},acier:{id:"acier",name:"Acier",level:2,kg:9}},Ur=[{n:1,g:3,level:2},{n:2,g:6,level:2},{n:3,g:10,level:3}],Au=[{g:6,level:3},{g:12,level:3}],$o=[{g:10,level:3},{g:20,level:3},{g:40,level:5}],Ru={flotteur:{id:"flotteur",name:"Flotteur",level:1},leurre:{id:"leurre",name:"Cuill\xE8re",level:2},bombette:{id:"bombette",name:"Bombette + mouche",level:3},fond:{id:"fond",name:"Au fond",level:3}},Ap={ver:.5,asticot:.3,mais:.4,bouillette:2.5,alevin:3},Fr={flotteur:["ver","asticot","mais","alevin"],fond:["ver","asticot","mais","bouillette"]},My={ver:1,asticot:2,alevin:2,mais:3,bouillette:5},Ns={ver:"Ver",asticot:"Asticots",mais:"Ma\xEFs",bouillette:"Bouillette",alevin:"Vif"},Kt=n=>(Math.round(n*10)/10).toFixed(1).replace(".",","),li=n=>n.toFixed(2).replace(".",",")+" mm",On=n=>(n>=10?Math.round(n):Kt(n))+" g",gi=n=>Kt(n)+" kg";function Wt(n,e,t,i){switch(n){case"rod":return t>=hs[e].level;case"reel":return t>=cs[e].level;case"line":return t>=(Ac.find(s=>s.d===e)||{level:99}).level;case"float":return t>=(Rc.find(s=>s.g===e)||{level:99}).level;case"hook":return t>=(Nr.find(s=>s.n===e)||{level:99}).level;case"leader":return t>=us[e].level;case"mode":return e==="flotteur"||e==="leurre"&&(i||t>=2)||e==="bombette"&&t>=3||e==="fond"&&t>=3;case"spoon":return e===1&&i||t>=(Ur.find(s=>s.n===e)||{level:99}).level;case"bombette":return t>=3;case"plomb":return t>=($o.find(s=>s.g===e)||{level:99}).level;case"bait":return t>=(My[e]??99);default:return!1}}function qo(n,e){let t=[];for(let i of Object.values(hs))Wt("rod",i.id,n,e)&&t.push(i.name);for(let i of Object.values(cs))Wt("reel",i.id,n,e)&&t.push(i.name);for(let i of Ac)Wt("line",i.d,n,e)&&t.push("Fil "+li(i.d));for(let i of Rc)Wt("float",i.g,n,e)&&t.push("Flotteur "+i.g+" g");for(let i of Nr)Wt("hook",i.n,n,e)&&t.push("Hame\xE7on n\xB0"+i.n);Wt("leader","acier",n,e)&&t.push("Bas de ligne acier");for(let i of Ur)Wt("spoon",i.n,n,e)&&t.push("Cuill\xE8re n\xB0"+i.n);Wt("mode","bombette",n,e)&&t.push("Bombette et mouche"),Wt("mode","fond",n,e)&&t.push("P\xEAche au fond");for(let i of $o)Wt("plomb",i.g,n,e)&&t.push("Plomb de fond "+i.g+" g");return Wt("bait","alevin",n,e)&&t.push("Alevins (vifs)"),Wt("bait","asticot",n,e)&&t.push("Asticots"),Wt("bait","mais",n,e)&&t.push("Ma\xEFs"),Wt("bait","bouillette",n,e)&&t.push("Bouillettes"),t}var tn={rod:"bambou",reel:"r2500",line:.18,mode:"flotteur",float:2,lead:1.8,depth:3,leader:"fluoro",hook:12,bait:"ver",spoon:1,bombette:12,plomb:20,drag:.9},Cc=[{id:"gardon",name:"Gardon au ver",desc:"Flotteur l\xE9ger, fil fin, petit hame\xE7on, app\xE2t pr\xE8s du fond."},{id:"perche",name:"Perche au ver",desc:"Le montage du d\xE9butant : flotteur 2 g bien plomb\xE9, hame\xE7on n\xB012."},{id:"cuillere",name:"Cuill\xE8re",desc:"Leurre \xE0 lancer et \xE0 ramener : perches, truites, brochets."},{id:"vif",name:"Brochet au vif",desc:"Alevin vivant sous un gros flotteur, bas de ligne acier."},{id:"mouche",name:"Truite \xE0 la mouche",desc:"Bombette pour le poids, mouche au bout d'un long bas de ligne."},{id:"carpe",name:"Carpe au fond",desc:"Plomb pos\xE9 au fond, ma\xEFs ou bouillette, fil solide : surveille le scion, la nuit surtout."},{id:"chevesne",name:"Chevesne \xE0 l'asticot",desc:"Flotteur l\xE9ger, fil fin, asticots juste sous la surface."}];function Xo(n,e,t){let i=(c,h)=>Wt(c,h,e,t),s=c=>c.find(h=>i("rod",h))||"bambou",r=c=>c.find(h=>i("reel",h))||"r2500",o=(c,h)=>c.find(u=>i("line",u)&&(!h||cs[h].k/(u*u)>=100))||.18,a={...tn};if(n==="gardon")Object.assign(a,{rod:"bambou",reel:r(["r1000","r2500"]),line:.14,mode:"flotteur",float:1,lead:.9,depth:4,leader:"fluoro",hook:16,bait:"ver"});else if(n==="perche")Object.assign(a,{rod:"bambou",reel:"r2500",line:.18,mode:"flotteur",float:2,lead:1.8,depth:3,leader:"fluoro",hook:12,bait:"ver"});else if(n==="cuillere"){if(!i("mode","leurre"))return null;let c=s(["lancer","bambou"]);Object.assign(a,{rod:c,reel:"r2500",line:.18,mode:"leurre",spoon:i("spoon",2)&&c==="lancer"?2:1,leader:i("leader","acier")?"acier":"aucun"})}else if(n==="vif"){if(!i("bait","alevin"))return null;let c=s(["carbone","lancer","bambou"]),h=i("float",8)&&c==="carbone"?8:4,u=r(["r4000","r2500"]);Object.assign(a,{rod:c,reel:u,line:o([.28,.22],u),mode:"flotteur",float:h,lead:h*.9,depth:2.5,leader:"acier",hook:4,bait:"alevin"})}else if(n==="mouche"){if(!i("mode","bombette"))return null;Object.assign(a,{rod:s(["lancer","bambou"]),reel:"r2500",line:.18,mode:"bombette",bombette:12,leader:"fluoro"})}else if(n==="carpe"){if(!i("mode","fond"))return null;let c=s(["feeder","carbone","lancer"]),h=r(["r6000","r4000","r2500"]);Object.assign(a,{rod:c,reel:h,line:o([.35,.28,.22],h),mode:"fond",plomb:i("plomb",40)&&c!=="lancer"?40:20,leader:"fluoro",hook:8,bait:i("bait","bouillette")?"bouillette":"mais"}),a.bait==="bouillette"&&i("hook",4)&&(a.hook=4)}else if(n==="chevesne"){if(!i("bait","asticot"))return null;Object.assign(a,{rod:"bambou",reel:r(["r1000","r2500"]),line:.14,mode:"flotteur",float:1,lead:.9,depth:.8,leader:"fluoro",hook:16,bait:"asticot"})}else return null;a.rod==="bambou"&&a.mode==="bombette"&&(a.bombette=6);let l=kr(a);return a.drag=Math.round(l.strength*.32*10)/10,a}function Us(n,e,t){let i={...tn,...n||{}},s=(r,o)=>Wt(r,o,e,t);return(!hs[i.rod]||!s("rod",i.rod))&&(i.rod="bambou"),(!cs[i.reel]||!s("reel",i.reel))&&(i.reel="r2500"),s("line",i.line)||(i.line=.18),(!Ru[i.mode]||!s("mode",i.mode))&&(i.mode="flotteur"),s("float",i.float)||(i.float=2),s("hook",i.hook)||(i.hook=12),(!us[i.leader]||!s("leader",i.leader))&&(i.leader="fluoro"),s("spoon",i.spoon)||(i.spoon=1),(!s("bombette",i.bombette)||!Au.some(r=>r.g===i.bombette))&&(i.bombette=12),(!$o.some(r=>r.g===i.plomb)||!s("plomb",i.plomb))&&(i.plomb=20),s("bait",i.bait)||(i.bait="ver"),i.mode==="fond"&&!Fr.fond.includes(i.bait)&&(i.bait="ver"),i.mode==="flotteur"&&!Fr.flotteur.includes(i.bait)&&(i.bait=s("bait","mais")?"mais":"ver"),i.lead=Math.max(0,Math.min(12,+i.lead||0)),i.depth=Math.max(.3,Math.min(8,+i.depth||3)),i.drag=Math.max(.2,Math.min(cs[i.reel].maxDrag,+i.drag||1)),i}function Cu(n){return n.mode==="leurre"?"cuillere":n.mode==="bombette"?"mouche":n.bait}function Rp(n){return n.mode==="leurre"?`Cuill\xE8re n\xB0${n.spoon} \xB7 ${li(n.line)}`:n.mode==="bombette"?`Bombette ${n.bombette} g \xB7 mouche \xB7 ${li(n.line)}`:n.mode==="fond"?`Fond ${n.plomb} g \xB7 ${Ns[n.bait].toLowerCase()} \xB7 ${li(n.line)}`:`Flotteur ${n.float} g \xB7 ${Ns[n.bait].toLowerCase()} \xB7 ${li(n.line)}`}function kr(n,e={}){let t=hs[n.rod],i=cs[n.reel],s=n.mode,r=Cu(n),o=s==="flotteur",a=s==="fond",l=yy[n.rod]??1,c=Ec(n.line),h=n.leader==="fluoro"?Math.max(.12,Math.round((n.line-.02)*100)/100):n.line,u=n.leader==="acier"?us.acier.kg:Ec(h),d=Math.min(c,u),f=u<c?"leader":"line",p;o?p=n.float+n.lead+Ap[n.bait]:a?p=n.plomb+Ap[n.bait]:s==="leurre"?p=Ur.find(D=>D.n===n.spoon).g:p=n.bombette+.2;let[_,m]=t.cw,g=1;p<_?g=.4+.6*p/_:p>m&&(g=Math.max(.55,1-(p/m-1)*.9));let y=p>m*1.2,w=1.12-(n.line-.14)*1.4,v=.85+.25*Math.min(1,Math.max(0,(p-_)/(m-_))),S=t.cast*g*w*v,b=null;if(o){let D=n.lead/n.float,F=D>1.04?"coule":D>=.85?"parfait":D>=.6?"moyen":"sous";b={ratio:D,state:F,sens:{parfait:1,moyen:.6,sous:.3,coule:0}[F],window:{parfait:1.15,moyen:.9,sous:.65,coule:.5}[F],nibble:{parfait:1.25,moyen:.7,sous:.3,coule:0}[F]}}let x=n.drag/d,M=Math.max(.35,Math.min(1.3,.3+1.45*x)),L=Math.round(i.k/(n.line*n.line)),R=1.18-(n.line-.14)*1.6;n.leader==="fluoro"&&(R+=.08),n.leader==="acier"&&(R-=.3),o&&n.float>2&&(R-=.03*(n.float-2));let I=o||a?Nr.find(D=>D.n===n.hook).size:null,U=n.leader==="acier",O={rig:n,rod:t,reel:i,mode:s,bait:r,float:o,fond:a,tipSens:l,mainKg:c,leaderD:h,leaderKg:u,strength:d,weakest:f,castW:p,castFactor:g,castDist:S,overload:y,balance:b,dragRatio:x,slip:M,capacity:L,discretion:R,hookSize:I,steel:U,checks:[]};return O.scores={dist:Math.min(1,(S+4)/44),solid:Math.min(1,d/13),discret:Math.max(0,Math.min(1,(R-.6)/.7)),sens:o?b.sens:a?Math.min(1,l/1.8):null},O.checks=Sy(O,e),O.ok=!O.checks.some(D=>D.lvl==="bad"),O}function Cp(n,e,t){let i=1;if(i*=Math.max(.25,Math.min(1.4,1+(n.discretion-1)*(e.shy??.5)*1.6)),n.float||n.fond){let[s,r]=e.hook||[1,4];n.hookSize>r&&(i*=Math.pow(.3,n.hookSize-r)),(n.bait==="alevin"||n.bait==="bouillette")&&n.hookSize<3&&(i*=.5);let o=Math.max(.3,t),a=n.fond?1:Math.min(n.rig.depth,o)/o,l=e.layer??.5;i*=Math.max(.12,Math.exp(-Math.pow((a-l)/.38,2))),n.float&&n.balance.state==="sous"&&(i*=.8)}else if(n.mode==="leurre"){let s={brochet:[.6,1,1.5],perche:[1.2,1,.75],truite:[1.1,1,.8],gardon:[1.3,1,.5]}[e.id];s&&(i*=s[n.rig.spoon-1])}return i}function Pp(n,e){if(!n.float&&!n.fond)return 0;let t=(e.hook||[1,4])[0];return n.hookSize<t?.07*(t-n.hookSize):0}function Sy(n,e){let t=[],i=n.rig,s=n.rod,r=(u,d,f,p)=>t.push({lvl:u,title:d,text:f,key:p}),o=`${s.cw[0]} \xE0 ${s.cw[1]} g`;if(n.castW<s.cw[0]?r("warn","Trop l\xE9ger pour la canne",`Ton montage p\xE8se ${On(n.castW)} et ta canne lance de ${o} : elle ne se charge pas, tu lanceras court. Prends plus lourd, ou une canne plus l\xE9g\xE8re.`,"rod"):n.overload?r("bad","Trop lourd pour la canne",`${On(n.castW)} pour une canne de ${o} : au lancer, le montage risque de casser et de partir. All\xE8ge-le ou prends une canne plus puissante.`,"rod"):n.castW>s.cw[1]?r("warn","Un peu lourd pour la canne",`${On(n.castW)} pour une canne de ${o} : \xE7a passe, mais tu lances moins bien.`,"rod"):r("ok","Poids \xE0 lancer",`${On(n.castW)}, dans la puissance de ta canne (${o}) : elle se plie bien et lance loin.`,"rod"),n.float){let u=n.balance,d=Kt(i.float*.85),f=Kt(i.float);u.state==="parfait"?r("ok","Flotteur bien \xE9quilibr\xE9",`${On(i.lead)} de plomb pour un flotteur de ${i.float} g : seule l'antenne d\xE9passe. Le poisson ne sent rien et la moindre touche se voit.`,"lead"):u.state==="moyen"?r("warn","Flotteur un peu l\xE9ger",`Il d\xE9passe trop de l'eau : ajoute du plomb. Vise 85 \xE0 100 % de sa portance, soit ${d} \xE0 ${f} g.`,"lead"):u.state==="sous"?r("warn","Pas assez plomb\xE9",`Avec ${On(i.lead)}, le flotteur se couche : les touches se voient mal et le poisson sent la r\xE9sistance. Vise ${d} \xE0 ${f} g.`,"lead"):r("bad","Trop plomb\xE9 : il coule !",`${On(i.lead)} de plomb pour un flotteur de ${i.float} g : il va couler. Enl\xE8ve du plomb, vise ${d} \xE0 ${f} g.`,"lead"),i.bait==="alevin"&&i.float<4&&r("bad","Flotteur trop petit pour un vif","Un alevin vivant tire sur le flotteur et l'entra\xEEne sous l'eau. Il faut au moins 4 g.","float")}let a=Math.round(n.dragRatio*100),l=Kt(n.strength/3),c=n.weakest==="leader"?`ton bas de ligne (${gi(n.strength)}), le maillon le plus faible`:`ton fil (${gi(n.strength)})`;n.dragRatio>.45?r(n.dragRatio>.6?"bad":"warn","Frein trop serr\xE9",`Frein \xE0 ${gi(i.drag)}, ${a} % de ${c} : sur un d\xE9part, le fil cassera avant que le frein glisse. R\xE8gle-le vers ${l} kg (un tiers).`,"drag"):n.dragRatio<.18?r("warn","Frein trop desserr\xE9",`Frein \xE0 ${gi(i.drag)} seulement : le poisson prendra du fil sans arr\xEAt et tu ne le ram\xE8neras pas. R\xE8gle-le vers ${l} kg (un tiers de ${c}).`,"drag"):r("ok","Frein bien r\xE9gl\xE9",`${gi(i.drag)}, environ un tiers de ${c} : le fil glisse avant de casser.`,"drag"),i.drag>s.maxDrag+.05&&r("warn","Frein trop fort pour la canne",`Ta canne supporte environ ${gi(s.maxDrag)} de frein : au-del\xE0, elle peut casser sur un gros poisson.`,"drag"),n.capacity<100?r("warn","Peu de fil sur la bobine",`Ton ${n.reel.name.toLowerCase()} ne contient que ${n.capacity} m de ${li(i.line)} : un gros poisson peut vider la bobine. Prends un moulinet plus gros ou un fil plus fin.`,"reel"):r("ok","Fil sur la bobine",`Ton ${n.reel.name.toLowerCase()} contient environ ${n.capacity} m de ${li(i.line)} : assez pour les longs d\xE9parts.`,"reel");let h=n.bait==="alevin"||n.mode==="leurre";if(i.leader==="acier"?h?r("ok","Bas de ligne acier","Les dents du brochet ne peuvent pas le couper. Les poissons m\xE9fiants le voient un peu, mais pour les carnassiers c'est le bon choix.","leader"):r("warn","Acier inutile ici","Le bas de ligne acier sert contre les dents du brochet. Avec un ver ou une mouche, les poissons m\xE9fiants le voient et mordent moins.","leader"):(h&&r("warn","Pas de bas de ligne acier","Si un brochet attaque, il peut couper ton fil avec ses dents. Un bas de ligne acier r\xE8gle le probl\xE8me.","leader"),i.leader==="fluoro"?r("ok","Bas de ligne fin",`Un fluoro de ${li(n.leaderD)}, plus fin que le corps de ligne : plus discret, et si tu accroches au fond tu ne perds que lui.`,"leader"):h||r("warn","Sans bas de ligne","\xC7a marche, mais un bas de ligne un peu plus fin que le corps de ligne rend ton montage plus discret et prot\xE8ge ton fil.","leader")),n.float||n.fond){let u=i.hook,d=n.hookSize;i.bait==="ver"?d>=4?r("warn","Hame\xE7on trop gros pour un ver",`Le n\xB0${u} est fait pour les vifs : gardons et perches n'arriveront pas \xE0 le prendre. Un n\xB012 ou n\xB016 ira mieux.`,"hook"):r("ok","Hame\xE7on",`N\xB0${u} avec un ver : ${u>=16?"id\xE9al pour les gardons":u>=12?"parfait pour perches et gardons":"pour les belles perches, truites et tanches"}. Plus le num\xE9ro est grand, plus l'hame\xE7on est petit.`,"hook"):i.bait==="asticot"?d>=3?r("warn","Hame\xE7on trop gros pour des asticots",`Les asticots sont petits : sur un n\xB0${u}, ils meurent et les poissons voient le fer. Prends un n\xB016 ou un n\xB012.`,"hook"):r("ok","Hame\xE7on",`N\xB0${u} avec deux ou trois asticots piqu\xE9s par la t\xEAte : gardons, chevesnes et truites adorent.`,"hook"):i.bait==="mais"?d<=1?r("warn","Hame\xE7on trop petit pour le ma\xEFs","Un grain de ma\xEFs cache la pointe d'un n\xB016 : le poisson se pique mal. Prends un n\xB012 ou un n\xB08.","hook"):r("ok","Hame\xE7on",`N\xB0${u} avec deux grains de ma\xEFs : carpes, tanches et gros gardons en raffolent.`,"hook"):i.bait==="bouillette"?(d<3?r("warn","Hame\xE7on trop petit pour une bouillette","Une bouillette, c'est gros : il faut un n\xB08 ou un n\xB04 pour bien piquer une carpe.","hook"):r("ok","Hame\xE7on",`N\xB0${u} avec la bouillette mont\xE9e sur un \xAB cheveu \xBB : l'hame\xE7on reste libre et se plante tout seul quand la carpe part.`,"hook"),i.line<.26&&r("warn","Fil fin pour la carpe","Une carpe peut d\xE9passer 10 kg et partir tr\xE8s loin : prends au moins du 0,28 mm et un gros moulinet.","line")):(d<3?r("warn","Hame\xE7on trop petit pour un vif",`Le n\xB0${u} tient mal l'alevin et pique mal un brochet. Prends un n\xB04.`,"hook"):r("ok","Hame\xE7on",`N\xB0${u} pour un vif : il tient l'alevin et pique bien dans la gueule d'un brochet.`,"hook"),e.vifs!==void 0&&e.vifs<=0&&r("bad","Seau \xE0 vifs vide","Garde des petits gardons ou de petites perches (moins de 200 g) : ils deviennent des alevins pour p\xEAcher au vif.","bait"),i.line<.22&&r("warn","Fil fin pour le brochet","Pour le brochet, prends au moins du 0,22 mm.","line")),n.float?r("info","Profondeur",`Ton app\xE2t p\xEAche \xE0 ${Kt(i.depth)} m sous le flotteur. Au bout du ponton, le fond est vers 4 \xE0 7 m. Apr\xE8s chaque lancer, la profondeur du fond s'affiche : r\xE8gle-toi dessus.`,"depth"):(r("info","P\xEAche au fond",`Le plomb de ${i.plomb} g pose l'app\xE2t sur le fond. Apr\xE8s le lancer, la ligne se tend : surveille le scion, le bout de la canne. De petites tapes : le poisson go\xFBte. S'il se plie franchement : ferre !`,"plomb"),n.tipSens<1?r("warn","Scion peu sensible","Ta canne est raide : les touches se verront \xE0 peine sur le scion. La canne feeder a un scion fin et fluo fait pour \xE7a.","rod"):n.tipSens>=1.5&&r("ok","Scion sensible","Le scion fluo de la feeder plie \xE0 la moindre touche : tu verras m\xEAme les poissons m\xE9fiants.","rod"))}else n.mode==="leurre"?r("info","Cuill\xE8re","Lance, puis mouline doucement : la palette tourne et brille. Plus tu moulines lentement, plus elle descend.","spoon"):r("info","Bombette","La bombette est une petite bulle remplie d'eau : elle donne le poids pour lancer la mouche, qui reste l\xE9g\xE8re et flotte au bout du bas de ligne.","bombette");return t}var Pc=class{constructor(e,t,i,s=Math.random,r={}){this.sp=e.sp,this.kg=e.kg,this.rod=t,this.slip=t.slip??.9,this.rand=s,this.opts=r,this.cutAt=r.cut&&!r.forgiving?1.2+s()*5:1/0,this.D=i,this.stam=1,this.tension=.25,this.over=0,this.slack=0,this.mode="rush",this.modeT=.9+s()*.6,this.side=0,this.sideTarget=s()<.5?-1:1,this.sideT=1.5,this.jumpT=0,this.stress=0,this.jumpRisk=!1,this.jumps=0,this.result=null,this.reason="",this.counter=0,this.slipping=!1,this.t=0,this.ratio=Math.min(2.6,this.kg/t.line),this.endurance=(.35+this.sp.fight*.9)*(.55+.6*Math.pow(this.kg,.75)),this.events=[]}_next(){let e=this.rand(),t=this.sp;if(this.mode!=="calm"){this.mode="calm",this.modeT=1.4+this.rand()*2.2;return}let i=.3+.5*this.stam*t.fight,s=t.fight>.5?.22:.06;e<i?(this.mode="rush",this.modeT=(.8+this.rand()*1.6)*(.5+.5*this.stam),this.sideTarget=this.rand()<.5?-1:1,this.sideT=1+this.rand()*1.5):e<i+s&&this.D>6?(this.mode="charge",this.modeT=.8+this.rand()*.8):(this.mode="calm",this.modeT=1.2+this.rand()*2)}forceRush(e){this.mode="rush",this.modeT=2.2,e&&(this.sideTarget=e,this.sideT=2.5)}step(e,t){if(this.result)return;this.events.length=0;let i=this.sp,s=this.rod,r=this.stam;if(this.t+=e,this.modeT-=e,this.modeT<=0&&this._next(),this.sideT-=e,this.sideT<=0){let _=this.rand();this.sideTarget=_<.42?-1:_<.84?1:0,this.sideT=1.6+this.rand()*2.4}this.side+=(this.sideTarget-this.side)*(1-Math.exp(-e*1.8));let o=Math.max(-1,Math.min(1,t.lean||0));this.counter=Math.max(-1,Math.min(1,-o*this.side));let a=!!t.reel,l,c;this.mode==="rush"?(l=(1.1+2.2*i.fight*Math.min(1,this.ratio+.35))*(.35+.65*r)*(1+.35*Math.max(0,this.ratio-1)),c=(.5+.55*this.ratio)*(.45+.55*r)*(.75+.25*i.fight)):this.mode==="charge"?(l=-(1.3+.9*i.fight),c=0):(l=.3*r,c=(.1+.28*this.ratio)*(.5+.5*r)),c*=1-.32*this.counter,this.jumpT>0&&(c*=.6);let h=a?s.reel:0;(this.mode==="charge"||this.slack>0)&&(this.slack=Math.max(0,this.slack+(-l-h)*e),this.D=Math.max(.5,this.D+l*e+(this.slack>0?0:-h*e))),this.slack<.02&&(this.slack=0);let u=this.slack>0,d;if(u)d=0;else if(d=c+(a?.16+.55*c:0),this.mode!=="charge"){let _=a?h*(1-.8*Math.min(1,c/.95)):0;this.D+=(l*(this.mode==="rush"?1:.4)-_)*e}d+=Math.sin(this.t*7.3)*.025+Math.sin(this.t*2.1)*.03,this.tension+=(d-this.tension)*(1-Math.exp(-e*7)),this.slipping=!1;let f=this.slip;if(this.tension>f&&(this.slipping=!0,this.D+=(this.tension-f)*10*e,this.tension=Math.min(this.tension,f+(a?.3:.04))),this.tension=Math.max(0,this.tension),this.tension>1?this.over+=e:this.over=Math.max(0,this.over-e*.6),this.over>.55)if(this.opts.forgiving)this.over=.3,this.tension=.85,this.events.push("nearbreak");else return this._end("break","La ligne a cass\xE9 ! La tension est rest\xE9e trop longtemps dans le rouge.");if(this.D>s.spool)if(this.opts.forgiving)this.D=s.spool-4,this.mode==="rush"&&(this.mode="calm");else return this._end("spool","Le poisson a vid\xE9 ta bobine\u2026 La ligne a cass\xE9.");if(this.slack>2.6)if(this.opts.forgiving)this.slack=1.2,this.events.push("nearslack");else return this._end("unhook","Fil mou : le poisson s'est d\xE9croch\xE9. Mouline quand il revient vers toi !");if(this.t>this.cutAt)return this._end("cut","Le brochet a coup\xE9 ton fil avec ses dents ! Mets un bas de ligne en acier dans l'atelier.");if(this.opts.unhookRisk&&!this.opts.forgiving&&this.mode==="rush"&&this.rand()<this.opts.unhookRisk*e)return this._end("unhook","Il s'est d\xE9croch\xE9 : ton hame\xE7on \xE9tait trop petit pour sa bouche. Prends un num\xE9ro plus petit (hame\xE7on plus gros).");if(Math.abs(this.side)>.45&&this.counter<.3&&i.fight>.5&&this.mode!=="charge"?this.stress+=e*Math.abs(this.side)*(.7-this.counter*.8)*(.5+.5*r):this.stress=Math.max(0,this.stress-e*.8),this.stress>3.2)if(this.opts.forgiving)this.stress=2,this.events.push("nearsnag");else return this._end("snag","Il s'est r\xE9fugi\xE9 dans les herbes et la ligne a cass\xE9. Penche la canne du c\xF4t\xE9 oppos\xE9 au poisson !");if(this.jumpT>0){if(this.jumpT-=e,a&&this.tension>.6&&(this.jumpRisk=!0),this.jumpT<=0&&(this.events.push("splash"),this.jumpRisk&&this.rand()<.5&&!this.opts.forgiving))return this._end("unhook","Il a saut\xE9 et s'est d\xE9croch\xE9 ! Pendant un saut, arr\xEAte de mouliner.")}else this.mode==="rush"&&r>.25&&this.jumps<3&&this.D>5&&this.rand()<i.jump*e*.7&&(this.jumpT=1,this.jumpRisk=!1,this.jumps++,this.events.push("jump"));let p=(.02+.13*this.tension+.14*Math.max(0,this.counter)+(this.mode==="rush"?.03:0))/this.endurance;if(this.stam=Math.max(this.opts.minStam||0,this.stam-p*e),this.opts.noLand&&(this.D<8&&this.mode!=="rush"&&this.forceRush(),this.D=Math.max(this.D,4.5)),this.D<2.3)return this._end("landed","")}_end(e,t){this.result=e,this.reason=t,e!=="landed"&&(this.tension=0)}};var Br=14,ds=128,ks=2048,Lp=n=>Math.sqrt(Math.max(0,n));function Zo(n,e){let t=(Math.imul(n|0,668265261)^Math.imul(e|0,374761393))>>>0;return t=Math.imul(t^t>>>15,2246822507)>>>0,t=Math.imul(t^t>>>13,3266489909)>>>0,((t^t>>>16)>>>0)/4294967296}function bi(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Zo(t,i),c=Zo(t+1,i),h=Zo(t,i+1),u=Zo(t+1,i+1);return l+(c-l)*o+(h-l)*a+(l-c-h+u)*o*a}var Ic=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Os=(n,e,t)=>Math.max(e,Math.min(t,n)),Lc={cork:{proc:"cork"},eva:{proc:"eva",c:"#1c1d1d"},evaGrey:{proc:"eva",c:"#3b3d3c"},rubber:{proc:"eva",c:"#121212"},composite:{proc:"composite"},brass:{c:"#b8913f",r:.3,m:1},gold:{c:"#caa24c",r:.26,m:1},gun:{c:"#55595e",r:.3,m:1},silver:{c:"#c8cacc",r:.2,m:1},blue:{c:"#2d62b0",r:.28,m:1},green:{c:"#2f6b4a",r:.3,m:1},graphite:{proc:"graphite",c:"#141516"}},lt=(n,e,t,i,s=i,r={})=>({s0:n,s1:e,mat:t,r0:i,r1:s,...r}),wy={bambou:{L:2.6,reelS:.085,b0:.165,butt:.0098,tipR:.0027,zones:[lt(0,.006,"brass",.004,.0136,{round:1}),lt(.006,.058,"cork",.0136,.0138,{bulge:5e-4}),lt(.058,.064,"brass",.0143,.0143,{chamfer:1}),lt(.064,.106,"cork",.0137,.0135),lt(.106,.112,"brass",.0141,.0141,{chamfer:1}),lt(.112,.155,"cork",.0134,.0121,{bulge:8e-4}),lt(.155,.165,"brass",.0111,.0101)],blank:"bambou",wrap:"#8e1d14",trim:"#d9b45a",ferrules:[.5],nodes:.24,guides:{n:7,R0:.0085,R1:.0026,frame:"#cfd1d3",fm:1,fr:.16,insert:"#6e4524",ir:.08,im:0},label:{text:"BAMBOU REFENDU",sub:"3 m \xB7 2-12 g",color:"#e9cf8a",metal:1}},lancer:{L:2.2,reelS:.105,b0:.17,butt:.0082,tipR:.0022,zones:[lt(0,.008,"rubber",.004,.0128,{round:1}),lt(.008,.075,"eva",.0128,.0116,{bulge:6e-4}),lt(.075,.08,"blue",.0119,.0119,{chamfer:1}),lt(.08,.092,"blue",.0123,.0121,{chamfer:1}),lt(.092,.118,"graphite",.0104),lt(.118,.131,"blue",.0124,.0124,{knurl:5}),lt(.131,.165,"eva",.0118,.0097),lt(.165,.17,"blue",.0097,.0086)],blank:"bleu",wrap:"#eef0f0",trim:"#101418",guides:{n:7,R0:.0095,R1:.0024,frame:"#1b1d20",fm:.8,fr:.28,insert:"#45484d",ir:.12,im:.3},label:{text:"LANCER",sub:"2,4 m \xB7 5-25 g",color:"#f2f4f5",metal:0}},carbone:{L:2.9,reelS:.112,b0:.18,butt:.0086,tipR:.0021,zones:[lt(0,.007,"rubber",.004,.0138,{round:1}),lt(.007,.014,"composite",.0138,.0138),lt(.014,.08,"cork",.0138,.0125,{bulge:6e-4}),lt(.08,.085,"composite",.0123),lt(.085,.095,"gun",.0125,.0124,{chamfer:1}),lt(.095,.111,"gun",.0108),lt(.111,.113,"gold",.0111),lt(.113,.128,"gun",.0108),lt(.128,.141,"gun",.0127,.0127,{knurl:6}),lt(.141,.144,"gold",.0118),lt(.144,.175,"cork",.0118,.0095),lt(.175,.18,"gold",.0095,.0088)],blank:"carbone",wrap:"#121314",trim:"#d4ac4e",trimMetal:.8,deco:!0,guides:{n:8,R0:.0115,R1:.0024,frame:"#5b5f64",fm:1,fr:.24,insert:"#2e3034",ir:.1,im:.35},label:{text:"CARBONE HM",sub:"3,6 m \xB7 10-40 g",color:"#e2bd62",metal:1}},feeder:{L:2.9,reelS:.125,b0:.19,butt:.0088,tipR:.0028,quiver:.86,quiverR:.0017,zones:[lt(0,.007,"rubber",.004,.0126,{round:1}),lt(.007,.1,"evaGrey",.0126,.0122,{bulge:4e-4}),lt(.1,.11,"silver",.0124,.0123,{chamfer:1}),lt(.11,.142,"graphite",.0106),lt(.142,.153,"silver",.0125,.0125,{knurl:5}),lt(.153,.185,"evaGrey",.0117,.0096),lt(.185,.19,"silver",.0096,.009)],blank:"feeder",wrap:"#173a28",trim:"#c9cbcd",trimMetal:.7,guides:{n:11,R0:.0105,R1:.0022,frame:"#cfd1d3",fm:1,fr:.16,insert:"#aeb2b5",ir:.12,im:0},label:{text:"FEEDER",sub:"3,6 m \xB7 15-60 g",color:"#d8dadc",metal:1}}};function Ty(n,e){let t=Os((e-n.b0)/(1-n.b0),0,1),i=n.tipR+(n.butt-n.tipR)*Math.pow(1-t,.85);if(n.quiver&&e>n.quiver){let s=Os((e-n.quiver)/.012,0,1);i=i*(1-s)+(n.quiverR+(i-n.quiverR)*.25)*s}return i}function Dp(n){let e=wy[n],t=e.L,i=e.guides,s=[];for(let v=1;v<=i.n;v++){let S=v/(i.n+1),b=e.b0+(1-e.b0)*(1-Math.pow(1-S,e.quiver?1.25:1.5)),x=i.R0*Math.pow(i.R1/i.R0,(v-1)/Math.max(1,i.n-1));s.push({s:b,R:x})}let r=s.map(v=>({s0:v.s-2.4*v.R/t,s1:v.s+2.4*v.R/t}));r.push({s0:.994,s1:1}),e.deco&&r.push({s0:e.b0+.004,s1:e.b0+.013,deco:!0}),r.push({s0:e.b0+.085,s1:e.b0+.089});let o=(e.ferrules||[]).map(v=>({s0:v-.018/t*2,s1:v})),a=[];if(e.nodes)for(let v=e.b0*t+.13;v<t-.08;v+=e.nodes*(.85+.3*Zo(Math.round(v*1e3),7)))a.push(v/t);let l=v=>e.zones.find(S=>v>=S.s0&&v<S.s1),c=v=>r.find(S=>v>=S.s0&&v<=S.s1),h=v=>o.find(S=>v>=S.s0&&v<=S.s1),u=v=>a.reduce((S,b)=>Math.min(S,Math.abs(v-b)*t),9);function d(v){if(v>=1)return 0;let S=l(v);if(S){let x=(v-S.s0)/(S.s1-S.s0),M=S.r0+(S.r1-S.r0)*x;return S.round&&(M=S.r0+(S.r1-S.r0)*Math.sqrt(1-Math.pow(1-x,2))),S.bulge&&(M+=S.bulge*Math.sin(Math.PI*x)),S.chamfer&&(M-=6e-4*Math.max(0,1-Math.min(x,1-x)*8)),S.knurl&&(M-=45e-5*(.5+.5*Math.cos(x*Math.PI*2*S.knurl))),M}let b=Ty(e,v);if(h(v)?b+=.0011:c(v)&&(b+=32e-5),e.nodes){let x=u(v);x<.006&&(b*=1+.045*(1-x/.006))}return b}let f=new Set;for(let v=0;v<e.b0;v+=.0035)f.add(+v.toFixed(5));for(let v=e.b0;v<1;v+=.0075)f.add(+v.toFixed(5));let p=12e-5,_=v=>{f.add(+Math.max(0,v-p).toFixed(6)),f.add(+Math.min(1,v+p).toFixed(6))};for(let v of e.zones){_(v.s0),_(v.s1);let S=v.knurl?v.knurl*4:v.chamfer?6:0;for(let b=1;b<S;b++)f.add(+(v.s0+(v.s1-v.s0)*b/S).toFixed(6))}for(let v of r)_(v.s0),_(v.s1);for(let v of o)_(v.s0),_(v.s1);for(let v of a)for(let S of[-.006,-.003,0,.003,.006])f.add(+(v+S/t).toFixed(6));for(let v of s)f.add(+v.s.toFixed(6));if(e.quiver)for(let v=0;v<=4;v++)f.add(+(e.quiver+.003*v).toFixed(6));f.add(0),f.add(.9985),f.add(1);let g=[...f].filter(v=>v>=0&&v<=1).sort((v,S)=>v-S).map(v=>({s:v,r:d(v)}));g[0].r=0,g[g.length-1].r=1e-4;for(let v=0;v<g.length;v++){let S=g[Math.max(0,v-1)],b=g[Math.min(g.length-1,v+1)];g[v].k=Os((b.r-S.r)/Math.max(1e-5,(b.s-S.s)*t),-3,3)}for(let v of s)v.ri=g.findIndex(S=>Math.abs(S.s-v.s)<1e-6);let y={s:1,R:.0021,ri:g.length-1};function w(v){let S=l(v);if(S)return{kind:"zone",mat:Lc[S.mat],s0:S.s0};if(v>=.9985)return{kind:"metal",mat:Lc.silver};if(h(v))return{kind:"metal",mat:e.ferrules?Lc.brass:Lc.silver};let x=c(v);if(x){let M=.0016/t,L=v-x.s0<M||x.s1-v<M||x.deco&&Math.abs(v-(x.s0+x.s1)/2)<M*.6;return{kind:"wrap",col:L?e.trim:e.wrap,metal:L&&e.trimMetal||0}}return{kind:"blank",node:e.nodes?u(v):9}}return{id:n,d:e,L:t,rings:g,guides:s,tip:y,radiusAt:d,featureAt:w}}function Ey(n,e,t,i,s,r){let o,a=.5,l=0,c=0;if(e.kind==="zone"||e.kind==="metal"){let h=e.mat;if(h.proc==="cork"){let u=bi(i*260,s*260),d=bi(i*900+13,s*900+5),f=bi(i*50+7,s*50),p=.78+.22*u+.18*(f-.5),_=((i-e.s0*n.L)/.0127%1+1)%1;if((_<.04||_>.97)&&(p*=.86),o=[198*p,152*p,99*p],d>.7){let m=Math.min(1,(d-.7)*3);o=o.map((g,y)=>g*(1-m)+[86,58,34][y]*m)}a=.8}else if(h.proc==="eva"){let u=Ic(h.c),d=.88+.24*bi(i*1400,s*1400);o=u.map(f=>f*d),a=.9}else if(h.proc==="composite")o=bi(i*650,s*650)>.62?[150,112,72]:[24,22,20],a=.85;else if(h.proc==="graphite"){let u=.9+.2*bi(i*2500,s*300);o=Ic(h.c).map(d=>d*u),a=.42,c=.7,l=.1}else{let u=Ic(h.c),d=.93+.1*bi(i*40,s*2600);o=u.map(f=>f*d),a=h.r+.06*(bi(i*300,s*900)-.5),l=h.m}}else if(e.kind==="wrap"){let h=Ic(e.col),u=.9+.14*bi(i*3200,s*150);o=h.map(d=>d*u),a=.38,c=1,l=e.metal}else if(n.blank==="bambou"){let h=.86+.16*bi(i*8,s*1500)+.1*(bi(i*35,s*380)-.5);o=[204*h,162*h,92*h];let u=bi(i*5+3,s*55);if(u>.6){let d=Math.min(.8,(u-.6)*2.2);o=o.map((f,p)=>f*(1-d)+[112,72,34][p]*d)}e.node<.0035?o=o.map((d,f)=>d*.35+[70,44,22][f]*.65):e.node<.012&&(o=o.map(d=>d*(.82+.18*e.node/.012))),a=.45,c=.85}else if(n.blank==="bleu"){let h=bi(i*9e3,s*9e3),u=.8+.35*h;o=[30*u,74*u,146*u],l=.55,a=.22+.2*h,c=1}else if(n.blank==="carbone"){let u=Math.floor(i/.0062),d=Math.floor(s/.0062),f=i/.0062-u,p=s/.0062-d,_=(u+d&3)<2,m=Math.sin(_?Math.PI*p:Math.PI*f),g=bi(_?i*60:i*5e3,_?s*5e3:s*60),y=(_?26:15)*(.55+.45*m)*(.85+.3*g);o=[10+y,11+y,13+y*1.08],l=.25,a=_?.3:.42,c=1}else if(n.quiver&&t>n.quiver)t>.965?(o=Math.floor((t-.965)*n.L/.012)%2?[255,214,40]:[255,76,18],a=.3,c=1):t<n.quiver+.006?(o=[20,20,20],a=.4,c=1):(o=[236,236,228],a=.35,c=1);else{let h=bi(i*8e3,s*8e3),u=.85+.25*h;o=[26*u,62*u,42*u],l=.35,a=.24+.14*h,c=1}r[0]=o[0],r[1]=o[1],r[2]=o[2],r[3]=c,r[4]=a,r[5]=l}var Pu=new Map;function Fp(n){if(Pu.has(n.id))return Pu.get(n.id);let e=n.d,t=()=>{let m=document.createElement("canvas");return m.width=ds,m.height=ks,m},i=t(),s=t(),r=i.getContext("2d"),o=s.getContext("2d"),a=r.createImageData(ds,ks),l=o.createImageData(ds,ks),c=a.data,h=l.data,u=[0,0,0,0,0,0];for(let m=0;m<ks;m++){let g=Math.pow((m+.5)/ks,2),y=g*e.L,w=Math.max(.0025,n.radiusAt(Math.min(g,.998))),v=n.featureAt(g);for(let S=0;S<ds;S++){let b=(S+.5)/ds*Math.PI*2*w;Ey(e,v,g,y,b,u);let x=(m*ds+S)*4;c[x]=Os(u[0],0,255),c[x+1]=Os(u[1],0,255),c[x+2]=Os(u[2],0,255),c[x+3]=255,h[x]=u[3]*255,h[x+1]=Os(u[4],.03,1)*255,h[x+2]=u[5]*255,h[x+3]=255}}r.putImageData(a,0,0),o.putImageData(l,0,0);let d=e.label;if(d){let m=e.b0+.02,g=m+.04,y=ks*.5/(Math.sqrt(g)*e.L)/1e4,w=ds/(2*Math.PI*n.radiusAt(g))/1e4,v=(S,b)=>{S.save(),S.translate(.625*ds,Math.sqrt(m)*ks),S.rotate(Math.PI/2),S.scale(y,w),S.fillStyle=b,S.textBaseline="middle",S.font="bold 44px Arial, Helvetica, sans-serif",S.fillText(d.text,0,0);let x=S.measureText(d.text).width;S.font="32px Arial, Helvetica, sans-serif",S.fillText(d.sub,x+60,2),S.restore()};v(r,d.color),v(o,d.metal?"rgb(255,60,255)":"rgb(255,90,0)")}let f=new Ki(i);f.colorSpace=qt;let p=new Ki(s);for(let m of[f,p])m.flipY=!1,m.anisotropy=8,m.wrapS=an;let _={map:f,orm:p};return Pu.set(n.id,_),_}function Yo(n,e,t,i=6){let s=new C().subVectors(e,n),r=s.length(),o=new Ft(t,t,r,i,1,!1);return o.applyQuaternion(new Ht().setFromUnitVectors(new C(0,1,0),s.normalize())),o.translate((n.x+e.x)/2,(n.y+e.y)/2,(n.z+e.z)/2),o}function Np(){let n=(r,o,a)=>new C(r,o,a),e=new Ln(.88,.13,8,28);e.translate(0,-2,0);let t=[e,Yo(n(0,-1.08,0),n(0,-.75,0),.12),Yo(n(0,-.78,0),n(0,-.05,1.25),.1),Yo(n(0,-.78,0),n(0,-.05,-1.25),.1),Yo(n(0,-.02,1.2),n(0,-.02,2.1),.14,5),Yo(n(0,-.02,-1.2),n(0,-.02,-2.1),.14,5)],i=Lr(t.map(r=>(r.deleteAttribute("uv"),r))),s=new Ln(.66,.12,8,28);return s.deleteAttribute("uv"),s.translate(0,-2,0),{frame:i,insert:s}}var Ip={r1000:{sc:.84,body:"#cfc7b3",bm:.9,br:.28,rotor:"#1d1e20",accent:"#1d1e20",spool:"#d8d6cf",knob:"#1a1a1a",knobR:.8},r2500:{sc:1,body:"#2b2e33",bm:.85,br:.3,rotor:"#2b2e33",accent:"#b3261e",spool:"#bdbdb8",knob:"#5b3a20",knobR:.55},r4000:{sc:1.14,body:"#121315",bm:.6,br:.32,rotor:"#121315",accent:"#c9a14a",spool:"#c9a14a",knob:"#151515",knobR:.85},r6000:{sc:1.3,body:"#1b2a21",bm:.7,br:.3,rotor:"#141816",accent:"#9aa0a6",spool:"#2a2f2c",knob:"#151515",knobR:.85}};function Iu(n,e=36){let t=new Jn(n.map(([i,s])=>new ve(i,s)),e);return t.rotateX(-Math.PI/2),t}function Bs(n,e){let t=new mt({side:ii,...e});return t.onBeforeCompile=i=>Gt(i),t.customProgramCacheKey=()=>n,t}function Ay(){let n=document.createElement("canvas");n.width=8,n.height=128;let e=n.getContext("2d");for(let i=0;i<128;i++){let s=200+40*Math.sin(i*2.1)+15*Math.random();e.fillStyle=`rgb(${s},${s},${s})`,e.fillRect(0,i,8,1)}let t=new Ki(n);return t.wrapS=t.wrapT=an,t.repeat.set(1,1),t}function Up(n){let e=Ip[n]||Ip.r2500,t=Bs("reel-b",{color:e.body,metalness:e.bm,roughness:e.br}),i=Bs("reel-r",{color:e.rotor,metalness:.7,roughness:.34}),s=Bs("reel-a",{color:e.accent,metalness:1,roughness:.25}),r=Bs("reel-s",{color:e.spool,metalness:1,roughness:.22}),o=Bs("reel-c",{color:"#d9dbdd",metalness:1,roughness:.12}),a=Bs("reel-k",{color:e.knob,metalness:0,roughness:e.knobR}),l=Bs("reel-l",{color:"#8aa092",metalness:0,roughness:.42,map:Ay()}),c=new ei,h=(X,H,q=c)=>{let Q=new Ve(X,H);return q.add(Q),Q},u=-.052,d=new Si(.0075,.0025,.05);d.translate(0,-6e-4,.004),h(d,t);let f=new Ft(.0033,.0052,.036,14);f.scale(.55,1,1),f.rotateX(-.28),f.translate(0,-.019,.007),h(f,t);let p=Iu([[0,-.037],[.008,-.036],[.015,-.032],[.019,-.025],[.021,-.015],[.0212,-.003],[.0198,.006],[.017,.0095],[.006,.0105],[0,.0105]]);p.scale(.8,1,1),p.translate(0,u,0),h(p,t);let _=new Ln(.0205,9e-4,6,40);_.scale(.8,1,1),_.translate(0,u,-.004),h(_,s);let m=new Ft(.0064,.0072,.006,24);m.rotateZ(Math.PI/2),m.translate(-.0185,u,.012),h(m,t);let g=new Ft(.0058,.0062,.005,24);g.rotateZ(Math.PI/2),g.translate(.0185,u,.012),h(g,s);let y=new ei;y.position.set(0,u,-.0105),c.add(y),h(Iu([[.0055,0],[.012,6e-4],[.0192,.003],[.0213,.008],[.0219,.0158],[.0206,.0166],[.0196,.009],[.012,.006],[.0055,.006]]),i,y);let w=new Ln(.0216,7e-4,6,40);w.translate(0,0,-.0156),h(w,s,y);for(let X of[-1,1]){let H=new Si(.0034,.0075,.021);H.rotateY(X*.36),H.translate(X*.0252,0,-.019),h(H,i,y)}let v=new ei;v.position.set(0,0,-.0285),y.add(v),h(new Ln(.0292,.0011,6,36,Math.PI),o,v);let S=new Ft(.0024,.0024,.0056,16);S.rotateZ(Math.PI/2),S.translate(.0292,0,0),h(S,o,v);for(let X of[-1,1]){let H=new Ft(.0028,.0028,.003,14);H.rotateZ(Math.PI/2),H.translate(X*.0285,0,0),h(H,i,v)}let b=new ei;b.position.set(0,u,-.0105),c.add(b),h(Iu([[.011,.009],[.0245,.0095],[.025,.012],[.0245,.019],[.0188,.0196],[.0188,.036],[.025,.0362],[.0257,.0378],[.0243,.0392],[.012,.0394]],48),r,b);let x=new Ft(.0226,.0226,.0162,40,1,!0);x.rotateX(Math.PI/2),x.translate(0,0,-.0279);let M=h(x,l,b),L=new Ft(.0102,.0112,.0105,48,1);L.rotateX(Math.PI/2);let R=L.attributes.position;for(let X=0;X<R.count;X++){let H=R.getX(X),q=R.getY(X);if(Math.hypot(H,q)>.009){let ge=Math.atan2(q,H),Ie=1-.07*(Math.floor(ge/(Math.PI*2)*48+48.5)%2);R.setXY(X,H*Ie,q*Ie)}}L.computeVertexNormals(),L.translate(0,0,-.0447),h(L,i,b);let I=new Ft(.0068,.0068,.0012,32);I.rotateX(Math.PI/2),I.translate(0,0,-.0502),h(I,s,b);let U=new ei;U.position.set(-.022,u,.012),c.add(U);let O=new Ft(.0026,.0026,.008,12);O.rotateZ(Math.PI/2),O.translate(-.002,0,0),h(O,i,U);let D=new Si(.0036,.05,.0068);D.translate(-.006,-.023,0),h(D,i,U);let F=new Ft(.0042,.0042,.006,16);F.rotateZ(Math.PI/2),F.translate(-.006,0,0),h(F,s,U);let N=new Ft(.0018,.0018,.006,10);N.rotateZ(Math.PI/2),N.translate(-.0095,-.046,0),h(N,o,U);let B=new Jn([[0,0],[.0045,8e-4],[.0072,.006],[.0076,.012],[.0064,.018],[.003,.0205],[0,.0208]].map(([X,H])=>new ve(X,H)),28);return B.rotateZ(Math.PI/2),B.translate(-.0118,-.046,0),h(B,a,U),c.scale.setScalar(e.sc),c.traverse(X=>{X.isMesh&&(X.frustumCulled=!1)}),{group:c,rotor:y,bail:v,spool:b,crank:U,lineMesh:M,rollerLocal:new C(.0292,0,0),sc:e.sc}}var Ko=56,Lu=16,Ry=5.2;function zn(n,e,t){return n.onBeforeCompile=i=>Gt(i,t),n.customProgramCacheKey=()=>e,n}var Dc=class{constructor(e,t){this.camera=e,this.scene=t,this.root=new ei,e.add(this.root),this.restPos=new C(.2,-.27,-.47),this.root.position.copy(this.restPos),this.rodMat=zn(new go({roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.07}),"rod-v2"),this.rod=new Ve(new nt,this.rodMat),this.rod.frustumCulled=!1,this.root.add(this.rod);let i=Np();this.frameMat=zn(new mt({color:13421772,metalness:1,roughness:.2}),"guide-f"),this.insertMat=zn(new mt({color:5592405,metalness:0,roughness:.1}),"guide-i"),this.guideFrames=new un(i.frame,this.frameMat,Lu),this.guideInserts=new un(i.insert,this.insertMat,Lu);for(let w of[this.guideFrames,this.guideInserts])w.frustumCulled=!1,this.root.add(w);this.rodLinePos=new Float32Array((Lu+3)*3);let s=new nt;s.setAttribute("position",new it(this.rodLinePos,3).setUsage(fn)),this.reels={},this.reel=null,this.bailT=0,this.bailOpen=!1,this.tipNod=0,this._rl=s,this._m=new Xe,this._q=new Ht,this._v=new C,this._w=new C,this._sc=new C;let r=new nt;this.linePos=new Float32Array(Ko*3),r.setAttribute("position",new it(this.linePos,3).setUsage(fn)),r.boundingSphere=new oi(new C,1e5),this.lineMat=new mr({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}),this.line=new gr(r,this.lineMat),this.line.frustumCulled=!1,this.line.renderOrder=0,t.add(this.line),this.rodLine=new gr(this._rl,this.lineMat),this.rodLine.frustumCulled=!1,this.root.add(this.rodLine),this.iso=new ei;let o=new Ve(new Ft(.0021,.0021,.03,10,1),new Kn({color:new Te(.45,1.6,.4),toneMapped:!1}));o.rotation.x=Math.PI/2;let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(150,255,140,0.9)"),c.addColorStop(.25,"rgba(90,255,90,0.35)"),c.addColorStop(1,"rgba(60,255,60,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),this.isoGlow=new ws(new Zn({map:new Ki(a),blending:Fn,depthWrite:!1,transparent:!0,opacity:.55})),this.isoGlow.scale.setScalar(.08),this.iso.add(o,this.isoGlow),this.iso.visible=!1,this.root.add(this.iso);let h=[[0,-.11],[.0018,-.11],[.0018,-.07],[.006,-.06],[.016,-.03],[.02,0],[.017,.022],[.008,.042],[.0028,.05],[.0026,.13],[0,.135]].map(([w,v])=>new ve(w,v)),u=new Jn(h,14),d=new Float32Array(u.attributes.position.count*3);for(let w=0;w<u.attributes.position.count;w++){let v=u.attributes.position.getY(w),S=v>.05?[1,.32,.05]:v>.004?[.75,.05,.03]:v>-.07?[.92,.9,.82]:[.1,.1,.1];d.set(S,w*3)}u.setAttribute("color",new it(d,3)),this.float=new Ve(u,zn(new mt({vertexColors:!0,roughness:.35,emissive:16734740,emissiveIntensity:0}),"float-v1")),this.float.scale.setScalar(1.5),this.floatBase={value:0},this.float.material.onBeforeCompile=w=>{Gt(w),w.uniforms.uFloatBase=this.floatBase,w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFloatBase;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= smoothstep(0.07, 0.085, vW.y - uFloatBase);`)},this.float.material.customProgramCacheKey=()=>"float-v2",t.add(this.float);let f=new ei,p=new Ve(new In(1,14,8),zn(new mt({color:14276300,roughness:.18,metalness:1}),"lure-v1"));p.scale.set(.012,.003,.022),p.position.set(.006,0,.012);let _=new Ve(new Ft(.004,.003,.03,8),zn(new mt({color:8000784,roughness:.4,metalness:.3}),"lure-v2"));_.rotation.x=Math.PI/2,f.add(p,_),f.scale.setScalar(1.6),this.blade=p,this.lure=f,t.add(f);let m=new ei,g=new Ve(new In(.006,8,6),zn(new mt({color:3811864,roughness:.8}),"fly-v1"));g.scale.set(.7,.7,1.6);let y=new Ve(new Ft(.004,.005,.024,6),zn(new mt({color:16184298,roughness:.9,emissive:16777215,emissiveIntensity:.25}),"fly-v2"));y.position.y=.014,m.add(g,y),m.scale.setScalar(1.7),this.fly=m,t.add(m),this.bomb=new Ve(new In(.018,14,10),zn(new mt({color:15266542,roughness:.08,metalness:0,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.08}),"bomb-v1")),this.bomb.scale.set(1,.8,1.4),t.add(this.bomb),this.floatSize=1,this.bombSize=1,this.bait="ver",this.mode="flotteur",this.setBait("ver"),this.shown=0,this.pose={pitch:.55,yaw:.1,roll:-.12,lift:0},this.target={pitch:.55,yaw:.1,roll:-.12,lift:0},this.bend=0,this.bendTarget=0,this.pull=new C(0,-1,0),this.tip=new C,this.crankAngle=0,this.shake=0,this.visible=!1,this.setModel("bambou","r2500"),this.setVisible(!1)}get terminal(){return{flotteur:this.float,leurre:this.lure,bombette:this.fly}[this.mode]||null}get reflectHidden(){return[this.line]}setModel(e,t){if(e!==this.rodId){this.rodId=e;let s=this.design=Dp(e),r=s.rings.length,o=Br+1,a=new Float32Array(r*o*3),l=new Float32Array(r*o*3),c=new Float32Array(r*o*2);for(let m=0;m<r;m++)for(let g=0;g<o;g++)c[(m*o+g)*2]=g/Br,c[(m*o+g)*2+1]=Lp(s.rings[m].s);let h=[];for(let m=0;m<r-1;m++)for(let g=0;g<Br;g++){let y=m*o+g,w=y+1,v=y+o,S=v+1;h.push(y,v,w,w,v,S)}let u=new nt;u.setAttribute("position",new it(a,3).setUsage(fn)),u.setAttribute("normal",new it(l,3).setUsage(fn)),u.setAttribute("uv",new it(c,2)),u.setIndex(h),u.boundingSphere=new oi(new C(0,0,-1.5),4);let d=this.rod.geometry;this.rod.geometry=u,d.dispose();let f=Fp(s);this.rodMat.map=f.map,this.rodMat.roughnessMap=f.orm,this.rodMat.metalnessMap=f.orm,this.rodMat.clearcoatMap=f.orm,this.rodMat.needsUpdate=!0;let p=s.d.guides;this.frameMat.color.set(p.frame),this.frameMat.metalness=p.fm,this.frameMat.roughness=p.fr,this.insertMat.color.set(p.insert),this.insertMat.metalness=p.im,this.insertMat.roughness=p.ir,this.guideFrames.count=this.guideInserts.count=s.guides.length+1,this.points=Array.from({length:r},()=>new C),this.ups=Array.from({length:r},()=>new C),this.sides=Array.from({length:r},()=>new C),this.tangents=Array.from({length:r},()=>new C),this._rl.setDrawRange(0,s.guides.length+3);let _=1-.05/s.L;this.isoRi=s.rings.reduce((m,g,y)=>Math.abs(g.s-_)<Math.abs(s.rings[m].s-_)?y:m,0)}t&&t!==this.reelId&&(this.reelId=t,this.reel&&this.root.remove(this.reel.group),this.reel=this.reels[t]||(this.reels[t]=Up(t)),this.root.add(this.reel.group));let i=this.design;this.reel.group.position.set(0,-i.radiusAt(i.d.reelS)+4e-4,0)}setLineLook(e){if(!this.reel)return;this.reel.lineMesh.material.color.setRGB(.55+(.35-e)*.5,.66+(.35-e)*.35,.58+(.35-e)*.4)}setBait(e){this.bait=e;let t=this.mode;this.float.visible=t==="flotteur"&&this.visible,this.lure.visible=t==="leurre"&&this.visible,this.fly.visible=this.bomb.visible=t==="bombette"&&this.visible,this.iso.visible=t==="fond"}setRig(e){this.mode=e.mode,this.setBait(this.bait),this.floatSize=Math.cbrt(e.float/2),this.lure.scale.setScalar(1.6*[.8,1,1.25][e.spoon-1]),this.bombSize=Math.cbrt(e.bombette/10),this.lineMat.opacity=Math.min(.92,.62+(e.line-.14)*1.3),this.setModel(e.rod,e.reel),this.setLineLook(e.line)}setVisible(e){this.visible=e,this.root.visible=e,this.line.visible=e,this.setBait(this.bait)}_rest(){let e=this.camera,t=-.47,i=Math.tan(st.degToRad(e.fov)/2)*-t,s=i*e.aspect;return this.restPos.set(Math.min(.2,s*.45),-i*.56,t),this.restPos}updateRod(e,t){let i=this.pose,s=this.target,r=1-Math.exp(-e*(s.fast?22:9));i.pitch+=(s.pitch-i.pitch)*r,i.yaw+=(s.yaw-i.yaw)*r,i.roll+=(s.roll-i.roll)*r,i.lift+=(s.lift-i.lift)*(1-Math.exp(-e*7));let o=this.shake*(Math.random()-.5),a=this._rest();this.root.position.set(a.x,a.y-i.lift*.7,a.z+i.lift*.15),this.root.rotation.set(i.pitch+o*.03,i.yaw+o*.02,i.roll,"YXZ"),this.root.visible=this.visible&&i.lift<.95,this.debugView&&(this.root.position.fromArray(this.debugView.pos),this.root.rotation.set(...this.debugView.rot,"YXZ")),this.bend+=(this.bendTarget-this.bend)*(1-Math.exp(-e*10)),t&&(this.crankAngle+=e*14),this.bailT+=((this.bailOpen?1:0)-this.bailT)*(1-Math.exp(-e*16)),this.camera.updateMatrixWorld(!0),this._q.copy(this.root.getWorldQuaternion(this._q)).invert();let l=this._v.copy(this.pull).applyQuaternion(this._q).normalize(),c=new C(0,0,-1),h=this._w.set(0,-1,0).applyQuaternion(this._q),u=l.clone().addScaledVector(c,-l.dot(c)).multiplyScalar(this.bend);u.add(h.clone().addScaledVector(c,-h.dot(c)).multiplyScalar(.07));let d=u.length(),f=d>1e-5?u.divideScalar(d):new C(0,-1,0);d=Math.min(d,1.45);let p=new C().crossVectors(c,f).normalize(),_=this.design,m=_.L,g=_.rings,y=_.d.b0+.02,w=this.points,v=this.ups,S=this.sides,b=this.tangents,x=new C(0,0,_.d.reelS*m),M=this._q,L=new C(1,0,0),R=new C(0,1,0),I=0;for(let te=0;te<g.length;te++){let de=g[te].s,_e=(de+I)/2,se=_e>y?Math.pow((_e-y)/(1-y),1.7):0,we=this.tipNod*st.smoothstep(_e,.78,1);M.setFromAxisAngle(p,d*se+we),b[te].copy(c).applyQuaternion(M),x.addScaledVector(b[te],(de-I)*m),w[te].copy(x),v[te].copy(R).applyQuaternion(M),S[te].copy(L).applyQuaternion(M),I=de}let U=Br+1,O=this.rod.geometry.attributes.position,D=this.rod.geometry.attributes.normal,F=O.array,N=D.array;for(let te=0;te<g.length;te++){let de=g[te].r,_e=g[te].k,se=w[te],we=v[te],at=S[te],Le=b[te];for(let Be=0;Be<U;Be++){let qe=Be/Br*Math.PI*2,Ze=Math.cos(qe),_t=Math.sin(qe),Mt=-we.x*Ze+at.x*_t,kt=-we.y*Ze+at.y*_t,gt=-we.z*Ze+at.z*_t,Je=(te*U+Be)*3;F[Je]=se.x+Mt*de,F[Je+1]=se.y+kt*de,F[Je+2]=se.z+gt*de;let ht=Mt-Le.x*_e,Bt=kt-Le.y*_e,ni=gt-Le.z*_e,Nt=Math.hypot(ht,Bt,ni)||1;N[Je]=ht/Nt,N[Je+1]=Bt/Nt,N[Je+2]=ni/Nt}}O.needsUpdate=!0,D.needsUpdate=!0;let B=this._m,X=this._sc,H=this.rodLinePos,q=_.guides,Q=(te,de,_e,se)=>{let we=w[de],at=v[de],Le=S[de],Be=b[de];B.makeBasis(Le,at,X.copy(Be).negate()),B.scale(X.set(_e,_e,_e)),B.setPosition(we.x+at.x*se*_e,we.y+at.y*se*_e,we.z+at.z*se*_e),this.guideFrames.setMatrixAt(te,B),this.guideInserts.setMatrixAt(te,B);let qe=(2-se)*_e;H[(te+1)*3]=we.x-at.x*qe,H[(te+1)*3+1]=we.y-at.y*qe,H[(te+1)*3+2]=we.z-at.z*qe};for(let te=0;te<q.length;te++)Q(te,q[te].ri,q[te].R,0);if(Q(q.length,g.length-1,_.tip.R,1.05),this.guideFrames.instanceMatrix.needsUpdate=!0,this.guideInserts.instanceMatrix.needsUpdate=!0,this.iso.visible){let te=this.isoRi,de=g[te].r+.0021;this.iso.position.set(w[te].x+v[te].x*de,w[te].y+v[te].y*de,w[te].z+v[te].z*de),B.makeBasis(S[te],v[te],X.copy(b[te]).negate()),this.iso.quaternion.setFromRotationMatrix(B)}let ge=this.reel;ge.rotor.rotation.z=this.crankAngle*Ry,ge.spool.position.z=-.0105+Math.sin(this.crankAngle*.5)*.0032,ge.crank.rotation.x=-this.crankAngle,ge.bail.rotation.x=this.bailT*2.05,this.root.updateMatrixWorld(!0);let Ie=this._w.copy(ge.rollerLocal);ge.bail.localToWorld(Ie),this.bailT>.3&&ge.spool.localToWorld(Ie.set(0,.024,-.037)),this.root.worldToLocal(Ie),H[0]=Ie.x,H[1]=Ie.y,H[2]=Ie.z;let K=q.length+1;return this.tip.set(H[K*3],H[K*3+1],H[K*3+2]),H[(K+1)*3]=this.tip.x,H[(K+1)*3+1]=this.tip.y,H[(K+1)*3+2]=this.tip.z,this._rl.attributes.position.needsUpdate=!0,this.tip.applyMatrix4(this.root.matrixWorld),this.tip}updateLine(e,t,i=null){let s=this.tip,r=this.linePos,o=this.lineMat.color;o.copy(Se.uFogSide.value).multiplyScalar(1.1),o.r+=Se.uSunCol.value.r*.012,o.g+=Se.uSunCol.value.g*.012,o.b+=Se.uSunCol.value.b*.012;let a=i||e,l=i?Ko-6:Ko;for(let c=0;c<l;c++){let h=c/(l-1),u=s.x+(a.x-s.x)*h,d=s.y+(a.y-s.y)*h,f=s.z+(a.z-s.z)*h;d-=t*4*h*(1-h),d<.004&&a.y>=-.01&&(d=.004),r[c*3]=u,r[c*3+1]=d,r[c*3+2]=f}if(i)for(let c=l;c<Ko;c++){let h=(c-l+1)/(Ko-l);r[c*3]=i.x+(e.x-i.x)*h,r[c*3+1]=i.y+(e.y-i.y)*h,r[c*3+2]=i.z+(e.z-i.z)*h}this.line.geometry.attributes.position.needsUpdate=!0,this.pull.set(r[3]-s.x,r[4]-s.y,r[5]-s.z),this.pull.lengthSq()<1e-8&&this.pull.set(0,-1,0)}};var fs=.84;function Cy(n){let e=i=>{if(i<n.hump){let r=i/n.hump;return .1+.9*Math.pow(Math.sin(r*Math.PI/2),.72)}let s=(i-n.hump)/(fs-n.hump);return n.ped+(1-n.ped)*Math.pow(Math.cos(s*Math.PI/2),1.2)},t=i=>n.pike?.5+.5*Math.min(1,i/.34):1;return{hh:i=>n.h*e(i)*t(i),ww:i=>n.w*Math.pow(e(i),1.15)*(n.pike?.75+.25*Math.min(1,i/.3):1)}}function Py(n){let e=[],t=[],i=[],s=(b,x,M,L,R,I)=>(e.push(b,x,M),t.push(L,R,I),e.length/3-1),{hh:r,ww:o}=Cy(n),a=30,l=16,c=[];for(let b=0;b<=a;b++){let x=.012+(fs-.012)*Math.pow(b/a,1.05),M=.5-x,L=r(x),R=o(x),I=[];for(let U=0;U<l;U++){let O=U/l*Math.PI*2,D=Math.cos(O),F=Math.sin(O),N=F>0?1+(n.spiny?.08:0):.9;I.push(s(R*D,L*F*N,M,x,F,0))}c.push(I)}for(let b=0;b<a;b++)for(let x=0;x<l;x++){let M=c[b][x],L=c[b][(x+1)%l],R=c[b+1][x],I=c[b+1][(x+1)%l];i.push(M,R,L,L,R,I)}let h=s(0,-.005,.5,0,0,0);for(let b=0;b<l;b++)i.push(h,c[0][b],c[0][(b+1)%l]);let u=s(0,0,.5-fs-.004,fs,0,0);for(let b=0;b<l;b++)i.push(u,c[a][(b+1)%l],c[a][b]);let d=(b,x)=>{let M=b.length,L=b.map(I=>s(I[0],I[1],I[2],I[3],I[4]??0,1)),R=x.map(I=>s(I[0],I[1],I[2],I[3],I[4]??1,1));for(let I=0;I<M-1;I++)i.push(L[I],R[I],L[I+1],L[I+1],R[I],R[I+1])},f=b=>r(b)*(1+(n.spiny?.08:0)),p=(b,x,M,L,R=0)=>{let I=[],U=[];for(let D=0;D<=9;D++){let F=D/9,N=b+(x-b)*F,B=L(F)*M*(R&&D%2?.8:1);I.push([0,f(N)-.004,.5-N,N,0]),U.push([0,f(N)+B,.5-N-B*.35,N,1])}d(I,U)},_=(b,x,M)=>{let L=[],R=[];for(let I=0;I<=6;I++){let U=I/6,O=b+(x-b)*U,D=Math.sin(Math.min(1,U*1.6)*Math.PI*.5)*(1-U*.5)*M;L.push([0,-r(O)*.9+.004,.5-O,O,0]),R.push([0,-r(O)*.9-D,.5-O-D*.45,O,1])}d(R,L)},m=n.h;n.lota?(p(.3,.38,m*.45,b=>Math.sin(b*Math.PI)),p(.42,.82,m*.5,b=>Math.sin(Math.min(1,b*8)*Math.PI/2)*(1-.25*b))):n.spiny?(p(.27,.5,m*.55,b=>Math.sin(Math.min(1,b*2.2)*Math.PI/2)*(1-b*.55),1),p(.53,.7,m*.42,b=>Math.sin(Math.min(1,b*2)*Math.PI/2)*(1-b*.6))):n.pike?p(.66,.8,m*.75,b=>Math.sin(Math.min(1,b*1.7)*Math.PI/2)*(1-b*.5)):p(.36,.52,m*.62,b=>Math.sin(Math.min(1,b*2.5)*Math.PI/2)*(1-b*.6)),n.adipose&&p(.71,.77,m*.16,b=>Math.sin(b*Math.PI)),n.lota?_(.46,.82,m*.75):n.pike?_(.67,.8,m*.7):_(.58,.7,m*.45);{let b=[],x=[],L=r(fs)*.95,R=m*(n.pike?.95:1.05),I=n.pike?.015:n.round?.004:n.spiny?.05:.065;for(let U=0;U<=10;U++){let O=U/10,D=O*2-1;b.push([0,D*L,.5-fs+.01,fs,0]);let F=.5-fs-.17+I*Math.pow(1-Math.abs(D),1.4)-(n.pike||n.round?.035*(1-D*D):0);x.push([0,D*R,F,1,1])}d(b,x)}let g=(b,x,M,L,R,I,U)=>{for(let O of[-1,1]){let D=-r(b)*x,F=O*o(b)*M,N=[[F,D,.5-b,b,0],[F,D-.004,.5-b-U,b+U,0]],B=[[F+O*L,D+R,.5-b-I,b+I,1],[F+O*L*.7,D+R*.9,.5-b-U-I*.6,b+U+I*.6,1]];O>0?d(N,B):d(B,N)}};g(n.pike?.22:.21,.5,.85,m*.32,-m*.18,m*.4,.03),g(n.spiny?.3:n.pike?.55:.46,.85,.45,m*.15,-m*.28,m*.34,.03);let y=new nt;y.setAttribute("position",new ze(e,3)),y.setAttribute("aFish",new ze(t,3)),y.setIndex(i),y.computeVertexNormals();let w=[y],v=n.pike?.12:.085;for(let b of[-1,1]){let x=new In(m*.085,10,8);x.deleteAttribute("uv");let M=x.attributes.normal,L=M.count,R=new Float32Array(L*3);for(let I=0;I<L;I++)R[I*3]=v,R[I*3+1]=M.getX(I)*b,R[I*3+2]=2;x.setAttribute("aFish",new it(R,3)),x.scale(.55,1,1),x.translate(b*o(v)*.86,r(v)*.28,.5-v),w.push(x)}if(n.barbel)for(let b of n.lota?[0]:[-1,1]){let x=new Ft(.0045,.0018,n.lota?.05:.04,5);x.deleteAttribute("uv"),x.rotateX(n.lota?.5:1.1),x.rotateZ(b*.5),x.translate(b*o(.03)*.5,-r(.03)*.75-.015,.49);let M=new Float32Array(x.attributes.position.count*3);for(let L=0;L<x.attributes.position.count;L++)M[L*3]=.02,M[L*3+1]=.6,M[L*3+2]=1;x.setAttribute("aFish",new it(M,3)),w.push(x)}let S=Lr(w);return S.computeBoundingSphere(),S.boundingSphere.radius+=.2,S}var Du=new Map;function Iy(n){let e=n.look,t={uSwim:{value:0},uAmp:{value:.4},uBend:{value:0},cBack:{value:new Te(e.back)},cSide:{value:new Te(e.side)},cBelly:{value:new Te(e.belly)},cFin:{value:new Te(e.fin)},uPattern:{value:e.pattern},uLamp:{value:0}},i=new mt({roughness:.32,metalness:e.metal,side:ii,transparent:!0,depthWrite:!0});return i.onBeforeCompile=s=>{Gt(s,{noFlip:!1}),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},i.customProgramCacheKey=()=>"fish-v3",i.userData.u=t,i}function kp(n){Du.has(n.id)||Du.set(n.id,Py(n.look));let e=new Ve(Du.get(n.id),Iy(n));return e.renderOrder=3,e.castShadow=!0,e.userData.anim=e.material.userData.u,e}var Fc=64,jo=320,Nc=class{constructor(e){this.scene=e;let t=new Es,i=new Pi(2,2);i.rotateX(-Math.PI/2),t.setIndex(i.index),t.setAttribute("position",i.attributes.position),this.ringData=new Float32Array(Fc*4);for(let l=0;l<Fc;l++)this.ringData[l*4+2]=-999;this.ringAttr=new hn(this.ringData,4),this.ringAttr.setUsage(fn),t.setAttribute("aRing",this.ringAttr),t.instanceCount=Fc,this.ringNext=0;let s=new ft({uniforms:{uTime:Se.uTime,uFogSide:Se.uFogSide,uSunCol:Se.uSunCol,uFogSun:Se.uFogSun},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1});this.rings=new Ve(t,s),this.rings.frustumCulled=!1,this.rings.renderOrder=2,e.add(this.rings),this.drops=[];let r=new Float32Array(jo*3),o=new Float32Array(jo);for(let l=0;l<jo;l++)r[l*3+1]=-1e3,this.drops.push({x:0,y:-1e3,z:0,vx:0,vy:0,vz:0,t:0,life:0,s:1});let a=new nt;a.setAttribute("position",new it(r,3).setUsage(fn)),a.setAttribute("aLife",new it(o,1).setUsage(fn)),a.boundingSphere=new oi(new C,1e6),this.dropMat=new ft({uniforms:{uFogSide:Se.uFogSide,uSunCol:Se.uSunCol,uScale:{value:1}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1}),this.dropMesh=new Ts(a,this.dropMat),this.dropMesh.frustumCulled=!1,this.dropMesh.renderOrder=3,e.add(this.dropMesh),this.dropNext=0}get hiddenInReflection(){return[this.rings,this.dropMesh]}ring(e,t,i=.5,s=0){let r=this.ringNext;this.ringNext=(this.ringNext+1)%Fc,this.ringData.set([e,t,Se.uTime.value+s,i],r*4),this.ringAttr.needsUpdate=!0}splash(e,t,i=12,s=1,r=.02){for(let o=0;o<i;o++){let a=this.drops[this.dropNext];this.dropNext=(this.dropNext+1)%jo;let l=Math.random()*Math.PI*2,c=Math.random(),h=(.4+Math.random()*1.1)*s;a.x=e+Math.cos(l)*.05*s,a.z=t+Math.sin(l)*.05*s,a.y=r,a.vx=Math.cos(l)*h*(1-c*.6),a.vz=Math.sin(l)*h*(1-c*.6),a.vy=(1.2+c*2.6)*Math.sqrt(s),a.t=0,a.life=.5+Math.random()*.6}}setPixelScale(e){this.dropMat.uniforms.uScale.value=e}update(e){let t=this.dropMesh.geometry.attributes.position,i=this.dropMesh.geometry.attributes.aLife,s=!1;for(let r=0;r<jo;r++){let o=this.drops[r];o.y<-100||(o.t+=e,o.vy-=9.8*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,(o.y<0||o.t>o.life)&&(o.y=-1e3),t.setXYZ(r,o.x,o.y,o.z),i.setX(r,o.y<-100?0:1-o.t/o.life),s=!0)}s&&(t.needsUpdate=!0,i.needsUpdate=!0)}};var Fu=.55,Bp=n=>Math.atan2(Math.sin(n),Math.cos(n)),Uc=class{constructor({scene:e,camera:t,player:i,field:s,audio:r,progress:o,sky:a}){Object.assign(this,{scene:e,camera:t,player:i,field:s,audio:r,progress:o,sky:a}),this.tackle=new Dc(t,e),this.fx=new Nc(e),this.state="off",this.listeners=[],this.term=new C,this.termVel=new C,this.termPrev=new C,this.flight=null,this.plan=null,this.scare=0,this.fight=null,this.fish=null,this.fishMesh=null,this.rises=[],this.riseClock=3,this.leanMouse=0,this.leanKeys=0,this.lean=0,this.holding=!1,this.chargeT=0,this.power=0,this.reelT=0,this.stateT=0,this.time=0,this.exposure=1,this.tuto=null,this.lastCast=null,this.result=null,this.zoom=0,this.stats={reelGain:0,counterT:0,high:!1,relaxed:!1,lureT:0},this.sinkT=0,this.setRig(o.d.rig,!1),i.lookHook=l=>this._lookHook(l),this._v=new C}on(e){this.listeners.push(e)}emit(e,t){for(let i of this.listeners)i(e,t)}get rod(){return hs[this.rodId]}get bait(){return Sp[this.baitId]}get busy(){return!["off","ready"].includes(this.state)}setRig(e,t=!0,i=!1){if(this.busy&&this.gear&&!i)return!1;let s=this.progress.setRig(e,t),r=this.baitId;return this.rig=s,this.gear=kr(s,{vifs:this.progress.d.vifs}),this.rodId=s.rod,this.baitId=Cu(s),this.tackle.setBait(this.baitId),this.tackle.setRig(s),r!==void 0&&r!==this.baitId&&this.emit("bait",this.baitId),this.emit("gear"),!0}useStarterRig(){return this.busy?!1:this.setRig({...tn,rod:this.progress.has("rod",this.rig.rod)?this.rig.rod:"bambou"})}refreshGear(){this.gear=kr(this.rig,{vifs:this.progress.d.vifs})}_set(e){this.state=e,this.stateT=0,this.player.frozen=!["off","ready"].includes(e),this.player.leftIsAction=e!=="off",this.emit("state",e)}_lookHook(e){return this.state!=="fight"?!1:(this.leanMouse=st.clamp(this.leanMouse+e*.0045,-1,1),!0)}toggleRod(){if(this.state==="off"){this.tackle.setVisible(!0),this.tackle.pose.lift=1,this.term.copy(this.tackle.tip),this.termPrev.copy(this.term),this._set("ready"),this.emit("rod",!0);return}if(this.state==="ready"){this._set("off"),this.emit("rod",!1);return}this.emit("toast",{text:"Ram\xE8ne d'abord ta ligne",html:`Ram\xE8ne d'abord ta ligne ${Ce("reel")}`,kind:"info"})}press(){this.holding=!0;let e=this.state;if(e==="off"){this.emit("toast",{text:"Sors d'abord ta canne",html:`Sors d'abord ta canne ${Ce("rod")}`,kind:"info"});return}if(e==="ready"){if(this.baitId==="alevin"&&this.progress.d.vifs<=0){this.emit("toast",{text:"Ton seau \xE0 vifs est vide ! Garde de petits gardons ou de petites perches, ou change de montage dans l'atelier.",kind:"warn",dur:4});return}this.chargeT=0,this.power=0,this._set("charging"),this.emit("charge");return}if(e==="waiting"){if(this.plan&&this.plan.phase==="take"){this._hook();return}if(this.plan&&this.plan.phase==="run"){this._early("Trop t\xF4t ! Le brochet n'avait pas encore aval\xE9 le vif. Attends que le flotteur plonge.");return}if(this.plan){this._early();return}if(this.baitId!=="cuillere"&&this.stateT<.5)return;this.tackle.target.pitch=1.05,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},120)}}release(){this.holding=!1,this.state==="charging"&&this._cast()}reelIn(){if(this.state==="caught"){this.decide(!1);return}this.state==="waiting"&&(this.plan=null,this._set("retrieve"))}_cast(){let e=this.power;if(e<.06||this.chargeT<.18){this._set("ready");return}let t=this.player.yaw,i=this.player.pitch,s=this.gear;if(s.overload&&e>.8&&!this.tuto){this.audio.whoosh(e),this.audio.snap(),this.baitId==="alevin"&&this.progress.useVif(),this.tackle.target.pitch=.2,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},200),this._set("ready"),this.emit("snapoff"),this.emit("toast",{text:`Crac ! ${Kt(s.castW)} g, c'est trop lourd pour ta canne (${s.rod.cw[0]} \xE0 ${s.rod.cw[1]} g) : le montage est parti. All\xE8ge-le dans l'atelier, ou lance plus doucement.`,kind:"warn",dur:5});return}let r=s.castDist,o=(4+e*r)*st.clamp(1+i*.7,.55,1.25),a=(Math.random()-.5)*.06*o,l=-Math.sin(t),c=-Math.cos(t),h=new C(this.player.pos.x+l*o+c*a,0,this.player.pos.z+c*o-l*a),u=this.field.sample(h.x,h.z);h.y=Math.max(0,u);let d=this.tackle.tip.clone();this.flight={from:d,to:h,t:0,T:.55+o*.028,H:1.2+o*.16,power:e,dist:o},this.tackle.target.pitch=.2,this.tackle.target.fast=!0,this.audio.whoosh(e),this._set("flying")}_land(){let e=this.flight;this.term.copy(e.to);let t=-this.field.sample(e.to.x,e.to.z),i=this._nearRise(e.to),s={ok:t>=.35,dist:e.dist,depth:t,nearRise:i,pos:e.to.clone(),power:e.power};if(this.lastCast=s,t<0)s.reason="land",this.emit("toast",{text:"Rat\xE9 : ton lancer a fini sur la berge. Vise l'eau !",kind:"warn"}),this._set("retrieve");else if(t<.35)s.reason="shallow",this.audio.plop(.15,e.dist),this.fx.ring(e.to.x,e.to.z,.25),this.emit("toast",{text:"Pas assez d'eau ici : lance plus loin, l\xE0 o\xF9 c'est profond.",kind:"warn"}),this._set("retrieve");else if(this.audio.plop(this.gear.fond?.45:this.baitId==="cuillere"?.35:this.baitId==="mouche"?.05:.22,e.dist),this.fx.ring(e.to.x,e.to.z,this.baitId==="mouche"?.15:.32),this.baitId!=="mouche"&&this.fx.splash(e.to.x,e.to.z,6,.4),this.plan=null,this.reelT=0,this.sinkT=0,this._set("waiting"),this.tackle.target.fast=!1,this.gear.fond&&(this.term.y=-t+.04,this.tuto||this.emit("toast",{text:`Sonde : ${Kt(t)} m d'eau \xB7 plomb pos\xE9 au fond. Surveille le scion !`,kind:"info",dur:3.2})),this.gear.float&&!this.tuto){let r=this.rig,o=r.depth>=t-.05,a=this.gear.balance.state==="sous"?" \xB7 flotteur couch\xE9 : ajoute du plomb":"";this.emit("toast",{text:`Sonde : ${Kt(t)} m d'eau \xB7 app\xE2t \xE0 ${Kt(Math.min(r.depth,t))} m${o?", pos\xE9 sur le fond":""}${a}`,kind:a?"warn":"info",dur:a?4.2:3.2})}this.emit("cast",s)}_nearRise(e,t=25){let i=this.time;return this.rises.some(s=>i-s.t<t&&Math.hypot(s.x-e.x,s.z-e.z)<7)}_plan(e){let t=Math.max(0,-this.field.sample(this.term.x,this.term.z)),i,s;if(e)i=Mu[e.sp],s={sp:i,kg:e.kg,cm:Math.cbrt(100*e.kg*1e3/i.K)};else{let c=wu(this.baitId,t,this.sky.dir.y,this._nearRise(this.term),this._mod(t));if(i=wp(c,Math.random()),!i)return null;let h=this.baitId==="alevin"?Math.pow(Math.random(),.6):Math.random();s={sp:i,...Tp(i,h,Math.random())}}let o=(this.gear.float||this.gear.fond)&&this.baitId!=="alevin"?e?e.nibbles:i.nibbles[0]+Math.floor(Math.random()*(i.nibbles[1]-i.nibbles[0]+1)):0,a=this.gear.balance,l=i.window*(this.baitId==="mouche"?.85:1)*(a?a.window:1);return this.gear.fond&&(l=i.window*(.85+.25*this.gear.tipSens)),this.baitId==="alevin"&&(l=2.4),{fish:s,nibbles:o,phase:"gap",t:e?e.delay:.3+Math.random()*.6,window:e?e.window:l,forced:!!e}}_mod(e){let t=this.gear;return i=>Cp(t,i,e)}_biteRate(){let e=this.baitId,t=Math.max(0,-this.field.sample(this.term.x,this.term.z)),i=this._nearRise(this.term);if(this.gear.balance&&this.gear.balance.state==="coule")return 0;let s=wu(e,t,this.sky.dir.y,i,this._mod(t)).reduce((a,l)=>a+l,0),o=({ver:1/11,asticot:1/10,mais:1/12,bouillette:1/15,cuillere:1/8,alevin:1/10}[e]||1/13)*Su(this.sky.dir.y)*st.clamp(s,.15,1.4);return i&&(o*=e==="mouche"?2.6:1.7),this.scare>0&&(o*=.12),o}_early(e){this.plan=null,this.scare=5,this.audio.chime("fail"),this.emit("early"),this.emit("toast",{text:e||"Trop t\xF4t ! Le poisson a eu peur. Attends que le bouchon s'enfonce.",kind:"warn",dur:e?3.6:2.6})}_hook(){let e=this.plan.fish,t=this.plan.forced;this.plan=null;let i=Math.max(4,Math.hypot(this.term.x-this.player.pos.x,this.term.z-this.player.pos.z)),s=this.gear,r;if(t&&this.tuto)r=this.tuto.fightOpts||{};else{let a=e.sp.id==="brochet"&&!s.steel?Math.max(.35,.75-(s.rig.line-.14)*1.5):0;r={cut:Math.random()<a,unhookRisk:Pp(s,e.sp)}}let o={line:s.strength*.75,reel:s.reel.speed,spool:Math.max(30,s.capacity*.55),slip:s.slip};this.fight=new Pc(e,o,i,Math.random,r),this.fish=e,this.fishBaseYaw=Math.atan2(this.term.x-this.player.pos.x,this.term.z-this.player.pos.z),this.fishPos=this.term.clone(),this.fishPos.y=-.4,this.fishHeading=this.fishBaseYaw,this.fishMesh&&this._dropFish(),this.fishMesh=kp(e.sp),this.fishMesh.scale.setScalar(e.cm/100),this.scene.add(this.fishMesh),this.leanMouse=0,this.stats={reelGain:0,counterT:0,high:!1,relaxed:!1,lureT:this.stats.lureT},this.tackle.target.pitch=1.25,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},150),this.fx.splash(this.term.x,this.term.z,10,.6),this.fx.ring(this.term.x,this.term.z,.5),this.audio.plop(.5,i),this._set("fight"),this.emit("hook",e)}_dropFish(){this.fishMesh&&(this.fishMesh.parent&&this.fishMesh.parent.remove(this.fishMesh),this.fishMesh.material.dispose(),this.fishMesh=null)}decide(e){if(this.state!=="caught"||this.decided)return;this.decided=!0;let t=this.progress.addCatch(this.fish,e,{bait:this.baitId,mode:this.rig.mode,sunY:this.sky.dir.y});this.refreshGear(),this.result={keep:e,...t},this.audio.chime(t.levelUp?"level":"step"),this.emit("decided",{fish:this.fish,...this.result}),this.releaseAnim={t:0,keep:e}}preview(e){let t=this.progress.d.journal[e.sp.id];return{newSpecies:!t||t.n===0,record:!!t&&t.n>0&&e.kg>t.kg}}_updateRises(e){let t=this.time;this.rises=this.rises.filter(c=>t-c.t<30),this.riseClock-=e;let i=this.tuto&&this.tuto.riseAt;if(this.riseClock>0)return;if(i){this._rise(i.x+(Math.random()-.5)*1.5,i.z+(Math.random()-.5)*1.5),this.riseClock=3.5+Math.random()*1.5;return}let s=Su(this.sky.dir.y);this.riseClock=(5+Math.random()*10)/s;let r=this.player.yaw+(Math.random()-.5)*2.4,o=9+Math.random()*32,a=this.player.pos.x-Math.sin(r)*o,l=this.player.pos.z-Math.cos(r)*o;this.field.sample(a,l)>-1||this._rise(a,l)}_rise(e,t){this.rises.push({x:e,z:t,t:this.time}),this.fx.ring(e,t,.38),this.fx.ring(e,t,.22,.25),this.fx.splash(e,t,4,.3);let i=Math.hypot(e-this.player.pos.x,t-this.player.pos.z);i<45&&this.audio.plop(.12,i),this.emit("rise",{x:e,z:t})}update(e){this.time+=e,this.stateT+=e,this.scare=Math.max(0,this.scare-e),this._updateRises(e),this.fx.update(e);let t=this.tackle,i=this.player,s=this.state,r=t.target,o=this.leanKeys;this.leanMouse*=Math.exp(-e*.5),this.lean=st.clamp(this.leanMouse+o,-1,1),r.lift=s==="off"?1:s==="caught"?.55:0,r.roll=-.12,r.yaw=.02;let a=!1;if(s==="ready"&&(r.pitch=.5+Math.sin(this.time*1.3)*.015,t.bendTarget=.04),s==="charging"){this.chargeT+=e;let d=this.chargeT/.85%2;this.power=d<1?d:2-d,r.pitch=1.45+this.power*.2,t.bendTarget=.05}(s==="flying"||s==="retrieve")&&(this.stateT>.25&&(r.pitch=.45),t.bendTarget=s==="retrieve"?.12:.02),s==="waiting"&&(this.gear.fond?(r.pitch=this.holding?.22:.3,r.yaw=.05,t.bendTarget=.1):(r.pitch=this.holding&&this.baitId==="cuillere"?.35:.48,t.bendTarget=this.plan&&this.plan.phase==="take"?.35:.05));let l=0;if(s==="waiting"&&this.gear.fond&&!this.holding){let d=this.gear.tipSens,f=this.plan;l=.012*d*Math.sin(this.time*1.7)*(.6+.4*Math.sin(this.time*.37)),f&&f.phase==="nibble"&&(l+=.1*d*Math.sin((.35-f.t)/.35*Math.PI)),f&&f.phase==="take"&&(l+=.3*d*Math.min(1,(f.window-f.t)/.3)*(.85+.15*Math.sin(this.time*14)))}if(t.tipNod+=(l-t.tipNod)*(1-Math.exp(-e*18)),s==="fight"){let d=this.fight;r.pitch=.62,r.yaw=-.02+this.lean*.5,r.roll=-.12+this.lean*.25,t.bendTarget=.12+d.tension*1.2,t.shake=Math.max(0,d.tension-.82)*.8+(d.slipping?.15:0)}else t.shake=0;if(s==="landing"&&(r.pitch=1,t.bendTarget=.5),t.bailOpen=s==="charging"||s==="flying"&&this.stateT<this.flight.T-.05,s==="off"&&t.pose.lift>.97&&t.visible&&t.setVisible(!1),s==="flying"){let d=this.flight;d.t+=e;let f=Math.min(1,d.t/d.T);this.term.lerpVectors(d.from,d.to,f),this.term.y+=d.H*4*f*(1-f),f>=1&&this._land()}else if(s==="waiting")this._updateWaiting(e),a=this.holding&&!this.plan;else if(s==="retrieve"){let d=i.pos.x-this.term.x,f=i.pos.z-this.term.z,p=Math.hypot(d,f),_=7*e;this.term.x+=d/p*Math.min(_,p),this.term.z+=f/p*Math.min(_,p),this.term.y=Math.max(0,this.field.sample(this.term.x,this.term.z))+.01,a=!0,p<2.6&&(this.termPrev.copy(this.term),this._set("ready"),this.emit("retrieved"))}else s==="fight"?a=this._updateFight(e):s==="landing"?this._updateLanding(e):s==="caught"&&this._updateCaught(e);let c=(s==="landing"||s==="caught")&&this.fishMesh?this.fishMesh.userData.anim.uLamp:null;this._lampU&&this._lampU!==c&&(this._lampU.value=0),c&&(c.value=.4*st.smoothstep(-this.sky.dir.y,-.03,.1)),this._lampU=c,this.audio.reel(a?s==="retrieve"?1:.6:0),this.audio.drag(s==="fight"&&this.fight&&this.fight.slipping,1),i.camera.updateMatrixWorld(!0);let h=t.updateRod(e,a);["off","ready","charging"].includes(this.state)&&this._hang(e,h),this._drawLine(),this._placeTerminal(e);let u=["waiting","fight","charging","flying"].includes(this.state)?1:0;this.zoom+=(u-this.zoom)*(1-Math.exp(-e*2))}_hang(e,t){let i=this.term,s=this.termPrev,r=(i.x-s.x)*.98,o=(i.y-s.y)*.98,a=(i.z-s.z)*.98;s.copy(i),i.x+=r,i.y+=o-9.8*e*e,i.z+=a;let l=this._v.subVectors(i,t),c=l.length();c>3?(i.copy(t),i.y-=Fu,s.copy(i)):c>Fu&&i.copy(t).addScaledVector(l,Fu/c),this.termVel.subVectors(i,s).divideScalar(Math.max(e,.001))}_updateWaiting(e){let t=this.player,i=this.baitId,s=-this.field.sample(this.term.x,this.term.z),r=this.plan,o=this.holding&&!r,a=this.gear.balance;if(a&&a.state==="coule"&&!o){let c=this.sinkT;this.sinkT+=e,c<1.6&&this.sinkT>=1.6&&(this.emit("toast",{text:"Ton flotteur a coul\xE9 : trop de plomb pour lui ! Ram\xE8ne ta ligne et all\xE8ge la plomb\xE9e dans l'atelier de montage.",kind:"warn",dur:5}),this.emit("sunk"))}if(i==="alevin"&&!o&&(!r||r.phase==="gap")&&(this.term.x+=Math.sin(this.time*.7)*Math.sin(this.time*1.9)*e*.12,this.term.z+=Math.cos(this.time*.53)*Math.sin(this.time*1.3)*e*.12),o){let c=t.pos.x-this.term.x,h=t.pos.z-this.term.z,u=Math.hypot(c,h),d=(i==="cuillere"?1.2:1.5)*e;if(this.term.x+=c/u*d,this.term.z+=h/u*d,this.reelT+=e,i==="cuillere"&&(this.stats.lureT+=e),u<2.6||s<.2){this.termPrev.copy(this.term),this._set("ready"),this.emit("retrieved");return}}else this.reelT=0;if(this.gear.fond&&(this.term.y=-Math.max(0,s)+.04),i==="cuillere"){let c=-Math.min(Math.max(.3,s-.3),2.5),h=o?-.45:c;this.term.y+=(h-this.term.y)*(1-Math.exp(-e*(o?1.5:.45)))}let l=this.tuto&&this.tuto.forcedBite;if(!r){let c=i==="cuillere"?this.reelT>.6:!o&&this.stateT>(this.gear.fond?1.6:1.2);l&&this.stateT>.5&&!o?this.plan=this._plan(l):!l&&c&&Math.random()<this._biteRate()*e&&(this.plan=this._plan(null));return}if(r.t-=e,r.phase==="gap"&&r.t<=0&&i==="alevin"&&!r.ran){r.ran=!0,r.phase="run",r.t=1.8+Math.random()*1.2;let c=Math.random()*Math.PI*2;r.dir={x:Math.cos(c),z:Math.sin(c)},this.progress.useVif(),this.refreshGear(),this.audio.tick(),this.fx.ring(this.term.x,this.term.z,.3),this.emit("run"),this.emit("toast",{text:"Le flotteur part sur le c\xF4t\xE9\u2026 Un carnassier a pris le vif. Attends qu'il plonge !",kind:"info",dur:r.t});return}if(r.phase==="run"){if(this.term.x+=r.dir.x*e*.5,this.term.z+=r.dir.z*e*.5,r.t>0)return;r.t=0,r.phase="gap"}if(r.phase==="gap"&&r.t<=0)if(r.nibbles>0)r.phase="nibble",r.t=.35,r.nibbles--,this.gear.fond?this.audio.bell(.35):(this.audio.tick(),this.fx.ring(this.term.x,this.term.z,.12)),this.emit("nibble");else{r.phase="take",r.t=r.window,this.audio.chime("bite"),i==="mouche"?(this.fx.ring(this.term.x,this.term.z,.4),this.fx.splash(this.term.x,this.term.z,8,.45),this.audio.plop(.3,12)):this.gear.float?(this.fx.ring(this.term.x,this.term.z,.3),this.audio.plop(.15,12)):this.gear.fond?(this.audio.bell(1),r.fish.sp.fight>.9&&this.audio.tick()):this.audio.tick(),this.emit("bite",r.fish);let c=this.gear.fond&&(r.fish.sp.id==="carpe"||r.fish.sp.id==="reine"),h=i==="cuillere"?"\xC7a tape ! Ferre !":c?"D\xE9part ! Le scion plonge : ferre !":this.gear.fond?"Le scion plonge ! Ferre !":"Touche ! Ferre !";this.emit("toast",{text:h,kind:"bite",dur:r.window})}else r.phase==="nibble"&&r.t<=0?(r.phase="gap",r.t=.7+Math.random()*1.1):r.phase==="take"&&r.t<=0&&(this.plan=null,this.scare=2,this.emit("late"),this.emit("toast",{text:"Trop tard : il a recrach\xE9 l'app\xE2t. Ferre d\xE8s que \xE7a mord !",kind:"warn"}))}_updateFight(e){let t=this.fight,i=this.player,s=this.holding,r=t.D;t.step(e,{reel:s,lean:this.lean}),s&&t.D<r&&(this.stats.reelGain+=r-t.D),t.counter>.4&&(this.stats.counterT+=e),t.tension>.82&&(this.stats.high=!0),this.stats.high&&t.tension<.6&&(this.stats.relaxed=!0);for(let m of t.events)m==="jump"&&(this.fx.splash(this.fishPos.x,this.fishPos.z,14,.9),this.fx.ring(this.fishPos.x,this.fishPos.z,.6),this.audio.plop(.7,t.D),this.emit("jump")),m==="splash"&&(this.fx.splash(this.fishPos.x,this.fishPos.z,16,1),this.fx.ring(this.fishPos.x,this.fishPos.z,.7),this.audio.plop(.9,t.D)),(m==="nearbreak"||m==="nearslack"||m==="nearsnag")&&this.emit("near",m);let o=this.fishBaseYaw+t.side*.55*Math.min(1,10/Math.max(t.D,4)),a=i.pos.x+Math.sin(o)*t.D,l=i.pos.z+Math.cos(o)*t.D,c;if(t.jumpT>0){let m=1-t.jumpT;c=Math.sin(Math.PI*m)*(.45+.25*Math.cbrt(t.kg))}else c=-st.lerp(.25,1.3,t.stam)*st.smoothstep(t.D,3,9)-.15,c=Math.max(c,Math.min(-.15,this.field.sample(a,l)+.3));let h=(a-this.fishPos.x)/Math.max(e,.001),u=(l-this.fishPos.z)/Math.max(e,.001);Math.hypot(h,u)>.25&&(this.fishHeading+=Bp(Math.atan2(h,u)-this.fishHeading)*(1-Math.exp(-e*4))),this.fishPos.set(a,c,l);let d=this.fishMesh,f=d.userData.anim;d.position.copy(this.fishPos),d.rotation.set(t.jumpT>0?-Math.cos(Math.PI*(1-t.jumpT))*.9:0,this.fishHeading,t.jumpT>0?.5:0,"YXZ"),f.uSwim.value+=e*(t.mode==="rush"?16:t.jumpT>0?20:8),f.uAmp.value=t.mode==="rush"||t.jumpT>0?1:.55,f.uBend.value=t.jumpT>0?Math.sin(this.time*18)*.6:0;let p=Math.atan2(-(a-i.pos.x),-(l-i.pos.z));i.yaw+=Bp(p-i.yaw)*(1-Math.exp(-e*1.4));let _=Math.max(-.32,-Math.atan2(i.camera.position.y-.2,Math.max(t.D,2))+.04);if(i.pitch+=(_-i.pitch)*(1-Math.exp(-e*.8)),t.result)if(t.result==="landed")this._set("landing"),this.landT=0,this.landFrom=this.camera.worldToLocal(d.position.clone()),this.camera.add(d),d.position.copy(this.landFrom),this.fx.splash(a,l,18,1),this.fx.ring(a,l,.6),this.audio.plop(.8,4);else{let m=this.fish;this.audio.snap(),this.audio.chime("fail"),this.emit("toast",{text:t.reason,kind:"warn",dur:4.5}),this.emit("lost",{result:t.result,fish:m}),this._dropFish(),this.fight=null,t.result==="unhook"?(this.term.set(a,0,l),this._set("retrieve")):(this._set("ready"),this.term.copy(this.tackle.tip),this.termPrev.copy(this.term))}return s&&!t.slack}_holdPos(){let e=this._hold||(this._hold=new C),t=window.innerWidth||960,i=window.innerHeight||540,s=Math.tan(st.degToRad(this.camera.fov)/2),r=s*t/i,o=this.fish?this.fish.cm/100:.3,a=t<=700&&i>t,l=t>i&&i<560&&document.body.classList.contains("touch"),c=a?0:l?Math.min(300,t*.42)+24:Math.min(360,t*.45),h=a?Math.min(360,i*.45):0,u=(t-c)/t,d=(i-h)/i,f=Math.max(.55,o/(2*.78*r*u),o*.3/(2*.7*s*d)),p=(t-c)/2/t*2-1,_=1-(i-h)/2/i*2;return e.set(p*f*r,_*f*s-.06,-f),e}_updateLanding(e){this.landT+=e/1.1;let t=Math.min(1,this.landT),i=this.fishMesh,s=t*t*(3-2*t);i.position.lerpVectors(this.landFrom,this._holdPos(),s),i.position.y+=Math.sin(Math.PI*t)*.5,i.rotation.set(0,Math.PI/2,.2*(1-s));let r=i.userData.anim;r.uSwim.value+=e*18,r.uAmp.value=1,t>=1&&(this.fight=null,this.decided=!1,this.result=null,this._set("caught"),this.audio.chime("catch"),this.emit("landed",{fish:this.fish,...this.preview(this.fish)}))}_updateCaught(e){let t=this.fishMesh;if(this.player.pitch+=(-.06-this.player.pitch)*(1-Math.exp(-e*2)),!t)return;let i=t.userData.anim,s=Math.max(0,Math.sin(this.time*.9))**8;if(i.uSwim.value+=e*(6+s*20),i.uAmp.value=.15+s*.9,i.uBend.value=Math.sin(this.time*.7)*.15,!this.releaseAnim){let o=this._holdPos();t.position.set(o.x,o.y+Math.sin(this.time*1.4)*.01,o.z),t.rotation.set(.05,Math.PI/2+Math.sin(this.time*.6)*.15,.08);return}let r=this.releaseAnim;if(r.t+=e,r.keep?(t.position.y-=e*1.4,t.rotation.z+=e*1.5):(t.position.z-=e*1.6,t.position.y-=e*1.1,i.uAmp.value=1),r.t>.7){if(!r.keep){let o=this.camera.localToWorld(t.position.clone()),a=this._v.set(-Math.sin(this.player.yaw),0,-Math.cos(this.player.yaw)),l=this.player.pos.x+a.x*2.5,c=this.player.pos.z+a.z*2.5;this.fx.splash(l,c,12,.7),this.fx.ring(l,c,.5),this.audio.plop(.5,3)}this._dropFish(),this.releaseAnim=null,this.fish=null,this._set("ready"),this.term.copy(this.tackle.tip),this.termPrev.copy(this.term)}}_drawLine(){let e=this.tackle,t=this.state,i=this.term,s=e.tip;if(t==="fight"||t==="landing"){let o=t==="fight"?this.fishPos:this.fishMesh.getWorldPosition(this._v),a=this.fight,l=a?a.slack:0;if(o.y<0&&t==="fight"){let c=Math.hypot(o.x-s.x,o.z-s.z),h=Math.min(.35,-o.y*.9/Math.max(c,1)),u=new C(o.x+(s.x-o.x)*h,.004,o.z+(s.z-o.z)*h);e.updateLine(o,l>0?Math.min(2.2,.3+l*.8):.02,u)}else e.updateLine(o,0,null);return}if((t==="waiting"||t==="retrieve")&&(this.baitId==="cuillere"||this.gear.fond)&&i.y<-.05){let o=Math.hypot(i.x-s.x,i.z-s.z),a=Math.min(.5,-i.y*1.2/Math.max(o,1)),l=new C(i.x+(s.x-i.x)*a,.004,i.z+(s.z-i.z)*a);e.updateLine(i,this.gear.fond?.01:.05,l);return}let r=0;t==="waiting"&&(r=Math.hypot(i.x-s.x,i.z-s.z)*(this.holding?.02:.09)),t==="flying"&&(r=.3),e.updateLine(this.state==="caught"?s:i,r,null)}_placeTerminal(e){let t=this.tackle,i=this.state,s=this.term,r=i==="fight"||i==="landing"||i==="caught"||i==="off";if(t.float.visible=t.lure.visible=t.fly.visible=t.bomb.visible=!1,r||!t.visible)return;let o=t.terminal;if(!o)return;o.visible=!0,o.position.copy(s),o.rotation.set(0,0,0);let a=this.camera.position.distanceTo(s),l=Math.min(3.6,1+Math.max(0,a-4)*.1);if(o===t.float){let c=s.y,h=t.floatSize;if(o.scale.setScalar(1.5*l*h),i==="waiting"){let u=l*h,d=this.gear.balance||{state:"moyen",nibble:.7},f={parfait:-.042,moyen:-.006,sous:.004,coule:0}[d.state];c=(.008*Math.sin(this.time*1.7)+f)*u;let p=d.state==="sous"?1.3:0,_=this.plan;if(_&&_.phase==="nibble"&&(c-=.035*u*d.nibble*Math.sin((.35-_.t)/.35*Math.PI)),_&&_.phase==="run"&&(c-=.03*u,p=Math.max(p*.5,.35+Math.sin(this.time*9)*.08)),_&&_.phase==="take"){let m=Math.min(1,(_.window-_.t)/(d.state==="sous"?.6:.25));c-=.22*u*m,p*=1-m,s.x+=Math.sin(this.time*3)*e*.15}d.state==="coule"&&(c=-Math.min(.6,this.sinkT*.22)*u-.04*u),o.rotation.z=Math.sin(this.time*1.1)*.06+p,o.position.y=c}else i!=="flying"&&(o.rotation.z=st.clamp(this.termVel.x*.2,-.6,.6));t.floatBase.value=o.position.y,o.material.emissiveIntensity=.55/Math.max(this.exposure,.2)}else if(o===t.lure)t.blade.rotation.z+=e*(i==="waiting"&&this.holding?30:i==="flying"?20:2),o.rotation.y=this.player.yaw;else if(o===t.fly){o.scale.setScalar(1.7*l),i==="waiting"&&(o.position.y=this.plan&&this.plan.phase==="take"?-.08:.004),o.children[1].material.emissiveIntensity=.3/Math.max(this.exposure,.2);let c=t.bomb;c.visible=!0;let h=this.player.pos,u=h.x-s.x,d=h.z-s.z,f=Math.max(.01,Math.hypot(u,d)),p=i==="flying"?.25:Math.min(1.5,f*.4);c.position.set(s.x+u/f*p,i==="flying"?s.y+.05:.002,s.z+d/f*p),c.scale.setScalar(l*t.bombSize)}}};var Rt=n=>document.getElementById(n),xn=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Ly(n){let e=n.state,t=n.baitId,i=n.gear&&n.gear.fond,s=n.plan,r=e==="waiting"&&!!s&&s.phase==="take",o={text:"",touchText:"",ctl:[],act:null,reel:null,hot:r};return e==="off"?(o.ctl=[["rod","Sortir la canne"],["bag","Montage"],["journal","Carnet"]],o.touchText="Touche <b>Canne</b> pour p\xEAcher"):e==="ready"?(o.ctl=[["action","Lancer","maintenir"],["rod","Ranger la canne"],["bag","Montage"]],o.touchText="Maintiens <b>Lancer</b> : la jauge monte et descend",o.act="Lancer"):e==="charging"?(o.text="Rel\xE2che quand la jauge est en haut",o.ctl=[["action","Rel\xE2cher pour lancer"]],o.act="L\xE2cher !"):e==="flying"?o.act="Lancer":e==="waiting"?(i?o.text="Surveille le scion, le bout de la canne : ferre quand il plonge":t==="alevin"?o.text="Quand le flotteur part sur le c\xF4t\xE9, attends qu'il plonge, puis ferre":t==="cuillere"?o.text="Mouline doucement pour animer la cuill\xE8re, ferre quand \xE7a tape":t==="mouche"?o.text="Ferre d\xE8s que l'eau \xE9clate sur la mouche":o.text="Surveille le bouchon : ferre quand il coule",o.ctl=t==="cuillere"?[["action","Mouliner","maintenir"],["action","Ferrer","appuyer"],["reel","Ramener"]]:[["action","Ferrer"],["reel","Ramener"]],o.act=r?"Ferrer !":t==="cuillere"?"Mouliner":"Ferrer",o.reel="Ramener"):e==="fight"?(o.ctl=[["action","Mouliner","maintenir"],["lean","Pencher la canne"]],o.touchText="Maintiens <b>Mouliner</b> \xB7 pouce gauche (joystick) pour pencher la canne",o.act="Mouliner"):e==="retrieve"&&(o.text="On ram\xE8ne la ligne\u2026",o.act="\u2026"),o.touchText||(o.touchText=o.text),o}var kc=class{constructor(e){this.touch=e,this.act=Rt("actBtn"),this.reelBtn=Rt("reelBtn"),this.el={prompt:Rt("prompt"),power:Rt("power"),powerFill:Rt("powerFill"),fight:Rt("fightbox"),tfill:Rt("tfill"),fdist:Rt("fdist"),fmsg:Rt("fmsg"),fleft:Rt("fleft"),fright:Rt("fright"),sfill:Rt("sfill"),lean:Rt("leanDot"),toast:Rt("toast"),card:Rt("card"),lvl:Rt("lvlChip"),lvlFill:Rt("lvlFill"),lvlTxt:Rt("lvlTxt"),bait:Rt("baitChip"),journal:Rt("journal"),bag:Rt("bag"),jbody:Rt("jbody"),bbody:Rt("bbody"),tdrag:Rt("tdrag")},this.toastT=0,this.cardT=0}prompt(e,t,i){let s=Ly(i),r=Et.device,o="";if(r==="touch")o=s.touchText;else{let l=s.ctl.map(([c,h,u])=>{let d=Et.glyph(c);return d?`<span class="ctl${s.hot&&h.startsWith("Ferrer")?" hot":""}">${d}<b>${h}</b>${u?`<small>${u}</small>`:""}</span>`:""}).join("");o=(s.text?`<span class="ptx">${s.text}</span>`:"")+(l?`<span class="ctls">${l}</span>`:"")}o!==this._lastPrompt&&(this.el.prompt.innerHTML=o,this._lastPrompt=o),this.el.prompt.classList.toggle("show",!!o);let a=s.act||"Action";this.act&&a!==this._lastAct&&(this.act.textContent=a,this._lastAct=a),this.act&&this.act.classList.toggle("hot",s.hot),this.reelBtn&&this.reelBtn.classList.toggle("dim",!s.reel&&e!=="caught")}refresh(){this._lastPrompt=null,Et.refresh(document)}power(e){let t=e!==null;this.el.power.classList.toggle("show",t),t&&(this.el.powerFill.style.transform=`scaleY(${e.toFixed(3)})`)}fight(e,t){let i=!!e;if(this.el.fight.classList.toggle("show",i),!i)return;let s=Math.min(1.15,e.tension)/1.15;this.el.tfill.style.transform=`scaleX(${s.toFixed(3)})`,this.el.tfill.className=e.tension>.92?"red":e.tension>.72?"amber":"",this._slip!==e.slip&&(this._slip=e.slip,this.el.tdrag.style.left=(Math.min(1,e.slip/1.15)*100).toFixed(1)+"%"),this.el.tdrag.classList.toggle("on",!!e.slipping),this.el.fdist.textContent=Math.max(0,e.D).toFixed(1).replace(".",",")+" m",this.el.sfill.style.transform=`scaleX(${e.stam.toFixed(3)})`;let r="";e.slack>0?r="Fil mou ! Mouline vite":e.slipping&&e.slip>1?r="Frein trop serr\xE9 : le fil va casser !":e.jumpT>0?r="Il saute ! Ne mouline pas":e.tension>.92?r="Trop tendu : rel\xE2che !":Math.abs(e.side)>.45?r=e.side<0?"Il tire \xE0 gauche : penche \xE0 droite":"Il tire \xE0 droite : penche \xE0 gauche":e.mode==="rush"?r="Il part en fl\xE8che !":r="Mouline !",r!==this._lastMsg&&(this.el.fmsg.textContent=r,this._lastMsg=r),this.el.fleft.classList.toggle("on",e.side<-.45),this.el.fright.classList.toggle("on",e.side>.45),this.el.fight.classList.toggle("good",e.counter>.4),this.el.lean.style.transform=`translateX(${(t*46).toFixed(1)}px)`}toast(e,t="info",i=2.6,s=!1){let r=this.el.toast;s?r.innerHTML=e:r.textContent=e,r.className="show "+t,this.toastT=i}tick(e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&(this.el.toast.className="")),this.cardT>0&&(this.cardT-=e,this.cardT<=0&&this.hideCard())}level(e){let t=e,i=t.xpNext,s=i?(t.d.xp-t.xpLevelStart)/(i-t.xpLevelStart):1;this.el.lvlTxt.textContent=`Niv. ${t.level}`,this.el.lvlFill.style.transform=`scaleX(${Math.max(0,Math.min(1,s)).toFixed(3)})`,this.el.lvl.title=i?`${t.d.xp} / ${i} XP`:`${t.d.xp} XP`}bait(e,t){this.el.bait.textContent=Rp(e)+(e.mode==="flotteur"&&e.bait==="alevin"?` \xB7 ${t} vif${t>1?"s":""}`:"")}showCard(e,t){let i=this.el.card,s=e.sp,r=s.legendary?"L\xE9gendaire !":t.newSpecies?"Nouvelle esp\xE8ce !":t.record?"Nouveau record !":"";i.innerHTML=`
      ${r?`<div class="cbadge">${r}</div>`:""}
      <h3>${xn(s.name)}</h3>
      <p class="latin">${xn(s.latin)}</p>
      <div class="cstats"><div><b>${Tu(e.kg)}</b><span>poids</span></div><div><b>${Eu(e.cm)}</b><span>longueur</span></div></div>
      <p class="cdesc">${xn(s.desc)}</p>
      <div class="cact">
        <button id="keepBtn">Garder ${Ce("keep")}</button>
        <button id="relBtn" class="primary">Rel\xE2cher ${Ce("release")}</button>
      </div>
      <p class="chint">Rel\xE2cher rapporte 25 % d'XP en plus.</p>
      <div class="cres" id="cres"></div>`,i.classList.add("show"),this.cardT=0}cardResult(e){let t=Rt("cres");if(!t)return;let i=[`<b>+${e.xp} XP</b>${e.keep?" \xB7 gard\xE9 dans ta bourriche":" \xB7 rel\xE2ch\xE9, merci pour lui !"}`];e.levelUp&&i.push(`<b>Niveau ${e.levelUp} !</b>`),e.vif&&i.push(`Mis dans ton seau \xE0 vifs (${e.vifs})`),e.vifGift&&i.push("Cadeau : <b>6 alevins</b> pour p\xEAcher au vif !");for(let s of e.unlocked.slice(0,4))i.push(`D\xE9bloqu\xE9 : <b>${xn(s)}</b>${Et.device==="touch"?"":` (atelier : ${Ce("bag")})`}`);e.unlocked.length>4&&i.push(`\u2026 et ${e.unlocked.length-4} autre${e.unlocked.length>5?"s":""} dans l'atelier`);for(let s of e.done)i.push(`D\xE9fi r\xE9ussi : <b>${xn(s.name)}</b> (+${s.xp} XP)`);t.innerHTML=i.map(s=>`<p>${s}</p>`).join(""),this.el.card.classList.add("decided"),this.cardT=3.2+e.done.length*.8+Math.min(5,e.unlocked.length)*.8+(e.vif||e.vifGift?.8:0)}hideCard(){this.el.card.classList.remove("show","decided"),this.cardT=0}renderJournal(e){let t=e,i=t.d,s=Bn.map(a=>{let l=i.journal[a.id],c=a.look,h=`background:linear-gradient(180deg,${c.back},${c.side} 55%,${c.belly})`;return l?`<div class="jcard"><div class="sw" style="${h}"></div><div><h4>${xn(a.name)} <span class="n">\xD7${l.n}</span></h4>
        <p class="latin">${xn(a.latin)}</p>
        <p>Record : <b>${Tu(l.kg)}</b> \xB7 ${Eu(l.cm)}</p></div></div>`:`<div class="jcard unknown"><div class="sw"></div><div><h4>${a.legendary?"L\xE9gende ?":"Esp\xE8ce inconnue"}</h4>
          <p class="hint">${xn(Fy(a))}</p></div></div>`}).join(""),r=Wo.map(a=>`<li class="${i.challenges[a.id]?"ok":""}"><span class="tick" aria-hidden="true"></span><b>${xn(a.name)}</b> ${xn(a.desc)} <span class="xp">+${a.xp} XP</span></li>`).join(""),o=t.xpNext;this.el.jbody.innerHTML=`
      <p class="jstats">Niveau <b>${t.level}</b> \xB7 ${i.xp}${o?" / "+o:""} XP \xB7 ${i.catches} prise${i.catches>1?"s":""} \xB7 ${i.released} rel\xE2ch\xE9${i.released>1?"s":""} \xB7 ${i.kept} gard\xE9${i.kept>1?"s":""}</p>
      <div class="jgrid">${s}</div>
      <h3>D\xE9fis</h3><ul class="jch">${r}</ul>`}open(e,t){let i=e==="journal"?this.el.journal:this.el.bag;i.hidden=!t}isOpen(e){return!(e==="journal"?this.el.journal:this.el.bag).hidden}},Dy={ver:"au ver",cuillere:"\xE0 la cuill\xE8re",mouche:"\xE0 la mouche",alevin:"au vif",asticot:"aux asticots",mais:"au ma\xEFs",bouillette:"\xE0 la bouillette"};function Fy(n){let e=Object.entries(n.baits).sort((r,o)=>o[1]-r[1])[0][0];if(n.id==="reine")return"On parle d'une ombre \xE9norme qui fouille la vase la nuit\u2026 et qui ne regarde que les bouillettes.";if(n.legendary)return"Une rumeur parle d'un \xE9clat dor\xE9 au cr\xE9puscule, au-dessus des eaux profondes.";let t=n.depth[0]>=6?"au plus profond du lac":n.depth[0]>=4?"en eau profonde":n.depth[1]<=5?"pr\xE8s du bord":"\xE0 mi-profondeur",i=n.layer>=.98?", app\xE2t pos\xE9 au fond":n.layer>=.75?", app\xE2t pr\xE8s du fond":n.layer<=.35?", app\xE2t pr\xE8s de la surface":"",s=n.onlyNight?", seulement la nuit":n.night?", surtout la nuit":"";return`Indice : plut\xF4t ${t}${i}, ${Dy[e]}${s}.`}var Op="lac-peche-v1",Ny=12;function zp(){return{xp:0,journal:{},kept:0,released:0,catches:0,rig:{...tn},vifs:0,vifGift:!1,guideDone:!1,gift:!1,challenges:{},tuto:0,tutoDone:!1,log:[]}}var Bc=class{constructor(){this.d=zp();try{let e=localStorage.getItem(Op);if(e){let t=JSON.parse(e);if(Object.assign(this.d,t),!t.rig){let i=t.bait==="cuillere"?"cuillere":t.bait==="mouche"?"mouche":"perche";this.d.rig=Xo(i,this.level,this.d.gift)||{...tn},t.rod==="carbone"&&this.level>=4&&(this.d.rig.rod="carbone")}}}catch{}this.d.rig=Us(this.d.rig,this.level,this.d.gift),this._vifGift()}save(){try{localStorage.setItem(Op,JSON.stringify(this.d))}catch{}}get level(){return Ep(this.d.xp)}get xpLevelStart(){return Vo[this.level-1]}get xpNext(){return Vo[this.level]??null}has(e,t){return Wt(e,t,this.level,this.d.gift)}_vifGift(){return!this.d.vifGift&&this.has("bait","alevin")?(this.d.vifGift=!0,this.d.vifs=Math.max(this.d.vifs,6),!0):!1}useVif(){return this.d.vifs<=0?!1:(this.d.vifs--,this.save(),!0)}setRig(e,t=!0){return this.d.rig=Us(e,this.level,this.d.gift),t&&this.save(),this.d.rig}addCatch(e,t,i){let s=this.d,r=e.sp,o=new Set(qo(this.level,s.gift)),a=this.level,l=s.journal[r.id]||(s.journal[r.id]={n:0,kg:0,cm:0}),c=l.n===0,h=!c&&e.kg>l.kg;l.n++,e.kg>l.kg&&(l.kg=e.kg,l.cm=e.cm),s.catches++,t?s.kept++:s.released++;let u=r.xp*(.6+.8*(e.kg-r.min)/(r.max-r.min));c&&(u*=1.5),h&&(u*=1.3),t||(u*=1.25),u=Math.max(1,Math.round(u)),s.xp+=u;let d=!1;t&&(r.id==="gardon"||r.id==="perche")&&e.kg<=.2&&this.has("bait","alevin")&&s.vifs<Ny&&(s.vifs++,d=!0);let f=[],p=g=>{if(!s.challenges[g]){s.challenges[g]=!0;let y=Wo.find(w=>w.id===g);s.xp+=y.xp,f.push(y)}};p("first"),e.kg>=1&&p("kilo"),r.id==="brochet"&&i.bait==="cuillere"&&p("pike_spoon"),r.id==="brochet"&&i.bait==="alevin"&&p("pike_live"),(r.id==="truite"||r.id==="doree")&&i.bait==="mouche"&&p("trout_fly"),i.sunY<-.01&&p("dusk"),s.released>=5&&p("release5"),["gardon","perche","truite","brochet","omble"].every(g=>s.journal[g])&&p("all"),r.id==="doree"&&p("legend"),(r.id==="carpe"||r.id==="tanche"||r.id==="reine")&&i.mode==="fond"&&p("fond"),e.kg>=5&&p("heavy"),r.id==="lotte"&&p("night"),r.id==="cristivomer"&&p("deep"),Bn.filter(g=>!g.legendary).every(g=>s.journal[g.id])&&p("all2"),r.id==="reine"&&p("queen"),s.log.unshift({id:r.id,kg:+e.kg.toFixed(3),cm:Math.round(e.cm),kept:t}),s.log.length=Math.min(s.log.length,12);let _=qo(this.level,s.gift).filter(g=>!o.has(g)),m=this._vifGift();return this.save(),{xp:u,newSpecies:c,record:h,done:f,levelUp:this.level>a?this.level:0,unlocked:_,vif:d,vifGift:m,vifs:s.vifs}}finishGuide(){let e=this.d,t=!e.guideDone,i=new Set(qo(this.level,e.gift)),s=this.level;e.guideDone=!0;let r=null;e.challenges.rig||(e.challenges.rig=!0,r=Wo.find(l=>l.id==="rig"),e.xp+=r.xp);let o=qo(this.level,e.gift).filter(l=>!i.has(l)),a=this._vifGift();return this.save(),{first:t,challenge:r,levelUp:this.level>s?this.level:0,unlocked:o,vifGift:a}}speciesList(){return Bn.map(e=>({sp:e,j:this.d.journal[e.id]||null}))}reset(){this.d=zp(),this.save()}};var sn=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Uy=new Set(["line","float","hook","spoon","bombette","plomb","lead","depth","drag"]),Hp={ver:"tous poissons",asticot:"gardon, chevesne",mais:"carpe, tanche",bouillette:"grosses carpes",alevin:"brochet"},Jo=n=>(n<2?Math.round(n*100)/100:Math.round(n*10)/10).toString().replace(".",",")+" g",ps=n=>Math.max(0,Math.min(100,n*100)).toFixed(1)+"%",nn=[{id:"intro",title:"Monter sa canne",text:"Monter une canne, c'est assembler les pi\xE8ces dans l'ordre : la canne, le moulinet, le fil qu'on passe dans les anneaux, puis le flotteur, les plombs, le bas de ligne, l'hame\xE7on et l'app\xE2t. Ensuite on r\xE8gle la profondeur et le frein. On le fait ensemble, pi\xE8ce par pi\xE8ce, et le sch\xE9ma montre chaque \xE9tape.",btn:"Commencer"},{id:"rod",sec:"rod",title:"La canne",text:"Choisis ta canne. Regarde sa <b>puissance</b> (par exemple 2\u201312 g) : c'est le poids qu'elle lance bien. Trop l\xE9ger, elle ne se plie pas et lance court. Trop lourd, elle peut casser. Pour p\xEAcher au flotteur, la canne bambou est parfaite.",ok:n=>n.g.touched.rod,okText:n=>`${n.rod.name} : elle lance bien de ${n.rod.cw[0]} \xE0 ${n.rod.cw[1]} g. Retiens ces chiffres, on va peser le montage.`},{id:"reel",sec:"reel",title:"Le moulinet",text:"Fixe le moulinet sous la canne. Son chiffre (1000, 2500, 4000) est sa taille : plus il est gros, plus il contient de fil et plus son <b>frein</b> peut serrer fort. Un 2500 va bien avec une canne l\xE9g\xE8re.",ok:n=>n.g.touched.reel,okText:n=>`${n.reel.name} fix\xE9 : son frein serre jusqu'\xE0 ${n.reel.maxDrag} kg.`},{id:"line",sec:"line",title:"Le fil",text:"Remplis la bobine avec le <b>corps de ligne</b>. Plus le fil est \xE9pais, plus il est solide, mais plus les poissons le voient et moins tu lances loin. Pour d\xE9buter, 0,18 mm (3,6 kg) est un bon choix.",ok:n=>n.g.touched.line,okText:n=>`${li(n.rig.line)} : il tient ${gi(n.mainKg)}. Ta bobine en contient environ ${n.capacity} m.`},{id:"thread",title:"Passer le fil dans les anneaux",text:"Passe le fil dans les anneaux, du plus gros (pr\xE8s du moulinet) au plus petit (le scion, au bout). <b>Touche les anneaux dans l'ordre</b>, sur le sch\xE9ma ou ci-dessous : du plus gros au plus petit.",ok:n=>n.g.threaded>=5,okText:()=>"Le fil passe dans tous les anneaux jusqu'au scion. Un anneau oubli\xE9 et le fil frotte, s'use et casse."},{id:"float",sec:"float",title:"Le flotteur",text:"Enfile le flotteur sur le fil. Son poids en grammes est sa <b>portance</b> : le poids de plomb qu'il peut porter. Petit flotteur : plus sensible. Gros flotteur : plus stable, il porte plus loin et il est obligatoire pour un vif. Prends un 2 g.",ok:n=>n.g.touched.float,okText:n=>`Flotteur de ${n.rig.float} g : il peut porter environ ${n.rig.float} g de plomb.`},{id:"lead",sec:"lead",title:"La plomb\xE9e",text:"Pince les plombs sous le flotteur. C'est le plus important pour bien <b>g\xE9rer le poids</b> : vise 85 \xE0 100 % de sa portance, pour que seule l'antenne d\xE9passe de l'eau. Pas assez : il se couche et les touches se voient mal. Trop : il coule. Regarde le flotteur sur le sch\xE9ma.",ok:(n,e)=>e.balance&&e.balance.state==="parfait",hint:n=>({sous:"Il est couch\xE9 : ajoute du plomb.",moyen:"Il d\xE9passe encore trop : un peu plus de plomb.",coule:"Trop de plomb : il coule ! Enl\xE8ves-en un peu."})[n.balance.state],okText:n=>`${Jo(n.rig.lead)} pour un flotteur de ${n.rig.float} g : seule l'antenne d\xE9passe. La moindre touche le fera bouger.`},{id:"term",sec:"leader",also:["hook"],title:"Bas de ligne et hame\xE7on",text:"Attache le <b>bas de ligne</b> : un fil un peu plus fin au bout de la ligne. Il est plus discret, et si tu accroches le fond, tu ne perds que lui. Puis choisis l'<b>hame\xE7on</b> : plus le num\xE9ro est grand, plus il est petit. N\xB016 pour les gardons, n\xB012 pour les perches, n\xB04 pour les vifs.",ok:n=>n.rig.leader!=="aucun"&&n.g.touched.hook,hint:(n,e)=>e.rig.leader==="aucun"?"Choisis un bas de ligne.":"Choisis un hame\xE7on.",okText:n=>`Bas de ligne ${n.rig.leader==="acier"?"en acier":"fluoro de "+li(n.leaderD)}, hame\xE7on n\xB0${n.rig.hook}.`},{id:"bait",sec:"bait",title:"L'app\xE2t",text:"Accroche l'app\xE2t sur l'hame\xE7on. Le ver pla\xEEt \xE0 presque tous les poissons. L'alevin, un petit poisson vivant, attire les brochets. Il se d\xE9bloque au niveau 2.",ok:n=>n.g.touched.bait,okText:n=>n.rig.bait==="alevin"?"Vif piqu\xE9 par la l\xE8vre : il reste vivant et nage sous le flotteur.":"Ver bien piqu\xE9 : la pointe de l'hame\xE7on d\xE9passe un peu pour bien ferrer."},{id:"depth",sec:"depth",title:"La profondeur",text:"R\xE8gle la <b>profondeur</b> : la distance entre le flotteur et l'hame\xE7on. Au bout du ponton, il y a environ 4 \xE0 6 m d'eau. R\xE8gle entre 2,5 et 3,5 m pour p\xEAcher entre deux eaux, l\xE0 o\xF9 chassent les perches. Apr\xE8s chaque lancer, la sonde t'indique le fond.",ok:n=>n.rig.depth>=2.45&&n.rig.depth<=3.55,hint:(n,e)=>e.rig.depth<2.45?"Un peu plus profond.":"Un peu moins profond.",okText:n=>`Ton app\xE2t p\xEAchera \xE0 ${Kt(n.rig.depth)} m sous la surface.`},{id:"drag",sec:"drag",title:"Le frein",text:"R\xE8gle le <b>frein</b> du moulinet : quand un poisson tire fort, il laisse filer du fil avant que le fil casse. La r\xE8gle : environ <b>un tiers</b> de la solidit\xE9 du maillon le plus faible. Trop serr\xE9 : le fil casse. Trop desserr\xE9 : tu ne ram\xE8nes jamais le poisson.",ok:(n,e)=>e.dragRatio>=.245&&e.dragRatio<=.405,hint:n=>n.dragRatio<.245?`Serre un peu (vise ${Kt(n.strength/3)} kg).`:`Desserre un peu (vise ${Kt(n.strength/3)} kg).`,okText:n=>`Frein \xE0 ${gi(n.rig.drag)} : il glisse bien avant les ${gi(n.strength)} qui cassent le fil. En combat, le trait blanc de la jauge de tension montre ce r\xE9glage.`},{id:"end",title:"Ta canne est mont\xE9e !",text:"Bravo ! Regarde les conseils du moniteur : tout est au vert. Reviens ici quand tu veux pour changer de montage selon le poisson que tu cherches. Les montages tout pr\xEAts t'aident aussi. Ferme l'atelier et va p\xEAcher !",btn:"Terminer"}],Vi=Object.fromEntries(nn.map((n,e)=>[n.id,e])),Or=520,Hn=250,We=112,pt=330,Oc=28*Math.PI/180,Gp=[46,104],Nu=[[.3,6.5],[.46,5],[.6,4],[.73,3.2],[.86,2.6]],ky={bambou:3,lancer:2.4,carbone:3.6,feeder:3.6},By={bambou:"#b89a5a",lancer:"#45628c",carbone:"#26302c",feeder:"#2a5a3e"},Oy={r1000:.82,r2500:1,r4000:1.2,r6000:1.38};function Vp(n,e,t,i){let s=r=>r.toFixed(1);if(n==="asticot"){let r="";for(let[o,a,l]of[[-2,4,-20],[3,7,25],[-1,10,-8]])r+=`<ellipse cx="${s(e+o)}" cy="${s(t+i*.5+a)}" rx="4.6" ry="1.9" fill="#efe6cf" stroke="#b9ab88" stroke-width=".5" transform="rotate(${l} ${s(e+o)} ${s(t+i*.5+a)})"/>`;return r}return n==="mais"?`<circle cx="${s(e+1)}" cy="${s(t+i*.4)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/><circle cx="${s(e+2)}" cy="${s(t+i*.4+6)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/>`:n==="bouillette"?`<line x1="${s(e)}" y1="${s(t+i*1.5)}" x2="${s(e-3)}" y2="${s(t+i*1.5+6)}" stroke="#d8d4c8" stroke-width=".8"/><circle cx="${s(e-4)}" cy="${s(t+i*1.5+11)}" r="6" fill="#c9855a" stroke="#8a4f2e" stroke-width=".8"/><circle cx="${s(e-6)}" cy="${s(t+i*1.5+9)}" r="1.4" fill="#e4b28a"/>`:`<path d="M${s(e-1)} ${s(t+1)} c6 3 -5 6 1 9 s-5 6 2 9 s-6 3 -2 7" fill="none" stroke="#d98a96" stroke-width="3" stroke-linecap="round"/>`}function zy(n,e){let t=n.rig,i=F=>e.gi===null||e.gi>=Vi[F],s=F=>e.hl===F?" hl":"",r=58*ky[t.rod],o=Math.cos(Oc),a=-Math.sin(Oc),l=Math.sin(Oc),c=Math.cos(Oc),h=(F,N=0)=>[Gp[0]+o*r*F+l*N,Gp[1]+a*r*F+c*N],u=h(1),d=e.bottom,f=(Hn-10-We)/Math.max(5,d+1.4),p=F=>We+F*f,_=F=>Math.max(.8,d+(F-pt)*.006),m=.7+(t.line-.14)*7,g=[];g.push(`<defs>
    <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21606b"/><stop offset="1" stop-color="#0d282c"/></linearGradient>
    <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0.47" stop-color="#e0471f"/><stop offset="0.47" stop-color="#f0ece0"/></linearGradient>
  </defs>`),g.push(`<rect x="0" y="${We}" width="${Or}" height="${Hn-We}" fill="url(#wg)"/>`);let y=`M0 ${p(_(0)).toFixed(1)}`;for(let F=40;F<=Or;F+=40)y+=` L${F} ${(p(_(F))+Math.sin(F*.07)*2).toFixed(1)}`;g.push(`<path d="${y} L${Or} ${Hn} L0 ${Hn}Z" fill="#3a3122"/>`),g.push(`<g fill="#5d4530"><rect x="14" y="${We-4}" width="6" height="${Hn-We}"/><rect x="92" y="${We-4}" width="6" height="${Hn-We}"/></g>`),g.push(`<rect x="0" y="${We-12}" width="128" height="8" rx="1.5" fill="#7a5a3a"/>`);let w=By[t.rod],v=(F,N,B,X)=>{let H=h(F),q=h(N);return`<line x1="${H[0].toFixed(1)}" y1="${H[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${X}" stroke-width="${B}" stroke-linecap="round"/>`},S=v(0,.2,6.5,"#a8825a")+v(.2,.45,4.2,w)+v(.45,.75,3,w)+v(.75,1,1.9,w);if(t.rod==="bambou")for(let F=.3;F<1;F+=.14){let N=h(F,-2.6),B=h(F,2.6);S+=`<line x1="${N[0].toFixed(1)}" y1="${N[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="#7e6532" stroke-width="1.2"/>`}if(Nu.forEach(([F,N],B)=>{let X=h(F,N+2),H=e.gi===null||e.gi>Vi.thread||B<e.threaded,q=e.gi===Vi.thread&&B===e.threaded;S+=`<circle class="ring${q?" next":""}" cx="${X[0].toFixed(1)}" cy="${X[1].toFixed(1)}" r="${N}" fill="none" stroke="${H?"#d8d6cf":"#8c8f8a"}" stroke-width="1.4"/>`,e.gi===Vi.thread&&(S+=`<circle data-ring="${B}" cx="${X[0].toFixed(1)}" cy="${X[1].toFixed(1)}" r="15" fill="transparent" class="hit"/><text class="rn" x="${X[0].toFixed(1)}" y="${(X[1]+N+13).toFixed(1)}">${B+1}</text>`)}),g.push(`<g class="part${s("rod")}${s("rings")}">${S}</g>`),i("rod")){let F=h(.56,-9);g.push(`<text class="lbl" x="${F[0].toFixed(1)}" y="${F[1].toFixed(1)}" text-anchor="middle" transform="rotate(-28 ${F[0].toFixed(1)} ${F[1].toFixed(1)})">${sn(n.rod.short)} \xB7 ${n.rod.cw[0]}\u2013${n.rod.cw[1]} g</text>`)}let b=Oy[t.reel]||1,x=h(.12,17*b);if(i("reel")){let[F,N]=x,B=10*b,X=h(.12,2),H=`<line x1="${X[0].toFixed(1)}" y1="${X[1].toFixed(1)}" x2="${F.toFixed(1)}" y2="${N.toFixed(1)}" stroke="#3b3d3f" stroke-width="3"/>`;H+=`<circle cx="${F.toFixed(1)}" cy="${N.toFixed(1)}" r="${B.toFixed(1)}" fill="#2f3234" stroke="#9a9c98" stroke-width="1.2"/>`,i("line")&&(H+=`<circle cx="${F.toFixed(1)}" cy="${N.toFixed(1)}" r="${(B*.68).toFixed(1)}" fill="none" stroke="#e8e5d8" stroke-width="${(B*.38).toFixed(1)}" opacity=".85"/>`),H+=`<circle cx="${F.toFixed(1)}" cy="${N.toFixed(1)}" r="${(B*.28).toFixed(1)}" fill="#c9cbc6" class="knob${e.hl==="drag"?" hl":""}"/>`,H+=`<line x1="${(F+B).toFixed(1)}" y1="${N.toFixed(1)}" x2="${(F+B+6).toFixed(1)}" y2="${(N+8).toFixed(1)}" stroke="#9a9c98" stroke-width="2"/><circle cx="${(F+B+6).toFixed(1)}" cy="${(N+8).toFixed(1)}" r="2.6" fill="#6a4a2a"/>`,g.push(`<g class="part${s("reel")}${s("drag")}">${H}</g>`),g.push(`<text class="lbl sm" x="${(F-4).toFixed(1)}" y="${(N+B+15).toFixed(1)}" text-anchor="middle">${sn(n.reel.short)}</text>`)}let M=e.gi===null||e.gi>Vi.thread,L=[];if(i("thread")){L.push([x[0]+2,x[1]-10*b*.5]);let F=M?5:e.threaded;for(let N=0;N<F;N++){let[B,X]=Nu[N];L.push(h(B,X+2))}if(M)L.push(u);else if(F>0){let N=L[L.length-1];L.push([N[0]+4,N[1]+14])}}let R=`fill="none" stroke="#ecebe2" stroke-opacity=".9" stroke-width="${m.toFixed(2)}"`;L.length>1&&g.push(`<polyline class="part${s("line")}" points="${L.map(F=>F.map(N=>N.toFixed(1)).join(",")).join(" ")}" ${R}/>`),i("line")&&e.gi!==null&&e.gi<=Vi.line&&g.push(`<text class="lbl sm" x="${(x[0]+20).toFixed(1)}" y="${(x[1]+4).toFixed(1)}">Fil ${li(t.line)}</text>`);let I=[],U=[],O=[],D=t.leader==="acier"?'stroke="#a7b0b5" stroke-width="1.7" stroke-dasharray="3 1.6"':t.leader==="fluoro"?`stroke="#a8e6ff" stroke-width="${Math.max(.6,m*.8).toFixed(2)}"`:`stroke="#ecebe2" stroke-width="${m.toFixed(2)}"`;if(n.mode==="flotteur"&&M&&i("float")){let F=Math.cbrt(t.float/2),N=4.2*F,B=10*F,X=12*F,H=i("lead")?n.balance.state:"sous",q=We+B*.25,Q=0;H==="parfait"&&(q=We+B-1),H==="sous"&&(q=We-1.5,Q=74),H==="coule"&&(q=We+30+B);let ge=Q?[pt-B,q]:[pt,q-B-X],Ie=[(u[0]+ge[0])/2,Math.max(u[1],ge[1])+26];U.push(`<path class="part${s("line")}" d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} Q${Ie[0].toFixed(1)} ${Ie[1].toFixed(1)} ${ge[0].toFixed(1)} ${ge[1].toFixed(1)}" ${R}/>`);let K=(Be,qe)=>(1-Be)*(1-Be)*u[qe]+2*(1-Be)*Be*Ie[qe]+Be*Be*ge[qe];O.push(`<text class="lbl sm" x="${(K(.45,0)-6).toFixed(1)}" y="${(K(.45,1)+4).toFixed(1)}" text-anchor="end">Fil ${li(t.line)}</text>`);let te=_(pt),de=Math.min(t.depth,te),_e=Q?[pt+B*.9,q+2]:[pt,q+B+7*F],se=p(de),we=pt;if(i("lead")){let Be=`<line x1="${_e[0].toFixed(1)}" y1="${_e[1].toFixed(1)}" x2="${pt}" y2="${(Q?_e[1]+6:_e[1]).toFixed(1)}" ${R}/>`,qe=i("term"),Ze=qe?Math.max(16,(se-We)*.2):0,_t=Math.max(_e[1]+8,se-Ze);Be+=`<line x1="${pt}" y1="${(Q?_e[1]+6:_e[1]).toFixed(1)}" x2="${pt}" y2="${_t.toFixed(1)}" ${R}/>`,t.depth>te+.05&&qe?(we=pt+Math.min(60,(t.depth-te)*f),Be+=`<line x1="${pt}" y1="${_t.toFixed(1)}" x2="${pt}" y2="${(se-1).toFixed(1)}" ${D}/><line x1="${pt}" y1="${(se-1).toFixed(1)}" x2="${we.toFixed(1)}" y2="${(p(_(we))-1).toFixed(1)}" ${D}/>`):qe&&(Be+=`<line x1="${pt}" y1="${_t.toFixed(1)}" x2="${pt}" y2="${se.toFixed(1)}" ${D}/><circle cx="${pt}" cy="${_t.toFixed(1)}" r="1.8" fill="none" stroke="#cfcfcf" stroke-width="1"/>`);let Mt=Math.min(12,Math.round(t.lead/.25)),kt=We+(_t-We)*.62,gt="";for(let Je=0;Je<Mt;Je++)gt+=`<circle cx="${pt}" cy="${(kt+(Je-(Mt-1)/2)*5.2).toFixed(1)}" r="2.5" fill="#8d9296" stroke="#5c6064" stroke-width=".6"/>`;if(Be+=`<g class="part${s("lead")}">${gt}</g>`,I.push(Be),Mt&&O.push(`<text class="lbl sm" x="${pt+9}" y="${(kt+4).toFixed(1)}">Plombs ${Jo(t.lead)}</text>`),qe){let Je=t.depth>te+.05?p(_(we))-4:se,ht=[4,5.5,7,9][n.hookSize-1],Bt=`<path d="M${we.toFixed(1)} ${(Je-1).toFixed(1)} L${we.toFixed(1)} ${(Je+ht*.9).toFixed(1)} Q${we.toFixed(1)} ${(Je+ht*1.6).toFixed(1)} ${(we+ht*.6).toFixed(1)} ${(Je+ht*1.6).toFixed(1)} Q${(we+ht*1.15).toFixed(1)} ${(Je+ht*1.5).toFixed(1)} ${(we+ht*1.05).toFixed(1)} ${(Je+ht*.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;if(i("bait"))if(t.bait==="alevin"){let Nt=we+2,G=Je+ht*.9;Bt=`<g><ellipse cx="${(Nt+13).toFixed(1)}" cy="${G.toFixed(1)}" rx="12" ry="4.2" fill="#c3ccc9"/><path d="M${(Nt+24).toFixed(1)} ${G.toFixed(1)} l7 -5 v10z" fill="#9fa9a6"/><circle cx="${(Nt+4).toFixed(1)}" cy="${(G-1).toFixed(1)}" r="1.1" fill="#1a1a1a"/><path d="M${(Nt+8).toFixed(1)} ${(G-3.5).toFixed(1)} h12" stroke="#7d8a86" stroke-width="1"/></g>`+Bt}else Bt+=Vp(t.bait,we,Je,ht);I.push(`<g class="part${s("hook")}${s("bait")}">${Bt}</g>`);let ni=we+(t.bait==="alevin"&&i("bait")?40:14);O.push(`<text class="lbl sm" x="${ni.toFixed(1)}" y="${(Je+6).toFixed(1)}">Hame\xE7on n\xB0${t.hook}${i("bait")?" \xB7 "+Ns[t.bait].toLowerCase():""}</text>`),t.leader!=="aucun"&&O.push(`<text class="lbl sm" x="${pt-8}" y="${(_t+10).toFixed(1)}" text-anchor="end">${t.leader==="acier"?"Acier":"Fluoro"}</text>`)}if(i("depth")){let Je=pt-34;O.push(`<g class="part${s("depth")}"><line x1="${Je}" y1="${We+2}" x2="${Je}" y2="${se.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${Je-4}" y1="${We+2}" x2="${Je+4}" y2="${We+2}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${Je-4}" y1="${se.toFixed(1)}" x2="${Je+4}" y2="${se.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/>
          <text class="lbl dep" x="${Je-6}" y="${((We+se)/2+5).toFixed(1)}" text-anchor="end">${Kt(t.depth)} m</text></g>`)}}let at=`<g class="part${s("float")}" transform="translate(${pt} ${q.toFixed(1)}) rotate(${Q})">
      <line x1="0" y1="${B.toFixed(1)}" x2="0" y2="${(B+7*F).toFixed(1)}" stroke="#222" stroke-width="1.3"/>
      <rect x="-0.9" y="${(-B-X).toFixed(1)}" width="1.8" height="${X.toFixed(1)}" fill="#ff7a1a"/>
      <ellipse cx="0" cy="0" rx="${N.toFixed(1)}" ry="${B.toFixed(1)}" fill="url(#fg)" stroke="#5a2a18" stroke-width=".6"/></g>`;H==="coule"?I.push(at):U.push(at);let Le={parfait:["ok","Bien \xE9quilibr\xE9"],moyen:["warn","D\xE9passe trop"],sous:["warn","Couch\xE9 : pas assez de plomb"],coule:["bad","Il coule : trop de plomb !"]}[H];O.push(`<text class="lbl" x="${pt+14}" y="${We-30}">Flotteur ${t.float} g</text>`),i("lead")&&O.push(`<text class="lbl st ${Le[0]}" x="${pt+14}" y="${We-14}">${Le[1]}</text>`)}else if(n.mode==="leurre"&&M){let F=[.8,1,1.25][t.spoon-1],N=pt-30,B=pt+70,X=p(Math.min(1.6,_(pt)-.4));U.push(`<path d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} Q${((u[0]+N)/2).toFixed(1)} ${(We-6).toFixed(1)} ${N} ${We}" ${R}/>`);let H=B-26,q=We+(X-We)*(H-N)/(B-N);I.push(`<line x1="${N}" y1="${We}" x2="${H.toFixed(1)}" y2="${q.toFixed(1)}" ${R}/><line x1="${H.toFixed(1)}" y1="${q.toFixed(1)}" x2="${B-8}" y2="${(X-1).toFixed(1)}" ${D}/>`),I.push(`<g class="part${s("spoon")}" transform="translate(${B} ${X.toFixed(1)}) rotate(14) scale(${F})">
      <ellipse cx="2" cy="-3" rx="7.5" ry="4.2" fill="#dcd9cf" stroke="#9a978f" stroke-width=".7"/>
      <rect x="-8" y="-1.6" width="16" height="3.2" rx="1.5" fill="#9b1d14"/>
      <path d="M8 0 l5 0 M13 0 q4 0 4 4 M13 0 q4 0 4 -4 M13 0 q1 5 -2 6" stroke="#cfcfc9" stroke-width="1" fill="none"/></g>`),O.push(`<text class="lbl" x="${B+22}" y="${(X+4).toFixed(1)}">Cuill\xE8re n\xB0${t.spoon} \xB7 ${Ur[t.spoon-1].g} g</text>`),O.push(`<text class="lbl sm" x="${(B-6).toFixed(1)}" y="${(X+26).toFixed(1)}">\u2190 mouline doucement</text>`),O.push(`<text class="lbl sm" x="${((u[0]+N)/2).toFixed(1)}" y="${(We-16).toFixed(1)}">Fil ${li(t.line)}</text>`)}else if(n.mode==="bombette"&&M){let F=6*Math.cbrt(t.bombette/10),N=pt-20,B=pt+150;U.push(`<path d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} Q${((u[0]+N)/2).toFixed(1)} ${(We-8).toFixed(1)} ${(N-F).toFixed(1)} ${We-1}" ${R}/>`),U.push(`<path d="M${(N+F).toFixed(1)} ${We-.5} q40 -3 75 0 t${(B-N-F-75).toFixed(1)} 0" fill="none" ${D}/>`),U.push(`<g class="part${s("bombette")}"><circle cx="${N}" cy="${We}" r="${F.toFixed(1)}" fill="rgba(225,240,236,.28)" stroke="#e8f2ee" stroke-width="1"/><path d="M${(N-F).toFixed(1)} ${We} a${F.toFixed(1)} ${F.toFixed(1)} 0 0 0 ${(2*F).toFixed(1)} 0z" fill="rgba(90,160,180,.6)"/></g>`),U.push(`<g transform="translate(${B} ${We-2})"><ellipse cx="0" cy="0" rx="4.5" ry="1.8" fill="#5a3d22"/><path d="M-1 -1 l-2 -8 M1 -1 l2 -8" stroke="#f3f0e6" stroke-width="1.6"/><path d="M-4 0 h8" stroke="#a07a4a" stroke-width="1"/></g>`),O.push(`<text class="lbl" x="${N-10}" y="${We-22}" text-anchor="middle">Bombette ${t.bombette} g</text>`),O.push(`<text class="lbl sm" x="${(N+B)/2}" y="${We+18}" text-anchor="middle">bas de ligne ~1,5 m</text>`),O.push(`<text class="lbl" x="${B}" y="${We-16}" text-anchor="middle">Mouche</text>`)}else if(n.mode==="fond"&&M){let F=pt-40,N=pt+60,B=p(_(N))-5;U.push(`<path class="part${s("line")}" d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} Q${((u[0]+F)/2).toFixed(1)} ${(We-4).toFixed(1)} ${F} ${We}" ${R}/>`),I.push(`<line x1="${F}" y1="${We}" x2="${N-3}" y2="${(B-5).toFixed(1)}" ${R}/>`);let X=Math.cbrt(t.plomb/20);I.push(`<g class="part${s("plomb")}" transform="translate(${N} ${B.toFixed(1)}) scale(${X.toFixed(2)})"><path d="M0 -9 C5 -9 7 2 6 4 C5 7 -5 7 -6 4 C-7 2 -5 -9 0 -9z" fill="#8d9296" stroke="#5c6064" stroke-width=".8"/><circle cx="0" cy="-10" r="1.6" fill="none" stroke="#cfcfcf" stroke-width="1"/></g>`);let H=N+46,q=p(_(H))-12;I.push(`<path d="M${N+3} ${(B-2).toFixed(1)} Q${N+24} ${(B+3).toFixed(1)} ${H} ${q.toFixed(1)}" fill="none" ${D}/>`);let Q=[4,5.5,7,9][n.hookSize-1],ge=`<path d="M${H} ${(q-1).toFixed(1)} L${H} ${(q+Q*.9).toFixed(1)} Q${H} ${(q+Q*1.6).toFixed(1)} ${(H+Q*.6).toFixed(1)} ${(q+Q*1.6).toFixed(1)} Q${(H+Q*1.15).toFixed(1)} ${(q+Q*1.5).toFixed(1)} ${(H+Q*1.05).toFixed(1)} ${(q+Q*.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;I.push(`<g class="part${s("hook")}${s("bait")}">${Vp(t.bait,H,q,Q)}${ge}</g>`),O.push(`<text class="lbl" x="${N}" y="${(B-18).toFixed(1)}" text-anchor="middle">Plomb ${t.plomb} g</text>`),O.push(`<text class="lbl sm" x="${H+14}" y="${(q+26).toFixed(1)}" text-anchor="end">Hame\xE7on n\xB0${t.hook} \xB7 ${Ns[t.bait].toLowerCase()}</text>`),O.push(`<text class="lbl sm" x="${((u[0]+F)/2).toFixed(1)}" y="${(We-14).toFixed(1)}">Fil ${li(t.line)}</text>`),O.push(`<g class="part${s("rod")}"><circle cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="7" fill="none" stroke="#ffc65c" stroke-width="1.3" stroke-dasharray="3 2"/><text class="lbl sm" x="${(u[0]+10).toFixed(1)}" y="${(u[1]+4).toFixed(1)}">Scion : surveille-le !</text></g>`)}else M&&U.push(`<line x1="${u[0].toFixed(1)}" y1="${u[1].toFixed(1)}" x2="${(u[0]+6).toFixed(1)}" y2="${(u[1]+26).toFixed(1)}" ${R}/>`);return g.push(I.join("")),g.push(`<rect x="0" y="${We}" width="${Or}" height="${Hn-We}" fill="rgba(28,86,98,.38)"/>`),g.push(`<line x1="0" y1="${We}" x2="${Or}" y2="${We}" stroke="#a9d8dd" stroke-opacity=".6" stroke-width="1.2"/>`),g.push(U.join("")),g.push(O.join("")),g.push(`<text class="lbl sm" x="8" y="${Hn-8}">Fond \u2248 ${Kt(d)} m${e.sonde?" (ton dernier lancer)":" (bout du ponton)"}</text>`),`<svg viewBox="0 0 ${Or} ${Hn}" role="img" aria-label="Sch\xE9ma du montage">${g.join("")}</svg>`}var zc=class{constructor({root:e,title:t,fishing:i,progress:s,isTouch:r,onEvent:o}){Object.assign(this,{root:e,title:t,fishing:i,progress:s,isTouch:r,onEvent:o||(()=>{})}),this.rig={...s.d.rig},this.g=null,this.note="",e.addEventListener("click",a=>this._click(a)),e.addEventListener("input",a=>this._input(a)),e.addEventListener("change",a=>this._change(a))}get level(){return this.progress.level}has(e,t){return Wt(e,t,this.level,this.progress.d.gift)}lockTxt(e,t,i){return e==="spoon"&&t===1&&!this.progress.d.gift&&this.level<2?"Tuto ou niv. 2":`Niv. ${i}`}analysis(){return kr(this.rig,{vifs:this.progress.d.vifs})}render(){this.g||(this.rig={...this.fishing.rig});let e=this.fishing.busy;this.title.textContent="Atelier de montage",this.root.innerHTML=`
      <div class="ws${this.g?" guiding":""}">
        <div class="wstop"></div>
        <div class="wsgrid">
          <div class="wsleft">
            <div class="wsdiag"></div>
            <div class="wsstats"></div>
            <div class="wschecks"></div>
          </div>
          <div class="wsright">
            ${e?`<p class="warn">Ta ligne est \xE0 l'eau : ram\xE8ne-la (${Et.device==="touch"?"<b>Ramener</b>":Ce("reel")}) pour changer ton montage.</p>`:""}
            <fieldset class="wsparts" ${e?"disabled":""}></fieldset>
          </div>
        </div>
      </div>`,this._top(),this._parts(),this._live()}_top(){let e=this.root.querySelector(".wstop");if(!e)return;if(e.classList.toggle("g",!!this.g),e.classList.toggle("n",!this.g&&!!this.note),this.g){let i=nn[this.g.i],s=!!i.sec;e.innerHTML=`<div class="gbar"><b>Guide \xB7 \xE9tape ${this.g.i+1}/${nn.length}</b><span class="gprog"><i style="width:${ps(this.g.i/(nn.length-1))}"></i></span><button data-g="quit">Quitter le guide</button></div>
        ${s?"":this._bubble(i)}`;return}let t=Cc.map((i,s)=>{let r=!!Xo(i.id,this.level,this.progress.d.gift);return`<button class="pre" data-preset="${i.id}" ${r&&!this.fishing.busy?"":"disabled"} title="${sn(i.desc)}">${Et.device==="kbm"?`<kbd>${s+1}</kbd> `:""}${sn(i.name)}${r?"":" <small>(verrouill\xE9)</small>"}</button>`}).join("");e.innerHTML=`<div class="wspre"><span class="wsl">Montages tout pr\xEAts</span><div class="wsprel">${t}</div></div>
      <button class="primary wsguide" data-g="start" ${this.fishing.busy?"disabled":""}>${this.progress.d.guideDone?"":'<span class="new">Nouveau</span> '}Apprendre \xE0 monter sa canne</button>
      ${this.note?`<p class="wsnote">${this.note}</p>`:""}`}_bubble(e){let t=this.analysis(),i=e.ok?e.ok(this,t):!0,s="";e.ok&&(i?s=`<p class="gok">\u2713 ${e.okText(t,this)}</p>`:this.g.msg?s=`<p class="gno">${this.g.msg}</p>`:e.hint&&this._touchedStep(e)&&(s=`<p class="gno">${e.hint(t,this)}</p>`));let r=e.btn?`<button class="primary" data-g="next">${e.btn}</button>`:`<button class="${i?"primary":""}" data-g="next" ${i?"":"disabled"}>Suivant</button>`,o=e.id==="thread"?`<div class="rings" role="group" aria-label="Anneaux de la canne">${[2,0,4,1,3].map(a=>{let l=Math.round(Nu[a][1]*4.2),c=a<this.g.threaded;return`<button class="ringbtn${c?" done":""}" data-ring="${a}" ${c?"disabled":""} aria-label="Anneau ${["le plus gros","gros","moyen","petit","le plus petit"][a]}"><i style="width:${l}px;height:${l}px"></i></button>`}).join("")}</div>`:"";return`<div class="gbub" data-step="${e.id}"><h4>${sn(e.title)}</h4><p class="gt">${e.text}</p>${o}<div class="gfb">${s}</div><div class="gbtn">${r}</div></div>`}_touchedStep(e){return e.id==="lead"?this.rig.lead>0:e.id==="depth"?this.g.touched.depth:e.id==="drag"?this.g.touched.drag:e.id==="term"?this.g.touched.leader||this.g.touched.hook:!1}_parts(){let e=this.root.querySelector(".wsparts");if(!e)return;let t=this.rig,i=this.analysis(),s=this.g?nn[this.g.i]:null,r=[],o=0,a=(u,d,f,p,_,m=u)=>{let g=this.has(m,d),y=t[u]===d;return`<button class="chip${y?" on":""}" data-k="${u}" data-v="${d}" ${g?"":"disabled"} aria-pressed="${y}"><b>${f}</b><span>${g?p:this.lockTxt(m,d,_)}</span></button>`},l=(u,d,f,p)=>{let _=s&&(s.sec===u||(s.also||[]).includes(u));this.g&&!this._guideShows(u)||(o++,r.push(`<section class="wsec${_?" focus":""}" data-sec="${u}"><h4><span class="n">${o}</span>${d}</h4><p class="help">${f}</p>${p}${_&&s.sec===u?this._bubble(s):""}</section>`))},c=(u,d,f,p,_,m,g,y)=>`<div class="sl">
      <button class="stp" data-k="${u}" data-d="${-_}" aria-label="${d} : moins">\u2212</button>
      <span class="slw">${y?`<i class="zone" style="left:${ps((y[0]-f)/(p-f))};width:${ps((y[1]-y[0])/(p-f))}"></i>`:""}<input type="range" data-k="${u}" min="${f}" max="${p}" step="${_}" value="${m}" aria-label="${d}"></span>
      <button class="stp" data-k="${u}" data-d="${_}" aria-label="${d} : plus">+</button>
      <output data-o="${u}">${g}</output></div>`;if(l("rod","Canne","Sa <b>puissance</b> (en grammes) est le poids qu'elle lance bien.",`<div class="chips">${Object.values(hs).map(u=>a("rod",u.id,u.short,`${u.cw[0]}\u2013${u.cw[1]} g`,u.level)).join("")}</div>`),l("reel","Moulinet","Plus il est gros, plus il contient de fil et plus son frein serre fort.",`<div class="chips">${Object.values(cs).map(u=>a("reel",u.id,u.short,`frein ${u.maxDrag} kg`,u.level)).join("")}</div>`),l("line","Fil (corps de ligne)","Plus \xE9pais : plus solide, mais plus visible et il lance moins loin.",`<div class="chips">${Ac.map(u=>a("line",u.d,li(u.d),gi(Ec(u.d)),u.level)).join("")}</div>`),l("mode","Technique","Flotteur et app\xE2t naturel, leurre qu'on ram\xE8ne, ou mouche lanc\xE9e avec une bombette.",`<div class="chips">${Object.values(Ru).map(u=>a("mode",u.id,u.name,{flotteur:"app\xE2t naturel",leurre:"\xE0 mouliner",bombette:"en surface",fond:"scion, carpe"}[u.id],u.level)).join("")}</div>`),t.mode==="flotteur"){l("float","Flotteur","Son poids est sa <b>portance</b> : le plomb qu'il peut porter.",`<div class="chips">${Rc.map(p=>a("float",p.g,p.g+" g",p.g<=1?"tr\xE8s sensible":p.g<=2?"polyvalent":p.g<=4?"stable, vif":"gros vif, loin",p.level)).join("")}</div>`);let u=Math.max(2,Math.round(t.float*1.5)),d=t.float<=1?.05:.1;l("lead","Plomb\xE9e",`Vise 85 \xE0 100 % de la portance (${Jo(t.float*.85)} \xE0 ${t.float} g) : seule l'antenne d\xE9passe.`,c("lead","Plomb\xE9e",0,u,d,t.lead,this._out("lead",i),[t.float*.85,t.float])),l("depth","Profondeur","Distance entre le flotteur et l'hame\xE7on : \xE0 quelle hauteur d'eau p\xEAche ton app\xE2t.",c("depth","Profondeur",.3,8,.1,t.depth,this._out("depth",i))),l("leader","Bas de ligne","Le bout de ligne, juste avant l'hame\xE7on.",`<div class="chips">${Object.values(us).map(p=>a("leader",p.id,p.name,p.id==="aucun"?"fil direct":p.id==="fluoro"?li(Math.max(.12,Math.round((t.line-.02)*100)/100)):"9 kg, anti-dents",p.level)).join("")}</div>`),l("hook","Hame\xE7on","Plus le num\xE9ro est grand, plus l'hame\xE7on est petit.",`<div class="chips">${Nr.map(p=>a("hook",p.n,"n\xB0"+p.n,["petit","moyen","gros","tr\xE8s gros"][p.size-1],p.level)).join("")}</div>`);let f=this.progress.d.vifs;l("bait","App\xE2t",this.has("bait","alevin")?`Seau \xE0 vifs : <b>${f}</b> alevin${f>1?"s":""}. Garde de petits gardons ou perches (moins de 200 g) pour le remplir.`:"Ver de terre. Les asticots et l'alevin vivant (pour le brochet) arrivent au niveau 2.",`<div class="chips">${Fr.flotteur.map(p=>a("bait",p,p==="alevin"?"Alevin":Ns[p],p==="alevin"&&this.has("bait","alevin")?`${f} vif${f>1?"s":""}`:Hp[p],{ver:1,asticot:2,mais:3,alevin:2}[p])).join("")}</div>`)}else t.mode==="fond"?(l("plomb","Plomb","Il emm\xE8ne l'app\xE2t au fond et le tient en place. Plus lourd : il lance plus loin, mais il faut une canne assez puissante.",`<div class="chips">${$o.map(u=>a("plomb",u.g,u.g+" g",u.g<=10?"pr\xE8s du bord":u.g<=20?"polyvalent":"tr\xE8s loin",u.level)).join("")}</div>`),l("leader","Bas de ligne","Entre le plomb et l'hame\xE7on : il reste couch\xE9 sur le fond.",`<div class="chips">${Object.values(us).map(u=>a("leader",u.id,u.name,u.id==="aucun"?"fil direct":u.id==="fluoro"?"discret":"inutile ici",u.level)).join("")}</div>`),l("hook","Hame\xE7on","Petit pour les asticots, moyen pour le ma\xEFs, gros pour la bouillette.",`<div class="chips">${Nr.map(u=>a("hook",u.n,"n\xB0"+u.n,["petit","moyen","gros","tr\xE8s gros"][u.size-1],u.level)).join("")}</div>`),l("bait","App\xE2t","Au fond, on p\xEAche les poissons qui fouillent la vase : tanches, carpes, et la nuit\u2026 les lottes.",`<div class="chips">${Fr.fond.map(u=>a("bait",u,Ns[u],Hp[u],{ver:1,asticot:2,mais:3,bouillette:5}[u])).join("")}</div>`)):t.mode==="leurre"?(l("spoon","Cuill\xE8re","Plus grosse : elle lance plus loin et attire les gros carnassiers.",`<div class="chips">${Ur.map(u=>a("spoon",u.n,"n\xB0"+u.n,u.g+" g",u.level)).join("")}</div>`),l("leader","Bas de ligne","Contre les dents du brochet, seul l'acier r\xE9siste.",`<div class="chips">${Object.values(us).map(u=>a("leader",u.id,u.name,u.id==="aucun"?"fil direct":u.id==="fluoro"?"discret":"9 kg, anti-dents",u.level)).join("")}</div>`)):(l("bombette","Bombette","Une bulle qu'on remplit d'eau : elle donne le poids pour lancer la mouche.",`<div class="chips">${Au.map(u=>a("bombette",u.g,u.g+" g",u.g<=6?"canne l\xE9g\xE8re":"plus loin",u.level)).join("")}</div>`),l("leader","Bas de ligne","Long et fin : la mouche doit se poser sans m\xE9fiance.",`<div class="chips">${Object.values(us).map(u=>a("leader",u.id,u.name,u.id==="aucun"?"fil direct":u.id==="fluoro"?"tr\xE8s discret":"inutile ici",u.level)).join("")}</div>`));let h=i.reel.maxDrag;l("drag","Frein du moulinet",`Il laisse filer le fil avant qu'il casse. R\xE8gle : <b>un tiers</b> de la solidit\xE9 (${gi(i.strength)} \u2192 ${Kt(i.strength/3)} kg).`,c("drag","Frein",.2,h,.1,t.drag,this._out("drag",i),[Math.min(h,i.strength*.25),Math.min(h,i.strength*.4)])),e.innerHTML=r.join("")}_guideShows(e){let i={rod:"rod",reel:"reel",line:"line",float:"float",lead:"lead",leader:"term",hook:"term",bait:"bait",depth:"depth",drag:"drag"}[e];return!!i&&this.g.i>=Vi[i]}_out(e,t){let i=this.rig;return e==="lead"?`${Jo(i.lead)} \xB7 ${Math.round(i.lead/i.float*100)} %`:e==="depth"?`${Kt(i.depth)} m`:`${gi(i.drag)} \xB7 ${Math.round(t.dragRatio*100)} %`}_live(){let e=this.analysis(),t=this.root.querySelector(".wsdiag");if(!t)return;let i=this.fishing.lastCast,s=i&&i.ok&&i.depth>.5;t.innerHTML=zy(e,{gi:this.g?this.g.i:null,threaded:this.g?this.g.threaded:5,hl:this.g?this._hl():null,bottom:s?i.depth:5,sonde:s}),this.root.querySelector(".wsstats").innerHTML=this._stats(e),this.root.querySelector(".wschecks").innerHTML=this._checks(e);for(let r of this.root.querySelectorAll("output[data-o]"))r.textContent=this._out(r.dataset.o,e);if(this.g){let r=nn[this.g.i],o=this.root.querySelector(".gbub");if(o&&r.ok){let a=document.createElement("div");a.innerHTML=this._bubble(r);let l=a.firstElementChild;o.querySelector(".gfb").innerHTML=l.querySelector(".gfb").innerHTML,o.querySelector(".gbtn").innerHTML=l.querySelector(".gbtn").innerHTML;let c=o.querySelector(".rings"),h=l.querySelector(".rings");c&&h&&(c.innerHTML=h.innerHTML)}}}_hl(){let e=nn[this.g.i].id;return{rod:"rod",reel:"reel",line:"line",thread:"rings",float:"float",lead:"lead",term:"hook",bait:"bait",depth:"depth",drag:"drag"}[e]||null}_stats(e){let t=e.rig,i=(u,d,f,p,_,m,g,y)=>`<div class="gg">
      <div class="gl"><span>${u}</span><b class="${y}">${d}</b></div>
      <div class="gb"><i class="gz" style="left:${ps(p[0]/f)};width:${ps((p[1]-p[0])/f)}"></i>${_<f?`<i class="gr" style="left:${ps(_/f)}"></i>`:""}<i class="gm ${y}" style="left:${ps(m/f)}"></i></div>
      <div class="gs">${g}</div></div>`,s=(u,d,f)=>`<div class="sb"><span>${u}</span><em>${f}</em><i><b style="width:${ps(d)}"></b></i></div>`,r=e.rod.cw,o=e.overload?"bad":e.castW<r[0]||e.castW>r[1]?"warn":"ok",a=i("Poids \xE0 lancer",On(e.castW),Math.max(r[1]*1.5,e.castW*1.1),r,r[1]*1.2,e.castW,`Puissance de la canne : ${r[0]} \xE0 ${r[1]} g`,o);if(e.float&&(!this.g||this.g.i>=Vi.lead)){let u=e.balance.state;a+=i("Plomb\xE9e / portance",`${Jo(t.lead)} / ${t.float} g`,t.float*1.35,[t.float*.85,t.float],t.float*1.04,Math.min(t.lead,t.float*1.35),{parfait:"Seule l'antenne d\xE9passe",moyen:"Il d\xE9passe trop de l'eau",sous:"Il se couche sur l'eau",coule:"Il coule !"}[u],u==="parfait"?"ok":u==="coule"?"bad":"warn")}let l=e.dragRatio>.6?"bad":e.dragRatio>.45||e.dragRatio<.18?"warn":"ok";(!this.g||this.g.i>=Vi.drag)&&(a+=i("Frein",`${gi(t.drag)} \xB7 ${Math.round(e.dragRatio*100)} %`,e.strength,[e.strength*.25,e.strength*.4],e.strength*.6,Math.min(t.drag,e.strength),`Le fil casse \xE0 ${gi(e.strength)}${e.weakest==="leader"?" (bas de ligne)":""}`,l));let c=e.scores.discret,h=e.fond?s("Scion",e.scores.sens,e.tipSens>=1.5?"tr\xE8s sensible":e.tipSens>=1?"sensible":"raide"):"";return a+=`<div class="sbs">${s("Distance",e.scores.dist,`\u2248 ${Math.round(e.castDist+4)} m`)}${s("Solidit\xE9",e.scores.solid,gi(e.strength))}${s("Discr\xE9tion",c,c>.7?"tr\xE8s discret":c>.45?"discret":c>.25?"assez visible":"tr\xE8s visible")}${s("Fil en bobine",Math.min(1,e.capacity/400),e.capacity+" m")}${h}</div>`,a}_reached(e){if(!this.g)return!0;let t={rod:"rod",reel:"reel",line:"line",float:"float",lead:"lead",leader:"term",hook:"term",bait:"bait",depth:"depth",drag:"drag"}[e];return!t||this.g.i>Vi[t]||this.g.i===Vi[t]&&this._stepOk()}_stepOk(){let e=nn[this.g.i];return!e.ok||!!e.ok(this,this.analysis())}_checks(e){let t={bad:0,warn:1,ok:2,info:3},i={bad:"\u2715",warn:"!",ok:"\u2713",info:"i"},s=e.checks.filter(l=>this._reached(l.key)).sort((l,c)=>t[l.lvl]-t[c.lvl]);if(!s.length)return"";let r=s.filter(l=>l.lvl==="bad").length,o=s.filter(l=>l.lvl==="warn").length;return`<h4>Conseils du moniteur \xB7 ${r?`<b class="bad">${r} probl\xE8me${r>1?"s":""}</b>`:o?`<b class="warn">${o} point${o>1?"s":""} \xE0 am\xE9liorer</b>`:'<b class="ok">Montage \xE9quilibr\xE9</b>'}</h4><ul>${s.map(l=>`<li class="${l.lvl}"><span class="ci" aria-hidden="true">${i[l.lvl]}</span><div><b>${sn(l.title)}</b> ${sn(l.text)}</div></li>`).join("")}</ul>`}_apply(e=!0){this.rig=Us(this.rig,this.level,this.progress.d.gift),!this.g&&(this.fishing.setRig(this.rig,e),this.rig={...this.fishing.rig})}set(e,t){if(this.fishing.busy)return;Uy.has(e)&&(t=Number(t));let i=this.rig[e];this.rig[e]=t,e==="float"&&i!==t&&!this.g&&(this.rig.lead=Math.round(this.rig.lead/i*t*20)/20),e==="bait"&&t==="alevin"&&!this.g&&(this.rig.float<4&&this.has("float",4)&&(this.rig.float=4,this.rig.lead=3.6),this.rig.hook!==4&&this.has("hook",4)&&(this.rig.hook=4)),e==="bait"&&t==="bouillette"&&!this.g&&this.rig.hook>8&&(this.rig.hook=8),e==="mode"&&t==="fond"&&i!=="fond"&&!this.g&&!Fr.fond.includes(this.rig.bait)&&(this.rig.bait="ver"),this.g&&(this.g.touched[e]=!0,this.g.msg=""),this.note="",this._apply(),this._parts(),this._live(),this._focus(e,t),this.onEvent("rig",this.rig)}_focus(e,t){let i=this.root.querySelector(`.chip[data-k="${e}"][data-v="${t}"]`);i&&document.activeElement&&document.activeElement!==document.body&&!this.isTouch&&i.focus({preventScroll:!0})}preset(e){if(this.fishing.busy||this.g)return!1;let t=Xo(e,this.level,this.progress.d.gift);if(!t)return!1;this.rig=t,this._apply();let i=Cc.find(s=>s.id===e);return this.note=`<b>${sn(i.name)}</b> : ${sn(i.desc)}`,this.render(),this.onEvent("preset",e),!0}presetIndex(e){let t=Cc[e];return t?this.preset(t.id):!1}startGuide(){if(this.fishing.busy)return;this.saved={...this.fishing.rig};let e=this.fishing.rig;this.rig=Us({...tn,rod:e.rod,reel:e.reel,line:e.line,mode:"flotteur",lead:0,depth:1,leader:"aucun",hook:12,bait:"ver",drag:99},this.level,this.progress.d.gift),this.g={i:0,threaded:0,touched:{},msg:""},this.render(),this._scrollTop()}quitGuide(e=!0){this.g&&(this.g=null,e&&this.saved&&this.fishing.setRig(this.saved),this.render())}nextStep(){let e=this.g;if(!e)return;let t=nn[e.i];if(t.ok&&!t.ok(this,this.analysis()))return;if(e.i===nn.length-1){this._finishGuide();return}e.i++,e.msg="",this.render();let i=nn[e.i];if(i.sec){let s=this.root.querySelector(`.wsec[data-sec="${i.sec}"]`);s&&s.scrollIntoView({block:"nearest",behavior:"smooth"})}else this._scrollTop()}_scrollTop(){let e=this.root.closest(".mcard");e&&(e.scrollTop=0)}_finishGuide(){let e={...this.rig};this.g=null,this.fishing.setRig(e),this.rig={...this.fishing.rig};let t=this.progress.finishGuide(),i=t.challenge?`D\xE9fi r\xE9ussi : <b>${sn(t.challenge.name)}</b> (+${t.challenge.xp} XP). `:"";t.levelUp&&(i+=`<b>Niveau ${t.levelUp} !</b> `),t.unlocked.length&&(i+=`D\xE9bloqu\xE9 : ${t.unlocked.map(s=>`<b>${sn(s)}</b>`).join(", ")}. `),t.vifGift&&(i+="Cadeau : <b>6 alevins</b> dans ton seau \xE0 vifs. "),this.note=i+"Ta canne est mont\xE9e, va p\xEAcher !",this.render(),this.onEvent("guide",t)}_thread(e){let t=this.g;if(!(!t||t.i!==Vi.thread||t.threaded>=5)){if(e===t.threaded)t.threaded++,t.msg="";else{if(e<t.threaded)return;t.msg=t.threaded===0?"Pas celui-l\xE0 : commence par le plus gros anneau, pr\xE8s du moulinet.":"Tu as saut\xE9 un anneau ! Il faut les passer tous, du plus gros au plus petit."}this._live()}}_click(e){let t=e.target,i=t.closest&&t.closest("[data-ring]");if(i){this._thread(Number(i.getAttribute("data-ring")));return}let s=t.closest("button");if(!(!s||s.disabled)){if(s.dataset.g==="start"){this.startGuide();return}if(s.dataset.g==="quit"){this.quitGuide();return}if(s.dataset.g==="next"){this.nextStep();return}if(s.dataset.preset){this.preset(s.dataset.preset);return}if(s.classList.contains("chip")){this.set(s.dataset.k,s.dataset.v);return}if(s.classList.contains("stp")){let r=s.dataset.k,o=this.root.querySelector(`input[data-k="${r}"]`);if(!o||this.fishing.busy)return;let a=Number(s.dataset.d),l=Math.min(Number(o.max),Math.max(Number(o.min),Math.round((this.rig[r]+a)/Math.abs(a))*Math.abs(a)));o.value=String(l),this._slide(r,l,!0)}}}_input(e){let t=e.target;t.type!=="range"||!t.dataset.k||this._slide(t.dataset.k,Number(t.value),!1)}_change(e){let t=e.target;t.type!=="range"||!t.dataset.k||(this._apply(!0),this.onEvent("rig",this.rig))}_slide(e,t,i){this.fishing.busy||(this.rig[e]=Math.round(t*100)/100,this.g&&(this.g.touched[e]=!0,this.g.msg=""),this.rig=Us(this.rig,this.level,this.progress.d.gift),this.g||(this.fishing.setRig(this.rig,i),this.rig={...this.fishing.rig}),this._live())}onClose(){this.note=""}};var Wp=n=>`<kbd>${n}</kbd>`,Qo={x:Ne.x+Ne.ux*(Ne.len+13)+Ne.uz*4,z:Ne.z+Ne.uz*(Ne.len+13)-Ne.ux*4},Hy=new C(Ne.x+Ne.ux*(Ne.len-1.5),Ne.top+.9,Ne.z+Ne.uz*(Ne.len-1.5)),Ct=[{id:"intro",info:!0,title:"Bienvenue au lac !",d:`Ce tutoriel t'apprend tout le jeu, une \xE9tape \xE0 la fois : se d\xE9placer, lancer, ferrer, combattre un poisson, puis tout le reste. Chaque \xE9tape se valide toute seule quand tu la r\xE9ussis.<br>Appuie sur ${Ce("next")} pour continuer. ${Ce("skip")} passe une \xE9tape.`,t:"Ce tutoriel t'apprend tout le jeu, une \xE9tape \xE0 la fois. Chaque \xE9tape se valide toute seule quand tu la r\xE9ussis.<br><b>R\xE9duire</b> range ce panneau, <b>Passer</b> saute une \xE9tape."},{id:"look",title:"Regarder autour de toi",d:"Bouge la souris pour tourner la t\xEAte. Fais un tour d'horizon !",p:`Pousse le stick droit ${Ce("look")} pour tourner la t\xEAte. Fais un tour d'horizon !`,t:"Fais glisser ton doigt sur la moiti\xE9 droite de l'\xE9cran pour tourner la t\xEAte.",enter:n=>{n.s.l0=n.player.lookAmount},check:n=>n.player.lookAmount-n.s.l0>(n.isTouch?1.5:2.2)},{id:"walk",title:"Marcher",d:`Marche avec ${Ce("move")} (ou les fl\xE8ches) : avancer, reculer, aller sur les c\xF4t\xE9s.`,p:`Pousse le stick gauche ${Ce("move")} pour marcher.`,t:"Pose ton pouce dans le cercle en bas \xE0 gauche, puis fais-le glisser vers o\xF9 tu veux aller.",enter:n=>{n.s.m0=n.player.moved},check:n=>n.player.moved-n.s.m0>8},{id:"run",title:"Courir",d:`Maintiens ${Ce("run")} en avan\xE7ant pour courir.`,p:`Pousse le stick gauche \xE0 fond et clique dessus ${Ce("run")} pour courir.`,t:"Pousse ton pouce jusqu'au bord du cercle, ou active le bouton <b>Courir</b>.",enter:n=>{n.s.r0=n.player.ranTime},check:n=>n.player.ranTime-n.s.r0>1.5},{id:"jump",title:"Sauter",d:`Appuie sur ${Ce("jump")} pour sauter. Pratique pour grimper sur les rochers.`,t:"Touche le bouton <b>Sauter</b>.",on:{jump:()=>!0}},{id:"dock",title:"Va au bout du ponton",d:`Le ponton en bois avance dans le lac : au bout, l'eau est plus profonde et les poissons plus nombreux. Suis le rep\xE8re orange, ou appuie sur ${Ce("go")} pour y aller directement.`,t:"Au bout du ponton, l'eau est plus profonde. Suis le rep\xE8re orange, ou touche <b>M'y emmener</b>.",go:!0,marker:()=>({pos:Hy,label:"Bout du ponton"}),check:n=>Ds(n.player.pos.x,n.player.pos.z)&&uu(n.player.pos.x,n.player.pos.z).a>Ne.len-4},{id:"rod",title:"Sortir la canne",d:`Appuie sur ${Ce("rod")} pour sortir ta canne. Le bouchon rouge pend au bout du fil.`,t:"Touche le bouton <b>Canne</b>.",enter:n=>{n.fishing.state!=="off"&&n.done()},on:{rod:n=>n}},{id:"cast",title:"Lancer",d:`Tourne-toi vers le large. Maintiens ${Ce("action")} (ou ${Wp("E")}) pour <b>lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,p:`Tourne-toi vers le large. Maintiens ${Ce("action")} pour <b>lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,t:"Tourne-toi vers le large. Maintiens le gros bouton <b>Lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut.",enter:n=>{let e=n.fishing.gear;(n.fishing.rig.mode!=="flotteur"||n.fishing.baitId!=="ver"||e.balance&&e.balance.state==="coule"||e.overload)&&n.fishing.useStarterRig(),n.fishing.tuto={forcedBite:{sp:"perche",kg:.42,nibbles:2,window:2.8,delay:3.2},fightOpts:{forgiving:!0,minStam:.4,noLand:!0}},n.fishing.state==="waiting"&&n.done()},on:{cast:(n,e)=>(n.ok||e.extra("Ton bouchon doit tomber dans l'eau assez profonde : vise plus loin."),n.ok)}},{id:"wait",title:"Attendre la touche",d:"Regarde ton bouchon. Quand il tremble un peu, c'est un poisson qui go\xFBte l'app\xE2t : <b>ne fais rien encore</b> !",on:{nibble:()=>!0,early:(n,e)=>{e.extra("Trop t\xF4t ! Attends que le bouchon s'enfonce compl\xE8tement.")}},retreat:"cast"},{id:"strike",title:"Ferrer",d:`Quand le bouchon <b>s'enfonce sous l'eau</b>, appuie tout de suite sur ${Ce("action")} pour <b>ferrer</b> : \xE7a plante l'hame\xE7on.`,t:"Quand le bouchon <b>s'enfonce sous l'eau</b>, touche tout de suite <b>Ferrer</b> : \xE7a plante l'hame\xE7on.",on:{hook:()=>!0,early:(n,e)=>e.extra("Trop t\xF4t : le bouchon n'avait pas coul\xE9. Le poisson revient, attends le bon moment."),late:(n,e)=>e.extra("Un peu trop tard ! Pas grave, il va revenir. Sois pr\xEAt.")},retreat:"cast"},{id:"reel",title:"Mouliner",d:`Le poisson est accroch\xE9 ! Maintiens ${Ce("action")} pour <b>mouliner</b> et le rapprocher.`,t:"Le poisson est accroch\xE9 ! Maintiens <b>Mouliner</b>.",highlight:"#fightbox",check:n=>n.fishing.stats.reelGain>4},{id:"tension",title:"Surveiller la tension",d:`Le poisson d\xE9marre ! Si la jauge de tension passe <b>dans le rouge</b>, rel\xE2che ${Ce("action")}, sinon la ligne casse. Le frein du moulinet lui laisse prendre du fil. Reprends quand la jauge redescend.`,t:"Le poisson d\xE9marre ! Si la jauge passe <b>dans le rouge</b>, rel\xE2che <b>Mouliner</b>, sinon la ligne casse. Reprends quand elle redescend.",highlight:"#fightbox",enter:n=>{n.fishing.stats.high=!1,n.fishing.stats.relaxed=!1,n.s.rush=0,n.s.t=0},tick:(n,e)=>{let t=n.fishing.fight;t&&(n.s.t+=e,n.s.rush-=e,!n.fishing.stats.high&&n.s.rush<=0&&(t.forceRush(),n.s.rush=3.5))},check:n=>n.fishing.stats.high&&n.fishing.stats.relaxed||n.s.t>11},{id:"counter",title:"Contrer le poisson",d:`La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Penche ta canne <b>du c\xF4t\xE9 oppos\xE9</b> avec ${Ce("lean")} (ou la souris). Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,p:`La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Penche ta canne <b>du c\xF4t\xE9 oppos\xE9</b> avec le stick gauche ${Ce("lean")}. Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,t:"La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Pose ton pouce \xE0 gauche de l'\xE9cran (le joystick) et pousse-le <b>du c\xF4t\xE9 oppos\xE9</b> pour pencher la canne. Le cadre devient vert quand c'est bon.",highlight:"#fightbox",enter:n=>{n.fishing.stats.counterT=0,n.s.side=0},tick:(n,e)=>{let t=n.fishing.fight;t&&(n.s.side-=e,n.s.side<=0&&(t.sideTarget=t.sideTarget>0?-1:1,t.sideT=99,n.s.side=4))},check:n=>n.fishing.stats.counterT>2,exit:n=>{let e=n.fishing.fight;e&&(e.opts.minStam=0,e.opts.noLand=!1,e.sideT=2)}},{id:"land",title:"Sortir le poisson",d:"Continue : mouline quand la tension est verte, rel\xE2che dans le rouge, contre ses d\xE9parts. Quand il est fatigu\xE9, ram\xE8ne-le jusqu'au ponton !",t:"Continue : mouline quand la tension est verte, rel\xE2che dans le rouge, contre ses d\xE9parts. Ram\xE8ne-le jusqu'\xE0 toi !",highlight:"#fightbox",enter:n=>{let e=n.fishing.fight;e&&(e.opts.minStam=0,e.opts.noLand=!1)},on:{landed:()=>!0}},{id:"decide",title:"Garder ou rel\xE2cher",d:`Bravo, ta premi\xE8re prise ! Regarde sa fiche : esp\xE8ce, poids, taille. Appuie sur ${Ce("keep")} pour la garder ou ${Ce("release")} pour la rel\xE2cher. Rel\xE2cher rapporte plus d'exp\xE9rience.`,t:"Bravo, ta premi\xE8re prise ! Touche <b>Garder</b> ou <b>Rel\xE2cher</b>. Rel\xE2cher rapporte plus d'exp\xE9rience.",on:{decided:()=>!0},exit:n=>{n.fishing.tuto=null}},{id:"journal",title:"Ton carnet de p\xEAche",d:`Appuie sur ${Ce("journal")} pour ouvrir ton carnet : esp\xE8ces trouv\xE9es, records, niveau et d\xE9fis. Appuie \xE0 nouveau sur ${Ce("journal")} pour le fermer.`,p:`Appuie sur ${Ce("journal")} pour ouvrir ton carnet : esp\xE8ces trouv\xE9es, records, niveau et d\xE9fis. Referme-le avec ${Ce("close")}.`,t:"Touche le <b>carnet</b> (l'ic\xF4ne livre, en haut), regarde tes prises, puis ferme-le.",highlight:"#journalBtn",enter:n=>{n.s.opened=!1},on:{journal:(n,e)=>(n&&(e.s.opened=!0),!n&&e.s.opened)}},{id:"bait",title:"L'atelier de montage",d:`Ici, tu montes ta canne toi-m\xEAme : moulinet, fil, flotteur, plombs, hame\xE7on, app\xE2t, frein\u2026 Appuie sur ${Ce("bag")} pour ouvrir l'<b>atelier de montage</b> et suis le guide <b>Apprendre \xE0 monter sa canne</b>. Si ta ligne est \xE0 l'eau, ram\xE8ne-la d'abord avec ${Ce("reel")}.`,t:"Ici, tu montes ta canne toi-m\xEAme. Touche l'<b>hame\xE7on</b> en haut pour ouvrir l'atelier de montage, puis suis le guide <b>Apprendre \xE0 monter sa canne</b>. Ram\xE8ne d'abord ta ligne si elle est \xE0 l'eau.",highlight:"#bagBtn",enter:n=>{n.progress.d.gift||(n.progress.d.gift=!0,n.progress.save())},on:{guide:()=>!0,bag:(n,e)=>n&&e.progress.d.guideDone}},{id:"lure",title:"P\xEAcher au leurre",d:`Cadeau : une <b>cuill\xE8re tournante</b> ! Ouvre l'atelier (${Ce("bag")}) et choisis le montage tout pr\xEAt <b>Cuill\xE8re</b> (touche ${Wp("3")}). Lance-la, puis <b>maintiens ${Ce("action")} pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si \xE7a tape, rel\xE2che et appuie \xE0 nouveau pour ferrer.`,p:`Cadeau : une <b>cuill\xE8re tournante</b> ! Ouvre l'atelier (${Ce("bag")}) et choisis le montage tout pr\xEAt <b>Cuill\xE8re</b>. Lance-la, puis <b>maintiens ${Ce("action")} pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si \xE7a tape, rel\xE2che et appuie \xE0 nouveau pour ferrer.`,t:"Cadeau : une <b>cuill\xE8re tournante</b> ! Dans l'atelier (l'hame\xE7on en haut), choisis le montage <b>Cuill\xE8re</b>. Lance-la, puis <b>maintiens Mouliner pour la ramener doucement</b>. Si \xE7a tape, rel\xE2che et touche <b>Ferrer</b>.",enter:n=>{n.progress.d.gift||(n.progress.d.gift=!0,n.progress.save()),n.toast("Cadeau : une cuill\xE8re tournante !"),n.s.l0=n.fishing.stats.lureT},check:n=>n.fishing.baitId==="cuillere"&&n.fishing.stats.lureT-n.s.l0>4,progress:n=>Math.min(1,(n.fishing.stats.lureT-n.s.l0)/4)},{id:"hour",title:"L'heure de la p\xEAche",d:`Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule, et la truite dor\xE9e ne sort qu'\xE0 l'heure dor\xE9e. Change l'heure avec ${Ce("hour")} ou avec le curseur <b>Heure</b> en haut.`,p:`Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule, et certains ne sortent que la nuit. Change l'heure avec la croix ${Ce("hour")}.`,t:"Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule. Touche l'<b>heure</b> en haut, puis fais glisser le curseur.",highlight:".time",enter:n=>{n.s.h0=n.getHour()},check:n=>Math.abs(n.getHour()-n.s.h0)>=.5},{id:"rise",title:"Les gobages",d:`Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance pr\xE8s de ces ronds (suis le rep\xE8re) pour avoir plus de touches. ${Ce("reel")} ram\xE8ne ta ligne si elle est \xE0 l'eau.`,t:"Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance pr\xE8s de ces ronds (suis le rep\xE8re). <b>Ramener</b> r\xE9cup\xE8re ta ligne.",marker:()=>({pos:new C(Qo.x,.4,Qo.z),label:"Gobages"}),enter:n=>{n.fishing.tuto={riseAt:Qo},n.fishing.riseClock=.5},on:{cast:(n,e)=>{if(!n.ok)return!1;let t=Math.hypot(n.pos.x-Qo.x,n.pos.z-Qo.z);return t>9&&e.extra(`Presque ! Tu es tomb\xE9 \xE0 ${Math.round(t)} m des ronds. Vise le rep\xE8re.`),t<=9}},exit:n=>{n.fishing.tuto=null}},{id:"photo",title:"Mode photo",d:`Appuie sur ${Ce("photo")} pour cacher l'interface et profiter du paysage. Appuie encore sur ${Ce("photo")} pour la retrouver.`,t:"Touche l'<b>appareil photo</b> en haut pour cacher l'interface, puis le bouton <b>\xD7</b> pour la retrouver.",enter:n=>{n.s.on=!1},on:{photo:(n,e)=>(n&&(e.s.on=!0),!n&&e.s.on)}},{id:"end",info:!0,title:"Tu es pr\xEAt !",d:`Bravo, tu connais tout le jeu. Tes objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b>, \xE0 l'heure dor\xE9e au-dessus des eaux profondes, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. \xC0 partir du niveau 3, essaie la p\xEAche au fond !<br>${Ce("menu")} menu \xB7 ${Ce("sound")} son \xB7 ${Ce("journal")} carnet \xB7 ${Ce("bag")} atelier de montage. Bonne p\xEAche !`,p:`Bravo, tu connais tout le jeu. Tes objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b>, \xE0 l'heure dor\xE9e au-dessus des eaux profondes, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. \xC0 partir du niveau 3, essaie la p\xEAche au fond !<br>${Ce("menu")} menu \xB7 ${Ce("journal")} carnet \xB7 ${Ce("bag")} atelier de montage. Bonne p\xEAche !`,t:"Bravo, tu connais tout le jeu. Objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b> \xE0 l'heure dor\xE9e, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. Bonne p\xEAche !",button:"Terminer"}],mT=Ct.length,Gy=["reel","tension","counter","land"],Hc=class{constructor({fishing:e,player:t,progress:i,camera:s,isTouch:r,audio:o,getHour:a,toast:l,travel:c}){Object.assign(this,{fishing:e,player:t,progress:i,camera:s,isTouch:r,audio:o,getHour:a,toast:l,travel:c});let h=u=>document.getElementById(u);this.el={box:h("tuto"),num:h("tutoNum"),title:h("tutoTitle"),text:h("tutoText"),extra:h("tutoExtra"),bar:h("tutoBar"),next:h("tutoNext"),skip:h("tutoSkip"),quit:h("tutoQuit"),marker:h("marker"),mlabel:h("mLabel"),mdist:h("mDist"),pill:h("tutoPill"),pnum:h("tutoPillNum"),ptitle:h("tutoPillTitle"),min:h("tutoMin"),go:h("tutoGo")},this.mini=!1,this.autoMinT=0,this.i=-1,this.s={},this.active=!1,this.doneT=0,this.hl=null,this.el.next.addEventListener("click",()=>this.info()),this.el.skip.addEventListener("click",()=>this.skip()),this.el.quit.addEventListener("click",()=>this.quit()),this.el.min.addEventListener("click",()=>{this.mini=!0,this.autoMinT=0}),this.el.pill.addEventListener("click",()=>{this.mini=!1,this.autoMinT=0}),this.el.go.addEventListener("click",()=>{this.travel&&this.travel()}),this.el.row=this.el.box.querySelector(".trow"),this.el.go.innerHTML=`M'y emmener ${Ce("go")}`,this.el.skip.innerHTML=`Passer l'\xE9tape ${Ce("skip")}`,r&&(this.el.box.querySelector(".thead").prepend(this.el.skip),this.el.skip.innerHTML=`Passer ${Ce("skip")}`,this.el.quit.textContent="Quitter"),this._p=new C}start(e=0){this.active=!0,this.progress.d.tutoDone=!1,e>=7&&e<=14&&(e=6),this.go(e)}go(e){let t=Ct[this.i];if(t&&t.exit&&this.i!==e&&t.exit(this),this.i=e,e>=Ct.length){this.finish();return}this.progress.d.tuto=e,this.progress.save(),this.s={},this.doneT=0;let i=Ct[e],s=this.el;s.box.hidden=!1,s.box.classList.remove("ok"),s.num.textContent=this.isTouch?`\xC9tape ${e+1}/${Ct.length}`:`Tutoriel \xB7 \xE9tape ${e+1} / ${Ct.length}`,s.title.textContent=i.title,s.text.innerHTML=this.textFor(i),s.extra.textContent="",s.bar.style.transform=`scaleX(${(e/(Ct.length-1)).toFixed(3)})`,s.next.hidden=!i.info,s.next.innerHTML=`${i.button||"Continuer"} ${Ce("next")}`,Et.refresh(s.box),s.skip.hidden=!!i.info,s.go.hidden=!i.go,s.row.hidden=this.isTouch&&s.next.hidden&&s.go.hidden,s.pnum.textContent=`${e+1}/${Ct.length}`,s.ptitle.textContent=i.title,document.body.classList.add("tuto-on"),this.mini=!1;let r=s.text.textContent.length;this.autoMinT=this.isTouch&&!i.info&&this.shortScreen()?Math.min(12,Math.max(7,4+r/20)):0,this.setHighlight(i.highlight||null),i.enter&&i.enter(this)}shortScreen(){return innerHeight<560&&innerWidth>innerHeight}textFor(e){let t=Et.device;return t==="touch"&&e.t?e.t:t==="pad"&&e.p?e.p:e.d}refresh(){!this.active||!Ct[this.i]||(this.doneT<=0&&(this.el.text.innerHTML=this.textFor(Ct[this.i])),Et.refresh(this.el.box))}isInfo(){return!!(Ct[this.i]&&Ct[this.i].info)}canGo(){return!!(Ct[this.i]&&Ct[this.i].go&&this.travel&&this.doneT<=0)}setHighlight(e){this.hl&&this.hl.forEach(t=>t.classList.remove("tuto-hl")),this.hl=e?[...document.querySelectorAll(e)]:null,this.hl&&this.hl.forEach(t=>t.classList.add("tuto-hl"))}extra(e){this.el.extra.textContent=e}done(){this.doneT>0||!this.active||(this.doneT=.9,this.el.box.classList.add("ok"),this.el.extra.textContent="R\xE9ussi !",this.el.ptitle.textContent="R\xE9ussi !",this.audio.chime("step"))}info(){this.active&&Ct[this.i]&&Ct[this.i].info&&this.go(this.i+1)}skip(){this.active&&!Ct[this.i].info&&this.go(this.i+1)}quit(){Ct[this.i]&&Ct[this.i].exit&&Ct[this.i].exit(this),this.fishing.tuto=null,this.progress.d.gift||(this.progress.d.gift=!0),this.finish()}finish(){this.active=!1,this.progress.d.tutoDone=!0,this.progress.d.tuto=0,this.progress.save(),this.el.box.hidden=!0,this.el.box.classList.remove("mini"),document.body.classList.remove("tuto-on"),this.el.marker.hidden=!0,this.setHighlight(null),this.fishing.tuto=null}event(e,t){if(!this.active||this.doneT>0)return;let i=Ct[this.i];if(i){if(i.retreat&&(e==="retrieved"||e==="state"&&t==="ready")){this.go(Ct.findIndex(s=>s.id===i.retreat));return}if(Gy.includes(i.id)){if(e==="landed"&&i.id!=="land"){this.go(Ct.findIndex(s=>s.id==="decide"));return}if(e==="lost"||e==="state"&&(t==="ready"||t==="off")){this.go(Ct.findIndex(s=>s.id==="cast")),this.extra("Le poisson s'est \xE9chapp\xE9. Relance, il va revenir !");return}}i.on&&i.on[e]&&i.on[e](t,this)&&this.done()}}key(e,t){if(!this.active)return!1;if(e==="Enter"||e==="NumpadEnter"){if(this.isInfo())return this.info(),!0;if(this.canGo())return this.travel(),!0}return t?(this.skip(),!0):!1}update(e){if(!this.active)return;let t=Ct[this.i];this.autoMinT>0&&(this.autoMinT-=e,this.autoMinT<=0&&(this.mini=!0));let i=this.fishing.state==="landing"||this.fishing.state==="caught";this.el.box.classList.toggle("mini",this.mini||i),this.doneT>0?(this.doneT-=e,this.doneT<=0&&this.go(this.i+1)):t&&(t.tick&&t.tick(this,e),t.check&&t.check(this)&&this.done());let s=t&&t.marker&&this.doneT<=0?t.marker(this):null,r=this.el.marker;if(!s){r.hidden=!0;return}r.hidden=!1;let o=this._p.copy(s.pos).project(this.camera),a=o.z>1,l=o.x,c=o.y;a&&(l=-l,c=-c);let h=a||Math.abs(l)>.9||Math.abs(c)>.72;if(h){let m=Math.max(Math.abs(l)/.86,Math.abs(c)/.68);l/=m,c/=m}let u=innerWidth,d=innerHeight,f=(l*.5+.5)*u,p=(-c*.5+.5)*d;if(h&&!this.el.box.hidden){let m=this.el.box.getBoundingClientRect();f>m.left-70&&f<m.right+70&&p>m.top-10&&p<m.bottom+70&&(m.bottom+80<d-20?p=m.bottom+80:f=m.right+80)}f=st.clamp(f,64,u-64),p=st.clamp(p,70,d-12),r.style.transform=`translate(${f.toFixed(0)}px, ${p.toFixed(0)}px)`,r.classList.toggle("off",h);let _=Math.hypot(s.pos.x-this.player.pos.x,s.pos.z-this.player.pos.z);this.el.mlabel.textContent=h?(l<0?"\u25C0 ":"")+s.label+(l<0?"":" \u25B6"):s.label,this.el.mdist.textContent=Math.round(_)+" m"}};var et=n=>document.getElementById(n),ne={menu:et("menu"),bar:et("bar"),status:et("status"),play:et("play"),title:et("menuTitle"),hud:et("hud"),hour:et("hour"),hourVal:et("hourVal"),fps:et("fps"),sound:et("sound"),photo:et("photo"),full:et("full"),pause:et("pauseBtn"),hint:et("hint"),touch:et("touch"),knob:et("knob"),joy:et("joy"),run:et("runBtn"),jump:et("jumpBtn"),quality:et("quality"),ips:et("ips"),err:et("err"),journalBtn:et("journalBtn"),bagBtn:et("bagBtn"),rodBtn:et("rodBtn"),actBtn:et("actBtn"),reelBtn:et("reelBtn"),card:et("card"),photoExit:et("photoExit"),tutoReplay:et("tutoReplay"),resetAll:et("resetAll"),journal:et("journal"),bag:et("bag"),bbody:et("bbody"),timeBox:et("timeBox"),fade:et("fade"),fullMenu:et("fullMenu"),soundMenu:et("soundMenu")},_n=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;document.body.classList.toggle("touch",_n);Et.applyBodyClass();function $p(n){console.error(n),ne.err.textContent="Impossible de lancer la 3D sur cet appareil : "+(n&&n.message?n.message:n),ne.err.hidden=!1}var Mi;try{Mi=new oc({canvas:et("c"),antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(n){throw $p(n),n}Mi.toneMapping=Cs;Mi.shadowMap.enabled=!0;Mi.shadowMap.type=As;Mi.setClearColor(0);var ci=new Ss;ci.environmentIntensity=.8;var Ei=new ri(68,innerWidth/innerHeight,.06,5e3);ci.add(Ei);var A={qname:null,q:null,field:null,tex:null,forestTex:null,treeList:null,terrain:null,grass:[],forest:null,rocks:null,pollen:null,lake:null,sky:null,sunVis:null,composer:null,bloom:null,finalPass:null,player:null,audio:new Sc,started:!1,paused:!0,photo:!1,dyn:1,envDirty:!1,envTimer:0,exposure:.5,time:0,baseFov:68,maxDt:.05,fishing:null,hud:null,progress:null,tuto:null,dock:null};function zs(n,e){ne.bar.style.width=Math.round(n*100)+"%",e&&(ne.status.textContent=e)}var ea=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function Vy(){zs(.02,"Sculpture du relief\u2026"),await ea();let n=new pc;await n.generate(e=>zs(.02+e*.5)),A.field=n,Se.uHeight.value=n.texture(),zs(.55,"Peinture des textures\u2026"),await ea(),A.tex=new gc(Mi).bakeAll(),Se.uMacro.value=A.tex.macro,zs(.68,"Plantation de la for\xEAt\u2026"),await ea(),A.forestTex=sp(n),A.treeList=rp(n),zs(.8,"Lever du soleil\u2026"),await ea(),A.sky=new bc(Mi,ci),A.sunVis=new mc(Mi,Se.uHeight.value),A.terrainMat=ip(A.tex,A.forestTex),A.lake=new _c(A.tex.waterN),ci.add(A.lake),ci.add(fp()),A.dock=mp(n,A.tex),ci.add(A.dock),A.player=new Mc(Ei,n,Mi.domElement),A.player.yaw=Math.atan2(-(wi.x-Lt.x),-(wi.z-Lt.z))+.05,A.player.getColliders=(e,t,i)=>{A.forest&&A.forest.colliders(e,t,i),A.rocks&&A.rocks.colliders(e,t,i)},A.player.onStep=(e,t,i)=>A.audio.step(e,t,i),A.player.onUnlock=()=>{!A.paused&&!na()&&Hs()},A.player.bindTouch(ne.touch,ne.knob,ne.joy),A.progress=new Bc,A.hud=new kc(_n),A.fishing=new Uc({scene:ci,camera:Ei,player:A.player,field:n,audio:A.audio,progress:A.progress,sky:A.sky}),A.tuto=new Hc({fishing:A.fishing,player:A.player,progress:A.progress,camera:Ei,isTouch:_n,audio:A.audio,getHour:()=>parseFloat(ne.hour.value),toast:e=>A.hud.toast(e,"gift",3.5),travel:Xy}),A.workshop=new zc({root:ne.bbody,title:ne.bag.querySelector("h2"),fishing:A.fishing,progress:A.progress,isTouch:_n,onEvent:(e,t)=>{e==="guide"&&(A.hud.level(A.progress),Wc()),A.tuto.event(e,t)}}),A.fishing.on(qy),A.player.onJump=()=>A.tuto.event("jump"),A.hud.level(A.progress),A.hud.bait(A.fishing.rig,A.progress.d.vifs),Wc(),ra(parseFloat(ne.hour.value)),zs(.9,"Mise en place\u2026"),await ea(),Ou(Wy()),A.player.update(0),zs(1,""),ne.status.textContent="",ne.menu.classList.add("ready"),ne.play.disabled=!1,ne.play.focus()}function Wy(){let n=null;try{n=localStorage.getItem("lac-qualite")}catch{}return du[n]?n:Zf()}function Ou(n){let e=du[n];A.qname=n,A.q=e;try{localStorage.setItem("lac-qualite",n)}catch{}for(let s of ne.quality.querySelectorAll("button"))s.setAttribute("aria-pressed",s.dataset.q===n?"true":"false");A.terrain&&(ci.remove(A.terrain),A.terrain.geometry.dispose()),A.terrain=new Ve(tp(A.field,e.terrainSeg),A.terrainMat),A.terrain.receiveShadow=!0,ci.add(A.terrain);for(let s of A.grass)ci.remove(s),s.geometry.dispose(),s.material.dispose();A.grass=[vu(e.grassNear,A.forestTex)],e.grassFar&&A.grass.push(vu(e.grassFar,A.forestTex)),A.grass.forEach(s=>ci.add(s)),A.forest&&A.forest.dispose(),A.forest=new xc(ci,A.treeList,A.tex,e),A.forest.update(A.player.pos,!0),A.rocks&&A.rocks.dispose(),A.rocks=new vc(ci,A.field,A.tex,e.rocks),A.pollen&&(ci.remove(A.pollen),A.pollen.geometry.dispose(),A.pollen.material.dispose()),A.pollen=dp(e.particles),ci.add(A.pollen),A.pollen.renderOrder=2,A.lake.hidden=[...A.grass,A.pollen,...A.fishing.fx.hiddenInReflection];let t=A.sky.sun;t.shadow.mapSize.set(e.shadow,e.shadow),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null),A.composer&&(A.composer.renderTarget1.dispose(),A.composer.renderTarget2.dispose());let i=new bt(4,4,{type:Tt,samples:e.msaa});A.composer=new hc(Mi,i),A.composer.addPass(new uc(ci,Ei)),A.bloom=null,e.bloom&&(A.bloom=new Pr(new ve(256,256),.12,.5,6),A.composer.addPass(A.bloom)),A.composer.addPass(new dc),A.finalPass=new Cr({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 d = vUv - 0.5;
        c.rgb *= 1.0 - dot(d, d) * 0.6;
        float n = fract(sin(dot(vUv * 913.7 + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
        c.rgb += (n - 0.5) * 0.014;
        gl_FragColor = c;
      }`}),A.composer.addPass(A.finalPass),Vc(),A.forest.update(A.player.pos,!0)}function Vc(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,A.q?A.q.pixelRatio:1)*A.dyn;Ei.aspect=n/e,A.baseFov=n/e<.8?78:68,Ei.fov=A.baseFov,Ei.updateProjectionMatrix(),A.fishing&&A.fishing.fx.setPixelScale(3.1*e*t/720),Mi.setPixelRatio(t),Mi.setSize(n,e,!1),A.composer&&(A.composer.setPixelRatio(t),A.composer.setSize(n,e)),A.lake&&A.q&&A.lake.setSize(n*t,e*t,A.q.water)}addEventListener("resize",Vc);function ra(n){A.sky.setHour(n),Se.uSunVis.value=A.sunVis.bake(A.sky.dir),A.envDirty=!0;let e=Math.floor(n),t=Math.floor((n-e)*60);ne.hourVal.textContent=_n?`${e}h${String(t).padStart(2,"0")}`:`${e} h ${String(t).padStart(2,"0")}`,A.audio.day=st.smoothstep(A.sky.dir.y,-.05,.12)}ne.hour.addEventListener("input",()=>ra(parseFloat(ne.hour.value)));ne.quality.addEventListener("click",n=>{let e=n.target.closest("button[data-q]");!e||e.dataset.q===A.qname||!A.field||(ne.status.textContent="Changement de qualit\xE9\u2026",setTimeout(()=>{Ou(e.dataset.q),ne.status.textContent=""},30))});var $y=()=>{try{return localStorage.getItem("lac-ips")==="30"?30:60}catch{return 60}};A.ips=$y();var qp=()=>ne.ips.querySelectorAll("button[data-ips]").forEach(n=>n.setAttribute("aria-pressed",String(+n.dataset.ips===A.ips)));qp();ne.ips.addEventListener("click",n=>{let e=n.target.closest("button[data-ips]");if(e){A.ips=+e.dataset.ips;try{localStorage.setItem("lac-ips",String(A.ips))}catch{}qp()}});async function zr(){if(!A.field)return;A.audio.start(),ne.status.textContent="";let n=!A.started;A.started=!0,A.paused=!1,A.player.enabled=!0,ne.menu.classList.add("hidden"),ne.title.textContent="Pause",ne.play.textContent="Reprendre",document.body.classList.add("playing");let e=!0;!_n&&Et.device!=="pad"&&(e=await A.player.lock()),A.lockFailed=!e,(n||A.tutoRestart)&&!A.progress.d.tutoDone&&A.tuto.start(A.tutoRestart?0:A.progress.d.tuto),A.tutoRestart=!1,Wc();let t="";e?A.tuto.active||(t=Et.device==="touch"?"Touche Canne pour p\xEAcher \xB7 carnet et atelier de montage en haut":`${Ce("rod")} canne \xB7 ${Ce("action")} lancer, ferrer, mouliner \xB7 ${Ce("journal")} carnet \xB7 ${Ce("bag")} montage \xB7 ${Ce("menu")} menu`):t="Souris non captur\xE9e : clic maintenu pour regarder (clic droit quand la canne est sortie)",ne.hint.innerHTML=t,ne.hint.classList.toggle("show",!!t),clearTimeout(A.hintT),A.hintT=setTimeout(()=>ne.hint.classList.remove("show"),7e3)}function Hs(){A.paused=!0,A.player.enabled=!1,A.player.keys.clear(),A.fishing&&A.fishing.release(),ne.actBtn.classList.remove("held"),ne.menu.classList.remove("hidden"),document.body.classList.remove("playing"),$c(),Wc(),document.pointerLockElement&&document.exitPointerLock()}function Wc(){A.progress&&(ne.tutoReplay.hidden=!A.started&&!A.progress.d.tutoDone&&A.progress.d.tuto===0,ne.resetAll.hidden=A.progress.d.catches===0&&!A.started)}function qy(n,e){let t=A.hud;n==="toast"&&t.toast(e.html||e.text,e.kind,e.dur,!!e.html),n==="nibble"&&Et.rumble(0,.3,90),n==="bite"&&Et.rumble(.55,.8,260),n==="hook"&&Et.rumble(.9,.4,220),n==="cast"&&Et.rumble(.15,.35,120),n==="landed"&&Et.rumble(.25,.25,160),n==="lost"&&Et.rumble(1,1,380),n==="state"&&(document.body.classList.toggle("rod",e!=="off"),(e==="charging"||e==="off"||e==="fight")&&t.hideCard()),n==="landed"&&t.showCard(e.fish,e),n==="decided"&&(t.cardResult(e),t.level(A.progress),e.levelUp&&t.toast(`Niveau ${e.levelUp} !`,"gift",3),t.bait(A.fishing.rig,A.progress.d.vifs),A.hud.isOpen("bag")&&A.workshop.render()),(n==="gear"||n==="run")&&t.bait(A.fishing.rig,A.progress.d.vifs),n==="state"&&(e==="ready"||e==="waiting")&&A.hud.isOpen("bag")&&A.workshop.render(),A.tuto.event(n,e)}function rn(n,e){let t=e!==void 0?e:!A.hud.isOpen(n);if(t&&($c(n),n==="journal"?A.hud.renderJournal(A.progress):A.workshop.render(),A.fishing.release()),A.hud.isOpen(n)===t)return;A.hud.open(n,t),n==="bag"&&!t&&A.workshop.onClose();let i=na();document.body.classList.toggle("modal-on",i),i?(A.player.keys.clear(),A.player.enabled=!1,document.pointerLockElement&&(A.relock=!0,document.exitPointerLock())):A.started&&!A.paused&&(A.player.enabled=!0,A.relock&&!_n&&A.player.lock(),A.relock=!1),A.tuto.event(n,t)}function $c(n){for(let e of["journal","bag"])e!==n&&A.hud&&A.hud.isOpen(e)&&rn(e,!1)}var na=()=>A.hud&&(A.hud.isOpen("journal")||A.hud.isOpen("bag"));ne.play.addEventListener("click",zr);ne.pause.addEventListener("click",Hs);function zu(){A.audio.setMuted(!A.audio.muted);let n=A.audio.muted?"Son coup\xE9":"Son";ne.sound.setAttribute("aria-pressed",A.audio.muted?"false":"true"),ne.sound.setAttribute("aria-label",n),ne.sound.querySelector(".lb").textContent=n,ne.soundMenu.textContent=A.audio.muted?"Son : coup\xE9":"Son : activ\xE9"}ne.sound.addEventListener("click",zu);ne.soundMenu.addEventListener("click",zu);ne.photo.addEventListener("click",()=>sa());ne.photoExit.addEventListener("click",()=>sa());ne.journalBtn.addEventListener("click",()=>rn("journal"));ne.bagBtn.addEventListener("click",()=>rn("bag"));for(let n of["journal","bag"])ne[n].addEventListener("click",e=>{(e.target===ne[n]||e.target.closest("[data-close]"))&&rn(n,!1)});ne.card.addEventListener("click",n=>{n.target.closest("#keepBtn")&&A.fishing.decide(!0),n.target.closest("#relBtn")&&A.fishing.decide(!1)});ne.tutoReplay.addEventListener("click",()=>{A.progress.d.tutoDone=!1,A.progress.d.tuto=0,A.progress.save(),A.tutoRestart=!0,A.tuto.active&&A.tuto.finish(),zr()});ne.resetAll.addEventListener("click",()=>{if(ne.resetAll.dataset.confirm!=="1"){ne.resetAll.dataset.confirm="1",ne.resetAll.textContent="Effacer toute la progression ? Clique pour confirmer",setTimeout(()=>{ne.resetAll.dataset.confirm="",ne.resetAll.textContent="Nouvelle partie"},4e3);return}ne.resetAll.dataset.confirm="",ne.resetAll.textContent="Nouvelle partie",A.fishing.busy&&A.fishing.reelIn(),A.progress.reset(),A.fishing.setRig({...tn},!0,!0),A.workshop.g&&A.workshop.quitGuide(!1),A.hud.level(A.progress),A.tutoRestart=!0,A.tuto.active&&A.tuto.finish(),zr()});ne.rodBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),A.fishing.toggleRod()});ne.reelBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),A.fishing.reelIn()});ne.actBtn.addEventListener("pointerdown",n=>{n.stopPropagation();try{ne.actBtn.setPointerCapture(n.pointerId)}catch{}ne.actBtn.classList.add("held"),A.fishing.press()});var Xp=()=>{ne.actBtn.classList.remove("held"),A.fishing.release()};ne.actBtn.addEventListener("pointerup",Xp);ne.actBtn.addEventListener("pointercancel",Xp);Mi.domElement.addEventListener("pointerdown",n=>{n.pointerType==="touch"||A.paused||!A.started||na()||(!A.player.locked&&!_n&&!A.lockFailed&&A.player.lock().then(e=>{e||(A.lockFailed=!0)}),n.button===0&&(A.player.locked||A.fishing.state!=="off")&&A.fishing.press())});addEventListener("pointerup",n=>{n.pointerType==="touch"||n.button!==0||A.fishing&&A.fishing.release()});async function Yp(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ne.full.hidden=!0,ne.fullMenu.hidden=!0}}ne.full.addEventListener("click",Yp);ne.fullMenu.addEventListener("click",Yp);ne.fullMenu.hidden=!(_n&&document.fullscreenEnabled);if(_n){let n=0,e=()=>{clearTimeout(n),ne.timeBox.classList.remove("open")},t=o=>{clearTimeout(n),n=setTimeout(e,o)};ne.timeBox.addEventListener("click",o=>{o.target.closest(".pop")||(o.preventDefault(),ne.timeBox.classList.toggle("open")?t(5e3):e())}),ne.hour.addEventListener("input",()=>t(2500));let i=null,s=o=>{let a=ne.hour.getBoundingClientRect(),l=parseFloat(ne.hour.min),c=parseFloat(ne.hour.max),h=l+st.clamp((o-a.left)/a.width,0,1)*(c-l);ne.hour.value=String(h),ra(h),t(2500)};ne.hour.addEventListener("pointerdown",o=>{if(o.pointerType==="touch"){o.preventDefault(),i=o.pointerId;try{ne.hour.setPointerCapture(o.pointerId)}catch{}s(o.clientX)}}),ne.hour.addEventListener("pointermove",o=>{o.pointerId===i&&s(o.clientX)});let r=o=>{o.pointerId===i&&(i=null)};ne.hour.addEventListener("pointerup",r),ne.hour.addEventListener("pointercancel",r),document.addEventListener("pointerdown",o=>{ne.timeBox.contains(o.target)||e()},!0)}function Xy(){A.fishing.busy||(ne.fade.classList.add("on"),setTimeout(()=>{let n=A.player;n.pos.set(Ne.x+Ne.ux*(Ne.len-2),Ne.top,Ne.z+Ne.uz*(Ne.len-2)),n.vel.set(0,0,0),n.yaw=Math.atan2(-Ne.ux,-Ne.uz),n.pitch=-.03,ne.fade.classList.remove("on")},420))}function sa(){A.photo=!A.photo,document.body.classList.toggle("photo",A.photo),A.tuto&&A.tuto.event("photo",A.photo)}ne.run.addEventListener("pointerdown",n=>{n.stopPropagation(),A.player.touchRun=!A.player.touchRun,ne.run.setAttribute("aria-pressed",String(A.player.touchRun))});ne.jump.addEventListener("pointerdown",n=>{n.stopPropagation(),A.player.jumpReq=!0});var Fi=(n,e)=>n.key&&n.key.length===1&&/[a-z]/i.test(n.key)?n.key.toLowerCase()===e:n.code==="Key"+e.toUpperCase();addEventListener("keydown",n=>{if(!A.started)return;if(n.code==="Escape"&&!A.paused&&!A.player.locked){na()?$c():Hs();return}if(A.paused)return;if(A.tuto.key(n.code,Fi(n,"p"))){n.preventDefault();return}let e=A.fishing;if(!n.repeat&&(Fi(n,"f")&&e.toggleRod(),Fi(n,"e")&&!na()&&e.press(),Fi(n,"r")&&e.reelIn(),Fi(n,"g")&&e.decide(!0),Fi(n,"j")&&rn("journal"),Fi(n,"b")&&rn("bag"),A.hud.isOpen("bag"))){let t=/^(?:Digit|Numpad)([1-7])$/.exec(n.code);t&&!A.workshop.g&&(A.fishing.busy?A.hud.toast(`Ram\xE8ne d'abord ta ligne ${Ce("reel")}`,"warn",2.6,!0):A.workshop.presetIndex(Number(t[1])-1))}Fi(n,"h")&&sa(),Fi(n,"m")&&zu(),(Fi(n,"t")||Fi(n,"y"))&&Bu(Fi(n,"t")?.25:-.25)});addEventListener("keyup",n=>{Fi(n,"e")&&A.fishing&&A.fishing.release()});function Bu(n){let e=parseFloat(ne.hour.value)+n;ne.hour.value=String(st.clamp(e,parseFloat(ne.hour.min),parseFloat(ne.hour.max))),ra(parseFloat(ne.hour.value))}var vn={held:!1,hourT:0};function Yy(){return ne.menu.classList.contains("hidden")?A.hud&&A.hud.isOpen("bag")?ne.bag:A.hud&&A.hud.isOpen("journal")?ne.journal:null:ne.menu}function Zy(n){let e=Et,t=A.player,i=A.fishing;if(A.padLean=0,t.pad.set(0,0),!e.poll(n)||!i)return;let s=Yy();if(s){if(vn.held&&(vn.held=!1,i.release()),e.pressed("MENU")){A.paused?zr():Hs();return}if(s!==ne.menu&&e.pressed("LB")){rn("bag");return}if(s!==ne.menu&&e.pressed("RB")){rn("journal");return}e.navigate(s,n,()=>{s===ne.menu?A.started&&zr():$c()});return}if(e.navigate(null,n),!A.started||A.paused)return;if(e.pressed("MENU")){Hs();return}if(A.photo&&(e.pressed("B")||e.pressed("VIEW"))){sa();return}let r=A.tuto,o=i.state==="fight";t.pad.set(e.ls.x,-e.ls.y),e.pressed("L3")&&(t.padRun=!t.padRun),Math.hypot(e.ls.x,e.ls.y)<.15&&(t.padRun=!1);let a=e.rs.x*Math.abs(e.rs.x),l=e.rs.y*Math.abs(e.rs.y);(a||l)&&t.look(o?0:a*2.6*n/t.sens,l*1.7*n/t.sens),o&&(A.padLean=st.clamp(e.ls.x+e.rs.x,-1,1));let c=r.active&&r.isInfo();e.pressed("A")&&(c?r.info():i.state==="off"&&(t.jumpReq=!0));let h=i.state!=="off"&&(e.down("RT")||e.down("A")&&!c);h&&!vn.held?(vn.held=!0,i.press()):!h&&vn.held&&(vn.held=!1,i.release()),e.pressed("RT")&&i.state==="off"&&(i.press(),i.release()),e.pressed("Y")&&i.toggleRod(),e.pressed("B")&&i.reelIn(),e.pressed("X")&&(i.state==="caught"?i.decide(!0):r.active&&r.canGo()&&r.travel()),e.pressed("LB")&&rn("bag"),e.pressed("RB")&&rn("journal"),e.pressed("VIEW")&&sa(),e.pressed("UP")&&r.active&&r.skip();let u=(e.down("RIGHT")?1:0)-(e.down("LEFT")?1:0);if(u&&(e.pressed("RIGHT")||e.pressed("LEFT"))?(Bu(u*.25),vn.hourT=.45):u&&(vn.hourT-=n,vn.hourT<=0&&(Bu(u*.25),vn.hourT=.12)),o&&i.fight){let d=i.fight;e.hum(st.clamp((d.tension-.7)*2.4,0,1),d.slipping?.45:st.clamp(d.tension*.22,0,.25))}}Et.on(n=>{n==="device"&&(A.hud&&A.hud.refresh(),A.tuto&&A.tuto.refresh(),A.hud&&A.hud.isOpen("bag")&&A.workshop.render(),ne.hint.classList.contains("show")&&ne.hint.classList.remove("show")),n==="disconnect"&&A.started&&!A.paused&&(Hs(),ne.status.textContent="Manette d\xE9connect\xE9e : rebranche-la, puis appuie sur P\xEAcher.")});var Uu=performance.now(),Gc=0,ku=0,ta=0,ia=0;function Zp(n){if(requestAnimationFrame(Zp),!A.composer||A.ips<60&&n-Uu<1e3/A.ips-4)return;let e=Math.max(0,(n-Uu)/1e3),t=Math.min(e,A.maxDt);if(Uu=n,A.time+=t,Se.uTime.value=A.time,A.started||(A.player.yaw+=Math.sin(A.time*.12)*6e-4),Zy(t),A.fishing&&(A.player.joyLean=A.fishing.state==="fight"),A.player.update(A.paused?0:t),A.started&&!A.paused){let r=A.player.keys,o=A.fishing,a=A.player,l=(r.has("KeyD")||r.has("ArrowRight")?1:0)-(r.has("KeyA")||r.has("ArrowLeft")?1:0);o.leanKeys=o.state==="fight"?st.clamp(l+(A.padLean||0)+(a.joyLean?a.joy.x:0),-1,1):0,o.exposure=A.exposure,o.update(t),A.tuto.update(t)}if(A.fishing&&A.started){let r=A.fishing,o=A.hud;o.prompt(r.state,r.baitId,r),o.power(r.state==="charging"?r.power:null),o.fight(r.state==="fight"?r.fight:null,r.lean),o.tick(t),document.body.classList.toggle("fighting",r.state==="fight"),document.body.classList.toggle("caught",r.state==="landing"||r.state==="caught"||o.el.card.classList.contains("show")),!A.walked&&A.player.moved>40&&(A.walked=!0,document.body.classList.add("walked"));let a=A.baseFov*(1-.13*r.zoom);Math.abs(Ei.fov-a)>.01&&(Ei.fov=a,Ei.updateProjectionMatrix())}Se.uCamPos.value.copy(Ei.position),Se.uPlayer.value.copy(A.player.pos),A.forest.update(Ei.position),A.sky.followShadow(A.player.pos,A.q.shadowSize),A.sky.tick(A.time),A.envDirty?(A.envTimer-=t,A.envTimer<=0&&(A.sky.updateEnvironment(),A.envDirty=!1,A.envTimer=.25)):A.envTimer=Math.max(0,A.envTimer-t),A.exposure+=(A.sky.exposure-A.exposure)*(1-Math.exp(-t*2.5)),Mi.toneMappingExposure=A.exposure,A.finalPass.uniforms.uTime.value=A.time,A.bloom&&(A.bloom.strength=.08+.06*st.smoothstep(.25-A.sky.dir.y,0,.25));let i=.5+.5*Math.sin(A.time*.23)*Math.sin(A.time*.071+1.3),s=st.smoothstep(4-A.field.sample(A.player.pos.x,A.player.pos.z),0,3.5);if(A.audio.update(A.time,i,s),A.composer.render(t),Gc+=e,ku++,Gc>1){let r=ku/Gc;if(ne.fps.textContent=Math.round(r)+" i/s",A.started&&!A.paused){let o=A.ips||60;r<o*.63?(ta++,ia=0):r>o*.95?(ia++,ta=0):(ta=0,ia=0),ta>=2&&A.dyn>.6&&(A.dyn=Math.max(.6,A.dyn-.1),Vc(),ta=0),ia>=4&&A.dyn<1&&(A.dyn=Math.min(1,A.dyn+.1),Vc(),ia=0)}Gc=0,ku=0}}Vy().then(()=>requestAnimationFrame(Zp)).catch($p);window.__lac={S:A,U:Se,scene:ci,camera:Ei,renderer:Mi,setHour:ra,applyQuality:Ou,start:zr,pause:Hs,toggleModal:rn,input:Et};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
