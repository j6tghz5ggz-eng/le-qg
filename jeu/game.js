(()=>{var Zd=0,Oh=1,Kd=2;var Ds=1,jd=2,Tr=3,us=0,di=1,ai=2,Vn=0,Ar=1,rn=2,zh=3,Hh=4,El=5;var Fs=100,Jd=101,Qd=102,ef=103,tf=104,nf=200,Ro=201,sf=202,rf=203,Gh=204,Rr=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,df=212,ff=213,pf=214,Xa=0,Ya=1,Za=2,fr=3,Ka=4,ja=5,Ja=6,Qa=7,Vh=0,mf=1,gf=2,xn=0,Co=1,Po=2,Io=3,Ns=4,Lo=5,Do=6,Fo=7;var Wh=300,Us=301,Cr=302,Tl=303,Al=304,fn=1e3,Gi=1001,el=1002,oi=1003,vf=1004;var No=1005;var At=1006,Rl=1007;var Wi=1008;var yi=1009,$h=1010,qh=1011,Pr=1012,Cl=1013,on=1014,$i=1015,Rt=1016,Pl=1017,Il=1018,ks=1020,Xh=35902,Yh=35899,Zh=1021,Kh=1022,Ui=1023,Bn=1026,Wn=1027,ds=1028,Ll=1029,fs=1030,Dl=1031;var Fl=1033,Uo=33776,ko=33777,Bo=33778,Oo=33779,Nl=35840,Ul=35841,kl=35842,Bl=35843,Ol=36196,zl=37492,Hl=37496,Gl=37488,Vl=37489,zo=37490,Wl=37491,$l=37808,ql=37809,Xl=37810,Yl=37811,Zl=37812,Kl=37813,jl=37814,Jl=37815,Ql=37816,ec=37817,tc=37818,ic=37819,nc=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,Ho=36285,hc=36286;var oo=2300,tl=2301,$a=2302,Ih=2303,Lh=2400,Dh=2401,Fh=2402;var xf=3200;var uc=0,_f=1,$n="",Zt="srgb",ao="srgb-linear",lo="linear",mt="srgb";var qa=7680;var yf=519,bf=512,Mf=513,Sf=514,jh=515,wf=516,Ef=517,Jh=518,Qh=519,eu=35044,_n=35048;var tu="300 es",Vi=2e3,pr=2001;function Am(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=co("canvas");return n.style.display="block",n}var gd={},mr=null;function ho(...n){let e="THREE."+n.shift();mr?mr("log",e,...n):console.log(e,...n)}function Af(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Af(n);let e="THREE."+n.shift();if(mr)mr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=Af(n);let e="THREE."+n.shift();if(mr)mr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Cs(...n){let e=n.join(" ");e in gd||(gd[e]=!0,Ue(...n))}function Rf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Cf={[Xa]:Xa,[Za]:Ja,[Ka]:Ka,[fr]:ja,[Ya]:Ya,[Ja]:Za,[Qa]:Qa,[ja]:fr},pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,so=Math.PI/180,gr=180/Math.PI;function ps(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]+"-"+xi[e&255]+xi[e>>8&255]+"-"+xi[e>>16&15|64]+xi[e>>24&255]+"-"+xi[t&63|128]+xi[t>>8&255]+"-"+xi[t>>16&255]+xi[t>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function iu(n,e){return(n%e+e)%e}function Cm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Pm(n,e,t){return n!==e?(t-n)/(e-n):0}function ro(n,e,t){return(1-t)*n+t*e}function Im(n,e,t,i){return ro(n,e,1-Math.exp(-t*i))}function Lm(n,e=1){return e-Math.abs(iu(n,e*2)-e)}function Dm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Nm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Um(n,e){return n+Math.random()*(e-n)}function km(n){return n*(.5-Math.random())}function Bm(n){n!==void 0&&(vd=n);let e=vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(n){return n*so}function zm(n){return n*gr}function Hm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Gm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(n,e){if(e.constructor===Float32Array)return n;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ru(n,e){if(e.constructor===Float32Array)return n;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var it={DEG2RAD:so,RAD2DEG:gr,generateUUID:ps,clamp:et,euclideanModulo:iu,mapLinear:Cm,inverseLerp:Pm,lerp:ro,damp:Im,pingpong:Lm,smoothstep:Dm,smootherstep:Fm,randInt:Nm,randFloat:Um,randFloatSpread:km,seededRandom:Bm,degToRad:Om,radToDeg:zm,isPowerOfTwo:Hm,ceilPowerOfTwo:Gm,floorPowerOfTwo:nu,setQuaternionFromProperEuler:Vm,normalize:ru,denormalize:su},hu=class hu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hu.prototype.isVector2=!0;var _e=hu,Gt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S,l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+_*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uu=class uu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uu.prototype.isVector3=!0;var C=uu,ch=new C,xd=new Gt,du=class du{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],y=s[1],S=s[4],x=s[7],w=s[2],b=s[5],v=s[8];return r[0]=o*_+a*y+l*w,r[3]=o*p+a*S+l*b,r[6]=o*m+a*x+l*v,r[1]=c*_+h*y+d*w,r[4]=c*p+h*S+d*b,r[7]=c*m+h*x+d*v,r[2]=u*_+f*y+g*w,r[5]=u*p+f*S+g*b,r[8]=u*m+f*x+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(e,t)),this}rotate(e){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-e)),this}translate(e,t){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};du.prototype.isMatrix3=!0;var Ge=du,hh=new Ge,_d=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){let n={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ao]:{primaries:e,whitePoint:i,transfer:lo,toXYZ:_d,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:_d,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}var tt=Wm();function kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ys,il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ys===void 0&&(Ys=co("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(kn(t[i]/255)*255):t[i]=kn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$m=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uh(s[o].image)):r.push(uh(s[o]))}else r=uh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var qm=0,dh=new C,wi=class n extends pn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=At,o=Wi,a=Ui,l=yi,c=n.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ps(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fn:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fn:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wi.DEFAULT_IMAGE=null;wi.DEFAULT_MAPPING=Wh;wi.DEFAULT_ANISOTROPY=1;var fu=class fu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(f+1)/2,w=(m+1)/2,b=(h+u)/4,v=(d+_)/4,M=(g+p)/4;return S>x&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=v/i):x>w?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=b/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=M/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fu.prototype.isVector4=!0;var bt=fu,nl=class extends pn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wt=class extends nl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},uo=class extends wi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends wi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wl=class wl{constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,_,p)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,Ym)}lookAt(e,t,i){let s=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Qn.crossVectors(i,Ii),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Qn.crossVectors(i,Ii)),Qn.normalize(),va.crossVectors(Ii,Qn),s[0]=Qn.x,s[4]=va.x,s[8]=Ii.x,s[1]=Qn.y,s[5]=va.y,s[9]=Ii.y,s[2]=Qn.z,s[6]=va.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],y=i[3],S=i[7],x=i[11],w=i[15],b=s[0],v=s[4],M=s[8],I=s[12],R=s[1],L=s[5],F=s[9],B=s[13],D=s[2],z=s[6],G=s[10],W=s[14],O=s[3],U=s[7],V=s[11],j=s[15];return r[0]=o*b+a*R+l*D+c*O,r[4]=o*v+a*L+l*z+c*U,r[8]=o*M+a*F+l*G+c*V,r[12]=o*I+a*B+l*W+c*j,r[1]=h*b+d*R+u*D+f*O,r[5]=h*v+d*L+u*z+f*U,r[9]=h*M+d*F+u*G+f*V,r[13]=h*I+d*B+u*W+f*j,r[2]=g*b+_*R+p*D+m*O,r[6]=g*v+_*L+p*z+m*U,r[10]=g*M+_*F+p*G+m*V,r[14]=g*I+_*B+p*W+m*j,r[3]=y*b+S*R+x*D+w*O,r[7]=y*v+S*L+x*z+w*U,r[11]=y*M+S*F+x*G+w*V,r[15]=y*I+S*B+x*W+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],y=l*f-c*u,S=a*f-c*d,x=a*u-l*d,w=o*f-c*h,b=o*u-l*h,v=o*d-a*h;return t*(_*y-p*S+m*x)-i*(g*y-p*w+m*b)+s*(g*S-_*w+m*v)-r*(g*x-_*b+p*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=t*a-i*o,S=t*l-s*o,x=t*c-r*o,w=i*l-s*a,b=i*c-r*a,v=s*c-r*l,M=h*_-d*g,I=h*p-u*g,R=h*m-f*g,L=d*p-u*_,F=d*m-f*_,B=u*m-f*p,D=y*B-S*F+x*L+w*R-b*I+v*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return e[0]=(a*B-l*F+c*L)*z,e[1]=(s*F-i*B-r*L)*z,e[2]=(_*v-p*b+m*w)*z,e[3]=(u*b-d*v-f*w)*z,e[4]=(l*R-o*B-c*I)*z,e[5]=(t*B-s*R+r*I)*z,e[6]=(p*x-g*v-m*S)*z,e[7]=(h*v-u*x+f*S)*z,e[8]=(o*F-a*R+c*M)*z,e[9]=(i*R-t*F-r*M)*z,e[10]=(g*b-_*x+m*y)*z,e[11]=(d*x-h*b-f*y)*z,e[12]=(a*I-o*L-l*M)*z,e[13]=(t*L-i*I+s*M)*z,e[14]=(_*S-g*w-p*y)*z,e[15]=(h*w-d*S+u*y)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,_=o*h,p=o*d,m=a*d,y=l*c,S=l*h,x=l*d,w=i.x,b=i.y,v=i.z;return s[0]=(1-(_+m))*w,s[1]=(f+x)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(u+m))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(g+S)*v,s[9]=(p-y)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ji.copy(this);let c=1/o,h=1/a,d=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=d,ji.elements[9]*=d,ji.elements[10]*=d,t.setFromRotationMatrix(ji),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Vi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Vi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===pr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Vi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Vi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===pr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wl.prototype.isMatrix4=!0;var Xe=wl,Zs=new C,ji=new Xe,Xm=new C(0,0,0),Ym=new C(1,1,1),Qn=new C,va=new C,Ii=new C,bd=new Xe,Md=new Gt,Ei=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zm=0,Sd=new C,Ks=new Gt,Pn=new Xe,xa=new C,Yr=new C,Km=new C,jm=new Gt,wd=new C(1,0,0),Ed=new C(0,1,0),Td=new C(0,0,1),Ad={type:"added"},Jm={type:"removed"},js={type:"childadded",child:null},fh={type:"childremoved",child:null},Kt=class n extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Ei,i=new Gt,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ge}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(wd,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return Sd.copy(e).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wd,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xa.copy(e):xa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Yr,xa,this.up):Pn.lookAt(xa,Yr,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ad),js.child=e,this.dispatchEvent(js),js.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ad),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new C(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},_a={h:0,s:0,l:0};function ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=iu(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ph(o,r,e+1/3),this.g=ph(o,r,e),this.b=ph(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=Pf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return tt.workingToColorSpace(_i.copy(this),e),Math.round(et(_i.r*255,0,255))*65536+Math.round(et(_i.g*255,0,255))*256+Math.round(et(_i.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(_i.copy(this),t);let i=_i.r,s=_i.g,r=_i.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=Zt){tt.workingToColorSpace(_i.copy(this),e);let t=_i.r,i=_i.g,s=_i.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(_a);let i=ro(es.h,_a.h,t),s=ro(es.s,_a.s,t),r=ro(es.l,_a.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new Ee;Ee.NAMES=Pf;var Ps=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ji=new C,In=new C,mh=new C,Ln=new C,Js=new C,Qs=new C,Rd=new C,gh=new C,vh=new C,xh=new C,_h=new bt,yh=new bt,bh=new bt,Nn=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ji.subVectors(e,t),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ji.subVectors(s,t),In.subVectors(i,t),mh.subVectors(e,t);let o=Ji.dot(Ji),a=Ji.dot(In),l=Ji.dot(mh),c=In.dot(In),h=In.dot(mh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return _h.setScalar(0),yh.setScalar(0),bh.setScalar(0),_h.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,i),bh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(bh,r.z),o}static isFrontFacing(e,t,i,s){return Ji.subVectors(i,t),In.subVectors(e,t),Ji.cross(In).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Ji.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,i),Qs.subVectors(r,i),gh.subVectors(e,i);let l=Js.dot(gh),c=Qs.dot(gh);if(l<=0&&c<=0)return t.copy(i);vh.subVectors(e,s);let h=Js.dot(vh),d=Qs.dot(vh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Js,o);xh.subVectors(e,r);let f=Js.dot(xh),g=Qs.dot(xh);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Qs,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Rd.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Rd,a);let m=1/(p+_+u);return o=_*m,a=u*m,t.copy(i).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qi):Qi.fromBufferAttribute(r,o),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ya.copy(i.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),ba.subVectors(this.max,Zr),er.subVectors(e.a,Zr),tr.subVectors(e.b,Zr),ir.subVectors(e.c,Zr),ts.subVectors(tr,er),is.subVectors(ir,tr),Es.subVectors(er,ir);let t=[0,-ts.z,ts.y,0,-is.z,is.y,0,-Es.z,Es.y,ts.z,0,-ts.x,is.z,0,-is.x,Es.z,0,-Es.x,-ts.y,ts.x,0,-is.y,is.x,0,-Es.y,Es.x,0];return!Mh(t,er,tr,ir,ba)||(t=[1,0,0,0,1,0,0,0,1],!Mh(t,er,tr,ir,ba))?!1:(Ma.crossVectors(ts,is),t=[Ma.x,Ma.y,Ma.z],Mh(t,er,tr,ir,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new C,new C,new C,new C,new C,new C,new C,new C],Qi=new C,ya=new mn,er=new C,tr=new C,ir=new C,ts=new C,is=new C,Es=new C,Zr=new C,ba=new C,Ma=new C,Ts=new C;function Mh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ts.fromArray(n,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Un=e0();function e0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function t0(n){Math.abs(n)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),n=et(n,-65504,65504),Un.floatView[0]=n;let e=Un.uint32View[0],t=e>>23&511;return Un.baseTable[t]+((e&8388607)>>Un.shiftTable[t])}function i0(n){let e=n>>10;return Un.uint32View[0]=Un.mantissaTable[Un.offsetTable[e]+(n&1023)]+Un.exponentTable[e],Un.floatView[0]}var po=class{static toHalfFloat(e){return t0(e)}static fromHalfFloat(e){return i0(e)}},Ht=new C,Sa=new _e,n0=0,Ze=class extends pn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=eu,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ru(e,this.array)}};var mo=class extends Ze{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var go=class extends Ze{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var He=class extends Ze{constructor(e,t,i){super(new Float32Array(e),t,i)}},s0=new mn,Kr=new C,Sh=new C,ui=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):s0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Sh)),this.expandByPoint(Kr.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},r0=0,Hi=new Xe,wh=new Kt,nr=new C,Li=new mn,jr=new mn,si=new C,Qe=class n extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Am(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,i){return Hi.makeTranslation(e,t,i),this.applyMatrix4(Hi),this}scale(e,t,i){return Hi.makeScale(e,t,i),this.applyMatrix4(Hi),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(si.addVectors(Li.min,jr.min),Li.expandByPoint(si),si.addVectors(Li.max,jr.max),Li.expandByPoint(si)):(Li.expandByPoint(jr.min),Li.expandByPoint(jr.max))}Li.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)si.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(si));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)si.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),si.add(nr)),s=Math.max(s,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new C,l[I]=new C;let h=new C,d=new C,u=new C,f=new _e,g=new _e,_=new _e,p=new C,m=new C;function y(I,R,L){c[I]=c[R]=c[L]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(F),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(F),a[I].add(p),a[R].add(p),a[L].add(p),l[I].add(m),l[R].add(m),l[L].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,R=S.length;I<R;++I){let L=S[I],F=L.start,B=L.count;for(let D=F,z=F+B;D<z;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new C,w=new C,b=new C,v=new C;function M(I){b.fromBufferAttribute(s,I),v.copy(b);let R=a[I];x.copy(R),x.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(v,R);let F=w.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,F)}for(let I=0,R=i.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Ze(u,h,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Cd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ps()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Si=new C,_r=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.applyMatrix4(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.applyNormalMatrix(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.transformDirection(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ze(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ru(e,this.data.array)}},Eh=new C,o0=new C,a0=new Ge,Di=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Eh.subVectors(i,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a0.getNormalMatrix(e),s=this.coplanarPoint(Eh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},l0=0,en=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Ar,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Rr,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,Jr=new C,rr=new C,or=new C,ar=new _e,Qr=new _e,If=new Xe,wa=new C,eo=new C,Ea=new C,Pd=new _e,Th=new _e,Id=new _e,Is=class extends Kt{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vo(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new _r(i,3,0,!1)),sr.setAttribute("uv",new _r(i,2,3,!1))}this.geometry=sr,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),If.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ta(wa.set(-.5,-.5,0),or,o,rr,s,r),Ta(eo.set(.5,-.5,0),or,o,rr,s,r),Ta(Ea.set(.5,.5,0),or,o,rr,s,r),Pd.set(0,0),Th.set(1,0),Id.set(1,1);let a=e.ray.intersectTriangle(wa,eo,Ea,!1,Jr);if(a===null&&(Ta(eo.set(-.5,.5,0),or,o,rr,s,r),Th.set(0,1),a=e.ray.intersectTriangle(wa,Ea,eo,!1,Jr),a===null))return;let l=e.ray.origin.distanceTo(Jr);l<e.near||l>e.far||t.push({distance:l,point:Jr.clone(),uv:Nn.getInterpolation(Jr,wa,eo,Ea,Pd,Th,Id,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ta(n,e,t,i,s,r){ar.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Qr.x=r*ar.x-s*ar.y,Qr.y=s*ar.x+r*ar.y):Qr.copy(ar),n.copy(e),n.x+=Qr.x,n.y+=Qr.y,n.applyMatrix4(If)}var Fn=new C,Ah=new C,Aa=new C,Ra=new C,yr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ah.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(Ah);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Ra.dot(this.direction),l=-Ra.dot(Aa),c=Ra.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ah).addScaledVector(Aa,u),f}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);let i=Fn.dot(this.direction),s=Fn.dot(Fn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,_=t.y-o.y,p=t.z-o.z,m=i.x-o.x,y=i.y-o.y,S=i.z-o.z,x=Math.abs(l),w=Math.abs(c),b=Math.abs(h),v,M,I,R,L,F,B,D,z,G,W,O;if(x>=w&&x>=b?(I=l,F=d,z=g,O=m,l>=0?(v=c,M=h,R=u,L=f,B=_,D=p,G=y,W=S):(v=h,M=c,R=f,L=u,B=p,D=_,G=S,W=y)):w>=b?(I=c,F=u,z=_,O=y,c>=0?(v=h,M=l,R=f,L=d,B=p,D=g,G=S,W=m):(v=l,M=h,R=d,L=f,B=g,D=p,G=m,W=S)):(I=h,F=f,z=p,O=S,h>=0?(v=l,M=c,R=d,L=u,B=g,D=_,G=m,W=y):(v=c,M=l,R=u,L=d,B=_,D=g,G=y,W=m)),I===0)return null;let U=v/I,V=M/I,j=1/I,se=R-U*F,ge=L-V*F,Y=B-U*z,Q=D-V*z,ce=G-U*O,we=W-V*O,ae=ce*Q-we*Y,Le=se*we-ge*ce,je=Y*ge-Q*se;if(s){if(ae<0||Le<0||je<0)return null}else if((ae<0||Le<0||je<0)&&(ae>0||Le>0||je>0))return null;let Te=ae+Le+je;if(Te===0)return null;let Oe=j*(ae*F+Le*z+je*O);return(Te>0?Oe<0:Oe>0)?null:this.at(Oe/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new Xe,As=new yr,Ca=new ui,Dd=new C,Pa=new C,Ia=new C,La=new C,Rh=new C,Da=new C,Fd=new C,Fa=new C,We=class extends Kt{constructor(e=new Qe,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Rh.fromBufferAttribute(d,e),o?Da.addScaledVector(Rh,h):Da.addScaledVector(Rh.sub(t),h))}t.add(Da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Ca.containsPoint(As.origin)===!1&&(As.intersectSphere(Ca,Dd)===null||As.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Ld.copy(r).invert(),As.copy(e.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,w=S;x<w;x+=3){let b=a.getX(x),v=a.getX(x+1),M=a.getX(x+2);s=Na(this,m,e,i,c,h,d,b,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),S=a.getX(p+1),x=a.getX(p+2);s=Na(this,o,e,i,c,h,d,y,S,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,w=S;x<w;x+=3){let b=x,v=x+1,M=x+2;s=Na(this,m,e,i,c,h,d,b,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,S=p+1,x=p+2;s=Na(this,o,e,i,c,h,d,y,S,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function c0(n,e,t,i,s,r,o,a){let l;if(e.side===di?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===us,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:n}}function Na(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Pa),n.getVertexPosition(l,Ia),n.getVertexPosition(c,La);let h=c0(n,e,t,i,Pa,Ia,La,Fd);if(h){let d=new C;Nn.getBarycoord(Fd,Pa,Ia,La,d),s&&(h.uv=Nn.getInterpolatedAttribute(s,a,l,c,d,new _e)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,a,l,c,d,new _e)),o&&(h.normal=Nn.getInterpolatedAttribute(o,a,l,c,d,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new C,materialIndex:0};Nn.getNormal(Pa,Ia,La,u.normal),h.face=u,h.barycoord=d}return h}var tn=class extends wi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=oi,h=oi,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class extends Ze{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Xe,Nd=new Xe,Ua=[],Ud=new mn,h0=new Xe,to=new We,io=new ui,vn=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),Ud.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),io.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Nd.multiplyMatrices(i,lr),to.matrixWorld=Nd,to.raycast(e,Ua);for(let o=0,a=Ua.length;o<a;o++){let l=Ua[o];l.instanceId=r,l.object=this,t.push(l)}Ua.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new tn(new Float32Array(s*this.count),s,this.count,ds,$i));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new ui,u0=new _e(.5,.5),ka=new C,os=class{constructor(e=new Di,t=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],S=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,m-g,w-y).normalize(),s[1].setComponents(c+o,f+h,m+g,w+y).normalize(),s[2].setComponents(c+a,f+d,m+_,w+S).normalize(),s[3].setComponents(c-a,f-d,m-_,w-S).normalize(),i)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,f-u,m-p,w-x).normalize();else if(s[4].setComponents(c-l,f-u,m-p,w-x).normalize(),t===Vi)s[5].setComponents(c+l,f+u,m+p,w+x).normalize();else if(t===pr)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=u0.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ka.x=s.normal.x>0?e.max.x:e.min.x,ka.y=s.normal.y>0?e.max.y:e.min.y,ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kd=new Xe,rl=class n{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new os),i[s].setFromProjectionMatrix(kd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new os),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var br=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new C,al=new C,Bd=new Xe,no=new yr,Ba=new ui,Ch=new C,Od=new C,Mr=class extends Kt{constructor(e=new Qe,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ol.fromBufferAttribute(t,s-1),al.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ol.distanceTo(al);e.setAttribute("lineDistance",new He(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;Bd.copy(s).invert(),no.copy(e.ray).applyMatrix4(Bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),y=h.getX(_+1),S=Oa(this,e,no,l,m,y,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=Oa(this,e,no,l,_,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=Oa(this,e,no,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Oa(this,e,no,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ol.fromBufferAttribute(a,s),al.fromBufferAttribute(a,r),t.distanceSqToSegment(ol,al,Ch,Od)>i)return;Ch.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ch);if(!(c<e.near||c>e.far))return{distance:c,point:Od.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ll=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zd=new Xe,Nh=new yr,za=new ui,Ha=new C,On=class extends Kt{constructor(e=new Qe,t=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;zd.copy(s).invert(),Nh.copy(e.ray).applyMatrix4(zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){let p=c.getX(g);Ha.fromBufferAttribute(d,p),Hd(Ha,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Ha.fromBufferAttribute(d,g),Hd(Ha,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hd(n,e,t,i,s,r,o){let a=Nh.distanceSqToPoint(n);if(a<t){let l=new C;Nh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xo=class extends wi{constructor(e=[],t=Us,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nn=class extends wi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zn=class extends wi{constructor(e,t,i=on,s,r,o,a=oi,l=oi,c,h=Bn,d=1){if(h!==Bn&&h!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_o=class extends zn{constructor(e,t=on,i=Us,s,r,o=oi,a=oi,l,c=Bn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yo=class extends wi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class n extends Qe{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(d,2));function g(_,p,m,y,S,x,w,b,v,M,I){let R=x/v,L=w/M,F=x/2,B=w/2,D=b/2,z=v+1,G=M+1,W=0,O=0,U=new C;for(let V=0;V<G;V++){let j=V*L-B;for(let se=0;se<z;se++){let ge=se*R-F;U[_]=ge*y,U[p]=j*S,U[m]=D,c.push(U.x,U.y,U.z),U[_]=0,U[p]=0,U[m]=b>0?1:-1,h.push(U.x,U.y,U.z),d.push(se/v),d.push(1-V/M),W+=1}}for(let V=0;V<M;V++)for(let j=0;j<v;j++){let se=u+j+z*V,ge=u+j+z*(V+1),Y=u+(j+1)+z*(V+1),Q=u+(j+1)+z*V;l.push(se,ge,Q),l.push(ge,Y,Q),O+=6}a.addGroup(f,O,I),f+=O,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ut=class n extends Qe{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=i/2,m=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(f,2));function y(){let x=new C,w=new C,b=0,v=(t-e)/i;for(let M=0;M<=r;M++){let I=[],R=M/r,L=R*(t-e)+e;for(let F=0;F<=s;F++){let B=F/s,D=B*l+a,z=Math.sin(D),G=Math.cos(D);w.x=L*z,w.y=-R*i+p,w.z=L*G,d.push(w.x,w.y,w.z),x.set(z,v,G).normalize(),u.push(x.x,x.y,x.z),f.push(B,1-R),I.push(g++)}_.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=_[I][M],L=_[I+1][M],F=_[I+1][M+1],B=_[I][M+1];(e>0||I!==0)&&(h.push(R,L,B),b+=3),(t>0||I!==r-1)&&(h.push(L,F,B),b+=3)}c.addGroup(m,b,0),m+=b}function S(x){let w=g,b=new _e,v=new C,M=0,I=x===!0?e:t,R=x===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let D=F/s*l+a,z=Math.cos(D),G=Math.sin(D);v.x=I*G,v.y=p*R,v.z=I*z,d.push(v.x,v.y,v.z),u.push(0,R,0),b.x=z*.5+.5,b.y=G*.5*R+.5,f.push(b.x,b.y),g++}for(let F=0;F<s;F++){let B=w+F,D=L+F;x===!0?h.push(D,D+1,B):h.push(D+1,D,B),M+=3}c.addGroup(m,M,x===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cl=class n extends Qe{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new C,x=new C,w=new C;for(let b=0;b<t.length;b+=3)f(t[b+0],S),f(t[b+1],x),f(t[b+2],w),l(S,x,w,y)}function l(y,S,x,w){let b=w+1,v=[];for(let M=0;M<=b;M++){v[M]=[];let I=y.clone().lerp(x,M/b),R=S.clone().lerp(x,M/b),L=b-M;for(let F=0;F<=L;F++)F===0&&M===b?v[M][F]=I:v[M][F]=I.clone().lerp(R,F/L)}for(let M=0;M<b;M++)for(let I=0;I<2*(b-M)-1;I++){let R=Math.floor(I/2);I%2===0?(u(v[M][R+1]),u(v[M+1][R]),u(v[M][R])):(u(v[M][R+1]),u(v[M+1][R+1]),u(v[M+1][R]))}}function c(y){let S=new C;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(y),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let y=new C;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let x=p(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(x,1-w)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let S=o[y+0],x=o[y+2],w=o[y+4],b=Math.max(S,x,w),v=Math.min(S,x,w);b>.9&&v<.1&&(S<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,S){let x=y*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){let y=new C,S=new C,x=new C,w=new C,b=new _e,v=new _e,M=new _e;for(let I=0,R=0;I<r.length;I+=9,R+=6){y.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),x.set(r[I+6],r[I+7],r[I+8]),b.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),w.copy(y).add(S).add(x).divideScalar(3);let L=p(w);_(b,R+0,y,L),_(v,R+2,S,L),_(M,R+4,x,L)}}function _(y,S,x,w){w<0&&y.x===1&&(o[S]=y.x-1),x.x===0&&x.z===0&&(o[S]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var bo=class n extends cl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},as=class n extends Qe{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new C,u=new _e,f=new C,g=new C,_=new C,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){let S=i+y*h*s,x=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*x,d.y=e[b].y,d.z=e[b].x*w,o.push(d.x,d.y,d.z),u.x=y/t,u.y=b/(e.length-1),a.push(u.x,u.y);let v=l[3*b+0]*x,M=l[3*b+1],I=l[3*b+0]*w;c.push(v,M,I)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let x=S+y*e.length,w=x,b=x+e.length,v=x+e.length+1,M=x+1;r.push(w,b,M),r.push(v,M,b)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Fi=class n extends Qe{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*u-o;for(let S=0;S<c;S++){let x=S*d-r;g.push(x,-y,0),_.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let S=y+c*m,x=y+c*(m+1),w=y+1+c*(m+1),b=y+1+c*m;f.push(S,x,b),f.push(x,w,b)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hn=class n extends Qe{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new C,u=new C,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let y=[],S=m/i,x=o+S*a,w=e*Math.cos(x),b=Math.sqrt(e*e-w*w),v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let I=M/t,R=s+I*r;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(I+v,1-S),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let S=h[m][y+1],x=h[m][y],w=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&f.push(S,x,b),(m!==i-1||l<Math.PI)&&f.push(x,w,b)}this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gn=class n extends Qe{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new C,f=new C,g=new C;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,x=(s+1)*_+p;l.push(m,y,x),l.push(y,S,x)}this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gd(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bi(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let s in i)e[s]=i[s]}return e}function Gd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function d0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var an={clone:Bs,merge:bi},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=d0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sr=class extends ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xt=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hl=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ga(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ls=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dl=class extends ls{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=e,a=2*t-i;break;case Fh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=e,l=2*i-t;break;case Fh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-f)*p+(1.5+f)*_+.5*g,x=f*p-f*_;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+y*o[c+w]+S*o[l+w]+x*o[d+w];return r}},fl=class extends ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},pl=class extends ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ml=class extends ls{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),_=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let _=o[c+g],p=o[l+g],m=f*u+g*2,y=d[m],S=d[m+1],x=e*u+g*2,w=h[x],b=h[x+1],v=g0(i,t,y,w,s);r[g]=Lf(v,_,S,b,p)}return r}};function Lf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function m0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function g0(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Lf(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=m0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ga(e.settings)&&(i.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case tl:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break;case Ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ga(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ga(this.settings)&&(Wd(this.settings.inTangents,e),Wd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Rm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Wd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=tl;var cs=class extends Ni{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=oo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};gl.prototype.ValueTypeName="color";var vl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="number";var xl=class extends ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Gt.slerpFlat(r,0,o,c-a,o,c,l);return r}},So=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Ni{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=oo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};_l.prototype.ValueTypeName="vector";var yl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new yl,bl=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eo=class extends wo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ph=new Xe,$d=new C,qd=new C,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new C,Wa=new Gt,dn=new C,To=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Wa,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Va,Wa,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new C,Xd=new _e,Yd=new _e,hi=class extends To{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,Yd),t.subVectors(Yd,Xd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sn=class extends To{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends Ml{constructor(){super(new sn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ls=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hr=-90,ur=1,Er=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new hi(hr,ur,e,t);r.layers=this.layers,this.add(r);let o=new hi(hr,ur,e,t);o.layers=this.layers,this.add(o);let a=new hi(hr,ur,e,t);a.layers=this.layers,this.add(a);let l=new hi(hr,ur,e,t);l.layers=this.layers,this.add(l);let c=new hi(hr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sl=class extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ao=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=v0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function v0(){this._document.hidden===!1&&this.reset()}var au="\\[\\]\\.:\\/",x0=new RegExp("["+au+"]","g"),lu="[^"+au+"]",_0="[^"+au.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",lu),b0=/(WCOD+)?/.source.replace("WCOD",_0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),w0=new RegExp("^"+y0+b0+M0+S0+"$"),E0=["material","materials","bones","map"],kh=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(e){let t=w0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=kh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nb=new Float32Array(1);var pu=class pu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};pu.prototype.isMatrix2=!0;var Bh=pu;function cu(n,e,t,i){let s=T0(i);switch(t){case Zh:return n*e;case ds:return n*e/s.components*s.byteLength;case Ll:return n*e/s.components*s.byteLength;case fs:return n*e*2/s.components*s.byteLength;case Dl:return n*e*2/s.components*s.byteLength;case Kh:return n*e*3/s.components*s.byteLength;case Ui:return n*e*4/s.components*s.byteLength;case Fl:return n*e*4/s.components*s.byteLength;case Uo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Bl:return Math.max(n,16)*Math.max(e,8)/4;case Nl:case kl:return Math.max(n,8)*Math.max(e,8)/2;case Ol:case zl:case Gl:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hl:case zo:case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rc:case oc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ho:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(n){switch(n){case yi:case $h:return{byteLength:1,components:1};case Pr:case qh:case Rt:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case on:case Cl:case $i:return{byteLength:4,components:1};case Xh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function tp(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function I0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ev=`#ifdef USE_NORMALMAP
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
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gv=`float getShadowMask() {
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
}`,vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lv=`uniform sampler2D t2D;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform float backgroundBlurriness;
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,Bv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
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
}`,Zv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,Jv=`#define NORMAL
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
}`,Qv=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:F0,alphamap_pars_fragment:N0,alphatest_fragment:U0,alphatest_pars_fragment:k0,aomap_fragment:B0,aomap_pars_fragment:O0,batching_pars_vertex:z0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:V0,bsdfs:W0,iridescence_fragment:$0,bumpmap_pars_fragment:q0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:K0,color_fragment:j0,color_pars_fragment:J0,color_pars_vertex:Q0,color_vertex:eg,common:tg,defaultnormal_vertex:ig,displacementmap_pars_vertex:ng,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:vg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:bg,lights_pars_begin:Mg,lights_toon_fragment:wg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:kg,map_fragment:Bg,map_pars_fragment:Og,map_particle_fragment:zg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Wg,morphcolor_vertex:$g,morphnormal_vertex:qg,morphtarget_pars_vertex:Xg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:Kg,normal_pars_fragment:jg,normal_pars_vertex:Jg,normal_vertex:Qg,normalmap_pars_fragment:ev,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:iv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:sv,opaque_fragment:rv,packing:ov,premultiplied_alpha_fragment:av,project_vertex:lv,dithering_fragment:cv,dithering_pars_fragment:hv,roughnessmap_fragment:uv,roughnessmap_pars_fragment:dv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:pv,shadowmap_vertex:mv,shadowmask_pars_fragment:gv,skinbase_vertex:vv,skinning_pars_vertex:xv,skinning_vertex:_v,skinnormal_vertex:yv,specularmap_fragment:bv,specularmap_pars_fragment:Mv,tonemapping_fragment:Sv,tonemapping_pars_fragment:wv,transmission_fragment:Ev,transmission_pars_fragment:Tv,uv_pars_fragment:Av,uv_pars_vertex:Rv,uv_vertex:Cv,worldpos_vertex:Pv,background_vert:Iv,background_frag:Lv,backgroundCube_vert:Dv,backgroundCube_frag:Fv,cube_vert:Nv,cube_frag:Uv,depth_vert:kv,depth_frag:Bv,distance_vert:Ov,distance_frag:zv,equirect_vert:Hv,equirect_frag:Gv,linedashed_vert:Vv,linedashed_frag:Wv,meshbasic_vert:$v,meshbasic_frag:qv,meshlambert_vert:Xv,meshlambert_frag:Yv,meshmatcap_vert:Zv,meshmatcap_frag:Kv,meshnormal_vert:jv,meshnormal_frag:Jv,meshphong_vert:Qv,meshphong_frag:ex,meshphysical_vert:tx,meshphysical_frag:ix,meshtoon_vert:nx,meshtoon_frag:sx,points_vert:rx,points_frag:ox,shadow_vert:ax,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},be={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},bn={basic:{uniforms:bi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:bi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:bi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:bi([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:bi([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:bi([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:bi([be.points,be.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:bi([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:bi([be.common,be.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:bi([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:bi([be.sprite,be.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:bi([be.common,be.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:bi([be.lights,be.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};bn.physical={uniforms:bi([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var fc={r:0,b:0,g:0},ux=new Xe,ip=new Ge;ip.set(-1,0,0,0,1,0,0,0,1);function dx(n,e,t,i,s,r){let o=new Ee(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let x=y.backgroundBlurriness>0;S=e.get(S,x)}return S}function g(y){let S=!1,x=f(y);x===null?p(o,a):x&&x.isColor&&(p(x,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,S){let x=f(S);x&&x.isCubeTexture?(c===void 0&&(c=new We(new Ri(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:Bs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ip),c.material.toneMapped=tt.getTransfer(x.colorSpace)!==mt,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new We(new Fi(2,2),new ft({name:"BackgroundMaterial",uniforms:Bs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(fc,ou(n)),t.buffers.color.setClear(fc.r,fc.g,fc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:g,addToRenderList:_,dispose:m}}function fx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,F,B,D,z){let G=!1,W=d(L,D,B,F);r!==W&&(r=W,c(r.object)),G=f(L,D,B,z),G&&g(L,D,B,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(L,F,B,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,F,B,D){let z=D.wireframe===!0,G=i[F.id];G===void 0&&(G={},i[F.id]=G);let W=L.isInstancedMesh===!0?L.id:0,O=G[W];O===void 0&&(O={},G[W]=O);let U=O[B.id];U===void 0&&(U={},O[B.id]=U);let V=U[z];return V===void 0&&(V=u(l()),U[z]=V),V}function u(L){let F=[],B=[],D=[];for(let z=0;z<t;z++)F[z]=0,B[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,F,B,D){let z=r.attributes,G=F.attributes,W=0,O=B.getAttributes();for(let U in O)if(O[U].location>=0){let j=z[U],se=G[U];if(se===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),j===void 0||j.attribute!==se||se&&j.data!==se.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(L,F,B,D){let z={},G=F.attributes,W=0,O=B.getAttributes();for(let U in O)if(O[U].location>=0){let j=G[U];j===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let se={};se.attribute=j,j&&j.data&&(se.data=j.data),z[U]=se,W++}r.attributes=z,r.attributesNum=W,r.index=D}function _(){let L=r.newAttributes;for(let F=0,B=L.length;F<B;F++)L[F]=0}function p(L){m(L,0)}function m(L,F){let B=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;B[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),z[L]!==F&&(n.vertexAttribDivisor(L,F),z[L]=F)}function y(){let L=r.newAttributes,F=r.enabledAttributes;for(let B=0,D=F.length;B<D;B++)F[B]!==L[B]&&(n.disableVertexAttribArray(B),F[B]=0)}function S(L,F,B,D,z,G,W){W===!0?n.vertexAttribIPointer(L,F,B,z,G):n.vertexAttribPointer(L,F,B,D,z,G)}function x(L,F,B,D){_();let z=D.attributes,G=B.getAttributes(),W=F.defaultAttributeValues;for(let O in G){let U=G[O];if(U.location>=0){let V=z[O];if(V===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){let j=V.normalized,se=V.itemSize,ge=e.get(V);if(ge===void 0)continue;let Y=ge.buffer,Q=ge.type,ce=ge.bytesPerElement,we=Q===n.INT||Q===n.UNSIGNED_INT||V.gpuType===Cl;if(V.isInterleavedBufferAttribute){let ae=V.data,Le=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,je=V.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Te=0;Te<U.locationSize;Te++)m(U.location+Te,ae.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Te=0;Te<U.locationSize;Te++)p(U.location+Te);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Te=0;Te<U.locationSize;Te++)S(U.location+Te,se/U.locationSize,Q,j,Le*ce,(je+se/U.locationSize*Te)*ce,we)}else{if(V.isInstancedBufferAttribute){for(let ae=0;ae<U.locationSize;ae++)m(U.location+ae,V.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ae=0;ae<U.locationSize;ae++)p(U.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ae=0;ae<U.locationSize;ae++)S(U.location+ae,se/U.locationSize,Q,j,se*ce,se/U.locationSize*ae*ce,we)}}else if(W!==void 0){let j=W[O];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(U.location,j);break;case 3:n.vertexAttrib3fv(U.location,j);break;case 4:n.vertexAttrib4fv(U.location,j);break;default:n.vertexAttrib1fv(U.location,j)}}}}y()}function w(){I();for(let L in i){let F=i[L];for(let B in F){let D=F[B];for(let z in D){let G=D[z];for(let W in G)h(G[W].object),delete G[W];delete D[z]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let B in F){let D=F[B];for(let z in D){let G=D[z];for(let W in G)h(G[W].object),delete G[W];delete D[z]}}delete i[L.id]}function v(L){for(let F in i){let B=i[F];for(let D in B){let z=B[D];if(z[L.id]===void 0)continue;let G=z[L.id];for(let W in G)h(G[W].object),delete G[W];delete z[L.id]}}}function M(L){for(let F in i){let B=i[F],D=L.isInstancedMesh===!0?L.id:0,z=B[D];if(z!==void 0){for(let G in z){let W=z[G];for(let O in W)h(W[O].object),delete W[O];delete z[G]}delete B[D],Object.keys(B).length===0&&delete i[F]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function px(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ui&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Rt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==yi&&v!==$i&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,maxSamples:w,samples:b}}function gx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Di,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,S=y*4,x=m.clippingState||null;l.value=x,x=h(g,u,S,f);for(let w=0;w!==S;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,x=f;S!==_;++S,x+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Wo=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new ft({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:Vn});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=At),new Er(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ff=256,vx=3,xx=20,np=256,sp=16,_x=3,yx=new C,bx=new Ee,Lr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new We(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=yx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(bx));let p=new Er(i,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ff,nu(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===Cr?this._setSize(e.image.length===0?Ff:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Nf(e,!1,!1),i=Math.log2(e)-vx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mx(),this._integrationMaterial=Sx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-_x)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(np*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Nf(n,e,t){return new Wo(n,{minFilter:Wi,generateMipmaps:e,type:Rt,colorSpace:ao,depthBuffer:t})}function $o(n,e,t){return new ft({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:di,blending:Vn,depthTest:!1,depthWrite:!1})}function Mx(){return $o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`)}function Sx(){return $o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function wx(){return $o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xx}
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
	`)}function Uf(){return $o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(){return $o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ex(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Tl||f===Al)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Wo(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Tl||f===Al,_=f===Us||f===Cr;if(g||_){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Lr(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Lr(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Tl?u.mapping=Us:f===Al&&(u.mapping=Cr),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Tx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Cs("WebGLRenderer: "+i+" extension not supported."),s}}}function Ax(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,S=p.count>=65535?go:mo,x=new S(Math.ceil(y/3)*6,1),w=x.array;if(_!==null){let v=_.array;m=_.version;for(let M=0,I=0;M<y;M+=3){let R=v[M+0],L=v[M+1],F=v[M+2];w[I++]=R,w[I++]=L,w[I++]=L,w[I++]=F,w[I++]=F,w[I++]=R}}else{m=p.version;for(let v=0,M=0;v<y;v+=3){let I=v+0,R=v+1,L=v+2;w[M++]=I,w[M++]=R,w[M++]=R,w[M++]=L,w[M++]=L,w[M++]=I}}x.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,x)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Rx(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Px(n,e,t){let i=new WeakMap,s=new bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let I=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*w*4*d),v=new uo(b,x,w,d);v.type=$i,v.needsUpdate=!0;let M=S*4;for(let R=0;R<d;R++){let L=p[R],F=m[R],B=y[R],D=x*w*4*R;for(let z=0;z<L.count;z++){let G=z*M;f===!0&&(s.fromBufferAttribute(L,z),b[D+G+0]=s.x,b[D+G+1]=s.y,b[D+G+2]=s.z,b[D+G+3]=0),g===!0&&(s.fromBufferAttribute(F,z),b[D+G+4]=s.x,b[D+G+5]=s.y,b[D+G+6]=s.z,b[D+G+7]=0),_===!0&&(s.fromBufferAttribute(B,z),b[D+G+8]=s.x,b[D+G+9]=s.y,b[D+G+10]=s.z,b[D+G+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new _e(x,w)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Ix(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Lx={[Co]:"LINEAR_TONE_MAPPING",[Po]:"REINHARD_TONE_MAPPING",[Io]:"CINEON_TONE_MAPPING",[Ns]:"ACES_FILMIC_TONE_MAPPING",[Do]:"AGX_TONE_MAPPING",[Fo]:"NEUTRAL_TONE_MAPPING",[Lo]:"CUSTOM_TONE_MAPPING"};function Dx(n,e,t,i,s,r){let o=new wt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qe;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let d=new Sr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new We(h,d),f=new sn(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,S=[],x=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),l!==null&&l.setSize(w,b);for(let v=0;v<S.length;v++){let M=S[v];M.setSize&&M.setSize(w,b)}},this.setEffects=function(w){S=w,x=S.length>0&&S[0].isRenderPass===!0;let b=o.width,v=o.height;S.length>0&&a===null&&(a=new wt(b,v,{type:Rt,depthBuffer:!1,stencilBuffer:!1}),l=new wt(b,v,{type:Rt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(I=>I.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new zn(b,v),r===!0&&(c.format=Wn,c.type=ks)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(b,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,b){if(p||w.toneMapping===xn&&S.length===0)return!1;if(y=b,b!==null){let v=b.width,M=b.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return x===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=xn,!0},this.hasRenderPass=function(){return x},this.end=function(w,b){w.toneMapping=m,p=!0;let v=o,M=a;for(let I=0;I<S.length;I++){let R=S[I];R.enabled!==!1&&(R.render(w,M,v,b),R.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,d.defines={},tt.getTransfer(g)===mt&&(d.defines.SRGB_TRANSFER="");let I=Lx[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var rp=new wi,op=new zn(1,1),ap=new _o(1),lp=new uo,cp=new sl,hp=new xo,Bf=[],Of=[],zf=new Float32Array(16),Hf=new Float32Array(9),Gf=new Float32Array(4);function Dr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gc(n,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Fx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function Bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;Gf.set(i),n.uniformMatrix2fv(this.addr,!1,Gf),Jt(t,i)}}function Ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;Hf.set(i),n.uniformMatrix3fv(this.addr,!1,Hf),Jt(t,i)}}function zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;zf.set(i),n.uniformMatrix4fv(this.addr,!1,zf),Jt(t,i)}}function Hx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function $x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function vc(n){return n.version===0&&(n.compareFunction=Qh,n.needsUpdate=!0),n}function Zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=vc(op):r=rp,t.setTexture2D(e||r,s)}function Kx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cp,s)}function jx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vc(ap):r=hp,t.setTextureCube(e||r,s)}function Jx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lp,s)}function Qx(n){switch(n){case 5126:return Fx;case 35664:return Nx;case 35665:return Ux;case 35666:return kx;case 35674:return Bx;case 35675:return Ox;case 35676:return zx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Wx;case 5125:return $x;case 36294:return qx;case 36295:return Xx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Jx}}function e_(n,e){n.uniform1fv(this.addr,e)}function t_(n,e){let t=Dr(e,this.size,2);n.uniform2fv(this.addr,t)}function i_(n,e){let t=Dr(e,this.size,3);n.uniform3fv(this.addr,t)}function n_(n,e){let t=Dr(e,this.size,4);n.uniform4fv(this.addr,t)}function s_(n,e){let t=Dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r_(n,e){let t=Dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o_(n,e){let t=Dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a_(n,e){n.uniform1iv(this.addr,e)}function l_(n,e){n.uniform2iv(this.addr,e)}function c_(n,e){n.uniform3iv(this.addr,e)}function h_(n,e){n.uniform4iv(this.addr,e)}function u_(n,e){n.uniform1uiv(this.addr,e)}function d_(n,e){n.uniform2uiv(this.addr,e)}function f_(n,e){n.uniform3uiv(this.addr,e)}function p_(n,e){n.uniform4uiv(this.addr,e)}function m_(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=vc(op):o=rp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function g_(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cp,r[o])}function v_(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=vc(ap):o=hp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function x_(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lp,r[o])}function __(n){switch(n){case 5126:return e_;case 35664:return t_;case 35665:return i_;case 35666:return n_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return x_}}var vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qx(t.type)}},xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=__(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Vf(n,e){n.seq.push(e),n.map[e.id]=e}function y_(n,e,t){let i=n.name,s=i.length;for(mu.lastIndex=0;;){let r=mu.exec(i),o=mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vf(t,c===void 0?new vu(a,n,e):new xu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new _u(a),Vf(t,d)),t=d}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);y_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var b_=37297,M_=0;function S_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $f=new Ge;function w_(n){tt._getMatrix($f,tt.workingColorSpace,n);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case lo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+S_(n.getShaderSource(e),a)}else return r}function E_(n,e){let t=w_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var T_={[Co]:"Linear",[Po]:"Reinhard",[Io]:"Cineon",[Ns]:"ACESFilmic",[Do]:"AgX",[Fo]:"Neutral",[Lo]:"Custom"};function A_(n,e){let t=T_[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new C;function R_(){tt.getLuminanceCoefficients(pc);let n=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function P_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function I_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Vo(n){return n!==""}function Xf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(L_,D_)}function D_(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yu(t)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(F_,N_)}function N_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var U_={[Ds]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function k_(n){return U_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[Cr]:"ENVMAP_MODE_REFRACTION"};function O_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":B_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z_={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function H_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":z_[n.combine]||"ENVMAP_BLENDING_NONE"}function G_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=k_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=O_(t),d=H_(t),u=C_(t),f=P_(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vo).join(`
`),p.length>0&&(p+=`
`)):(_=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),p=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xn?"#define TONE_MAPPING":"",t.toneMapping!==xn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==xn?A_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,E_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),o=yu(o),o=Xf(o,t),o=Yf(o,t),a=yu(a),a=Xf(a,t),a=Yf(a,t),o=Zf(o),a=Zf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+o,S=m+p+a,x=Wf(s,s.VERTEX_SHADER,y),w=Wf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(x)||"",B=s.getShaderInfoLog(w)||"",D=L.trim(),z=F.trim(),G=B.trim(),W=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,x,w);else{let U=qf(s,x,"vertex"),V=qf(s,w,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+U+`
`+V)}else D!==""?Ue("WebGLProgram: Program Info Log:",D):(z===""||G==="")&&(O=!1);O&&(R.diagnostics={runnable:W,programLog:D,vertexShader:{log:z,prefix:_},fragmentShader:{log:G,prefix:p}})}s.deleteShader(x),s.deleteShader(w),v=new Ir(s,g),M=I_(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,b_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}var V_=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mu(e),t.set(e,i)),i}},Mu=class{constructor(e){this.id=V_++,this.code=e,this.usedTimes=0}};function W_(n){return n===fs||n===zo||n===Ho}function $_(n,e,t,i,s,r){let o=new fo,a=new bu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,I,R,L,F){let B=R.fog,D=L.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||z,G),O=u[v.type],U=i.precision;v.precision!==null&&(U=i.getMaxPrecision(v.precision),U!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=V!==void 0?V.length:0,se=0;D.morphAttributes.position!==void 0&&(se=1),D.morphAttributes.normal!==void 0&&(se=2),D.morphAttributes.color!==void 0&&(se=3);let ge,Y,Q,ce;if(O){let ye=bn[O];ge=ye.vertexShader,Y=ye.fragmentShader}else{ge=v.vertexShader,Y=v.fragmentShader;let ye=a.getVertexShaderStage(v),yt=a.getFragmentShaderStage(v);a.update(v,ye,yt),Q=ye.id,ce=yt.id}let we=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Le=L.isInstancedMesh===!0,je=L.isBatchedMesh===!0,Te=!!v.map,Oe=!!v.matcap,st=!!W,qe=st&&W.isPMREMTexture===!0,ct=!!v.aoMap,pt=!!v.lightMap,Xt=!!v.bumpMap&&v.wireframe===!1,ut=!!v.normalMap,kt=!!v.displacementMap,Dt=!!v.emissiveMap,ti=!!v.metalnessMap,rt=!!v.roughnessMap,Mt=v.anisotropy>0,H=v.clearcoat>0,mi=v.diffuseRoughness>0,Et=v.dispersion>0,_t=v.retroreflectivity>0,de=v.iridescence>0,Yt=v.sheen>0,ke=v.transmission>0,Ve=Mt&&!!v.anisotropyMap,P=H&&!!v.clearcoatMap,E=H&&!!v.clearcoatNormalMap,q=H&&!!v.clearcoatRoughnessMap,re=mi&&!!v.diffuseRoughnessMap,ie=de&&!!v.iridescenceMap,he=de&&!!v.iridescenceThicknessMap,ve=Yt&&!!v.sheenColorMap,J=Yt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,fe=!!v.specularColorMap,N=!!v.specularIntensityMap,te=ke&&!!v.transmissionMap,K=ke&&!!v.thicknessMap,pe=!!v.gradientMap,le=!!v.alphaMap,ue=v.alphaTest>0,De=!!v.alphaHash,Je=!!v.extensions,oe=xn;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Fe=qe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ke={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:ge,fragmentShader:Y,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:je,batchingColor:je&&L._colorsTexture!==null,instancing:Le,instancingColor:Le&&L.instanceColor!==null,instancingMorph:Le&&L.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Te,matcap:Oe,envMap:st,envMapMode:st&&W.mapping,envMapPMREM:qe,envMapMaxLod:qe?Fe.length-1:null,envMapSize:qe?Fe[0].width:null,aoMap:ct,lightMap:pt,bumpMap:Xt,normalMap:ut,displacementMap:kt,emissiveMap:Dt,normalMapObjectSpace:ut&&v.normalMapType===_f,normalMapTangentSpace:ut&&v.normalMapType===uc,packedNormalMap:ut&&v.normalMapType===uc&&W_(v.normalMap.format),metalnessMap:ti,roughnessMap:rt,anisotropy:Mt,anisotropyMap:Ve,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:mi,diffuseRoughnessMap:re,dispersion:Et,retroreflection:_t,iridescence:de,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:Yt,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:ee,specularColorMap:fe,specularIntensityMap:N,transmission:ke,transmissionMap:te,thicknessMap:K,gradientMap:pe,opaque:v.transparent===!1&&v.blending===Ar&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:De,combine:v.combine,mapUv:Te&&f(v.map.channel),aoMapUv:ct&&f(v.aoMap.channel),lightMapUv:pt&&f(v.lightMap.channel),bumpMapUv:Xt&&f(v.bumpMap.channel),normalMapUv:ut&&f(v.normalMap.channel),displacementMapUv:kt&&f(v.displacementMap.channel),emissiveMapUv:Dt&&f(v.emissiveMap.channel),metalnessMapUv:ti&&f(v.metalnessMap.channel),roughnessMapUv:rt&&f(v.roughnessMap.channel),anisotropyMapUv:Ve&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:fe&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:te&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:le&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ut||Mt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Te||le),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&ut===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:Dt&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ai,flipSided:v.side===di,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&v.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function _(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(M,v),m(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=u[v.type],I;if(M){let R=bn[M];I=an.clone(R.uniforms)}else I=v.uniforms;return I}function S(v,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new G_(n,M,v,s),c.push(I),h.set(M,I)),I}function x(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:b}}function q_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function X_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function jf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,p,m){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function l(u,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let S=a(u,f,g,_,p,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(u,f,g,_,p,m){let y=a(u,f,g,_,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||X_),i.length>1&&i.sort(f||jf),s.length>1&&s.sort(f||jf)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Y_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Jf,n.set(i,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Z_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ee};break;case"SpotLight":t={position:new C,direction:new C,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function K_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var j_=0;function J_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Q_(n){let e=new Z_,t=K_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new Xe,o=new Xe;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,y=0,S=0,x=0,w=0,b=0,v=0,M=0,I=0,R=0;c.sort(J_);for(let F=0,B=c.length;F<B;F++){let D=c[F],z=D.color,G=D.intensity,W=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fs?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*G,d+=z.g*G,u+=z.b*G;else if(D.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(D.sh.coefficients[U],G);R++}else if(D.isSunLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,j=t.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=O;let se=V.getViewportCount();for(let ge=0;ge<se;ge++)i.sunShadowMatrix[_+ge]=V.getMatrix(ge),i.sunShadowCascade[_+ge]=V._cascadeData[ge];_+=se,g++}i.sun[f]=U,f++}else if(D.isDirectionalLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,j=t.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=D.shadow.matrix,w++}i.directional[p]=U,p++}else if(D.isSpotLight){let U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(z).multiplyScalar(G),U.distance=W,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,i.spot[y]=U;let V=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,V.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[y]=V.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=O,v++}y++}else if(D.isRectAreaLight){let U=e.get(D);U.color.copy(z).multiplyScalar(G),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=U,S++}else if(D.isPointLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let V=D.shadow,j=t.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=D.shadow.matrix,b++}i.point[m]=U,m++}else if(D.isHemisphereLight){let U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(G),U.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[x]=U,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==x||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=S,i.point.length=m,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=x,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=R,i.version=j_++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let x=c[y];if(x.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),d++}else if(x.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(x.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Qf(n){let e=new Q_(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ey(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qf(n),e.set(s,[a])):r>=o.length?(a=new Qf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`,ny=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],sy=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],ep=new Xe,Go=new C,gu=new C;function ry(n,e,t){let i=new os,s=new _e,r=new _e,o=new bt,a=new hl,l=new ul,c={},h=t.maxTextureSize,d={[us]:di,[di]:us,[ai]:ai},u=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:ty,fragmentShader:iy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new We(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let m=this.type;this.render=function(b,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===jd&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Vn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=m!==this.type;B&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=b.length;D<z;D++){let G=b[D],W=G.shadow;if(W===void 0){Ue("WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let O=W.getFrameExtents();s.multiply(O),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,W.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=U,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Tr){if(G.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new wt(s.x,s.y,{format:fs,type:Rt,minFilter:At,magFilter:At,generateMipmaps:!1}),W.map.texture.name=G.name+".shadowMap",W.map.depthTexture=new zn(s.x,s.y,$i),W.map.depthTexture.name=G.name+".shadowMapDepth",W.map.depthTexture.format=Bn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=oi,W.map.depthTexture.magFilter=oi}else G.isPointLight?(W.map=new Wo(s.x),W.map.depthTexture=new _o(s.x,on)):(W.map=new wt(s.x,s.y),W.map.depthTexture=new zn(s.x,s.y,on)),W.map.depthTexture.name=G.name+".shadowMap",W.map.depthTexture.format=Bn,this.type===Ds?(W.map.depthTexture.compareFunction=U?Jh:jh,W.map.depthTexture.minFilter=At,W.map.depthTexture.magFilter=At):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=oi,W.map.depthTexture.magFilter=oi);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let V=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();G.isPointLight!==!0&&W.updateMatrices(G,M);let j=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let se=0;se<V;se++){let ge=W.getCamera(se);if(G.isPointLight){let Y=W.camera,Q=W.matrix,ce=G.distance||Y.far;ce!==Y.far&&(Y.far=ce,Y.updateProjectionMatrix()),Go.setFromMatrixPosition(G.matrixWorld),Y.position.copy(Go),gu.copy(Y.position),gu.add(ny[se]),Y.up.copy(sy[se]),Y.lookAt(gu),Y.updateMatrixWorld(),Q.makeTranslation(-Go.x,-Go.y,-Go.z),ep.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ep,Y.coordinateSystem,Y.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,se),n.clear();else{se===0&&(n.setRenderTarget(W.map),n.clear());let Y=W.getViewport(se);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(o)}i=W.getFrustum(se),x(v,M,ge,G,j,this.type)}W.isPointLightShadow!==!0&&this.type===Tr&&y(W,M),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(I,R,L)};function y(b,v){let M=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new wt(s.x,s.y,{format:fs,type:Rt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,M,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,M,f,_,null)}function S(b,v,M,I){let R=null,L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=R.uuid,B=v.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let z=D[B];z===void 0&&(z=R.clone(),D[B]=z,v.addEventListener("dispose",w)),R=z}if(R.visible=v.visible,R.wireframe=v.wireframe,I===Tr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=M}return R}function x(b,v,M,I,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Tr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let D=e.update(b),z=b.material;if(Array.isArray(z)){let G=D.groups;for(let W=0,O=G.length;W<O;W++){let U=G[W],V=z[U.materialIndex];if(V&&V.visible){let j=S(b,V,I,L);b.onBeforeShadow(n,b,v,M,D,j,U),n.renderBufferDirect(M,null,D,j,b,U),b.onAfterShadow(n,b,v,M,D,j,U)}}}else if(z.visible){let G=S(b,z,I,L);b.onBeforeShadow(n,b,v,M,D,G,null),n.renderBufferDirect(M,null,D,G,b,null),b.onAfterShadow(n,b,v,M,D,G,null)}}let B=b.children;for(let D=0,z=B.length;D<z;D++)x(B[D],v,M,I,R,L)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let I=c[M],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function oy(n,e){function t(){let N=!1,te=new bt,K=null,pe=new bt(0,0,0,0);return{setMask:function(le){K!==le&&!N&&(n.colorMask(le,le,le,le),K=le)},setLocked:function(le){N=le},setClear:function(le,ue,De,Je,oe){oe===!0&&(le*=Je,ue*=Je,De*=Je),te.set(le,ue,De,Je),pe.equals(te)===!1&&(n.clearColor(le,ue,De,Je),pe.copy(te))},reset:function(){N=!1,K=null,pe.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,K=null,pe=null,le=null;return{setReversed:function(ue){if(te!==ue){let De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),te=ue;let Je=le;le=null,this.setClear(Je)}},getReversed:function(){return te},setTest:function(ue){ue?ae(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(ue){K!==ue&&!N&&(n.depthMask(ue),K=ue)},setFunc:function(ue){if(te&&(ue=Cf[ue]),pe!==ue){switch(ue){case Xa:n.depthFunc(n.NEVER);break;case Ya:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case ja:n.depthFunc(n.GEQUAL);break;case Ja:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=ue}},setLocked:function(ue){N=ue},setClear:function(ue){le!==ue&&(le=ue,te&&(ue=1-ue),n.clearDepth(ue))},reset:function(){N=!1,K=null,pe=null,le=null,te=!1}}}function s(){let N=!1,te=null,K=null,pe=null,le=null,ue=null,De=null,Je=null,oe=null;return{setTest:function(Fe){N||(Fe?ae(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Fe){te!==Fe&&!N&&(n.stencilMask(Fe),te=Fe)},setFunc:function(Fe,Ke,ye){(K!==Fe||pe!==Ke||le!==ye)&&(n.stencilFunc(Fe,Ke,ye),K=Fe,pe=Ke,le=ye)},setOp:function(Fe,Ke,ye){(ue!==Fe||De!==Ke||Je!==ye)&&(n.stencilOp(Fe,Ke,ye),ue=Fe,De=Ke,Je=ye)},setLocked:function(Fe){N=Fe},setClear:function(Fe){oe!==Fe&&(n.clearStencil(Fe),oe=Fe)},reset:function(){N=!1,te=null,K=null,pe=null,le=null,ue=null,De=null,Je=null,oe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,S=null,x=null,w=null,b=null,v=null,M=new Ee(0,0,0),I=0,R=!1,L=null,F=null,B=null,D=null,z=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,O=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),W=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),W=O>=2);let V=null,j={},se=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Y=new bt().fromArray(se),Q=new bt().fromArray(ge);function ce(N,te,K,pe){let le=new Uint8Array(4),ue=n.createTexture();n.bindTexture(N,ue),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<K;De++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(te+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ue}let we={};we[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(fr),Xt(!1),ut(Oh),ae(n.CULL_FACE),ct(Vn);function ae(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Le(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function je(N,te){return u[N]!==te?(n.bindFramebuffer(N,te),u[N]=te,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=te),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Te(N,te){let K=g,pe=!1;if(N){K=f.get(te),K===void 0&&(K=[],f.set(te,K));let le=N.textures;if(K.length!==le.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,De=le.length;ue<De;ue++)K[ue]=n.COLOR_ATTACHMENT0+ue;K.length=le.length,pe=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,pe=!0);pe&&n.drawBuffers(K)}function Oe(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let st={[Fs]:n.FUNC_ADD,[Jd]:n.FUNC_SUBTRACT,[Qd]:n.FUNC_REVERSE_SUBTRACT};st[ef]=n.MIN,st[tf]=n.MAX;let qe={[nf]:n.ZERO,[Ro]:n.ONE,[sf]:n.SRC_COLOR,[Gh]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[of]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[Rr]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(N,te,K,pe,le,ue,De,Je,oe,Fe){if(N===Vn){p===!0&&(Le(n.BLEND),p=!1);return}if(p===!1&&(ae(n.BLEND),p=!0),N!==El){if(N!==m||Fe!==R){if((y!==Fs||w!==Fs)&&(n.blendEquation(n.FUNC_ADD),y=Fs,w=Fs),Fe)switch(N){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rn:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",N);break}else switch(N){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",N);break}S=null,x=null,b=null,v=null,M.set(0,0,0),I=0,m=N,R=Fe}return}le=le||te,ue=ue||K,De=De||pe,(te!==y||le!==w)&&(n.blendEquationSeparate(st[te],st[le]),y=te,w=le),(K!==S||pe!==x||ue!==b||De!==v)&&(n.blendFuncSeparate(qe[K],qe[pe],qe[ue],qe[De]),S=K,x=pe,b=ue,v=De),(Je.equals(M)===!1||oe!==I)&&(n.blendColor(Je.r,Je.g,Je.b,oe),M.copy(Je),I=oe),m=N,R=!1}function pt(N,te){N.side===ai?Le(n.CULL_FACE):ae(n.CULL_FACE);let K=N.side===di;te&&(K=!K),Xt(K),N.blending===Ar&&N.transparent===!1?ct(Vn):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let pe=N.stencilWrite;a.setTest(pe),pe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function ut(N){N!==Zd?(ae(n.CULL_FACE),N!==F&&(N===Oh?n.cullFace(n.BACK):N===Kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),F=N}function kt(N){N!==B&&(W&&n.lineWidth(N),B=N)}function Dt(N,te,K){N?(ae(n.POLYGON_OFFSET_FILL),(D!==te||z!==K)&&(D=te,z=K,o.getReversed()&&(te=-te,K=-K),n.polygonOffset(te,K))):Le(n.POLYGON_OFFSET_FILL)}function ti(N){N?ae(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function rt(N){N===void 0&&(N=n.TEXTURE0+G-1),V!==N&&(n.activeTexture(N),V=N)}function Mt(N,te,K){K===void 0&&(V===null?K=n.TEXTURE0+G-1:K=V);let pe=j[K];pe===void 0&&(pe={type:void 0,texture:void 0},j[K]=pe),(pe.type!==N||pe.texture!==te)&&(V!==K&&(n.activeTexture(K),V=K),n.bindTexture(N,te||we[N]),pe.type=N,pe.texture=te)}function H(){let N=j[V];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function mi(){try{n.compressedTexImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function _t(){try{n.texSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function de(){try{n.texSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Ve(){try{n.texStorage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function P(){try{n.texStorage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function E(){try{n.texImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function q(){try{n.texImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function re(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ie(N,te){d[N]!==te&&(n.pixelStorei(N,te),d[N]=te)}function he(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ve(N){Q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function J(N,te){let K=c.get(te);K===void 0&&(K=new WeakMap,c.set(te,K));let pe=K.get(N);pe===void 0&&(pe=n.getUniformBlockIndex(te,N.name),n.uniformBlockBinding(te,pe,pe),K.set(N,pe))}function ee(N,te,K){let le=c.get(te).get(N);l[le]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,K),l[le]=K)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,j={},u={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,S=null,x=null,w=null,b=null,v=null,M=new Ee(0,0,0),I=0,R=!1,L=null,F=null,B=null,D=null,z=null,Y.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Le,bindFramebuffer:je,drawBuffers:Te,useProgram:Oe,setBlending:ct,setMaterial:pt,setFlipSided:Xt,setCullFace:ut,setLineWidth:kt,setPolygonOffset:Dt,setScissorTest:ti,activeTexture:rt,bindTexture:Mt,unbindTexture:H,compressedTexImage2D:mi,compressedTexImage3D:Et,texImage2D:E,texImage3D:q,pixelStorei:ie,getParameter:re,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:Ve,texStorage3D:P,texSubImage2D:_t,texSubImage3D:de,compressedTexSubImage2D:Yt,compressedTexSubImage3D:ke,scissor:he,viewport:ve,reset:fe}}function ay(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return p?new OffscreenCanvas(P,E):co("canvas")}function y(P,E,q){let re=1,ie=Ve(P);if((ie.width>q||ie.height>q)&&(re=q/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let he=Math.floor(re*ie.width),ve=Math.floor(re*ie.height);u===void 0&&(u=m(he,ve));let J=E?m(he,ve):u;return J.width=he,J.height=ve,J.getContext("2d").drawImage(P,0,0,he,ve),Ue("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+ve+")."),J}else return"data"in P&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function S(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,E,q,re,ie,he=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===n.RED&&(q===n.FLOAT&&(J=n.R32F),q===n.HALF_FLOAT&&(J=n.R16F),q===n.UNSIGNED_BYTE&&(J=n.R8),q===n.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),q===n.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.R8UI),q===n.UNSIGNED_SHORT&&(J=n.R16UI),q===n.UNSIGNED_INT&&(J=n.R32UI),q===n.BYTE&&(J=n.R8I),q===n.SHORT&&(J=n.R16I),q===n.INT&&(J=n.R32I)),E===n.RG&&(q===n.FLOAT&&(J=n.RG32F),q===n.HALF_FLOAT&&(J=n.RG16F),q===n.UNSIGNED_BYTE&&(J=n.RG8),q===n.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),q===n.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RG8UI),q===n.UNSIGNED_SHORT&&(J=n.RG16UI),q===n.UNSIGNED_INT&&(J=n.RG32UI),q===n.BYTE&&(J=n.RG8I),q===n.SHORT&&(J=n.RG16I),q===n.INT&&(J=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RGB8UI),q===n.UNSIGNED_SHORT&&(J=n.RGB16UI),q===n.UNSIGNED_INT&&(J=n.RGB32UI),q===n.BYTE&&(J=n.RGB8I),q===n.SHORT&&(J=n.RGB16I),q===n.INT&&(J=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),q===n.UNSIGNED_INT&&(J=n.RGBA32UI),q===n.BYTE&&(J=n.RGBA8I),q===n.SHORT&&(J=n.RGBA16I),q===n.INT&&(J=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),q===n.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),E===n.RGBA){let ee=he?lo:tt.getTransfer(ie);q===n.FLOAT&&(J=n.RGBA32F),q===n.HALF_FLOAT&&(J=n.RGBA16F),q===n.UNSIGNED_BYTE&&(J=ee===mt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),q===n.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(P,E){let q;return P?E===null||E===on||E===ks?q=n.DEPTH24_STENCIL8:E===$i?q=n.DEPTH32F_STENCIL8:E===Pr&&(q=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===on||E===ks?q=n.DEPTH_COMPONENT24:E===$i?q=n.DEPTH_COMPONENT32F:E===Pr&&(q=n.DEPTH_COMPONENT16),q}function M(P,E){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==oi&&P.minFilter!==At?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function I(P){let E=new WeakRef(P);i.get(P).__ref=E,g.add(E),_.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(g.delete(E),_.unregister(E))}function L(P){B(P.target)}function F(P){D(P.target)}function B(P){P.removeEventListener("dispose",L),R(P),G(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",F),R(P),O(P)}function z(){for(let P of g){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):B(E))}g.clear(),d.clear()}function G(P){let E=i.get(P);if(E.__webglInit===void 0)return;let q=P.source,re=f.get(q);if(re){let ie=re[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&W(P),Object.keys(re).length===0&&f.delete(q)}i.remove(P)}function W(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let q=P.source,re=f.get(q);delete re[E.__cacheKey],o.memory.textures--}function O(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&B(q),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let he=0;he<E.__webglFramebuffer[ie].length;he++)n.deleteFramebuffer(E.__webglFramebuffer[ie][he]);else n.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[ie]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let re=P.textures;for(let ie=0,he=re.length;ie<he;ie++){let ve=i.get(re[ie]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(re[ie])}i.remove(P)}let U=0;function V(){U=0}function j(){return U}function se(P){U=P}function ge(){let P=U;return P>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,P}function Y(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Q(P,E){let q=i.get(P);if(P.isVideoTexture&&Yt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let re=P.image;if(re===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function ce(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){pt(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function we(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){pt(q,P,E);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function ae(P,E){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Xt(q,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let Le={[fn]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},je={[oi]:n.NEAREST,[vf]:n.NEAREST_MIPMAP_NEAREST,[No]:n.NEAREST_MIPMAP_LINEAR,[At]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},Te={[bf]:n.NEVER,[Qh]:n.ALWAYS,[Mf]:n.LESS,[jh]:n.LEQUAL,[Sf]:n.EQUAL,[Jh]:n.GEQUAL,[wf]:n.GREATER,[Ef]:n.NOTEQUAL};function Oe(P,E){if(E.type===$i&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===At||E.magFilter===Rl||E.magFilter===No||E.magFilter===Wi||E.minFilter===At||E.minFilter===Rl||E.minFilter===No||E.minFilter===Wi)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Le[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Le[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Le[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,je[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,je[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===oi||E.minFilter!==No&&E.minFilter!==Wi||E.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function st(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),I(E));let re=E.source,ie=f.get(re);ie===void 0&&(ie={},f.set(re,ie));let he=Y(E);if(he!==P.__cacheKey){ie[he]===void 0&&(ie[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[he].usedTimes++;let ve=ie[P.__cacheKey];ve!==void 0&&(ie[P.__cacheKey].usedTimes--,ve.usedTimes===0&&W(E)),P.__cacheKey=he,P.__webglTexture=ie[he].texture}return q}function qe(P,E,q){return Math.floor(Math.floor(P/q)/E)}function ct(P,E,q,re){let he=P.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,re,E.data);else{he.sort((N,te)=>N.start-te.start);let ve=0;for(let N=1;N<he.length;N++){let te=he[ve],K=he[N],pe=te.start+te.count,le=qe(K.start,E.width,4),ue=qe(te.start,E.width,4);K.start<=pe+1&&le===ue&&qe(K.start+K.count-1,E.width,4)===le?te.count=Math.max(te.count,K.start+K.count-te.start):(++ve,he[ve]=K)}he.length=ve+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let N=0,te=he.length;N<te;N++){let K=he[N],pe=Math.floor(K.start/4),le=Math.ceil(K.count/4),ue=pe%E.width,De=Math.floor(pe/E.width),Je=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,ue,De,Je,oe,q,re,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function pt(P,E,q){let re=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=n.TEXTURE_3D);let ie=st(P,E),he=E.source;t.bindTexture(re,P.__webglTexture,n.TEXTURE0+q);let ve=i.get(he);if(he.version!==ve.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let oe=tt.getPrimaries(tt.workingColorSpace),Fe=E.colorSpace===$n?null:tt.getPrimaries(E.colorSpace),Ke=E.colorSpace===$n||oe===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=y(E.image,!1,s.maxTextureSize);ee=ke(E,ee);let fe=r.convert(E.format,E.colorSpace),N=r.convert(E.type),te=b(E.internalFormat,fe,N,E.normalized,E.colorSpace,E.isVideoTexture);Oe(re,E);let K,pe=E.mipmaps,le=E.isVideoTexture!==!0,ue=ve.__version===void 0||ie===!0,De=he.dataReady,Je=M(E,ee);if(E.isDepthTexture)te=v(E.format===Wn,E.type),ue&&(le?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,N,null));else if(E.isDataTexture)if(pe.length>0){le&&ue&&t.texStorage2D(n.TEXTURE_2D,Je,te,pe[0].width,pe[0].height);for(let oe=0,Fe=pe.length;oe<Fe;oe++)K=pe[oe],le?De&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,fe,N,K.data):t.texImage2D(n.TEXTURE_2D,oe,te,K.width,K.height,0,fe,N,K.data);E.generateMipmaps=!1}else le?(ue&&t.texStorage2D(n.TEXTURE_2D,Je,te,ee.width,ee.height),De&&ct(E,ee,fe,N)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,N,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,te,pe[0].width,pe[0].height,ee.depth);for(let oe=0,Fe=pe.length;oe<Fe;oe++)if(K=pe[oe],E.format!==Ui)if(fe!==null)if(le){if(De)if(E.layerUpdates.size>0){let Ke=cu(K.width,K.height,E.format,E.type);for(let ye of E.layerUpdates){let yt=K.data.subarray(ye*Ke/K.data.BYTES_PER_ELEMENT,(ye+1)*Ke/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,K.width,K.height,1,fe,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,ee.depth,fe,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,te,K.width,K.height,ee.depth,0,K.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,ee.depth,fe,N,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,te,K.width,K.height,ee.depth,0,fe,N,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(n.TEXTURE_2D,Je,te,pe[0].width,pe[0].height);for(let oe=0,Fe=pe.length;oe<Fe;oe++)K=pe[oe],E.format!==Ui?fe!==null?le?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,te,K.width,K.height,0,K.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?De&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K.width,K.height,fe,N,K.data):t.texImage2D(n.TEXTURE_2D,oe,te,K.width,K.height,0,fe,N,K.data)}else if(E.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,te,ee.width,ee.height,ee.depth),De)if(E.layerUpdates.size>0){let oe=cu(ee.width,ee.height,E.format,E.type);for(let Fe of E.layerUpdates){let Ke=ee.data.subarray(Fe*oe/ee.data.BYTES_PER_ELEMENT,(Fe+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,ee.width,ee.height,1,fe,N,Ke)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,N,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,fe,N,ee.data);else if(E.isData3DTexture)le?(ue&&t.texStorage3D(n.TEXTURE_3D,Je,te,ee.width,ee.height,ee.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,N,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,fe,N,ee.data);else if(E.isFramebufferTexture){if(ue)if(le)t.texStorage2D(n.TEXTURE_2D,Je,te,ee.width,ee.height);else{let oe=ee.width,Fe=ee.height;for(let Ke=0;Ke<Je;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,te,oe,Fe,0,fe,N,null),oe>>=1,Fe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),d.add(E),oe.onpaint=Fe=>{let Ke=Fe.changedElements;for(let ye of d)Ke.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Ke=n.RGBA,ye=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ke,ye,yt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(le&&ue){let oe=Ve(pe[0]);t.texStorage2D(n.TEXTURE_2D,Je,te,oe.width,oe.height)}for(let oe=0,Fe=pe.length;oe<Fe;oe++)K=pe[oe],le?De&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,fe,N,K):t.texImage2D(n.TEXTURE_2D,oe,te,fe,N,K);E.generateMipmaps=!1}else if(le){if(ue){let oe=Ve(ee);t.texStorage2D(n.TEXTURE_2D,Je,te,oe.width,oe.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,N,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,fe,N,ee);S(E)&&E.mipmapsAutoUpdate===!0&&x(re),ve.__version=he.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Xt(P,E,q){if(E.image.length!==6)return;let re=st(P,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let he=i.get(ie);if(ie.version!==he.__version||re===!0){t.activeTexture(n.TEXTURE0+q);let ve=tt.getPrimaries(tt.workingColorSpace),J=E.colorSpace===$n?null:tt.getPrimaries(E.colorSpace),ee=E.colorSpace===$n||ve===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,te=[];for(let ye=0;ye<6;ye++)!fe&&!N?te[ye]=y(E.image[ye],!0,s.maxCubemapSize):te[ye]=N?E.image[ye].image:E.image[ye],te[ye]=ke(E,te[ye]);let K=te[0],pe=r.convert(E.format,E.colorSpace),le=r.convert(E.type),ue=b(E.internalFormat,pe,le,E.normalized,E.colorSpace),De=E.isVideoTexture!==!0,Je=he.__version===void 0||re===!0,oe=ie.dataReady,Fe=M(E,K);Oe(n.TEXTURE_CUBE_MAP,E);let Ke;if(E.isDepthTexture){if(ue=v(E.format===Wn,E.type),Je)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ue,K.width,K.height,0,pe,le,null)}else if(fe){De&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,ue,K.width,K.height);for(let ye=0;ye<6;ye++){Ke=te[ye].mipmaps;for(let yt=0;yt<Ke.length;yt++){let ii=Ke[yt];E.format!==Ui?pe!==null?De?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt,0,0,ii.width,ii.height,pe,ii.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt,ue,ii.width,ii.height,0,ii.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt,0,0,ii.width,ii.height,pe,le,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt,ue,ii.width,ii.height,0,pe,le,ii.data)}}}else{if(Ke=E.mipmaps,De&&Je){Ke.length>0&&Fe++;let ye=Ve(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,ue,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(N){De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te[ye].width,te[ye].height,pe,le,te[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ue,te[ye].width,te[ye].height,0,pe,le,te[ye].data);for(let yt=0;yt<Ke.length;yt++){let jn=Ke[yt].image[ye].image;De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt+1,0,0,jn.width,jn.height,pe,le,jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt+1,ue,jn.width,jn.height,0,pe,le,jn.data)}}else{De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,pe,le,te[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ue,pe,le,te[ye]);for(let yt=0;yt<Ke.length;yt++){let ii=Ke[yt];De?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt+1,0,0,pe,le,ii.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt+1,ue,pe,le,ii.image[ye])}}}S(E)&&E.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),he.__version=ie.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ut(P,E,q,re,ie,he){let ve=r.convert(q.format,q.colorSpace),J=r.convert(q.type),ee=b(q.internalFormat,ve,J,q.normalized,q.colorSpace),fe=i.get(E),N=i.get(q);if(N.__renderTarget=E,!fe.__hasExternalTextures){let te=Math.max(1,E.width>>he),K=Math.max(1,E.height>>he);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,ee,te,K,E.depth,0,ve,J,null):t.texImage2D(ie,he,ee,te,K,0,ve,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ie,N.__webglTexture,0,_t(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ie,N.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(P,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let re=E.depthTexture,ie=re&&re.isDepthTexture?re.type:null,he=v(E.stencilBuffer,ie),ve=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(E),he,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(E),he,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,he,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,P)}else{let re=E.textures;for(let ie=0;ie<re.length;ie++){let he=re[ie],ve=r.convert(he.format,he.colorSpace),J=r.convert(he.type),ee=b(he.internalFormat,ve,J,he.normalized,he.colorSpace);de(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(E),ee,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(E),ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ee,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(P,E,q){let re=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(E.depthTexture);ie.__renderTarget=E;let he=re?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||he.width!==E.width||he.height!==E.height)&&(he.width=E.width,he.height=E.height,E.depthTexture.needsUpdate=!0),re?ae(E.depthTexture,0):Q(E.depthTexture,0);let ve=ie.__webglTexture,J=_t(E),ee=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,fe=E.depthTexture.format===Wn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Bn)de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,ve,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,ve,0);else if(E.depthTexture.format===Wn)de(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,ve,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(P){let E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=re}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let re=0;re<6;re++)Dt(E.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?Dt(E.__webglFramebuffer[0],P,0):Dt(E.__webglFramebuffer,P,0);else if(q){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=n.createRenderbuffer(),kt(E.__webglDepthbuffer[re],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),kt(E.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(P,E,q){let re=i.get(P);E!==void 0&&ut(re.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ti(P)}function Mt(P){let E=P.texture,q=i.get(P),re=i.get(E);P.addEventListener("dispose",F),I(P);let ie=P.textures,he=P.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=E.version,o.memory.textures++),he){q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){q.__webglFramebuffer[J]=[];for(let ee=0;ee<E.mipmaps.length;ee++)q.__webglFramebuffer[J][ee]=n.createFramebuffer()}else q.__webglFramebuffer[J]=n.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)q.__webglFramebuffer[J]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ve)for(let J=0,ee=ie.length;J<ee;J++){let fe=i.get(ie[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&de(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){let ee=ie[J];q.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[J]);let fe=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),te=b(ee.internalFormat,fe,N,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),K=_t(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,q.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)ut(q.__webglFramebuffer[J][ee],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else ut(q.__webglFramebuffer[J],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(E)?x(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let J=0,ee=ie.length;J<ee;J++){let fe=ie[J],N=i.get(fe),te=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),Oe(te,fe),ut(q.__webglFramebuffer,P,fe,n.COLOR_ATTACHMENT0+J,te,0),S(fe)&&x(te)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,re.__webglTexture),Oe(J,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)ut(q.__webglFramebuffer[ee],P,E,n.COLOR_ATTACHMENT0,J,ee);else ut(q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,J,0);S(E)?x(J):E.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ti(P)}function H(P){let E=P.textures;for(let q=0,re=E.length;q<re;q++){let ie=E[q];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let he=w(P),ve=i.get(ie).__webglTexture;t.bindTexture(he,ve),x(he),t.unbindTexture()}}}let mi=[];function Et(P){if(P.samples>0){if(de(P)===!1){let E=P.textures,q=P.width,re=P.height,ie=n.COLOR_BUFFER_BIT,he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(P),J=E.length>1;if(J)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let N=i.get(E[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,q,re,0,0,q,re,ie,n.NEAREST),l===!0&&(mi.length=0,mi.push(n.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&mi.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let N=i.get(E[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function _t(P){return Math.min(s.maxSamples,P.samples)}function de(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Yt(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ke(P,E){let q=P.colorSpace,re=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ao&&q!==$n&&(tt.getTransfer(q)===mt?(re!==Ui||ie!==yi)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",q)),E}function Ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=V,this.getTextureUnits=j,this.setTextureUnits=se,this.setTexture2D=Q,this.setTexture2DArray=ce,this.setTexture3D=we,this.setTextureCube=ae,this.rebindTextures=rt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=de,this.dispose=z}function ly(n,e){function t(i,s=$n){let r,o=tt.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===Pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return n.BYTE;if(i===qh)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===Cl)return n.INT;if(i===on)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===Rt)return n.HALF_FLOAT;if(i===Zh)return n.ALPHA;if(i===Kh)return n.RGB;if(i===Ui)return n.RGBA;if(i===Bn)return n.DEPTH_COMPONENT;if(i===Wn)return n.DEPTH_STENCIL;if(i===ds)return n.RED;if(i===Ll)return n.RED_INTEGER;if(i===fs)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Uo||i===ko||i===Bo||i===Oo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nl||i===Ul||i===kl||i===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===zl||i===Hl||i===Gl||i===Vl||i===zo||i===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===zl)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gl)return r.COMPRESSED_R11_EAC;if(i===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===zo)return r.COMPRESSED_RG11_EAC;if(i===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$l||i===ql||i===Xl||i===Yl||i===Zl||i===Kl||i===jl||i===Jl||i===Ql||i===ec||i===tc||i===ic||i===nc||i===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$l)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rc||i===oc||i===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===rc)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lc||i===cc||i===Ho||i===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ft({vertexShader:cy,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends pn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Su,m={},y=t.getContextAttributes(),S=null,x=null,w=[],b=[],v=new _e,M=null,I=null,R=new hi;R.viewport=new bt;let L=new hi;L.viewport=new bt;let F=[R,L],B=new Sl,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=w[Y];return Q===void 0&&(Q=new xr,w[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=w[Y];return Q===void 0&&(Q=new xr,w[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=w[Y];return Q===void 0&&(Q=new xr,w[Y]=Q),Q.getHandSpace()};function G(Y){let Q=b.indexOf(Y.inputSource);if(Q===-1)return;let ce=w[Q];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,c||o),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<w.length;Y++){let Q=b[Y];Q!==null&&(b[Y]=null,w[Y].disconnect(Q))}D=null,z=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(S),f=null,u=null,d=null,s=null,x=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,we=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=y.stencil?Wn:Bn,we=y.stencil?ks:on);let Le={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new wt(u.textureWidth,u.textureHeight,{format:Ui,type:yi,depthTexture:new zn(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new wt(f.framebufferWidth,f.framebufferHeight,{format:Ui,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(Y){for(let Q=0;Q<Y.removed.length;Q++){let ce=Y.removed[Q],we=b.indexOf(ce);we>=0&&(b[we]=null,w[we].disconnect(ce))}for(let Q=0;Q<Y.added.length;Q++){let ce=Y.added[Q],we=b.indexOf(ce);if(we===-1){for(let Le=0;Le<w.length;Le++)if(Le>=b.length){b.push(ce),we=Le;break}else if(b[Le]===null){b[Le]=ce,we=Le;break}if(we===-1)break}let ae=w[we];ae&&ae.connect(ce)}}function U(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,ce=Y.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),B.near=L.near=R.near=Q,B.far=L.far=R.far=ce,(D!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,z=B.far),B.layers.mask=Y.layers.mask|6,R.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let we=Y.parent,ae=B.cameras;U(B,we);for(let Le=0;Le<ae.length;Le++)U(ae[Le],we);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,B,we)};function V(Y,Q,ce){ce===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(Y){return m[Y]};let j=null;function se(Y,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let we=!1;ce.length!==B.cameras.length&&(B.cameras.length=0,we=!0);for(let Te=0;Te<ce.length;Te++){let Oe=ce[Te],st=null;if(f!==null)st=f.getViewport(Oe);else{let ct=d.getViewSubImage(u,Oe);st=ct.viewport,Te===0&&(e.setRenderTargetTextures(x,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(x))}let qe=F[Te];qe===void 0&&(qe=new hi,qe.layers.enable(Te),qe.viewport=new bt,F[Te]=qe),qe.matrix.fromArray(Oe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Oe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(st.x,st.y,st.width,st.height),Te===0&&(B.matrix.copy(qe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),we===!0&&B.cameras.push(qe)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Te=d.getDepthInformation(ce[0]);Te&&Te.isValid&&Te.texture&&p.init(Te,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Te=0;Te<ce.length;Te++){let Oe=ce[Te].camera;if(Oe){let st=m[Oe];st||(st=new yo,m[Oe]=st);let qe=d.getCameraImage(Oe);st.sourceTexture=qe}}}}for(let ce=0;ce<w.length;ce++){let we=b[ce],ae=w[ce];we!==null&&ae!==void 0&&ae.update(we,Q,c||o)}j&&j(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let ge=new tp;ge.setAnimationLoop(se),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}},uy=new Xe,up=new Ge;up.set(-1,0,0,0,1,0,0,0,1);function dy(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ou(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,S,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===di&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===di&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),S=y.envMap,x=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(up),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===di&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fy(n,e,t,i){let s={},r={};function o(y,S){let x=S.program;i.uniformBlockBinding(y,x,s[y.id])}function a(y,S){let x=s[y.id];x===void 0&&(g(y),x=l(y),s[y.id]=x,y.addEventListener("dispose",p));let w=S.program;i.updateUBOMapping(y,w);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let S=n.createBuffer(),x=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],x=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,v=x.length;b<v;b++){let M=x[b];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)h(M[I],b,I,w);else h(M,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,x,w){if(u(y,S,x,w)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let I=0;I<v.length;I++){let R=v[I],L=_(R,!0);d(R,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function d(y,S,x){typeof y=="number"||typeof y=="boolean"?S[x]=y:y.isMatrix3?(S[x]=y.elements[0],S[x+1]=y.elements[1],S[x+2]=y.elements[2],S[x+3]=0,S[x+4]=y.elements[3],S[x+5]=y.elements[4],S[x+6]=y.elements[5],S[x+7]=0,S[x+8]=y.elements[6],S[x+9]=y.elements[7],S[x+10]=y.elements[8],S[x+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-x),x):y.toArray(S,x)}function u(y,S,x,w){let b=y.value,v=S+"_"+x;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let M=w[v],I=!1;for(let R=0;R<b.length;R++)f(b[R],M,R)===!0&&(I=!0);return I}return f(b,w,v)}function f(y,S,x){if(S[x]===void 0)return typeof y=="number"||typeof y=="boolean"?S[x]=y:ArrayBuffer.isView(y)?S[x]=y.slice():S[x]=y.clone(),!0;{let w=S[x];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let S=y.uniforms,x=0,w=16;for(let v=0,M=S.length;v<M;v++){let I=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,L=I.length;R<L;R++){let F=I[R],B=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(S[v])||Array.isArray(F.value),z=x;for(let W=0,O=B.length;W<O;W++){let U=B[W],V=_(U,D),j=x%w,se=j%V.boundary,ge=j+se;x+=se,ge!==0&&w-ge<V.storage&&(x+=w-ge),W===0&&(z=x),x+=V.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((x-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let b=x%w;return b>0&&(x+=w-b),y.__size=x,y.__cache={},this}function _(y,S){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(y){let S=y.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function my(){return yn===null&&(yn=new tn(py,16,16,fs,Rt),yn.name="DFG_LUT",yn.minFilter=At,yn.magFilter=At,yn.wrapS=Gi,yn.wrapT=Gi,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var mc=class{constructor(e={}){let{canvas:t=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=f,p=new Set([Fl,Dl,Ll]),m=new Set([yi,on,Pr,ks,Pl,Il]),y=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,b=null,v=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,B=null,D=null,z=null;this._outputColorSpace=Zt;let G=0,W=0,O=null,U=-1,V=null,j=new bt,se=new bt,ge=null,Y=new Ee(0),Q=0,ce=t.width,we=t.height,ae=1,Le=null,je=null,Te=new bt(0,0,ce,we),Oe=new bt(0,0,ce,we),st=!1,qe=new os,ct=new rl,pt=!1,Xt=!1,ut=new Xe,kt=new C,Dt=new bt,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Mt(){return O===null?ae:1}let H=i;function mi(A,k){return t.getContext(A,k)}let Et,_t,de,Yt,ke,Ve,P,E,q,re,ie,he,ve,J,ee,fe,N,te,K,pe,le,ue,De;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",ye,!1),H===null){let k="webgl2";if(H=mi(k,A),H===null)throw mi(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze("WebGLRenderer: "+A.message),A}function Je(){Et=new Tx(H),Et.init(),le=new ly(H,Et),_t=new mx(H,Et,e,le),de=new oy(H,Et),_t.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),B=H.createFramebuffer(),D=H.createFramebuffer(),z=H.createFramebuffer(),Yt=new Cx(H),ke=new q_,Ve=new ay(H,Et,de,ke,_t,le,Yt),P=new Ex(R),E=new I0(H),ue=new fx(H,E),q=new Ax(H,E,Yt,ue),re=new Ix(H,q,E,ue,Yt),te=new Px(H,_t,Ve),ee=new gx(ke),ie=new $_(R,P,Et,_t,ue,ee),he=new dy(R,ke),ve=new Y_,J=new ey(Et),N=new dx(R,P,de,re,g,l),fe=new ry(R,re,_t),De=new fy(H,Yt,_t,de),K=new px(H,Et,Yt),pe=new Rx(H,Et,Yt),Yt.programs=ie.programs,R.capabilities=_t,R.extensions=Et,R.properties=ke,R.renderLists=ve,R.shadowMap=fe,R.state=de,R.info=Yt}_!==yi&&(I=new Dx(_,t.width,t.height,a,s,r));let oe=new wu(R,H);this.xr=oe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=Et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A!==void 0&&(ae=A,this.setSize(ce,we,!1))},this.getSize=function(A){return A.set(ce,we)},this.setSize=function(A,k,Z=!0){if(oe.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,we=k,t.width=Math.floor(A*ae),t.height=Math.floor(k*ae),Z===!0&&(t.style.width=A+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(ce*ae,we*ae).floor()},this.setDrawingBufferSize=function(A,k,Z){ce=A,we=k,ae=Z,t.width=Math.floor(A*Z),t.height=Math.floor(k*Z),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===yi){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,k,Z,$){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,k,Z,$),de.viewport(j.copy(Te).multiplyScalar(Mt()).round())},this.getScissor=function(A){return A.copy(Oe)},this.setScissor=function(A,k,Z,$){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,k,Z,$),de.scissor(se.copy(Oe).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(A){de.setScissorTest(st=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){je=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,Z=!0){let $=0;if(A){let X=!1;if(O!==null){let xe=O.texture.format;X=p.has(xe)}if(X){let xe=O.texture.type,Ae=m.has(xe),me=N.getClearColor(),Me=N.getClearAlpha(),Ie=me.r,$e=me.g,ot=me.b;Ae?(y[0]=Ie,y[1]=$e,y[2]=ot,y[3]=Me,H.clearBufferuiv(H.COLOR,0,y)):(S[0]=Ie,S[1]=$e,S[2]=ot,S[3]=Me,H.clearBufferiv(H.COLOR,0,S))}else $|=H.COLOR_BUFFER_BIT}k&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),N.dispose(),ve.dispose(),J.dispose(),Ve.dispose(),ke.dispose(),P.dispose(),re.dispose(),q.dispose(),ue.dispose(),De.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",od),oe.removeEventListener("sessionend",ad),Ms.stop()};function Fe(A){A.preventDefault(),ho("WebGLRenderer: Context Lost."),L=!0}function Ke(){ho("WebGLRenderer: Context Restored."),L=!1;let A=Yt.autoReset,k=fe.enabled,Z=fe.autoUpdate,$=fe.needsUpdate,X=fe.type;Je(),Yt.autoReset=A,fe.enabled=k,fe.autoUpdate=Z,fe.needsUpdate=$,fe.type=X}function ye(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function yt(A){let k=A.target;k.removeEventListener("dispose",yt),ii(k)}function ii(A){jn(A),ke.remove(A)}function jn(A){let k=ke.get(A).programs;k!==void 0&&(k.forEach(function(Z){ie.releaseProgram(Z)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,Z,$,X,xe){k===null&&(k=ti);let Ae=X.isMesh&&X.matrixWorld.determinantAffine()<0,me=wm(A,k,Z,$,X);de.setMaterial($,Ae);let Me=Z.index,Ie=1;if($.wireframe===!0){if(Me=q.getWireframeAttribute(Z),Me===void 0)return;Ie=2}let $e=Z.drawRange,ot=Z.attributes.position,Ce=$e.start*Ie,at=($e.start+$e.count)*Ie;xe!==null&&(Ce=Math.max(Ce,xe.start*Ie),at=Math.min(at,(xe.start+xe.count)*Ie)),Me!==null?(Ce=Math.max(Ce,0),at=Math.min(at,Me.count)):ot!=null&&(Ce=Math.max(Ce,0),at=Math.min(at,ot.count));let zt=at-Ce;if(zt<0||zt===1/0)return;ue.setup(X,$,me,Z,Me);let Tt,St=K;if(Me!==null&&(Tt=E.get(Me),St=pe,St.setIndex(Tt)),X.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*Mt()),St.setMode(H.LINES)):St.setMode(H.TRIANGLES);else if(X.isLine){let gi=$.linewidth;gi===void 0&&(gi=1),de.setLineWidth(gi*Mt()),X.isLineSegments?St.setMode(H.LINES):X.isLineLoop?St.setMode(H.LINE_LOOP):St.setMode(H.LINE_STRIP)}else X.isPoints?St.setMode(H.POINTS):X.isSprite&&St.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let gi=X._multiDrawStarts,Pe=X._multiDrawCounts,Mi=X._multiDrawCount,gt=Me?E.get(Me).bytesPerElement:1,Ss=ke.get($).currentProgram.getUniforms();for(let vi=0;vi<Mi;vi++)Ss.setValue(H,"_gl_DrawID",vi),St.render(gi[vi]/gt,Pe[vi])}else if(X.isInstancedMesh)St.renderInstances(Ce,zt,X.count);else if(Z.isInstancedBufferGeometry){let gi=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,gi);St.renderInstances(Ce,zt,Pe)}else St.render(Ce,zt)};function rd(A,k,Z,$){F!==null&&A.isNodeMaterial&&F.setObject($,A),pt===!0&&ee.setState(A,Z,!1),A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=di,A.needsUpdate=!0,Xr(A,k,$),A.side=us,A.needsUpdate=!0,Xr(A,k,$),A.side=ai):Xr(A,k,$)}this.compile=function(A,k,Z=null){Z===null&&(Z=A),F!==null&&F.renderStart(A,k,Z),b=J.get(Z),b.init(k),M.push(b),Z.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Xt=this.localClippingEnabled,pt=ee.init(this.clippingPlanes,Xt),pt===!0&&ee.setGlobalState(this.clippingPlanes,k),F!==null&&fe.render(b.state.shadowsArray,Z,k);let $=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){let me=xe[Ae];rd(me,Z,k,X),$.add(me)}else rd(xe,Z,k,X),$.add(xe)}),b=M.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(A,k,Z=null){let $=this.compile(A,k,Z);return new Promise(X=>{function xe(){if($.forEach(function(Ae){let Me=ke.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&$.delete(Ae)}),$.size===0){X(A);return}setTimeout(xe,10)}Et.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ah=null;function Mm(A){ah&&ah(A)}function od(){Ms.stop()}function ad(){Ms.start()}let Ms=new tp;Ms.setAnimationLoop(Mm),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(A){ah=A,oe.setAnimationLoop(A),A===null?Ms.stop():Ms.start()},oe.addEventListener("sessionstart",od),oe.addEventListener("sessionend",ad),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(A,k);let Z=oe.enabled===!0&&oe.isPresenting===!0,$=I!==null&&(O===null||Z)&&I.begin(R,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,O),b=J.get(A,M.length),b.init(k),b.state.textureUnits=Ve.getTextureUnits(),M.push(b),ut.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ct.setFromArrayCamera(k):qe.setFromProjectionMatrix(ut,Vi,k.reversedDepth),Xt=this.localClippingEnabled,pt=ee.init(this.clippingPlanes,Xt),w=ve.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&lh(Ae,k,-1/0,R.sortObjects)}lh(A,k,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Le,je),rt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,rt&&N.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),pt===!0&&ee.beginShadows();let X=b.state.shadowsArray;if(fe.render(X,A,k),pt===!0&&ee.endShadows(),($&&I.hasRenderPass())===!1){let Ae=w.opaque,me=w.transmissive;if(b.setupLights(),k.isArrayCamera){let Me=k.cameras;if(me.length>0)for(let Ie=0,$e=Me.length;Ie<$e;Ie++){let ot=Me[Ie];cd(Ae,me,A,ot)}rt&&N.render(A);for(let Ie=0,$e=Me.length;Ie<$e;Ie++){let ot=Me[Ie];ld(w,A,ot,ot.viewport)}}else me.length>0&&cd(Ae,me,A,k),rt&&N.render(A),ld(w,A,k)}O!==null&&W===0&&(Ve.updateMultisampleRenderTarget(O),Ve.updateRenderTargetMipmap(O)),$&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),ue.resetDefaultState(),U=-1,V=null,M.pop(),M.length>0?(b=M[M.length-1],Ve.setTextureUnits(b.state.textureUnits),pt===!0&&ee.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,F!==null&&F.renderEnd()};function lh(A,k,Z,$){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ae=k.isArrayCamera?ct:qe;if(!A.frustumCulled||A.intersectsFrustum(Ae)){$&&Dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);let me=re.update(A),Me=A.material;Me.visible&&w.push(A,me,Me,Z,Dt.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Ae=k.isArrayCamera?ct:qe;if(!A.frustumCulled||A.intersectsFrustum(Ae)){let me=re.update(A),Me=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Dt.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Dt.copy(me.boundingSphere.center)),Dt.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(Me)){let Ie=me.groups;for(let $e=0,ot=Ie.length;$e<ot;$e++){let Ce=Ie[$e],at=Me[Ce.materialIndex];at&&at.visible&&w.push(A,me,at,Z,Dt.z,Ce,k)}}else Me.visible&&w.push(A,me,Me,Z,Dt.z,null,k)}}}let xe=A.children;for(let Ae=0,me=xe.length;Ae<me;Ae++)lh(xe[Ae],k,Z,$)}function ld(A,k,Z,$){let{opaque:X,transmissive:xe,transparent:Ae}=A;b.setupLightsView(Z),pt===!0&&ee.setGlobalState(R.clippingPlanes,Z),$&&de.viewport(j.copy($)),X.length>0&&ma(X,k,Z),xe.length>0&&ma(xe,k,Z),Ae.length>0&&ma(Ae,k,Z),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function cd(A,k,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Ce=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new wt(1,1,{generateMipmaps:!0,type:Ce?Rt:yi,minFilter:Wi,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let xe=b.state.transmissionRenderTarget[$.id],Ae=$.viewport||j;xe.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(Y),Q=R.getClearAlpha(),Q<1&&R.setClearColor(16777215,.5),R.clear(),rt&&N.render(Z);let $e=R.toneMapping;R.toneMapping=xn;let ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),pt===!0&&ee.setGlobalState(R.clippingPlanes,$),ma(A,Z,$),Ve.updateMultisampleRenderTarget(xe),Ve.updateRenderTargetMipmap(xe),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let at=0,zt=k.length;at<zt;at++){let Tt=k[at],{object:St,geometry:gi,material:Pe,group:Mi}=Tt;if(Pe.side===ai&&St.layers.test($.layers)){let gt=Pe.side;Pe.side=di,Pe.needsUpdate=!0,hd(St,Z,$,gi,Pe,Mi),Pe.side=gt,Pe.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ve.updateMultisampleRenderTarget(xe),Ve.updateRenderTargetMipmap(xe))}R.setRenderTarget(me,Me,Ie),R.setClearColor(Y,Q),ot!==void 0&&($.viewport=ot),R.toneMapping=$e}function ma(A,k,Z){let $=k.isScene===!0?k.overrideMaterial:null;for(let X=0,xe=A.length;X<xe;X++){let Ae=A[X],{object:me,geometry:Me,group:Ie}=Ae,$e=Ae.material;$e.allowOverride===!0&&$!==null&&($e=$),me.layers.test(Z.layers)&&hd(me,k,Z,Me,$e,Ie)}}function hd(A,k,Z,$,X,xe){F!==null&&X.isNodeMaterial&&F.setObject(A,X),A.onBeforeRender(R,k,Z,$,X,xe),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,k,Z,$,A,xe),X.transparent===!0&&X.side===ai&&X.forceSinglePass===!1?(X.side=di,X.needsUpdate=!0,R.renderBufferDirect(Z,k,$,X,A,xe),X.side=us,X.needsUpdate=!0,R.renderBufferDirect(Z,k,$,X,A,xe),X.side=ai):R.renderBufferDirect(Z,k,$,X,A,xe),A.onAfterRender(R,k,Z,$,X,xe)}function ud(A){let k=0;for(let Z of A)Z.texture!==null&&k++;return k}function Xr(A,k,Z){k.isScene!==!0&&(k=ti);let $=ke.get(A),X=b.state.lights,xe=b.state.shadowsArray,Ae=X.state.version,me=ie.getParameters(A,X.state,xe,k,Z,b.state.lightProbeGridArray),Me=ie.getProgramCacheKey(me),Ie=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let $e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=P.get(A.envMap||$.environment,$e),$.envMapRotation=$.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ie===void 0&&(A.addEventListener("dispose",yt),Ie=new Map,$.programs=Ie,$.programVariants=new Map);let ot=Ie.get(Me);if(ot!==void 0){if($.currentProgram===ot&&$.lightsStateVersion===Ae)return fd(A,me),ot}else me.uniforms=ie.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,Z,me),A.onBeforeCompile(me,R),ot=ie.acquireProgram(me,Me),Ie.set(Me,ot),$.uniforms=me.uniforms;let Ce=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=ee.uniform),fd(A,me),$.needsLights=Tm(A),$.lightsStateVersion=Ae,$.needsLights&&(Ce.ambientLightColor.value=X.state.ambient,Ce.lightProbe.value=X.state.probe,Ce.sunLights.value=X.state.sun,Ce.sunLightShadows.value=X.state.sunShadow,Ce.directionalLights.value=X.state.directional,Ce.directionalLightShadows.value=X.state.directionalShadow,Ce.spotLights.value=X.state.spot,Ce.spotLightShadows.value=X.state.spotShadow,Ce.rectAreaLights.value=X.state.rectArea,Ce.ltc_1.value=X.state.rectAreaLTC1,Ce.ltc_2.value=X.state.rectAreaLTC2,Ce.pointLights.value=X.state.point,Ce.pointLightShadows.value=X.state.pointShadow,Ce.hemisphereLights.value=X.state.hemi,Ce.sunShadowMatrix.value=X.state.sunShadowMatrix,Ce.sunShadowCascade.value=X.state.sunShadowCascade,Ce.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ce.spotLightMatrix.value=X.state.spotLightMatrix,Ce.spotLightMap.value=X.state.spotLightMap,Ce.pointShadowMatrix.value=X.state.pointShadowMatrix),$.numLightProbeGrids=ud(b.state.lightProbeGridArray),$.currentProgram=ot,$.uniformsList=null,ot}function Sm(A,k,Z,$,X){let xe=ke.get(A),Ae=xe.currentProgram.id+","+$+","+X,me=xe.programVariants.get(Ae);return me===void 0?(me=Xr(A,k,Z),xe.programVariants.set(Ae,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=$,xe.toneMapping=X),me}function dd(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Ir.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function fd(A,k){let Z=ke.get(A);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function wm(A,k,Z,$,X){k.isScene!==!0&&(k=ti),Ve.resetTextureUnits();let xe=k.fog,Ae=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,me=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:tt.workingColorSpace,Me=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ie=P.get($.envMap||Ae,Me),$e=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ot=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ce=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,zt=!!Z.morphAttributes.color,Tt=xn;$.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Tt=R.toneMapping);let St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gi=St!==void 0?St.length:0,Pe=ke.get($),Mi=b.state.lights;if(pt===!0&&(Xt===!0||A!==V)){let Nt=A===V&&$.id===U;ee.setState($,A,Nt)}let gt=!1,Ss=!1;$.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Mi.state.version||X.isBatchedMesh&&Pe.batching===!1||!X.isBatchedMesh&&Pe.batching===!0||X.isBatchedMesh&&Pe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pe.instancing===!1||!X.isInstancedMesh&&Pe.instancing===!0||X.isSkinnedMesh&&Pe.skinning===!1||!X.isSkinnedMesh&&Pe.skinning===!0||X.isInstancedMesh&&Pe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pe.instancingMorph===!1&&X.morphTexture!==null||Pe.envMap!==Ie||$.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==$e||Pe.vertexTangents!==ot||Pe.morphTargets!==Ce||Pe.morphNormals!==at||Pe.morphColors!==zt||Pe.morphTargetsCount!==gi||Pe.numLightProbeGrids!==ud(b.state.lightProbeGridArray)?gt=!0:(Pe.outputColorSpace!==me||Pe.toneMapping!==Tt)&&(Ss=!0):(gt=!0,Pe.__version=$.version);let vi=Pe.currentProgram;(gt===!0||Ss===!0)&&(vi=Ss===!0?Sm($,k,X,me,Tt):Xr($,k,X),F&&$.isNodeMaterial&&F.onUpdateProgram($,vi,Pe));let ga=!1,Jn=!1,ws=!1,dt=vi.getUniforms(),ci=Pe.uniforms;if(de.useProgram(vi.program)&&(ga=!0,Jn=!0,ws=!0),$.id!==U&&(U=$.id,Jn=!0),ga||V!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(H,"projectionMatrix",A.projectionMatrix),dt.setValue(H,"viewMatrix",A.matrixWorldInverse);let ni=dt.map.cameraPosition;ni!==void 0&&ni.setValue(H,kt.setFromMatrixPosition(A.matrixWorld)),_t.logarithmicDepthBuffer&&dt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&dt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,Jn=!0,ws=!0)}if(Pe.needsLights&&(Mi.state.sunShadowMap.length>0&&dt.setValue(H,"sunShadowMap",Mi.state.sunShadowMap,Ve),Mi.state.directionalShadowMap.length>0&&dt.setValue(H,"directionalShadowMap",Mi.state.directionalShadowMap,Ve),Mi.state.spotShadowMap.length>0&&dt.setValue(H,"spotShadowMap",Mi.state.spotShadowMap,Ve),Mi.state.pointShadowMap.length>0&&dt.setValue(H,"pointShadowMap",Mi.state.pointShadowMap,Ve)),X.isSkinnedMesh){dt.setOptional(H,X,"bindMatrix"),dt.setOptional(H,X,"bindMatrixInverse");let Nt=X.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),dt.setValue(H,"boneTexture",Nt.boneTexture,Ve))}X.isBatchedMesh&&(dt.setOptional(H,X,"batchingTexture"),dt.setValue(H,"batchingTexture",X._matricesTexture,Ve),dt.setOptional(H,X,"batchingIdTexture"),dt.setValue(H,"batchingIdTexture",X._indirectTexture,Ve),dt.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&dt.setValue(H,"batchingColorTexture",X._colorsTexture,Ve));let Ki=Z.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&te.update(X,Z,vi),(Jn||Pe.receiveShadow!==X.receiveShadow)&&(Pe.receiveShadow=X.receiveShadow,dt.setValue(H,"receiveShadow",X.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(ci.envMapIntensity.value=k.environmentIntensity),ci.dfgLUT!==void 0&&(ci.dfgLUT.value=my()),Jn){if(dt.setValue(H,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&Em(ci,ws),xe&&$.fog===!0&&he.refreshFogUniforms(ci,xe),he.refreshMaterialUniforms(ci,$,ae,we,b.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Nt=x,ni=0;for(let Cn of b.state.lightProbeGridArray)Cn.texture!==null&&(Nt.textures[ni]=Cn.texture,Nt.min[ni]=Cn.boundingBox.min,Nt.max[ni]=Cn.boundingBox.max,Nt.resolution[ni]=Cn.resolution,ni++);for(let Cn in Nt)Nt[Cn].length=ni;ci.probesSH.value=Nt.textures,ci.probesMin.value=Nt.min,ci.probesMax.value=Nt.max,ci.probesResolution.value=Nt.resolution}Ir.upload(H,dd(Pe),ci,Ve)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ir.upload(H,dd(Pe),ci,Ve),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&dt.setValue(H,"center",X.center),dt.setValue(H,"modelViewMatrix",X.modelViewMatrix),dt.setValue(H,"normalMatrix",X.normalMatrix),dt.setValue(H,"modelMatrix",X.matrixWorld),$.uniformsGroups!==void 0){let Nt=$.uniformsGroups;for(let ni=0,Cn=Nt.length;ni<Cn;ni++){let md=Nt[ni];De.update(md,vi),De.bind(md,vi)}}return vi}function Em(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Tm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,k,Z){let $=ke.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=k,ke.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let Z=ke.get(A);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,Z=0){O=A,G=k,W=Z;let $=null,X=!1,xe=!1;if(A){let me=ke.get(A);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(H.FRAMEBUFFER,me.__webglFramebuffer),j.copy(A.viewport),se.copy(A.scissor),ge=A.scissorTest,de.viewport(j),de.scissor(se),de.setScissorTest(ge),U=-1;return}else if(me.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(me.__hasExternalTextures)Ve.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $e=A.depthTexture;if(me.__boundDepthTexture!==$e){if($e!==null&&ke.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(xe=!0);let Ie=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ie[k])?$=Ie[k][Z]:$=Ie[k],X=!0):A.samples>0&&Ve.useMultisampledRTT(A)===!1?$=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Ie)?$=Ie[Z]:$=Ie,j.copy(A.viewport),se.copy(A.scissor),ge=A.scissorTest}else j.copy(Te).multiplyScalar(ae).floor(),se.copy(Oe).multiplyScalar(ae).floor(),ge=st;if(Z!==0&&($=B),de.bindFramebuffer(H.FRAMEBUFFER,$)&&de.drawBuffers(A,$),de.viewport(j),de.scissor(se),de.setScissorTest(ge),X){let me=ke.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,me.__webglTexture,Z)}else if(xe){let me=k;for(let Me=0;Me<A.textures.length;Me++){let Ie=ke.get(A.textures[Me]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Me,Ie.__webglTexture,Z,me)}}else if(A!==null&&Z!==0){let me=ke.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,me.__webglTexture,Z)}U=-1};function pd(A){let k=ke.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=_t.textureFormatReadable(A.format),k.__typeReadable=_t.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,Z,$,X,xe,Ae,me=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me){de.bindFramebuffer(H.FRAMEBUFFER,Me);try{let Ie=A.textures[me],$e=Ie.format,ot=Ie.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+me);let Ce=pd(Ie);if(Ce.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-$&&Z>=0&&Z<=A.height-X&&H.readPixels(k,Z,$,X,le.convert($e),le.convert(ot),xe)}finally{let Ie=O!==null?ke.get(O).__webglFramebuffer:null;de.bindFramebuffer(H.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(A,k,Z,$,X,xe,Ae,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me)if(k>=0&&k<=A.width-$&&Z>=0&&Z<=A.height-X){de.bindFramebuffer(H.FRAMEBUFFER,Me);let Ie=A.textures[me],$e=Ie.format,ot=Ie.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+me);let Ce=pd(Ie);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,at),H.bufferData(H.PIXEL_PACK_BUFFER,xe.byteLength,H.STREAM_READ),H.readPixels(k,Z,$,X,le.convert($e),le.convert(ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let zt=O!==null?ke.get(O).__webglFramebuffer:null;de.bindFramebuffer(H.FRAMEBUFFER,zt);let Tt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Rf(H,Tt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,at),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(at),H.deleteSync(Tt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,Z=0){let $=Math.pow(2,-Z),X=Math.floor(A.image.width*$),xe=Math.floor(A.image.height*$),Ae=k!==null?k.x:0,me=k!==null?k.y:0;Ve.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Ae,me,X,xe),de.unbindTexture()},this.copyTextureToTexture=function(A,k,Z=null,$=null,X=0,xe=0){let Ae,me,Me,Ie,$e,ot,Ce,at,zt,Tt=A.isCompressedTexture?A.mipmaps[xe]:A.image;if(Z!==null)Ae=Z.max.x-Z.min.x,me=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Ie=Z.min.x,$e=Z.min.y,ot=Z.isBox3?Z.min.z:0;else{let dt=Math.pow(2,-X);Ae=Math.floor(Tt.width*dt),me=Math.floor(Tt.height*dt),A.isDataArrayTexture?Me=Tt.depth:A.isData3DTexture?Me=Math.floor(Tt.depth*dt):Me=1,Ie=0,$e=0,ot=0}$!==null?(Ce=$.x,at=$.y,zt=$.z):(Ce=0,at=0,zt=0);let St=le.convert(k.format),gi=le.convert(k.type),Pe;k.isData3DTexture?(Ve.setTexture3D(k,0),Pe=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),Pe=H.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),Pe=H.TEXTURE_2D),de.activeTexture(H.TEXTURE0),de.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),de.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),de.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let Mi=de.getParameter(H.UNPACK_ROW_LENGTH),gt=de.getParameter(H.UNPACK_IMAGE_HEIGHT),Ss=de.getParameter(H.UNPACK_SKIP_PIXELS),vi=de.getParameter(H.UNPACK_SKIP_ROWS),ga=de.getParameter(H.UNPACK_SKIP_IMAGES);de.pixelStorei(H.UNPACK_ROW_LENGTH,Tt.width),de.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt.height),de.pixelStorei(H.UNPACK_SKIP_PIXELS,Ie),de.pixelStorei(H.UNPACK_SKIP_ROWS,$e),de.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);let Jn=A.isDataArrayTexture||A.isData3DTexture,ws=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let dt=ke.get(A),ci=ke.get(k),Ki=ke.get(dt.__renderTarget),Nt=ke.get(ci.__renderTarget);de.bindFramebuffer(H.READ_FRAMEBUFFER,Ki.__webglFramebuffer),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let ni=0;ni<Me;ni++)Jn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,X,ot+ni),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(k).__webglTexture,xe,zt+ni)),H.blitFramebuffer(Ie,$e,Ie+Ae,$e+me,Ce,at,Ce+Ae,at+me,H.DEPTH_BUFFER_BIT,H.NEAREST);de.bindFramebuffer(H.READ_FRAMEBUFFER,null),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||ke.has(A)){let dt=ke.get(A),ci=ke.get(k);de.bindFramebuffer(H.READ_FRAMEBUFFER,D),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,z);for(let Ki=0;Ki<Me;Ki++)Jn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dt.__webglTexture,X,ot+Ki):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dt.__webglTexture,X),ws?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ci.__webglTexture,xe,zt+Ki):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ci.__webglTexture,xe),X!==0?H.blitFramebuffer(Ie,$e,Ie+Ae,$e+me,Ce,at,Ce+Ae,at+me,H.COLOR_BUFFER_BIT,H.NEAREST):ws?H.copyTexSubImage3D(Pe,xe,Ce,at,zt+Ki,Ie,$e,Ae,me):H.copyTexSubImage2D(Pe,xe,Ce,at,Ie,$e,Ae,me);de.bindFramebuffer(H.READ_FRAMEBUFFER,null),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ws?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Pe,xe,Ce,at,zt,Ae,me,Me,St,gi,Tt.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,xe,Ce,at,zt,Ae,me,Me,St,Tt.data):H.texSubImage3D(Pe,xe,Ce,at,zt,Ae,me,Me,St,gi,Tt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,xe,Ce,at,Ae,me,St,gi,Tt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,xe,Ce,at,Tt.width,Tt.height,St,Tt.data):H.texSubImage2D(H.TEXTURE_2D,xe,Ce,at,Ae,me,St,gi,Tt);de.pixelStorei(H.UNPACK_ROW_LENGTH,Mi),de.pixelStorei(H.UNPACK_IMAGE_HEIGHT,gt),de.pixelStorei(H.UNPACK_SKIP_PIXELS,Ss),de.pixelStorei(H.UNPACK_SKIP_ROWS,vi),de.pixelStorei(H.UNPACK_SKIP_IMAGES,ga),xe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Pe),de.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){G=0,W=0,O=null,de.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Fr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gy=new sn(-1,1,1,-1,0,1),Eu=class extends Qe{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}},vy=new Eu,ms=class{constructor(e){this._mesh=new We(vy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Nr=class extends ki{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=an.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ms(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qo=class extends ki{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xc=class extends ki{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var _c=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new _e);this._width=i.width,this._height=i.height,t=new wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nr(Fr),this.copyPass.material.blending=Vn,this.timer=new Ao}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qo!==void 0&&(o instanceof qo?i=!0:o instanceof xc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yc=class extends ki{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ee}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var dp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ur=class n extends ki{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new _e(e.x,e.y):new _e(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wt(r,o,{type:Rt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new wt(r,o,{type:Rt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new wt(r,o,{type:Rt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=dp;this.highPassUniforms=an.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _e(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=an.clone(Fr.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader,premultipliedAlpha:!0,blending:rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new rs,this._fsQuad=new ms(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _e(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ft({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new _e(.5,.5)},direction:{value:new _e(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Ur.BlurDirectionX=new _e(1,0);Ur.BlurDirectionY=new _e(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var bc=class extends ki{constructor(){super(),this.isOutputPass=!0,this.uniforms=an.clone(Xo.uniforms),this.material=new Sr({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Co?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Lo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ci={x:0,z:-95},Ft={x:34,z:74,yaw:.12},Mc=520,Ne=(()=>{let n=Ci.x-Ft.x,e=Ci.z-Ft.z,t=Math.hypot(n,e),i=n/t,s=e/t,r=43.2;return{x:Ft.x+i*r,z:Ft.z+s*r,ux:i,uz:s,len:19,half:1.2,top:1}})();function Tu(n,e){let t=n-Ne.x,i=e-Ne.z;return{a:t*Ne.ux+i*Ne.uz,c:t*Ne.uz-i*Ne.ux}}function Os(n,e,t=0){let{a:i,c:s}=Tu(n,e);return i>-t&&i<Ne.len+t&&Math.abs(s)<Ne.half+t}var Au={basse:{label:"Basse",pixelRatio:1,terrainSeg:256,msaa:0,grassNear:{count:4e4,tile:26,range:[9,13,0,0],width:.06,segs:2},grassFar:null,trees:2200,treeNear:80,shadow:1024,shadowSize:55,water:.35,bloom:!1,particles:120,rocks:160},moyenne:{label:"Moyenne",pixelRatio:1.25,terrainSeg:384,msaa:4,grassNear:{count:11e4,tile:34,range:[12,17,0,0],width:.042,segs:3},grassFar:{count:5e4,tile:96,range:[34,46,12,16],width:.1,segs:1},trees:3600,treeNear:130,shadow:2048,shadowSize:80,water:.5,bloom:!0,particles:260,rocks:240},haute:{label:"Haute",pixelRatio:1.75,terrainSeg:512,msaa:4,grassNear:{count:18e4,tile:40,range:[15,20,0,0],width:.038,segs:3},grassFar:{count:8e4,tile:120,range:[44,58,15,19],width:.09,segs:1},trees:4600,treeNear:170,shadow:4096,shadowSize:110,water:.6,bloom:!0,particles:360,rocks:300}};function fp(){let n=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700;return n||e?"basse":"moyenne"}var Se={uTime:{value:0},uHeight:{value:null},uSunVis:{value:null},uMacro:{value:null},uSunDir:{value:new C(0,1,0)},uSunCol:{value:new Ee(1,1,1)},uMoonDir:{value:new C(-.056,.259,-.96).normalize()},uMoonCol:{value:new Ee(0,0,0)},uFogAway:{value:new Ee},uFogSide:{value:new Ee},uFogSun:{value:new Ee},uFogDensity:{value:1/5200},uFogFalloff:{value:1/140},uCamPos:{value:new C},uPlayer:{value:new C}},Ru=n=>n.toFixed(4),qn=`
#define WORLD ${Ru(1600)}
#define HALFW ${Ru(800)}
#define HMRES ${Ru(1024)}
vec2 hmUV(vec2 xz) { return ((xz + HALFW) / WORLD * (HMRES - 1.0) + 0.5) / HMRES; }
vec2 worldUV(vec2 xz) { return (xz + HALFW) / WORLD; }
`,Cu=`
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
`,Pu=`
uniform sampler2D uSunVis;
float sunVisAt(vec3 wpos) {
  return texture2D(uSunVis, worldUV(wpos.xz)).r;
}
`,xy=`
{
  vec4 _wp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
  _wp = instanceMatrix * _wp;
  #endif
  vW = (modelMatrix * _wp).xyz;
}
`;function _y({translucency:n,noSunVis:e}){let t=Ye.lights_fragment_begin,i="getDirectionalLightInfo( directionalLight, directLight );";if(!t.includes(i))throw new Error("lights_fragment_begin: hook introuvable");if(t=t.replace(i,i+`
 directLight.color *= sunVisF;`),n){let s="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",r=t.indexOf("NUM_DIR_LIGHTS > 0"),o=t.indexOf(s,r);if(r<0||o<0)throw new Error("lights_fragment_begin: boucle directionnelle introuvable");t=t.slice(0,o+s.length)+`
      {
        float bt = pow(saturate(dot(-geometryViewDir, directLight.direction)), 5.0);
        float wrap = saturate(dot(geometryNormal, directLight.direction) * 0.5 + 0.5);
        reflectedLight.directDiffuse += directLight.color * vTransColor * (bt * 1.6 + wrap * 0.18);
      }`+t.slice(o+s.length)}return(e?`float sunVisF = 1.0;
`:`float sunVisF = sunVisAt(vW);
`)+t}var yy=Ye.normal_fragment_begin.replace("normal *= faceDirection;","");function Vt(n,e={}){let t=n.uniforms;if(t.uSunVis=Se.uSunVis,t.uFogAway=Se.uFogAway,t.uFogSide=Se.uFogSide,t.uFogSun=Se.uFogSun,t.uSunDir=Se.uSunDir,t.uFogDensity=Se.uFogDensity,t.uFogFalloff=Se.uFogFalloff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
`+xy),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+qn+Pu+Cu).replace("#include <lights_fragment_begin>",_y(e)).replace("#include <fog_fragment>","gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);"),e.spec){let[i,s]=e.spec;n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      material.specularColor *= ${i.toFixed(3)}; material.specularColorBlended *= ${i.toFixed(3)}; material.specularF90 = ${s.toFixed(3)};`)}e.noFlip&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",yy))}var by=.5*(Math.sqrt(3)-1),Yo=(3-Math.sqrt(3))/6;function Xi(n=1){let e=new Uint8Array(512),t=new Uint8Array(256);for(let o=0;o<256;o++)t[o]=o;let i=n>>>0,s=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let o=255;o>0;o--){let a=Math.floor(s()*(o+1)),l=t[o];t[o]=t[a],t[a]=l}for(let o=0;o<512;o++)e[o]=t[o&255];let r=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]);return function(a,l){let c=(a+l)*by,h=Math.floor(a+c),d=Math.floor(l+c),u=(h+d)*Yo,f=a-(h-u),g=l-(d-u),_=f>g?1:0,p=1-_,m=f-_+Yo,y=g-p+Yo,S=f-1+2*Yo,x=g-1+2*Yo,w=h&255,b=d&255,v=0,M=.5-f*f-g*g;if(M>0){let L=(e[w+e[b]]&7)*2;M*=M,v+=M*M*(r[L]*f+r[L+1]*g)}let I=.5-m*m-y*y;if(I>0){let L=(e[w+_+e[b+p]]&7)*2;I*=I,v+=I*I*(r[L]*m+r[L+1]*y)}let R=.5-S*S-x*x;if(R>0){let L=(e[w+1+e[b+1]]&7)*2;R*=R,v+=R*R*(r[L]*S+r[L+1]*x)}return 70*v}}function Pi(n=7){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Wt=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};var Iu=Xi(11),Lu=Xi(23),mp=Xi(37),gp=Xi(51);function My(n,e,t,i){let s=0,r=1,o=1,a=0;for(let l=0;l<i;l++)s+=r*n(e*o,t*o),a+=r,r*=.5,o*=2.03;return s/a}function vp(n,e,t,i){let s=0,r=.55,o=1,a=1;for(let l=0;l<i;l++){let c=1-Math.abs(n(e*o,t*o));c*=c,c*=a,a=Math.min(1,Math.max(0,c*1.8)),s+=c*r,r*=.5,o*=2.07}return s}function Sy(n,e,t,i){let s=0,r=1,o=0,a=0,l=1,c=0,h=.01;for(let d=0;d<i;d++){let u=e*l+d*17.3,f=t*l-d*9.1,g=n(u,f);o+=(n(u+h,f)-g)/h,a+=(n(u,f+h)-g)/h,s+=r*g/(1+o*o+a*a),c+=r,r*=.5,l*=2.02}return s/c}var xp={x:Math.sin(.33),z:-Math.cos(.33)};function wy(n,e){let t=n+34*Lu(n*.0028,e*.0028),i=e+34*Lu(n*.0028+31.7,e*.0028-12.3),s=9+7*My(Iu,t*.0042,i*.0042,4)+.9*gp(n*.045,e*.045),r=Math.hypot(n*.95,e+40),o=Wt(220,580,r+95*mp(n*.0021,e*.0021));if(o>0){let d=(n*xp.x+(e+40)*xp.z)/Math.max(1,Math.hypot(n,e+40)),u=Wt(.78,.97,d+.06*Iu(n*.004,e*.004));o*=1-u*(.82-.4*Wt(480,760,r));let f=vp(Lu,t*.0019+3.1,i*.0019-1.7,4),g=Sy(gp,t*.0047+1.3,i*.0047+4.2,6),_=vp(mp,t*.013+7.7,i*.013-2.2,3);s+=o*o*(20+215*Math.pow(f,1.3)+95*g)+o*40,s+=o*o*(_-.3)*18*(.4+f)}let a=n-Ci.x,l=e-Ci.z,c=Math.hypot(a*.72,l*1.05)+26*Iu(n*.007+5.3,e*.007-3.1),h=1-Wt(105,205,c);if(h>0){let d=-9+Math.max(0,c-50)*.05;s=s*(1-h)+d*h}return s}var Sc=class{constructor(){this.res=1024,this.data=new Float32Array(1024*1024),this.step=1600/1023}async generate(e){let{res:t,data:i,step:s}=this,r=performance.now();for(let o=0;o<t;o++){let a=-800+o*s,l=o*t;for(let c=0;c<t;c++)i[l+c]=wy(-800+c*s,a);performance.now()-r>40&&(e&&e(o/t),await new Promise(c=>setTimeout(c,0)),r=performance.now())}e&&e(1)}sample(e,t){let{res:i,data:s}=this,r=(e+800)/1600*(i-1),o=(t+800)/1600*(i-1);r=Math.min(i-1.001,Math.max(0,r)),o=Math.min(i-1.001,Math.max(0,o));let a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,d=l*i+a,u=s[d],f=s[d+1],g=s[d+i],_=s[d+i+1];return(u*(1-c)+f*c)*(1-h)+(g*(1-c)+_*c)*h}normal(e,t,i=new C,s=1.6){let r=this.sample(e+s,t)-this.sample(e-s,t),o=this.sample(e,t+s)-this.sample(e,t-s);return i.set(-r,2*s,-o).normalize()}texture(){let e=new Uint16Array(this.data.length);for(let i=0;i<e.length;i++)e[i]=po.toHalfFloat(this.data[i]);let t=new tn(e,1024,1024,ds,Rt);return t.minFilter=At,t.magFilter=At,t.wrapS=t.wrapT=Gi,t.generateMipmaps=!1,t.needsUpdate=!0,t}},wc=class{constructor(e,t){this.renderer=e,this.rt=new wt(512,512,{type:Rt,depthBuffer:!1,minFilter:At,magFilter:At,generateMipmaps:!1}),this.mat=new ft({uniforms:{uHeight:{value:t},uSun:{value:new C(0,1,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:qn+`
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
        }`}),this.quad=new We(new Fi(2,2),this.mat),this.quad.frustumCulled=!1,this.cam=new sn(-1,1,1,-1,0,1)}bake(e){this.mat.uniforms.uSun.value.copy(e);let t=this.renderer.getRenderTarget();return this.renderer.setRenderTarget(this.rt),this.renderer.render(this.quad,this.cam),this.renderer.setRenderTarget(t),this.rt.texture}};var Ey=`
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
`,Ty={grass:`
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
    }`},Ay=`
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
}`,Ec=class{constructor(e){this.renderer=e,this.cam=new sn(-1,1,1,-1,0,1),this.geo=new Fi(2,2),this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy())}bake(e,t,i,s=1){let r=new wt(i,i,{type:Rt,depthBuffer:!1,wrapS:fn,wrapT:fn,minFilter:Wi,magFilter:At,generateMipmaps:!0,anisotropy:this.aniso}),o=new ft({uniforms:{uMode:{value:t},uStrength:{value:s},uSize:{value:i}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Ey+Ty[e]+Ay}),a=new We(this.geo,o);a.frustumCulled=!1;let l=this.renderer.getRenderTarget();return this.renderer.setRenderTarget(r),this.renderer.render(a,this.cam),this.renderer.setRenderTarget(l),o.dispose(),r.texture}bakeAll(e){let t={},i=[["grassA","grass",0,512],["grassN","grass",1,512,6],["rockA","rock",0,512],["rockN","rock",1,512,10],["pebA","pebbles",0,512],["pebN","pebbles",1,512,9],["barkA","bark",0,256],["barkN","bark",1,256,8],["waterN","water",1,512,9],["woodA","wood",0,256],["woodN","wood",1,256,5],["macro","macro",0,256]];return i.forEach(([s,r,o,a,l],c)=>{t[s]=this.bake(r,o,a,l||1),e&&e((c+1)/i.length)}),t.needles=Ry(),t}};function Ry(){let t=document.createElement("canvas");t.width=256,t.height=256;let i=document.createElement("canvas");i.width=256,i.height=256;let s=t.getContext("2d"),r=i.getContext("2d");s.fillStyle="rgb(38,58,30)",s.fillRect(0,0,256,256),r.fillStyle="#000",r.fillRect(0,0,256,256);let o=Pi(91);s.lineCap=r.lineCap="round";let a=[];for(let u=0;u<34;u++){let f=.04+o()*.75,g=(o()-.5)*1.7*(1-f*.4),_=(.22+o()*.3)*(1-f*.55);a.push({x:f*256,y:256/2+(o()-.5)*18*f,ang:g,len:_*256})}a.push({x:0,y:256/2,ang:0,len:256*.97});for(let u of a){let f=u.x+Math.cos(u.ang)*u.len,g=u.y+Math.sin(u.ang)*u.len;r.strokeStyle="#fff",s.strokeStyle="rgb(70,52,36)",r.lineWidth=s.lineWidth=2.2;for(let p of[s,r])p.beginPath(),p.moveTo(u.x,u.y),p.lineTo(f,g),p.stroke();let _=Math.floor(u.len/2.2);for(let p=0;p<_;p++){let m=p/_,y=u.x+(f-u.x)*m,S=u.y+(g-u.y)*m;for(let x of[-1,1]){let w=u.ang+x*(.75+o()*.5)+(o()-.5)*.3,b=(10+o()*10)*(1-m*.3),v=y+Math.cos(w)*b,M=S+Math.sin(w)*b,I=40+o()*50,R=24+o()*30,L=18+o()*22,F=m>.7&&o()<.5;s.strokeStyle=F?`rgb(${R+40},${I+45},${L+10})`:`rgb(${R},${I},${L})`,r.strokeStyle="#fff",s.lineWidth=r.lineWidth=1.5;for(let B of[s,r])B.beginPath(),B.moveTo(y,S),B.lineTo(v,M),B.stroke()}}}let l=s.getImageData(0,0,256,256).data,c=r.getImageData(0,0,256,256).data,h=new Uint8Array(256*256*4);for(let u=0;u<256*256;u++)h[u*4]=l[u*4],h[u*4+1]=l[u*4+1],h[u*4+2]=l[u*4+2],h[u*4+3]=c[u*4];let d=new tn(h,256,256,Ui);return d.colorSpace=Zt,d.generateMipmaps=!0,d.minFilter=Wi,d.magFilter=At,d.flipY=!1,d.anisotropy=4,d.needsUpdate=!0,d}function _p(n,e){let t=e+1,i=new Float32Array(t*t*3),s=new Float32Array(t*t*3),r=h=>h*(.35+.65*h*h),o=new C;for(let h=0;h<t;h++){let d=r(h/e*2-1)*800;for(let u=0;u<t;u++){let f=r(u/e*2-1)*800,g=(h*t+u)*3;i[g]=f,i[g+1]=n.sample(f,d),i[g+2]=d,n.normal(f,d,o),s[g]=o.x,s[g+1]=o.y,s[g+2]=o.z}}let a=new Uint32Array(e*e*6),l=0;for(let h=0;h<e;h++)for(let d=0;d<e;d++){let u=h*t+d,f=u+1,g=u+t,_=g+1;d+h&1?a.set([u,g,f,f,g,_],l):a.set([u,g,_,u,_,f],l),l+=6}let c=new Qe;return c.setAttribute("position",new Ze(i,3)),c.setAttribute("normal",new Ze(s,3)),c.setIndex(new Ze(a,1)),c.computeBoundingSphere(),c}function yp(n,e){let t=new xt({roughness:1,metalness:0});return t.onBeforeCompile=i=>{Vt(i),Object.assign(i.uniforms,{tGrassA:{value:n.grassA},tGrassN:{value:n.grassN},tRockA:{value:n.rockA},tRockN:{value:n.rockN},tPebA:{value:n.pebA},tPebN:{value:n.pebN},uMacro:Se.uMacro,uForest:{value:e}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      `).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);")},t.customProgramCacheKey=()=>"terrain-v1",t}var Cy=Xi(77),Py=Xi(91),vs=256;function bp(n,e,t,i){let s=n.sample(e,t);n.normal(e,t,i);let r=1-i.y,o=.5+.5*(.7*Cy(e*.0055,t*.0055)+.3*Py(e*.017,t*.017));o=Wt(.42,.62,o);let a=Math.hypot(e*.95,t+40);o=Math.max(o,Wt(250,330,a)*(1-Wt(420,520,a))*.85),o*=Wt(2.6,6.5,s),o*=1-Wt(120,175,s),o*=1-Wt(.38,.58,r);let l=Math.hypot(e-Ft.x,t-Ft.z);o*=Wt(40,95,l);let c=new _e(Ci.x-Ft.x,Ci.z-Ft.z).normalize(),h=(e-Ft.x)*c.x+(t-Ft.z)*c.y,d=Math.abs((e-Ft.x)*c.y-(t-Ft.z)*c.x);return h>0&&h<260&&(o*=Wt(40,90,d)),o}function Mp(n){let e=new Uint8Array(vs*vs),t=new C,i=1600/vs;for(let r=0;r<vs;r++)for(let o=0;o<vs;o++){let a=-800+(o+.5)*i,l=-800+(r+.5)*i;e[r*vs+o]=Math.round(bp(n,a,l,t)*255)}let s=new tn(e,vs,vs,ds,yi);return s.minFilter=At,s.magFilter=At,s.generateMipmaps=!1,s.needsUpdate=!0,s}function Sp(n){let e=Pi(2024),t=7.2,i=new C,s=[],r=Math.floor(1240/t);for(let o=0;o<r;o++)for(let a=0;a<r;a++){let l=-620+(a+e())*t,c=-620+(o+e())*t;if(Math.hypot(l,c+20)>640)continue;let h=bp(n,l,c,i),d=.012*Wt(3,6,n.sample(l,c))*(1-Wt(.3,.5,1-i.y))*(1-Wt(100,150,n.sample(l,c))),u=Wt(45,100,Math.hypot(l-Ft.x,c-Ft.z)),f=h*.85+d*u;if(e()>f)continue;let g=n.sample(l,c);g<2.2||s.push({x:l,y:g,z:c,s:.55+e()*.7*(.6+.4*h),rot:e()*Math.PI*2,v:Math.floor(e()*3),pr:e(),tilt:(e()-.5)*.06})}return s.sort((o,a)=>o.pr-a.pr),s}function Iy(n){let e=[];for(let s=0;s<n;s++){let r=s/n;e.push(-.5,r,0,.5,r,0)}e.push(0,1,0);let t=[];for(let s=0;s<n-1;s++){let r=s*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}let i=(n-1)*2;return t.push(i,i+1,i+2),{pos:e,idx:t}}function Du(n,e){let{count:t,tile:i,range:s,width:r,segs:o}=n,a=new Ls,{pos:l,idx:c}=Iy(o);a.setAttribute("position",new He(l,3)),a.setAttribute("normal",new He(new Array(l.length).fill(0).map((p,m)=>m%3===2?1:0),3)),a.setIndex(c);let h=new Float32Array(t*4),d=Pi(o*1e3+t),u=Math.ceil(Math.sqrt(t));for(let p=0;p<t;p++){let m=p%u,y=Math.floor(p/u);h[p*4]=((m+d())/u-.5)*i,h[p*4+1]=((y+d())/u-.5)*i,h[p*4+2]=d(),h[p*4+3]=d()}a.setAttribute("aOff",new gn(h,4)),a.instanceCount=t,a.boundingSphere=new ui(new C,1e6);let f=new xt({roughness:.82,metalness:0,side:ai}),g={uTile:{value:i},uRange:{value:new bt(...s)},uWidth:{value:r},uForest:{value:e}};f.onBeforeCompile=p=>{Vt(p,{translucency:!0,noFlip:!0,spec:[.6,.3]}),Object.assign(p.uniforms,g,{uHeight:Se.uHeight,uMacro:Se.uMacro,uCamPos:Se.uCamPos,uPlayer:Se.uPlayer,uTime:Se.uTime}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aOff;
        uniform sampler2D uHeight, uMacro, uForest;
        uniform vec3 uCamPos, uPlayer;
        uniform float uTime, uTile, uWidth;
        uniform vec4 uRange;
        varying vec3 vTransColor;
        varying vec3 vGrassCol;
        ${qn}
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
      `).replace("#include <begin_vertex>","vec3 transformed = bpos;"),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTransColor;
varying vec3 vGrassCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vGrassCol;")},f.customProgramCacheKey=()=>"grass-v1";let _=new We(a,f);return _.frustumCulled=!1,_.receiveShadow=!0,_.castShadow=!1,_.userData.hideInReflection=!0,_}var kr=16;function Ly(n,e){let t=Pi(n),i=[],s=[],r=[],o=[],a=[],l=[],c=[],h=new C,d=(x,w,b,v,M,I)=>(i.push(x.x,x.y,x.z),s.push(w.x,w.y,w.z),r.push(b,v),o.push(M,M,M),a.push(I),i.length/3-1),u=e?5:8,f=e?3:7;for(let x=0;x<=f;x++){let w=x/f*kr*.97,b=.36*Math.pow(1-w/kr,1.15)+.03;for(let v=0;v<=u;v++){let M=v/u*Math.PI*2;d(new C(Math.cos(M)*b,w-.4,Math.sin(M)*b),h.set(Math.cos(M),.12,Math.sin(M)).normalize(),v/u*2,w/2.5,1,w/kr*.12)}}for(let x=0;x<f;x++)for(let w=0;w<u;w++){let b=x*(u+1)+w,v=b+1,M=b+u+1,I=M+1;l.push(b,M,v,v,M,I)}let g=new C(0,1,0),_=e?1:2,p=(x,w,b,v,M,I)=>{let R=new C(0,-1,0),L=i.length/3;for(let F=0;F<=_;F++){let B=F/_,D=x.clone().addScaledVector(w,b*B).addScaledVector(R,b*.16*B*B);for(let z of[-1,1]){let G=D.clone().addScaledVector(v,z),W=new C(G.x,0,G.z),O=W.length();O>.001&&W.divideScalar(O);let U=W.multiplyScalar(.85).add(new C(0,.45+M*.5,0)).normalize(),V=(.42+.58*B)*(.62+.38*Math.sqrt(M))*I;d(G,U,B,z<0?0:1,V,(M*.35+B*.4)*Math.min(1,b/3))}}for(let F=0;F<_;F++){let B=L+F*2;c.push(B,B+1,B+2,B+1,B+3,B+2)}},m=1.8+t()*.6,y=e?1.3:.6;for(;m<kr-.6;){let x=(m-1.8)/(kr-1.8),w=Math.pow(1-x,.92)*4.3+.5,b=e?4:5+Math.floor(t()*3),v=t()*Math.PI*2;for(let M=0;M<b;M++){let I=v+M/b*Math.PI*2+(t()-.5)*.6,R=new C(Math.cos(I),0,Math.sin(I)),L=-.22-x*.12+(t()-.5)*.25,F=new C(R.x,L,R.z).normalize(),B=w*(.82+t()*.36),D=B*.5+.35,z=R.clone().multiplyScalar(.12).add(new C(0,m,0)),G=new C().crossVectors(F,g).normalize();G.applyAxisAngle(F,(t()-.5)*.6).multiplyScalar(D*.5);let W=.85+t()*.3;p(z,F,B,G,x,W);{let O=new C().crossVectors(F,G).normalize().multiplyScalar(D*.32);p(z,F,B*.9,O,x,W*.9)}}m+=y*(.8+t()*.45)}for(let x=0;x<(e?2:3);x++){let w=x/3*Math.PI,b=new C(Math.cos(w),0,Math.sin(w)).multiplyScalar(.45);p(new C(0,kr-1.6,0),g,2,b,1,1)}let S=new Qe;return S.setAttribute("position",new He(i,3)),S.setAttribute("normal",new He(s,3)),S.setAttribute("uv",new He(r,2)),S.setAttribute("color",new He(o,3)),S.setAttribute("aSway",new He(a,1)),S.setIndex([...l,...c]),S.addGroup(0,l.length,0),S.addGroup(l.length,c.length,1),S.computeBoundingSphere(),S}var wp=`
  #include <begin_vertex>
  {
    vec3 ip = vec3(instanceMatrix[3].x, 0.0, instanceMatrix[3].z);
    float ph = dot(ip.xz, vec2(0.07, 0.05));
    float w = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.25;
    transformed.x += w * aSway * 0.6;
    transformed.z += w * aSway * 0.25;
  }
`;function Dy(n,e){let t=new xt({map:n.barkA,normalMap:n.barkN,roughness:.92,metalness:0});t.normalScale.set(1.2,1.2),t.onBeforeCompile=s=>{Vt(s),s.uniforms.uTime=Se.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uTime;`).replace("#include <begin_vertex>",wp)},t.customProgramCacheKey=()=>"bark-v1";let i=new xt({map:n.needles,side:ai,vertexColors:!0,roughness:.78,metalness:0,alphaTest:.42,alphaToCoverage:e>0,color:new Ee(.78,.86,.72)});return i.onBeforeCompile=s=>{Vt(s,{translucency:!0,noFlip:!0,spec:[.3,.12]}),s.uniforms.uTime=Se.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uTime;
varying vec3 vTransColor;`).replace("#include <begin_vertex>",wp+`
vTransColor = vec3(0.07, 0.1, 0.02) * color.r;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTransColor;`).replace("#include <alphatest_fragment>",`diffuseColor.a = min(1.0, diffuseColor.a * (1.0 + 2.2 * smoothstep(15.0, 220.0, length(vW - cameraPosition))));
#include <alphatest_fragment>`)},i.customProgramCacheKey=()=>"leaf-v1-"+(e>0?"a2c":"at"),[t,i]}var Tc=class{constructor(e,t,i,s){this.scene=e,this.trees=t.slice(0,s.trees),this.nearR=s.treeNear,this.mats=Dy(i,s.msaa),this.meshes=[];let r=[0,0,0];for(let c of this.trees)r[c.v]++;let o=new Xe,a=new Gt,l=new Ei;this.matrices=this.trees.map(c=>(l.set(c.tilt,c.rot,c.tilt*.7),a.setFromEuler(l),o.compose(new C(c.x,c.y,c.z),a,new C(c.s,c.s*(.9+c.pr*7%1*.25),c.s)).clone()));for(let c=0;c<3;c++){let h=[];for(let d=0;d<2;d++){let u=new vn(Ly(100+c*17,d),this.mats,Math.max(1,r[c]));u.count=0,u.castShadow=d===0,u.receiveShadow=!0,u.frustumCulled=!1,e.add(u),h.push(u)}this.meshes.push(h)}this.last=new C(1e9,0,0),this.grid=new Map;for(let c of this.trees){let h=Math.floor(c.x/8)+","+Math.floor(c.z/8);this.grid.has(h)||this.grid.set(h,[]),this.grid.get(h).push({x:c.x,z:c.z,r:.38*c.s+.25})}}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<36)return;this.last.copy(e);let i=this.nearR*this.nearR,s=this.meshes.map(r=>r.map(()=>0));this.trees.forEach((r,o)=>{let a=r.x-e.x,l=r.z-e.z,c=a*a+l*l<i?0:1;this.meshes[r.v][c].setMatrixAt(s[r.v][c]++,this.matrices[o])}),this.meshes.forEach((r,o)=>r.forEach((a,l)=>{a.count=s[o][l],a.instanceMatrix.needsUpdate=!0}))}colliders(e,t,i){let s=Math.floor(e/8),r=Math.floor(t/8);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.grid.get(s+a+","+(r+o));l&&i.push(...l)}}dispose(){for(let e of this.meshes)for(let t of e)this.scene.remove(t),t.geometry.dispose(),t.dispose();this.mats.forEach(e=>e.dispose())}};function Br(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ep(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);let g=Ep(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Ep(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ze(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let _=h.getComponent(u,g);a.setComponent(u+d,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Ap(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],u=e*.5,f=Math.log10(1/e),g=Math.pow(10,f),_=u*g;for(let m=0;m<r;m++){let y=i?i.getX(m):m,S="";for(let x=0,w=a.length;x<w;x++){let b=a[x],v=n.getAttribute(b),M=v.itemSize;for(let I=0;I<M;I++)S+=`${Math.trunc(v[d[I]](y)*g+_)},`}S in t?h.push(t[S]):(l.push(y),t[S]=o,h.push(o),o++)}let p=n.clone();for(let m in n.attributes)p.setAttribute(m,Tp(n.attributes[m],l,c));for(let m in n.morphAttributes)p.morphAttributes[m]=n.morphAttributes[m].map(y=>Tp(y,l,c));return p.setIndex(h),p}function Tp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function Fy(n){let e=Xi(n),t=(c,h,d)=>(e(c,h)+e(h+3.1,d-7.7)+e(d-1.7,c+5.3))/3,i=new bo(1,3);i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=Ap(i);let s=i.attributes.position,r=new C,o=new Float32Array(s.count*3),a=1+n%3*.18,l=1-n%2*.12;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c).normalize();let h=1+.38*t(r.x*1.1,r.y*1.1,r.z*1.1)+.12*t(r.x*3.4,r.y*3.4,r.z*3.4)+.04*t(r.x*8,r.y*8,r.z*8);h=Math.min(h,1.05+.25*t(r.x*.6+9,r.y*.6,r.z*.6)),r.multiplyScalar(h),r.x*=a,r.z*=l,r.y*=.66,r.y<-.2&&(r.y=-.2+(r.y+.2)*.3),s.setXYZ(c,r.x,r.y,r.z);let d=.45+.55*Wt(-.3,.45,r.y);o[c*3]=o[c*3+1]=o[c*3+2]=d}return i.setAttribute("color",new Ze(o,3)),i.computeVertexNormals(),i.computeBoundingSphere(),i}function Ny(n){let e=new xt({vertexColors:!0,roughness:.85,metalness:0});return e.onBeforeCompile=t=>{Vt(t),Object.assign(t.uniforms,{tRockA:{value:n.rockA},tRockN:{value:n.rockN},uMacro:Se.uMacro}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      `).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = rr;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);")},e.customProgramCacheKey=()=>"rock-v1",e}var Ac=class{constructor(e,t,i,s){this.scene=e;let r=Pi(555),o=new C,a=[],l=0;for(;a.length<s&&l++<s*200;){let u=r(),f=(r()-.5)*1100,g=(r()-.5)*1100;if(Math.hypot(f,g+20)>560||Os(f,g,2.5))continue;let _=t.sample(f,g);t.normal(f,g,o);let p=1-o.y,m;if(u<.55){if(_<-.7||_>2.6)continue;m=.25+Math.pow(r(),2.2)*2.2}else if(u<.82){if(_<3||_>120||p>.3||r()>.35)continue;m=.35+Math.pow(r(),2)*2.2}else{if(p<.18||p>.55||_>200)continue;m=1.2+Math.pow(r(),1.5)*4.5}a.push({x:f,z:g,y:_-m*.22,s:m,rot:r()*Math.PI*2,v:Math.floor(r()*4),tilt:(r()-.5)*.4})}this.items=a,this.mat=Ny(i),this.meshes=[];let c=new Xe,h=new Gt,d=new Ei;for(let u=0;u<4;u++){let f=a.filter(_=>_.v===u),g=new vn(Fy(300+u*13),this.mat,Math.max(1,f.length));f.forEach((_,p)=>{d.set(_.tilt,_.rot,_.tilt*.5),h.setFromEuler(d),c.compose(new C(_.x,_.y,_.z),h,new C(_.s,_.s,_.s)),g.setMatrixAt(p,c)}),g.count=f.length,g.castShadow=!0,g.receiveShadow=!0,g.computeBoundingSphere(),e.add(g),this.meshes.push(g)}this.grid=new Map;for(let u of a){if(u.s<.6)continue;let f=Math.floor(u.x/8)+","+Math.floor(u.z/8);this.grid.has(f)||this.grid.set(f,[]),this.grid.get(f).push({x:u.x,z:u.z,r:u.s*1,top:u.y+u.s*.62})}}colliders(e,t,i){let s=Math.floor(e/8),r=Math.floor(t/8);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.grid.get(s+a+","+(r+o));l&&i.push(...l)}}dispose(){for(let e of this.meshes)this.scene.remove(e),e.geometry.dispose(),e.dispose();this.mat.dispose()}};var Rc=class extends We{constructor(e){let t=new Fi(720,520),i=new wt(512,512,{type:Rt}),s=new Xe,r=new ft({uniforms:{mirrorSampler:{value:i.texture},normalSampler:{value:e},textureMatrix:{value:s},uTime:Se.uTime,uSunDir:Se.uSunDir,uSunCol:Se.uSunCol,uMoonDir:Se.uMoonDir,uMoonCol:Se.uMoonCol,uHeight:Se.uHeight,uSunVis:Se.uSunVis,uFogAway:Se.uFogAway,uFogSide:Se.uFogSide,uFogSun:Se.uFogSun,uFogDensity:Se.uFogDensity,uFogFalloff:Se.uFogFalloff},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 mirrorCoord;
        varying vec3 vW;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vW = wp.xyz;
          mirrorCoord = textureMatrix * wp;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:qn+Pu+Cu+`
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
        }`,transparent:!0,depthWrite:!1,blending:El,blendSrc:Ro,blendDst:Rr,blendSrcAlpha:Ro,blendDstAlpha:Rr});super(t,r),this.rotation.x=-Math.PI/2,this.position.set(Ci.x,0,Ci.z),this.rt=i,this.textureMatrix=s,this.scale_=.5,this.hidden=[],this.renderOrder=1;let o=new Di,a=new C,l=new C,c=new C,h=new Xe,d=new C,u=new bt,f=new C,g=new C,_=new bt,p=new hi;this.mirrorCam=p,this.onBeforeRender=(m,y,S)=>{if(S===p||(l.setFromMatrixPosition(this.matrixWorld),c.setFromMatrixPosition(S.matrixWorld),h.extractRotation(this.matrixWorld),a.set(0,0,1).applyMatrix4(h),f.subVectors(l,c),f.dot(a)>0))return;f.reflect(a).negate().add(l),h.extractRotation(S.matrixWorld),d.set(0,0,-1).applyMatrix4(h).add(c),g.subVectors(l,d).reflect(a).negate().add(l),p.position.copy(f),p.up.set(0,1,0).applyMatrix4(h).reflect(a),p.lookAt(g),p.far=S.far,p.updateMatrixWorld(),p.projectionMatrix.copy(S.projectionMatrix),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),o.setFromNormalAndCoplanarPoint(a,l).applyMatrix4(p.matrixWorldInverse),u.set(o.normal.x,o.normal.y,o.normal.z,o.constant);let x=p.projectionMatrix;_.x=(Math.sign(u.x)+x.elements[8])/x.elements[0],_.y=(Math.sign(u.y)+x.elements[9])/x.elements[5],_.z=-1,_.w=(1+x.elements[10])/x.elements[14],u.multiplyScalar(2/u.dot(_)),x.elements[2]=u.x,x.elements[6]=u.y,x.elements[10]=u.z+1-.003,x.elements[14]=u.w,p.projectionMatrixInverse.copy(x).invert();let w=m.getRenderTarget(),b=m.shadowMap.autoUpdate;this.visible=!1;let v=this.hidden.map(M=>M.visible);for(let M of this.hidden)M.visible=!1;m.shadowMap.autoUpdate=!1,m.setRenderTarget(i),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(y,p),this.visible=!0,this.hidden.forEach((M,I)=>{M.visible=v[I]}),m.shadowMap.autoUpdate=b,m.setRenderTarget(w)}}setSize(e,t,i){this.rt.setSize(Math.max(64,Math.round(e*i)),Math.max(64,Math.round(t*i)))}};var Or=class n extends We{constructor(){let e=n.SkyShader,t=new ft({name:e.name,uniforms:an.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:di,depthWrite:!1});super(new Ri(1,1,1),t),this.isSky=!0}};Or.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var Mn={turbidity:3.2,rayleigh:1.4,mie:.0045,g:.82},Fu=(n,e,t)=>Math.min(t,Math.max(e,n)),Uy=[5804542996261093e-21,13562911419845635e-21,30265902468824876e-21],ky=[18399918514433978e-2,27798023919660528e-2,40790479543861094e-2];function Cp(n,e){let t=1e3*Math.max(0,1-Math.exp(-((1.6110731556870734-Math.acos(Fu(e.y,-1,1)))/1.5))),i=Uy.map(p=>p*Mn.rayleigh),s=ky.map(p=>.434*(.2*Mn.turbidity*1e-17)*p*Mn.mie),r=Math.acos(Math.max(0,n.y)),o=1/(Math.cos(r)+.15*Math.pow(93.885-r*180/Math.PI,-1.253)),a=8400*o,l=1250*o,c=[0,1,2].map(p=>Math.exp(-(i[p]*a+s[p]*l))),h=n.x*e.x+n.y*e.y+n.z*e.z,d=3/(16*Math.PI)*(1+Math.pow(h*.5+.5,2)),u=Mn.g*Mn.g,f=1/(4*Math.PI)*((1-u)/Math.pow(1-2*Mn.g*h+u,1.5)),g=[0,0,0],_=Fu(Math.pow(1-e.y,5),0,1);for(let p=0;p<3;p++){let m=(i[p]*d+s[p]*f)/(i[p]+s[p]),y=Math.pow(t*m*(1-c[p]),1.5);y*=1+(Math.pow(t*m*c[p],.5)-1)*_,g[p]=(y+.1*c[p])*.04+[0,3e-4,75e-5][p]}return{L:g,Fex:c}}function Cc(n,e){return Cp(n,e).L}function By(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,20,64,64,64);t.addColorStop(0,"rgba(190,205,255,0.35)"),t.addColorStop(1,"rgba(190,205,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.beginPath(),e.arc(64,64,22,0,Math.PI*2),e.fillStyle="#f2f0e6",e.fill(),e.save(),e.clip();for(let[s,r,o,a]of[[56,56,8,.22],[70,60,6,.18],[62,72,7,.16],[74,74,4,.2],[52,68,4,.12],[69,50,3,.15]])e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fillStyle=`rgba(110,110,120,${a})`,e.fill();e.restore();let i=new nn(n);return i.colorSpace=Zt,i}function Oy(){let e=new Float32Array(7200),t=new Float32Array(2400),i=new Float32Array(2400*3),s=7,r=()=>(s=s*16807%2147483647,s/2147483647),o=new C(.35,.55,-.76).normalize(),a=new C;for(let d=0;d<2400;d++){do{let f=r()*1.08-.08,g=r()*Math.PI*2,_=Math.sqrt(1-f*f);a.set(_*Math.cos(g),f,_*Math.sin(g))}while(d%3===0&&Math.abs(a.dot(o))>.16+r()*.2);e.set([a.x*3300,a.y*3300+60,a.z*3300],d*3),t[d]=Math.pow(r(),5);let u=r();i.set(u<.15?[1,.82,.62]:u<.35?[.72,.82,1]:[1,1,1],d*3)}let l=new Qe;l.setAttribute("position",new Ze(e,3)),l.setAttribute("aMag",new Ze(t,1)),l.setAttribute("aCol",new Ze(i,3));let c=new ft({uniforms:{uOpacity:{value:0},uScale:{value:1},uTime:{value:0}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,blending:rn,fog:!1}),h=new On(l,c);return h.frustumCulled=!1,h.renderOrder=-2,h.visible=!1,h}var Pc=class n{constructor(e,t){this.renderer=e,this.scene=t,this.sky=new Or,this.sky.scale.setScalar(4e3),t.add(this.sky),this.envSky=new Or,this.envSky.scale.setScalar(4e3),this.envScene=new Ps,this.envScene.add(this.envSky);for(let i of[this.sky,this.envSky]){let s=i.material.fragmentShader;if(!s.includes("gl_FragColor = vec4( texColor, 1.0 );"))throw new Error("Sky: point d'insertion manquant");i.material.fragmentShader=`uniform float uNightK;
`+s.replace("gl_FragColor = vec4( texColor, 1.0 );",`
        vec3 nightCol = mix(vec3(0.0042, 0.0064, 0.0135), vec3(0.0016, 0.0026, 0.0072), clamp(direction.y * 1.6, 0.0, 1.0));
        texColor = mix(texColor, nightCol, uNightK);
        gl_FragColor = vec4( min( texColor, vec3( 40.0 ) ), 1.0 );`);let r=i.material.uniforms;r.uNightK={value:0},r.turbidity.value=Mn.turbidity,r.rayleigh.value=Mn.rayleigh,r.mieCoefficient.value=Mn.mie,r.mieDirectionalG.value=Mn.g,r.cloudCoverage.value=.34,r.cloudDensity.value=.5,r.cloudElevation.value=.55,r.cloudScale.value=22e-5,r.cloudSpeed.value=25e-6}this.envSky.material.uniforms.showSunDisc.value=0,this.pmrem=new Lr(e),this.envRT=null,this.sun=new wr(16777215,1),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,this.sun.shadow.radius=2.5,t.add(this.sun,this.sun.target),this.moon=new wr(10466303,0),this.moon.position.copy(Se.uMoonDir.value).multiplyScalar(1e3),this.moonFill=new Eo(7309e3,724242,0),t.add(this.moon,this.moon.target,this.moonFill),this.moonDisc=new Is(new ss({map:By(),color:new Ee(2.2,2.3,2.5),transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.moonDisc.position.copy(Se.uMoonDir.value).multiplyScalar(1800),this.moonDisc.scale.setScalar(64),this.moonDisc.renderOrder=-1,t.add(this.moonDisc),this.stars=Oy(),t.add(this.stars),this.dir=new C,this.hour=18.9,this.exposure=.5}static sunDirection(e,t=new C){let i=(e-6)/14,s=it.degToRad(57*Math.sin(Math.PI*i)-3.5),r=it.degToRad(180-(e-13)*26.5);return t.set(Math.sin(r)*Math.cos(s),Math.sin(s),-Math.cos(r)*Math.cos(s))}setHour(e){this.hour=e;let t=n.sunDirection(e,this.dir);this.sky.material.uniforms.sunPosition.value.copy(t),this.envSky.material.uniforms.sunPosition.value.copy(t),Se.uSunDir.value.copy(t);let{Fex:i}=Cp(new C(t.x,Math.max(t.y,0),t.z).normalize(),t),r=22*it.smoothstep(t.y,.012,.085);this.sun.color.setRGB(i[0],i[1],i[2]);let o=Math.max(i[0],i[1],i[2]);this.sun.color.multiplyScalar(1/Math.max(o,1e-4)),this.sun.intensity=r*Math.pow(o,.6),Se.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);let a=it.smoothstep(-t.y,-.03,.12);this.moon.intensity=.9*a,this.moonFill.intensity=.35*a,Se.uMoonCol.value.copy(this.moon.color).multiplyScalar(this.moon.intensity),this.moonDisc.material.opacity=a,this.moonDisc.visible=a>.01;let l=it.smoothstep(-t.y,.04,.2);this.sky.material.uniforms.uNightK.value=l,this.envSky.material.uniforms.uNightK.value=l,this.stars.material.uniforms.uOpacity.value=l,this.stars.visible=l>.01;let c=.035,h=new _e(t.x,t.z).normalize(),d=(y,S)=>new C(y,c,S).normalize(),u=Cc(d(h.x,h.y),t),f=Cc(d(-h.y,h.x),t),g=Cc(d(-h.x,-h.y),t);Se.uFogSun.value.setRGB(...u.map((y,S)=>Math.min(y,f[S]*1.6))),Se.uFogSide.value.setRGB(...f),Se.uFogAway.value.setRGB(...g),Se.uFogDensity.value=it.lerp(1/4200,1/11e3,it.smoothstep(t.y,.05,.6));let _=Cc(new C(-h.x*.6,.8,-h.y*.6).normalize(),t),p=.2126*_[0]+.7152*_[1]+.0722*_[2],m=.2126*f[0]+.7152*f[1]+.0722*f[2];this.exposure=Fu(.36/Math.pow(Math.max((p+m)*.5,1e-4),.75),.18,6)}updateEnvironment(){let e=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,5e3),this.scene.environment=this.envRT.texture,e&&e.dispose()}followShadow(e,t){let i=this.sun.shadow.camera;i.right!==t&&(i.left=-t,i.right=t,i.top=t,i.bottom=-t,i.near=1,i.far=1400,i.updateProjectionMatrix());let s=2*t/this.sun.shadow.mapSize.x,r=this.dir,o=new Xe().lookAt(new C,r.clone().negate(),new C(0,1,0)),a=o.clone().invert(),l=e.clone().applyMatrix4(a);l.x=Math.round(l.x/s)*s,l.y=Math.round(l.y/s)*s,l.applyMatrix4(o),this.sun.target.position.copy(l),this.sun.position.copy(l).addScaledVector(r,700),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld()}tick(e){this.sky.material.uniforms.time.value=e,this.stars.material.uniforms.uTime.value=e}setPixelRatio(e){this.stars.material.uniforms.uScale.value=e}};function Pp(n){let e=Pi(4242),t=new Float32Array(n*3),i=new Float32Array(n),s=34;for(let l=0;l<n;l++)t[l*3]=(e()-.5)*s,t[l*3+1]=e(),t[l*3+2]=(e()-.5)*s,i[l]=e();let r=new Qe;r.setAttribute("position",new Ze(t,3)),r.setAttribute("aRnd",new Ze(i,1));let o=new ft({uniforms:{uTime:Se.uTime,uCamPos:Se.uCamPos,uHeight:Se.uHeight,uSunDir:Se.uSunDir,uSunCol:Se.uSunCol,uSunVis:Se.uSunVis,uTile:{value:s},uScale:{value:1}},vertexShader:qn+`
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
      }`,transparent:!0,depthWrite:!1,blending:rn}),a=new On(r,o);return a.frustumCulled=!1,a.userData.hideInReflection=!0,a.renderOrder=2,a}function Ip(){let n=Xi(808),e=360,t=14,i=880,s=2700,r=-40,o=[],a=[];for(let d=0;d<=t;d++){let u=d/t,f=i+(s-i)*Math.pow(u,1.3);for(let g=0;g<=e;g++){let _=g/e*Math.PI*2,p=Math.cos(_),m=Math.sin(_),y=0,S=1,x=2.2,w=0;for(let M=0;M<5;M++)y+=S*(1-Math.abs(n(p*x+u*1.7*(M+1),m*x-u*1.3))),w+=S,S*=.5,x*=2.1;y/=w;let b=Math.pow(Math.sin(Math.PI*Math.min(1,u*1.15)),.7),v=-40+(90+330*Math.pow(y,2.2))*b*(u<.08?u/.08:1);o.push(p*f,v,r+m*f)}}for(let d=0;d<t;d++)for(let u=0;u<e;u++){let f=d*(e+1)+u,g=f+1,_=f+e+1,p=_+1;a.push(f,g,_,g,p,_)}let l=new Qe;l.setAttribute("position",new He(o,3)),l.setIndex(a),l.computeVertexNormals();let c=new xt({color:new Ee(.055,.07,.06),roughness:1,metalness:0});c.onBeforeCompile=d=>{Vt(d,{noSunVis:!0}),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`
      float snowH = smoothstep(190.0, 280.0, vW.y + 50.0 * sin(vW.x * 0.011) * sin(vW.z * 0.017));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.53, 0.6), snowH * 0.8);`)},c.customProgramCacheKey=()=>"horizon-v1";let h=new We(l,c);return h.frustumCulled=!1,h}var zy=1.68,Ic=class{constructor(e,t,i){this.camera=e,this.field=t,this.dom=i,this.pos=new C(Ft.x,t.sample(Ft.x,Ft.z),Ft.z),this.vel=new C,this.yaw=Ft.yaw,this.pitch=.02,this.onGround=!0,this.keys=new Set,this.joy=new _e,this.touchRun=!1,this.pad=new _e,this.padRun=!1,this.joyLean=!1,this.jumpReq=!1,this.enabled=!1,this.walkPhase=0,this.bob=0,this.locked=!1,this.dragging=!1,this.onStep=null,this.colliders=[],this.getColliders=null,this.sens=.0021,this.frozen=!1,this.lookHook=null,this.moved=0,this.ranTime=0,this.lookAmount=0,this.onJump=null,this._bind()}_bind(){let e=i=>{this.enabled&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),this.keys.add(i.code),i.code==="Space"&&(this.jumpReq=!0))},t=i=>this.keys.delete(i.code);window.addEventListener("keydown",e),window.addEventListener("keyup",t),window.addEventListener("blur",()=>this.keys.clear()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.dom,!this.locked&&this.enabled&&this.onUnlock&&this.onUnlock()}),document.addEventListener("mousemove",i=>{this.enabled&&(this.locked||this.dragging)&&this.look(i.movementX,i.movementY)}),this.dom.addEventListener("pointerdown",i=>{!this.enabled||i.pointerType==="touch"||!this.locked&&(i.button===2||!this.leftIsAction)&&(this.dragging=!0)}),this.dom.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("pointerup",i=>{i.pointerType!=="touch"&&(this.dragging=!1)})}look(e,t){this.lookHook&&this.lookHook(e,t)&&(e=0),this.lookAmount+=Math.hypot(e,t)*this.sens,this.yaw-=e*this.sens,this.pitch=it.clamp(this.pitch-t*this.sens,-1.45,1.45)}async lock(){try{let e=this.dom.requestPointerLock&&this.dom.requestPointerLock();return e&&e.catch&&await e,!0}catch{return!1}}bindTouch(e,t,i){let s=null,r=null,o=0,a=0,l=0,c=0,h=56;e.addEventListener("pointerdown",u=>{u.pointerType!=="touch"||!this.enabled||(e.setPointerCapture(u.pointerId),u.clientX<window.innerWidth*.45&&s===null&&(!this.frozen||this.joyLean)?(s=u.pointerId,o=u.clientX,a=u.clientY,i.style.transform=`translate(${o-60}px, ${a-60}px)`,i.classList.add("on"),t.style.transform="translate(0px, 0px)"):r===null&&(r=u.pointerId,l=u.clientX,c=u.clientY))}),e.addEventListener("pointermove",u=>{if(u.pointerId===s){let f=u.clientX-o,g=u.clientY-a,_=Math.hypot(f,g);_>h&&(f*=h/_,g*=h/_),t.style.transform=`translate(${f}px, ${g}px)`,this.joy.set(f/h,-g/h)}else u.pointerId===r&&(this.look((u.clientX-l)*1.5,(u.clientY-c)*1.5),l=u.clientX,c=u.clientY)});let d=u=>{u.pointerId===s&&(s=null,this.joy.set(0,0),i.classList.remove("on")),u.pointerId===r&&(r=null)};e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d)}groundAt(e,t){let i=this.field.sample(e,t);return Os(e,t)?Math.max(i,Ne.top):i}update(e){let t=this.keys,i=0,s=0;this.enabled&&!this.frozen&&((t.has("KeyW")||t.has("ArrowUp"))&&(s+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(s-=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(i-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(i+=1),i+=this.joy.x+this.pad.x,s+=this.joy.y+this.pad.y);let r=Math.hypot(i,s);r>1&&(i/=r,s/=r);let o=!this.frozen&&(t.has("ShiftLeft")||t.has("ShiftRight")||this.touchRun||this.padRun||this.joy.length()>.92),a=this.groundAt(this.pos.x,this.pos.z),l=a<.15,c=Os(this.pos.x,this.pos.z)&&this.pos.y>Ne.top-.1,h=(o?6.2:2.7)*(l?.55:1),d=Math.sin(this.yaw),u=Math.cos(this.yaw),f=(-d*s+u*i)*h,g=(-u*s-d*i)*h,_=this.onGround?10:2.5,p=1-Math.exp(-_*e);this.vel.x+=(f-this.vel.x)*p,this.vel.z+=(g-this.vel.z)*p,this.vel.y-=19*e,this.jumpReq&&this.onGround&&!this.frozen&&this.enabled&&(this.vel.y=5,this.onGround=!1,this.onJump&&this.onJump()),this.jumpReq=!1;let m=this.pos.x,y=this.pos.z,S=m+this.vel.x*e,x=y+this.vel.z*e,w=this.groundAt(S,x),b=Math.hypot(S-m,x-y);if(b>1e-5){let G=Math.max(a,this.pos.y-.05);((w-G)/b>.95&&w>G||w<-.85)&&(S=m,x=y,this.vel.x*=.2,this.vel.z*=.2)}this.colliders.length=0,this.getColliders&&this.getColliders(S,x,this.colliders);for(let G of this.colliders){let W=S-G.x,O=x-G.z,U=Math.hypot(W,O),V=G.r+.3;G.top!==void 0&&this.pos.y>G.top-.25||U<V&&U>1e-4&&(S=G.x+W/U*V,x=G.z+O/U*V)}let v=S,M=x+20,I=Math.hypot(v,M);I>Mc&&(S=v/I*Mc,x=M/I*Mc-20),this.pos.x=S,this.pos.z=x,this.pos.y+=this.vel.y*e;let R=this.groundAt(S,x);for(let G of this.colliders){if(G.top===void 0)continue;Math.hypot(S-G.x,x-G.z)<G.r*.75&&this.pos.y>=G.top-.3&&(R=Math.max(R,G.top))}this.pos.y<=R?(this.pos.y=R,this.vel.y=0,this.onGround=!0):this.pos.y>R+.25?this.onGround=!1:this.vel.y<=0&&(this.pos.y=R,this.vel.y=0,this.onGround=!0);let L=Math.hypot(this.vel.x,this.vel.z);if(this.moved+=Math.hypot(S-m,x-y),o&&L>4&&(this.ranTime+=e),this.onGround&&L>.3){let G=this.walkPhase;this.walkPhase+=e*L*2.1,Math.floor(G/Math.PI)!==Math.floor(this.walkPhase/Math.PI)&&this.onStep&&this.onStep(o,l,c)}let F=this.onGround?Math.min(L/6,1):0;this.bob+=(F-this.bob)*(1-Math.exp(-6*e));let B=this.camera,D=Math.abs(Math.sin(this.walkPhase))*.055*this.bob,z=Math.cos(this.walkPhase)*.03*this.bob;B.position.set(this.pos.x+u*z,this.pos.y+zy+D,this.pos.z-d*z),B.rotation.set(this.pitch,this.yaw,0,"YXZ")}};var Lc=class{constructor(){this.ctx=null,this.muted=!1,this.day=1,this.nextBird=0}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination),this.master.gain.setTargetAtTime(this.muted?0:.9,t.currentTime,1.5);let i=t.sampleRate*4,s=t.createBuffer(1,i,t.sampleRate),r=t.createBuffer(1,i,t.sampleRate),o=s.getChannelData(0),a=r.getChannelData(0),l=0;for(let S=0;S<i;S++){let x=Math.random()*2-1;a[S]=x,l=(l+.02*x)/1.02,o[S]=l*3.5}this.white=r;let c=S=>{let x=t.createBufferSource();return x.buffer=S,x.loop=!0,x.start(),x},h=c(s);this.windLP=t.createBiquadFilter(),this.windLP.type="lowpass",this.windLP.frequency.value=380,this.windG=t.createGain(),this.windG.gain.value=.22,h.connect(this.windLP).connect(this.windG).connect(this.master);let d=c(r),u=t.createBiquadFilter();u.type="bandpass",u.frequency.value=2800,u.Q.value=.5,this.leavesG=t.createGain(),this.leavesG.gain.value=.012,d.connect(u).connect(this.leavesG).connect(this.master);let f=c(s),g=t.createBiquadFilter();g.type="bandpass",g.frequency.value=650,g.Q.value=1.4,this.waterG=t.createGain(),this.waterG.gain.value=0,f.connect(g).connect(this.waterG).connect(this.master);let _=t.createBuffer(1,t.sampleRate,t.sampleRate),p=_.getChannelData(0),m=Math.floor(t.sampleRate/16);for(let S=0;S<p.length;S++){let x=S%m;p[S]=x<240?(Math.random()*2-1)*Math.exp(-x/35):0}let y=(S,x)=>{let w=c(_),b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=S,b.Q.value=x;let v=t.createGain();return v.gain.value=0,w.connect(b).connect(v).connect(this.master),{src:w,g:v}};this.reelSnd=y(3200,1.2),this.dragSnd=y(5200,.9),this.dragSnd.src.playbackRate.value=4.2}_ok(){return this.ctx&&this.ctx.state==="running"}reel(e){if(!this._ok())return;let t=this.ctx.currentTime;this.reelSnd.g.gain.setTargetAtTime(e>0?.13:0,t,.03),e>0&&this.reelSnd.src.playbackRate.setTargetAtTime(.7+e*.8,t,.05)}drag(e,t=1){this._ok()&&this.dragSnd.g.gain.setTargetAtTime(e?.1*t:0,this.ctx.currentTime,.04)}_noise(e,t,i,s,r,o,a=.005){let l=this.ctx,c=l.createBufferSource();c.buffer=this.white;let h=l.createBiquadFilter();h.type=i,h.frequency.value=s,h.Q.value=r;let d=l.createGain();return d.gain.setValueAtTime(0,e),d.gain.linearRampToValueAtTime(o,e+a),d.gain.exponentialRampToValueAtTime(4e-4,e+t),c.connect(h).connect(d).connect(this.master),c.start(e,Math.random()*3,t+.05),h}_tone(e,t,i,s,r,o="sine"){let a=this.ctx,l=a.createOscillator();l.type=o,l.frequency.setValueAtTime(t,e),l.frequency.exponentialRampToValueAtTime(i,e+s);let c=a.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(r,e+.008),c.gain.exponentialRampToValueAtTime(4e-4,e+s),l.connect(c).connect(this.master),l.start(e),l.stop(e+s+.05)}whoosh(e){if(!this._ok())return;let t=this.ctx.currentTime,i=this._noise(t,.35,"bandpass",900,1.5,.06+e*.08,.06);i.frequency.setValueAtTime(600,t),i.frequency.exponentialRampToValueAtTime(2400,t+.25)}plop(e=.3,t=10){if(!this._ok())return;let i=this.ctx.currentTime+Math.min(t/340,.15),s=Math.min(1,6/(t+3));this._tone(i,700-e*300,180,.12+e*.1,.09*s*(.6+e)),this._noise(i,.15+e*.35,"lowpass",1200+e*1500,.7,.08*s*(.4+e))}tick(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(e,1300,900,.06,.03)}bell(e=1){if(!this._ok())return;let t=this.ctx.currentTime,i=(s,r)=>{this._tone(t+s,2480,2465,.55,.03*r,"sine"),this._tone(t+s,3720,3700,.32,.016*r,"sine")};i(0,e),e>.6&&(i(.12,e*.9),i(.25,e*.75),i(.4,e*.6))}snap(){if(!this._ok())return;let e=this.ctx.currentTime;this._noise(e,.12,"highpass",2500,.7,.25,.002),this._tone(e,2400,300,.25,.05,"triangle")}chime(e){if(!this._ok())return;let t=this.ctx.currentTime,i={step:[[880,0],[1320,.09]],catch:[[523,0],[659,.1],[784,.2],[1047,.32]],level:[[392,0],[523,.12],[659,.24],[784,.36],[1047,.5]],bite:[[740,0],[740,.12]],fail:[[392,0],[311,.16]]}[e]||[];for(let[s,r]of i)this._tone(t+r,s,s*.998,e==="level"?.5:.3,e==="bite"?.05:.06,"triangle")}setMuted(e){this.muted=e,this.ctx&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.3)}update(e,t,i){if(!this.ctx||this.ctx.state!=="running")return;let s=this.ctx.currentTime;this.windLP.frequency.setTargetAtTime(260+t*520,s,.4),this.windG.gain.setTargetAtTime(.12+t*.22,s,.5),this.leavesG.gain.setTargetAtTime(.004+t*.02,s,.5),this.waterG.gain.setTargetAtTime(i*(.05+.03*Math.sin(e*.9)),s,.4),e>this.nextBird&&(this.nextBird=e+2.5+Math.random()*7/Math.max(this.day,.15),Math.random()<this.day&&this.bird())}bird(){let e=this.ctx,t=e.createStereoPanner?e.createStereoPanner():null,i=e.createGain();i.gain.value=0,t?(t.pan.value=Math.random()*1.6-.8,i.connect(t).connect(this.master)):i.connect(this.master);let s=.015+Math.random()*.03,r=2600+Math.random()*2400,o=2+Math.floor(Math.random()*5),a=e.currentTime+.05,l=Math.random();for(let c=0;c<o;c++){let h=e.createOscillator();h.type="sine";let d=r*(.9+Math.random()*.25),u=.05+Math.random()*.09;h.frequency.setValueAtTime(d,a),l<.5?h.frequency.exponentialRampToValueAtTime(d*1.45,a+u):h.frequency.exponentialRampToValueAtTime(d*.7,a+u);let f=e.createGain();f.gain.value=0,f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(s,a+.012),f.gain.exponentialRampToValueAtTime(5e-4,a+u),h.connect(f).connect(i),h.start(a),h.stop(a+u+.02),a+=u+.04+Math.random()*.12}i.gain.value=1}step(e,t,i){if(!this.ctx||this.ctx.state!=="running")return;let s=this.ctx;if(i){let h=s.currentTime;this._tone(h,160+Math.random()*40,90,.12,e?.12:.08),this._noise(h,.08,"bandpass",900,1.5,e?.06:.04,.003);return}let r=s.createBufferSource();r.buffer=this.white;let o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=t?700:1500+Math.random()*900,o.Q.value=t?1.2:.8;let a=s.createGain(),l=s.currentTime,c=(e?.09:.055)*(t?1.6:1);a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(c,l+.015),a.gain.exponentialRampToValueAtTime(5e-4,l+(t?.25:.14)),r.connect(o).connect(a).connect(this.master),r.start(l,Math.random()*3,.3)}};var Lp=1.1;function Dc(n,e,t,i,s,r){let o=new Ri(n,e,t),a=o.attributes.uv,l=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let d=0;d<6;d++)for(let u=0;u<4;u++){let f=d*4+u;a.setXY(f,a.getX(f)*l[d][0]/Lp,a.getY(f)*l[d][1]/Lp)}let c=o.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h[d*3]=i,h[d*3+1]=s,h[d*3+2]=r;return o.setAttribute("aWood",new Ze(h,3)),o}function Hy(n){let e=new xt({roughness:.9,metalness:0});return e.onBeforeCompile=t=>{Vt(t),t.uniforms.tWoodA={value:n.woodA},t.uniforms.tWoodN={value:n.woodN},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"wood-v1",e}function Dp(n,e){let t=Pi(808),i=[],s=new Xe,r=new Gt,o=new Ei,a=new C(1,1,1),l=Math.atan2(Ne.ux,Ne.uz),c=(m,y)=>({x:Ne.x+Ne.ux*m+Ne.uz*y,z:Ne.z+Ne.uz*m-Ne.ux*y}),h=(m,y,S,x,w,b=0,v=0,M=0)=>{let I=c(y,x);o.set(b,l+(w?Math.PI/2:0)+v,M,"YXZ"),r.setFromEuler(o),s.compose(new C(I.x,S,I.z),r,a),m.applyMatrix4(s),i.push(m)},d=Ne.top,u=.165,f=.014;for(let m=u/2;m<Ne.len;m+=u+f){let y=Ne.half*2+.06+(t()-.5)*.06,S=.78+t()*.32-(t()<.06?.2:0),x=Dc(y,.038,u-t()*.01,t()*7,t()*7,S);h(x,m,d-.019+(t()-.5)*.008,(t()-.5)*.04,!1,0,(t()-.5)*.012,(t()-.5)*.012)}for(let m of[-.95,0,.95])h(Dc(Ne.len,.17,.08,t()*5,t()*5,.75),Ne.len/2,d-.038-.085,m,!0);let g=[];for(let m=.3;m<=Ne.len-.1;m+=3.1)g.push(m);g.push(Ne.len-.12),g.forEach((m,y)=>{let S=y===g.length-1;for(let x of[-1.06,1.06]){let w=c(m,x),b=n.sample(w.x,w.z)-.6,v=S?d+.55:d-.04,M=v-b;if(M<.15)continue;let I=Dc(M,.17,.17,t()*5,t()*5,.7+t()*.2);h(I,m,(v+b)/2,x,!1,0,0,Math.PI/2+(t()-.5)*.03)}h(Dc(2.3,.15,.1,t()*5,t()*5,.72),m,d-.038-.17-.075,0,!1)});let _=Br(i);i.forEach(m=>m.dispose()),_.computeBoundingSphere();let p=new We(_,Hy(e));return p.castShadow=!0,p.receiveShadow=!0,p}var ln={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,VIEW:8,MENU:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},Gy={action:{key:["clic"],pad:["RT","A"]},rod:{key:["F"],pad:["Y"]},reel:{key:["R"],pad:["B"]},keep:{key:["G"],pad:["X"]},release:{key:["R"],pad:["B"]},jump:{key:["Espace"],pad:["A"]},run:{key:["Maj"],pad:["L3"]},bag:{key:["B"],pad:["LB"]},journal:{key:["J"],pad:["RB"]},photo:{key:["H"],pad:["VIEW"]},menu:{key:["\xC9chap"],pad:["MENU"]},sound:{key:["M"],pad:[]},hour:{key:["T","Y"],pad:["DPAD_H"]},next:{key:["Entr\xE9e"],pad:["A"]},go:{key:["Entr\xE9e"],pad:["X"]},skip:{key:["P"],pad:["UP"]},close:{key:["\xC9chap"],pad:["B"]},closeJournal:{key:["J"],pad:["B"]},closeBag:{key:["B"],pad:["B"]},presets:{key:["1\u20137"],pad:[]},move:{key:["KeyW","KeyA","KeyS","KeyD"],pad:["LS"]},look:{key:["souris"],pad:["RS"]},lean:{key:["KeyA","KeyD"],pad:["LS_H"]}},Fc=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Fp={A:["A","xa"],B:["B","xb"],X:["X","xx"],Y:["Y","xy"]},Vy={A:["\u2715","pa"],B:["\u25CB","pb"],X:["\u25A1","px"],Y:["\u25B3","py"]},Np={xbox:{LB:"LB",RB:"RB",LT:"LT",RT:"RT",L3:"L3",R3:"R3",VIEW:"View",MENU:"Menu"},ps:{LB:"L1",RB:"R1",LT:"L2",RT:"R2",L3:"L3",R3:"R3",VIEW:"Create",MENU:"Options"}};function Up(n){let e=(t,i,s,r,o)=>`<rect x="${i}" y="${s}" width="${r}" height="${o}" rx="1.2" fill="${n.includes(t)?"currentColor":"rgba(255,255,255,.35)"}"/>`;return`<svg viewBox="0 0 18 18" aria-hidden="true">${e("u",6.5,.5,5,6.5)}${e("d",6.5,11,5,6.5)}${e("l",.5,6.5,6.5,5)}${e("r",11,6.5,6.5,5)}<rect x="6.5" y="6.5" width="5" height="5" fill="rgba(255,255,255,.35)"/></svg>`}var kp='<svg viewBox="0 0 14 20" aria-hidden="true"><rect x="1" y="1" width="12" height="18" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 1v7M1.5 8h11" stroke="currentColor" stroke-width="1.2"/><path d="M1.8 7.5V6.5a5.2 5.2 0 0 1 5.2-5.2v6.2z" fill="currentColor"/></svg>',Nu=class{constructor(){if(this.touchCapable=typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window),this.device=this.touchCapable?"touch":"kbm",this.padKind="xbox",this.padIndex=-1,this.listeners=[],this.layout={},this.cur=new Array(17).fill(!1),this.prev=new Array(17).fill(!1),this.ls={x:0,y:0},this.rs={x:0,y:0},this.rt=0,this.lt=0,this.connected=!1,this.rumbleOn=!0,this._rumbleT=0,this.repeat={dir:null,t:0},this.nav={key:null,x:0,y:0,el:null},typeof window>"u")return;this._guessLayout();let e=()=>this._setDevice("kbm");window.addEventListener("keydown",t=>{/^Key[A-Z]$/.test(t.code)&&t.key&&t.key.length===1&&(this.layout[t.code]=t.key.toUpperCase()),e()},!0),window.addEventListener("mousemove",t=>{Math.abs(t.movementX)+Math.abs(t.movementY)>3&&e()},!0),window.addEventListener("pointerdown",t=>this._setDevice(t.pointerType==="touch"?"touch":"kbm"),!0),window.addEventListener("gamepadconnected",t=>{this.connected=!0,t.gamepad&&this._kind(t.gamepad)}),window.addEventListener("gamepaddisconnected",t=>{t.gamepad.index===this.padIndex&&(this.padIndex=-1,this.connected=!1,this.cur.fill(!1),this.prev.fill(!1),this.ls.x=this.ls.y=this.rs.x=this.rs.y=0,this._emit("disconnect"),this.device==="pad"&&this._setDevice(this.touchCapable?"touch":"kbm"))})}on(e){this.listeners.push(e)}_emit(e,t){for(let i of this.listeners)i(e,t)}_setDevice(e){e!==this.device&&(this.device=e,typeof document<"u"&&(document.body.classList.remove("dev-kbm","dev-touch","dev-pad"),document.body.classList.add("dev-"+e),this.refresh(document)),this._emit("device",e))}applyBodyClass(){document.body.classList.add("dev-"+this.device)}_kind(e){let t=(e&&e.id||"").toLowerCase();this.padKind=/054c|playstation|dualsense|dualshock/.test(t)?"ps":"xbox"}async _guessLayout(){let e=(navigator.language||"").toLowerCase();/^fr(-fr|-be)?$/.test(e)&&Object.assign(this.layout,{KeyQ:"A",KeyA:"Q",KeyW:"Z",KeyZ:"W",KeyM:",",Semicolon:"M"}),/^de|^fr-ch/.test(e)&&Object.assign(this.layout,{KeyY:"Z",KeyZ:"Y"});try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap){let t=await navigator.keyboard.getLayoutMap();for(let i of["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyZ"])t.get(i)&&(this.layout[i]=t.get(i).toUpperCase());typeof document<"u"&&this.refresh(document)}}catch{}}keyName(e){return/^Key[A-Z]$/.test(e)?this.layout[e]||e.slice(3):e}tag(e){return`<span class="gl" data-a="${e}">${this.glyph(e)}</span>`}glyph(e,t=this.device){let i=Gy[e];if(!i)return"";if(t==="pad")return i.pad.length?this.padGlyph(i.pad[0]):"";if(t==="touch")return"";if(e==="move")return["KeyW","KeyA","KeyS","KeyD"].map(r=>this.keyName(r)).join("");let s=i.key;return e==="lean"?`<kbd>${Fc(this.keyName(s[0]))}</kbd><kbd>${Fc(this.keyName(s[1]))}</kbd>`:s[0]==="clic"?`<kbd class="ms">${kp}Clic</kbd>`:s[0]==="souris"?`<kbd class="ms">${kp}Souris</kbd>`:s.map(r=>`<kbd>${Fc(this.keyName(r))}</kbd>`).join(e==="hour"?" / ":"")}padGlyph(e){let t=this.padKind==="ps";if(Fp[e]){let[i,s]=(t?Vy:Fp)[e];return`<span class="pg face ${s}">${i}</span>`}return Np.xbox[e]?`<span class="pg sh">${Np[this.padKind][e]}</span>`:e==="DPAD_H"?`<span class="pg dp">${Up("lr")}</span>`:["UP","DOWN","LEFT","RIGHT"].includes(e)?`<span class="pg dp">${Up(e[0].toLowerCase())}</span>`:e==="LS"||e==="RS"?`<span class="pg st">${e[0]}</span>`:e==="LS_H"?'<span class="pg st">L</span><span class="pg ar">\u25C0 \u25B6</span>':`<span class="pg sh">${Fc(e)}</span>`}refresh(e){for(let t of e.querySelectorAll(".gl[data-a]"))t.innerHTML=this.glyph(t.dataset.a)}poll(e){this.prev=this.cur.slice();let t=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[],i=this.padIndex>=0?t[this.padIndex]:null;for(let a of t)if(!(!a||!a.connected||i&&a.index===i.index)&&(a.buttons.some(l=>l.pressed)||a.axes.some(l=>Math.abs(l)>.6))){i=a;break}if(!i||!i.connected)return this.cur.fill(!1),this.ls.x=this.ls.y=this.rs.x=this.rs.y=0,this.rt=this.lt=0,!1;i.index!==this.padIndex&&(this.padIndex=i.index,this._kind(i),this.connected=!0);let s=i.buttons;for(let a=0;a<17;a++){let l=s[a];if(!l){this.cur[a]=!1;continue}a===ln.LT||a===ln.RT?this.cur[a]=l.value>(this.prev[a]?.25:.45)||l.pressed&&l.value===0:this.cur[a]=l.pressed}this.lt=s[ln.LT]?s[ln.LT].value:0,this.rt=s[ln.RT]?s[ln.RT].value:0;let r=(a,l)=>{let c=Math.hypot(a,l);if(c<.16)return[0,0];let h=Math.min(1,(c-.16)/.8)/c;return[a*h,l*h]};return[this.ls.x,this.ls.y]=r(i.axes[0]||0,i.axes[1]||0),[this.rs.x,this.rs.y]=r(i.axes[2]||0,i.axes[3]||0),(this.cur.some((a,l)=>a&&!this.prev[l])||Math.hypot(this.ls.x,this.ls.y)>.5||Math.hypot(this.rs.x,this.rs.y)>.5)&&this._setDevice("pad"),this._gp=i,this._rumbleT=Math.max(0,this._rumbleT-e),!0}down(e){return this.cur[ln[e]]}pressed(e){return this.cur[ln[e]]&&!this.prev[ln[e]]}released(e){return!this.cur[ln[e]]&&this.prev[ln[e]]}navDir(e){let t=null;this.down("UP")||this.ls.y<-.6?t="up":this.down("DOWN")||this.ls.y>.6?t="down":this.down("LEFT")||this.ls.x<-.6?t="left":(this.down("RIGHT")||this.ls.x>.6)&&(t="right");let i=this.repeat;return t!==i.dir?(i.dir=t,i.t=.4,t):t?(i.t-=e,i.t<=0?(i.t=.12,t):null):null}rumble(e,t,i){if(!this.rumbleOn||this.device!=="pad"||!this._gp)return;let s=this._gp.vibrationActuator;if(!(!s||!s.playEffect))try{s.playEffect("dual-rumble",{startDelay:0,duration:i,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,t)})}catch{}}hum(e,t){this._rumbleT>0||(this._rumbleT=.11,(e>.02||t>.02)&&this.rumble(e,t,140))}navigate(e,t,i){if(e!==this.navRoot&&(this._clearFocus(),this.navRoot=e,this._enterT=.05),!e)return!1;let s=this._cands(e);if(this._enterT>0&&(this._enterT-=t,this._enterT<=0&&this.device==="pad"&&!s.includes(document.activeElement))){let a=e.querySelector("#play:not([disabled])")||s.find(l=>l.classList.contains("primary"))||s[0];a&&this._focus(a)}let r=document.activeElement;s.includes(r)||(r=null,this.nav.key&&(r=s.find(a=>Bp(a)===this.nav.key)||null),!r&&this.nav.el&&this.device==="pad"&&(r=Wy(s,this.nav.x,this.nav.y)),r&&this.device==="pad"&&this._focus(r));let o=this.navDir(t);if(o){let a=r?$y(s,r,o):e.querySelector("#play:not([disabled])")||s.find(l=>l.classList.contains("primary"))||s[0];return a&&this._focus(a),!0}if(this.pressed("A")&&r)return this._remember(r),r.click(),!0;if(this.pressed("B")&&i)return i(),!0;if(Math.abs(this.rs.y)>.1){let a=Op(r||e)||Op(e.querySelector(".mcard")||e);a&&(a.scrollTop+=this.rs.y*900*t)}return!1}_cands(e){return[...e.querySelectorAll("button, [data-nav]")].filter(t=>!t.disabled&&t.getClientRects().length>0&&!t.closest("[hidden], [inert]")&&getComputedStyle(t).visibility!=="hidden")}focusEl(e){e&&this._focus(e)}_focus(e){this.nav.el&&this.nav.el!==e&&this.nav.el.classList.remove("padfocus"),e.classList.add("padfocus"),e.focus({preventScroll:!0}),e.scrollIntoView({block:"nearest",inline:"nearest"}),this._remember(e)}_remember(e){let t=e.getBoundingClientRect();this.nav={key:Bp(e),x:t.left+t.width/2,y:t.top+t.height/2,el:e}}_clearFocus(){this.nav.el&&this.nav.el.classList.remove("padfocus"),this.nav={key:null,x:0,y:0,el:null}}};function Bp(n){if(n.id)return"#"+n.id;let e=Object.entries(n.dataset).map(([t,i])=>t+"="+i).join("|");return n.tagName+"|"+(e||n.textContent.trim().slice(0,40))}function Uu(n){let e=n.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2,r:e}}function Wy(n,e,t){let i=null,s=1/0;for(let r of n){let o=Uu(r),a=Math.hypot(o.x-e,o.y-t);a<s&&(s=a,i=r)}return i}function $y(n,e,t){let i=Uu(e),s=null,r=1/0;for(let o of n){if(o===e)continue;let a=Uu(o),l=a.x-i.x,c=a.y-i.y,h,d,u;if(t==="up"||t==="down"?(h=t==="down"?c:-c,u=Math.min(i.r.right,a.r.right)-Math.max(i.r.left,a.r.left)>0,d=u?Math.abs(l)*.3:Math.abs(l)*2):(h=t==="right"?l:-l,u=Math.min(i.r.bottom,a.r.bottom)-Math.max(i.r.top,a.r.top)>0,d=u?Math.abs(c)*.3:Math.abs(c)*3),h<4)continue;let f=h+d;f<r&&(r=f,s=o)}return s}function Op(n){for(let e=n;e&&e!==document.body;e=e.parentElement){let t=getComputedStyle(e);if(/(auto|scroll)/.test(t.overflowY)&&e.scrollHeight>e.clientHeight+2)return e}return null}var lt=new Nu,Re=n=>lt.tag(n);var Hp={ver:{id:"ver",name:"Ver de terre",short:"Ver",level:1,float:!0,desc:"Sous un bouchon. Presque tous les poissons en veulent, surtout les gardons et les perches.",tip:"Lance, puis attends sans mouliner : surveille le bouchon."},cuillere:{id:"cuillere",name:"Cuill\xE8re tournante",short:"Cuill\xE8re",level:2,lure:!0,desc:"Leurre en m\xE9tal qui brille en tournant. Les carnassiers (brochet, perche, truite) l'attaquent.",tip:"Lance, puis mouline doucement : le leurre doit bouger pour attirer les poissons."},mouche:{id:"mouche",name:"Mouche s\xE8che",short:"Mouche",level:3,fly:!0,desc:"Flotte \xE0 la surface. Id\xE9ale pour les truites qui gobent, \xE0 l'aube et au cr\xE9puscule.",tip:"Pose-la pr\xE8s des ronds dans l'eau et ferre d\xE8s que l'eau \xE9clate."},alevin:{id:"alevin",name:"Alevin (vif)",short:"Vif",level:2,float:!0,live:!0,desc:"Un petit poisson vivant sous un gros flotteur : l'app\xE2t des brochets et des grosses perches.",tip:"Quand le flotteur part sur le c\xF4t\xE9, attends qu'il plonge pour ferrer : le brochet doit avaler le vif."},asticot:{id:"asticot",name:"Asticots",short:"Asticots",level:2,float:!0,desc:"Petites larves blanches tr\xE8s appr\xE9ci\xE9es des gardons, chevesnes et truites.",tip:"Deux ou trois sur un petit hame\xE7on, au flotteur ou au fond."},mais:{id:"mais",name:"Ma\xEFs doux",short:"Ma\xEFs",level:3,float:!0,desc:"Grains jaunes et sucr\xE9s : carpes, tanches et gros gardons en raffolent.",tip:"Deux grains sur un hame\xE7on moyen, pos\xE9s pr\xE8s du fond."},bouillette:{id:"bouillette",name:"Bouillette",short:"Bouillette",level:5,desc:"Boule de farine et d'\u0153ufs cuite, trop grosse pour les petits poissons : l'app\xE2t des grosses carpes.",tip:"Au fond, avec un fil solide. Les carpes mordent surtout le soir et la nuit."}},Yi=[{id:"gardon",name:"Gardon",latin:"Rutilus rutilus",min:.06,max:.75,K:1.35,depth:[.4,5],baits:{ver:1,cuillere:.06,mouche:.35,alevin:0,asticot:1.3,mais:.7,bouillette:0},layer:.8,hook:[1,2],shy:.8,freq:1,fight:.35,jump:0,nibbles:[2,4],window:.95,xp:8,desc:"Petit poisson argent\xE9 aux nageoires rouges. Il grignote plusieurs fois avant de mordre.",look:{h:.27,w:.1,hump:.38,ped:.08,back:"#3d4a44",side:"#c9ccc4",belly:"#f1efe6",fin:"#c4442c",pattern:0,metal:.55}},{id:"perche",name:"Perche",latin:"Perca fluviatilis",min:.1,max:1.7,K:1.45,depth:[.8,7],baits:{ver:.75,cuillere:1,mouche:.12,alevin:.55,asticot:.55,mais:.05,bouillette:0},layer:.6,hook:[2,3],shy:.4,freq:.85,fight:.55,jump:.05,nibbles:[1,3],window:1.05,xp:14,desc:"Ray\xE9e de noir, nageoires orange. Elle chasse en bande et attaque volontiers la cuill\xE8re.",look:{h:.29,w:.12,hump:.33,ped:.08,back:"#3b4a1f",side:"#9aa449",belly:"#e9e2c0",fin:"#e0662a",pattern:1,metal:.15,spiny:1}},{id:"truite",name:"Truite fario",latin:"Salmo trutta fario",min:.25,max:3.2,K:1.1,depth:[.8,8],baits:{ver:.35,cuillere:.75,mouche:1.3,alevin:.3,asticot:.6,mais:.1,bouillette:0},layer:.3,hook:[2,3],shy:1,freq:.55,fight:.8,jump:.45,nibbles:[0,1],window:.8,xp:26,golden:1.9,rise:2.6,desc:"Robe dor\xE9e ponctu\xE9e de rouge et de noir. Vive et sauteuse, elle gobe en surface au coucher du soleil.",look:{h:.22,w:.11,hump:.4,ped:.1,back:"#4b4a28",side:"#b39a55",belly:"#efe2bd",fin:"#8a7444",pattern:2,metal:.2,adipose:1}},{id:"brochet",name:"Brochet",latin:"Esox lucius",min:1,max:10,K:.68,depth:[1.5,10],baits:{ver:.03,cuillere:.95,mouche:0,alevin:1.8,asticot:0,mais:0,bouillette:0},layer:.5,hook:[3,4],shy:.2,freq:.32,fight:1,jump:.25,nibbles:[0,0],window:1.15,xp:44,desc:"Le grand pr\xE9dateur du lac. Il frappe les leurres avec violence : une ligne solide aide beaucoup.",look:{h:.15,w:.1,hump:.5,ped:.11,back:"#2f3a1c",side:"#6e7a3a",belly:"#e6e0c4",fin:"#8b6a34",pattern:3,metal:.1,pike:1}},{id:"omble",name:"Omble chevalier",latin:"Salvelinus alpinus",min:.3,max:3.5,K:1,depth:[5,14],baits:{ver:.5,cuillere:.7,mouche:.1,alevin:.35,asticot:.3,mais:.05,bouillette:0},layer:.9,hook:[2,3],shy:.9,freq:.22,fight:.75,jump:.1,nibbles:[0,2],window:.9,xp:60,desc:"Poisson des lacs d'altitude au ventre rouge vif. Il vit en profondeur : lance loin, l\xE0 o\xF9 c'est profond.",look:{h:.22,w:.11,hump:.4,ped:.1,back:"#2c3a3c",side:"#6f7c74",belly:"#d9512a",fin:"#c94a26",pattern:4,metal:.2,adipose:1}},{id:"doree",name:"Truite dor\xE9e",latin:"L\xE9gende du lac",min:1.8,max:4.6,K:1.12,depth:[3.5,14],baits:{ver:.2,cuillere:.6,mouche:1,alevin:.25,asticot:.2,mais:0,bouillette:0},layer:.45,hook:[2,3],shy:1,freq:.05,fight:1,jump:.55,nibbles:[0,0],window:.75,xp:250,onlyGolden:!0,legendary:!0,desc:"On raconte qu'elle ne mord qu'\xE0 l'heure dor\xE9e, quand le soleil fr\xF4le les cr\xEAtes, au-dessus des eaux profondes.",look:{h:.23,w:.11,hump:.4,ped:.1,back:"#8a6a1c",side:"#f0c040",belly:"#fff1c4",fin:"#e8a030",pattern:5,metal:.65,adipose:1}},{id:"chevesne",name:"Chevesne",latin:"Squalius cephalus",min:.15,max:2.8,K:1.15,depth:[.4,6],baits:{ver:.4,cuillere:.3,mouche:.8,alevin:.05,asticot:1.4,mais:.35,bouillette:0},layer:.2,hook:[1,3],shy:1,freq:.5,fight:.6,jump:.08,nibbles:[0,2],window:.85,xp:22,desc:"Grosse t\xEAte et \xE9cailles bord\xE9es de noir. Tr\xE8s m\xE9fiant, il croise juste sous la surface : fil fin et asticots.",look:{h:.23,w:.12,hump:.4,ped:.1,back:"#353d36",side:"#bfc2b6",belly:"#efece0",fin:"#a3462c",pattern:6,metal:.5}},{id:"tanche",name:"Tanche",latin:"Tinca tinca",min:.25,max:3.2,K:1.55,depth:[.6,4.5],baits:{ver:1,cuillere:0,mouche:0,alevin:0,asticot:.55,mais:.9,bouillette:.25},layer:1,hook:[2,3],shy:.6,freq:.45,fight:.65,jump:0,nibbles:[2,4],window:1.05,xp:30,golden:1.5,desc:"Robe vert olive et yeux rouges. Elle fouille la vase pr\xE8s du bord, surtout \xE0 l'aube : app\xE2t pos\xE9 au fond.",look:{h:.27,w:.13,hump:.42,ped:.15,back:"#26301a",side:"#5d6a2c",belly:"#b9a95a",fin:"#333a1d",pattern:7,metal:.15,round:1}},{id:"carpe",name:"Carpe commune",latin:"Cyprinus carpio",min:1,max:15,K:1.75,depth:[1,7],baits:{ver:.25,cuillere:0,mouche:0,alevin:0,asticot:.3,mais:1.2,bouillette:1.5},layer:1,hook:[2,4],shy:.7,freq:.32,fight:.95,jump:0,nibbles:[1,3],window:1.3,xp:50,night:1.8,desc:"Grosses \xE9cailles dor\xE9es et quatre barbillons. Tr\xE8s puissante, elle part loin : fil solide, frein bien r\xE9gl\xE9.",look:{h:.3,w:.14,hump:.38,ped:.11,back:"#3a3420",side:"#a17d39",belly:"#e3cf98",fin:"#6b4b2a",pattern:6,metal:.35,barbel:1}},{id:"cristivomer",name:"Cristivomer",latin:"Salvelinus namaycush",min:1,max:11,K:.95,depth:[6.5,14],baits:{ver:.15,cuillere:.8,mouche:0,alevin:1.1,asticot:0,mais:0,bouillette:0},layer:.95,hook:[3,4],shy:.5,freq:.1,fight:.95,jump:.05,nibbles:[0,1],window:1,xp:90,desc:"Le grand omble des lacs profonds, gris constell\xE9 de taches p\xE2les. Il ne quitte presque jamais le fond du lac.",look:{h:.2,w:.11,hump:.4,ped:.1,back:"#353b35",side:"#79827a",belly:"#e6e2d6",fin:"#6a675a",pattern:8,metal:.2,adipose:1}},{id:"lotte",name:"Lotte",latin:"Lota lota",min:.3,max:3,K:.62,depth:[3,14],baits:{ver:1,cuillere:.05,mouche:0,alevin:.7,asticot:.3,mais:0,bouillette:.05},layer:1,hook:[2,4],shy:.3,freq:.35,fight:.3,jump:0,nibbles:[1,3],window:1.1,xp:45,onlyNight:!0,desc:"Seule morue d'eau douce, marbr\xE9e comme une pierre. Elle ne sort que la nuit, au ras du fond.",look:{h:.12,w:.1,hump:.33,ped:.06,back:"#3d3721",side:"#7b6c39",belly:"#d9cfa6",fin:"#4a4128",pattern:9,metal:.05,lota:1,round:1,barbel:1}},{id:"reine",name:"La Reine du lac",latin:"Carpe miroir \xB7 L\xE9gende du lac",min:16,max:24,K:1.9,depth:[2,9],baits:{ver:0,cuillere:0,mouche:0,alevin:0,asticot:0,mais:.15,bouillette:1},layer:1,hook:[3,4],shy:.8,freq:.025,fight:1,jump:0,nibbles:[1,2],window:1.4,xp:400,onlyNight:!0,legendary:!0,desc:"Une carpe miroir gigantesque. Les anciens disent qu'elle ne sort que la nuit, et ne regarde que les bouillettes.",look:{h:.31,w:.15,hump:.38,ped:.11,back:"#4a3a18",side:"#c99a32",belly:"#f2dca4",fin:"#7c5427",pattern:10,metal:.55,barbel:1}}],ku=Object.fromEntries(Yi.map(n=>[n.id,n]));function Bu(n){return n<-.03?.75:n<.22?1.6:n>.6?.6:1}var zp=n=>n>-.02&&n<.2;function qy(n,e){return e<n.depth[0]?Math.exp(-(n.depth[0]-e)*1.6):e>n.depth[1]?Math.exp(-(e-n.depth[1])*.8):1}function Ou(n,e,t,i,s){return Yi.map(r=>{let o=r.freq*(r.baits[n]||0)*qy(r,e);return s&&(o*=s(r)),zp(t)&&r.golden&&(o*=r.golden),r.onlyGolden&&!zp(t)&&(o=0),r.onlyNight&&t>-.03&&(o=0),r.night&&t<-.03&&(o*=r.night),i&&(o*=r.rise||1.2),o})}function Gp(n,e){let t=n.reduce((s,r)=>s+r,0);if(t<=0)return null;let i=e*t;for(let s=0;s<n.length;s++)if(i-=n[s],i<=0)return Yi[s];return Yi[n.length-1]}function Vp(n,e,t){let i=Math.pow(e,2.3);t>.97&&(i=.75+.25*e);let s=n.min+(n.max-n.min)*i,r=Math.cbrt(100*s*1e3/n.K);return{kg:s,cm:r}}var zu=n=>n<1?Math.round(n*1e3)+" g":n.toFixed(2).replace(".",",")+" kg",Hu=n=>Math.round(n)+" cm",Zo=[0,50,130,250,420,650,950,1350,1900,2600,3500,4600,6e3,7700,9800];function Wp(n){let e=1;for(;e<Zo.length&&n>=Zo[e];)e++;return e}var Ko=[{id:"first",name:"Premier poisson",desc:"Attrape ton premier poisson.",xp:20},{id:"kilo",name:"Belle prise",desc:"Un poisson de plus d'1 kg.",xp:40},{id:"pike_spoon",name:"M\xE2choires",desc:"Un brochet \xE0 la cuill\xE8re.",xp:60},{id:"trout_fly",name:"Gobage r\xE9ussi",desc:"Une truite \xE0 la mouche.",xp:60},{id:"pike_live",name:"Au vif",desc:"Un brochet p\xEAch\xE9 au vif.",xp:60},{id:"rig",name:"Monteur",desc:"Monte ta canne avec le guide de l'atelier.",xp:30},{id:"dusk",name:"Cr\xE9puscule",desc:"Un poisson quand le soleil est couch\xE9.",xp:40},{id:"release5",name:"P\xEAcheur responsable",desc:"Rel\xE2che 5 poissons.",xp:50},{id:"all",name:"Collection",desc:"Gardon, perche, truite, brochet et omble.",xp:150},{id:"fond",name:"Le nez dans la vase",desc:"Une tanche ou une carpe p\xEAch\xE9e au fond.",xp:50},{id:"heavy",name:"Poids lourd",desc:"Un poisson de plus de 5 kg.",xp:120},{id:"night",name:"Oiseau de nuit",desc:"Une lotte, la nuit.",xp:70},{id:"deep",name:"Les abysses",desc:"Un cristivomer.",xp:120},{id:"all2",name:"Grand collectionneur",desc:"Toutes les esp\xE8ces du lac (sans les l\xE9gendes).",xp:300},{id:"legend",name:"La l\xE9gende",desc:"La truite dor\xE9e.",xp:300},{id:"queen",name:"La Reine",desc:"La carpe miroir g\xE9ante, une nuit.",xp:500}];var Xn={bambou:{id:"bambou",name:"Canne bambou 3 m",short:"Bambou 3 m",cw:[2,12],cast:24,maxDrag:2,level:1,color:[.42,.33,.17],desc:"Souple et l\xE9g\xE8re, parfaite au flotteur. Puissance 2 \xE0 12 g."},lancer:{id:"lancer",name:"Canne lancer 2,4 m",short:"Lancer 2,4 m",cw:[5,25],cast:30,maxDrag:4,level:2,color:[.14,.2,.32],desc:"Nerveuse, faite pour les leurres et la bombette. Puissance 5 \xE0 25 g."},carbone:{id:"carbone",name:"Canne carbone 3,6 m",short:"Carbone 3,6 m",cw:[10,40],cast:34,maxDrag:7,level:4,color:[.05,.07,.06],desc:"Longue et puissante : gros flotteurs, vifs, brochets. Puissance 10 \xE0 40 g."},feeder:{id:"feeder",name:"Canne feeder 3,6 m",short:"Feeder 3,6 m",cw:[15,60],cast:38,maxDrag:6,level:3,color:[.1,.23,.16],desc:"Faite pour p\xEAcher au fond : son scion fin et fluo plie \xE0 la moindre touche. Puissance 15 \xE0 60 g."}},Xy={bambou:1,lancer:.65,carbone:.6,feeder:1.8},wn={r1000:{id:"r1000",name:"Moulinet 1000",short:"1000",speed:2.1,maxDrag:3,k:3.2,level:3,desc:"Petit et l\xE9ger, pour les fils fins."},r2500:{id:"r2500",name:"Moulinet 2500",short:"2500",speed:2.5,maxDrag:5,k:6,level:1,desc:"Le moulinet \xE0 tout faire."},r4000:{id:"r4000",name:"Moulinet 4000",short:"4000",speed:3,maxDrag:9,k:12.5,level:4,desc:"Beaucoup de fil, frein puissant, ram\xE8ne vite."},r6000:{id:"r6000",name:"Moulinet carpe 6000",short:"6000",speed:3.2,maxDrag:12,k:24,level:5,desc:"\xC9norme bobine et frein tr\xE8s puissant : pour les carpes et les poissons g\xE9ants."}},Yy={.12:1.7,.14:2.3,.16:2.9,.18:3.6,.2:4.4,.22:5.3,.26:7.3,.28:8.5,.33:11.6,.35:12.9},Nc=n=>Yy[Math.round(n*100)/100]??95*Math.pow(n,1.9),Uc=[{d:.14,level:1},{d:.18,level:1},{d:.22,level:1},{d:.28,level:3},{d:.35,level:4}],kc=[{g:1,level:1},{g:2,level:1},{g:4,level:1},{g:8,level:4}],jo=[{n:16,size:1,level:1},{n:12,size:2,level:1},{n:8,size:3,level:1},{n:4,size:4,level:2}],Jo={aucun:{id:"aucun",name:"Aucun",level:1},fluoro:{id:"fluoro",name:"Fluoro fin",level:1},acier:{id:"acier",name:"Acier",level:2,kg:9}},Hs=[{n:1,g:3,level:2},{n:2,g:6,level:2},{n:3,g:10,level:3}],Gu=[{g:6,level:3},{g:12,level:3}],Qo=[{g:10,level:3},{g:20,level:3},{g:40,level:5}],Zy={flotteur:{id:"flotteur",name:"Flotteur",level:1},leurre:{id:"leurre",name:"Cuill\xE8re",level:2},bombette:{id:"bombette",name:"Bombette + mouche",level:3},fond:{id:"fond",name:"Au fond",level:3}},$p={ver:.5,asticot:.3,mais:.4,bouillette:2.5,alevin:3},zr={flotteur:["ver","asticot","mais","alevin"],fond:["ver","asticot","mais","bouillette"]},Vu={ver:1,asticot:2,alevin:2,mais:3,bouillette:5},xs={ver:"Ver",asticot:"Asticots",mais:"Ma\xEFs",bouillette:"Bouillette",alevin:"Vif"},Ot=n=>(Math.round(n*10)/10).toFixed(1).replace(".",","),qt=n=>n.toFixed(2).replace(".",",")+" mm",Sn=n=>(n>=10?Math.round(n):Ot(n))+" g",Qt=n=>Ot(n)+" kg";function $t(n,e,t,i){switch(n){case"rod":return t>=Xn[e].level;case"reel":return t>=wn[e].level;case"line":return t>=(Uc.find(s=>s.d===e)||{level:99}).level;case"float":return t>=(kc.find(s=>s.g===e)||{level:99}).level;case"hook":return t>=(jo.find(s=>s.n===e)||{level:99}).level;case"leader":return t>=Jo[e].level;case"mode":return e==="flotteur"||e==="leurre"&&(i||t>=2)||e==="bombette"&&t>=3||e==="fond"&&t>=3;case"spoon":return e===1&&i||t>=(Hs.find(s=>s.n===e)||{level:99}).level;case"bombette":return t>=3;case"plomb":return t>=(Qo.find(s=>s.g===e)||{level:99}).level;case"bait":return t>=(Vu[e]??99);default:return!1}}function ea(n,e){let t=[];for(let i of Object.values(Xn))$t("rod",i.id,n,e)&&t.push(i.name);for(let i of Object.values(wn))$t("reel",i.id,n,e)&&t.push(i.name);for(let i of Uc)$t("line",i.d,n,e)&&t.push("Fil "+qt(i.d));for(let i of kc)$t("float",i.g,n,e)&&t.push("Flotteur "+i.g+" g");for(let i of jo)$t("hook",i.n,n,e)&&t.push("Hame\xE7on n\xB0"+i.n);$t("leader","acier",n,e)&&t.push("Bas de ligne acier");for(let i of Hs)$t("spoon",i.n,n,e)&&t.push("Cuill\xE8re n\xB0"+i.n);$t("mode","bombette",n,e)&&t.push("Bombette et mouche"),$t("mode","fond",n,e)&&t.push("P\xEAche au fond");for(let i of Qo)$t("plomb",i.g,n,e)&&t.push("Plomb de fond "+i.g+" g");return $t("bait","alevin",n,e)&&t.push("Alevins (vifs)"),$t("bait","asticot",n,e)&&t.push("Asticots"),$t("bait","mais",n,e)&&t.push("Ma\xEFs"),$t("bait","bouillette",n,e)&&t.push("Bouillettes"),t}var Oi={rod:"bambou",reel:"r2500",line:.18,mode:"flotteur",float:2,lead:1.8,depth:3,leader:"fluoro",hook:12,bait:"ver",spoon:1,bombette:12,plomb:20,drag:.9},Bc=[{id:"gardon",name:"Gardon au ver",desc:"Flotteur l\xE9ger, fil fin, petit hame\xE7on, app\xE2t pr\xE8s du fond."},{id:"perche",name:"Perche au ver",desc:"Le montage du d\xE9butant : flotteur 2 g bien plomb\xE9, hame\xE7on n\xB012."},{id:"cuillere",name:"Cuill\xE8re",desc:"Leurre \xE0 lancer et \xE0 ramener : perches, truites, brochets."},{id:"vif",name:"Brochet au vif",desc:"Alevin vivant sous un gros flotteur, bas de ligne acier."},{id:"mouche",name:"Truite \xE0 la mouche",desc:"Bombette pour le poids, mouche au bout d'un long bas de ligne."},{id:"carpe",name:"Carpe au fond",desc:"Plomb pos\xE9 au fond, ma\xEFs ou bouillette, fil solide : surveille le scion, la nuit surtout."},{id:"chevesne",name:"Chevesne \xE0 l'asticot",desc:"Flotteur l\xE9ger, fil fin, asticots juste sous la surface."}];function ta(n,e,t){let i=(c,h)=>$t(c,h,e,t),s=c=>c.find(h=>i("rod",h))||"bambou",r=c=>c.find(h=>i("reel",h))||"r2500",o=(c,h)=>c.find(d=>i("line",d)&&(!h||wn[h].k/(d*d)>=100))||.18,a={...Oi};if(n==="gardon")Object.assign(a,{rod:"bambou",reel:r(["r1000","r2500"]),line:.14,mode:"flotteur",float:1,lead:.9,depth:4,leader:"fluoro",hook:16,bait:"ver"});else if(n==="perche")Object.assign(a,{rod:"bambou",reel:"r2500",line:.18,mode:"flotteur",float:2,lead:1.8,depth:3,leader:"fluoro",hook:12,bait:"ver"});else if(n==="cuillere"){if(!i("mode","leurre"))return null;let c=s(["lancer","bambou"]);Object.assign(a,{rod:c,reel:"r2500",line:.18,mode:"leurre",spoon:i("spoon",2)&&c==="lancer"?2:1,leader:i("leader","acier")?"acier":"aucun"})}else if(n==="vif"){if(!i("bait","alevin"))return null;let c=s(["carbone","lancer","bambou"]),h=i("float",8)&&c==="carbone"?8:4,d=r(["r4000","r2500"]);Object.assign(a,{rod:c,reel:d,line:o([.28,.22],d),mode:"flotteur",float:h,lead:h*.9,depth:2.5,leader:"acier",hook:4,bait:"alevin"})}else if(n==="mouche"){if(!i("mode","bombette"))return null;Object.assign(a,{rod:s(["lancer","bambou"]),reel:"r2500",line:.18,mode:"bombette",bombette:12,leader:"fluoro"})}else if(n==="carpe"){if(!i("mode","fond"))return null;let c=s(["feeder","carbone","lancer"]),h=r(["r6000","r4000","r2500"]);Object.assign(a,{rod:c,reel:h,line:o([.35,.28,.22],h),mode:"fond",plomb:i("plomb",40)&&c!=="lancer"?40:20,leader:"fluoro",hook:8,bait:i("bait","bouillette")?"bouillette":"mais"}),a.bait==="bouillette"&&i("hook",4)&&(a.hook=4)}else if(n==="chevesne"){if(!i("bait","asticot"))return null;Object.assign(a,{rod:"bambou",reel:r(["r1000","r2500"]),line:.14,mode:"flotteur",float:1,lead:.9,depth:.8,leader:"fluoro",hook:16,bait:"asticot"})}else return null;a.rod==="bambou"&&a.mode==="bombette"&&(a.bombette=6);let l=Gr(a);return a.drag=Math.round(l.strength*.32*10)/10,a}function Yn(n,e,t){let i={...Oi,...n||{}},s=(r,o)=>$t(r,o,e,t);return(!Xn[i.rod]||!s("rod",i.rod))&&(i.rod="bambou"),(!wn[i.reel]||!s("reel",i.reel))&&(i.reel="r2500"),s("line",i.line)||(i.line=.18),(!Zy[i.mode]||!s("mode",i.mode))&&(i.mode="flotteur"),s("float",i.float)||(i.float=2),s("hook",i.hook)||(i.hook=12),(!Jo[i.leader]||!s("leader",i.leader))&&(i.leader="fluoro"),s("spoon",i.spoon)||(i.spoon=1),(!s("bombette",i.bombette)||!Gu.some(r=>r.g===i.bombette))&&(i.bombette=12),(!Qo.some(r=>r.g===i.plomb)||!s("plomb",i.plomb))&&(i.plomb=20),s("bait",i.bait)||(i.bait="ver"),i.mode==="fond"&&!zr.fond.includes(i.bait)&&(i.bait="ver"),i.mode==="flotteur"&&!zr.flotteur.includes(i.bait)&&(i.bait=s("bait","mais")?"mais":"ver"),i.lead=Math.max(0,Math.min(12,+i.lead||0)),i.depth=Math.max(.3,Math.min(8,+i.depth||3)),i.drag=Math.max(.2,Math.min(wn[i.reel].maxDrag,+i.drag||1)),i}var Bi=["rod","reel","line","term","hook","bait"],ia={rod:null,reel:"rod",line:"reel",term:"line",leader:"line",hook:"term",bait:"hook",lead:"term",depth:"term",drag:"reel"},Wu=n=>n==="flotteur"||n==="fond",qp=n=>Wu(n)?Bi:Bi.slice(0,4),Ky={flotteur:"le flotteur",fond:"le plomb",leurre:"la cuill\xE8re",bombette:"la bombette"},jy={rod:"la canne",reel:"le moulinet",line:"le fil",leader:"le bas de ligne",hook:"l'hame\xE7on",bait:"l'app\xE2t",lead:"la plomb\xE9e",depth:"la profondeur",drag:"le frein"},Zn=(n,e)=>n==="term"?Ky[e]||"le bout de ligne":jy[n],Hr=n=>n.length<2?n[0]||"":n.slice(0,-1).join(", ")+" et "+n[n.length-1];function $u(n){return n.mode==="leurre"?"cuillere":n.mode==="bombette"?"mouche":n.bait}function Xp(n){return n.mode==="leurre"?`Cuill\xE8re n\xB0${n.spoon} \xB7 ${qt(n.line)}`:n.mode==="bombette"?`Bombette ${n.bombette} g \xB7 mouche \xB7 ${qt(n.line)}`:n.mode==="fond"?`Fond ${n.plomb} g \xB7 ${xs[n.bait].toLowerCase()} \xB7 ${qt(n.line)}`:`Flotteur ${n.float} g \xB7 ${xs[n.bait].toLowerCase()} \xB7 ${qt(n.line)}`}function Gr(n,e={}){let t=Xn[n.rod],i=wn[n.reel],s=n.mode,r=$u(n),o=s==="flotteur",a=s==="fond",l=Xy[n.rod]??1,c=Nc(n.line),h=n.leader==="fluoro"?Math.max(.12,Math.round((n.line-.02)*100)/100):n.line,d=n.leader==="acier"?Jo.acier.kg:Nc(h),u=Math.min(c,d),f=d<c?"leader":"line",g;o?g=n.float+n.lead+$p[n.bait]:a?g=n.plomb+$p[n.bait]:s==="leurre"?g=Hs.find(D=>D.n===n.spoon).g:g=n.bombette+.2;let[_,p]=t.cw,m=1;g<_?m=.4+.6*g/_:g>p&&(m=Math.max(.55,1-(g/p-1)*.9));let y=g>p*1.2,S=1.12-(n.line-.14)*1.4,x=.85+.25*Math.min(1,Math.max(0,(g-_)/(p-_))),w=t.cast*m*S*x,b=null;if(o){let D=n.lead/n.float,z=D>1.04?"coule":D>=.85?"parfait":D>=.6?"moyen":"sous";b={ratio:D,state:z,sens:{parfait:1,moyen:.6,sous:.3,coule:0}[z],window:{parfait:1.15,moyen:.9,sous:.65,coule:.5}[z],nibble:{parfait:1.25,moyen:.7,sous:.3,coule:0}[z]}}let v=n.drag/u,M=Math.max(.35,Math.min(1.3,.3+1.45*v)),I=Math.round(i.k/(n.line*n.line)),R=1.18-(n.line-.14)*1.6;n.leader==="fluoro"&&(R+=.08),n.leader==="acier"&&(R-=.3),o&&n.float>2&&(R-=.03*(n.float-2));let L=o||a?jo.find(D=>D.n===n.hook).size:null,F=n.leader==="acier",B={rig:n,rod:t,reel:i,mode:s,bait:r,float:o,fond:a,tipSens:l,mainKg:c,leaderD:h,leaderKg:d,strength:u,weakest:f,castW:g,castFactor:m,castDist:w,overload:y,balance:b,dragRatio:v,slip:M,capacity:I,discretion:R,hookSize:L,steel:F,checks:[]};return B.scores={dist:Math.min(1,(w+4)/44),solid:Math.min(1,u/13),discret:Math.max(0,Math.min(1,(R-.6)/.7)),sens:o?b.sens:a?Math.min(1,l/1.8):null},B.checks=Jy(B,e),B.ok=!B.checks.some(D=>D.lvl==="bad"),B}function Yp(n,e,t){let i=1;if(i*=Math.max(.25,Math.min(1.4,1+(n.discretion-1)*(e.shy??.5)*1.6)),n.float||n.fond){let[s,r]=e.hook||[1,4];n.hookSize>r&&(i*=Math.pow(.3,n.hookSize-r)),(n.bait==="alevin"||n.bait==="bouillette")&&n.hookSize<3&&(i*=.5);let o=Math.max(.3,t),a=n.fond?1:Math.min(n.rig.depth,o)/o,l=e.layer??.5;i*=Math.max(.12,Math.exp(-Math.pow((a-l)/.38,2))),n.float&&n.balance.state==="sous"&&(i*=.8)}else if(n.mode==="leurre"){let s={brochet:[.6,1,1.5],perche:[1.2,1,.75],truite:[1.1,1,.8],gardon:[1.3,1,.5]}[e.id];s&&(i*=s[n.rig.spoon-1])}return i}function Zp(n,e){if(!n.float&&!n.fond)return 0;let t=(e.hook||[1,4])[0];return n.hookSize<t?.07*(t-n.hookSize):0}function Jy(n,e){let t=[],i=n.rig,s=n.rod,r=(d,u,f,g)=>t.push({lvl:d,title:u,text:f,key:g}),o=`${s.cw[0]} \xE0 ${s.cw[1]} g`;if(n.castW<s.cw[0]?r("warn","Trop l\xE9ger pour la canne",`Ton montage p\xE8se ${Sn(n.castW)} et ta canne lance de ${o} : elle ne se charge pas, tu lanceras court. Prends plus lourd, ou une canne plus l\xE9g\xE8re.`,"rod"):n.overload?r("bad","Trop lourd pour la canne",`${Sn(n.castW)} pour une canne de ${o} : au lancer, le montage risque de casser et de partir. All\xE8ge-le ou prends une canne plus puissante.`,"rod"):n.castW>s.cw[1]?r("warn","Un peu lourd pour la canne",`${Sn(n.castW)} pour une canne de ${o} : \xE7a passe, mais tu lances moins bien.`,"rod"):r("ok","Poids \xE0 lancer",`${Sn(n.castW)}, dans la puissance de ta canne (${o}) : elle se plie bien et lance loin.`,"rod"),n.float){let d=n.balance,u=Ot(i.float*.85),f=Ot(i.float);d.state==="parfait"?r("ok","Flotteur bien \xE9quilibr\xE9",`${Sn(i.lead)} de plomb pour un flotteur de ${i.float} g : seule l'antenne d\xE9passe. Le poisson ne sent rien et la moindre touche se voit.`,"lead"):d.state==="moyen"?r("warn","Flotteur un peu l\xE9ger",`Il d\xE9passe trop de l'eau : ajoute du plomb. Vise 85 \xE0 100 % de sa portance, soit ${u} \xE0 ${f} g.`,"lead"):d.state==="sous"?r("warn","Pas assez plomb\xE9",`Avec ${Sn(i.lead)}, le flotteur se couche : les touches se voient mal et le poisson sent la r\xE9sistance. Vise ${u} \xE0 ${f} g.`,"lead"):r("bad","Trop plomb\xE9 : il coule !",`${Sn(i.lead)} de plomb pour un flotteur de ${i.float} g : il va couler. Enl\xE8ve du plomb, vise ${u} \xE0 ${f} g.`,"lead"),i.bait==="alevin"&&i.float<4&&r("bad","Flotteur trop petit pour un vif","Un alevin vivant tire sur le flotteur et l'entra\xEEne sous l'eau. Il faut au moins 4 g.","float")}let a=Math.round(n.dragRatio*100),l=Ot(n.strength/3),c=n.weakest==="leader"?`ton bas de ligne (${Qt(n.strength)}), le maillon le plus faible`:`ton fil (${Qt(n.strength)})`;n.dragRatio>.45?r(n.dragRatio>.6?"bad":"warn","Frein trop serr\xE9",`Frein \xE0 ${Qt(i.drag)}, ${a} % de ${c} : sur un d\xE9part, le fil cassera avant que le frein glisse. R\xE8gle-le vers ${l} kg (un tiers).`,"drag"):n.dragRatio<.18?r("warn","Frein trop desserr\xE9",`Frein \xE0 ${Qt(i.drag)} seulement : le poisson prendra du fil sans arr\xEAt et tu ne le ram\xE8neras pas. R\xE8gle-le vers ${l} kg (un tiers de ${c}).`,"drag"):r("ok","Frein bien r\xE9gl\xE9",`${Qt(i.drag)}, environ un tiers de ${c} : le fil glisse avant de casser.`,"drag"),i.drag>s.maxDrag+.05&&r("warn","Frein trop fort pour la canne",`Ta canne supporte environ ${Qt(s.maxDrag)} de frein : au-del\xE0, elle peut casser sur un gros poisson.`,"drag"),n.capacity<100?r("warn","Peu de fil sur la bobine",`Ton ${n.reel.name.toLowerCase()} ne contient que ${n.capacity} m de ${qt(i.line)} : un gros poisson peut vider la bobine. Prends un moulinet plus gros ou un fil plus fin.`,"reel"):r("ok","Fil sur la bobine",`Ton ${n.reel.name.toLowerCase()} contient environ ${n.capacity} m de ${qt(i.line)} : assez pour les longs d\xE9parts.`,"reel");let h=n.bait==="alevin"||n.mode==="leurre";if(i.leader==="acier"?h?r("ok","Bas de ligne acier","Les dents du brochet ne peuvent pas le couper. Les poissons m\xE9fiants le voient un peu, mais pour les carnassiers c'est le bon choix.","leader"):r("warn","Acier inutile ici","Le bas de ligne acier sert contre les dents du brochet. Avec un ver ou une mouche, les poissons m\xE9fiants le voient et mordent moins.","leader"):(h&&r("warn","Pas de bas de ligne acier","Si un brochet attaque, il peut couper ton fil avec ses dents. Un bas de ligne acier r\xE8gle le probl\xE8me.","leader"),i.leader==="fluoro"?r("ok","Bas de ligne fin",`Un fluoro de ${qt(n.leaderD)}, plus fin que le corps de ligne : plus discret, et si tu accroches au fond tu ne perds que lui.`,"leader"):h||r("warn","Sans bas de ligne","\xC7a marche, mais un bas de ligne un peu plus fin que le corps de ligne rend ton montage plus discret et prot\xE8ge ton fil.","leader")),n.float||n.fond){let d=i.hook,u=n.hookSize;i.bait==="ver"?u>=4?r("warn","Hame\xE7on trop gros pour un ver",`Le n\xB0${d} est fait pour les vifs : gardons et perches n'arriveront pas \xE0 le prendre. Un n\xB012 ou n\xB016 ira mieux.`,"hook"):r("ok","Hame\xE7on",`N\xB0${d} avec un ver : ${d>=16?"id\xE9al pour les gardons":d>=12?"parfait pour perches et gardons":"pour les belles perches, truites et tanches"}. Plus le num\xE9ro est grand, plus l'hame\xE7on est petit.`,"hook"):i.bait==="asticot"?u>=3?r("warn","Hame\xE7on trop gros pour des asticots",`Les asticots sont petits : sur un n\xB0${d}, ils meurent et les poissons voient le fer. Prends un n\xB016 ou un n\xB012.`,"hook"):r("ok","Hame\xE7on",`N\xB0${d} avec deux ou trois asticots piqu\xE9s par la t\xEAte : gardons, chevesnes et truites adorent.`,"hook"):i.bait==="mais"?u<=1?r("warn","Hame\xE7on trop petit pour le ma\xEFs","Un grain de ma\xEFs cache la pointe d'un n\xB016 : le poisson se pique mal. Prends un n\xB012 ou un n\xB08.","hook"):r("ok","Hame\xE7on",`N\xB0${d} avec deux grains de ma\xEFs : carpes, tanches et gros gardons en raffolent.`,"hook"):i.bait==="bouillette"?(u<3?r("warn","Hame\xE7on trop petit pour une bouillette","Une bouillette, c'est gros : il faut un n\xB08 ou un n\xB04 pour bien piquer une carpe.","hook"):r("ok","Hame\xE7on",`N\xB0${d} avec la bouillette mont\xE9e sur un \xAB cheveu \xBB : l'hame\xE7on reste libre et se plante tout seul quand la carpe part.`,"hook"),i.line<.26&&r("warn","Fil fin pour la carpe","Une carpe peut d\xE9passer 10 kg et partir tr\xE8s loin : prends au moins du 0,28 mm et un gros moulinet.","line")):(u<3?r("warn","Hame\xE7on trop petit pour un vif",`Le n\xB0${d} tient mal l'alevin et pique mal un brochet. Prends un n\xB04.`,"hook"):r("ok","Hame\xE7on",`N\xB0${d} pour un vif : il tient l'alevin et pique bien dans la gueule d'un brochet.`,"hook"),e.vifs!==void 0&&e.vifs<=0&&r("bad","Seau \xE0 vifs vide","Garde des petits gardons ou de petites perches (moins de 200 g) : ils deviennent des alevins pour p\xEAcher au vif.","bait"),i.line<.22&&r("warn","Fil fin pour le brochet","Pour le brochet, prends au moins du 0,22 mm.","line")),n.float?r("info","Profondeur",`Ton app\xE2t p\xEAche \xE0 ${Ot(i.depth)} m sous le flotteur. Au bout du ponton, le fond est vers 4 \xE0 7 m. Apr\xE8s chaque lancer, la profondeur du fond s'affiche : r\xE8gle-toi dessus.`,"depth"):(r("info","P\xEAche au fond",`Le plomb de ${i.plomb} g pose l'app\xE2t sur le fond. Apr\xE8s le lancer, la ligne se tend : surveille le scion, le bout de la canne. De petites tapes : le poisson go\xFBte. S'il se plie franchement : ferre !`,"plomb"),n.tipSens<1?r("warn","Scion peu sensible","Ta canne est raide : les touches se verront \xE0 peine sur le scion. La canne feeder a un scion fin et fluo fait pour \xE7a.","rod"):n.tipSens>=1.5&&r("ok","Scion sensible","Le scion fluo de la feeder plie \xE0 la moindre touche : tu verras m\xEAme les poissons m\xE9fiants.","rod"))}else n.mode==="leurre"?r("info","Cuill\xE8re","Lance, puis mouline doucement : la palette tourne et brille. Plus tu moulines lentement, plus elle descend.","spoon"):r("info","Bombette","La bombette est une petite bulle remplie d'eau : elle donne le poids pour lancer la mouche, qui reste l\xE9g\xE8re et flotte au bout du bas de ligne.","bombette");return t}var Oc=class{constructor(e,t,i,s=Math.random,r={}){this.sp=e.sp,this.kg=e.kg,this.rod=t,this.slip=t.slip??.9,this.rand=s,this.opts=r,this.cutAt=r.cut&&!r.forgiving?1.2+s()*5:1/0,this.D=i,this.stam=1,this.tension=.25,this.over=0,this.slack=0,this.mode="rush",this.modeT=.9+s()*.6,this.side=0,this.sideTarget=s()<.5?-1:1,this.sideT=1.5,this.jumpT=0,this.stress=0,this.jumpRisk=!1,this.jumps=0,this.result=null,this.reason="",this.counter=0,this.slipping=!1,this.t=0,this.ratio=Math.min(2.6,this.kg/t.line),this.endurance=(.35+this.sp.fight*.9)*(.55+.6*Math.pow(this.kg,.75)),this.events=[]}_next(){let e=this.rand(),t=this.sp;if(this.mode!=="calm"){this.mode="calm",this.modeT=1.4+this.rand()*2.2;return}let i=.3+.5*this.stam*t.fight,s=t.fight>.5?.22:.06;e<i?(this.mode="rush",this.modeT=(.8+this.rand()*1.6)*(.5+.5*this.stam),this.sideTarget=this.rand()<.5?-1:1,this.sideT=1+this.rand()*1.5):e<i+s&&this.D>6?(this.mode="charge",this.modeT=.8+this.rand()*.8):(this.mode="calm",this.modeT=1.2+this.rand()*2)}forceRush(e){this.mode="rush",this.modeT=2.2,e&&(this.sideTarget=e,this.sideT=2.5)}step(e,t){if(this.result)return;this.events.length=0;let i=this.sp,s=this.rod,r=this.stam;if(this.t+=e,this.modeT-=e,this.modeT<=0&&this._next(),this.sideT-=e,this.sideT<=0){let _=this.rand();this.sideTarget=_<.42?-1:_<.84?1:0,this.sideT=1.6+this.rand()*2.4}this.side+=(this.sideTarget-this.side)*(1-Math.exp(-e*1.8));let o=Math.max(-1,Math.min(1,t.lean||0));this.counter=Math.max(-1,Math.min(1,-o*this.side));let a=!!t.reel,l,c;this.mode==="rush"?(l=(1.1+2.2*i.fight*Math.min(1,this.ratio+.35))*(.35+.65*r)*(1+.35*Math.max(0,this.ratio-1)),c=(.5+.55*this.ratio)*(.45+.55*r)*(.75+.25*i.fight)):this.mode==="charge"?(l=-(1.3+.9*i.fight),c=0):(l=.3*r,c=(.1+.28*this.ratio)*(.5+.5*r)),c*=1-.32*this.counter,this.jumpT>0&&(c*=.6);let h=a?s.reel:0;(this.mode==="charge"||this.slack>0)&&(this.slack=Math.max(0,this.slack+(-l-h)*e),this.D=Math.max(.5,this.D+l*e+(this.slack>0?0:-h*e))),this.slack<.02&&(this.slack=0);let d=this.slack>0,u;if(d)u=0;else if(u=c+(a?.16+.55*c:0),this.mode!=="charge"){let _=a?h*(1-.8*Math.min(1,c/.95)):0;this.D+=(l*(this.mode==="rush"?1:.4)-_)*e}u+=Math.sin(this.t*7.3)*.025+Math.sin(this.t*2.1)*.03,this.tension+=(u-this.tension)*(1-Math.exp(-e*7)),this.slipping=!1;let f=this.slip;if(this.tension>f&&(this.slipping=!0,this.D+=(this.tension-f)*10*e,this.tension=Math.min(this.tension,f+(a?.3:.04))),this.tension=Math.max(0,this.tension),this.tension>1?this.over+=e:this.over=Math.max(0,this.over-e*.6),this.over>.55)if(this.opts.forgiving)this.over=.3,this.tension=.85,this.events.push("nearbreak");else return this._end("break","La ligne a cass\xE9 ! La tension est rest\xE9e trop longtemps dans le rouge.");if(this.D>s.spool)if(this.opts.forgiving)this.D=s.spool-4,this.mode==="rush"&&(this.mode="calm");else return this._end("spool","Le poisson a vid\xE9 ta bobine\u2026 La ligne a cass\xE9.");if(this.slack>2.6)if(this.opts.forgiving)this.slack=1.2,this.events.push("nearslack");else return this._end("unhook","Fil mou : le poisson s'est d\xE9croch\xE9. Mouline quand il revient vers toi !");if(this.t>this.cutAt)return this._end("cut","Le brochet a coup\xE9 ton fil avec ses dents ! Mets un bas de ligne en acier dans l'atelier.");if(this.opts.unhookRisk&&!this.opts.forgiving&&this.mode==="rush"&&this.rand()<this.opts.unhookRisk*e)return this._end("unhook","Il s'est d\xE9croch\xE9 : ton hame\xE7on \xE9tait trop petit pour sa bouche. Prends un num\xE9ro plus petit (hame\xE7on plus gros).");if(Math.abs(this.side)>.45&&this.counter<.3&&i.fight>.5&&this.mode!=="charge"?this.stress+=e*Math.abs(this.side)*(.7-this.counter*.8)*(.5+.5*r):this.stress=Math.max(0,this.stress-e*.8),this.stress>3.2)if(this.opts.forgiving)this.stress=2,this.events.push("nearsnag");else return this._end("snag","Il s'est r\xE9fugi\xE9 dans les herbes et la ligne a cass\xE9. Penche la canne du c\xF4t\xE9 oppos\xE9 au poisson !");if(this.jumpT>0){if(this.jumpT-=e,a&&this.tension>.6&&(this.jumpRisk=!0),this.jumpT<=0&&(this.events.push("splash"),this.jumpRisk&&this.rand()<.5&&!this.opts.forgiving))return this._end("unhook","Il a saut\xE9 et s'est d\xE9croch\xE9 ! Pendant un saut, arr\xEAte de mouliner.")}else this.mode==="rush"&&r>.25&&this.jumps<3&&this.D>5&&this.rand()<i.jump*e*.7&&(this.jumpT=1,this.jumpRisk=!1,this.jumps++,this.events.push("jump"));let g=(.02+.13*this.tension+.14*Math.max(0,this.counter)+(this.mode==="rush"?.03:0))/this.endurance;if(this.stam=Math.max(this.opts.minStam||0,this.stam-g*e),this.opts.noLand&&(this.D<8&&this.mode!=="rush"&&this.forceRush(),this.D=Math.max(this.D,4.5)),this.D<2.3)return this._end("landed","")}_end(e,t){this.result=e,this.reason=t,e!=="landed"&&(this.tension=0)}};var Vr=14,_s=128,Gs=2048,jp=n=>Math.sqrt(Math.max(0,n));function sa(n,e){let t=(Math.imul(n|0,668265261)^Math.imul(e|0,374761393))>>>0;return t=Math.imul(t^t>>>15,2246822507)>>>0,t=Math.imul(t^t>>>13,3266489909)>>>0,((t^t>>>16)>>>0)/4294967296}function Ti(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=sa(t,i),c=sa(t+1,i),h=sa(t,i+1),d=sa(t+1,i+1);return l+(c-l)*o+(h-l)*a+(l-c-h+d)*o*a}var zc=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Ws=(n,e,t)=>Math.max(e,Math.min(t,n)),Hc={cork:{proc:"cork"},eva:{proc:"eva",c:"#1c1d1d"},evaGrey:{proc:"eva",c:"#3b3d3c"},rubber:{proc:"eva",c:"#121212"},composite:{proc:"composite"},brass:{c:"#b8913f",r:.3,m:1},gold:{c:"#caa24c",r:.26,m:1},gun:{c:"#55595e",r:.3,m:1},silver:{c:"#c8cacc",r:.2,m:1},blue:{c:"#2d62b0",r:.28,m:1},green:{c:"#2f6b4a",r:.3,m:1},graphite:{proc:"graphite",c:"#141516"}},ht=(n,e,t,i,s=i,r={})=>({s0:n,s1:e,mat:t,r0:i,r1:s,...r}),Qy={bambou:{L:2.6,reelS:.085,b0:.165,butt:.0098,tipR:.0027,zones:[ht(0,.006,"brass",.004,.0136,{round:1}),ht(.006,.058,"cork",.0136,.0138,{bulge:5e-4}),ht(.058,.064,"brass",.0143,.0143,{chamfer:1}),ht(.064,.106,"cork",.0137,.0135),ht(.106,.112,"brass",.0141,.0141,{chamfer:1}),ht(.112,.155,"cork",.0134,.0121,{bulge:8e-4}),ht(.155,.165,"brass",.0111,.0101)],blank:"bambou",wrap:"#8e1d14",trim:"#d9b45a",ferrules:[.5],nodes:.24,guides:{n:7,R0:.0085,R1:.0026,frame:"#cfd1d3",fm:1,fr:.16,insert:"#6e4524",ir:.08,im:0},label:{text:"BAMBOU REFENDU",sub:"3 m \xB7 2-12 g",color:"#e9cf8a",metal:1}},lancer:{L:2.2,reelS:.105,b0:.17,butt:.0082,tipR:.0022,zones:[ht(0,.008,"rubber",.004,.0128,{round:1}),ht(.008,.075,"eva",.0128,.0116,{bulge:6e-4}),ht(.075,.08,"blue",.0119,.0119,{chamfer:1}),ht(.08,.092,"blue",.0123,.0121,{chamfer:1}),ht(.092,.118,"graphite",.0104),ht(.118,.131,"blue",.0124,.0124,{knurl:5}),ht(.131,.165,"eva",.0118,.0097),ht(.165,.17,"blue",.0097,.0086)],blank:"bleu",wrap:"#eef0f0",trim:"#101418",guides:{n:7,R0:.0095,R1:.0024,frame:"#1b1d20",fm:.8,fr:.28,insert:"#45484d",ir:.12,im:.3},label:{text:"LANCER",sub:"2,4 m \xB7 5-25 g",color:"#f2f4f5",metal:0}},carbone:{L:2.9,reelS:.112,b0:.18,butt:.0086,tipR:.0021,zones:[ht(0,.007,"rubber",.004,.0138,{round:1}),ht(.007,.014,"composite",.0138,.0138),ht(.014,.08,"cork",.0138,.0125,{bulge:6e-4}),ht(.08,.085,"composite",.0123),ht(.085,.095,"gun",.0125,.0124,{chamfer:1}),ht(.095,.111,"gun",.0108),ht(.111,.113,"gold",.0111),ht(.113,.128,"gun",.0108),ht(.128,.141,"gun",.0127,.0127,{knurl:6}),ht(.141,.144,"gold",.0118),ht(.144,.175,"cork",.0118,.0095),ht(.175,.18,"gold",.0095,.0088)],blank:"carbone",wrap:"#121314",trim:"#d4ac4e",trimMetal:.8,deco:!0,guides:{n:8,R0:.0115,R1:.0024,frame:"#5b5f64",fm:1,fr:.24,insert:"#2e3034",ir:.1,im:.35},label:{text:"CARBONE HM",sub:"3,6 m \xB7 10-40 g",color:"#e2bd62",metal:1}},feeder:{L:2.9,reelS:.125,b0:.19,butt:.0088,tipR:.0028,quiver:.86,quiverR:.0017,zones:[ht(0,.007,"rubber",.004,.0126,{round:1}),ht(.007,.1,"evaGrey",.0126,.0122,{bulge:4e-4}),ht(.1,.11,"silver",.0124,.0123,{chamfer:1}),ht(.11,.142,"graphite",.0106),ht(.142,.153,"silver",.0125,.0125,{knurl:5}),ht(.153,.185,"evaGrey",.0117,.0096),ht(.185,.19,"silver",.0096,.009)],blank:"feeder",wrap:"#173a28",trim:"#c9cbcd",trimMetal:.7,guides:{n:11,R0:.0105,R1:.0022,frame:"#cfd1d3",fm:1,fr:.16,insert:"#aeb2b5",ir:.12,im:0},label:{text:"FEEDER",sub:"3,6 m \xB7 15-60 g",color:"#d8dadc",metal:1}}};function eb(n,e){let t=Ws((e-n.b0)/(1-n.b0),0,1),i=n.tipR+(n.butt-n.tipR)*Math.pow(1-t,.85);if(n.quiver&&e>n.quiver){let s=Ws((e-n.quiver)/.012,0,1);i=i*(1-s)+(n.quiverR+(i-n.quiverR)*.25)*s}return i}function Jp(n){let e=Qy[n],t=e.L,i=e.guides,s=[];for(let x=1;x<=i.n;x++){let w=x/(i.n+1),b=e.b0+(1-e.b0)*(1-Math.pow(1-w,e.quiver?1.25:1.5)),v=i.R0*Math.pow(i.R1/i.R0,(x-1)/Math.max(1,i.n-1));s.push({s:b,R:v})}let r=s.map(x=>({s0:x.s-2.4*x.R/t,s1:x.s+2.4*x.R/t}));r.push({s0:.994,s1:1}),e.deco&&r.push({s0:e.b0+.004,s1:e.b0+.013,deco:!0}),r.push({s0:e.b0+.085,s1:e.b0+.089});let o=(e.ferrules||[]).map(x=>({s0:x-.018/t*2,s1:x})),a=[];if(e.nodes)for(let x=e.b0*t+.13;x<t-.08;x+=e.nodes*(.85+.3*sa(Math.round(x*1e3),7)))a.push(x/t);let l=x=>e.zones.find(w=>x>=w.s0&&x<w.s1),c=x=>r.find(w=>x>=w.s0&&x<=w.s1),h=x=>o.find(w=>x>=w.s0&&x<=w.s1),d=x=>a.reduce((w,b)=>Math.min(w,Math.abs(x-b)*t),9);function u(x){if(x>=1)return 0;let w=l(x);if(w){let v=(x-w.s0)/(w.s1-w.s0),M=w.r0+(w.r1-w.r0)*v;return w.round&&(M=w.r0+(w.r1-w.r0)*Math.sqrt(1-Math.pow(1-v,2))),w.bulge&&(M+=w.bulge*Math.sin(Math.PI*v)),w.chamfer&&(M-=6e-4*Math.max(0,1-Math.min(v,1-v)*8)),w.knurl&&(M-=45e-5*(.5+.5*Math.cos(v*Math.PI*2*w.knurl))),M}let b=eb(e,x);if(h(x)?b+=.0011:c(x)&&(b+=32e-5),e.nodes){let v=d(x);v<.006&&(b*=1+.045*(1-v/.006))}return b}let f=new Set;for(let x=0;x<e.b0;x+=.0035)f.add(+x.toFixed(5));for(let x=e.b0;x<1;x+=.0075)f.add(+x.toFixed(5));let g=12e-5,_=x=>{f.add(+Math.max(0,x-g).toFixed(6)),f.add(+Math.min(1,x+g).toFixed(6))};for(let x of e.zones){_(x.s0),_(x.s1);let w=x.knurl?x.knurl*4:x.chamfer?6:0;for(let b=1;b<w;b++)f.add(+(x.s0+(x.s1-x.s0)*b/w).toFixed(6))}for(let x of r)_(x.s0),_(x.s1);for(let x of o)_(x.s0),_(x.s1);for(let x of a)for(let w of[-.006,-.003,0,.003,.006])f.add(+(x+w/t).toFixed(6));for(let x of s)f.add(+x.s.toFixed(6));if(e.quiver)for(let x=0;x<=4;x++)f.add(+(e.quiver+.003*x).toFixed(6));f.add(0),f.add(.9985),f.add(1);let m=[...f].filter(x=>x>=0&&x<=1).sort((x,w)=>x-w).map(x=>({s:x,r:u(x)}));m[0].r=0,m[m.length-1].r=1e-4;for(let x=0;x<m.length;x++){let w=m[Math.max(0,x-1)],b=m[Math.min(m.length-1,x+1)];m[x].k=Ws((b.r-w.r)/Math.max(1e-5,(b.s-w.s)*t),-3,3)}for(let x of s)x.ri=m.findIndex(w=>Math.abs(w.s-x.s)<1e-6);let y={s:1,R:.0021,ri:m.length-1};function S(x){let w=l(x);if(w)return{kind:"zone",mat:Hc[w.mat],s0:w.s0};if(x>=.9985)return{kind:"metal",mat:Hc.silver};if(h(x))return{kind:"metal",mat:e.ferrules?Hc.brass:Hc.silver};let v=c(x);if(v){let M=.0016/t,I=x-v.s0<M||v.s1-x<M||v.deco&&Math.abs(x-(v.s0+v.s1)/2)<M*.6;return{kind:"wrap",col:I?e.trim:e.wrap,metal:I&&e.trimMetal||0}}return{kind:"blank",node:e.nodes?d(x):9}}return{id:n,d:e,L:t,rings:m,guides:s,tip:y,radiusAt:u,featureAt:S}}function tb(n,e,t,i,s,r){let o,a=.5,l=0,c=0;if(e.kind==="zone"||e.kind==="metal"){let h=e.mat;if(h.proc==="cork"){let d=Ti(i*260,s*260),u=Ti(i*900+13,s*900+5),f=Ti(i*50+7,s*50),g=.78+.22*d+.18*(f-.5),_=((i-e.s0*n.L)/.0127%1+1)%1;if((_<.04||_>.97)&&(g*=.86),o=[198*g,152*g,99*g],u>.7){let p=Math.min(1,(u-.7)*3);o=o.map((m,y)=>m*(1-p)+[86,58,34][y]*p)}a=.8}else if(h.proc==="eva"){let d=zc(h.c),u=.88+.24*Ti(i*1400,s*1400);o=d.map(f=>f*u),a=.9}else if(h.proc==="composite")o=Ti(i*650,s*650)>.62?[150,112,72]:[24,22,20],a=.85;else if(h.proc==="graphite"){let d=.9+.2*Ti(i*2500,s*300);o=zc(h.c).map(u=>u*d),a=.42,c=.7,l=.1}else{let d=zc(h.c),u=.93+.1*Ti(i*40,s*2600);o=d.map(f=>f*u),a=h.r+.06*(Ti(i*300,s*900)-.5),l=h.m}}else if(e.kind==="wrap"){let h=zc(e.col),d=.9+.14*Ti(i*3200,s*150);o=h.map(u=>u*d),a=.38,c=1,l=e.metal}else if(n.blank==="bambou"){let h=.86+.16*Ti(i*8,s*1500)+.1*(Ti(i*35,s*380)-.5);o=[204*h,162*h,92*h];let d=Ti(i*5+3,s*55);if(d>.6){let u=Math.min(.8,(d-.6)*2.2);o=o.map((f,g)=>f*(1-u)+[112,72,34][g]*u)}e.node<.0035?o=o.map((u,f)=>u*.35+[70,44,22][f]*.65):e.node<.012&&(o=o.map(u=>u*(.82+.18*e.node/.012))),a=.45,c=.85}else if(n.blank==="bleu"){let h=Ti(i*9e3,s*9e3),d=.8+.35*h;o=[30*d,74*d,146*d],l=.55,a=.22+.2*h,c=1}else if(n.blank==="carbone"){let d=Math.floor(i/.0062),u=Math.floor(s/.0062),f=i/.0062-d,g=s/.0062-u,_=(d+u&3)<2,p=Math.sin(_?Math.PI*g:Math.PI*f),m=Ti(_?i*60:i*5e3,_?s*5e3:s*60),y=(_?26:15)*(.55+.45*p)*(.85+.3*m);o=[10+y,11+y,13+y*1.08],l=.25,a=_?.3:.42,c=1}else if(n.quiver&&t>n.quiver)t>.965?(o=Math.floor((t-.965)*n.L/.012)%2?[255,214,40]:[255,76,18],a=.3,c=1):t<n.quiver+.006?(o=[20,20,20],a=.4,c=1):(o=[236,236,228],a=.35,c=1);else{let h=Ti(i*8e3,s*8e3),d=.85+.25*h;o=[26*d,62*d,42*d],l=.35,a=.24+.14*h,c=1}r[0]=o[0],r[1]=o[1],r[2]=o[2],r[3]=c,r[4]=a,r[5]=l}var qu=new Map;function Qp(n){if(qu.has(n.id))return qu.get(n.id);let e=n.d,t=()=>{let p=document.createElement("canvas");return p.width=_s,p.height=Gs,p},i=t(),s=t(),r=i.getContext("2d"),o=s.getContext("2d"),a=r.createImageData(_s,Gs),l=o.createImageData(_s,Gs),c=a.data,h=l.data,d=[0,0,0,0,0,0];for(let p=0;p<Gs;p++){let m=Math.pow((p+.5)/Gs,2),y=m*e.L,S=Math.max(.0025,n.radiusAt(Math.min(m,.998))),x=n.featureAt(m);for(let w=0;w<_s;w++){let b=(w+.5)/_s*Math.PI*2*S;tb(e,x,m,y,b,d);let v=(p*_s+w)*4;c[v]=Ws(d[0],0,255),c[v+1]=Ws(d[1],0,255),c[v+2]=Ws(d[2],0,255),c[v+3]=255,h[v]=d[3]*255,h[v+1]=Ws(d[4],.03,1)*255,h[v+2]=d[5]*255,h[v+3]=255}}r.putImageData(a,0,0),o.putImageData(l,0,0);let u=e.label;if(u){let p=e.b0+.02,m=p+.04,y=Gs*.5/(Math.sqrt(m)*e.L)/1e4,S=_s/(2*Math.PI*n.radiusAt(m))/1e4,x=(w,b)=>{w.save(),w.translate(.625*_s,Math.sqrt(p)*Gs),w.rotate(Math.PI/2),w.scale(y,S),w.fillStyle=b,w.textBaseline="middle",w.font="bold 44px Arial, Helvetica, sans-serif",w.fillText(u.text,0,0);let v=w.measureText(u.text).width;w.font="32px Arial, Helvetica, sans-serif",w.fillText(u.sub,v+60,2),w.restore()};x(r,u.color),x(o,u.metal?"rgb(255,60,255)":"rgb(255,90,0)")}let f=new nn(i);f.colorSpace=Zt;let g=new nn(s);for(let p of[f,g])p.flipY=!1,p.anisotropy=8,p.wrapS=fn;let _={map:f,orm:g};return qu.set(n.id,_),_}function na(n,e,t,i=6){let s=new C().subVectors(e,n),r=s.length(),o=new Ut(t,t,r,i,1,!1);return o.applyQuaternion(new Gt().setFromUnitVectors(new C(0,1,0),s.normalize())),o.translate((n.x+e.x)/2,(n.y+e.y)/2,(n.z+e.z)/2),o}function em(){let n=(r,o,a)=>new C(r,o,a),e=new Gn(.88,.13,8,28);e.translate(0,-2,0);let t=[e,na(n(0,-1.08,0),n(0,-.75,0),.12),na(n(0,-.78,0),n(0,-.05,1.25),.1),na(n(0,-.78,0),n(0,-.05,-1.25),.1),na(n(0,-.02,1.2),n(0,-.02,2.1),.14,5),na(n(0,-.02,-1.2),n(0,-.02,-2.1),.14,5)],i=Br(t.map(r=>(r.deleteAttribute("uv"),r))),s=new Gn(.66,.12,8,28);return s.deleteAttribute("uv"),s.translate(0,-2,0),{frame:i,insert:s}}var Kp={r1000:{sc:.84,body:"#cfc7b3",bm:.9,br:.28,rotor:"#1d1e20",accent:"#1d1e20",spool:"#d8d6cf",knob:"#1a1a1a",knobR:.8},r2500:{sc:1,body:"#2b2e33",bm:.85,br:.3,rotor:"#2b2e33",accent:"#b3261e",spool:"#bdbdb8",knob:"#5b3a20",knobR:.55},r4000:{sc:1.14,body:"#121315",bm:.6,br:.32,rotor:"#121315",accent:"#c9a14a",spool:"#c9a14a",knob:"#151515",knobR:.85},r6000:{sc:1.3,body:"#1b2a21",bm:.7,br:.3,rotor:"#141816",accent:"#9aa0a6",spool:"#2a2f2c",knob:"#151515",knobR:.85}};function Xu(n,e=36){let t=new as(n.map(([i,s])=>new _e(i,s)),e);return t.rotateX(-Math.PI/2),t}function Vs(n,e){let t=new xt({side:ai,...e});return t.onBeforeCompile=i=>Vt(i),t.customProgramCacheKey=()=>n,t}function ib(){let n=document.createElement("canvas");n.width=8,n.height=128;let e=n.getContext("2d");for(let i=0;i<128;i++){let s=200+40*Math.sin(i*2.1)+15*Math.random();e.fillStyle=`rgb(${s},${s},${s})`,e.fillRect(0,i,8,1)}let t=new nn(n);return t.wrapS=t.wrapT=fn,t.repeat.set(1,1),t}function tm(n){let e=Kp[n]||Kp.r2500,t=Vs("reel-b",{color:e.body,metalness:e.bm,roughness:e.br}),i=Vs("reel-r",{color:e.rotor,metalness:.7,roughness:.34}),s=Vs("reel-a",{color:e.accent,metalness:1,roughness:.25}),r=Vs("reel-s",{color:e.spool,metalness:1,roughness:.22}),o=Vs("reel-c",{color:"#d9dbdd",metalness:1,roughness:.12}),a=Vs("reel-k",{color:e.knob,metalness:0,roughness:e.knobR}),l=Vs("reel-l",{color:"#8aa092",metalness:0,roughness:.42,map:ib()}),c=new ri,h=(O,U,V=c)=>{let j=new We(O,U);return V.add(j),j},d=-.052,u=new Ri(.0075,.0025,.05);u.translate(0,-6e-4,.004),h(u,t);let f=new Ut(.0033,.0052,.036,14);f.scale(.55,1,1),f.rotateX(-.28),f.translate(0,-.019,.007),h(f,t);let g=Xu([[0,-.037],[.008,-.036],[.015,-.032],[.019,-.025],[.021,-.015],[.0212,-.003],[.0198,.006],[.017,.0095],[.006,.0105],[0,.0105]]);g.scale(.8,1,1),g.translate(0,d,0),h(g,t);let _=new Gn(.0205,9e-4,6,40);_.scale(.8,1,1),_.translate(0,d,-.004),h(_,s);let p=new Ut(.0064,.0072,.006,24);p.rotateZ(Math.PI/2),p.translate(-.0185,d,.012),h(p,t);let m=new Ut(.0058,.0062,.005,24);m.rotateZ(Math.PI/2),m.translate(.0185,d,.012),h(m,s);let y=new ri;y.position.set(0,d,-.0105),c.add(y),h(Xu([[.0055,0],[.012,6e-4],[.0192,.003],[.0213,.008],[.0219,.0158],[.0206,.0166],[.0196,.009],[.012,.006],[.0055,.006]]),i,y);let S=new Gn(.0216,7e-4,6,40);S.translate(0,0,-.0156),h(S,s,y);for(let O of[-1,1]){let U=new Ri(.0034,.0075,.021);U.rotateY(O*.36),U.translate(O*.0252,0,-.019),h(U,i,y)}let x=new ri;x.position.set(0,0,-.0285),y.add(x),h(new Gn(.0292,.0011,6,36,Math.PI),o,x);let w=new Ut(.0024,.0024,.0056,16);w.rotateZ(Math.PI/2),w.translate(.0292,0,0),h(w,o,x);for(let O of[-1,1]){let U=new Ut(.0028,.0028,.003,14);U.rotateZ(Math.PI/2),U.translate(O*.0285,0,0),h(U,i,x)}let b=new ri;b.position.set(0,d,-.0105),c.add(b),h(Xu([[.011,.009],[.0245,.0095],[.025,.012],[.0245,.019],[.0188,.0196],[.0188,.036],[.025,.0362],[.0257,.0378],[.0243,.0392],[.012,.0394]],48),r,b);let v=new Ut(.0226,.0226,.0162,40,1,!0);v.rotateX(Math.PI/2),v.translate(0,0,-.0279);let M=h(v,l,b),I=new Ut(.0102,.0112,.0105,48,1);I.rotateX(Math.PI/2);let R=I.attributes.position;for(let O=0;O<R.count;O++){let U=R.getX(O),V=R.getY(O);if(Math.hypot(U,V)>.009){let se=Math.atan2(V,U),ge=1-.07*(Math.floor(se/(Math.PI*2)*48+48.5)%2);R.setXY(O,U*ge,V*ge)}}I.computeVertexNormals(),I.translate(0,0,-.0447),h(I,i,b);let L=new Ut(.0068,.0068,.0012,32);L.rotateX(Math.PI/2),L.translate(0,0,-.0502),h(L,s,b);let F=new ri;F.position.set(-.022,d,.012),c.add(F);let B=new Ut(.0026,.0026,.008,12);B.rotateZ(Math.PI/2),B.translate(-.002,0,0),h(B,i,F);let D=new Ri(.0036,.05,.0068);D.translate(-.006,-.023,0),h(D,i,F);let z=new Ut(.0042,.0042,.006,16);z.rotateZ(Math.PI/2),z.translate(-.006,0,0),h(z,s,F);let G=new Ut(.0018,.0018,.006,10);G.rotateZ(Math.PI/2),G.translate(-.0095,-.046,0),h(G,o,F);let W=new as([[0,0],[.0045,8e-4],[.0072,.006],[.0076,.012],[.0064,.018],[.003,.0205],[0,.0208]].map(([O,U])=>new _e(O,U)),28);return W.rotateZ(Math.PI/2),W.translate(-.0118,-.046,0),h(W,a,F),c.scale.setScalar(e.sc),c.traverse(O=>{O.isMesh&&(O.frustumCulled=!1)}),{group:c,rotor:y,bail:x,spool:b,crank:F,lineMesh:M,rollerLocal:new C(.0292,0,0),sc:e.sc}}var ra=56,Yu=16,nb=5.2;function Kn(n,e,t){return n.onBeforeCompile=i=>Vt(i,t),n.customProgramCacheKey=()=>e,n}var Gc=class{constructor(e,t){this.camera=e,this.scene=t,this.root=new ri,e.add(this.root),this.restPos=new C(.2,-.27,-.47),this.root.position.copy(this.restPos),this.rodMat=Kn(new Mo({roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.07}),"rod-v2"),this.rod=new We(new Qe,this.rodMat),this.rod.frustumCulled=!1,this.root.add(this.rod);let i=em();this.frameMat=Kn(new xt({color:13421772,metalness:1,roughness:.2}),"guide-f"),this.insertMat=Kn(new xt({color:5592405,metalness:0,roughness:.1}),"guide-i"),this.guideFrames=new vn(i.frame,this.frameMat,Yu),this.guideInserts=new vn(i.insert,this.insertMat,Yu);for(let S of[this.guideFrames,this.guideInserts])S.frustumCulled=!1,this.root.add(S);this.rodLinePos=new Float32Array((Yu+3)*3);let s=new Qe;s.setAttribute("position",new Ze(this.rodLinePos,3).setUsage(_n)),this.reels={},this.reel=null,this.bailT=0,this.bailOpen=!1,this.tipNod=0,this._rl=s,this._m=new Xe,this._q=new Gt,this._v=new C,this._w=new C,this._sc=new C;let r=new Qe;this.linePos=new Float32Array(ra*3),r.setAttribute("position",new Ze(this.linePos,3).setUsage(_n)),r.boundingSphere=new ui(new C,1e5),this.lineMat=new br({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}),this.line=new Mr(r,this.lineMat),this.line.frustumCulled=!1,this.line.renderOrder=0,t.add(this.line),this.rodLine=new Mr(this._rl,this.lineMat),this.rodLine.frustumCulled=!1,this.root.add(this.rodLine),this.iso=new ri;let o=new We(new Ut(.0021,.0021,.03,10,1),new rs({color:new Ee(.45,1.6,.4),toneMapped:!1}));o.rotation.x=Math.PI/2;let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(150,255,140,0.9)"),c.addColorStop(.25,"rgba(90,255,90,0.35)"),c.addColorStop(1,"rgba(60,255,60,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),this.isoGlow=new Is(new ss({map:new nn(a),blending:rn,depthWrite:!1,transparent:!0,opacity:.55})),this.isoGlow.scale.setScalar(.08),this.iso.add(o,this.isoGlow),this.iso.visible=!1,this.root.add(this.iso);let h=[[0,-.11],[.0018,-.11],[.0018,-.07],[.006,-.06],[.016,-.03],[.02,0],[.017,.022],[.008,.042],[.0028,.05],[.0026,.13],[0,.135]].map(([S,x])=>new _e(S,x)),d=new as(h,14),u=new Float32Array(d.attributes.position.count*3);for(let S=0;S<d.attributes.position.count;S++){let x=d.attributes.position.getY(S),w=x>.05?[1,.32,.05]:x>.004?[.75,.05,.03]:x>-.07?[.92,.9,.82]:[.1,.1,.1];u.set(w,S*3)}d.setAttribute("color",new Ze(u,3)),this.float=new We(d,Kn(new xt({vertexColors:!0,roughness:.35,emissive:16734740,emissiveIntensity:0}),"float-v1")),this.float.scale.setScalar(1.5),this.floatBase={value:0},this.float.material.onBeforeCompile=S=>{Vt(S),S.uniforms.uFloatBase=this.floatBase,S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFloatBase;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= smoothstep(0.07, 0.085, vW.y - uFloatBase);`)},this.float.material.customProgramCacheKey=()=>"float-v2",t.add(this.float);let f=new ri,g=new We(new Hn(1,14,8),Kn(new xt({color:14276300,roughness:.18,metalness:1}),"lure-v1"));g.scale.set(.012,.003,.022),g.position.set(.006,0,.012);let _=new We(new Ut(.004,.003,.03,8),Kn(new xt({color:8000784,roughness:.4,metalness:.3}),"lure-v2"));_.rotation.x=Math.PI/2,f.add(g,_),f.scale.setScalar(1.6),this.blade=g,this.lure=f,t.add(f);let p=new ri,m=new We(new Hn(.006,8,6),Kn(new xt({color:3811864,roughness:.8}),"fly-v1"));m.scale.set(.7,.7,1.6);let y=new We(new Ut(.004,.005,.024,6),Kn(new xt({color:16184298,roughness:.9,emissive:16777215,emissiveIntensity:.25}),"fly-v2"));y.position.y=.014,p.add(m,y),p.scale.setScalar(1.7),this.fly=p,t.add(p),this.bomb=new We(new Hn(.018,14,10),Kn(new xt({color:15266542,roughness:.08,metalness:0,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.08}),"bomb-v1")),this.bomb.scale.set(1,.8,1.4),t.add(this.bomb),this.floatSize=1,this.bombSize=1,this.bait="ver",this.mode="flotteur",this.setBait("ver"),this.shown=0,this.pose={pitch:.55,yaw:.1,roll:-.12,lift:0},this.target={pitch:.55,yaw:.1,roll:-.12,lift:0},this.bend=0,this.bendTarget=0,this.pull=new C(0,-1,0),this.tip=new C,this.crankAngle=0,this.shake=0,this.visible=!1,this.setModel("bambou","r2500"),this.setVisible(!1)}get terminal(){return{flotteur:this.float,leurre:this.lure,bombette:this.fly}[this.mode]||null}get reflectHidden(){return[this.line]}setModel(e,t){if(e!==this.rodId){this.rodId=e;let s=this.design=Jp(e),r=s.rings.length,o=Vr+1,a=new Float32Array(r*o*3),l=new Float32Array(r*o*3),c=new Float32Array(r*o*2);for(let p=0;p<r;p++)for(let m=0;m<o;m++)c[(p*o+m)*2]=m/Vr,c[(p*o+m)*2+1]=jp(s.rings[p].s);let h=[];for(let p=0;p<r-1;p++)for(let m=0;m<Vr;m++){let y=p*o+m,S=y+1,x=y+o,w=x+1;h.push(y,x,S,S,x,w)}let d=new Qe;d.setAttribute("position",new Ze(a,3).setUsage(_n)),d.setAttribute("normal",new Ze(l,3).setUsage(_n)),d.setAttribute("uv",new Ze(c,2)),d.setIndex(h),d.boundingSphere=new ui(new C(0,0,-1.5),4);let u=this.rod.geometry;this.rod.geometry=d,u.dispose();let f=Qp(s);this.rodMat.map=f.map,this.rodMat.roughnessMap=f.orm,this.rodMat.metalnessMap=f.orm,this.rodMat.clearcoatMap=f.orm,this.rodMat.needsUpdate=!0;let g=s.d.guides;this.frameMat.color.set(g.frame),this.frameMat.metalness=g.fm,this.frameMat.roughness=g.fr,this.insertMat.color.set(g.insert),this.insertMat.metalness=g.im,this.insertMat.roughness=g.ir,this.guideFrames.count=this.guideInserts.count=s.guides.length+1,this.points=Array.from({length:r},()=>new C),this.ups=Array.from({length:r},()=>new C),this.sides=Array.from({length:r},()=>new C),this.tangents=Array.from({length:r},()=>new C),this._rl.setDrawRange(0,s.guides.length+3);let _=1-.05/s.L;this.isoRi=s.rings.reduce((p,m,y)=>Math.abs(m.s-_)<Math.abs(s.rings[p].s-_)?y:p,0)}t&&t!==this.reelId&&(this.reelId=t,this.reel&&this.root.remove(this.reel.group),this.reel=this.reels[t]||(this.reels[t]=tm(t)),this.root.add(this.reel.group));let i=this.design;this.reel.group.position.set(0,-i.radiusAt(i.d.reelS)+4e-4,0)}setLineLook(e){if(!this.reel)return;this.reel.lineMesh.material.color.setRGB(.55+(.35-e)*.5,.66+(.35-e)*.35,.58+(.35-e)*.4)}setBait(e){this.bait=e;let t=this.mode;this.float.visible=t==="flotteur"&&this.visible,this.lure.visible=t==="leurre"&&this.visible,this.fly.visible=this.bomb.visible=t==="bombette"&&this.visible,this.iso.visible=t==="fond"}setRig(e){this.mode=e.mode,this.setBait(this.bait),this.floatSize=Math.cbrt(e.float/2),this.lure.scale.setScalar(1.6*[.8,1,1.25][e.spoon-1]),this.bombSize=Math.cbrt(e.bombette/10),this.lineMat.opacity=Math.min(.92,.62+(e.line-.14)*1.3),this.setModel(e.rod,e.reel),this.setLineLook(e.line)}setVisible(e){this.visible=e,this.root.visible=e,this.line.visible=e,this.setBait(this.bait)}_rest(){let e=this.camera,t=-.47,i=Math.tan(it.degToRad(e.fov)/2)*-t,s=i*e.aspect;return this.restPos.set(Math.min(.2,s*.45),-i*.56,t),this.restPos}updateRod(e,t){let i=this.pose,s=this.target,r=1-Math.exp(-e*(s.fast?22:9));i.pitch+=(s.pitch-i.pitch)*r,i.yaw+=(s.yaw-i.yaw)*r,i.roll+=(s.roll-i.roll)*r,i.lift+=(s.lift-i.lift)*(1-Math.exp(-e*7));let o=this.shake*(Math.random()-.5),a=this._rest();this.root.position.set(a.x,a.y-i.lift*.7,a.z+i.lift*.15),this.root.rotation.set(i.pitch+o*.03,i.yaw+o*.02,i.roll,"YXZ"),this.root.visible=this.visible&&i.lift<.95,this.debugView&&(this.root.position.fromArray(this.debugView.pos),this.root.rotation.set(...this.debugView.rot,"YXZ")),this.bend+=(this.bendTarget-this.bend)*(1-Math.exp(-e*10)),t&&(this.crankAngle+=e*14),this.bailT+=((this.bailOpen?1:0)-this.bailT)*(1-Math.exp(-e*16)),this.camera.updateMatrixWorld(!0),this._q.copy(this.root.getWorldQuaternion(this._q)).invert();let l=this._v.copy(this.pull).applyQuaternion(this._q).normalize(),c=new C(0,0,-1),h=this._w.set(0,-1,0).applyQuaternion(this._q),d=l.clone().addScaledVector(c,-l.dot(c)).multiplyScalar(this.bend);d.add(h.clone().addScaledVector(c,-h.dot(c)).multiplyScalar(.07));let u=d.length(),f=u>1e-5?d.divideScalar(u):new C(0,-1,0);u=Math.min(u,1.45);let g=new C().crossVectors(c,f).normalize(),_=this.design,p=_.L,m=_.rings,y=_.d.b0+.02,S=this.points,x=this.ups,w=this.sides,b=this.tangents,v=new C(0,0,_.d.reelS*p),M=this._q,I=new C(1,0,0),R=new C(0,1,0),L=0;for(let Q=0;Q<m.length;Q++){let ce=m[Q].s,we=(ce+L)/2,ae=we>y?Math.pow((we-y)/(1-y),1.7):0,Le=this.tipNod*it.smoothstep(we,.78,1);M.setFromAxisAngle(g,u*ae+Le),b[Q].copy(c).applyQuaternion(M),v.addScaledVector(b[Q],(ce-L)*p),S[Q].copy(v),x[Q].copy(R).applyQuaternion(M),w[Q].copy(I).applyQuaternion(M),L=ce}let F=Vr+1,B=this.rod.geometry.attributes.position,D=this.rod.geometry.attributes.normal,z=B.array,G=D.array;for(let Q=0;Q<m.length;Q++){let ce=m[Q].r,we=m[Q].k,ae=S[Q],Le=x[Q],je=w[Q],Te=b[Q];for(let Oe=0;Oe<F;Oe++){let st=Oe/Vr*Math.PI*2,qe=Math.cos(st),ct=Math.sin(st),pt=-Le.x*qe+je.x*ct,Xt=-Le.y*qe+je.y*ct,ut=-Le.z*qe+je.z*ct,kt=(Q*F+Oe)*3;z[kt]=ae.x+pt*ce,z[kt+1]=ae.y+Xt*ce,z[kt+2]=ae.z+ut*ce;let Dt=pt-Te.x*we,ti=Xt-Te.y*we,rt=ut-Te.z*we,Mt=Math.hypot(Dt,ti,rt)||1;G[kt]=Dt/Mt,G[kt+1]=ti/Mt,G[kt+2]=rt/Mt}}B.needsUpdate=!0,D.needsUpdate=!0;let W=this._m,O=this._sc,U=this.rodLinePos,V=_.guides,j=(Q,ce,we,ae)=>{let Le=S[ce],je=x[ce],Te=w[ce],Oe=b[ce];W.makeBasis(Te,je,O.copy(Oe).negate()),W.scale(O.set(we,we,we)),W.setPosition(Le.x+je.x*ae*we,Le.y+je.y*ae*we,Le.z+je.z*ae*we),this.guideFrames.setMatrixAt(Q,W),this.guideInserts.setMatrixAt(Q,W);let st=(2-ae)*we;U[(Q+1)*3]=Le.x-je.x*st,U[(Q+1)*3+1]=Le.y-je.y*st,U[(Q+1)*3+2]=Le.z-je.z*st};for(let Q=0;Q<V.length;Q++)j(Q,V[Q].ri,V[Q].R,0);if(j(V.length,m.length-1,_.tip.R,1.05),this.guideFrames.instanceMatrix.needsUpdate=!0,this.guideInserts.instanceMatrix.needsUpdate=!0,this.iso.visible){let Q=this.isoRi,ce=m[Q].r+.0021;this.iso.position.set(S[Q].x+x[Q].x*ce,S[Q].y+x[Q].y*ce,S[Q].z+x[Q].z*ce),W.makeBasis(w[Q],x[Q],O.copy(b[Q]).negate()),this.iso.quaternion.setFromRotationMatrix(W)}let se=this.reel;se.rotor.rotation.z=this.crankAngle*nb,se.spool.position.z=-.0105+Math.sin(this.crankAngle*.5)*.0032,se.crank.rotation.x=-this.crankAngle,se.bail.rotation.x=this.bailT*2.05,this.root.updateMatrixWorld(!0);let ge=this._w.copy(se.rollerLocal);se.bail.localToWorld(ge),this.bailT>.3&&se.spool.localToWorld(ge.set(0,.024,-.037)),this.root.worldToLocal(ge),U[0]=ge.x,U[1]=ge.y,U[2]=ge.z;let Y=V.length+1;return this.tip.set(U[Y*3],U[Y*3+1],U[Y*3+2]),U[(Y+1)*3]=this.tip.x,U[(Y+1)*3+1]=this.tip.y,U[(Y+1)*3+2]=this.tip.z,this._rl.attributes.position.needsUpdate=!0,this.tip.applyMatrix4(this.root.matrixWorld),this.tip}updateLine(e,t,i=null){let s=this.tip,r=this.linePos,o=this.lineMat.color;o.copy(Se.uFogSide.value).multiplyScalar(1.1),o.r+=Se.uSunCol.value.r*.012,o.g+=Se.uSunCol.value.g*.012,o.b+=Se.uSunCol.value.b*.012;let a=i||e,l=i?ra-6:ra;for(let c=0;c<l;c++){let h=c/(l-1),d=s.x+(a.x-s.x)*h,u=s.y+(a.y-s.y)*h,f=s.z+(a.z-s.z)*h;u-=t*4*h*(1-h),u<.004&&a.y>=-.01&&(u=.004),r[c*3]=d,r[c*3+1]=u,r[c*3+2]=f}if(i)for(let c=l;c<ra;c++){let h=(c-l+1)/(ra-l);r[c*3]=i.x+(e.x-i.x)*h,r[c*3+1]=i.y+(e.y-i.y)*h,r[c*3+2]=i.z+(e.z-i.z)*h}this.line.geometry.attributes.position.needsUpdate=!0,this.pull.set(r[3]-s.x,r[4]-s.y,r[5]-s.z),this.pull.lengthSq()<1e-8&&this.pull.set(0,-1,0)}};var ys=.84;function sb(n){let e=i=>{if(i<n.hump){let r=i/n.hump;return .1+.9*Math.pow(Math.sin(r*Math.PI/2),.72)}let s=(i-n.hump)/(ys-n.hump);return n.ped+(1-n.ped)*Math.pow(Math.cos(s*Math.PI/2),1.2)},t=i=>n.pike?.5+.5*Math.min(1,i/.34):1;return{hh:i=>n.h*e(i)*t(i),ww:i=>n.w*Math.pow(e(i),1.15)*(n.pike?.75+.25*Math.min(1,i/.3):1)}}function im(n){let e=[],t=[],i=[],s=(b,v,M,I,R,L)=>(e.push(b,v,M),t.push(I,R,L),e.length/3-1),{hh:r,ww:o}=sb(n),a=30,l=16,c=[];for(let b=0;b<=a;b++){let v=.012+(ys-.012)*Math.pow(b/a,1.05),M=.5-v,I=r(v),R=o(v),L=[];for(let F=0;F<l;F++){let B=F/l*Math.PI*2,D=Math.cos(B),z=Math.sin(B),G=z>0?1+(n.spiny?.08:0):.9;L.push(s(R*D,I*z*G,M,v,z,0))}c.push(L)}for(let b=0;b<a;b++)for(let v=0;v<l;v++){let M=c[b][v],I=c[b][(v+1)%l],R=c[b+1][v],L=c[b+1][(v+1)%l];i.push(M,R,I,I,R,L)}let h=s(0,-.005,.5,0,0,0);for(let b=0;b<l;b++)i.push(h,c[0][b],c[0][(b+1)%l]);let d=s(0,0,.5-ys-.004,ys,0,0);for(let b=0;b<l;b++)i.push(d,c[a][(b+1)%l],c[a][b]);let u=(b,v)=>{let M=b.length,I=b.map(L=>s(L[0],L[1],L[2],L[3],L[4]??0,1)),R=v.map(L=>s(L[0],L[1],L[2],L[3],L[4]??1,1));for(let L=0;L<M-1;L++)i.push(I[L],R[L],I[L+1],I[L+1],R[L],R[L+1])},f=b=>r(b)*(1+(n.spiny?.08:0)),g=(b,v,M,I,R=0)=>{let L=[],F=[];for(let D=0;D<=9;D++){let z=D/9,G=b+(v-b)*z,W=I(z)*M*(R&&D%2?.8:1);L.push([0,f(G)-.004,.5-G,G,0]),F.push([0,f(G)+W,.5-G-W*.35,G,1])}u(L,F)},_=(b,v,M)=>{let I=[],R=[];for(let L=0;L<=6;L++){let F=L/6,B=b+(v-b)*F,D=Math.sin(Math.min(1,F*1.6)*Math.PI*.5)*(1-F*.5)*M;I.push([0,-r(B)*.9+.004,.5-B,B,0]),R.push([0,-r(B)*.9-D,.5-B-D*.45,B,1])}u(R,I)},p=n.h;n.lota?(g(.3,.38,p*.45,b=>Math.sin(b*Math.PI)),g(.42,.82,p*.5,b=>Math.sin(Math.min(1,b*8)*Math.PI/2)*(1-.25*b))):n.spiny?(g(.27,.5,p*.55,b=>Math.sin(Math.min(1,b*2.2)*Math.PI/2)*(1-b*.55),1),g(.53,.7,p*.42,b=>Math.sin(Math.min(1,b*2)*Math.PI/2)*(1-b*.6))):n.pike?g(.66,.8,p*.75,b=>Math.sin(Math.min(1,b*1.7)*Math.PI/2)*(1-b*.5)):g(.36,.52,p*.62,b=>Math.sin(Math.min(1,b*2.5)*Math.PI/2)*(1-b*.6)),n.adipose&&g(.71,.77,p*.16,b=>Math.sin(b*Math.PI)),n.lota?_(.46,.82,p*.75):n.pike?_(.67,.8,p*.7):_(.58,.7,p*.45);{let b=[],v=[],I=r(ys)*.95,R=p*(n.pike?.95:1.05),L=n.pike?.015:n.round?.004:n.spiny?.05:.065;for(let F=0;F<=10;F++){let B=F/10,D=B*2-1;b.push([0,D*I,.5-ys+.01,ys,0]);let z=.5-ys-.17+L*Math.pow(1-Math.abs(D),1.4)-(n.pike||n.round?.035*(1-D*D):0);v.push([0,D*R,z,1,1])}u(b,v)}let m=(b,v,M,I,R,L,F)=>{for(let B of[-1,1]){let D=-r(b)*v,z=B*o(b)*M,G=[[z,D,.5-b,b,0],[z,D-.004,.5-b-F,b+F,0]],W=[[z+B*I,D+R,.5-b-L,b+L,1],[z+B*I*.7,D+R*.9,.5-b-F-L*.6,b+F+L*.6,1]];B>0?u(G,W):u(W,G)}};m(n.pike?.22:.21,.5,.85,p*.32,-p*.18,p*.4,.03),m(n.spiny?.3:n.pike?.55:.46,.85,.45,p*.15,-p*.28,p*.34,.03);let y=new Qe;y.setAttribute("position",new He(e,3)),y.setAttribute("aFish",new He(t,3)),y.setIndex(i),y.computeVertexNormals();let S=[y],x=n.pike?.12:.085;for(let b of[-1,1]){let v=new Hn(p*.085,10,8);v.deleteAttribute("uv");let M=v.attributes.normal,I=M.count,R=new Float32Array(I*3);for(let L=0;L<I;L++)R[L*3]=x,R[L*3+1]=M.getX(L)*b,R[L*3+2]=2;v.setAttribute("aFish",new Ze(R,3)),v.scale(.55,1,1),v.translate(b*o(x)*.86,r(x)*.28,.5-x),S.push(v)}if(n.barbel)for(let b of n.lota?[0]:[-1,1]){let v=new Ut(.0045,.0018,n.lota?.05:.04,5);v.deleteAttribute("uv"),v.rotateX(n.lota?.5:1.1),v.rotateZ(b*.5),v.translate(b*o(.03)*.5,-r(.03)*.75-.015,.49);let M=new Float32Array(v.attributes.position.count*3);for(let I=0;I<v.attributes.position.count;I++)M[I*3]=.02,M[I*3+1]=.6,M[I*3+2]=1;v.setAttribute("aFish",new Ze(M,3)),S.push(v)}let w=Br(S);return w.computeBoundingSphere(),w.boundingSphere.radius+=.2,w}var oa=new Map;function rb(n){let e=n.look,t={uSwim:{value:0},uAmp:{value:.4},uBend:{value:0},cBack:{value:new Ee(e.back)},cSide:{value:new Ee(e.side)},cBelly:{value:new Ee(e.belly)},cFin:{value:new Ee(e.fin)},uPattern:{value:e.pattern},uLamp:{value:0}},i=new xt({roughness:.32,metalness:e.metal,side:ai,transparent:!0,depthWrite:!0});return i.onBeforeCompile=s=>{Vt(s,{noFlip:!1}),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},i.customProgramCacheKey=()=>"fish-v3",i.userData.u=t,i}function nm(n){oa.has(n.id)||oa.set(n.id,im(n.look))}function Vc(n){oa.has(n.id)||oa.set(n.id,im(n.look));let e=new We(oa.get(n.id),rb(n));return e.renderOrder=3,e.castShadow=!0,e.userData.anim=e.material.userData.u,e}var Wc=64,aa=320,$c=class{constructor(e){this.scene=e;let t=new Ls,i=new Fi(2,2);i.rotateX(-Math.PI/2),t.setIndex(i.index),t.setAttribute("position",i.attributes.position),this.ringData=new Float32Array(Wc*4);for(let l=0;l<Wc;l++)this.ringData[l*4+2]=-999;this.ringAttr=new gn(this.ringData,4),this.ringAttr.setUsage(_n),t.setAttribute("aRing",this.ringAttr),t.instanceCount=Wc,this.ringNext=0;let s=new ft({uniforms:{uTime:Se.uTime,uFogSide:Se.uFogSide,uSunCol:Se.uSunCol,uFogSun:Se.uFogSun},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1});this.rings=new We(t,s),this.rings.frustumCulled=!1,this.rings.renderOrder=2,e.add(this.rings),this.drops=[];let r=new Float32Array(aa*3),o=new Float32Array(aa);for(let l=0;l<aa;l++)r[l*3+1]=-1e3,this.drops.push({x:0,y:-1e3,z:0,vx:0,vy:0,vz:0,t:0,life:0,s:1});let a=new Qe;a.setAttribute("position",new Ze(r,3).setUsage(_n)),a.setAttribute("aLife",new Ze(o,1).setUsage(_n)),a.boundingSphere=new ui(new C,1e6),this.dropMat=new ft({uniforms:{uFogSide:Se.uFogSide,uSunCol:Se.uSunCol,uScale:{value:1}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1}),this.dropMesh=new On(a,this.dropMat),this.dropMesh.frustumCulled=!1,this.dropMesh.renderOrder=3,e.add(this.dropMesh),this.dropNext=0}get hiddenInReflection(){return[this.rings,this.dropMesh]}ring(e,t,i=.5,s=0){let r=this.ringNext;this.ringNext=(this.ringNext+1)%Wc,this.ringData.set([e,t,Se.uTime.value+s,i],r*4),this.ringAttr.needsUpdate=!0}splash(e,t,i=12,s=1,r=.02){for(let o=0;o<i;o++){let a=this.drops[this.dropNext];this.dropNext=(this.dropNext+1)%aa;let l=Math.random()*Math.PI*2,c=Math.random(),h=(.4+Math.random()*1.1)*s;a.x=e+Math.cos(l)*.05*s,a.z=t+Math.sin(l)*.05*s,a.y=r,a.vx=Math.cos(l)*h*(1-c*.6),a.vz=Math.sin(l)*h*(1-c*.6),a.vy=(1.2+c*2.6)*Math.sqrt(s),a.t=0,a.life=.5+Math.random()*.6}}setPixelScale(e){this.dropMat.uniforms.uScale.value=e}update(e){let t=this.dropMesh.geometry.attributes.position,i=this.dropMesh.geometry.attributes.aLife,s=!1;for(let r=0;r<aa;r++){let o=this.drops[r];o.y<-100||(o.t+=e,o.vy-=9.8*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,(o.y<0||o.t>o.life)&&(o.y=-1e3),t.setXYZ(r,o.x,o.y,o.z),i.setX(r,o.y<-100?0:1-o.t/o.life),s=!0)}s&&(t.needsUpdate=!0,i.needsUpdate=!0)}};var Zu=.55,sm=n=>Math.atan2(Math.sin(n),Math.cos(n)),qc=class{constructor({scene:e,camera:t,player:i,field:s,audio:r,progress:o,sky:a}){Object.assign(this,{scene:e,camera:t,player:i,field:s,audio:r,progress:o,sky:a}),this.tackle=new Gc(t,e),this.fx=new $c(e),this.state="off",this.listeners=[],this.term=new C,this.termVel=new C,this.termPrev=new C,this.flight=null,this.plan=null,this.scare=0,this.fight=null,this.fish=null,this.fishMesh=null,this.rises=[],this.riseClock=3,this.leanMouse=0,this.leanKeys=0,this.lean=0,this.holding=!1,this.chargeT=0,this.power=0,this.reelT=0,this.stateT=0,this.time=0,this.exposure=1,this.tuto=null,this.lastCast=null,this.result=null,this.zoom=0,this.stats={reelGain:0,counterT:0,high:!1,relaxed:!1,lureT:0},this.sinkT=0,this.setRig(o.d.rig,!1),i.lookHook=l=>this._lookHook(l),this._v=new C}on(e){this.listeners.push(e)}emit(e,t){for(let i of this.listeners)i(e,t)}get rod(){return Xn[this.rodId]}get bait(){return Hp[this.baitId]}get busy(){return!["off","ready"].includes(this.state)}setRig(e,t=!0,i=!1){if(this.busy&&this.gear&&!i)return!1;let s=this.progress.setRig(e,t),r=this.baitId;return this.rig=s,this.gear=Gr(s,{vifs:this.progress.d.vifs}),this.rodId=s.rod,this.baitId=$u(s),this.tackle.setBait(this.baitId),this.tackle.setRig(s),r!==void 0&&r!==this.baitId&&this.emit("bait",this.baitId),this.emit("gear"),!0}useStarterRig(){return this.busy?!1:(this.progress.setOff([],!1),this.setRig({...Oi,rod:this.progress.has("rod",this.rig.rod)?this.rig.rod:"bambou"}))}selectSetup(e){if(this.busy)return!1;let t=this.progress.selectSetup(e);return this.state==="ready"&&this.progress.setup.off.includes("rod")&&(this._set("off"),this.emit("rod",!1)),this.setRig(t,!0),!0}notReady(){let e=this.progress.missing();if(!e.length)return null;if(e.includes("rod"))return{text:"Ce porte-canne est vide : monte une canne dans l'atelier",html:`Ce porte-canne est vide : monte une canne dans l'atelier ${Re("bag")}`};let t=Hr(e.map(i=>Zn(i,this.rig.mode)));return{text:`Canne pas pr\xEAte : il manque ${t}`,html:`Canne pas pr\xEAte : il manque ${t}. Finis le montage dans l'atelier ${Re("bag")}`}}refreshGear(){this.gear=Gr(this.rig,{vifs:this.progress.d.vifs})}_set(e){this.state=e,this.stateT=0,this.player.frozen=!["off","ready"].includes(e),this.player.leftIsAction=e!=="off",this.emit("state",e)}_lookHook(e){return this.state!=="fight"?!1:(this.leanMouse=it.clamp(this.leanMouse+e*.0045,-1,1),!0)}toggleRod(){if(this.state==="off"){if(this.progress.setup.off.includes("rod")){this.emit("toast",{...this.notReady(),kind:"warn",dur:3.5});return}this.tackle.setVisible(!0),this.tackle.pose.lift=1,this.term.copy(this.tackle.tip),this.termPrev.copy(this.term),this._set("ready"),this.emit("rod",!0);return}if(this.state==="ready"){this._set("off"),this.emit("rod",!1);return}this.emit("toast",{text:"Ram\xE8ne d'abord ta ligne",html:`Ram\xE8ne d'abord ta ligne ${Re("reel")}`,kind:"info"})}press(){this.holding=!0;let e=this.state;if(e==="off"){this.emit("toast",{text:"Sors d'abord ta canne",html:`Sors d'abord ta canne ${Re("rod")}`,kind:"info"});return}if(e==="ready"){let t=this.notReady();if(t){this.emit("toast",{...t,kind:"warn",dur:4});return}if(this.baitId==="alevin"&&this.progress.d.vifs<=0){this.emit("toast",{text:"Ton seau \xE0 vifs est vide ! Garde de petits gardons ou de petites perches, ou change de montage dans l'atelier.",kind:"warn",dur:4});return}this.chargeT=0,this.power=0,this._set("charging"),this.emit("charge");return}if(e==="waiting"){if(this.plan&&this.plan.phase==="take"){this._hook();return}if(this.plan&&this.plan.phase==="run"){this._early("Trop t\xF4t ! Le brochet n'avait pas encore aval\xE9 le vif. Attends que le flotteur plonge.");return}if(this.plan){this._early();return}if(this.baitId!=="cuillere"&&this.stateT<.5)return;this.tackle.target.pitch=1.05,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},120)}}release(){this.holding=!1,this.state==="charging"&&this._cast()}reelIn(){if(this.state==="caught"){this.decide(!1);return}this.state==="waiting"&&(this.plan=null,this._set("retrieve"))}_cast(){let e=this.power;if(e<.06||this.chargeT<.18){this._set("ready");return}let t=this.player.yaw,i=this.player.pitch,s=this.gear;if(s.overload&&e>.8&&!this.tuto){this.audio.whoosh(e),this.audio.snap(),this.baitId==="alevin"&&this.progress.useVif(),this.tackle.target.pitch=.2,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},200),this._set("ready"),this.emit("snapoff"),this.emit("toast",{text:`Crac ! ${Ot(s.castW)} g, c'est trop lourd pour ta canne (${s.rod.cw[0]} \xE0 ${s.rod.cw[1]} g) : le montage est parti. All\xE8ge-le dans l'atelier, ou lance plus doucement.`,kind:"warn",dur:5});return}let r=s.castDist,o=(4+e*r)*it.clamp(1+i*.7,.55,1.25),a=(Math.random()-.5)*.06*o,l=-Math.sin(t),c=-Math.cos(t),h=new C(this.player.pos.x+l*o+c*a,0,this.player.pos.z+c*o-l*a),d=this.field.sample(h.x,h.z);h.y=Math.max(0,d);let u=this.tackle.tip.clone();this.flight={from:u,to:h,t:0,T:.55+o*.028,H:1.2+o*.16,power:e,dist:o},this.tackle.target.pitch=.2,this.tackle.target.fast=!0,this.audio.whoosh(e),this._set("flying")}_land(){let e=this.flight;this.term.copy(e.to);let t=-this.field.sample(e.to.x,e.to.z),i=this._nearRise(e.to),s={ok:t>=.35,dist:e.dist,depth:t,nearRise:i,pos:e.to.clone(),power:e.power};if(this.lastCast=s,t<0)s.reason="land",this.emit("toast",{text:"Rat\xE9 : ton lancer a fini sur la berge. Vise l'eau !",kind:"warn"}),this._set("retrieve");else if(t<.35)s.reason="shallow",this.audio.plop(.15,e.dist),this.fx.ring(e.to.x,e.to.z,.25),this.emit("toast",{text:"Pas assez d'eau ici : lance plus loin, l\xE0 o\xF9 c'est profond.",kind:"warn"}),this._set("retrieve");else if(this.audio.plop(this.gear.fond?.45:this.baitId==="cuillere"?.35:this.baitId==="mouche"?.05:.22,e.dist),this.fx.ring(e.to.x,e.to.z,this.baitId==="mouche"?.15:.32),this.baitId!=="mouche"&&this.fx.splash(e.to.x,e.to.z,6,.4),this.plan=null,this.reelT=0,this.sinkT=0,this._set("waiting"),this.tackle.target.fast=!1,this.gear.fond&&(this.term.y=-t+.04,this.tuto||this.emit("toast",{text:`Sonde : ${Ot(t)} m d'eau \xB7 plomb pos\xE9 au fond. Surveille le scion !`,kind:"info",dur:3.2})),this.gear.float&&!this.tuto){let r=this.rig,o=r.depth>=t-.05,a=this.gear.balance.state==="sous"?" \xB7 flotteur couch\xE9 : ajoute du plomb":"";this.emit("toast",{text:`Sonde : ${Ot(t)} m d'eau \xB7 app\xE2t \xE0 ${Ot(Math.min(r.depth,t))} m${o?", pos\xE9 sur le fond":""}${a}`,kind:a?"warn":"info",dur:a?4.2:3.2})}this.emit("cast",s)}_nearRise(e,t=25){let i=this.time;return this.rises.some(s=>i-s.t<t&&Math.hypot(s.x-e.x,s.z-e.z)<7)}_plan(e){let t=Math.max(0,-this.field.sample(this.term.x,this.term.z)),i,s;if(e)i=ku[e.sp],s={sp:i,kg:e.kg,cm:Math.cbrt(100*e.kg*1e3/i.K)};else{let c=Ou(this.baitId,t,this.sky.dir.y,this._nearRise(this.term),this._mod(t));if(i=Gp(c,Math.random()),!i)return null;let h=this.baitId==="alevin"?Math.pow(Math.random(),.6):Math.random();s={sp:i,...Vp(i,h,Math.random())}}let o=(this.gear.float||this.gear.fond)&&this.baitId!=="alevin"?e?e.nibbles:i.nibbles[0]+Math.floor(Math.random()*(i.nibbles[1]-i.nibbles[0]+1)):0,a=this.gear.balance,l=i.window*(this.baitId==="mouche"?.85:1)*(a?a.window:1);return this.gear.fond&&(l=i.window*(.85+.25*this.gear.tipSens)),this.baitId==="alevin"&&(l=2.4),{fish:s,nibbles:o,phase:"gap",t:e?e.delay:.3+Math.random()*.6,window:e?e.window:l,forced:!!e}}_mod(e){let t=this.gear;return i=>Yp(t,i,e)}_biteRate(){let e=this.baitId,t=Math.max(0,-this.field.sample(this.term.x,this.term.z)),i=this._nearRise(this.term);if(this.gear.balance&&this.gear.balance.state==="coule")return 0;let s=Ou(e,t,this.sky.dir.y,i,this._mod(t)).reduce((a,l)=>a+l,0),o=({ver:1/11,asticot:1/10,mais:1/12,bouillette:1/15,cuillere:1/8,alevin:1/10}[e]||1/13)*Bu(this.sky.dir.y)*it.clamp(s,.15,1.4);return i&&(o*=e==="mouche"?2.6:1.7),this.scare>0&&(o*=.12),o}_early(e){this.plan=null,this.scare=5,this.audio.chime("fail"),this.emit("early"),this.emit("toast",{text:e||"Trop t\xF4t ! Le poisson a eu peur. Attends que le bouchon s'enfonce.",kind:"warn",dur:e?3.6:2.6})}_hook(){let e=this.plan.fish,t=this.plan.forced;this.plan=null;let i=Math.max(4,Math.hypot(this.term.x-this.player.pos.x,this.term.z-this.player.pos.z)),s=this.gear,r;if(t&&this.tuto)r=this.tuto.fightOpts||{};else{let a=e.sp.id==="brochet"&&!s.steel?Math.max(.35,.75-(s.rig.line-.14)*1.5):0;r={cut:Math.random()<a,unhookRisk:Zp(s,e.sp)}}let o={line:s.strength*.75,reel:s.reel.speed,spool:Math.max(30,s.capacity*.55),slip:s.slip};this.fight=new Oc(e,o,i,Math.random,r),this.fish=e,this.fishBaseYaw=Math.atan2(this.term.x-this.player.pos.x,this.term.z-this.player.pos.z),this.fishPos=this.term.clone(),this.fishPos.y=-.4,this.fishHeading=this.fishBaseYaw,this.fishMesh&&this._dropFish(),this.fishMesh=Vc(e.sp),this.fishMesh.scale.setScalar(e.cm/100),this.scene.add(this.fishMesh),this.leanMouse=0,this.stats={reelGain:0,counterT:0,high:!1,relaxed:!1,lureT:this.stats.lureT},this.tackle.target.pitch=1.25,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},150),this.fx.splash(this.term.x,this.term.z,10,.6),this.fx.ring(this.term.x,this.term.z,.5),this.audio.plop(.5,i),this._set("fight"),this.emit("hook",e)}_dropFish(){this.fishMesh&&(this.fishMesh.parent&&this.fishMesh.parent.remove(this.fishMesh),this.fishMesh.material.dispose(),this.fishMesh=null)}decide(e){if(this.state!=="caught"||this.decided)return;this.decided=!0;let t=this.progress.addCatch(this.fish,e,{bait:this.baitId,mode:this.rig.mode,sunY:this.sky.dir.y});this.refreshGear(),this.result={keep:e,...t},this.audio.chime(t.levelUp?"level":"step"),this.emit("decided",{fish:this.fish,...this.result}),this.releaseAnim={t:0,keep:e}}preview(e){let t=this.progress.d.journal[e.sp.id];return{newSpecies:!t||t.n===0,record:!!t&&t.n>0&&e.kg>t.kg}}_updateRises(e){let t=this.time;this.rises=this.rises.filter(c=>t-c.t<30),this.riseClock-=e;let i=this.tuto&&this.tuto.riseAt;if(this.riseClock>0)return;if(i){this._rise(i.x+(Math.random()-.5)*1.5,i.z+(Math.random()-.5)*1.5),this.riseClock=3.5+Math.random()*1.5;return}let s=Bu(this.sky.dir.y);this.riseClock=(5+Math.random()*10)/s;let r=this.player.yaw+(Math.random()-.5)*2.4,o=9+Math.random()*32,a=this.player.pos.x-Math.sin(r)*o,l=this.player.pos.z-Math.cos(r)*o;this.field.sample(a,l)>-1||this._rise(a,l)}_rise(e,t){this.rises.push({x:e,z:t,t:this.time}),this.fx.ring(e,t,.38),this.fx.ring(e,t,.22,.25),this.fx.splash(e,t,4,.3);let i=Math.hypot(e-this.player.pos.x,t-this.player.pos.z);i<45&&this.audio.plop(.12,i),this.emit("rise",{x:e,z:t})}update(e){this.time+=e,this.stateT+=e,this.scare=Math.max(0,this.scare-e),this._updateRises(e),this.fx.update(e);let t=this.tackle,i=this.player,s=this.state,r=t.target,o=this.leanKeys;this.leanMouse*=Math.exp(-e*.5),this.lean=it.clamp(this.leanMouse+o,-1,1),r.lift=s==="off"?1:s==="caught"?.55:0,r.roll=-.12,r.yaw=.02;let a=!1;if(s==="ready"&&(r.pitch=.5+Math.sin(this.time*1.3)*.015,t.bendTarget=.04),s==="charging"){this.chargeT+=e;let u=this.chargeT/.85%2;this.power=u<1?u:2-u,r.pitch=1.45+this.power*.2,t.bendTarget=.05}(s==="flying"||s==="retrieve")&&(this.stateT>.25&&(r.pitch=.45),t.bendTarget=s==="retrieve"?.12:.02),s==="waiting"&&(this.gear.fond?(r.pitch=this.holding?.22:.3,r.yaw=.05,t.bendTarget=.1):(r.pitch=this.holding&&this.baitId==="cuillere"?.35:.48,t.bendTarget=this.plan&&this.plan.phase==="take"?.35:.05));let l=0;if(s==="waiting"&&this.gear.fond&&!this.holding){let u=this.gear.tipSens,f=this.plan;l=.012*u*Math.sin(this.time*1.7)*(.6+.4*Math.sin(this.time*.37)),f&&f.phase==="nibble"&&(l+=.1*u*Math.sin((.35-f.t)/.35*Math.PI)),f&&f.phase==="take"&&(l+=.3*u*Math.min(1,(f.window-f.t)/.3)*(.85+.15*Math.sin(this.time*14)))}if(t.tipNod+=(l-t.tipNod)*(1-Math.exp(-e*18)),s==="fight"){let u=this.fight;r.pitch=.62,r.yaw=-.02+this.lean*.5,r.roll=-.12+this.lean*.25,t.bendTarget=.12+u.tension*1.2,t.shake=Math.max(0,u.tension-.82)*.8+(u.slipping?.15:0)}else t.shake=0;if(s==="landing"&&(r.pitch=1,t.bendTarget=.5),t.bailOpen=s==="charging"||s==="flying"&&this.stateT<this.flight.T-.05,s==="off"&&t.pose.lift>.97&&t.visible&&t.setVisible(!1),s==="flying"){let u=this.flight;u.t+=e;let f=Math.min(1,u.t/u.T);this.term.lerpVectors(u.from,u.to,f),this.term.y+=u.H*4*f*(1-f),f>=1&&this._land()}else if(s==="waiting")this._updateWaiting(e),a=this.holding&&!this.plan;else if(s==="retrieve"){let u=i.pos.x-this.term.x,f=i.pos.z-this.term.z,g=Math.hypot(u,f),_=7*e;this.term.x+=u/g*Math.min(_,g),this.term.z+=f/g*Math.min(_,g),this.term.y=Math.max(0,this.field.sample(this.term.x,this.term.z))+.01,a=!0,g<2.6&&(this.termPrev.copy(this.term),this._set("ready"),this.emit("retrieved"))}else s==="fight"?a=this._updateFight(e):s==="landing"?this._updateLanding(e):s==="caught"&&this._updateCaught(e);let c=(s==="landing"||s==="caught")&&this.fishMesh?this.fishMesh.userData.anim.uLamp:null;this._lampU&&this._lampU!==c&&(this._lampU.value=0),c&&(c.value=.4*it.smoothstep(-this.sky.dir.y,-.03,.1)),this._lampU=c,this.audio.reel(a?s==="retrieve"?1:.6:0),this.audio.drag(s==="fight"&&this.fight&&this.fight.slipping,1),i.camera.updateMatrixWorld(!0);let h=t.updateRod(e,a);["off","ready","charging"].includes(this.state)&&this._hang(e,h),this._drawLine(),this._placeTerminal(e);let d=["waiting","fight","charging","flying"].includes(this.state)?1:0;this.zoom+=(d-this.zoom)*(1-Math.exp(-e*2))}_hang(e,t){let i=this.term,s=this.termPrev,r=(i.x-s.x)*.98,o=(i.y-s.y)*.98,a=(i.z-s.z)*.98;s.copy(i),i.x+=r,i.y+=o-9.8*e*e,i.z+=a;let l=this._v.subVectors(i,t),c=l.length();c>3?(i.copy(t),i.y-=Zu,s.copy(i)):c>Zu&&i.copy(t).addScaledVector(l,Zu/c),this.termVel.subVectors(i,s).divideScalar(Math.max(e,.001))}_updateWaiting(e){let t=this.player,i=this.baitId,s=-this.field.sample(this.term.x,this.term.z),r=this.plan,o=this.holding&&!r,a=this.gear.balance;if(a&&a.state==="coule"&&!o){let c=this.sinkT;this.sinkT+=e,c<1.6&&this.sinkT>=1.6&&(this.emit("toast",{text:"Ton flotteur a coul\xE9 : trop de plomb pour lui ! Ram\xE8ne ta ligne et all\xE8ge la plomb\xE9e dans l'atelier de montage.",kind:"warn",dur:5}),this.emit("sunk"))}if(i==="alevin"&&!o&&(!r||r.phase==="gap")&&(this.term.x+=Math.sin(this.time*.7)*Math.sin(this.time*1.9)*e*.12,this.term.z+=Math.cos(this.time*.53)*Math.sin(this.time*1.3)*e*.12),o){let c=t.pos.x-this.term.x,h=t.pos.z-this.term.z,d=Math.hypot(c,h),u=(i==="cuillere"?1.2:1.5)*e;if(this.term.x+=c/d*u,this.term.z+=h/d*u,this.reelT+=e,i==="cuillere"&&(this.stats.lureT+=e),d<2.6||s<.2){this.termPrev.copy(this.term),this._set("ready"),this.emit("retrieved");return}}else this.reelT=0;if(this.gear.fond&&(this.term.y=-Math.max(0,s)+.04),i==="cuillere"){let c=-Math.min(Math.max(.3,s-.3),2.5),h=o?-.45:c;this.term.y+=(h-this.term.y)*(1-Math.exp(-e*(o?1.5:.45)))}let l=this.tuto&&this.tuto.forcedBite;if(!r){let c=i==="cuillere"?this.reelT>.6:!o&&this.stateT>(this.gear.fond?1.6:1.2);l&&this.stateT>.5&&!o?this.plan=this._plan(l):!l&&c&&Math.random()<this._biteRate()*e&&(this.plan=this._plan(null));return}if(r.t-=e,r.phase==="gap"&&r.t<=0&&i==="alevin"&&!r.ran){r.ran=!0,r.phase="run",r.t=1.8+Math.random()*1.2;let c=Math.random()*Math.PI*2;r.dir={x:Math.cos(c),z:Math.sin(c)},this.progress.useVif(),this.refreshGear(),this.audio.tick(),this.fx.ring(this.term.x,this.term.z,.3),this.emit("run"),this.emit("toast",{text:"Le flotteur part sur le c\xF4t\xE9\u2026 Un carnassier a pris le vif. Attends qu'il plonge !",kind:"info",dur:r.t});return}if(r.phase==="run"){if(this.term.x+=r.dir.x*e*.5,this.term.z+=r.dir.z*e*.5,r.t>0)return;r.t=0,r.phase="gap"}if(r.phase==="gap"&&r.t<=0)if(r.nibbles>0)r.phase="nibble",r.t=.35,r.nibbles--,this.gear.fond?this.audio.bell(.35):(this.audio.tick(),this.fx.ring(this.term.x,this.term.z,.12)),this.emit("nibble");else{r.phase="take",r.t=r.window,this.audio.chime("bite"),i==="mouche"?(this.fx.ring(this.term.x,this.term.z,.4),this.fx.splash(this.term.x,this.term.z,8,.45),this.audio.plop(.3,12)):this.gear.float?(this.fx.ring(this.term.x,this.term.z,.3),this.audio.plop(.15,12)):this.gear.fond?(this.audio.bell(1),r.fish.sp.fight>.9&&this.audio.tick()):this.audio.tick(),this.emit("bite",r.fish);let c=this.gear.fond&&(r.fish.sp.id==="carpe"||r.fish.sp.id==="reine"),h=i==="cuillere"?"\xC7a tape ! Ferre !":c?"D\xE9part ! Le scion plonge : ferre !":this.gear.fond?"Le scion plonge ! Ferre !":"Touche ! Ferre !";this.emit("toast",{text:h,kind:"bite",dur:r.window})}else r.phase==="nibble"&&r.t<=0?(r.phase="gap",r.t=.7+Math.random()*1.1):r.phase==="take"&&r.t<=0&&(this.plan=null,this.scare=2,this.emit("late"),this.emit("toast",{text:"Trop tard : il a recrach\xE9 l'app\xE2t. Ferre d\xE8s que \xE7a mord !",kind:"warn"}))}_updateFight(e){let t=this.fight,i=this.player,s=this.holding,r=t.D;t.step(e,{reel:s,lean:this.lean}),s&&t.D<r&&(this.stats.reelGain+=r-t.D),t.counter>.4&&(this.stats.counterT+=e),t.tension>.82&&(this.stats.high=!0),this.stats.high&&t.tension<.6&&(this.stats.relaxed=!0);for(let p of t.events)p==="jump"&&(this.fx.splash(this.fishPos.x,this.fishPos.z,14,.9),this.fx.ring(this.fishPos.x,this.fishPos.z,.6),this.audio.plop(.7,t.D),this.emit("jump")),p==="splash"&&(this.fx.splash(this.fishPos.x,this.fishPos.z,16,1),this.fx.ring(this.fishPos.x,this.fishPos.z,.7),this.audio.plop(.9,t.D)),(p==="nearbreak"||p==="nearslack"||p==="nearsnag")&&this.emit("near",p);let o=this.fishBaseYaw+t.side*.55*Math.min(1,10/Math.max(t.D,4)),a=i.pos.x+Math.sin(o)*t.D,l=i.pos.z+Math.cos(o)*t.D,c;if(t.jumpT>0){let p=1-t.jumpT;c=Math.sin(Math.PI*p)*(.45+.25*Math.cbrt(t.kg))}else c=-it.lerp(.25,1.3,t.stam)*it.smoothstep(t.D,3,9)-.15,c=Math.max(c,Math.min(-.15,this.field.sample(a,l)+.3));let h=(a-this.fishPos.x)/Math.max(e,.001),d=(l-this.fishPos.z)/Math.max(e,.001);Math.hypot(h,d)>.25&&(this.fishHeading+=sm(Math.atan2(h,d)-this.fishHeading)*(1-Math.exp(-e*4))),this.fishPos.set(a,c,l);let u=this.fishMesh,f=u.userData.anim;u.position.copy(this.fishPos),u.rotation.set(t.jumpT>0?-Math.cos(Math.PI*(1-t.jumpT))*.9:0,this.fishHeading,t.jumpT>0?.5:0,"YXZ"),f.uSwim.value+=e*(t.mode==="rush"?16:t.jumpT>0?20:8),f.uAmp.value=t.mode==="rush"||t.jumpT>0?1:.55,f.uBend.value=t.jumpT>0?Math.sin(this.time*18)*.6:0;let g=Math.atan2(-(a-i.pos.x),-(l-i.pos.z));i.yaw+=sm(g-i.yaw)*(1-Math.exp(-e*1.4));let _=Math.max(-.32,-Math.atan2(i.camera.position.y-.2,Math.max(t.D,2))+.04);if(i.pitch+=(_-i.pitch)*(1-Math.exp(-e*.8)),t.result)if(t.result==="landed")this._set("landing"),this.landT=0,this.landFrom=this.camera.worldToLocal(u.position.clone()),this.camera.add(u),u.position.copy(this.landFrom),this.fx.splash(a,l,18,1),this.fx.ring(a,l,.6),this.audio.plop(.8,4);else{let p=this.fish;this.audio.snap(),this.audio.chime("fail"),this.emit("toast",{text:t.reason,kind:"warn",dur:4.5}),this.emit("lost",{result:t.result,fish:p}),this._dropFish(),this.fight=null,t.result==="unhook"?(this.term.set(a,0,l),this._set("retrieve")):(this._set("ready"),this.term.copy(this.tackle.tip),this.termPrev.copy(this.term))}return s&&!t.slack}_holdPos(){let e=this._hold||(this._hold=new C),t=window.innerWidth||960,i=window.innerHeight||540,s=Math.tan(it.degToRad(this.camera.fov)/2),r=s*t/i,o=this.fish?this.fish.cm/100:.3,a=t<=700&&i>t,l=t>i&&i<560&&document.body.classList.contains("touch"),c=a?0:l?Math.min(300,t*.42)+24:Math.min(360,t*.45),h=a?Math.min(360,i*.45):0,d=(t-c)/t,u=(i-h)/i,f=Math.max(.55,o/(2*.78*r*d),o*.3/(2*.7*s*u)),g=(t-c)/2/t*2-1,_=1-(i-h)/2/i*2;return e.set(g*f*r,_*f*s-.06,-f),e}_updateLanding(e){this.landT+=e/1.1;let t=Math.min(1,this.landT),i=this.fishMesh,s=t*t*(3-2*t);i.position.lerpVectors(this.landFrom,this._holdPos(),s),i.position.y+=Math.sin(Math.PI*t)*.5,i.rotation.set(0,Math.PI/2,.2*(1-s));let r=i.userData.anim;r.uSwim.value+=e*18,r.uAmp.value=1,t>=1&&(this.fight=null,this.decided=!1,this.result=null,this._set("caught"),this.audio.chime("catch"),this.emit("landed",{fish:this.fish,...this.preview(this.fish)}))}_updateCaught(e){let t=this.fishMesh;if(this.player.pitch+=(-.06-this.player.pitch)*(1-Math.exp(-e*2)),!t)return;let i=t.userData.anim,s=Math.max(0,Math.sin(this.time*.9))**8;if(i.uSwim.value+=e*(6+s*20),i.uAmp.value=.15+s*.9,i.uBend.value=Math.sin(this.time*.7)*.15,!this.releaseAnim){let o=this._holdPos();t.position.set(o.x,o.y+Math.sin(this.time*1.4)*.01,o.z),t.rotation.set(.05,Math.PI/2+Math.sin(this.time*.6)*.15,.08);return}let r=this.releaseAnim;if(r.t+=e,r.keep?(t.position.y-=e*1.4,t.rotation.z+=e*1.5):(t.position.z-=e*1.6,t.position.y-=e*1.1,i.uAmp.value=1),r.t>.7){if(!r.keep){let o=this.camera.localToWorld(t.position.clone()),a=this._v.set(-Math.sin(this.player.yaw),0,-Math.cos(this.player.yaw)),l=this.player.pos.x+a.x*2.5,c=this.player.pos.z+a.z*2.5;this.fx.splash(l,c,12,.7),this.fx.ring(l,c,.5),this.audio.plop(.5,3)}this._dropFish(),this.releaseAnim=null,this.fish=null,this._set("ready"),this.term.copy(this.tackle.tip),this.termPrev.copy(this.term)}}_drawLine(){let e=this.tackle,t=this.state,i=this.term,s=e.tip;if(t==="fight"||t==="landing"){let o=t==="fight"?this.fishPos:this.fishMesh.getWorldPosition(this._v),a=this.fight,l=a?a.slack:0;if(o.y<0&&t==="fight"){let c=Math.hypot(o.x-s.x,o.z-s.z),h=Math.min(.35,-o.y*.9/Math.max(c,1)),d=new C(o.x+(s.x-o.x)*h,.004,o.z+(s.z-o.z)*h);e.updateLine(o,l>0?Math.min(2.2,.3+l*.8):.02,d)}else e.updateLine(o,0,null);return}if((t==="waiting"||t==="retrieve")&&(this.baitId==="cuillere"||this.gear.fond)&&i.y<-.05){let o=Math.hypot(i.x-s.x,i.z-s.z),a=Math.min(.5,-i.y*1.2/Math.max(o,1)),l=new C(i.x+(s.x-i.x)*a,.004,i.z+(s.z-i.z)*a);e.updateLine(i,this.gear.fond?.01:.05,l);return}let r=0;t==="waiting"&&(r=Math.hypot(i.x-s.x,i.z-s.z)*(this.holding?.02:.09)),t==="flying"&&(r=.3),e.updateLine(this.state==="caught"?s:i,r,null)}_placeTerminal(e){let t=this.tackle,i=this.state,s=this.term,r=i==="fight"||i==="landing"||i==="caught"||i==="off";if(t.float.visible=t.lure.visible=t.fly.visible=t.bomb.visible=!1,r||!t.visible)return;let o=t.terminal;if(!o)return;o.visible=!0,o.position.copy(s),o.rotation.set(0,0,0);let a=this.camera.position.distanceTo(s),l=Math.min(3.6,1+Math.max(0,a-4)*.1);if(o===t.float){let c=s.y,h=t.floatSize;if(o.scale.setScalar(1.5*l*h),i==="waiting"){let d=l*h,u=this.gear.balance||{state:"moyen",nibble:.7},f={parfait:-.042,moyen:-.006,sous:.004,coule:0}[u.state];c=(.008*Math.sin(this.time*1.7)+f)*d;let g=u.state==="sous"?1.3:0,_=this.plan;if(_&&_.phase==="nibble"&&(c-=.035*d*u.nibble*Math.sin((.35-_.t)/.35*Math.PI)),_&&_.phase==="run"&&(c-=.03*d,g=Math.max(g*.5,.35+Math.sin(this.time*9)*.08)),_&&_.phase==="take"){let p=Math.min(1,(_.window-_.t)/(u.state==="sous"?.6:.25));c-=.22*d*p,g*=1-p,s.x+=Math.sin(this.time*3)*e*.15}u.state==="coule"&&(c=-Math.min(.6,this.sinkT*.22)*d-.04*d),o.rotation.z=Math.sin(this.time*1.1)*.06+g,o.position.y=c}else i!=="flying"&&(o.rotation.z=it.clamp(this.termVel.x*.2,-.6,.6));t.floatBase.value=o.position.y,o.material.emissiveIntensity=.55/Math.max(this.exposure,.2)}else if(o===t.lure)t.blade.rotation.z+=e*(i==="waiting"&&this.holding?30:i==="flying"?20:2),o.rotation.y=this.player.yaw;else if(o===t.fly){o.scale.setScalar(1.7*l),i==="waiting"&&(o.position.y=this.plan&&this.plan.phase==="take"?-.08:.004),o.children[1].material.emissiveIntensity=.3/Math.max(this.exposure,.2);let c=t.bomb;c.visible=!0;let h=this.player.pos,d=h.x-s.x,u=h.z-s.z,f=Math.max(.01,Math.hypot(d,u)),g=i==="flying"?.25:Math.min(1.5,f*.4);c.position.set(s.x+d/f*g,i==="flying"?s.y+.05:.002,s.z+u/f*g),c.scale.setScalar(l*t.bombSize)}}};var Pt=n=>document.getElementById(n),En=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function ob(n){let e=n.state,t=n.baitId,i=n.gear&&n.gear.fond,s=n.plan,r=e==="waiting"&&!!s&&s.phase==="take",o={text:"",touchText:"",ctl:[],act:null,reel:null,hot:r};return e==="off"?(o.ctl=[["rod","Sortir la canne"],["bag","Montage"],["journal","Carnet"]],o.touchText="Touche <b>Canne</b> pour p\xEAcher"):e==="ready"?(o.ctl=[["action","Lancer","maintenir"],["rod","Ranger la canne"],["bag","Montage"]],o.touchText="Maintiens <b>Lancer</b> : la jauge monte et descend",o.act="Lancer"):e==="charging"?(o.text="Rel\xE2che quand la jauge est en haut",o.ctl=[["action","Rel\xE2cher pour lancer"]],o.act="L\xE2cher !"):e==="flying"?o.act="Lancer":e==="waiting"?(i?o.text="Surveille le scion, le bout de la canne : ferre quand il plonge":t==="alevin"?o.text="Quand le flotteur part sur le c\xF4t\xE9, attends qu'il plonge, puis ferre":t==="cuillere"?o.text="Mouline doucement pour animer la cuill\xE8re, ferre quand \xE7a tape":t==="mouche"?o.text="Ferre d\xE8s que l'eau \xE9clate sur la mouche":o.text="Surveille le bouchon : ferre quand il coule",o.ctl=t==="cuillere"?[["action","Mouliner","maintenir"],["action","Ferrer","appuyer"],["reel","Ramener"]]:[["action","Ferrer"],["reel","Ramener"]],o.act=r?"Ferrer !":t==="cuillere"?"Mouliner":"Ferrer",o.reel="Ramener"):e==="fight"?(o.ctl=[["action","Mouliner","maintenir"],["lean","Pencher la canne"]],o.touchText="Maintiens <b>Mouliner</b> \xB7 pouce gauche (joystick) pour pencher la canne",o.act="Mouliner"):e==="retrieve"&&(o.text="On ram\xE8ne la ligne\u2026",o.act="\u2026"),o.touchText||(o.touchText=o.text),o}var Xc=class{constructor(e){this.touch=e,this.act=Pt("actBtn"),this.reelBtn=Pt("reelBtn"),this.el={prompt:Pt("prompt"),power:Pt("power"),powerFill:Pt("powerFill"),fight:Pt("fightbox"),tfill:Pt("tfill"),fdist:Pt("fdist"),fmsg:Pt("fmsg"),fleft:Pt("fleft"),fright:Pt("fright"),sfill:Pt("sfill"),lean:Pt("leanDot"),toast:Pt("toast"),card:Pt("card"),lvl:Pt("lvlChip"),lvlFill:Pt("lvlFill"),lvlTxt:Pt("lvlTxt"),bait:Pt("baitChip"),journal:Pt("journal"),bag:Pt("bag"),jbody:Pt("jbody"),bbody:Pt("bbody"),tdrag:Pt("tdrag")},this.toastT=0,this.cardT=0}prompt(e,t,i){let s=ob(i),r=lt.device,o="";if(r==="touch")o=s.touchText;else{let l=s.ctl.map(([c,h,d])=>{let u=lt.glyph(c);return u?`<span class="ctl${s.hot&&h.startsWith("Ferrer")?" hot":""}">${u}<b>${h}</b>${d?`<small>${d}</small>`:""}</span>`:""}).join("");o=(s.text?`<span class="ptx">${s.text}</span>`:"")+(l?`<span class="ctls">${l}</span>`:"")}o!==this._lastPrompt&&(this.el.prompt.innerHTML=o,this._lastPrompt=o),this.el.prompt.classList.toggle("show",!!o);let a=s.act||"Action";this.act&&a!==this._lastAct&&(this.act.textContent=a,this._lastAct=a),this.act&&this.act.classList.toggle("hot",s.hot),this.reelBtn&&this.reelBtn.classList.toggle("dim",!s.reel&&e!=="caught")}refresh(){this._lastPrompt=null,lt.refresh(document)}power(e){let t=e!==null;this.el.power.classList.toggle("show",t),t&&(this.el.powerFill.style.transform=`scaleY(${e.toFixed(3)})`)}fight(e,t){let i=!!e;if(this.el.fight.classList.toggle("show",i),!i)return;let s=Math.min(1.15,e.tension)/1.15;this.el.tfill.style.transform=`scaleX(${s.toFixed(3)})`,this.el.tfill.className=e.tension>.92?"red":e.tension>.72?"amber":"",this._slip!==e.slip&&(this._slip=e.slip,this.el.tdrag.style.left=(Math.min(1,e.slip/1.15)*100).toFixed(1)+"%"),this.el.tdrag.classList.toggle("on",!!e.slipping),this.el.fdist.textContent=Math.max(0,e.D).toFixed(1).replace(".",",")+" m",this.el.sfill.style.transform=`scaleX(${e.stam.toFixed(3)})`;let r="";e.slack>0?r="Fil mou ! Mouline vite":e.slipping&&e.slip>1?r="Frein trop serr\xE9 : le fil va casser !":e.jumpT>0?r="Il saute ! Ne mouline pas":e.tension>.92?r="Trop tendu : rel\xE2che !":Math.abs(e.side)>.45?r=e.side<0?"Il tire \xE0 gauche : penche \xE0 droite":"Il tire \xE0 droite : penche \xE0 gauche":e.mode==="rush"?r="Il part en fl\xE8che !":r="Mouline !",r!==this._lastMsg&&(this.el.fmsg.textContent=r,this._lastMsg=r),this.el.fleft.classList.toggle("on",e.side<-.45),this.el.fright.classList.toggle("on",e.side>.45),this.el.fight.classList.toggle("good",e.counter>.4),this.el.lean.style.transform=`translateX(${(t*46).toFixed(1)}px)`}toast(e,t="info",i=2.6,s=!1){let r=this.el.toast;s?r.innerHTML=e:r.textContent=e,r.className="show "+t,this.toastT=i}tick(e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&(this.el.toast.className="")),this.cardT>0&&(this.cardT-=e,this.cardT<=0&&this.hideCard())}level(e){let t=e,i=t.xpNext,s=i?(t.d.xp-t.xpLevelStart)/(i-t.xpLevelStart):1;this.el.lvlTxt.textContent=`Niv. ${t.level}`,this.el.lvlFill.style.transform=`scaleX(${Math.max(0,Math.min(1,s)).toFixed(3)})`,this.el.lvl.title=i?`${t.d.xp} / ${i} XP`:`${t.d.xp} XP`}bait(e,t,i=[]){if(this.el.bait.classList.toggle("bad",i.length>0),i.length){this.el.bait.textContent=i.includes("rod")?"Porte-canne vide":"Canne pas pr\xEAte : il manque "+Hr(i.map(s=>Zn(s,e.mode)));return}this.el.bait.textContent=Xp(e)+(e.mode==="flotteur"&&e.bait==="alevin"?` \xB7 ${t} vif${t>1?"s":""}`:"")}showCard(e,t){let i=this.el.card,s=e.sp,r=s.legendary?"L\xE9gendaire !":t.newSpecies?"Nouvelle esp\xE8ce !":t.record?"Nouveau record !":"";i.innerHTML=`
      ${r?`<div class="cbadge">${r}</div>`:""}
      <h3>${En(s.name)}</h3>
      <p class="latin">${En(s.latin)}</p>
      <div class="cstats"><div><b>${zu(e.kg)}</b><span>poids</span></div><div><b>${Hu(e.cm)}</b><span>longueur</span></div></div>
      <p class="cdesc">${En(s.desc)}</p>
      <div class="cact">
        <button id="keepBtn">Garder ${Re("keep")}</button>
        <button id="relBtn" class="primary">Rel\xE2cher ${Re("release")}</button>
      </div>
      <p class="chint">Rel\xE2cher rapporte 25 % d'XP en plus.</p>
      <div class="cres" id="cres"></div>`,i.classList.add("show"),this.cardT=0}cardResult(e){let t=Pt("cres");if(!t)return;let i=[`<b>+${e.xp} XP</b>${e.keep?" \xB7 gard\xE9 dans ta bourriche":" \xB7 rel\xE2ch\xE9, merci pour lui !"}`];e.levelUp&&i.push(`<b>Niveau ${e.levelUp} !</b>`),e.vif&&i.push(`Mis dans ton seau \xE0 vifs (${e.vifs})`),e.vifGift&&i.push("Cadeau : <b>6 alevins</b> pour p\xEAcher au vif !");for(let s of e.unlocked.slice(0,4))i.push(`D\xE9bloqu\xE9 : <b>${En(s)}</b>${lt.device==="touch"?"":` (atelier : ${Re("bag")})`}`);e.unlocked.length>4&&i.push(`\u2026 et ${e.unlocked.length-4} autre${e.unlocked.length>5?"s":""} dans l'atelier`);for(let s of e.done)i.push(`D\xE9fi r\xE9ussi : <b>${En(s.name)}</b> (+${s.xp} XP)`);t.innerHTML=i.map(s=>`<p>${s}</p>`).join(""),this.el.card.classList.add("decided"),this.cardT=3.2+e.done.length*.8+Math.min(5,e.unlocked.length)*.8+(e.vif||e.vifGift?.8:0)}hideCard(){this.el.card.classList.remove("show","decided"),this.cardT=0}renderJournal(e){let t=e,i=t.d,s=Yi.map(a=>{let l=i.journal[a.id],c=a.look,h=`background:linear-gradient(180deg,${c.back},${c.side} 55%,${c.belly})`;return l?`<div class="jcard"><div class="sw" style="${h}"></div><div><h4>${En(a.name)} <span class="n">\xD7${l.n}</span></h4>
        <p class="latin">${En(a.latin)}</p>
        <p>Record : <b>${zu(l.kg)}</b> \xB7 ${Hu(l.cm)}</p></div></div>`:`<div class="jcard unknown"><div class="sw"></div><div><h4>${a.legendary?"L\xE9gende ?":"Esp\xE8ce inconnue"}</h4>
          <p class="hint">${En(lb(a))}</p></div></div>`}).join(""),r=Ko.map(a=>`<li class="${i.challenges[a.id]?"ok":""}"><span class="tick" aria-hidden="true"></span><b>${En(a.name)}</b> ${En(a.desc)} <span class="xp">+${a.xp} XP</span></li>`).join(""),o=t.xpNext;this.el.jbody.innerHTML=`
      <p class="jstats">Niveau <b>${t.level}</b> \xB7 ${i.xp}${o?" / "+o:""} XP \xB7 ${i.catches} prise${i.catches>1?"s":""} \xB7 ${i.released} rel\xE2ch\xE9${i.released>1?"s":""} \xB7 ${i.kept} gard\xE9${i.kept>1?"s":""}</p>
      <div class="jgrid">${s}</div>
      <h3>D\xE9fis</h3><ul class="jch">${r}</ul>`}open(e,t){let i=e==="journal"?this.el.journal:this.el.bag;i.hidden=!t}isOpen(e){return!(e==="journal"?this.el.journal:this.el.bag).hidden}},ab={ver:"au ver",cuillere:"\xE0 la cuill\xE8re",mouche:"\xE0 la mouche",alevin:"au vif",asticot:"aux asticots",mais:"au ma\xEFs",bouillette:"\xE0 la bouillette"};function lb(n){let e=Object.entries(n.baits).sort((r,o)=>o[1]-r[1])[0][0];if(n.id==="reine")return"On parle d'une ombre \xE9norme qui fouille la vase la nuit\u2026 et qui ne regarde que les bouillettes.";if(n.legendary)return"Une rumeur parle d'un \xE9clat dor\xE9 au cr\xE9puscule, au-dessus des eaux profondes.";let t=n.depth[0]>=6?"au plus profond du lac":n.depth[0]>=4?"en eau profonde":n.depth[1]<=5?"pr\xE8s du bord":"\xE0 mi-profondeur",i=n.layer>=.98?", app\xE2t pos\xE9 au fond":n.layer>=.75?", app\xE2t pr\xE8s du fond":n.layer<=.35?", app\xE2t pr\xE8s de la surface":"",s=n.onlyNight?", seulement la nuit":n.night?", surtout la nuit":"";return`Indice : plut\xF4t ${t}${i}, ${ab[e]}${s}.`}var rm="lac-peche-v1",cb=12,Yc=3,Ku=()=>({rig:{...Oi},off:[...Bi]});function om(){return{xp:0,journal:{},kept:0,released:0,catches:0,rig:{...Oi},vifs:0,vifGift:!1,guideDone:!1,setups:[{rig:{...Oi},off:[]},Ku(),Ku()],active:0,gift:!1,challenges:{},tuto:0,tutoDone:!1,log:[]}}var Zc=class{constructor(){this.d=om();try{let e=localStorage.getItem(rm);if(e){let t=JSON.parse(e);if(Object.assign(this.d,t),!t.rig){let i=t.bait==="cuillere"?"cuillere":t.bait==="mouche"?"mouche":"perche";this.d.rig=ta(i,this.level,this.d.gift)||{...Oi},t.rod==="carbone"&&this.level>=4&&(this.d.rig.rod="carbone")}Array.isArray(t.setups)||(this.d.setups=null)}}catch{}this._setups(),this._vifGift()}_setups(){let e=this.d;for((!Array.isArray(e.setups)||!e.setups.length)&&(e.setups=[{rig:e.rig,off:[]}]);e.setups.length<Yc;)e.setups.push(Ku());e.setups.length=Yc,e.setups=e.setups.map(t=>({rig:Yn(t&&t.rig,this.level,e.gift),off:(t&&Array.isArray(t.off)?t.off:[]).filter((i,s,r)=>Bi.includes(i)&&r.indexOf(i)===s)})),e.active=Math.max(0,Math.min(Yc-1,e.active|0)),e.rig=e.setups[e.active].rig}save(){try{localStorage.setItem(rm,JSON.stringify(this.d))}catch{}}get level(){return Wp(this.d.xp)}get xpLevelStart(){return Zo[this.level-1]}get xpNext(){return Zo[this.level]??null}has(e,t){return $t(e,t,this.level,this.d.gift)}_vifGift(){return!this.d.vifGift&&this.has("bait","alevin")?(this.d.vifGift=!0,this.d.vifs=Math.max(this.d.vifs,6),!0):!1}useVif(){return this.d.vifs<=0?!1:(this.d.vifs--,this.save(),!0)}setRig(e,t=!0){return this.d.rig=Yn(e,this.level,this.d.gift),this.setup.rig=this.d.rig,t&&this.save(),this.d.rig}get setup(){return this.d.setups[this.d.active]}missing(e=this.d.active){let t=this.d.setups[e];return qp(t.rig.mode).filter(i=>t.off.includes(i))}setOff(e,t=!0){this.setup.off=Bi.filter(i=>e.includes(i)),t&&this.save()}selectSetup(e){return this.d.active=Math.max(0,Math.min(Yc-1,e|0)),this.d.rig=this.setup.rig,this.save(),this.d.rig}addCatch(e,t,i){let s=this.d,r=e.sp,o=new Set(ea(this.level,s.gift)),a=this.level,l=s.journal[r.id]||(s.journal[r.id]={n:0,kg:0,cm:0}),c=l.n===0,h=!c&&e.kg>l.kg;l.n++,e.kg>l.kg&&(l.kg=e.kg,l.cm=e.cm),s.catches++,t?s.kept++:s.released++;let d=r.xp*(.6+.8*(e.kg-r.min)/(r.max-r.min));c&&(d*=1.5),h&&(d*=1.3),t||(d*=1.25),d=Math.max(1,Math.round(d)),s.xp+=d;let u=!1;t&&(r.id==="gardon"||r.id==="perche")&&e.kg<=.2&&this.has("bait","alevin")&&s.vifs<cb&&(s.vifs++,u=!0);let f=[],g=m=>{if(!s.challenges[m]){s.challenges[m]=!0;let y=Ko.find(S=>S.id===m);s.xp+=y.xp,f.push(y)}};g("first"),e.kg>=1&&g("kilo"),r.id==="brochet"&&i.bait==="cuillere"&&g("pike_spoon"),r.id==="brochet"&&i.bait==="alevin"&&g("pike_live"),(r.id==="truite"||r.id==="doree")&&i.bait==="mouche"&&g("trout_fly"),i.sunY<-.01&&g("dusk"),s.released>=5&&g("release5"),["gardon","perche","truite","brochet","omble"].every(m=>s.journal[m])&&g("all"),r.id==="doree"&&g("legend"),(r.id==="carpe"||r.id==="tanche"||r.id==="reine")&&i.mode==="fond"&&g("fond"),e.kg>=5&&g("heavy"),r.id==="lotte"&&g("night"),r.id==="cristivomer"&&g("deep"),Yi.filter(m=>!m.legendary).every(m=>s.journal[m.id])&&g("all2"),r.id==="reine"&&g("queen"),s.log.unshift({id:r.id,kg:+e.kg.toFixed(3),cm:Math.round(e.cm),kept:t}),s.log.length=Math.min(s.log.length,12);let _=ea(this.level,s.gift).filter(m=>!o.has(m)),p=this._vifGift();return this.save(),{xp:d,newSpecies:c,record:h,done:f,levelUp:this.level>a?this.level:0,unlocked:_,vif:u,vifGift:p,vifs:s.vifs}}finishGuide(){let e=this.d,t=!e.guideDone,i=new Set(ea(this.level,e.gift)),s=this.level;e.guideDone=!0;let r=null;e.challenges.rig||(e.challenges.rig=!0,r=Ko.find(l=>l.id==="rig"),e.xp+=r.xp);let o=ea(this.level,e.gift).filter(l=>!i.has(l)),a=this._vifGift();return this.save(),{first:t,challenge:r,levelUp:this.level>s?this.level:0,unlocked:o,vifGift:a}}speciesList(){return Yi.map(e=>({sp:e,j:this.d.journal[e.id]||null}))}reset(){this.d=om(),this.save()}};var It=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),hb=new Set(["line","float","hook","spoon","bombette","plomb","lead","depth","drag"]),am={ver:"tous poissons",asticot:"gardon, chevesne",mais:"carpe, tanche",bouillette:"grosses carpes",alevin:"brochet"},$s=n=>(n<2?Math.round(n*100)/100:Math.round(n*10)/10).toString().replace(".",",")+" g",bs=n=>Math.max(0,Math.min(100,n*100)).toFixed(1)+"%",Tn=[{id:"intro",title:"Monter sa canne",text:"Monter une canne, c'est assembler les pi\xE8ces dans l'ordre : la canne, le moulinet, le fil qu'on passe dans les anneaux, puis le flotteur, les plombs, le bas de ligne, l'hame\xE7on et l'app\xE2t. Ensuite on r\xE8gle la profondeur et le frein. On le fait ensemble, pi\xE8ce par pi\xE8ce, et le sch\xE9ma montre chaque \xE9tape.",btn:"Commencer"},{id:"rod",sec:"rod",title:"La canne",text:"Choisis ta canne. Regarde sa <b>puissance</b> (par exemple 2\u201312 g) : c'est le poids qu'elle lance bien. Trop l\xE9ger, elle ne se plie pas et lance court. Trop lourd, elle peut casser. Pour p\xEAcher au flotteur, la canne bambou est parfaite.",ok:n=>n.g.touched.rod,okText:n=>`${n.rod.name} : elle lance bien de ${n.rod.cw[0]} \xE0 ${n.rod.cw[1]} g. Retiens ces chiffres, on va peser le montage.`},{id:"reel",sec:"reel",title:"Le moulinet",text:"Fixe le moulinet sous la canne. Son chiffre (1000, 2500, 4000) est sa taille : plus il est gros, plus il contient de fil et plus son <b>frein</b> peut serrer fort. Un 2500 va bien avec une canne l\xE9g\xE8re.",ok:n=>n.g.touched.reel,okText:n=>`${n.reel.name} fix\xE9 : son frein serre jusqu'\xE0 ${n.reel.maxDrag} kg.`},{id:"line",sec:"line",title:"Le fil",text:"Remplis la bobine avec le <b>corps de ligne</b>. Plus le fil est \xE9pais, plus il est solide, mais plus les poissons le voient et moins tu lances loin. Pour d\xE9buter, 0,18 mm (3,6 kg) est un bon choix.",ok:n=>n.g.touched.line,okText:n=>`${qt(n.rig.line)} : il tient ${Qt(n.mainKg)}. Ta bobine en contient environ ${n.capacity} m.`},{id:"thread",title:"Passer le fil dans les anneaux",text:"Passe le fil dans les anneaux, du plus gros (pr\xE8s du moulinet) au plus petit (le scion, au bout). <b>Touche les anneaux dans l'ordre</b>, sur le sch\xE9ma ou ci-dessous : du plus gros au plus petit.",ok:n=>n.g.threaded>=5,okText:()=>"Le fil passe dans tous les anneaux jusqu'au scion. Un anneau oubli\xE9 et le fil frotte, s'use et casse."},{id:"float",sec:"term",title:"Le flotteur",text:"Enfile le flotteur sur le fil. Son poids en grammes est sa <b>portance</b> : le poids de plomb qu'il peut porter. Petit flotteur : plus sensible. Gros flotteur : plus stable, il porte plus loin et il est obligatoire pour un vif. Prends un 2 g.",ok:n=>n.g.touched.float,okText:n=>`Flotteur de ${n.rig.float} g : il peut porter environ ${n.rig.float} g de plomb.`},{id:"lead",sec:"lead",title:"La plomb\xE9e",text:"Pince les plombs sous le flotteur. C'est le plus important pour bien <b>g\xE9rer le poids</b> : vise 85 \xE0 100 % de sa portance, pour que seule l'antenne d\xE9passe de l'eau. Pas assez : il se couche et les touches se voient mal. Trop : il coule. Regarde le flotteur sur le sch\xE9ma.",ok:(n,e)=>e.balance&&e.balance.state==="parfait",hint:n=>({sous:"Il est couch\xE9 : ajoute du plomb.",moyen:"Il d\xE9passe encore trop : un peu plus de plomb.",coule:"Trop de plomb : il coule ! Enl\xE8ves-en un peu."})[n.balance.state],okText:n=>`${$s(n.rig.lead)} pour un flotteur de ${n.rig.float} g : seule l'antenne d\xE9passe. La moindre touche le fera bouger.`},{id:"term",sec:"leader",also:["hook"],title:"Bas de ligne et hame\xE7on",text:"Attache le <b>bas de ligne</b> : un fil un peu plus fin au bout de la ligne. Il est plus discret, et si tu accroches le fond, tu ne perds que lui. Puis choisis l'<b>hame\xE7on</b> : plus le num\xE9ro est grand, plus il est petit. N\xB016 pour les gardons, n\xB012 pour les perches, n\xB04 pour les vifs.",ok:n=>n.rig.leader!=="aucun"&&n.g.touched.hook,hint:(n,e)=>e.rig.leader==="aucun"?"Choisis un bas de ligne.":"Choisis un hame\xE7on.",okText:n=>`Bas de ligne ${n.rig.leader==="acier"?"en acier":"fluoro de "+qt(n.leaderD)}, hame\xE7on n\xB0${n.rig.hook}.`},{id:"bait",sec:"bait",title:"L'app\xE2t",text:"Accroche l'app\xE2t sur l'hame\xE7on. Le ver pla\xEEt \xE0 presque tous les poissons. L'alevin, un petit poisson vivant, attire les brochets. Il se d\xE9bloque au niveau 2.",ok:n=>n.g.touched.bait,okText:n=>n.rig.bait==="alevin"?"Vif piqu\xE9 par la l\xE8vre : il reste vivant et nage sous le flotteur.":"Ver bien piqu\xE9 : la pointe de l'hame\xE7on d\xE9passe un peu pour bien ferrer."},{id:"depth",sec:"depth",title:"La profondeur",text:"R\xE8gle la <b>profondeur</b> : la distance entre le flotteur et l'hame\xE7on. Au bout du ponton, il y a environ 4 \xE0 6 m d'eau. R\xE8gle entre 2,5 et 3,5 m pour p\xEAcher entre deux eaux, l\xE0 o\xF9 chassent les perches. Apr\xE8s chaque lancer, la sonde t'indique le fond.",ok:n=>n.rig.depth>=2.45&&n.rig.depth<=3.55,hint:(n,e)=>e.rig.depth<2.45?"Un peu plus profond.":"Un peu moins profond.",okText:n=>`Ton app\xE2t p\xEAchera \xE0 ${Ot(n.rig.depth)} m sous la surface.`},{id:"drag",sec:"drag",title:"Le frein",text:"R\xE8gle le <b>frein</b> du moulinet : quand un poisson tire fort, il laisse filer du fil avant que le fil casse. La r\xE8gle : environ <b>un tiers</b> de la solidit\xE9 du maillon le plus faible. Trop serr\xE9 : le fil casse. Trop desserr\xE9 : tu ne ram\xE8nes jamais le poisson.",ok:(n,e)=>e.dragRatio>=.245&&e.dragRatio<=.405,hint:n=>n.dragRatio<.245?`Serre un peu (vise ${Ot(n.strength/3)} kg).`:`Desserre un peu (vise ${Ot(n.strength/3)} kg).`,okText:n=>`Frein \xE0 ${Qt(n.rig.drag)} : il glisse bien avant les ${Qt(n.strength)} qui cassent le fil. En combat, le trait blanc de la jauge de tension montre ce r\xE9glage.`},{id:"end",title:"Ta canne est mont\xE9e !",text:"Bravo ! Regarde les conseils du moniteur : tout est au vert. Reviens ici quand tu veux pour changer de montage selon le poisson que tu cherches. Les montages tout pr\xEAts t'aident aussi. Ferme l'atelier et va p\xEAcher !",btn:"Terminer"}],Zi=Object.fromEntries(Tn.map((n,e)=>[n.id,e])),cn=520,hn=250,Be=112,vt=330,Kc=28*Math.PI/180,jc=[46,104],Qu=[[.3,6.5],[.46,5],[.6,4],[.73,3.2],[.86,2.6]],ub={bambou:3,lancer:2.4,carbone:3.6,feeder:3.6},ed={bambou:"#b89a5a",lancer:"#45628c",carbone:"#26302c",feeder:"#2a5a3e"},db={r1000:.82,r2500:1,r4000:1.2,r6000:1.38};function lm(n,e,t,i){let s=r=>r.toFixed(1);if(n==="asticot"){let r="";for(let[o,a,l]of[[-2,4,-20],[3,7,25],[-1,10,-8]])r+=`<ellipse cx="${s(e+o)}" cy="${s(t+i*.5+a)}" rx="4.6" ry="1.9" fill="#efe6cf" stroke="#b9ab88" stroke-width=".5" transform="rotate(${l} ${s(e+o)} ${s(t+i*.5+a)})"/>`;return r}return n==="mais"?`<circle cx="${s(e+1)}" cy="${s(t+i*.4)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/><circle cx="${s(e+2)}" cy="${s(t+i*.4+6)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/>`:n==="bouillette"?`<line x1="${s(e)}" y1="${s(t+i*1.5)}" x2="${s(e-3)}" y2="${s(t+i*1.5+6)}" stroke="#d8d4c8" stroke-width=".8"/><circle cx="${s(e-4)}" cy="${s(t+i*1.5+11)}" r="6" fill="#c9855a" stroke="#8a4f2e" stroke-width=".8"/><circle cx="${s(e-6)}" cy="${s(t+i*1.5+9)}" r="1.4" fill="#e4b28a"/>`:`<path d="M${s(e-1)} ${s(t+1)} c6 3 -5 6 1 9 s-5 6 2 9 s-6 3 -2 7" fill="none" stroke="#d98a96" stroke-width="3" stroke-linecap="round"/>`}function fb(n,e){let t=n.rig,i=O=>e.gi===null||e.gi>=Zi[O],s=e.off||[],r=O=>!s.includes(O),o=O=>e.hl===O?" hl":"",a=58*ub[t.rod],l=Math.cos(Kc),c=-Math.sin(Kc),h=Math.sin(Kc),d=Math.cos(Kc),u=(O,U=0)=>[jc[0]+l*a*O+h*U,jc[1]+c*a*O+d*U],f=u(1),g=e.bottom,_=(hn-10-Be)/Math.max(5,g+1.4),p=O=>Be+O*_,m=O=>Math.max(.8,g+(O-vt)*.006),y=.7+(t.line-.14)*7,S=[];S.push(`<defs>
    <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21606b"/><stop offset="1" stop-color="#0d282c"/></linearGradient>
    <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0.47" stop-color="#e0471f"/><stop offset="0.47" stop-color="#f0ece0"/></linearGradient>
  </defs>`),S.push(`<rect x="0" y="${Be}" width="${cn}" height="${hn-Be}" fill="url(#wg)"/>`);let x=`M0 ${p(m(0)).toFixed(1)}`;for(let O=40;O<=cn;O+=40)x+=` L${O} ${(p(m(O))+Math.sin(O*.07)*2).toFixed(1)}`;if(S.push(`<path d="${x} L${cn} ${hn} L0 ${hn}Z" fill="#3a3122"/>`),S.push(`<g fill="#5d4530"><rect x="14" y="${Be-4}" width="6" height="${hn-Be}"/><rect x="92" y="${Be-4}" width="6" height="${hn-Be}"/></g>`),S.push(`<rect x="0" y="${Be-12}" width="128" height="8" rx="1.5" fill="#7a5a3a"/>`),!r("rod")){let O=u(1);return S.push(`<line x1="${jc[0]}" y1="${jc[1]}" x2="${O[0].toFixed(1)}" y2="${O[1].toFixed(1)}" stroke="#cfd8d2" stroke-opacity=".55" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>`),S.push(`<rect x="0" y="${Be}" width="${cn}" height="${hn-Be}" fill="rgba(28,86,98,.38)"/><line x1="0" y1="${Be}" x2="${cn}" y2="${Be}" stroke="#a9d8dd" stroke-opacity=".6" stroke-width="1.2"/>`),S.push(`<text class="lbl" x="${cn/2+40}" y="${Be-40}" text-anchor="middle">Emplacement vide</text><text class="lbl sm" x="${cn/2+40}" y="${Be-22}" text-anchor="middle">Commence par choisir une canne</text>`),`<svg viewBox="0 0 ${cn} ${hn}" role="img" aria-label="Sch\xE9ma du montage : porte-canne vide">${S.join("")}</svg>`}let w=ed[t.rod],b=(O,U,V,j)=>{let se=u(O),ge=u(U);return`<line x1="${se[0].toFixed(1)}" y1="${se[1].toFixed(1)}" x2="${ge[0].toFixed(1)}" y2="${ge[1].toFixed(1)}" stroke="${j}" stroke-width="${V}" stroke-linecap="round"/>`},v=b(0,.2,6.5,"#a8825a")+b(.2,.45,4.2,w)+b(.45,.75,3,w)+b(.75,1,1.9,w);if(t.rod==="bambou")for(let O=.3;O<1;O+=.14){let U=u(O,-2.6),V=u(O,2.6);v+=`<line x1="${U[0].toFixed(1)}" y1="${U[1].toFixed(1)}" x2="${V[0].toFixed(1)}" y2="${V[1].toFixed(1)}" stroke="#7e6532" stroke-width="1.2"/>`}if(Qu.forEach(([O,U],V)=>{let j=u(O,U+2),se=e.gi===null||e.gi>Zi.thread||V<e.threaded,ge=e.gi===Zi.thread&&V===e.threaded;v+=`<circle class="ring${ge?" next":""}" cx="${j[0].toFixed(1)}" cy="${j[1].toFixed(1)}" r="${U}" fill="none" stroke="${se?"#d8d6cf":"#8c8f8a"}" stroke-width="1.4"/>`,e.gi===Zi.thread&&(v+=`<circle data-ring="${V}" cx="${j[0].toFixed(1)}" cy="${j[1].toFixed(1)}" r="15" fill="transparent" class="hit"/><text class="rn" x="${j[0].toFixed(1)}" y="${(j[1]+U+13).toFixed(1)}">${V+1}</text>`)}),S.push(`<g class="part${o("rod")}${o("rings")}">${v}</g>`),i("rod")){let O=u(.56,-9);S.push(`<text class="lbl" x="${O[0].toFixed(1)}" y="${O[1].toFixed(1)}" text-anchor="middle" transform="rotate(-28 ${O[0].toFixed(1)} ${O[1].toFixed(1)})">${It(n.rod.short)} \xB7 ${n.rod.cw[0]}\u2013${n.rod.cw[1]} g</text>`)}let M=db[t.reel]||1,I=u(.12,17*M);if(i("reel")&&r("reel")){let[O,U]=I,V=10*M,j=u(.12,2),se=`<line x1="${j[0].toFixed(1)}" y1="${j[1].toFixed(1)}" x2="${O.toFixed(1)}" y2="${U.toFixed(1)}" stroke="#3b3d3f" stroke-width="3"/>`;se+=`<circle cx="${O.toFixed(1)}" cy="${U.toFixed(1)}" r="${V.toFixed(1)}" fill="#2f3234" stroke="#9a9c98" stroke-width="1.2"/>`,i("line")&&r("line")&&(se+=`<circle cx="${O.toFixed(1)}" cy="${U.toFixed(1)}" r="${(V*.68).toFixed(1)}" fill="none" stroke="#e8e5d8" stroke-width="${(V*.38).toFixed(1)}" opacity=".85"/>`),se+=`<circle cx="${O.toFixed(1)}" cy="${U.toFixed(1)}" r="${(V*.28).toFixed(1)}" fill="#c9cbc6" class="knob${e.hl==="drag"?" hl":""}"/>`,se+=`<line x1="${(O+V).toFixed(1)}" y1="${U.toFixed(1)}" x2="${(O+V+6).toFixed(1)}" y2="${(U+8).toFixed(1)}" stroke="#9a9c98" stroke-width="2"/><circle cx="${(O+V+6).toFixed(1)}" cy="${(U+8).toFixed(1)}" r="2.6" fill="#6a4a2a"/>`,S.push(`<g class="part${o("reel")}${o("drag")}">${se}</g>`),S.push(`<text class="lbl sm" x="${(O-4).toFixed(1)}" y="${(U+V+15).toFixed(1)}" text-anchor="middle">${It(n.reel.short)}</text>`)}let R=(e.gi===null||e.gi>Zi.thread)&&r("line"),L=[];if(i("thread")&&r("line")){L.push([I[0]+2,I[1]-10*M*.5]);let O=R?5:e.threaded;for(let U=0;U<O;U++){let[V,j]=Qu[U];L.push(u(V,j+2))}if(R)L.push(f);else if(O>0){let U=L[L.length-1];L.push([U[0]+4,U[1]+14])}}let F=`fill="none" stroke="#ecebe2" stroke-opacity=".9" stroke-width="${y.toFixed(2)}"`;L.length>1&&S.push(`<polyline class="part${o("line")}" points="${L.map(O=>O.map(U=>U.toFixed(1)).join(",")).join(" ")}" ${F}/>`),i("line")&&e.gi!==null&&e.gi<=Zi.line&&S.push(`<text class="lbl sm" x="${(I[0]+20).toFixed(1)}" y="${(I[1]+4).toFixed(1)}">Fil ${qt(t.line)}</text>`);let B=[],D=[],z=[],G=t.leader==="acier"?'stroke="#a7b0b5" stroke-width="1.7" stroke-dasharray="3 1.6"':t.leader==="fluoro"?`stroke="#a8e6ff" stroke-width="${Math.max(.6,y*.8).toFixed(2)}"`:`stroke="#ecebe2" stroke-width="${y.toFixed(2)}"`,W=R&&r("term");if(n.mode==="flotteur"&&W&&i("float")){let O=Math.cbrt(t.float/2),U=4.2*O,V=10*O,j=12*O,se=i("lead")?n.balance.state:"sous",ge=Be+V*.25,Y=0;se==="parfait"&&(ge=Be+V-1),se==="sous"&&(ge=Be-1.5,Y=74),se==="coule"&&(ge=Be+30+V);let Q=Y?[vt-V,ge]:[vt,ge-V-j],ce=[(f[0]+Q[0])/2,Math.max(f[1],Q[1])+26];D.push(`<path class="part${o("line")}" d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} Q${ce[0].toFixed(1)} ${ce[1].toFixed(1)} ${Q[0].toFixed(1)} ${Q[1].toFixed(1)}" ${F}/>`);let we=(ct,pt)=>(1-ct)*(1-ct)*f[pt]+2*(1-ct)*ct*ce[pt]+ct*ct*Q[pt];z.push(`<text class="lbl sm" x="${(we(.45,0)-6).toFixed(1)}" y="${(we(.45,1)+4).toFixed(1)}" text-anchor="end">Fil ${qt(t.line)}</text>`);let ae=m(vt),Le=Math.min(t.depth,ae),je=Y?[vt+V*.9,ge+2]:[vt,ge+V+7*O],Te=p(Le),Oe=vt;if(i("lead")){let ct=`<line x1="${je[0].toFixed(1)}" y1="${je[1].toFixed(1)}" x2="${vt}" y2="${(Y?je[1]+6:je[1]).toFixed(1)}" ${F}/>`,pt=i("term"),Xt=pt?Math.max(16,(Te-Be)*.2):0,ut=Math.max(je[1]+8,Te-Xt);ct+=`<line x1="${vt}" y1="${(Y?je[1]+6:je[1]).toFixed(1)}" x2="${vt}" y2="${ut.toFixed(1)}" ${F}/>`,t.depth>ae+.05&&pt?(Oe=vt+Math.min(60,(t.depth-ae)*_),ct+=`<line x1="${vt}" y1="${ut.toFixed(1)}" x2="${vt}" y2="${(Te-1).toFixed(1)}" ${G}/><line x1="${vt}" y1="${(Te-1).toFixed(1)}" x2="${Oe.toFixed(1)}" y2="${(p(m(Oe))-1).toFixed(1)}" ${G}/>`):pt&&(ct+=`<line x1="${vt}" y1="${ut.toFixed(1)}" x2="${vt}" y2="${Te.toFixed(1)}" ${G}/><circle cx="${vt}" cy="${ut.toFixed(1)}" r="1.8" fill="none" stroke="#cfcfcf" stroke-width="1"/>`);let kt=Math.min(12,Math.round(t.lead/.25)),Dt=Be+(ut-Be)*.62,ti="";for(let rt=0;rt<kt;rt++)ti+=`<circle cx="${vt}" cy="${(Dt+(rt-(kt-1)/2)*5.2).toFixed(1)}" r="2.5" fill="#8d9296" stroke="#5c6064" stroke-width=".6"/>`;if(ct+=`<g class="part${o("lead")}">${ti}</g>`,B.push(ct),kt&&z.push(`<text class="lbl sm" x="${vt+9}" y="${(Dt+4).toFixed(1)}">Plombs ${$s(t.lead)}</text>`),pt&&r("hook")){let rt=t.depth>ae+.05?p(m(Oe))-4:Te,Mt=[4,5.5,7,9][n.hookSize-1],H=`<path d="M${Oe.toFixed(1)} ${(rt-1).toFixed(1)} L${Oe.toFixed(1)} ${(rt+Mt*.9).toFixed(1)} Q${Oe.toFixed(1)} ${(rt+Mt*1.6).toFixed(1)} ${(Oe+Mt*.6).toFixed(1)} ${(rt+Mt*1.6).toFixed(1)} Q${(Oe+Mt*1.15).toFixed(1)} ${(rt+Mt*1.5).toFixed(1)} ${(Oe+Mt*1.05).toFixed(1)} ${(rt+Mt*.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`,mi=i("bait")&&r("bait");if(mi)if(t.bait==="alevin"){let _t=Oe+2,de=rt+Mt*.9;H=`<g><ellipse cx="${(_t+13).toFixed(1)}" cy="${de.toFixed(1)}" rx="12" ry="4.2" fill="#c3ccc9"/><path d="M${(_t+24).toFixed(1)} ${de.toFixed(1)} l7 -5 v10z" fill="#9fa9a6"/><circle cx="${(_t+4).toFixed(1)}" cy="${(de-1).toFixed(1)}" r="1.1" fill="#1a1a1a"/><path d="M${(_t+8).toFixed(1)} ${(de-3.5).toFixed(1)} h12" stroke="#7d8a86" stroke-width="1"/></g>`+H}else H+=lm(t.bait,Oe,rt,Mt);B.push(`<g class="part${o("hook")}${o("bait")}">${H}</g>`);let Et=Oe+(t.bait==="alevin"&&mi?40:14);z.push(`<text class="lbl sm" x="${Et.toFixed(1)}" y="${(rt+6).toFixed(1)}">Hame\xE7on n\xB0${t.hook}${mi?" \xB7 "+xs[t.bait].toLowerCase():""}</text>`)}if(pt&&t.leader!=="aucun"&&z.push(`<text class="lbl sm" x="${vt-8}" y="${(ut+10).toFixed(1)}" text-anchor="end">${t.leader==="acier"?"Acier":"Fluoro"}</text>`),i("depth")){let rt=vt-34;z.push(`<g class="part${o("depth")}"><line x1="${rt}" y1="${Be+2}" x2="${rt}" y2="${Te.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${rt-4}" y1="${Be+2}" x2="${rt+4}" y2="${Be+2}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${rt-4}" y1="${Te.toFixed(1)}" x2="${rt+4}" y2="${Te.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/>
          <text class="lbl dep" x="${rt-6}" y="${((Be+Te)/2+5).toFixed(1)}" text-anchor="end">${Ot(t.depth)} m</text></g>`)}}let st=`<g class="part${o("float")}" transform="translate(${vt} ${ge.toFixed(1)}) rotate(${Y})">
      <line x1="0" y1="${V.toFixed(1)}" x2="0" y2="${(V+7*O).toFixed(1)}" stroke="#222" stroke-width="1.3"/>
      <rect x="-0.9" y="${(-V-j).toFixed(1)}" width="1.8" height="${j.toFixed(1)}" fill="#ff7a1a"/>
      <ellipse cx="0" cy="0" rx="${U.toFixed(1)}" ry="${V.toFixed(1)}" fill="url(#fg)" stroke="#5a2a18" stroke-width=".6"/></g>`;se==="coule"?B.push(st):D.push(st);let qe={parfait:["ok","Bien \xE9quilibr\xE9"],moyen:["warn","D\xE9passe trop"],sous:["warn","Couch\xE9 : pas assez de plomb"],coule:["bad","Il coule : trop de plomb !"]}[se];z.push(`<text class="lbl" x="${vt+14}" y="${Be-30}">Flotteur ${t.float} g</text>`),i("lead")&&z.push(`<text class="lbl st ${qe[0]}" x="${vt+14}" y="${Be-14}">${qe[1]}</text>`)}else if(n.mode==="leurre"&&W){let O=[.8,1,1.25][t.spoon-1],U=vt-30,V=vt+70,j=p(Math.min(1.6,m(vt)-.4));D.push(`<path d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} Q${((f[0]+U)/2).toFixed(1)} ${(Be-6).toFixed(1)} ${U} ${Be}" ${F}/>`);let se=V-26,ge=Be+(j-Be)*(se-U)/(V-U);B.push(`<line x1="${U}" y1="${Be}" x2="${se.toFixed(1)}" y2="${ge.toFixed(1)}" ${F}/><line x1="${se.toFixed(1)}" y1="${ge.toFixed(1)}" x2="${V-8}" y2="${(j-1).toFixed(1)}" ${G}/>`),B.push(`<g class="part${o("spoon")}" transform="translate(${V} ${j.toFixed(1)}) rotate(14) scale(${O})">
      <ellipse cx="2" cy="-3" rx="7.5" ry="4.2" fill="#dcd9cf" stroke="#9a978f" stroke-width=".7"/>
      <rect x="-8" y="-1.6" width="16" height="3.2" rx="1.5" fill="#9b1d14"/>
      <path d="M8 0 l5 0 M13 0 q4 0 4 4 M13 0 q4 0 4 -4 M13 0 q1 5 -2 6" stroke="#cfcfc9" stroke-width="1" fill="none"/></g>`),z.push(`<text class="lbl" x="${V+22}" y="${(j+4).toFixed(1)}">Cuill\xE8re n\xB0${t.spoon} \xB7 ${Hs[t.spoon-1].g} g</text>`),z.push(`<text class="lbl sm" x="${(V-6).toFixed(1)}" y="${(j+26).toFixed(1)}">\u2190 mouline doucement</text>`),z.push(`<text class="lbl sm" x="${((f[0]+U)/2).toFixed(1)}" y="${(Be-16).toFixed(1)}">Fil ${qt(t.line)}</text>`)}else if(n.mode==="bombette"&&W){let O=6*Math.cbrt(t.bombette/10),U=vt-20,V=vt+150;D.push(`<path d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} Q${((f[0]+U)/2).toFixed(1)} ${(Be-8).toFixed(1)} ${(U-O).toFixed(1)} ${Be-1}" ${F}/>`),D.push(`<path d="M${(U+O).toFixed(1)} ${Be-.5} q40 -3 75 0 t${(V-U-O-75).toFixed(1)} 0" fill="none" ${G}/>`),D.push(`<g class="part${o("bombette")}"><circle cx="${U}" cy="${Be}" r="${O.toFixed(1)}" fill="rgba(225,240,236,.28)" stroke="#e8f2ee" stroke-width="1"/><path d="M${(U-O).toFixed(1)} ${Be} a${O.toFixed(1)} ${O.toFixed(1)} 0 0 0 ${(2*O).toFixed(1)} 0z" fill="rgba(90,160,180,.6)"/></g>`),D.push(`<g transform="translate(${V} ${Be-2})"><ellipse cx="0" cy="0" rx="4.5" ry="1.8" fill="#5a3d22"/><path d="M-1 -1 l-2 -8 M1 -1 l2 -8" stroke="#f3f0e6" stroke-width="1.6"/><path d="M-4 0 h8" stroke="#a07a4a" stroke-width="1"/></g>`),z.push(`<text class="lbl" x="${U-10}" y="${Be-22}" text-anchor="middle">Bombette ${t.bombette} g</text>`),z.push(`<text class="lbl sm" x="${(U+V)/2}" y="${Be+18}" text-anchor="middle">bas de ligne ~1,5 m</text>`),z.push(`<text class="lbl" x="${V}" y="${Be-16}" text-anchor="middle">Mouche</text>`)}else if(n.mode==="fond"&&W){let O=vt-40,U=vt+60,V=p(m(U))-5;D.push(`<path class="part${o("line")}" d="M${f[0].toFixed(1)} ${f[1].toFixed(1)} Q${((f[0]+O)/2).toFixed(1)} ${(Be-4).toFixed(1)} ${O} ${Be}" ${F}/>`),B.push(`<line x1="${O}" y1="${Be}" x2="${U-3}" y2="${(V-5).toFixed(1)}" ${F}/>`);let j=Math.cbrt(t.plomb/20);B.push(`<g class="part${o("plomb")}" transform="translate(${U} ${V.toFixed(1)}) scale(${j.toFixed(2)})"><path d="M0 -9 C5 -9 7 2 6 4 C5 7 -5 7 -6 4 C-7 2 -5 -9 0 -9z" fill="#8d9296" stroke="#5c6064" stroke-width=".8"/><circle cx="0" cy="-10" r="1.6" fill="none" stroke="#cfcfcf" stroke-width="1"/></g>`);let se=U+46,ge=p(m(se))-12;B.push(`<path d="M${U+3} ${(V-2).toFixed(1)} Q${U+24} ${(V+3).toFixed(1)} ${se} ${ge.toFixed(1)}" fill="none" ${G}/>`);let Y=[4,5.5,7,9][n.hookSize-1],Q=`<path d="M${se} ${(ge-1).toFixed(1)} L${se} ${(ge+Y*.9).toFixed(1)} Q${se} ${(ge+Y*1.6).toFixed(1)} ${(se+Y*.6).toFixed(1)} ${(ge+Y*1.6).toFixed(1)} Q${(se+Y*1.15).toFixed(1)} ${(ge+Y*1.5).toFixed(1)} ${(se+Y*1.05).toFixed(1)} ${(ge+Y*.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;r("hook")&&(B.push(`<g class="part${o("hook")}${o("bait")}">${r("bait")?lm(t.bait,se,ge,Y):""}${Q}</g>`),z.push(`<text class="lbl sm" x="${se+14}" y="${(ge+26).toFixed(1)}" text-anchor="end">Hame\xE7on n\xB0${t.hook}${r("bait")?" \xB7 "+xs[t.bait].toLowerCase():""}</text>`)),z.push(`<text class="lbl" x="${U}" y="${(V-18).toFixed(1)}" text-anchor="middle">Plomb ${t.plomb} g</text>`),z.push(`<text class="lbl sm" x="${((f[0]+O)/2).toFixed(1)}" y="${(Be-14).toFixed(1)}">Fil ${qt(t.line)}</text>`),z.push(`<g class="part${o("rod")}"><circle cx="${f[0].toFixed(1)}" cy="${f[1].toFixed(1)}" r="7" fill="none" stroke="#ffc65c" stroke-width="1.3" stroke-dasharray="3 2"/><text class="lbl sm" x="${(f[0]+10).toFixed(1)}" y="${(f[1]+4).toFixed(1)}">Scion : surveille-le !</text></g>`)}else R&&D.push(`<line x1="${f[0].toFixed(1)}" y1="${f[1].toFixed(1)}" x2="${(f[0]+6).toFixed(1)}" y2="${(f[1]+26).toFixed(1)}" ${F}/>`);return S.push(B.join("")),S.push(`<rect x="0" y="${Be}" width="${cn}" height="${hn-Be}" fill="rgba(28,86,98,.38)"/>`),S.push(`<line x1="0" y1="${Be}" x2="${cn}" y2="${Be}" stroke="#a9d8dd" stroke-opacity=".6" stroke-width="1.2"/>`),S.push(D.join("")),S.push(z.join("")),S.push(`<text class="lbl sm" x="8" y="${hn-8}">Fond \u2248 ${Ot(g)} m${e.sonde?" (ton dernier lancer)":" (bout du ponton)"}</text>`),`<svg viewBox="0 0 ${cn} ${hn}" role="img" aria-label="Sch\xE9ma du montage">${S.join("")}</svg>`}var cm=["lead","depth","drag"],ju={flotteur:"float",fond:"plomb",leurre:"spoon",bombette:"bombette"},Ju={rod:"rod",reel:"reel",line:"line",float:"term",plomb:"term",spoon:"term",bombette:"term",lead:"lead",leader:"leader",hook:"hook",bait:"bait",depth:"depth",drag:"drag"},pb={rod:"term",reel:"line",drag:"line",leader:"term",hook:"bait",line:"bait"},Jc={rod:"Canne",reel:"Moulinet",line:"Fil",term:"Bout de ligne",leader:"Bas de ligne",hook:"Hame\xE7on",bait:"App\xE2t",lead:"Plomb\xE9e",depth:"Profondeur",drag:"Frein"},hm={flotteur:"Flotteur",fond:"Plomb de fond",leurre:"Cuill\xE8re",bombette:"Bombette + mouche"},mb={flotteur:"float",fond:"plomb",leurre:"spoon",bombette:"bombette"},gb={rod:"rod",reel:"reel",line:"line",term:"float",lead:"lead",leader:"term",hook:"term",bait:"bait",depth:"depth",drag:"drag"},um={rod:"Sa <b>puissance</b> (en grammes) est le poids qu'elle lance bien. Tout le reste du montage se r\xE8gle sur elle.",reel:"Plus il est gros, plus il contient de fil et plus son <b>frein</b> serre fort.",line:"Le corps de ligne. Plus \xE9pais : plus solide, mais plus visible, et il lance moins loin.",term:"Ce que tu mets au bout du fil donne ta technique : flotteur et app\xE2t naturel, plomb pos\xE9 au fond, cuill\xE8re \xE0 mouliner, ou bombette et mouche.",leader:"Le bout de ligne juste avant l'hame\xE7on ou le leurre. Facultatif, mais plus discret ; l'acier r\xE9siste aux dents du brochet.",hook:"Plus le num\xE9ro est grand, plus l'hame\xE7on est petit. Il doit aller avec l'app\xE2t et la bouche du poisson.",bait:"Ce que le poisson va manger. Chaque app\xE2t attire d'autres poissons.",lead:n=>`Les plombs pinc\xE9s sous le flotteur. Vise 85 \xE0 100 % de sa portance (${$s(n.rig.float*.85)} \xE0 ${n.rig.float} g) : seule l'antenne d\xE9passe.`,depth:"Distance entre le flotteur et l'hame\xE7on : \xE0 quelle hauteur d'eau p\xEAche ton app\xE2t.",drag:n=>`Il laisse filer le fil avant qu'il casse. R\xE8gle : <b>un tiers</b> de la solidit\xE9 (${Qt(n.strength)} \u2192 ${Ot(n.strength/3)} kg).`,presets:"Des montages complets, pr\xEAts \xE0 p\xEAcher. Ils remplacent celui de la canne en main."},vb={.14:"Tr\xE8s discret : gardons, chevesnes",.18:"Polyvalent : perches, truites",.22:"Solide : belles perches, petits brochets",.28:"Brochets et carpes",.35:"Carpes et poissons g\xE9ants"},xb={1:"Tr\xE8s sensible, pour les poissons m\xE9fiants",2:"Polyvalent, le plus courant",4:"Stable, il porte un vif",8:"Gros vif, il p\xEAche loin"},_b={1:"Perches et truites",2:"Polyvalente",3:"Brochets et grosses truites"},yb={10:"Pr\xE8s du bord",20:"Polyvalent",40:"Tr\xE8s loin, il faut une canne puissante"},bb={16:"Asticots, petits gardons",12:"Ver : perches et gardons",8:"Ma\xEFs, belles perches, tanches",4:"Vifs et bouillettes"},Mb={gardon:"float",perche:"float",cuillere:"spoon",vif:"alevin",mouche:"bombette",carpe:"plomb",chevesne:"asticot"},dm={ok:"\u2713",warn:"!",bad:"\u2715",empty:"+",lock:"",opt:""},Qc={bad:0,warn:1,ok:2,info:2},Sb=n=>n.charAt(0).toLowerCase()+n.slice(1),fi=n=>`<svg class="ico" viewBox="0 0 32 32" aria-hidden="true">${n}</svg>`,pi={rod:n=>`<path d="M5 27L27 5" stroke="${n}" stroke-width="2.4" stroke-linecap="round"/><path d="M5 27l5.5-5.5" stroke="#a8825a" stroke-width="5" stroke-linecap="round"/><circle cx="15.5" cy="16.5" r="1.7" fill="none" stroke="#d8d6cf" stroke-width="1.2"/><circle cx="21" cy="11" r="1.3" fill="none" stroke="#d8d6cf" stroke-width="1.2"/>`,reel:'<circle cx="14" cy="18" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="18" r="3.2" fill="currentColor"/><path d="M14 10V5h8M22 18h5v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="25" r="2" fill="#a8825a"/>',line:'<rect x="8" y="5" width="16" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 10.5h12M10 14.5h12M10 18.5h12M10 22.5h12" stroke="#ecebe2" stroke-width="1.4" opacity=".75"/>',float:'<path d="M16 2v8" stroke="#ff7a1a" stroke-width="2.6" stroke-linecap="round"/><path d="M16 9c3.5 0 5.2 5 5.2 8.2 0 3-2.2 8.8-5.2 8.8s-5.2-5.8-5.2-8.8C10.8 14 12.5 9 16 9z" fill="#e0471f"/><path d="M10.8 17.2h10.4c0 3-2.2 8.8-5.2 8.8s-5.2-5.8-5.2-8.8z" fill="#f0ece0"/><path d="M16 26v4" stroke="currentColor" stroke-width="1.6"/>',plomb:'<circle cx="16" cy="5.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 8c4.5 0 7 12 6.5 15.5S9.5 27 9.5 23.5 11.5 8 16 8z" fill="#8d9296" stroke="#c9cdd0" stroke-width="1"/>',spoon:'<g transform="rotate(-28 14 13)"><ellipse cx="14" cy="13" rx="6" ry="9.5" fill="#dcd9cf" stroke="#9a978f"/><rect x="10.5" y="11.5" width="7" height="3" rx="1.5" fill="#9b1d14"/></g><path d="M19 22l3 3.5m0 0c2.2 0 3.2 1.2 3.2 3.2m-3.2-3.2c0 2.2-1.2 3.2-3.2 3.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',bombette:'<path d="M2 16h7.5M22.5 16H30" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="16" r="6.5" fill="rgba(225,240,236,.22)" stroke="#e8f2ee" stroke-width="1.5"/><path d="M9.5 16a6.5 6.5 0 0 0 13 0z" fill="rgba(90,160,180,.85)"/>',leader:'<path d="M16 2v9" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="11" width="5" height="6" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 17v13" stroke="#a8e6ff" stroke-width="1.8" stroke-dasharray="3 2"/>',hook:'<circle cx="19" cy="5" r="2.3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M19 7.3v13.7a6 6 0 0 1-12 0v-2.5l3.6 2.8" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',ver:'<path d="M5 22c3-6 6 2 9-4s6 2 9-4 4-4 4-4" fill="none" stroke="#d98a96" stroke-width="3.6" stroke-linecap="round"/>',asticot:'<ellipse cx="11" cy="11" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(-20 11 11)"/><ellipse cx="20" cy="17.5" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(25 20 17.5)"/><ellipse cx="12.5" cy="23.5" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(-8 12.5 23.5)"/>',mais:'<circle cx="12" cy="12.5" r="5.4" fill="#f2c230" stroke="#b98a12"/><circle cx="19.5" cy="20" r="5.4" fill="#f2c230" stroke="#b98a12"/>',bouillette:'<circle cx="16" cy="17" r="9" fill="#c9855a" stroke="#8a4f2e" stroke-width="1.2"/><circle cx="12.5" cy="13.5" r="2.3" fill="#e4b28a"/>',alevin:'<ellipse cx="14" cy="16" rx="10" ry="4.8" fill="#c3ccc9"/><path d="M23 16l7-5.5v11z" fill="#9fa9a6"/><circle cx="8" cy="15" r="1.4" fill="#1a1a1a"/>',lead:'<path d="M16 2v28" stroke="currentColor" stroke-width="1.4"/><circle cx="16" cy="10.5" r="3.1" fill="#8d9296"/><circle cx="16" cy="17.5" r="3.1" fill="#8d9296"/><circle cx="16" cy="24" r="2.5" fill="#8d9296"/>',depth:'<path d="M3 8.5c3-2 5 2 8 0s5 2 8 0 5 2 8 0" fill="none" stroke="#a9d8dd" stroke-width="1.7"/><path d="M16 12v15m-4.5-4.5L16 27l4.5-4.5" fill="none" stroke="#ffc65c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',drag:'<circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="16" r="4" fill="currentColor"/><path d="M16 3v3.5M16 25.5V29M3 16h3.5M25.5 16H29" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',presets:'<rect x="5" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 11.5h12M10 16h12M10 20.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'},fm="(max-width: 979px), (max-height: 559px)",la=()=>typeof matchMedia=="function"&&matchMedia(fm).matches,wb=()=>typeof matchMedia=="function"&&matchMedia("(max-height: 559px) and (orientation: landscape)").matches,eh=class{constructor({root:e,title:t,fishing:i,progress:s,isTouch:r,onEvent:o}){if(Object.assign(this,{root:e,title:t,fishing:i,progress:s,isTouch:r,onEvent:o||(()=>{})}),this.rig={...s.d.rig},this.g=null,this.note="",this.sel=null,this.sheet=!1,e.addEventListener("click",a=>this._click(a)),e.addEventListener("input",a=>this._input(a)),e.addEventListener("change",a=>this._change(a)),typeof matchMedia=="function"){let a=matchMedia(fm);a.addEventListener&&a.addEventListener("change",()=>this._sheetUI())}}get level(){return this.progress.level}has(e,t){return $t(e,t,this.level,this.progress.d.gift)}lockTxt(e,t,i){return e==="spoon"&&t===1&&!this.progress.d.gift&&this.level<2?"Tuto ou niv. 2":`Niv. ${i}`}analysis(e=this.rig){return Gr(e,{vifs:this.progress.d.vifs})}get off(){return this.g?[]:this.progress.setup.off}_isOn(e,t=this.off){return!Bi.includes(e)||!t.includes(e)}_blocked(e,t=this.off){let i=null;for(let s=ia[e];s;s=ia[s])t.includes(s)&&(i=s);return i}_usable(e,t=this.off){return this._isOn(e,t)&&!this._blocked(e,t)}_dependsOn(e,t){for(let i=ia[e];i;i=ia[i])if(i===t)return!0;return!1}_slotList(e=this.rig.mode){return{parts:["rod","reel","line","term","leader",...Wu(e)?["hook","bait"]:[]],tune:[...e==="flotteur"?["lead","depth"]:[],"drag"]}}_selectable(e){if(e==="presets")return!0;let t=this._slotList();return t.parts.includes(e)||t.tune.includes(e)}_firstMissing(){let e=this.off,t=this._slotList().parts;return Bi.find(i=>e.includes(i)&&t.includes(i))||null}_checksOf(e,t=this.off){return e.checks.filter(i=>{let s=Ju[i.key]||"rod";if(!this._usable(s,t))return!1;let r=pb[i.key];return r&&!this._usable(r,t)?!1:this._reached(i.key)})}_issues(e,t){let i=new Map;for(let s of this._checksOf(e,t))(s.lvl==="bad"||s.lvl==="warn")&&i.set(s.lvl+"|"+s.title,s);return i}render(){this.g||(this.rig={...this.fishing.rig});let e=this.fishing.busy;this.title.textContent="Atelier de montage",!this.g&&(!this.sel||!this._selectable(this.sel))&&(this.sel=this._firstMissing()||"rod");let t=this.sel==="presets";this.root.innerHTML=`
      <div class="ws${this.g?" guiding":""}">
        <div class="wstop">${this.g?"":`
          <div class="wsrack" role="group" aria-label="Porte-cannes">${this._rack()}</div>
          <div class="wsacts">
            <button class="wspbtn${t?" sel":""}" data-sel="presets">${fi(pi.presets)}<span class="lg">Montages tout pr\xEAts</span><span class="sh">Tout pr\xEAts</span></button>
            <button class="primary wsguide" data-g="start" ${e?"disabled":""}>${this.progress.d.guideDone?"":'<span class="new">Nouveau</span> '}<span class="lg">Guide de montage</span><span class="sh">Guide</span></button>
          </div>`}</div>
        ${e?`<p class="warn wsbusy">Ta ligne est \xE0 l'eau : ram\xE8ne-la (${lt.device==="touch"?"<b>Ramener</b>":Re("reel")}) pour changer ton montage.</p>`:""}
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
      </div>`,this._slots(),this._cat(),this._live(),this._sheetUI()}_refresh(e=!0){let t=this.root.querySelector(".wsrack");t&&(t.innerHTML=this._rack()),this._slots(),this._cat(e),this._live()}_rack(){let e=this.progress.d,t=this.fishing.busy;return e.setups.map((i,s)=>{let r=this.progress.missing(s),o=i.off.includes("rod")?"empty":r.length?"bad":"ok",a=o==="empty"?"Vide":o==="bad"?`Il manque ${r.length} pi\xE8ce${r.length>1?"s":""}`:`${Xn[i.rig.rod].short} \xB7 ${this._short(i.rig)}`,l=s===e.active,c={empty:"vide",bad:"pas pr\xEAte",ok:"pr\xEAte"}[o];return`<button class="rk st-${o}${l?" on":""}" data-setup="${s}" ${l?'aria-current="true"':""} ${t&&!l?"disabled":""} aria-label="Canne ${s+1}, ${c}${l?", en main":""}"><i class="dot"></i><span><b>Canne ${s+1}</b><em>${It(a)}</em></span>${l?"<small>En main</small>":""}</button>`}).join("")}_short(e){return e.mode==="leurre"?`cuill\xE8re n\xB0${e.spoon}`:e.mode==="bombette"?"mouche":`${e.mode==="fond"?"fond":"flotteur"} \xB7 ${xs[e.bait].toLowerCase()}`}_icon(e,t=this.rig){return fi(e==="rod"?pi.rod(ed[t.rod]):e==="term"?pi[mb[t.mode]]:e==="bait"?pi[t.bait]:pi[e])}_val(e,t){let i=t.rig;switch(e){case"rod":return[t.rod.short,`puissance ${t.rod.cw[0]}\u2013${t.rod.cw[1]} g`];case"reel":return[t.reel.name.replace(/^Moulinet /,""),`frein ${t.reel.maxDrag} kg max`];case"line":return[qt(i.line),`${Qt(t.mainKg)} \xB7 ${t.capacity} m`];case"term":return i.mode==="flotteur"?[`${i.float} g`,"portance"]:i.mode==="fond"?[`${i.plomb} g`,"plomb coulissant"]:i.mode==="leurre"?[`n\xB0${i.spoon}`,Sn(Hs[i.spoon-1].g)]:[`${i.bombette} g`,"avec une mouche"];case"leader":return i.leader==="aucun"?["Aucun","facultatif"]:i.leader==="acier"?["Acier","9 kg, anti-dents"]:["Fluoro",qt(t.leaderD)];case"hook":return[`n\xB0${i.hook}`,["petit","moyen","gros","tr\xE8s gros"][(t.hookSize||2)-1]];case"bait":return[xs[i.bait],i.bait==="alevin"?`${this.progress.d.vifs} dans le seau`:am[i.bait]];case"lead":return[$s(i.lead),`${Math.round(i.lead/i.float*100)} % de la portance`];case"depth":return[`${Ot(i.depth)} m`,"sous le flotteur"];default:return[Qt(i.drag),`${Math.round(t.dragRatio*100)} % de la solidit\xE9`]}}_slots(){let e=this.root.querySelector(".wsslots");if(!e)return;let t=this.analysis(),i=this._checksOf(t),{parts:s,tune:r}=this._slotList();e.innerHTML=`<h5>Pi\xE8ces</h5>${s.map(o=>this._slotBtn(o,t,i)).join("")}<h5>R\xE9glages</h5>${r.map(o=>this._slotBtn(o,t,i)).join("")}`}_slotBtn(e,t,i){let s=t.rig,r=this._isOn(e),o=e==="term"&&r?hm[s.mode]:Jc[e],a=null,l="",c="",h=!1,d=!1;if(this.g){let f=Tn[this.g.i];d=f.sec===e||(f.also||[]).includes(e),this.g.i<Zi[gb[e]]?(a="lock",l="\xC0 venir",c="plus tard dans le guide",h=!0):h=!d}if(!a){let f=this._blocked(e);if(f)a="lock",l="Pas encore",c=`monte d'abord ${Zn(f,s.mode)}`;else if(!r)a="empty",l="Vide",c=this.isTouch?"touche pour choisir":"choisis une pi\xE8ce";else{[l,c]=this._val(e,t);let g=i.filter(_=>Ju[_.key]===e).sort((_,p)=>Qc[_.lvl]-Qc[p.lvl]);a=g.length?g[0].lvl==="info"?"ok":g[0].lvl:"ok",e==="leader"&&s.leader==="aucun"&&a==="ok"&&(a="opt")}}let u=this.g?d:this.sel===e;return`<button class="slot st-${a}${u?" sel":""}${d?" focus":""}" data-slot="${e}" ${h?"disabled":""} aria-label="${It(o)} : ${It(l)}, ${It(c)}"><span class="sic">${this._icon(e)}</span><span class="stx"><small>${It(o)}</small><b>${It(l)}</b><em>${It(c)}</em></span><span class="sst" aria-hidden="true">${dm[a]}</span></button>`}_cat(e=!1){let t=this.root.querySelector(".wscat");if(!t)return;let i=t.scrollTop;t.innerHTML=this.g?this._catGuide():this.sel==="presets"?this._catPresets():this._catSlot(this.sel),t.scrollTop=e?i:0}_catHead(e,t,i){return`<div class="cathead"><span class="sic">${e}</span><div class="cht"><small>${t}</small><h4>${It(i)}</h4></div><button class="catx" data-sheet="close" aria-label="Fermer le catalogue">\u2715</button></div>`}_catSlot(e){let t=this.analysis(),i=t.rig,s=this.fishing.busy,r=this._isOn(e),o=this._blocked(e),a=cm.includes(e),l=e==="term"&&r?hm[i.mode]:Jc[e],c=this._catHead(this._icon(e),`Canne ${this.progress.d.active+1} \xB7 ${a?"r\xE9glage":r?"emplacement":"emplacement vide"}`,l),h=um[e];if(c+=`<p class="help">${typeof h=="function"?h(t):h}</p>`,o&&(c+=`<div class="catblk"><span>Monte d'abord ${Zn(o,i.mode)}.</span><button data-slot="${o}">${Jc[o]}</button></div>`),a)return c+(o?"":this._tune(e,t));if(r&&!o&&e!=="leader"&&!s){let u=this._slotList().parts,g=Bi.filter(p=>this._dependsOn(p,e)&&this._isOn(p)&&u.includes(p)).length,_=g>1?"s":"";c+=`<button class="catrm" data-rm="${e}">${e==="rod"?"D\xE9monter toute la canne":`Retirer ${Zn(e,i.mode)}${g?` <small>et ${g} pi\xE8ce${_} mont\xE9e${_} dessus</small>`:""}`}</button>`}let d=this._issues(t,this.off);for(let u of this._items(e))c+=`<div class="cgroup">${u.title?`<h5>${u.title}</h5>`:""}<div class="items">${u.items.map(f=>this._itemBtn(f,e,t,d,!!o||s)).join("")}</div></div>`;return c}_items(e){let t=this.rig,i=(r,o,a,l,c,h,d,u)=>({k:r,v:String(o),name:a,stats:l,desc:c,has:h,lock:d,icon:u}),s=wn[t.reel];switch(e){case"rod":return[{items:Object.values(Xn).map(r=>i("rod",r.id,r.name,`Puissance ${r.cw[0]}\u2013${r.cw[1]} g \xB7 frein max ${r.maxDrag} kg`,r.desc.replace(/\s*Puissance .*$/,""),this.has("rod",r.id),this.lockTxt("rod",r.id,r.level),fi(pi.rod(ed[r.id]))))}];case"reel":return[{items:Object.values(wn).map(r=>i("reel",r.id,r.name,`Frein max ${r.maxDrag} kg \xB7 ${Math.round(r.k/(t.line*t.line))} m de ${qt(t.line)}`,r.desc,this.has("reel",r.id),this.lockTxt("reel",r.id,r.level),fi(pi.reel)))}];case"line":return[{items:Uc.map(r=>i("line",r.d,`Nylon ${qt(r.d)}`,`Solidit\xE9 ${Qt(Nc(r.d))} \xB7 ${Math.round(s.k/(r.d*r.d))} m sur le ${s.short}`,vb[r.d],this.has("line",r.d),this.lockTxt("line",r.d,r.level),fi(pi.line)))}];case"term":{let r=[{title:"Flotteurs \xB7 app\xE2t naturel",items:kc.map(c=>i("term","flotteur:"+c.g,`Flotteur ${c.g} g`,`Portance ${c.g} g`,xb[c.g],this.has("float",c.g),this.lockTxt("float",c.g,c.level),fi(pi.float)))}];if(this.g)return r;let o=this.has("mode","fond"),a=this.has("mode","leurre"),l=this.has("mode","bombette");return r.push({title:"Plombs de fond",items:Qo.map(c=>i("term","fond:"+c.g,`Plomb ${c.g} g`,"Pos\xE9 au fond, surveille le scion",yb[c.g],o&&this.has("plomb",c.g),`Niv. ${Math.max(3,c.level)}`,fi(pi.plomb)))}),r.push({title:"Leurres",items:Hs.map(c=>i("term","leurre:"+c.n,`Cuill\xE8re n\xB0${c.n}`,`${c.g} g \xB7 \xE0 mouliner`,_b[c.n],a&&this.has("spoon",c.n),this.lockTxt("spoon",c.n,c.level),fi(pi.spoon)))}),r.push({title:"Bombette et mouche",items:Gu.map(c=>i("term","bombette:"+c.g,`Bombette ${c.g} g`,"Mouche en surface",c.g<=6?"Pour une canne l\xE9g\xE8re":"Lance plus loin",l,`Niv. ${c.level}`,fi(pi.bombette)))}),r}case"leader":{let r=qt(Math.max(.12,Math.round((t.line-.02)*100)/100)),o={aucun:["Fil direct jusqu'au bout","Le plus simple"],fluoro:[`Fluorocarbone ${r}`,"Plus fin et plus discret ; si \xE7a accroche, tu ne perds que lui"],acier:["C\xE2ble d'acier, 9 kg","Les dents du brochet ne le coupent pas"]};return[{items:Object.values(Jo).map(a=>i("leader",a.id,a.id==="aucun"?"Aucun bas de ligne":a.id==="fluoro"?"Fluoro fin":"Bas de ligne acier",o[a.id][0],o[a.id][1],this.has("leader",a.id),`Niv. ${a.level}`,fi(pi.leader)))}]}case"hook":return[{items:jo.map(r=>i("hook",r.n,`Hame\xE7on n\xB0${r.n}`,["Petit","Moyen","Gros","Tr\xE8s gros"][r.size-1],bb[r.n],this.has("hook",r.n),this.lockTxt("hook",r.n,r.level),fi(pi.hook)))}];default:{let r=this.progress.d.vifs;return[{items:(zr[t.mode]||zr.flotteur).map(o=>i("bait",o,o==="alevin"?"Alevin (vif)":xs[o],o==="alevin"&&this.has("bait",o)?`${r} vif${r>1?"s":""} dans le seau`:`Pour : ${am[o]}`,o==="alevin"?"Garde de petits gardons ou perches pour remplir le seau":"",this.has("bait",o),`Niv. ${Vu[o]}`,fi(pi[o])))}]}}}_isItemOn(e){let t=this.rig;if(e.k==="term"){let[i,s]=e.v.split(":");return t.mode===i&&String(t[ju[i]])===s}return String(t[e.k])===e.v}_itemBtn(e,t,i,s,r){let o=this._isOn(t)&&this._isItemOn(e),a=null;e.has&&!r&&!this.g&&(a=o?this._fitOn(t,i):this._fit(e.k,e.v,t,s));let l=a?`<span class="fit ${a.lvl}">${dm[a.lvl]} ${It(a.text)}</span>`:"",c=o?'<span class="itag">Mont\xE9</span>':e.has?"":`<span class="itag lock">${It(e.lock)}</span>`;return`<button class="item${o?" on":""}${a?" f-"+a.lvl:""}" data-k="${e.k}" data-v="${It(e.v)}" ${!e.has||r?"disabled":""}><span class="iic">${e.icon}</span><span class="itx"><b>${It(e.name)}</b><em>${It(e.stats)}</em>${e.desc?`<small>${It(e.desc)}</small>`:""}${l}</span>${c}</button>`}_fitOn(e,t){let i=this._checksOf(t).filter(s=>Ju[s.key]===e&&(s.lvl==="bad"||s.lvl==="warn")).sort((s,r)=>Qc[s.lvl]-Qc[r.lvl]);return i.length?{lvl:i[0].lvl,text:i[0].title}:{lvl:"ok",text:"Va bien avec ton montage"}}_fit(e,t,i,s){let r=Yn(this._mutate({...this.rig},e,t),this.level,this.progress.d.gift),o=this.off.filter(u=>u!==i),a=this._issues(this.analysis(r),o),l=[...a.entries()].filter(([u])=>!s.has(u)).map(([,u])=>u),c=l.find(u=>u.lvl==="bad"),h=l.find(u=>u.lvl==="warn");if(c)return{lvl:"bad",text:c.title};if(h)return{lvl:"warn",text:h.title};let d=[...s.entries()].filter(([u])=>!a.has(u)).map(([,u])=>u);return d.length?{lvl:"ok",text:"R\xE8gle : "+Sb(d[0].title)}:{lvl:"ok",text:"Compatible"}}_slider(e,t,i,s,r,o,a,l){let c=this.fishing.busy?"disabled":"";return`<div class="sl">
      <button class="stp" data-k="${e}" data-d="${-r}" aria-label="${t} : moins" ${c}>\u2212</button>
      <span class="slw">${l?`<i class="zone" style="left:${bs((l[0]-i)/(s-i))};width:${bs((l[1]-l[0])/(s-i))}"></i>`:""}<input type="range" data-k="${e}" min="${i}" max="${s}" step="${r}" value="${o}" aria-label="${t}" ${c}></span>
      <button class="stp" data-k="${e}" data-d="${r}" aria-label="${t} : plus" ${c}>+</button>
      <output data-o="${e}">${a}</output></div>`}_tune(e,t){let i=t.rig,s=this.fishing.busy?"disabled":"",r='<div class="tune">';if(e==="lead"){let o=Math.max(2,Math.round(i.float*1.5)),a=i.float<=1?.05:.1;r+=this._slider("lead","Plomb\xE9e",0,o,a,i.lead,this._out("lead",t),[i.float*.85,i.float]),this.g||(r+=`<div class="quick"><button data-quick="lead" data-val="${Math.round(i.float*.92/a)*a}" ${s}>\xC9quilibrer : ${$s(Math.round(i.float*.92/a)*a)}</button></div>`)}else if(e==="depth"){if(r+=this._slider("depth","Profondeur",.3,8,.1,i.depth,this._out("depth",t)),!this.g){let o=this.fishing.lastCast,a=o&&o.ok&&o.depth>.5?o.depth:null,l=[["Sous la surface",.8],["Entre deux eaux",2.5],[a?"Pr\xE8s du fond (sonde)":"Pr\xE8s du fond",a?Math.max(.5,a-.3):4.5]];r+=`<div class="quick">${l.map(([c,h])=>`<button data-quick="depth" data-val="${Math.round(h*10)/10}" ${s}>${c} \xB7 ${Ot(h)} m</button>`).join("")}</div>`}}else{let o=t.reel.maxDrag,a=Math.min(o,Math.round(t.strength/3*10)/10);r+=this._slider("drag","Frein",.2,o,.1,i.drag,this._out("drag",t),[Math.min(o,t.strength*.25),Math.min(o,t.strength*.4)]),this.g||(r+=`<div class="quick"><button data-quick="drag" data-val="${a}" ${s}>Un tiers : ${Qt(a)}</button></div>`)}return r+"</div>"}_catPresets(){let e=this.fishing.busy,t=lt.device==="kbm",i=this._catHead(fi(pi.presets),`Canne ${this.progress.d.active+1}`,"Montages tout pr\xEAts")+`<p class="help">${um.presets}</p><div class="items">`;return i+=Bc.map((s,r)=>{let o=!!ta(s.id,this.level,this.progress.d.gift);return`<button class="item pre" data-preset="${s.id}" ${o&&!e?"":"disabled"}><span class="iic">${fi(pi[Mb[s.id]])}</span><span class="itx"><b>${t?`<kbd>${r+1}</kbd> `:""}${It(s.name)}</b><small>${It(s.desc)}</small></span>${o?"":'<span class="itag lock">Verrouill\xE9</span>'}</button>`}).join(""),i+"</div>"}_catGuide(){let e=Tn[this.g.i],t="";if(e.sec){let i=this.analysis();for(let s of[e.sec,...e.also||[]]){if(t+=`<div class="gsec" data-sec="${s}"><h5>${s==="term"?"Flotteurs":Jc[s]}</h5>`,cm.includes(s))t+=this._tune(s,i);else for(let r of this._items(s))t+=`<div class="items">${r.items.map(o=>this._itemBtn(o,s,i,null,this.fishing.busy)).join("")}</div>`;t+="</div>"}}return`<div class="gbar"><b>Guide \xB7 \xE9tape ${this.g.i+1}/${Tn.length}</b><span class="gprog"><i style="width:${bs(this.g.i/(Tn.length-1))}"></i></span><button data-g="quit">Quitter</button></div>${this._bubble(e,t)}`}_bubble(e,t=""){let i=this.analysis(),s=e.ok?e.ok(this,i):!0,r="";e.ok&&(s?r=`<p class="gok">\u2713 ${e.okText(i,this)}</p>`:this.g.msg?r=`<p class="gno">${this.g.msg}</p>`:e.hint&&this._touchedStep(e)&&(r=`<p class="gno">${e.hint(i,this)}</p>`));let o=e.btn?`<button class="primary" data-g="next">${e.btn}</button>`:`<button class="${s?"primary":""}" data-g="next" ${s?"":"disabled"}>Suivant</button>`,a=e.id==="thread"?`<div class="rings" role="group" aria-label="Anneaux de la canne">${[2,0,4,1,3].map(l=>{let c=Math.round(Qu[l][1]*4.2),h=l<this.g.threaded;return`<button class="ringbtn${h?" done":""}" data-ring="${l}" ${h?"disabled":""} aria-label="Anneau ${["le plus gros","gros","moyen","petit","le plus petit"][l]}"><i style="width:${c}px;height:${c}px"></i></button>`}).join("")}</div>`:"";return`<div class="gbub" data-step="${e.id}"><h4>${It(e.title)}</h4><p class="gt">${e.text}</p>${a}${t}<div class="gfb">${r}</div><div class="gbtn">${o}</div></div>`}_touchedStep(e){return e.id==="lead"?this.rig.lead>0:e.id==="depth"?this.g.touched.depth:e.id==="drag"?this.g.touched.drag:e.id==="term"?this.g.touched.leader||this.g.touched.hook:!1}_out(e,t){let i=this.rig;return e==="lead"?`${$s(i.lead)} \xB7 ${Math.round(i.lead/i.float*100)} %`:e==="depth"?`${Ot(i.depth)} m`:`${Qt(i.drag)} \xB7 ${Math.round(t.dragRatio*100)} %`}_live(){let e=this.analysis(),t=this.root.querySelector(".wsdiag");if(!t)return;let i=this.fishing.lastCast,s=i&&i.ok&&i.depth>.5;t.innerHTML=fb(e,{gi:this.g?this.g.i:null,threaded:this.g?this.g.threaded:5,hl:this.g?this._hl():null,bottom:s?i.depth:5,sonde:s,off:this.off}),this.root.querySelector(".wsstate").innerHTML=this._state(e),this.root.querySelector(".wsstats").innerHTML=this._stats(e),this.root.querySelector(".wschecks").innerHTML=this._checks(e);for(let r of this.root.querySelectorAll("output[data-o]"))r.textContent=this._out(r.dataset.o,e);if(this.g){let r=Tn[this.g.i],o=this.root.querySelector(".gbub");if(o&&r.ok){let a=document.createElement("div");a.innerHTML=this._bubble(r);let l=a.firstElementChild;o.querySelector(".gfb").innerHTML=l.querySelector(".gfb").innerHTML,o.querySelector(".gbtn").innerHTML=l.querySelector(".gbtn").innerHTML;let c=o.querySelector(".rings"),h=l.querySelector(".rings");c&&h&&(c.innerHTML=h.innerHTML)}}}_hl(){let e=Tn[this.g.i].id;return{rod:"rod",reel:"reel",line:"line",thread:"rings",float:"float",lead:"lead",term:"hook",bait:"bait",depth:"depth",drag:"drag"}[e]||null}_state(e){if(this.g)return"";let t=this.progress.missing(),i=this.progress.d.active+1,s,r,o;if(t.includes("rod"))s="empty",r=`Canne ${i} : porte-canne vide`,o="Choisis une canne pour commencer le montage.";else if(t.length)s="bad",r=`Canne ${i} pas pr\xEAte`,o=`Il manque ${Hr(t.map(a=>Zn(a,e.mode)))}.`;else{let a=this._checksOf(e),l=a.filter(h=>h.lvl==="bad").length,c=a.filter(h=>h.lvl==="warn").length;s="ok",r=`Canne ${i} pr\xEAte \xE0 p\xEAcher`,o=l?`${l} probl\xE8me${l>1?"s":""} : lis les conseils du moniteur.`:c?`${c} point${c>1?"s":""} \xE0 am\xE9liorer.`:"Montage bien \xE9quilibr\xE9."}return`<div class="wsst ${s}"><i class="dot"></i><div><b>${r}</b><span>${o}</span></div></div>${this.note?`<p class="wsnote">${this.note}</p>`:""}`}_stats(e){if(!this.g&&this.progress.missing().length)return'<p class="wsmiss">Monte toutes les pi\xE8ces pour voir les jauges : poids \xE0 lancer, plomb\xE9e, frein, distance\u2026</p>';let t=e.rig,i=(d,u,f,g,_,p,m,y)=>`<div class="gg">
      <div class="gl"><span>${d}</span><b class="${y}">${u}</b></div>
      <div class="gb"><i class="gz" style="left:${bs(g[0]/f)};width:${bs((g[1]-g[0])/f)}"></i>${_<f?`<i class="gr" style="left:${bs(_/f)}"></i>`:""}<i class="gm ${y}" style="left:${bs(p/f)}"></i></div>
      <div class="gs">${m}</div></div>`,s=(d,u,f)=>`<div class="sb"><span>${d}</span><em>${f}</em><i><b style="width:${bs(u)}"></b></i></div>`,r=e.rod.cw,o=e.overload?"bad":e.castW<r[0]||e.castW>r[1]?"warn":"ok",a=i("Poids \xE0 lancer",Sn(e.castW),Math.max(r[1]*1.5,e.castW*1.1),r,r[1]*1.2,e.castW,`Puissance de la canne : ${r[0]} \xE0 ${r[1]} g`,o);if(e.float&&(!this.g||this.g.i>=Zi.lead)){let d=e.balance.state;a+=i("Plomb\xE9e / portance",`${$s(t.lead)} / ${t.float} g`,t.float*1.35,[t.float*.85,t.float],t.float*1.04,Math.min(t.lead,t.float*1.35),{parfait:"Seule l'antenne d\xE9passe",moyen:"Il d\xE9passe trop de l'eau",sous:"Il se couche sur l'eau",coule:"Il coule !"}[d],d==="parfait"?"ok":d==="coule"?"bad":"warn")}let l=e.dragRatio>.6?"bad":e.dragRatio>.45||e.dragRatio<.18?"warn":"ok";(!this.g||this.g.i>=Zi.drag)&&(a+=i("Frein",`${Qt(t.drag)} \xB7 ${Math.round(e.dragRatio*100)} %`,e.strength,[e.strength*.25,e.strength*.4],e.strength*.6,Math.min(t.drag,e.strength),`Le fil casse \xE0 ${Qt(e.strength)}${e.weakest==="leader"?" (bas de ligne)":""}`,l));let c=e.scores.discret,h=e.fond?s("Scion",e.scores.sens,e.tipSens>=1.5?"tr\xE8s sensible":e.tipSens>=1?"sensible":"raide"):"";return a+=`<div class="sbs">${s("Distance",e.scores.dist,`\u2248 ${Math.round(e.castDist+4)} m`)}${s("Solidit\xE9",e.scores.solid,Qt(e.strength))}${s("Discr\xE9tion",c,c>.7?"tr\xE8s discret":c>.45?"discret":c>.25?"assez visible":"tr\xE8s visible")}${s("Fil en bobine",Math.min(1,e.capacity/400),e.capacity+" m")}${h}</div>`,a}_reached(e){if(!this.g)return!0;let t={rod:"rod",reel:"reel",line:"line",float:"float",lead:"lead",leader:"term",hook:"term",bait:"bait",depth:"depth",drag:"drag"}[e];return!t||this.g.i>Zi[t]||this.g.i===Zi[t]&&this._stepOk()}_stepOk(){let e=Tn[this.g.i];return!e.ok||!!e.ok(this,this.analysis())}_checks(e){let t={bad:"\u2715",warn:"!",ok:"\u2713",info:"i"},i={bad:0,warn:1,ok:2,info:3},s=this._checksOf(e).sort((l,c)=>i[l.lvl]-i[c.lvl]);if(!s.length)return"";let r=s.filter(l=>l.lvl==="bad").length,o=s.filter(l=>l.lvl==="warn").length;return`<h4>Conseils du moniteur \xB7 ${r?`<b class="bad">${r} probl\xE8me${r>1?"s":""}</b>`:o?`<b class="warn">${o} point${o>1?"s":""} \xE0 am\xE9liorer</b>`:'<b class="ok">Montage \xE9quilibr\xE9</b>'}</h4><ul>${s.map(l=>`<li class="${l.lvl}"><span class="ci" aria-hidden="true">${t[l.lvl]}</span><div><b>${It(l.title)}</b> ${It(l.text)}</div></li>`).join("")}</ul>`}_sheetUI(){let e=this.root.querySelector(".ws");if(!e)return;let t=!!this.g||this.sheet;e.classList.toggle("sheet",t);let i=t&&!this.g&&la();for(let s of e.querySelectorAll(".wstop, .wsslots, .wsview, .wsstats, .wschecks"))s.toggleAttribute("inert",i)}_openSheet(e){if(this.sheet=e&&la(),this._sheetUI(),this.sheet)this._showDiagram();else if(lt.device==="pad"){let t=this.root.querySelector(`.slot[data-slot="${this.sel}"]`)||this.root.querySelector(".wspbtn");t&&lt.focusEl(t)}}_showDiagram(){let e=this.root.closest(".mcard"),t=this.root.querySelector(".wsview");if(!e||!t||!la()||wb())return;let i=t.getBoundingClientRect().top-e.getBoundingClientRect().top;i>24&&(e.scrollTop+=i)}back(e=!1){if(!this.g&&this.sheet&&la())return this._openSheet(!1),!0;let t=document.activeElement;if(e&&!this.g&&t&&t.closest&&t.closest(".wscat")){let i=this.root.querySelector(`.slot[data-slot="${this.sel}"]`)||this.root.querySelector(".wspbtn");if(i)return lt.focusEl(i),!0}return!1}select(e){if(this.g||!this._selectable(e))return;let t=this.sel!==e;this.sel=e;for(let s of this.root.querySelectorAll(".slot"))s.classList.toggle("sel",s.dataset.slot===e);let i=this.root.querySelector(".wspbtn");if(i&&i.classList.toggle("sel",e==="presets"),t&&this._cat(),this._openSheet(!0),lt.device==="pad"){let s=this.root.querySelector(".wscat .item.on:not([disabled])")||this.root.querySelector(".wscat button:not([disabled]):not(.catx)");s&&lt.focusEl(s)}}_apply(e=!0){this.rig=Yn(this.rig,this.level,this.progress.d.gift),!this.g&&(this.fishing.setRig(this.rig,e),this.rig={...this.fishing.rig})}_mutate(e,t,i){if(t==="term"){let o=String(i),a=o.indexOf(":"),l=o.slice(0,a),c=Number(o.slice(a+1));return this._mutate(e,"mode",l),l==="flotteur"?this._mutate(e,"float",c):e[ju[l]]=c,e}hb.has(t)&&(i=Number(i));let s=e[t],r=!this.g;return e[t]=i,t==="float"&&s!==i&&r&&s>0&&(e.lead=Math.round(e.lead/s*i*20)/20),t==="bait"&&i==="alevin"&&r&&(e.float<4&&this.has("float",4)&&(e.float=4,e.lead=3.6),e.hook!==4&&this.has("hook",4)&&(e.hook=4)),t==="bait"&&i==="bouillette"&&r&&e.hook>8&&(e.hook=8),t==="mode"&&i==="fond"&&s!=="fond"&&r&&!zr.fond.includes(e.bait)&&(e.bait="ver"),e}set(e,t){if(this.fishing.busy||!this.g&&this._blocked(e))return;let i=!this.g&&Bi.includes(e)&&this.off.includes(e);if(this._mutate(this.rig,e,t),this.g&&(this.g.touched[e==="term"?ju[this.rig.mode]:e]=!0,this.g.msg=""),this.note="",i&&this.progress.setOff(this.off.filter(r=>r!==e),!1),i&&e==="line"){let r=this.analysis(Yn(this.rig,this.level,this.progress.d.gift)).strength;this.rig.drag=Math.min(wn[this.rig.reel].maxDrag,Math.round(r/3*10)/10)}this._apply();let s=!1;if(i){let r=this._firstMissing();r&&(this.sel=r,s=!0)}this._refresh(!s),this._focusAfter(s?".wscat .item:not([disabled])":`.item[data-k="${e}"][data-v="${t}"]`),this.onEvent("rig",this.rig)}remove(e){if(this.fishing.busy||this.g||!Bi.includes(e))return;let t=new Set(this.off);t.add(e);for(let i of Bi)this._dependsOn(i,e)&&t.add(i);this.progress.setOff([...t],!1),this.note="",this._apply(),this._refresh(!0),this._focusAfter(".wscat .item:not([disabled])"),this.onEvent("rig",this.rig)}selectSetup(e){this.g||e===this.progress.d.active||this.fishing.busy||(this.fishing.selectSetup(e),this.rig={...this.fishing.rig},this.note="",this.sel=this._firstMissing()||this.sel,this.render(),this._focusAfter(`.rk[data-setup="${e}"]`),this.onEvent("setup",e))}_focusAfter(e){let t=this.root.querySelector(e);t&&(lt.device==="pad"?lt.focusEl(t):this._kbd&&t.focus({preventScroll:!0}))}_quick(e,t){this.fishing.busy||(this.rig[e]=Number(t),this._apply(!0),this._slots(),this._cat(!0),this._live(),this.onEvent("rig",this.rig))}preset(e){if(this.fishing.busy||this.g)return!1;let t=ta(e,this.level,this.progress.d.gift);if(!t)return!1;this.rig=t,this.progress.setOff([],!1),this._apply();let i=Bc.find(s=>s.id===e);return this.note=`<b>${It(i.name)}</b> mont\xE9 sur la canne ${this.progress.d.active+1} : ${It(i.desc)}`,this.sheet=!1,this.render(),this.onEvent("preset",e),!0}presetIndex(e){let t=Bc[e];return t?this.preset(t.id):!1}startGuide(){if(this.fishing.busy)return;this.saved={...this.fishing.rig};let e=this.fishing.rig;this.rig=Yn({...Oi,rod:e.rod,reel:e.reel,line:e.line,mode:"flotteur",lead:0,depth:1,leader:"aucun",hook:12,bait:"ver",drag:99},this.level,this.progress.d.gift),this.g={i:0,threaded:0,touched:{},msg:""},this.render(),this._showDiagram()}quitGuide(e=!0){this.g&&(this.g=null,this.sheet=!1,e&&this.saved&&this.fishing.setRig(this.saved),this.render())}nextStep(){let e=this.g;if(!e)return;let t=Tn[e.i];if(t.ok&&!t.ok(this,this.analysis()))return;if(e.i===Tn.length-1){this._finishGuide();return}e.i++,e.msg="",this.render();let i=this.root.querySelector(".slot.focus");if(i&&!la()&&i.scrollIntoView({block:"nearest"}),this._showDiagram(),lt.device==="pad"){let s=this.root.querySelector('.wscat .item:not([disabled]), .wscat .ringbtn:not([disabled]), .wscat .stp:not([disabled]), .wscat [data-g="next"]:not([disabled])');s&&lt.focusEl(s)}}_finishGuide(){let e={...this.rig};this.g=null,this.sheet=!1,this.progress.setOff([],!1),this.fishing.setRig(e),this.rig={...this.fishing.rig};let t=this.progress.finishGuide(),i=t.challenge?`D\xE9fi r\xE9ussi : <b>${It(t.challenge.name)}</b> (+${t.challenge.xp} XP). `:"";t.levelUp&&(i+=`<b>Niveau ${t.levelUp} !</b> `),t.unlocked.length&&(i+=`D\xE9bloqu\xE9 : ${t.unlocked.map(s=>`<b>${It(s)}</b>`).join(", ")}. `),t.vifGift&&(i+="Cadeau : <b>6 alevins</b> dans ton seau \xE0 vifs. "),this.note=i+"Ta canne est mont\xE9e, va p\xEAcher !",this.render(),this.onEvent("guide",t)}_thread(e){let t=this.g;if(!(!t||t.i!==Zi.thread||t.threaded>=5)){if(e===t.threaded)t.threaded++,t.msg="";else{if(e<t.threaded)return;t.msg=t.threaded===0?"Pas celui-l\xE0 : commence par le plus gros anneau, pr\xE8s du moulinet.":"Tu as saut\xE9 un anneau ! Il faut les passer tous, du plus gros au plus petit."}this._live()}}_click(e){let t=e.target;this._kbd=e.detail===0;let i=t.closest&&t.closest("[data-ring]");if(i){this._thread(Number(i.getAttribute("data-ring")));return}if(t.closest("[data-sheet]")){this._openSheet(!1);return}let s=t.closest("button");if(!s||s.disabled)return;let r=s.dataset;if(r.g==="start"){this.startGuide();return}if(r.g==="quit"){this.quitGuide();return}if(r.g==="next"){this.nextStep();return}if(r.setup!==void 0){this.selectSetup(Number(r.setup));return}if(r.sel){this.select(r.sel);return}if(r.slot){this.select(r.slot);return}if(r.rm){this.remove(r.rm);return}if(r.quick){this._quick(r.quick,r.val);return}if(r.preset){this.preset(r.preset);return}if(r.k&&s.classList.contains("item")){this.set(r.k,r.v);return}if(s.classList.contains("stp")){let o=r.k,a=this.root.querySelector(`input[data-k="${o}"]`);if(!a||this.fishing.busy)return;let l=Number(r.d),c=Math.min(Number(a.max),Math.max(Number(a.min),Math.round((this.rig[o]+l)/Math.abs(l))*Math.abs(l)));a.value=String(c),this._slide(o,c,!0)}}_input(e){let t=e.target;t.type!=="range"||!t.dataset.k||this._slide(t.dataset.k,Number(t.value),!1)}_change(e){let t=e.target;t.type!=="range"||!t.dataset.k||(this._apply(!0),this.onEvent("rig",this.rig))}_slide(e,t,i){this.fishing.busy||(this.rig[e]=Math.round(t*100)/100,this.g&&(this.g.touched[e]=!0,this.g.msg=""),this.rig=Yn(this.rig,this.level,this.progress.d.gift),this.g||(this.fishing.setRig(this.rig,i),this.rig={...this.fishing.rig}),this._slots(),this._live())}onClose(){this.note="",this.sheet=!1}};var pm=n=>`<kbd>${n}</kbd>`,ca={x:Ne.x+Ne.ux*(Ne.len+13)+Ne.uz*4,z:Ne.z+Ne.uz*(Ne.len+13)-Ne.ux*4},Eb=new C(Ne.x+Ne.ux*(Ne.len-1.5),Ne.top+.9,Ne.z+Ne.uz*(Ne.len-1.5)),Lt=[{id:"intro",info:!0,title:"Bienvenue au lac !",d:`Ce tutoriel t'apprend tout le jeu, une \xE9tape \xE0 la fois : se d\xE9placer, lancer, ferrer, combattre un poisson, puis tout le reste. Chaque \xE9tape se valide toute seule quand tu la r\xE9ussis.<br>Appuie sur ${Re("next")} pour continuer. ${Re("skip")} passe une \xE9tape.`,t:"Ce tutoriel t'apprend tout le jeu, une \xE9tape \xE0 la fois. Chaque \xE9tape se valide toute seule quand tu la r\xE9ussis.<br><b>R\xE9duire</b> range ce panneau, <b>Passer</b> saute une \xE9tape."},{id:"look",title:"Regarder autour de toi",d:"Bouge la souris pour tourner la t\xEAte. Fais un tour d'horizon !",p:`Pousse le stick droit ${Re("look")} pour tourner la t\xEAte. Fais un tour d'horizon !`,t:"Fais glisser ton doigt sur la moiti\xE9 droite de l'\xE9cran pour tourner la t\xEAte.",enter:n=>{n.s.l0=n.player.lookAmount},check:n=>n.player.lookAmount-n.s.l0>(n.isTouch?1.5:2.2)},{id:"walk",title:"Marcher",d:`Marche avec ${Re("move")} (ou les fl\xE8ches) : avancer, reculer, aller sur les c\xF4t\xE9s.`,p:`Pousse le stick gauche ${Re("move")} pour marcher.`,t:"Pose ton pouce dans le cercle en bas \xE0 gauche, puis fais-le glisser vers o\xF9 tu veux aller.",enter:n=>{n.s.m0=n.player.moved},check:n=>n.player.moved-n.s.m0>8},{id:"run",title:"Courir",d:`Maintiens ${Re("run")} en avan\xE7ant pour courir.`,p:`Pousse le stick gauche \xE0 fond et clique dessus ${Re("run")} pour courir.`,t:"Pousse ton pouce jusqu'au bord du cercle, ou active le bouton <b>Courir</b>.",enter:n=>{n.s.r0=n.player.ranTime},check:n=>n.player.ranTime-n.s.r0>1.5},{id:"jump",title:"Sauter",d:`Appuie sur ${Re("jump")} pour sauter. Pratique pour grimper sur les rochers.`,t:"Touche le bouton <b>Sauter</b>.",on:{jump:()=>!0}},{id:"dock",title:"Va au bout du ponton",d:`Le ponton en bois avance dans le lac : au bout, l'eau est plus profonde et les poissons plus nombreux. Suis le rep\xE8re orange, ou appuie sur ${Re("go")} pour y aller directement.`,t:"Au bout du ponton, l'eau est plus profonde. Suis le rep\xE8re orange, ou touche <b>M'y emmener</b>.",go:!0,marker:()=>({pos:Eb,label:"Bout du ponton"}),check:n=>Os(n.player.pos.x,n.player.pos.z)&&Tu(n.player.pos.x,n.player.pos.z).a>Ne.len-4},{id:"rod",title:"Sortir la canne",d:`Appuie sur ${Re("rod")} pour sortir ta canne. Le bouchon rouge pend au bout du fil.`,t:"Touche le bouton <b>Canne</b>.",enter:n=>{n.fishing.state!=="off"&&n.done()},on:{rod:n=>n}},{id:"cast",title:"Lancer",d:`Tourne-toi vers le large. Maintiens ${Re("action")} (ou ${pm("E")}) pour <b>lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,p:`Tourne-toi vers le large. Maintiens ${Re("action")} pour <b>lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,t:"Tourne-toi vers le large. Maintiens le gros bouton <b>Lancer</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut.",enter:n=>{let e=n.fishing.gear;(n.fishing.rig.mode!=="flotteur"||n.fishing.baitId!=="ver"||e.balance&&e.balance.state==="coule"||e.overload)&&n.fishing.useStarterRig(),n.fishing.tuto={forcedBite:{sp:"perche",kg:.42,nibbles:2,window:2.8,delay:3.2},fightOpts:{forgiving:!0,minStam:.4,noLand:!0}},n.fishing.state==="waiting"&&n.done()},on:{cast:(n,e)=>(n.ok||e.extra("Ton bouchon doit tomber dans l'eau assez profonde : vise plus loin."),n.ok)}},{id:"wait",title:"Attendre la touche",d:"Regarde ton bouchon. Quand il tremble un peu, c'est un poisson qui go\xFBte l'app\xE2t : <b>ne fais rien encore</b> !",on:{nibble:()=>!0,early:(n,e)=>{e.extra("Trop t\xF4t ! Attends que le bouchon s'enfonce compl\xE8tement.")}},retreat:"cast"},{id:"strike",title:"Ferrer",d:`Quand le bouchon <b>s'enfonce sous l'eau</b>, appuie tout de suite sur ${Re("action")} pour <b>ferrer</b> : \xE7a plante l'hame\xE7on.`,t:"Quand le bouchon <b>s'enfonce sous l'eau</b>, touche tout de suite <b>Ferrer</b> : \xE7a plante l'hame\xE7on.",on:{hook:()=>!0,early:(n,e)=>e.extra("Trop t\xF4t : le bouchon n'avait pas coul\xE9. Le poisson revient, attends le bon moment."),late:(n,e)=>e.extra("Un peu trop tard ! Pas grave, il va revenir. Sois pr\xEAt.")},retreat:"cast"},{id:"reel",title:"Mouliner",d:`Le poisson est accroch\xE9 ! Maintiens ${Re("action")} pour <b>mouliner</b> et le rapprocher.`,t:"Le poisson est accroch\xE9 ! Maintiens <b>Mouliner</b>.",highlight:"#fightbox",check:n=>n.fishing.stats.reelGain>4},{id:"tension",title:"Surveiller la tension",d:`Le poisson d\xE9marre ! Si la jauge de tension passe <b>dans le rouge</b>, rel\xE2che ${Re("action")}, sinon la ligne casse. Le frein du moulinet lui laisse prendre du fil. Reprends quand la jauge redescend.`,t:"Le poisson d\xE9marre ! Si la jauge passe <b>dans le rouge</b>, rel\xE2che <b>Mouliner</b>, sinon la ligne casse. Reprends quand elle redescend.",highlight:"#fightbox",enter:n=>{n.fishing.stats.high=!1,n.fishing.stats.relaxed=!1,n.s.rush=0,n.s.t=0},tick:(n,e)=>{let t=n.fishing.fight;t&&(n.s.t+=e,n.s.rush-=e,!n.fishing.stats.high&&n.s.rush<=0&&(t.forceRush(),n.s.rush=3.5))},check:n=>n.fishing.stats.high&&n.fishing.stats.relaxed||n.s.t>11},{id:"counter",title:"Contrer le poisson",d:`La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Penche ta canne <b>du c\xF4t\xE9 oppos\xE9</b> avec ${Re("lean")} (ou la souris). Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,p:`La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Penche ta canne <b>du c\xF4t\xE9 oppos\xE9</b> avec le stick gauche ${Re("lean")}. Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,t:"La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Pose ton pouce \xE0 gauche de l'\xE9cran (le joystick) et pousse-le <b>du c\xF4t\xE9 oppos\xE9</b> pour pencher la canne. Le cadre devient vert quand c'est bon.",highlight:"#fightbox",enter:n=>{n.fishing.stats.counterT=0,n.s.side=0},tick:(n,e)=>{let t=n.fishing.fight;t&&(n.s.side-=e,n.s.side<=0&&(t.sideTarget=t.sideTarget>0?-1:1,t.sideT=99,n.s.side=4))},check:n=>n.fishing.stats.counterT>2,exit:n=>{let e=n.fishing.fight;e&&(e.opts.minStam=0,e.opts.noLand=!1,e.sideT=2)}},{id:"land",title:"Sortir le poisson",d:"Continue : mouline quand la tension est verte, rel\xE2che dans le rouge, contre ses d\xE9parts. Quand il est fatigu\xE9, ram\xE8ne-le jusqu'au ponton !",t:"Continue : mouline quand la tension est verte, rel\xE2che dans le rouge, contre ses d\xE9parts. Ram\xE8ne-le jusqu'\xE0 toi !",highlight:"#fightbox",enter:n=>{let e=n.fishing.fight;e&&(e.opts.minStam=0,e.opts.noLand=!1)},on:{landed:()=>!0}},{id:"decide",title:"Garder ou rel\xE2cher",d:`Bravo, ta premi\xE8re prise ! Regarde sa fiche : esp\xE8ce, poids, taille. Appuie sur ${Re("keep")} pour la garder ou ${Re("release")} pour la rel\xE2cher. Rel\xE2cher rapporte plus d'exp\xE9rience.`,t:"Bravo, ta premi\xE8re prise ! Touche <b>Garder</b> ou <b>Rel\xE2cher</b>. Rel\xE2cher rapporte plus d'exp\xE9rience.",on:{decided:()=>!0},exit:n=>{n.fishing.tuto=null}},{id:"journal",title:"Ton carnet de p\xEAche",d:`Appuie sur ${Re("journal")} pour ouvrir ton carnet : esp\xE8ces trouv\xE9es, records, niveau et d\xE9fis. Appuie \xE0 nouveau sur ${Re("journal")} pour le fermer.`,p:`Appuie sur ${Re("journal")} pour ouvrir ton carnet : esp\xE8ces trouv\xE9es, records, niveau et d\xE9fis. Referme-le avec ${Re("close")}.`,t:"Touche le <b>carnet</b> (l'ic\xF4ne livre, en haut), regarde tes prises, puis ferme-le.",highlight:"#journalBtn",enter:n=>{n.s.opened=!1},on:{journal:(n,e)=>(n&&(e.s.opened=!0),!n&&e.s.opened)}},{id:"bait",title:"L'atelier de montage",d:`Ici, tu montes ta canne toi-m\xEAme : moulinet, fil, flotteur, plombs, hame\xE7on, app\xE2t, frein\u2026 Appuie sur ${Re("bag")} pour ouvrir l'<b>atelier de montage</b>, puis sur <b>Guide de montage</b> : il t'apprend \xE0 monter ta canne pi\xE8ce par pi\xE8ce. Si ta ligne est \xE0 l'eau, ram\xE8ne-la d'abord avec ${Re("reel")}.`,t:"Ici, tu montes ta canne toi-m\xEAme. Touche l'<b>hame\xE7on</b> en haut pour ouvrir l'atelier de montage, puis sur <b>Guide</b> : il t'apprend \xE0 monter ta canne pi\xE8ce par pi\xE8ce. Ram\xE8ne d'abord ta ligne si elle est \xE0 l'eau.",highlight:"#bagBtn",enter:n=>{n.progress.d.gift||(n.progress.d.gift=!0,n.progress.save())},on:{guide:()=>!0,bag:(n,e)=>n&&e.progress.d.guideDone}},{id:"lure",title:"P\xEAcher au leurre",d:`Cadeau : une <b>cuill\xE8re tournante</b> ! Ouvre l'atelier (${Re("bag")}), puis <b>Montages tout pr\xEAts</b> et <b>Cuill\xE8re</b> (ou la touche ${pm("3")}). Lance-la, puis <b>maintiens ${Re("action")} pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si \xE7a tape, rel\xE2che et appuie \xE0 nouveau pour ferrer.`,p:`Cadeau : une <b>cuill\xE8re tournante</b> ! Ouvre l'atelier (${Re("bag")}), puis <b>Montages tout pr\xEAts</b> et <b>Cuill\xE8re</b>. Lance-la, puis <b>maintiens ${Re("action")} pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si \xE7a tape, rel\xE2che et appuie \xE0 nouveau pour ferrer.`,t:"Cadeau : une <b>cuill\xE8re tournante</b> ! Dans l'atelier (l'hame\xE7on en haut), touche <b>Tout pr\xEAts</b> puis <b>Cuill\xE8re</b>. Lance-la, puis <b>maintiens Mouliner pour la ramener doucement</b>. Si \xE7a tape, rel\xE2che et touche <b>Ferrer</b>.",enter:n=>{n.progress.d.gift||(n.progress.d.gift=!0,n.progress.save()),n.toast("Cadeau : une cuill\xE8re tournante !"),n.s.l0=n.fishing.stats.lureT},check:n=>n.fishing.baitId==="cuillere"&&n.fishing.stats.lureT-n.s.l0>4,progress:n=>Math.min(1,(n.fishing.stats.lureT-n.s.l0)/4)},{id:"hour",title:"L'heure de la p\xEAche",d:`Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule, et la truite dor\xE9e ne sort qu'\xE0 l'heure dor\xE9e. Change l'heure avec ${Re("hour")} ou avec le curseur <b>Heure</b> en haut.`,p:`Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule, et certains ne sortent que la nuit. Change l'heure avec la croix ${Re("hour")}.`,t:"Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule. Touche l'<b>heure</b> en haut, puis fais glisser le curseur.",highlight:".time",enter:n=>{n.s.h0=n.getHour()},check:n=>Math.abs(n.getHour()-n.s.h0)>=.5},{id:"rise",title:"Les gobages",d:`Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance pr\xE8s de ces ronds (suis le rep\xE8re) pour avoir plus de touches. ${Re("reel")} ram\xE8ne ta ligne si elle est \xE0 l'eau.`,t:"Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance pr\xE8s de ces ronds (suis le rep\xE8re). <b>Ramener</b> r\xE9cup\xE8re ta ligne.",marker:()=>({pos:new C(ca.x,.4,ca.z),label:"Gobages"}),enter:n=>{n.fishing.tuto={riseAt:ca},n.fishing.riseClock=.5},on:{cast:(n,e)=>{if(!n.ok)return!1;let t=Math.hypot(n.pos.x-ca.x,n.pos.z-ca.z);return t>9&&e.extra(`Presque ! Tu es tomb\xE9 \xE0 ${Math.round(t)} m des ronds. Vise le rep\xE8re.`),t<=9}},exit:n=>{n.fishing.tuto=null}},{id:"photo",title:"Mode photo",d:`Appuie sur ${Re("photo")} pour cacher l'interface et profiter du paysage. Appuie encore sur ${Re("photo")} pour la retrouver.`,t:"Touche l'<b>appareil photo</b> en haut pour cacher l'interface, puis le bouton <b>\xD7</b> pour la retrouver.",enter:n=>{n.s.on=!1},on:{photo:(n,e)=>(n&&(e.s.on=!0),!n&&e.s.on)}},{id:"end",info:!0,title:"Tu es pr\xEAt !",d:`Bravo, tu connais tout le jeu. Tes objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b>, \xE0 l'heure dor\xE9e au-dessus des eaux profondes, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. \xC0 partir du niveau 3, essaie la p\xEAche au fond !<br>${Re("menu")} menu \xB7 ${Re("sound")} son \xB7 ${Re("journal")} carnet \xB7 ${Re("bag")} atelier de montage. Bonne p\xEAche !`,p:`Bravo, tu connais tout le jeu. Tes objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b>, \xE0 l'heure dor\xE9e au-dessus des eaux profondes, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. \xC0 partir du niveau 3, essaie la p\xEAche au fond !<br>${Re("menu")} menu \xB7 ${Re("journal")} carnet \xB7 ${Re("bag")} atelier de montage. Bonne p\xEAche !`,t:"Bravo, tu connais tout le jeu. Objectifs : les 12 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et les deux l\xE9gendes : la <b>truite dor\xE9e</b> \xE0 l'heure dor\xE9e, et <b>la Reine du lac</b>, une carpe g\xE9ante qui sort la nuit. Bonne p\xEAche !",button:"Terminer"}],eT=Lt.length,Tb=["reel","tension","counter","land"],th=class{constructor({fishing:e,player:t,progress:i,camera:s,isTouch:r,audio:o,getHour:a,toast:l,travel:c}){Object.assign(this,{fishing:e,player:t,progress:i,camera:s,isTouch:r,audio:o,getHour:a,toast:l,travel:c});let h=d=>document.getElementById(d);this.el={box:h("tuto"),num:h("tutoNum"),title:h("tutoTitle"),text:h("tutoText"),extra:h("tutoExtra"),bar:h("tutoBar"),next:h("tutoNext"),skip:h("tutoSkip"),quit:h("tutoQuit"),marker:h("marker"),mlabel:h("mLabel"),mdist:h("mDist"),pill:h("tutoPill"),pnum:h("tutoPillNum"),ptitle:h("tutoPillTitle"),min:h("tutoMin"),go:h("tutoGo")},this.mini=!1,this.autoMinT=0,this.i=-1,this.s={},this.active=!1,this.doneT=0,this.hl=null,this.el.next.addEventListener("click",()=>this.info()),this.el.skip.addEventListener("click",()=>this.skip()),this.el.quit.addEventListener("click",()=>this.quit()),this.el.min.addEventListener("click",()=>{this.mini=!0,this.autoMinT=0}),this.el.pill.addEventListener("click",()=>{this.mini=!1,this.autoMinT=0}),this.el.go.addEventListener("click",()=>{this.travel&&this.travel()}),this.el.row=this.el.box.querySelector(".trow"),this.el.go.innerHTML=`M'y emmener ${Re("go")}`,this.el.skip.innerHTML=`Passer l'\xE9tape ${Re("skip")}`,r&&(this.el.box.querySelector(".thead").prepend(this.el.skip),this.el.skip.innerHTML=`Passer ${Re("skip")}`,this.el.quit.textContent="Quitter"),this._p=new C}start(e=0){this.active=!0,this.progress.d.tutoDone=!1,e>=7&&e<=14&&(e=6),this.go(e)}go(e){let t=Lt[this.i];if(t&&t.exit&&this.i!==e&&t.exit(this),this.i=e,e>=Lt.length){this.finish();return}this.progress.d.tuto=e,this.progress.save(),this.s={},this.doneT=0;let i=Lt[e],s=this.el;s.box.hidden=!1,s.box.classList.remove("ok"),s.num.textContent=this.isTouch?`\xC9tape ${e+1}/${Lt.length}`:`Tutoriel \xB7 \xE9tape ${e+1} / ${Lt.length}`,s.title.textContent=i.title,s.text.innerHTML=this.textFor(i),s.extra.textContent="",s.bar.style.transform=`scaleX(${(e/(Lt.length-1)).toFixed(3)})`,s.next.hidden=!i.info,s.next.innerHTML=`${i.button||"Continuer"} ${Re("next")}`,lt.refresh(s.box),s.skip.hidden=!!i.info,s.go.hidden=!i.go,s.row.hidden=this.isTouch&&s.next.hidden&&s.go.hidden,s.pnum.textContent=`${e+1}/${Lt.length}`,s.ptitle.textContent=i.title,document.body.classList.add("tuto-on"),this.mini=!1;let r=s.text.textContent.length;this.autoMinT=this.isTouch&&!i.info&&this.shortScreen()?Math.min(12,Math.max(7,4+r/20)):0,this.setHighlight(i.highlight||null),i.enter&&i.enter(this)}shortScreen(){return innerHeight<560&&innerWidth>innerHeight}textFor(e){let t=lt.device;return t==="touch"&&e.t?e.t:t==="pad"&&e.p?e.p:e.d}refresh(){!this.active||!Lt[this.i]||(this.doneT<=0&&(this.el.text.innerHTML=this.textFor(Lt[this.i])),lt.refresh(this.el.box))}isInfo(){return!!(Lt[this.i]&&Lt[this.i].info)}canGo(){return!!(Lt[this.i]&&Lt[this.i].go&&this.travel&&this.doneT<=0)}setHighlight(e){this.hl&&this.hl.forEach(t=>t.classList.remove("tuto-hl")),this.hl=e?[...document.querySelectorAll(e)]:null,this.hl&&this.hl.forEach(t=>t.classList.add("tuto-hl"))}extra(e){this.el.extra.textContent=e}done(){this.doneT>0||!this.active||(this.doneT=.9,this.el.box.classList.add("ok"),this.el.extra.textContent="R\xE9ussi !",this.el.ptitle.textContent="R\xE9ussi !",this.audio.chime("step"))}info(){this.active&&Lt[this.i]&&Lt[this.i].info&&this.go(this.i+1)}skip(){this.active&&!Lt[this.i].info&&this.go(this.i+1)}quit(){Lt[this.i]&&Lt[this.i].exit&&Lt[this.i].exit(this),this.fishing.tuto=null,this.progress.d.gift||(this.progress.d.gift=!0),this.finish()}finish(){this.active=!1,this.progress.d.tutoDone=!0,this.progress.d.tuto=0,this.progress.save(),this.el.box.hidden=!0,this.el.box.classList.remove("mini"),document.body.classList.remove("tuto-on"),this.el.marker.hidden=!0,this.setHighlight(null),this.fishing.tuto=null}event(e,t){if(!this.active||this.doneT>0)return;let i=Lt[this.i];if(i){if(i.retreat&&(e==="retrieved"||e==="state"&&t==="ready")){this.go(Lt.findIndex(s=>s.id===i.retreat));return}if(Tb.includes(i.id)){if(e==="landed"&&i.id!=="land"){this.go(Lt.findIndex(s=>s.id==="decide"));return}if(e==="lost"||e==="state"&&(t==="ready"||t==="off")){this.go(Lt.findIndex(s=>s.id==="cast")),this.extra("Le poisson s'est \xE9chapp\xE9. Relance, il va revenir !");return}}i.on&&i.on[e]&&i.on[e](t,this)&&this.done()}}key(e,t){if(!this.active)return!1;if(e==="Enter"||e==="NumpadEnter"){if(this.isInfo())return this.info(),!0;if(this.canGo())return this.travel(),!0}return t?(this.skip(),!0):!1}update(e){if(!this.active)return;let t=Lt[this.i];this.autoMinT>0&&(this.autoMinT-=e,this.autoMinT<=0&&(this.mini=!0));let i=this.fishing.state==="landing"||this.fishing.state==="caught";this.el.box.classList.toggle("mini",this.mini||i),this.doneT>0?(this.doneT-=e,this.doneT<=0&&this.go(this.i+1)):t&&(t.tick&&t.tick(this,e),t.check&&t.check(this)&&this.done());let s=t&&t.marker&&this.doneT<=0?t.marker(this):null,r=this.el.marker;if(!s){r.hidden=!0;return}r.hidden=!1;let o=this._p.copy(s.pos).project(this.camera),a=o.z>1,l=o.x,c=o.y;a&&(l=-l,c=-c);let h=a||Math.abs(l)>.9||Math.abs(c)>.72;if(h){let p=Math.max(Math.abs(l)/.86,Math.abs(c)/.68);l/=p,c/=p}let d=innerWidth,u=innerHeight,f=(l*.5+.5)*d,g=(-c*.5+.5)*u;if(h&&!this.el.box.hidden){let p=this.el.box.getBoundingClientRect();f>p.left-70&&f<p.right+70&&g>p.top-10&&g<p.bottom+70&&(p.bottom+80<u-20?g=p.bottom+80:f=p.right+80)}f=it.clamp(f,64,d-64),g=it.clamp(g,70,u-12),r.style.transform=`translate(${f.toFixed(0)}px, ${g.toFixed(0)}px)`,r.classList.toggle("off",h);let _=Math.hypot(s.pos.x-this.player.pos.x,s.pos.z-this.player.pos.z);this.el.mlabel.textContent=h?(l<0?"\u25C0 ":"")+s.label+(l<0?"":" \u25B6"):s.label,this.el.mdist.textContent=Math.round(_)+" m"}};var nt=n=>document.getElementById(n),ne={menu:nt("menu"),bar:nt("bar"),status:nt("status"),play:nt("play"),title:nt("menuTitle"),hud:nt("hud"),hour:nt("hour"),hourVal:nt("hourVal"),fps:nt("fps"),sound:nt("sound"),photo:nt("photo"),full:nt("full"),pause:nt("pauseBtn"),hint:nt("hint"),touch:nt("touch"),knob:nt("knob"),joy:nt("joy"),run:nt("runBtn"),jump:nt("jumpBtn"),quality:nt("quality"),err:nt("err"),journalBtn:nt("journalBtn"),bagBtn:nt("bagBtn"),rodBtn:nt("rodBtn"),actBtn:nt("actBtn"),reelBtn:nt("reelBtn"),card:nt("card"),photoExit:nt("photoExit"),tutoReplay:nt("tutoReplay"),resetAll:nt("resetAll"),journal:nt("journal"),bag:nt("bag"),bbody:nt("bbody"),timeBox:nt("timeBox"),fade:nt("fade"),fullMenu:nt("fullMenu"),soundMenu:nt("soundMenu")},Rn=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;document.body.classList.toggle("touch",Rn);lt.applyBodyClass();function vm(n){console.error(n),ne.err.textContent="Impossible de lancer la 3D sur cet appareil : "+(n&&n.message?n.message:n),ne.err.hidden=!1}var Ai;try{Ai=new mc({canvas:nt("c"),antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(n){throw vm(n),n}Ai.toneMapping=Ns;Ai.shadowMap.enabled=!0;Ai.shadowMap.type=Ds;Ai.setClearColor(0);var ei=new Ps;ei.environmentIntensity=.8;var li=new hi(68,innerWidth/innerHeight,.06,5e3);ei.add(li);var T={qname:null,q:null,field:null,tex:null,forestTex:null,treeList:null,terrain:null,grass:[],forest:null,rocks:null,pollen:null,lake:null,sky:null,sunVis:null,composer:null,bloom:null,finalPass:null,player:null,audio:new Lc,started:!1,paused:!0,photo:!1,dyn:1,envDirty:!1,envTimer:0,exposure:.5,time:0,baseFov:68,maxDt:.05,fishing:null,hud:null,progress:null,tuto:null,dock:null};function qs(n,e){ne.bar.style.width=Math.round(n*100)+"%",e&&(ne.status.textContent=e)}var ha=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function Ab(){qs(.02,"Sculpture du relief\u2026"),await ha();let n=new Sc;await n.generate(e=>qs(.02+e*.5)),T.field=n,Se.uHeight.value=n.texture(),qs(.55,"Peinture des textures\u2026"),await ha(),T.tex=new Ec(Ai).bakeAll(),Se.uMacro.value=T.tex.macro,qs(.68,"Plantation de la for\xEAt\u2026"),await ha(),T.forestTex=Mp(n),T.treeList=Sp(n),qs(.8,"Lever du soleil\u2026"),await ha(),T.sky=new Pc(Ai,ei),T.sunVis=new wc(Ai,Se.uHeight.value),T.terrainMat=yp(T.tex,T.forestTex),T.lake=new Rc(T.tex.waterN),ei.add(T.lake),ei.add(Ip()),T.dock=Dp(n,T.tex),ei.add(T.dock),T.player=new Ic(li,n,Ai.domElement),T.player.yaw=Math.atan2(-(Ci.x-Ft.x),-(Ci.z-Ft.z))+.05,T.player.getColliders=(e,t,i)=>{T.forest&&T.forest.colliders(e,t,i),T.rocks&&T.rocks.colliders(e,t,i)},T.player.onStep=(e,t,i)=>T.audio.step(e,t,i),T.player.onUnlock=()=>{!T.paused&&!qr()&&Xs()},T.player.bindTouch(ne.touch,ne.knob,ne.joy),T.progress=new Zc,T.hud=new Xc(Rn),T.fishing=new qc({scene:ei,camera:li,player:T.player,field:n,audio:T.audio,progress:T.progress,sky:T.sky}),T.tuto=new th({fishing:T.fishing,player:T.player,progress:T.progress,camera:li,isTouch:Rn,audio:T.audio,getHour:()=>parseFloat(ne.hour.value),toast:e=>T.hud.toast(e,"gift",3.5),travel:Lb}),T.workshop=new eh({root:ne.bbody,title:ne.bag.querySelector("h2"),fishing:T.fishing,progress:T.progress,isTouch:Rn,onEvent:(e,t)=>{e==="guide"&&(T.hud.level(T.progress),rh()),T.tuto.event(e,t)}}),T.fishing.on(Ib),T.player.onJump=()=>T.tuto.event("jump"),T.hud.level(T.progress),T.hud.bait(T.fishing.rig,T.progress.d.vifs,T.progress.missing()),rh(),pa(parseFloat(ne.hour.value)),qs(.9,"Mise en place\u2026"),await ha(),nd(Cb()),T.player.update(0),Rb(),qs(1,""),ne.status.textContent="",ne.menu.classList.add("ready"),ne.play.disabled=!1,ne.play.focus()}function Rb(){let n=Vc(Yi[0]);n.frustumCulled=!1,n.position.set(li.position.x,T.field.sample(li.position.x,li.position.z)-25,li.position.z),ei.add(n);try{T.composer.render(0)}catch{}ei.remove(n),n.material.dispose(),Yi.forEach((e,t)=>setTimeout(()=>nm(e),400+t*120))}function Cb(){let n=null;try{n=localStorage.getItem("lac-qualite")}catch{}return Au[n]?n:fp()}function nd(n){let e=Au[n];T.qname=n,T.q=e;try{localStorage.setItem("lac-qualite",n)}catch{}for(let s of ne.quality.querySelectorAll("button"))s.setAttribute("aria-pressed",s.dataset.q===n?"true":"false");T.terrain&&(ei.remove(T.terrain),T.terrain.geometry.dispose()),T.terrain=new We(_p(T.field,e.terrainSeg),T.terrainMat),T.terrain.receiveShadow=!0,ei.add(T.terrain);for(let s of T.grass)ei.remove(s),s.geometry.dispose(),s.material.dispose();T.grass=[Du(e.grassNear,T.forestTex)],e.grassFar&&T.grass.push(Du(e.grassFar,T.forestTex)),T.grass.forEach(s=>ei.add(s)),T.forest&&T.forest.dispose(),T.forest=new Tc(ei,T.treeList,T.tex,e),T.forest.update(T.player.pos,!0),T.rocks&&T.rocks.dispose(),T.rocks=new Ac(ei,T.field,T.tex,e.rocks),T.pollen&&(ei.remove(T.pollen),T.pollen.geometry.dispose(),T.pollen.material.dispose()),T.pollen=Pp(e.particles),ei.add(T.pollen),T.pollen.renderOrder=2,T.lake.hidden=[...T.grass,T.pollen,T.sky.stars,...T.fishing.fx.hiddenInReflection];let t=T.sky.sun;t.shadow.mapSize.set(e.shadow,e.shadow),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null),T.composer&&(T.composer.renderTarget1.dispose(),T.composer.renderTarget2.dispose());let i=new wt(4,4,{type:Rt,samples:e.msaa});T.composer=new _c(Ai,i),T.composer.addPass(new yc(ei,li)),T.bloom=null,e.bloom&&(T.bloom=new Ur(new _e(256,256),.14,.22,1.6),Pb(T.bloom),T.composer.addPass(T.bloom)),T.composer.addPass(new bc),T.finalPass=new Nr({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 d = vUv - 0.5;
        c.rgb *= 1.0 - dot(d, d) * 0.6;
        float n = fract(sin(dot(vUv * 913.7 + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
        c.rgb += (n - 0.5) * 0.014;
        gl_FragColor = c;
      }`}),T.composer.addPass(T.finalPass),sh(),T.forest.update(T.player.pos,!0)}function Pb(n){let e=n.highPassUniforms;e.smoothWidth.value=1.2,e.uExposure={value:1},e.uMaxL={value:1.5},n.materialHighPassFilter.fragmentShader=`
    uniform sampler2D tDiffuse; uniform float luminosityThreshold; uniform float smoothWidth;
    uniform float uExposure; uniform float uMaxL;
    varying vec2 vUv;
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec3 c = min(texture2D(tDiffuse, vUv).rgb, vec3(6.0e4)) * uExposure;
      vec3 o = c * smoothstep(luminosityThreshold, luminosityThreshold + smoothWidth, lum(c));
      o *= min(1.0, uMaxL / max(lum(o), 1e-4));
      gl_FragColor = vec4(o / max(uExposure, 1e-4), 1.0);
    }`,n.materialHighPassFilter.needsUpdate=!0}function sh(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,T.q?T.q.pixelRatio:1)*T.dyn;li.aspect=n/e,T.baseFov=n/e<.8?78:68,li.fov=T.baseFov,li.updateProjectionMatrix(),T.fishing&&T.fishing.fx.setPixelScale(3.1*e*t/720),Ai.setPixelRatio(t),T.sky&&T.sky.setPixelRatio(t),Ai.setSize(n,e,!1),T.composer&&(T.composer.setPixelRatio(t),T.composer.setSize(n,e)),T.lake&&T.q&&T.lake.setSize(n*t,e*t,T.q.water)}addEventListener("resize",sh);function pa(n){T.sky.setHour(n),Se.uSunVis.value=T.sunVis.bake(T.sky.dir),T.envDirty=!0,T.envTimer=.3;let e=Math.floor(n),t=Math.floor((n-e)*60);ne.hourVal.textContent=Rn?`${e}h${String(t).padStart(2,"0")}`:`${e} h ${String(t).padStart(2,"0")}`,T.audio.day=it.smoothstep(T.sky.dir.y,-.05,.12)}ne.hour.addEventListener("input",()=>pa(parseFloat(ne.hour.value)));ne.quality.addEventListener("click",n=>{let e=n.target.closest("button[data-q]");!e||e.dataset.q===T.qname||!T.field||(ne.status.textContent="Changement de qualit\xE9\u2026",setTimeout(()=>{nd(e.dataset.q),ne.status.textContent=""},30))});var xm=n=>{let e=n&&n.nodeType===1?n:n&&n.parentElement;return!(e&&e.closest("input, textarea"))};document.addEventListener("selectstart",n=>{xm(n.target)&&n.preventDefault()});document.addEventListener("contextmenu",n=>{xm(n.target)&&n.preventDefault()});async function $r(){if(!T.field)return;T.audio.start(),ne.status.textContent="";let n=!T.started;T.started=!0,T.paused=!1,T.player.enabled=!0,ne.menu.classList.add("hidden"),ne.title.textContent="Pause",ne.play.textContent="Reprendre",document.body.classList.add("playing");let e=!0;!Rn&&lt.device!=="pad"&&(e=await T.player.lock()),T.lockFailed=!e,(n||T.tutoRestart)&&!T.progress.d.tutoDone&&T.tuto.start(T.tutoRestart?0:T.progress.d.tuto),T.tutoRestart=!1,rh();let t="";e?T.tuto.active||(t=lt.device==="touch"?"Touche Canne pour p\xEAcher \xB7 carnet et atelier de montage en haut":`${Re("rod")} canne \xB7 ${Re("action")} lancer, ferrer, mouliner \xB7 ${Re("journal")} carnet \xB7 ${Re("bag")} montage \xB7 ${Re("menu")} menu`):t="Souris non captur\xE9e : clic maintenu pour regarder (clic droit quand la canne est sortie)",ne.hint.innerHTML=t,ne.hint.classList.toggle("show",!!t),clearTimeout(T.hintT),T.hintT=setTimeout(()=>ne.hint.classList.remove("show"),7e3)}function Xs(){T.paused=!0,T.player.enabled=!1,T.player.keys.clear(),T.fishing&&T.fishing.release(),ne.actBtn.classList.remove("held"),ne.menu.classList.remove("hidden"),document.body.classList.remove("playing"),oh(),rh(),document.pointerLockElement&&document.exitPointerLock()}function rh(){T.progress&&(ne.tutoReplay.hidden=!T.started&&!T.progress.d.tutoDone&&T.progress.d.tuto===0,ne.resetAll.hidden=T.progress.d.catches===0&&!T.started)}function Ib(n,e){let t=T.hud;n==="toast"&&t.toast(e.html||e.text,e.kind,e.dur,!!e.html),n==="nibble"&&lt.rumble(0,.3,90),n==="bite"&&lt.rumble(.55,.8,260),n==="hook"&&lt.rumble(.9,.4,220),n==="cast"&&lt.rumble(.15,.35,120),n==="landed"&&lt.rumble(.25,.25,160),n==="lost"&&lt.rumble(1,1,380),n==="state"&&(document.body.classList.toggle("rod",e!=="off"),(e==="charging"||e==="off"||e==="fight")&&t.hideCard()),n==="landed"&&t.showCard(e.fish,e),n==="decided"&&(t.cardResult(e),t.level(T.progress),e.levelUp&&t.toast(`Niveau ${e.levelUp} !`,"gift",3),t.bait(T.fishing.rig,T.progress.d.vifs,T.progress.missing()),T.hud.isOpen("bag")&&T.workshop.render()),(n==="gear"||n==="run")&&t.bait(T.fishing.rig,T.progress.d.vifs,T.progress.missing()),n==="state"&&(e==="ready"||e==="waiting")&&T.hud.isOpen("bag")&&T.workshop.render(),T.tuto.event(n,e)}function un(n,e){let t=e!==void 0?e:!T.hud.isOpen(n);if(t&&(oh(n),n==="journal"?T.hud.renderJournal(T.progress):T.workshop.render(),T.fishing.release()),T.hud.isOpen(n)===t)return;T.hud.open(n,t),n==="bag"&&!t&&T.workshop.onClose();let i=qr();document.body.classList.toggle("modal-on",i),i?(T.player.keys.clear(),T.player.enabled=!1,document.pointerLockElement&&(T.relock=!0,document.exitPointerLock())):T.started&&!T.paused&&(T.player.enabled=!0,T.relock&&!Rn&&T.player.lock(),T.relock=!1),T.tuto.event(n,t)}function oh(n){for(let e of["journal","bag"])e!==n&&T.hud&&T.hud.isOpen(e)&&un(e,!1)}var qr=()=>T.hud&&(T.hud.isOpen("journal")||T.hud.isOpen("bag"));ne.play.addEventListener("click",$r);ne.pause.addEventListener("click",Xs);function sd(){T.audio.setMuted(!T.audio.muted);let n=T.audio.muted?"Son coup\xE9":"Son";ne.sound.setAttribute("aria-pressed",T.audio.muted?"false":"true"),ne.sound.setAttribute("aria-label",n),ne.sound.querySelector(".lb").textContent=n,ne.soundMenu.textContent=T.audio.muted?"Son : coup\xE9":"Son : activ\xE9"}ne.sound.addEventListener("click",sd);ne.soundMenu.addEventListener("click",sd);ne.photo.addEventListener("click",()=>fa());ne.photoExit.addEventListener("click",()=>fa());ne.journalBtn.addEventListener("click",()=>un("journal"));ne.bagBtn.addEventListener("click",()=>un("bag"));for(let n of["journal","bag"])ne[n].addEventListener("click",e=>{(e.target===ne[n]||e.target.closest("[data-close]"))&&un(n,!1)});ne.card.addEventListener("click",n=>{n.target.closest("#keepBtn")&&T.fishing.decide(!0),n.target.closest("#relBtn")&&T.fishing.decide(!1)});ne.tutoReplay.addEventListener("click",()=>{T.progress.d.tutoDone=!1,T.progress.d.tuto=0,T.progress.save(),T.tutoRestart=!0,T.tuto.active&&T.tuto.finish(),$r()});ne.resetAll.addEventListener("click",()=>{if(ne.resetAll.dataset.confirm!=="1"){ne.resetAll.dataset.confirm="1",ne.resetAll.textContent="Effacer toute la progression ? Clique pour confirmer",setTimeout(()=>{ne.resetAll.dataset.confirm="",ne.resetAll.textContent="Nouvelle partie"},4e3);return}ne.resetAll.dataset.confirm="",ne.resetAll.textContent="Nouvelle partie",T.fishing.busy&&T.fishing.reelIn(),T.progress.reset(),T.fishing.setRig({...Oi},!0,!0),T.workshop.g&&T.workshop.quitGuide(!1),T.hud.level(T.progress),T.tutoRestart=!0,T.tuto.active&&T.tuto.finish(),$r()});ne.rodBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),T.fishing.toggleRod()});ne.reelBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),T.fishing.reelIn()});ne.actBtn.addEventListener("pointerdown",n=>{n.stopPropagation();try{ne.actBtn.setPointerCapture(n.pointerId)}catch{}ne.actBtn.classList.add("held"),T.fishing.press()});var _m=()=>{ne.actBtn.classList.remove("held"),T.fishing.release()};ne.actBtn.addEventListener("pointerup",_m);ne.actBtn.addEventListener("pointercancel",_m);Ai.domElement.addEventListener("pointerdown",n=>{n.pointerType==="touch"||T.paused||!T.started||qr()||(!T.player.locked&&!Rn&&!T.lockFailed&&T.player.lock().then(e=>{e||(T.lockFailed=!0)}),n.button===0&&(T.player.locked||T.fishing.state!=="off")&&T.fishing.press())});addEventListener("pointerup",n=>{n.pointerType==="touch"||n.button!==0||T.fishing&&T.fishing.release()});async function ym(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ne.full.hidden=!0,ne.fullMenu.hidden=!0}}ne.full.addEventListener("click",ym);ne.fullMenu.addEventListener("click",ym);ne.fullMenu.hidden=!(Rn&&document.fullscreenEnabled);if(Rn){let n=0,e=()=>{clearTimeout(n),ne.timeBox.classList.remove("open")},t=o=>{clearTimeout(n),n=setTimeout(e,o)};ne.timeBox.addEventListener("click",o=>{o.target.closest(".pop")||(o.preventDefault(),ne.timeBox.classList.toggle("open")?t(5e3):e())}),ne.hour.addEventListener("input",()=>t(2500));let i=null,s=o=>{let a=ne.hour.getBoundingClientRect(),l=parseFloat(ne.hour.min),c=parseFloat(ne.hour.max),h=l+it.clamp((o-a.left)/a.width,0,1)*(c-l);ne.hour.value=String(h),pa(h),t(2500)};ne.hour.addEventListener("pointerdown",o=>{if(o.pointerType==="touch"){o.preventDefault(),i=o.pointerId;try{ne.hour.setPointerCapture(o.pointerId)}catch{}s(o.clientX)}}),ne.hour.addEventListener("pointermove",o=>{o.pointerId===i&&s(o.clientX)});let r=o=>{o.pointerId===i&&(i=null)};ne.hour.addEventListener("pointerup",r),ne.hour.addEventListener("pointercancel",r),document.addEventListener("pointerdown",o=>{ne.timeBox.contains(o.target)||e()},!0)}function Lb(){T.fishing.busy||(ne.fade.classList.add("on"),setTimeout(()=>{let n=T.player;n.pos.set(Ne.x+Ne.ux*(Ne.len-2),Ne.top,Ne.z+Ne.uz*(Ne.len-2)),n.vel.set(0,0,0),n.yaw=Math.atan2(-Ne.ux,-Ne.uz),n.pitch=-.03,ne.fade.classList.remove("on")},420))}function fa(){T.photo=!T.photo,document.body.classList.toggle("photo",T.photo),T.tuto&&T.tuto.event("photo",T.photo)}ne.run.addEventListener("pointerdown",n=>{n.stopPropagation(),T.player.touchRun=!T.player.touchRun,ne.run.setAttribute("aria-pressed",String(T.player.touchRun))});ne.jump.addEventListener("pointerdown",n=>{n.stopPropagation(),T.player.jumpReq=!0});var zi=(n,e)=>n.key&&n.key.length===1&&/[a-z]/i.test(n.key)?n.key.toLowerCase()===e:n.code==="Key"+e.toUpperCase();addEventListener("keydown",n=>{if(!T.started)return;if(n.code==="Escape"&&!T.paused&&!T.player.locked){qr()?T.workshop.back()||oh():Xs();return}if(T.paused)return;if(T.tuto.key(n.code,zi(n,"p"))){n.preventDefault();return}let e=T.fishing;if(!n.repeat&&(zi(n,"f")&&e.toggleRod(),zi(n,"e")&&!qr()&&e.press(),zi(n,"r")&&e.reelIn(),zi(n,"g")&&e.decide(!0),zi(n,"j")&&un("journal"),zi(n,"b")&&un("bag"),T.hud.isOpen("bag"))){let t=/^(?:Digit|Numpad)([1-7])$/.exec(n.code);t&&!T.workshop.g&&(T.fishing.busy?T.hud.toast(`Ram\xE8ne d'abord ta ligne ${Re("reel")}`,"warn",2.6,!0):T.workshop.presetIndex(Number(t[1])-1))}zi(n,"h")&&fa(),zi(n,"m")&&sd(),(zi(n,"t")||zi(n,"y"))&&id(zi(n,"t")?.25:-.25)});addEventListener("keyup",n=>{zi(n,"e")&&T.fishing&&T.fishing.release()});function id(n){let e=parseFloat(ne.hour.value)+n;ne.hour.value=String(it.clamp(e,parseFloat(ne.hour.min),parseFloat(ne.hour.max))),pa(parseFloat(ne.hour.value))}var An={held:!1,hourT:0};function Db(){return ne.menu.classList.contains("hidden")?T.hud&&T.hud.isOpen("bag")?ne.bag:T.hud&&T.hud.isOpen("journal")?ne.journal:null:ne.menu}function Fb(n){let e=lt,t=T.player,i=T.fishing;if(T.padLean=0,t.pad.set(0,0),!e.poll(n)||!i)return;let s=Db();if(s){if(An.held&&(An.held=!1,i.release()),e.pressed("MENU")){T.paused?$r():Xs();return}if(s!==ne.menu&&e.pressed("LB")){un("bag");return}if(s!==ne.menu&&e.pressed("RB")){un("journal");return}e.navigate(s,n,()=>{s===ne.menu?T.started&&$r():(s!==ne.bag||!T.workshop.back(!0))&&oh()});return}if(e.navigate(null,n),!T.started||T.paused)return;if(e.pressed("MENU")){Xs();return}if(T.photo&&(e.pressed("B")||e.pressed("VIEW"))){fa();return}let r=T.tuto,o=i.state==="fight";t.pad.set(e.ls.x,-e.ls.y),e.pressed("L3")&&(t.padRun=!t.padRun),Math.hypot(e.ls.x,e.ls.y)<.15&&(t.padRun=!1);let a=e.rs.x*Math.abs(e.rs.x),l=e.rs.y*Math.abs(e.rs.y);(a||l)&&t.look(o?0:a*2.6*n/t.sens,l*1.7*n/t.sens),o&&(T.padLean=it.clamp(e.ls.x+e.rs.x,-1,1));let c=r.active&&r.isInfo();e.pressed("A")&&(c?r.info():i.state==="off"&&(t.jumpReq=!0));let h=i.state!=="off"&&(e.down("RT")||e.down("A")&&!c);h&&!An.held?(An.held=!0,i.press()):!h&&An.held&&(An.held=!1,i.release()),e.pressed("RT")&&i.state==="off"&&(i.press(),i.release()),e.pressed("Y")&&i.toggleRod(),e.pressed("B")&&i.reelIn(),e.pressed("X")&&(i.state==="caught"?i.decide(!0):r.active&&r.canGo()&&r.travel()),e.pressed("LB")&&un("bag"),e.pressed("RB")&&un("journal"),e.pressed("VIEW")&&fa(),e.pressed("UP")&&r.active&&r.skip();let d=(e.down("RIGHT")?1:0)-(e.down("LEFT")?1:0);if(d&&(e.pressed("RIGHT")||e.pressed("LEFT"))?(id(d*.25),An.hourT=.45):d&&(An.hourT-=n,An.hourT<=0&&(id(d*.25),An.hourT=.12)),o&&i.fight){let u=i.fight;e.hum(it.clamp((u.tension-.7)*2.4,0,1),u.slipping?.45:it.clamp(u.tension*.22,0,.25))}}lt.on(n=>{n==="device"&&(T.hud&&T.hud.refresh(),T.tuto&&T.tuto.refresh(),T.hud&&T.hud.isOpen("bag")&&T.workshop.render(),ne.hint.classList.contains("show")&&ne.hint.classList.remove("show")),n==="disconnect"&&T.started&&!T.paused&&(Xs(),ne.status.textContent="Manette d\xE9connect\xE9e : rebranche-la, puis appuie sur P\xEAcher.")});var mm=performance.now(),ua=0,ih=0,da=0,Wr=0,td=4,gm=-1e9,nh=0;function bm(n){if(requestAnimationFrame(bm),!T.composer)return;let e=Math.max(0,(n-mm)/1e3),t=Math.min(e,T.maxDt);if(mm=n,T.time+=t,Se.uTime.value=T.time,T.started||(T.player.yaw+=Math.sin(T.time*.12)*6e-4),Fb(t),T.fishing&&(T.player.joyLean=T.fishing.state==="fight"),T.player.update(T.paused?0:t),T.started&&!T.paused){let r=T.player.keys,o=T.fishing,a=T.player,l=(r.has("KeyD")||r.has("ArrowRight")?1:0)-(r.has("KeyA")||r.has("ArrowLeft")?1:0);o.leanKeys=o.state==="fight"?it.clamp(l+(T.padLean||0)+(a.joyLean?a.joy.x:0),-1,1):0,o.exposure=T.exposure,o.update(t),T.tuto.update(t)}if(T.fishing&&T.started){let r=T.fishing,o=T.hud;o.prompt(r.state,r.baitId,r),o.power(r.state==="charging"?r.power:null),o.fight(r.state==="fight"?r.fight:null,r.lean),o.tick(t),document.body.classList.toggle("fighting",r.state==="fight"),document.body.classList.toggle("caught",r.state==="landing"||r.state==="caught"||o.el.card.classList.contains("show")),!T.walked&&T.player.moved>40&&(T.walked=!0,document.body.classList.add("walked"));let a=T.baseFov*(1-.13*r.zoom);Math.abs(li.fov-a)>.01&&(li.fov=a,li.updateProjectionMatrix())}Se.uCamPos.value.copy(li.position),Se.uPlayer.value.copy(T.player.pos),T.forest.update(li.position),T.sky.followShadow(T.player.pos,T.q.shadowSize),T.sky.tick(T.time),T.envDirty&&(T.envTimer-=t,T.envTimer<=0&&(T.sky.updateEnvironment(),T.envDirty=!1)),T.exposure+=(T.sky.exposure-T.exposure)*(1-Math.exp(-t*2.5)),Ai.toneMappingExposure=T.exposure,T.finalPass.uniforms.uTime.value=T.time,T.bloom&&(T.bloom.highPassUniforms.uExposure.value=T.exposure,T.bloom.strength=.12+.06*it.smoothstep(.25-T.sky.dir.y,0,.25));let i=.5+.5*Math.sin(T.time*.23)*Math.sin(T.time*.071+1.3),s=it.smoothstep(4-T.field.sample(T.player.pos.x,T.player.pos.z),0,3.5);if(T.audio.update(T.time,i,s),qr()){if(nh+=e,nh<1/12)return;nh=0,T.composer.render(t),ua=0,ih=0;return}if(nh=0,T.composer.render(t),ua+=e,ih++,ua>1){let r=ih/ua;ne.fps.textContent=Math.round(r)+" i/s",T.started&&!T.paused&&(r<38?(da++,Wr=0):r>57?(Wr++,da=0):(da=0,Wr=0),da>=2&&T.dyn>.6&&(T.dyn=Math.max(.6,T.dyn-.1),sh(),da=0,Wr=0,n-gm<15e3&&(td=Math.min(30,td*2))),Wr>=td&&T.dyn<1&&(T.dyn=Math.min(1,T.dyn+.1),sh(),Wr=0,gm=n)),ua=0,ih=0}}Ab().then(()=>requestAnimationFrame(bm)).catch(vm);window.__lac={S:T,U:Se,scene:ei,camera:li,renderer:Ai,setHour:pa,applyQuality:nd,start:$r,pause:Xs,toggleModal:un,input:lt};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
