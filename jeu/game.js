(()=>{var bd=0,xh=1,Md=2;var Ms=1,Sd=2,mr=3,Jn=0,oi=1,ti=2,Rn=0,gr=1,Cn=2,vh=3,_h=4,cl=5;var Ss=100,wd=101,Ed=102,Td=103,Ad=104,Rd=200,go=201,Cd=202,Pd=203,yh=204,xr=205,Id=206,Ld=207,Dd=208,Fd=209,Nd=210,Ud=211,kd=212,Od=213,Bd=214,Ia=0,La=1,Da=2,ir=3,Fa=4,Na=5,Ua=6,ka=7,bh=0,zd=1,Hd=2,ln=0,xo=1,vo=2,_o=3,ws=4,yo=5,bo=6,Mo=7;var Mh=300,Es=301,vr=302,hl=303,ul=304,nn=1e3,Ni=1001,Oa=1002,ei=1003,Gd=1004;var So=1005;var wt=1006,dl=1007;var ki=1008;var fi=1009,Sh=1010,wh=1011,_r=1012,fl=1013,Ki=1014,Oi=1015,Et=1016,pl=1017,ml=1018,Ts=1020,Eh=35902,Th=35899,Ah=1021,Rh=1022,Ii=1023,wn=1026,Pn=1027,jn=1028,gl=1029,Qn=1030,xl=1031;var vl=1033,wo=33776,Eo=33777,To=33778,Ao=33779,_l=35840,yl=35841,bl=35842,Ml=35843,Sl=36196,wl=37492,El=37496,Tl=37488,Al=37489,Ro=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Fl=37813,Nl=37814,Ul=37815,kl=37816,Ol=37817,Bl=37818,zl=37819,Hl=37820,Gl=37821,Vl=36492,Wl=36494,$l=36495,ql=36283,Xl=36284,Co=36285,Yl=36286;var Yr=2300,Ba=2301,Ca=2302,ch=2303,hh=2400,uh=2401,dh=2402;var Vd=3200;var Zl=0,Wd=1,In="",$t="srgb",Zr="srgb-linear",Kr="linear",ut="srgb";var Pa=7680;var $d=519,qd=512,Xd=513,Yd=514,Ch=515,Zd=516,Kd=517,Ph=518,Ih=519,Lh=35044,cn=35048;var Dh="300 es",Ui=2e3,nr=2001;function Op(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){let n=Jr("canvas");return n.style.display="block",n}var Gu={},sr=null;function jr(...n){let e="THREE."+n.shift();sr?sr("log",e,...n):console.log(e,...n)}function jd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=jd(n);let e="THREE."+n.shift();if(sr)sr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=jd(n);let e="THREE."+n.shift();if(sr)sr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function xs(...n){let e=n.join(" ");e in Gu||(Gu[e]=!0,Ne(...n))}function Qd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ef={[Ia]:Ia,[Da]:Ua,[Fa]:Fa,[ir]:Na,[La]:La,[Ua]:Da,[ka]:ka,[Na]:ir},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,qr=Math.PI/180,rr=180/Math.PI;function es(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[t&63|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Fh(n,e){return(n%e+e)%e}function zp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Hp(n,e,t){return n!==e?(t-n)/(e-n):0}function Xr(n,e,t){return(1-t)*n+t*e}function Gp(n,e,t,i){return Xr(n,e,1-Math.exp(-t*i))}function Vp(n,e=1){return e-Math.abs(Fh(n,e*2)-e)}function Wp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $p(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function qp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xp(n,e){return n+Math.random()*(e-n)}function Yp(n){return n*(.5-Math.random())}function Zp(n){n!==void 0&&(Vu=n);let e=Vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kp(n){return n*qr}function Jp(n){return n*rr}function jp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Qp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function em(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*h,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uh(n,e){if(e.constructor===Float32Array)return n;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function kh(n,e){if(e.constructor===Float32Array)return n;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ct={DEG2RAD:qr,RAD2DEG:rr,generateUUID:es,clamp:je,euclideanModulo:Fh,mapLinear:zp,inverseLerp:Hp,lerp:Xr,damp:Gp,pingpong:Vp,smoothstep:Wp,smootherstep:$p,randInt:qp,randFloat:Xp,randFloatSpread:Yp,seededRandom:Zp,degToRad:Kp,radToDeg:Jp,isPowerOfTwo:jp,ceilPowerOfTwo:Qp,floorPowerOfTwo:Nh,setQuaternionFromProperEuler:em,normalize:kh,denormalize:Uh},Gh=class Gh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gh.prototype.isVector2=!0;var ve=Gh,zt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vh=class Vh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vh.prototype.isVector3=!0;var C=Vh,Hc=new C,Wu=new zt,Wh=class Wh{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],m=s[3],g=s[6],y=s[1],w=s[4],v=s[7],S=s[2],b=s[5],x=s[8];return r[0]=o*_+a*y+l*S,r[3]=o*m+a*w+l*b,r[6]=o*g+a*v+l*x,r[1]=c*_+h*y+u*S,r[4]=c*m+h*w+u*b,r[7]=c*g+h*v+u*x,r[2]=d*_+f*y+p*S,r[5]=d*m+f*w+p*b,r[8]=d*g+f*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wh.prototype.isMatrix3=!0;var ze=Wh,Gc=new ze,$u=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let n={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=Sn(s.r),s.g=Sn(s.g),s.b=Sn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zr]:{primaries:e,whitePoint:i,transfer:Kr,toXYZ:$u,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:$u,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}var Qe=tm();function Sn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=Jr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Sn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sn(t[i]/255)*255):t[i]=Sn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},im=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vc(s[o].image)):r.push(Vc(s[o]))}else r=Vc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Vc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var nm=0,Wc=new C,vi=class n extends sn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=wt,o=ki,a=Ii,l=fi,c=n.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=es(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nn:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nn:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Mh;vi.DEFAULT_ANISOTROPY=1;var $h=class $h{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(f+1)/2,S=(g+1)/2,b=(h+d)/4,x=(u+_)/4,M=(p+m)/4;return w>v&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=x/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=M/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;var vt=$h,Ha=class extends sn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bt=class extends Ha{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qr=class extends vi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends vi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ll=class ll{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,i){let s=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Bn.crossVectors(i,Ti),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Bn.crossVectors(i,Ti)),Bn.normalize(),ta.crossVectors(Ti,Bn),s[0]=Bn.x,s[4]=ta.x,s[8]=Ti.x,s[1]=Bn.y,s[5]=ta.y,s[9]=Ti.y,s[2]=Bn.z,s[6]=ta.z,s[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],y=i[3],w=i[7],v=i[11],S=i[15],b=s[0],x=s[4],M=s[8],L=s[12],R=s[1],I=s[5],U=s[9],B=s[13],D=s[2],F=s[6],N=s[10],O=s[14],X=s[3],H=s[7],q=s[11],Q=s[15];return r[0]=o*b+a*R+l*D+c*X,r[4]=o*x+a*I+l*F+c*H,r[8]=o*M+a*U+l*N+c*q,r[12]=o*L+a*B+l*O+c*Q,r[1]=h*b+u*R+d*D+f*X,r[5]=h*x+u*I+d*F+f*H,r[9]=h*M+u*U+d*N+f*q,r[13]=h*L+u*B+d*O+f*Q,r[2]=p*b+_*R+m*D+g*X,r[6]=p*x+_*I+m*F+g*H,r[10]=p*M+_*U+m*N+g*q,r[14]=p*L+_*B+m*O+g*Q,r[3]=y*b+w*R+v*D+S*X,r[7]=y*x+w*I+v*F+S*H,r[11]=y*M+w*U+v*N+S*q,r[15]=y*L+w*B+v*O+S*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],y=l*f-c*d,w=a*f-c*u,v=a*d-l*u,S=o*f-c*h,b=o*d-l*h,x=o*u-a*h;return t*(_*y-m*w+g*v)-i*(p*y-m*S+g*b)+s*(p*w-_*S+g*x)-r*(p*v-_*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],y=t*a-i*o,w=t*l-s*o,v=t*c-r*o,S=i*l-s*a,b=i*c-r*a,x=s*c-r*l,M=h*_-u*p,L=h*m-d*p,R=h*g-f*p,I=u*m-d*_,U=u*g-f*_,B=d*g-f*m,D=y*B-w*U+v*I+S*R-b*L+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=(a*B-l*U+c*I)*F,e[1]=(s*U-i*B-r*I)*F,e[2]=(_*x-m*b+g*S)*F,e[3]=(d*b-u*x-f*S)*F,e[4]=(l*R-o*B-c*L)*F,e[5]=(t*B-s*R+r*L)*F,e[6]=(m*v-p*x-g*w)*F,e[7]=(h*x-d*v+f*w)*F,e[8]=(o*U-a*R+c*M)*F,e[9]=(i*R-t*U-r*M)*F,e[10]=(p*b-_*v+g*y)*F,e[11]=(u*v-h*b-f*y)*F,e[12]=(a*L-o*I-l*M)*F,e[13]=(t*I-i*L+s*M)*F,e[14]=(_*w-p*S-m*y)*F,e[15]=(h*S-u*w+d*y)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,m=o*u,g=a*u,y=l*c,w=l*h,v=l*u,S=i.x,b=i.y,x=i.z;return s[0]=(1-(_+g))*S,s[1]=(f+v)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+w)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vi.copy(this);let c=1/o,h=1/a,u=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,t.setFromRotationMatrix(Vi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Ui,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Ui)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===nr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ui,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Ui)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===nr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ll.prototype.isMatrix4=!0;var qe=ll,Os=new C,Vi=new qe,sm=new C(0,0,0),rm=new C(1,1,1),Bn=new C,ta=new C,Ti=new C,Xu=new qe,Yu=new zt,_i=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},om=0,Zu=new C,Bs=new zt,gn=new qe,ia=new C,Ur=new C,am=new C,lm=new zt,Ku=new C(1,0,0),Ju=new C(0,1,0),ju=new C(0,0,1),Qu={type:"added"},cm={type:"removed"},zs={type:"childadded",child:null},$c={type:"childremoved",child:null},qt=class n extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new _i,i=new zt,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Ur,ia,this.up):gn.lookAt(ia,Ur,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(gn),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),zs.child=e,this.dispatchEvent(zs),zs.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qt.DEFAULT_UP=new C(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},na={h:0,s:0,l:0};function qc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=Fh(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=qc(o,r,e+1/3),this.g=qc(o,r,e),this.b=qc(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=tf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Qe.workingToColorSpace(di.copy(this),e),Math.round(je(di.r*255,0,255))*65536+Math.round(je(di.g*255,0,255))*256+Math.round(je(di.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(di.copy(this),t);let i=di.r,s=di.g,r=di.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=$t){Qe.workingToColorSpace(di.copy(this),e);let t=di.r,i=di.g,s=di.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(na);let i=Xr(zn.h,na.h,t),s=Xr(zn.s,na.s,t),r=Xr(zn.l,na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Ee;Ee.NAMES=tf;var vs=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=new C,xn=new C,Xc=new C,vn=new C,Hs=new C,Gs=new C,ed=new C,Yc=new C,Zc=new C,Kc=new C,Jc=new vt,jc=new vt,Qc=new vt,bn=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wi.subVectors(e,t),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wi.subVectors(s,t),xn.subVectors(i,t),Xc.subVectors(e,t);let o=Wi.dot(Wi),a=Wi.dot(xn),l=Wi.dot(Xc),c=xn.dot(xn),h=xn.dot(Xc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(o,vn.y),l.addScaledVector(a,vn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Jc.setScalar(0),jc.setScalar(0),Qc.setScalar(0),Jc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,i),Qc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jc,r.x),o.addScaledVector(jc,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(e,t,i,s){return Wi.subVectors(i,t),xn.subVectors(e,t),Wi.cross(xn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Wi.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,i),Gs.subVectors(r,i),Yc.subVectors(e,i);let l=Hs.dot(Yc),c=Gs.dot(Yc);if(l<=0&&c<=0)return t.copy(i);Zc.subVectors(e,s);let h=Hs.dot(Zc),u=Gs.dot(Zc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Hs,o);Kc.subVectors(e,r);let f=Hs.dot(Kc),p=Gs.dot(Kc);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Gs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return ed.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(ed,a);let g=1/(m+_+d);return o=_*g,a=d*g,t.copy(i).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$i):$i.fromBufferAttribute(r,o),$i.applyMatrix4(e.matrixWorld),this.expandByPoint($i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$i),$i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),ra.subVectors(this.max,kr),Vs.subVectors(e.a,kr),Ws.subVectors(e.b,kr),$s.subVectors(e.c,kr),Hn.subVectors(Ws,Vs),Gn.subVectors($s,Ws),fs.subVectors(Vs,$s);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-fs.z,fs.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,fs.z,0,-fs.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-fs.y,fs.x,0];return!eh(t,Vs,Ws,$s,ra)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,Vs,Ws,$s,ra))?!1:(oa.crossVectors(Hn,Gn),t=[oa.x,oa.y,oa.z],eh(t,Vs,Ws,$s,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_n=[new C,new C,new C,new C,new C,new C,new C,new C],$i=new C,sa=new rn,Vs=new C,Ws=new C,$s=new C,Hn=new C,Gn=new C,fs=new C,kr=new C,ra=new C,oa=new C,ps=new C;function eh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mn=um();function um(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function dm(n){Math.abs(n)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),n=je(n,-65504,65504),Mn.floatView[0]=n;let e=Mn.uint32View[0],t=e>>23&511;return Mn.baseTable[t]+((e&8388607)>>Mn.shiftTable[t])}function fm(n){let e=n>>10;return Mn.uint32View[0]=Mn.mantissaTable[Mn.offsetTable[e]+(n&1023)]+Mn.exponentTable[e],Mn.floatView[0]}var to=class{static toHalfFloat(e){return dm(e)}static fromHalfFloat(e){return fm(e)}},Bt=new C,aa=new ve,pm=0,et=class extends sn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.array)}};var io=class extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var no=class extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Be=class extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}},mm=new rn,Or=new C,th=new C,ri=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Or,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(th)),this.expandByPoint(Or.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gm=0,Fi=new qe,ih=new qt,qs=new C,Ai=new rn,Br=new rn,jt=new C,tt=class n extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?no:io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,i){return Fi.makeTranslation(e,t,i),this.applyMatrix4(Fi),this}scale(e,t,i){return Fi.makeScale(e,t,i),this.applyMatrix4(Fi),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Ai.min,Br.min),Ai.expandByPoint(jt),jt.addVectors(Ai.max,Br.max),Ai.expandByPoint(jt)):(Ai.expandByPoint(Br.min),Ai.expandByPoint(Br.max))}Ai.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),jt.add(qs)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new et(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new C,l[L]=new C;let h=new C,u=new C,d=new C,f=new ve,p=new ve,_=new ve,m=new C,g=new C;function y(L,R,I){c[L]=c[R]=c[I]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),a[L].add(m),a[R].add(m),a[I].add(m),l[L].add(g),l[R].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,R=w.length;L<R;++L){let I=w[L],U=I.start,B=I.count;for(let D=U,F=U+B;D<F;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new C,S=new C,b=new C,x=new C;function M(L){b.fromBufferAttribute(s,L),x.copy(b);let R=a[L];v.copy(R),v.sub(b.multiplyScalar(b.dot(R))).normalize(),S.crossVectors(x,R);let U=S.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,U)}for(let L=0,R=i.count;L<R;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new et(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},so=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=td(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=td(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function td(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=es()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xi=new C,lr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.data.array)}},nh=new C,xm=new C,vm=new ze,Ri=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nh.subVectors(i,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vm.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_m=0,qi=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=es(),this.name="",this.type="Material",this.blending=gr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=xr,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ri().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wn=class extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xs,zr=new C,Ys=new C,Zs=new C,Ks=new ve,Hr=new ve,nf=new qe,la=new C,Gr=new C,ca=new C,id=new ve,sh=new ve,nd=new ve,_s=class extends qt{constructor(e=new Wn){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new so(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new lr(i,3,0,!1)),Xs.setAttribute("uv",new lr(i,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ha(la.set(-.5,-.5,0),Zs,o,Ys,s,r),ha(Gr.set(.5,-.5,0),Zs,o,Ys,s,r),ha(ca.set(.5,.5,0),Zs,o,Ys,s,r),id.set(0,0),sh.set(1,0),nd.set(1,1);let a=e.ray.intersectTriangle(la,Gr,ca,!1,zr);if(a===null&&(ha(Gr.set(-.5,.5,0),Zs,o,Ys,s,r),sh.set(0,1),a=e.ray.intersectTriangle(la,ca,Gr,!1,zr),a===null))return;let l=e.ray.origin.distanceTo(zr);l<e.near||l>e.far||t.push({distance:l,point:zr.clone(),uv:bn.getInterpolation(zr,la,Gr,ca,id,sh,nd,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ha(n,e,t,i,s,r){Ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Hr.x=r*Ks.x-s*Ks.y,Hr.y=s*Ks.x+r*Ks.y):Hr.copy(Ks),n.copy(e),n.x+=Hr.x,n.y+=Hr.y,n.applyMatrix4(nf)}var yn=new C,rh=new C,ua=new C,da=new C,cr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rh.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),da.copy(this.origin).sub(rh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ua),a=da.dot(this.direction),l=-da.dot(ua),c=da.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rh).addScaledVector(ua,d),f}intersectSphere(e,t){if(e.radius<0)return null;yn.subVectors(e.center,this.origin);let i=yn.dot(this.direction),s=yn.dot(yn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=i.x-o.x,y=i.y-o.y,w=i.z-o.z,v=Math.abs(l),S=Math.abs(c),b=Math.abs(h),x,M,L,R,I,U,B,D,F,N,O,X;if(v>=S&&v>=b?(L=l,U=u,F=p,X=g,l>=0?(x=c,M=h,R=d,I=f,B=_,D=m,N=y,O=w):(x=h,M=c,R=f,I=d,B=m,D=_,N=w,O=y)):S>=b?(L=c,U=d,F=_,X=y,c>=0?(x=h,M=l,R=f,I=u,B=m,D=p,N=w,O=g):(x=l,M=h,R=u,I=f,B=p,D=m,N=g,O=w)):(L=h,U=f,F=m,X=w,h>=0?(x=l,M=c,R=u,I=d,B=p,D=_,N=g,O=y):(x=c,M=l,R=d,I=u,B=_,D=p,N=y,O=g)),L===0)return null;let H=x/L,q=M/L,Q=1/L,ge=R-H*U,Pe=I-q*U,K=B-H*F,te=D-q*F,de=N-H*X,_e=O-q*X,ne=de*te-_e*K,we=ge*_e-Pe*de,ot=K*Pe-te*ge;if(s){if(ne<0||we<0||ot<0)return null}else if((ne<0||we<0||ot<0)&&(ne>0||we>0||ot>0))return null;let Ie=ne+we+ot;if(Ie===0)return null;let ke=Q*(ne*U+we*F+ot*X);return(Ie>0?ke<0:ke>0)?null:this.at(ke/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sd=new qe,ms=new cr,fa=new ri,rd=new C,pa=new C,ma=new C,ga=new C,oh=new C,xa=new C,od=new C,va=new C,Ge=class extends qt{constructor(e=new tt,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(oh.fromBufferAttribute(u,e),o?xa.addScaledVector(oh,h):xa.addScaledVector(oh.sub(t),h))}t.add(xa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(fa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(fa,rd)===null||ms.origin.distanceToSquared(rd)>(e.far-e.near)**2))&&(sd.copy(r).invert(),ms.copy(e.ray).applyMatrix4(sd),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=w;v<S;v+=3){let b=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);s=_a(this,g,e,i,c,h,u,b,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);s=_a(this,o,e,i,c,h,u,y,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,S=w;v<S;v+=3){let b=v,x=v+1,M=v+2;s=_a(this,g,e,i,c,h,u,b,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=m,w=m+1,v=m+2;s=_a(this,o,e,i,c,h,u,y,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ym(n,e,t,i,s,r,o,a){let l;if(e.side===oi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Jn,a),l===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:n}}function _a(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,pa),n.getVertexPosition(l,ma),n.getVertexPosition(c,ga);let h=ym(n,e,t,i,pa,ma,ga,od);if(h){let u=new C;bn.getBarycoord(od,pa,ma,ga,u),s&&(h.uv=bn.getInterpolatedAttribute(s,a,l,c,u,new ve)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};bn.getNormal(pa,ma,ga,d.normal),h.face=d,h.barycoord=u}return h}var Xi=class extends vi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ei,h=ei,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class extends et{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new qe,ad=new qe,ya=[],ld=new rn,bm=new qe,Vr=new Ge,Wr=new ri,an=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new on(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),ld.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Wr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),ad.multiplyMatrices(i,Js),Vr.matrixWorld=ad,Vr.raycast(e,ya);for(let o=0,a=ya.length;o<a;o++){let l=ya[o];l.instanceId=r,l.object=this,t.push(l)}ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new on(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(s*this.count),s,this.count,jn,Oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new ri,Mm=new ve(.5,.5),ba=new C,qn=class{constructor(e=new Ri,t=new Ri,i=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],w=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,g-p,S-y).normalize(),s[1].setComponents(c+o,f+h,g+p,S+y).normalize(),s[2].setComponents(c+a,f+u,g+_,S+w).normalize(),s[3].setComponents(c-a,f-u,g-_,S-w).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,S-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,S-v).normalize(),t===Ui)s[5].setComponents(c+l,f+d,g+m,S+v).normalize();else if(t===nr)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Mm.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cd=new qe,Va=class n{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qn),i[s].setFromProjectionMatrix(cd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var hr=class extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wa=new C,$a=new C,hd=new qe,$r=new cr,Ma=new ri,ah=new C,ud=new C,ur=class extends qt{constructor(e=new tt,t=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Wa.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Wa.distanceTo($a);e.setAttribute("lineDistance",new Be(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;hd.copy(s).invert(),$r.copy(e.ray).applyMatrix4(hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),y=h.getX(_+1),w=Sa(this,e,$r,l,g,y,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=Sa(this,e,$r,l,_,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=Sa(this,e,$r,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Sa(this,e,$r,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Wa.fromBufferAttribute(a,s),$a.fromBufferAttribute(a,r),t.distanceSqToSegment(Wa,$a,ah,ud)>i)return;ah.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ah);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var qa=class extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new qe,fh=new cr,wa=new ri,Ea=new C,ys=class extends qt{constructor(e=new tt,t=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;dd.copy(s).invert(),fh.copy(e.ray).applyMatrix4(dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);Ea.fromBufferAttribute(u,m),fd(Ea,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Ea.fromBufferAttribute(u,p),fd(Ea,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fd(n,e,t,i,s,r,o){let a=fh.distanceSqToPoint(n);if(a<t){let l=new C;fh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ro=class extends vi{constructor(e=[],t=Es,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yi=class extends vi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends vi{constructor(e,t,i=Ki,s,r,o,a=ei,l=ei,c,h=wn,u=1){if(h!==wn&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oo=class extends En{constructor(e,t=Ki,i=Es,s,r,o=ei,a=ei,l,c=wn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class n extends tt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function p(_,m,g,y,w,v,S,b,x,M,L){let R=v/x,I=S/M,U=v/2,B=S/2,D=b/2,F=x+1,N=M+1,O=0,X=0,H=new C;for(let q=0;q<N;q++){let Q=q*I-B;for(let ge=0;ge<F;ge++){let Pe=ge*R-U;H[_]=Pe*y,H[m]=Q*w,H[g]=D,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),u.push(ge/x),u.push(1-q/M),O+=1}}for(let q=0;q<M;q++)for(let Q=0;Q<x;Q++){let ge=d+Q+F*q,Pe=d+Q+F*(q+1),K=d+(Q+1)+F*(q+1),te=d+(Q+1)+F*q;l.push(ge,Pe,te),l.push(Pe,K,te),X+=6}a.addGroup(f,X,L),f+=X,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Lt=class n extends tt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=i/2,g=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function y(){let v=new C,S=new C,b=0,x=(t-e)/i;for(let M=0;M<=r;M++){let L=[],R=M/r,I=R*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,D=B*l+a,F=Math.sin(D),N=Math.cos(D);S.x=I*F,S.y=-R*i+m,S.z=I*N,u.push(S.x,S.y,S.z),v.set(F,x,N).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-R),L.push(p++)}_.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let R=_[L][M],I=_[L+1][M],U=_[L+1][M+1],B=_[L][M+1];(e>0||L!==0)&&(h.push(R,I,B),b+=3),(t>0||L!==r-1)&&(h.push(I,U,B),b+=3)}c.addGroup(g,b,0),g+=b}function w(v){let S=p,b=new ve,x=new C,M=0,L=v===!0?e:t,R=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let I=p;for(let U=0;U<=s;U++){let D=U/s*l+a,F=Math.cos(D),N=Math.sin(D);x.x=L*N,x.y=m*R,x.z=L*F,u.push(x.x,x.y,x.z),d.push(0,R,0),b.x=F*.5+.5,b.y=N*.5*R+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let B=S+U,D=I+U;v===!0?h.push(D,D+1,B):h.push(D+1,D,B),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xa=class n extends tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new C,v=new C,S=new C;for(let b=0;b<t.length;b+=3)f(t[b+0],w),f(t[b+1],v),f(t[b+2],S),l(w,v,S,y)}function l(y,w,v,S){let b=S+1,x=[];for(let M=0;M<=b;M++){x[M]=[];let L=y.clone().lerp(v,M/b),R=w.clone().lerp(v,M/b),I=b-M;for(let U=0;U<=I;U++)U===0&&M===b?x[M][U]=L:x[M][U]=L.clone().lerp(R,U/I)}for(let M=0;M<b;M++)for(let L=0;L<2*(b-M)-1;L++){let R=Math.floor(L/2);L%2===0?(d(x[M][R+1]),d(x[M+1][R]),d(x[M][R])):(d(x[M][R+1]),d(x[M+1][R+1]),d(x[M+1][R]))}}function c(y){let w=new C;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(y),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let y=new C;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let v=m(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let w=o[y+0],v=o[y+2],S=o[y+4],b=Math.max(w,v,S),x=Math.min(w,v,S);b>.9&&x<.1&&(w<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let v=y*3;w.x=e[v+0],w.y=e[v+1],w.z=e[v+2]}function p(){let y=new C,w=new C,v=new C,S=new C,b=new ve,x=new ve,M=new ve;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),b.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),S.copy(y).add(w).add(v).divideScalar(3);let I=m(S);_(b,R+0,y,I),_(x,R+2,w,I),_(M,R+4,v,I)}}function _(y,w,v,S){S<0&&y.x===1&&(o[w]=y.x-1),v.x===0&&v.z===0&&(o[w]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var lo=class n extends Xa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xn=class n extends tt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new C,d=new ve,f=new C,p=new C,_=new C,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=t;y++){let w=i+y*h*s,v=Math.sin(w),S=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*S,o.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);let x=l[3*b+0]*v,M=l[3*b+1],L=l[3*b+0]*S;c.push(x,M,L)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let v=w+y*e.length,S=v,b=v+e.length,x=v+e.length+1,M=v+1;r.push(S,b,M),r.push(x,M,b)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ci=class n extends tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let w=0;w<c;w++){let v=w*u-r;p.push(v,-y,0),_.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,v=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;f.push(w,v,b),f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Tn=class n extends tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let y=[],w=g/i,v=o+w*a,S=e*Math.cos(v),b=Math.sqrt(e*e-S*S),x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let L=M/t,R=s+L*r;u.x=-b*Math.cos(R),u.y=S,u.z=b*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(L+x,1-w),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=h[g][y+1],v=h[g][y],S=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&f.push(w,v,b),(g!==i-1||l<Math.PI)&&f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var An=class n extends tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,y,v),l.push(y,w,v)}this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function As(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(pd(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pi(n){let e={};for(let t=0;t<n.length;t++){let i=As(n[t]);for(let s in i)e[s]=i[s]}return e}function pd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Oh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Ji={clone:As,merge:pi},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dr=class extends ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mt=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},co=class extends mt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ya=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ta(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends Yn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=e,a=2*t-i;break;case dh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=e,l=2*i-t;break;case dh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*_+.5*p,v=f*m-f*_;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+w*o[l+S]+v*o[u+S];return r}},Ja=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ja=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qa=class extends Yn{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],w=u[g+1],v=e*d+p*2,S=h[v],b=h[v+1],x=Am(i,t,y,S,s);r[p]=sf(x,_,w,b,m)}return r}};function sf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Tm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Am(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=sf(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Tm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ta(e.settings)&&(i.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ta(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ta(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Oe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Bp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function gd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Ba;var Zn=class extends Pi{constructor(e,t,i){super(e,t,i)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Yr;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};el.prototype.ValueTypeName="color";var tl=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="number";var il=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ho=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Pi{constructor(e,t,i){super(e,t,i)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Yr;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Pi{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new sl,rl=class{constructor(e){this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fo=class extends uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lh=new qe,xd=new C,vd=new C,ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qn,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Aa=new C,Ra=new zt,tn=new C,po=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ra,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Aa,Ra,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vn=new C,_d=new ve,yd=new ve,si=class extends po{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,_d,yd),t.subVectors(yd,_d)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zi=class extends po{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends ol{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bs=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qs=-90,er=1,pr=class extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new si(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new si(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new si(Qs,er,e,t);a.layers=this.layers,this.add(a);let l=new si(Qs,er,e,t);l.layers=this.layers,this.add(l);let c=new si(Qs,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},al=class extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Rm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Rm(){this._document.hidden===!1&&this.reset()}var Bh="\\[\\]\\.:\\/",Cm=new RegExp("["+Bh+"]","g"),zh="[^"+Bh+"]",Pm="[^"+Bh.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",zh),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),Nm=new RegExp("^"+Im+Lm+Dm+Fm+"$"),Um=["material","materials","bones","map"],mh=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=mh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ey=new Float32Array(1);var qh=class qh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};qh.prototype.isMatrix2=!0;var gh=qh;function Hh(n,e,t,i){let s=km(i);switch(t){case Ah:return n*e;case jn:return n*e/s.components*s.byteLength;case gl:return n*e/s.components*s.byteLength;case Qn:return n*e*2/s.components*s.byteLength;case xl:return n*e*2/s.components*s.byteLength;case Rh:return n*e*3/s.components*s.byteLength;case Ii:return n*e*4/s.components*s.byteLength;case vl:return n*e*4/s.components*s.byteLength;case wo:case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case To:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:case Ml:return Math.max(n,16)*Math.max(e,8)/4;case _l:case bl:return Math.max(n,8)*Math.max(e,8)/2;case Sl:case wl:case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:case Ro:case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Wl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ql:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Co:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(n){switch(n){case fi:case Sh:return{byteLength:1,components:1};case _r:case wh:case Et:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Ki:case fl:case Oi:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Af(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Gm(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ENVMAP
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,ax=`#define MATCAP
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
}`,lx=`#define NORMAL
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
}`,cx=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,ux=`#define PHONG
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
}`,dx=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,px=`#define TOON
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
}`,mx=`#define TOON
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
}`,gx=`uniform float size;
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Vm,alphahash_pars_fragment:Wm,alphamap_fragment:$m,alphamap_pars_fragment:qm,alphatest_fragment:Xm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Km,batching_pars_vertex:Jm,batching_vertex:jm,begin_vertex:Qm,beginnormal_vertex:e0,bsdfs:t0,iridescence_fragment:i0,bumpmap_pars_fragment:n0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:a0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:u0,common:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:v0,colorspace_pars_fragment:_0,envmap_fragment:y0,envmap_common_pars_fragment:b0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:F0,envmap_vertex:w0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:P0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:U0,lights_phong_fragment:k0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:H0,lights_fragment_maps:G0,lights_fragment_end:V0,lightprobes_pars_fragment:W0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:Y0,map_fragment:Z0,map_pars_fragment:K0,map_particle_fragment:J0,map_particle_pars_fragment:j0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ig,morphnormal_vertex:ng,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:xg,premultiplied_alpha_fragment:vg,project_vertex:_g,dithering_fragment:yg,dithering_pars_fragment:bg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Ig,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Fg,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:kg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:Hg,background_vert:Gg,background_frag:Vg,backgroundCube_vert:Wg,backgroundCube_frag:$g,cube_vert:qg,cube_frag:Xg,depth_vert:Yg,depth_frag:Zg,distance_vert:Kg,distance_frag:Jg,equirect_vert:jg,equirect_frag:Qg,linedashed_vert:ex,linedashed_frag:tx,meshbasic_vert:ix,meshbasic_frag:nx,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ox,meshmatcap_frag:ax,meshnormal_vert:lx,meshnormal_frag:cx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:dx,meshphysical_frag:fx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:xx,shadow_vert:vx,shadow_frag:_x,sprite_vert:yx,sprite_frag:bx},be={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},un={basic:{uniforms:pi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:pi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:pi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:pi([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:pi([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:pi([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:pi([be.points,be.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:pi([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:pi([be.common,be.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:pi([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:pi([be.sprite,be.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:pi([be.common,be.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:pi([be.lights,be.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};un.physical={uniforms:pi([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Jl={r:0,b:0,g:0},Mx=new qe,Rf=new ze;Rf.set(-1,0,0,0,1,0,0,0,1);function Sx(n,e,t,i,s,r){let o=new Ee(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let v=y.backgroundBlurriness>0;w=e.get(w,v)}return w}function p(y){let w=!1,v=f(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,w){let v=f(w);v&&v.isCubeTexture?(c===void 0&&(c=new Ge(new Mi(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:As(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rf),c.material.toneMapped=Qe.getTransfer(v.colorSpace)!==ut,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ge(new Ci(2,2),new ft({name:"BackgroundMaterial",uniforms:As(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(v.colorSpace)!==ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(Jl,Oh(n)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function wx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,U,B,D,F){let N=!1,O=u(I,D,B,U);r!==O&&(r=O,c(r.object)),N=f(I,D,B,F),N&&p(I,D,B,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(I,U,B,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,U,B,D){let F=D.wireframe===!0,N=i[U.id];N===void 0&&(N={},i[U.id]=N);let O=I.isInstancedMesh===!0?I.id:0,X=N[O];X===void 0&&(X={},N[O]=X);let H=X[B.id];H===void 0&&(H={},X[B.id]=H);let q=H[F];return q===void 0&&(q=d(l()),H[F]=q),q}function d(I){let U=[],B=[],D=[];for(let F=0;F<t;F++)U[F]=0,B[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,U,B,D){let F=r.attributes,N=U.attributes,O=0,X=B.getAttributes();for(let H in X)if(X[H].location>=0){let Q=F[H],ge=N[H];if(ge===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),Q===void 0||Q.attribute!==ge||ge&&Q.data!==ge.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function p(I,U,B,D){let F={},N=U.attributes,O=0,X=B.getAttributes();for(let H in X)if(X[H].location>=0){let Q=N[H];Q===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let ge={};ge.attribute=Q,Q&&Q.data&&(ge.data=Q.data),F[H]=ge,O++}r.attributes=F,r.attributesNum=O,r.index=D}function _(){let I=r.newAttributes;for(let U=0,B=I.length;U<B;U++)I[U]=0}function m(I){g(I,0)}function g(I,U){let B=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;B[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),F[I]!==U&&(n.vertexAttribDivisor(I,U),F[I]=U)}function y(){let I=r.newAttributes,U=r.enabledAttributes;for(let B=0,D=U.length;B<D;B++)U[B]!==I[B]&&(n.disableVertexAttribArray(B),U[B]=0)}function w(I,U,B,D,F,N,O){O===!0?n.vertexAttribIPointer(I,U,B,F,N):n.vertexAttribPointer(I,U,B,D,F,N)}function v(I,U,B,D){_();let F=D.attributes,N=B.getAttributes(),O=U.defaultAttributeValues;for(let X in N){let H=N[X];if(H.location>=0){let q=F[X];if(q===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let Q=q.normalized,ge=q.itemSize,Pe=e.get(q);if(Pe===void 0)continue;let K=Pe.buffer,te=Pe.type,de=Pe.bytesPerElement,_e=te===n.INT||te===n.UNSIGNED_INT||q.gpuType===fl;if(q.isInterleavedBufferAttribute){let ne=q.data,we=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ot=q.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Ie=0;Ie<H.locationSize;Ie++)g(H.location+Ie,ne.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)m(H.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ie=0;Ie<H.locationSize;Ie++)w(H.location+Ie,ge/H.locationSize,te,Q,we*de,(ot+ge/H.locationSize*Ie)*de,_e)}else{if(q.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)g(H.location+ne,q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ne=0;ne<H.locationSize;ne++)m(H.location+ne);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ne=0;ne<H.locationSize;ne++)w(H.location+ne,ge/H.locationSize,te,Q,ge*de,ge/H.locationSize*ne*de,_e)}}else if(O!==void 0){let Q=O[X];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(H.location,Q);break;case 3:n.vertexAttrib3fv(H.location,Q);break;case 4:n.vertexAttrib4fv(H.location,Q);break;default:n.vertexAttrib1fv(H.location,Q)}}}}y()}function S(){L();for(let I in i){let U=i[I];for(let B in U){let D=U[B];for(let F in D){let N=D[F];for(let O in N)h(N[O].object),delete N[O];delete D[F]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let B in U){let D=U[B];for(let F in D){let N=D[F];for(let O in N)h(N[O].object),delete N[O];delete D[F]}}delete i[I.id]}function x(I){for(let U in i){let B=i[U];for(let D in B){let F=B[D];if(F[I.id]===void 0)continue;let N=F[I.id];for(let O in N)h(N[O].object),delete N[O];delete F[I.id]}}}function M(I){for(let U in i){let B=i[U],D=I.isInstancedMesh===!0?I.id:0,F=B[D];if(F!==void 0){for(let N in F){let O=F[N];for(let X in O)h(O[X].object),delete O[X];delete F[N]}delete B[D],Object.keys(B).length===0&&delete i[U]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Ex(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ii&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Et&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==fi&&x!==Oi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:S,samples:b}}function Ax(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ri,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,w=y*4,v=g.clippingState||null;l.value=v,v=h(p,d,w,f);for(let S=0;S!==w;++S)v[S]=t[S];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,v=f;w!==_;++w,v+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Lo=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new ft({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:Rn});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=wt),new pr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},of=256,Rx=3,Cx=20,Cf=256,Pf=16,Px=3,Ix=new C,Lx=new Ee,br=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Ge(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ix}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Lx));let m=new pr(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(of,Nh(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===vr?this._setSize(e.image.length===0?of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=af(e,!1,!1),i=Math.log2(e)-Rx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=af(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Es||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dx(),this._integrationMaterial=Fx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Px)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Cf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function af(n,e,t){return new Lo(n,{minFilter:ki,generateMipmaps:e,type:Et,colorSpace:Zr,depthBuffer:t})}function Do(n,e,t){return new ft({name:n,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:oi,blending:Rn,depthTest:!1,depthWrite:!1})}function Dx(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cf}u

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
	`)}function Fx(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pf}},`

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
	`)}function Nx(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cx}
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
	`)}function lf(){return Do("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cf(){return Do("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ux(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===hl||f===ul)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Lo(p.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===hl||f===ul,_=f===Es||f===vr;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new br(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new br(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===hl?d.mapping=Es:f===ul&&(d.mapping=vr),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function kx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xs("WebGLRenderer: "+i+" extension not supported."),s}}}function Ox(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?no:io,v=new w(Math.ceil(y/3)*6,1),S=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,L=0;M<y;M+=3){let R=x[M+0],I=x[M+1],U=x[M+2];S[L++]=R,S[L++]=I,S[L++]=I,S[L++]=U,S[L++]=U,S[L++]=R}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let L=x+0,R=x+1,I=x+2;S[M++]=L,S[M++]=R,S[M++]=R,S[M++]=I,S[M++]=I,S[M++]=L}}v.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,v)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Bx(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Hx(n,e,t){let i=new WeakMap,s=new vt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let L=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let v=a.attributes.position.count*w,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*S*4*u),x=new Qr(b,v,S,u);x.type=Oi,x.needsUpdate=!0;let M=w*4;for(let R=0;R<u;R++){let I=m[R],U=g[R],B=y[R],D=v*S*4*R;for(let F=0;F<I.count;F++){let N=F*M;f===!0&&(s.fromBufferAttribute(I,F),b[D+N+0]=s.x,b[D+N+1]=s.y,b[D+N+2]=s.z,b[D+N+3]=0),p===!0&&(s.fromBufferAttribute(U,F),b[D+N+4]=s.x,b[D+N+5]=s.y,b[D+N+6]=s.z,b[D+N+7]=0),_===!0&&(s.fromBufferAttribute(B,F),b[D+N+8]=s.x,b[D+N+9]=s.y,b[D+N+10]=s.z,b[D+N+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ve(v,S)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Gx(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Vx={[xo]:"LINEAR_TONE_MAPPING",[vo]:"REINHARD_TONE_MAPPING",[_o]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[bo]:"AGX_TONE_MAPPING",[Mo]:"NEUTRAL_TONE_MAPPING",[yo]:"CUSTOM_TONE_MAPPING"};function Wx(n,e,t,i,s,r){let o=new bt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new tt;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let u=new dr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(h,u),f=new Zi(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,w=[],v=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(S,b)}},this.setEffects=function(S){w=S,v=w.length>0&&w[0].isRenderPass===!0;let b=o.width,x=o.height;w.length>0&&a===null&&(a=new bt(b,x,{type:Et,depthBuffer:!1,stencilBuffer:!1}),l=new bt(b,x,{type:Et,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(L=>L.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new En(b,x),r===!0&&(c.format=Pn,c.type=Ts)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let L=0;L<w.length;L++){let R=w[L];R.setSize&&R.setSize(b,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===ln&&w.length===0)return!1;if(y=b,b!==null){let x=b.width,M=b.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return v===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ln,!0},this.hasRenderPass=function(){return v},this.end=function(S,b){S.toneMapping=g,m=!0;let x=o,M=a;for(let L=0;L<w.length;L++){let R=w[L];R.enabled!==!1&&(R.render(S,M,x,b),R.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},Qe.getTransfer(p)===ut&&(u.defines.SRGB_TRANSFER="");let L=Vx[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var If=new vi,Lf=new En(1,1),Df=new oo(1),Ff=new Qr,Nf=new Ga,Uf=new ro,hf=[],uf=[],df=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function Mr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),Yt(t,i)}}function Kx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;ff.set(i),n.uniformMatrix3fv(this.addr,!1,ff),Yt(t,i)}}function Jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),Yt(t,i)}}function jx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function tc(n){return n.version===0&&(n.compareFunction=Ih,n.needsUpdate=!0),n}function ov(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tc(Lf):r=If,t.setTexture2D(e||r,s)}function av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nf,s)}function lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tc(Df):r=Uf,t.setTextureCube(e||r,s)}function cv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ff,s)}function hv(n){switch(n){case 5126:return $x;case 35664:return qx;case 35665:return Xx;case 35666:return Yx;case 35674:return Zx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return iv;case 36294:return nv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function uv(n,e){n.uniform1fv(this.addr,e)}function dv(n,e){let t=Mr(e,this.size,2);n.uniform2fv(this.addr,t)}function fv(n,e){let t=Mr(e,this.size,3);n.uniform3fv(this.addr,t)}function pv(n,e){let t=Mr(e,this.size,4);n.uniform4fv(this.addr,t)}function mv(n,e){let t=Mr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gv(n,e){let t=Mr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xv(n,e){let t=Mr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vv(n,e){n.uniform1iv(this.addr,e)}function _v(n,e){n.uniform2iv(this.addr,e)}function yv(n,e){n.uniform3iv(this.addr,e)}function bv(n,e){n.uniform4iv(this.addr,e)}function Mv(n,e){n.uniform1uiv(this.addr,e)}function Sv(n,e){n.uniform2uiv(this.addr,e)}function wv(n,e){n.uniform3uiv(this.addr,e)}function Ev(n,e){n.uniform4uiv(this.addr,e)}function Tv(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=tc(Lf):o=If;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Av(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nf,r[o])}function Rv(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=tc(Df):o=Uf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Cv(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ff,r[o])}function Pv(n){switch(n){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return vv;case 35667:case 35671:return _v;case 35668:case 35672:return yv;case 35669:case 35673:return bv;case 5125:return Mv;case 36294:return Sv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}var Zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hv(t.type)}},Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pv(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function mf(n,e){n.seq.push(e),n.map[e.id]=e}function Iv(n,e,t){let i=n.name,s=i.length;for(Xh.lastIndex=0;;){let r=Xh.exec(i),o=Xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mf(t,c===void 0?new Zh(a,n,e):new Kh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Jh(a),mf(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Iv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function gf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Lv=37297,Dv=0;function Fv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var xf=new ze;function Nv(n){Qe._getMatrix(xf,Qe.workingColorSpace,n);let e=`mat3( ${xf.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Kr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fv(n.getShaderSource(e),a)}else return r}function Uv(n,e){let t=Nv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kv={[xo]:"Linear",[vo]:"Reinhard",[_o]:"Cineon",[ws]:"ACESFilmic",[bo]:"AgX",[Mo]:"Neutral",[yo]:"Custom"};function Ov(n,e){let t=kv[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new C;function Bv(){Qe.getLuminanceCoefficients(jl);let n=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Hv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Io(n){return n!==""}function _f(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(Vv,Wv)}function Wv(n,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jh(t)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace($v,qv)}function qv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Xv={[Ms]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Yv(n){return Xv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zv={[vr]:"ENVMAP_MODE_REFRACTION"};function Kv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Zv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jv={[bh]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function jv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Jv[n.combine]||"ENVMAP_BLENDING_NONE"}function Qv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Yv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kv(t),u=jv(t),d=zv(t),f=Hv(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(_=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ln?"#define TONE_MAPPING":"",t.toneMapping!==ln?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ln?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Uv("linearToOutputTexel",t.outputColorSpace),Bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),o=jh(o),o=_f(o,t),o=yf(o,t),a=jh(a),a=_f(a,t),a=yf(a,t),o=bf(o),a=bf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,w=g+m+a,v=gf(s,s.VERTEX_SHADER,y),S=gf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,v),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",B=s.getShaderInfoLog(S)||"",D=I.trim(),F=U.trim(),N=B.trim(),O=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,S);else{let H=vf(s,v,"vertex"),q=vf(s,S,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+H+`
`+q)}else D!==""?Ne("WebGLProgram: Program Info Log:",D):(F===""||N==="")&&(X=!1);X&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:F,prefix:_},fragmentShader:{log:N,prefix:m}})}s.deleteShader(v),s.deleteShader(S),x=new yr(s,p),M=Gv(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Lv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var e_=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new eu(e),t.set(e,i)),i}},eu=class{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}};function t_(n){return n===Qn||n===Ro||n===Co}function i_(n,e,t,i,s,r){let o=new eo,a=new Qh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,L,R,I,U){let B=R.fog,D=I.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||F,N),X=d[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=q!==void 0?q.length:0,ge=0;D.morphAttributes.position!==void 0&&(ge=1),D.morphAttributes.normal!==void 0&&(ge=2),D.morphAttributes.color!==void 0&&(ge=3);let Pe,K,te,de;if(X){let ye=un[X];Pe=ye.vertexShader,K=ye.fragmentShader}else{Pe=x.vertexShader,K=x.fragmentShader;let ye=a.getVertexShaderStage(x),xt=a.getFragmentShaderStage(x);a.update(x,ye,xt),te=ye.id,de=xt.id}let _e=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,ot=I.isBatchedMesh===!0,Ie=!!x.map,ke=!!x.matcap,$e=!!O,Ye=$e&&O.isPMREMTexture===!0,_t=!!x.aoMap,Mt=!!x.lightMap,Ut=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,Je=!!x.displacementMap,ht=!!x.emissiveMap,kt=!!x.metalnessMap,ii=!!x.roughnessMap,Dt=x.anisotropy>0,G=x.clearcoat>0,Di=x.diffuseRoughness>0,At=x.dispersion>0,Rt=x.retroreflectivity>0,xe=x.iridescence>0,Wt=x.sheen>0,Ue=x.transmission>0,He=Dt&&!!x.anisotropyMap,P=G&&!!x.clearcoatMap,E=G&&!!x.clearcoatNormalMap,W=G&&!!x.clearcoatRoughnessMap,se=Di&&!!x.diffuseRoughnessMap,ie=xe&&!!x.iridescenceMap,le=xe&&!!x.iridescenceThicknessMap,pe=Wt&&!!x.sheenColorMap,J=Wt&&!!x.sheenRoughnessMap,j=!!x.specularMap,he=!!x.specularColorMap,k=!!x.specularIntensityMap,ee=Ue&&!!x.transmissionMap,Z=Ue&&!!x.thicknessMap,ue=!!x.gradientMap,ae=!!x.alphaMap,ce=x.alphaTest>0,Le=!!x.alphaHash,Ke=!!x.extensions,oe=ln;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(oe=n.toneMapping);let De=Ye?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ze={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:Pe,fragmentShader:K,defines:x.defines,customVertexShaderID:te,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:ot,batchingColor:ot&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:ke,envMap:$e,envMapMode:$e&&O.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?De.length-1:null,envMapSize:Ye?De[0].width:null,aoMap:_t,lightMap:Mt,bumpMap:Ut,normalMap:gt,displacementMap:Je,emissiveMap:ht,normalMapObjectSpace:gt&&x.normalMapType===Wd,normalMapTangentSpace:gt&&x.normalMapType===Zl,packedNormalMap:gt&&x.normalMapType===Zl&&t_(x.normalMap.format),metalnessMap:kt,roughnessMap:ii,anisotropy:Dt,anisotropyMap:He,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Di,diffuseRoughnessMap:se,dispersion:At,retroreflection:Rt,iridescence:xe,iridescenceMap:ie,iridescenceThicknessMap:le,sheen:Wt,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:j,specularColorMap:he,specularIntensityMap:k,transmission:Ue,transmissionMap:ee,thicknessMap:Z,gradientMap:ue,opaque:x.transparent===!1&&x.blending===gr&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Le,combine:x.combine,mapUv:Ie&&f(x.map.channel),aoMapUv:_t&&f(x.aoMap.channel),lightMapUv:Mt&&f(x.lightMap.channel),bumpMapUv:Ut&&f(x.bumpMap.channel),normalMapUv:gt&&f(x.normalMap.channel),displacementMapUv:Je&&f(x.displacementMap.channel),emissiveMapUv:ht&&f(x.emissiveMap.channel),metalnessMapUv:kt&&f(x.metalnessMap.channel),roughnessMapUv:ii&&f(x.roughnessMap.channel),anisotropyMapUv:He&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:he&&f(x.specularColorMap.channel),specularIntensityMapUv:k&&f(x.specularIntensityMap.channel),transmissionMapUv:ee&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||Dt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ie||ae),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ti,flipSided:x.side===oi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)M.push(L),M.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=d[x.type],L;if(M){let R=un[M];L=Ji.clone(R.uniforms)}else L=x.uniforms;return L}function w(x,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new Qv(n,M,x,s),c.push(L),h.set(M,L)),L}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:b}}function n_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function s_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,f,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,f,p,_,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,_,m,g){let y=a(d,f,p,_,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||s_),i.length>1&&i.sort(f||Sf),s.length>1&&s.sort(f||Sf)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function r_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new wf,n.set(i,[o])):s>=r.length?(o=new wf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function o_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ee};break;case"SpotLight":t={position:new C,direction:new C,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function a_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var l_=0;function c_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function h_(n){let e=new o_,t=a_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new qe,o=new qe;function a(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,y=0,w=0,v=0,S=0,b=0,x=0,M=0,L=0,R=0;c.sort(c_);for(let U=0,B=c.length;U<B;U++){let D=c[U],F=D.color,N=D.intensity,O=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Qn?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],N);R++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=X;let ge=q.getViewportCount();for(let Pe=0;Pe<ge;Pe++)i.sunShadowMatrix[_+Pe]=q.getMatrix(Pe),i.sunShadowCascade[_+Pe]=q._cascadeData[Pe];_+=ge,p++}i.sun[f]=H,f++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=D.shadow.matrix,S++}i.directional[m]=H,m++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(F).multiplyScalar(N),H.distance=O,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[y]=H;let q=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,q.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[y]=q.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[y]=Q,i.spotShadowMap[y]=X,x++}y++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(F).multiplyScalar(N),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=H,w++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=H,g++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(N),H.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[v]=H,v++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==w||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==M||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=y,I.rectAreaLength=w,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=M,I.numLightProbes=R,i.version=l_++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Ef(n){let e=new h_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function u_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ef(n),e.set(s,[a])):r>=o.length?(a=new Ef(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`,p_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],m_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Tf=new qe,Po=new C,Yh=new C;function g_(n,e,t){let i=new qn,s=new ve,r=new ve,o=new vt,a=new Ya,l=new Za,c={},h=t.maxTextureSize,u={[Jn]:oi,[oi]:Jn,[ti]:ti},d=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new tt;p.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let g=this.type;this.render=function(b,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Sd&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Rn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=b.length;D<F;D++){let N=b[D],O=N.shadow;if(O===void 0){Ne("WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();s.multiply(X),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,O.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===mr){if(N.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new bt(s.x,s.y,{format:Qn,type:Et,minFilter:wt,magFilter:wt,generateMipmaps:!1}),O.map.texture.name=N.name+".shadowMap",O.map.depthTexture=new En(s.x,s.y,Oi),O.map.depthTexture.name=N.name+".shadowMapDepth",O.map.depthTexture.format=wn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ei,O.map.depthTexture.magFilter=ei}else N.isPointLight?(O.map=new Lo(s.x),O.map.depthTexture=new oo(s.x,Ki)):(O.map=new bt(s.x,s.y),O.map.depthTexture=new En(s.x,s.y,Ki)),O.map.depthTexture.name=N.name+".shadowMap",O.map.depthTexture.format=wn,this.type===Ms?(O.map.depthTexture.compareFunction=H?Ph:Ch,O.map.depthTexture.minFilter=wt,O.map.depthTexture.magFilter=wt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ei,O.map.depthTexture.magFilter=ei);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();N.isPointLight!==!0&&O.updateMatrices(N,M);let Q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let ge=0;ge<q;ge++){let Pe=O.getCamera(ge);if(N.isPointLight){let K=O.camera,te=O.matrix,de=N.distance||K.far;de!==K.far&&(K.far=de,K.updateProjectionMatrix()),Po.setFromMatrixPosition(N.matrixWorld),K.position.copy(Po),Yh.copy(K.position),Yh.add(p_[ge]),K.up.copy(m_[ge]),K.lookAt(Yh),K.updateMatrixWorld(),te.makeTranslation(-Po.x,-Po.y,-Po.z),Tf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Tf,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(O.map),n.clear());let K=O.getViewport(ge);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o)}i=O.getFrustum(ge),v(x,M,Pe,N,Q,this.type)}O.isPointLightShadow!==!0&&this.type===mr&&y(O,M),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,I)};function y(b,x){let M=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new bt(s.x,s.y,{format:Qn,type:Et}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,M,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,M,f,_,null)}function w(b,x,M,L){let R=null,I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,B=x.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let F=D[B];F===void 0&&(F=R.clone(),D[B]=F,x.addEventListener("dispose",S)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,L===mr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=n.properties.get(R);U.light=M}return R}function v(b,x,M,L,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===mr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let D=e.update(b),F=b.material;if(Array.isArray(F)){let N=D.groups;for(let O=0,X=N.length;O<X;O++){let H=N[O],q=F[H.materialIndex];if(q&&q.visible){let Q=w(b,q,L,I);b.onBeforeShadow(n,b,x,M,D,Q,H),n.renderBufferDirect(M,null,D,Q,b,H),b.onAfterShadow(n,b,x,M,D,Q,H)}}}else if(F.visible){let N=w(b,F,L,I);b.onBeforeShadow(n,b,x,M,D,N,null),n.renderBufferDirect(M,null,D,N,b,null),b.onAfterShadow(n,b,x,M,D,N,null)}}let B=b.children;for(let D=0,F=B.length;D<F;D++)v(B[D],x,M,L,R,I)}function S(b){b.target.removeEventListener("dispose",S);for(let M in c){let L=c[M],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function x_(n,e){function t(){let k=!1,ee=new vt,Z=null,ue=new vt(0,0,0,0);return{setMask:function(ae){Z!==ae&&!k&&(n.colorMask(ae,ae,ae,ae),Z=ae)},setLocked:function(ae){k=ae},setClear:function(ae,ce,Le,Ke,oe){oe===!0&&(ae*=Ke,ce*=Ke,Le*=Ke),ee.set(ae,ce,Le,Ke),ue.equals(ee)===!1&&(n.clearColor(ae,ce,Le,Ke),ue.copy(ee))},reset:function(){k=!1,Z=null,ue.set(-1,0,0,0)}}}function i(){let k=!1,ee=!1,Z=null,ue=null,ae=null;return{setReversed:function(ce){if(ee!==ce){let Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ee=ce;let Ke=ae;ae=null,this.setClear(Ke)}},getReversed:function(){return ee},setTest:function(ce){ce?ne(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!k&&(n.depthMask(ce),Z=ce)},setFunc:function(ce){if(ee&&(ce=ef[ce]),ue!==ce){switch(ce){case Ia:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case Fa:n.depthFunc(n.EQUAL);break;case Na:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ce}},setLocked:function(ce){k=ce},setClear:function(ce){ae!==ce&&(ae=ce,ee&&(ce=1-ce),n.clearDepth(ce))},reset:function(){k=!1,Z=null,ue=null,ae=null,ee=!1}}}function s(){let k=!1,ee=null,Z=null,ue=null,ae=null,ce=null,Le=null,Ke=null,oe=null;return{setTest:function(De){k||(De?ne(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(De){ee!==De&&!k&&(n.stencilMask(De),ee=De)},setFunc:function(De,Ze,ye){(Z!==De||ue!==Ze||ae!==ye)&&(n.stencilFunc(De,Ze,ye),Z=De,ue=Ze,ae=ye)},setOp:function(De,Ze,ye){(ce!==De||Le!==Ze||Ke!==ye)&&(n.stencilOp(De,Ze,ye),ce=De,Le=Ze,Ke=ye)},setLocked:function(De){k=De},setClear:function(De){oe!==De&&(n.clearStencil(De),oe=De)},reset:function(){k=!1,ee=null,Z=null,ue=null,ae=null,ce=null,Le=null,Ke=null,oe=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,w=null,v=null,S=null,b=null,x=null,M=new Ee(0,0,0),L=0,R=!1,I=null,U=null,B=null,D=null,F=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=X>=2);let q=null,Q={},ge=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),K=new vt().fromArray(ge),te=new vt().fromArray(Pe);function de(k,ee,Z,ue){let ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(k,ce),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Z;Le++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(ee+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}let _e={};_e[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(ir),Ut(!1),gt(xh),ne(n.CULL_FACE),_t(Rn);function ne(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function we(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ot(k,ee){return d[k]!==ee?(n.bindFramebuffer(k,ee),d[k]=ee,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ee),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ie(k,ee){let Z=p,ue=!1;if(k){Z=f.get(ee),Z===void 0&&(Z=[],f.set(ee,Z));let ae=k.textures;if(Z.length!==ae.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Le=ae.length;ce<Le;ce++)Z[ce]=n.COLOR_ATTACHMENT0+ce;Z.length=ae.length,ue=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ue=!0);ue&&n.drawBuffers(Z)}function ke(k){return _!==k?(n.useProgram(k),_=k,!0):!1}let $e={[Ss]:n.FUNC_ADD,[wd]:n.FUNC_SUBTRACT,[Ed]:n.FUNC_REVERSE_SUBTRACT};$e[Td]=n.MIN,$e[Ad]=n.MAX;let Ye={[Rd]:n.ZERO,[go]:n.ONE,[Cd]:n.SRC_COLOR,[yh]:n.SRC_ALPHA,[Nd]:n.SRC_ALPHA_SATURATE,[Dd]:n.DST_COLOR,[Id]:n.DST_ALPHA,[Pd]:n.ONE_MINUS_SRC_COLOR,[xr]:n.ONE_MINUS_SRC_ALPHA,[Fd]:n.ONE_MINUS_DST_COLOR,[Ld]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[Od]:n.CONSTANT_ALPHA,[Bd]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(k,ee,Z,ue,ae,ce,Le,Ke,oe,De){if(k===Rn){m===!0&&(we(n.BLEND),m=!1);return}if(m===!1&&(ne(n.BLEND),m=!0),k!==cl){if(k!==g||De!==R){if((y!==Ss||S!==Ss)&&(n.blendEquation(n.FUNC_ADD),y=Ss,S=Ss),De)switch(k){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFunc(n.ONE,n.ONE);break;case vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _h:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",k);break}else switch(k){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vh:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",k);break}w=null,v=null,b=null,x=null,M.set(0,0,0),L=0,g=k,R=De}return}ae=ae||ee,ce=ce||Z,Le=Le||ue,(ee!==y||ae!==S)&&(n.blendEquationSeparate($e[ee],$e[ae]),y=ee,S=ae),(Z!==w||ue!==v||ce!==b||Le!==x)&&(n.blendFuncSeparate(Ye[Z],Ye[ue],Ye[ce],Ye[Le]),w=Z,v=ue,b=ce,x=Le),(Ke.equals(M)===!1||oe!==L)&&(n.blendColor(Ke.r,Ke.g,Ke.b,oe),M.copy(Ke),L=oe),g=k,R=!1}function Mt(k,ee){k.side===ti?we(n.CULL_FACE):ne(n.CULL_FACE);let Z=k.side===oi;ee&&(Z=!Z),Ut(Z),k.blending===gr&&k.transparent===!1?_t(Rn):_t(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ue=k.stencilWrite;a.setTest(ue),ue&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ht(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(k){I!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),I=k)}function gt(k){k!==bd?(ne(n.CULL_FACE),k!==U&&(k===xh?n.cullFace(n.BACK):k===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),U=k}function Je(k){k!==B&&(O&&n.lineWidth(k),B=k)}function ht(k,ee,Z){k?(ne(n.POLYGON_OFFSET_FILL),(D!==ee||F!==Z)&&(D=ee,F=Z,o.getReversed()&&(ee=-ee,Z=-Z),n.polygonOffset(ee,Z))):we(n.POLYGON_OFFSET_FILL)}function kt(k){k?ne(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function ii(k){k===void 0&&(k=n.TEXTURE0+N-1),q!==k&&(n.activeTexture(k),q=k)}function Dt(k,ee,Z){Z===void 0&&(q===null?Z=n.TEXTURE0+N-1:Z=q);let ue=Q[Z];ue===void 0&&(ue={type:void 0,texture:void 0},Q[Z]=ue),(ue.type!==k||ue.texture!==ee)&&(q!==Z&&(n.activeTexture(Z),q=Z),n.bindTexture(k,ee||_e[k]),ue.type=k,ue.texture=ee)}function G(){let k=Q[q];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Di(){try{n.compressedTexImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function xe(){try{n.texSubImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function He(){try{n.texStorage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function P(){try{n.texStorage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function E(){try{n.texImage2D(...arguments)}catch(k){Oe("WebGLState:",k)}}function W(){try{n.texImage3D(...arguments)}catch(k){Oe("WebGLState:",k)}}function se(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function ie(k,ee){u[k]!==ee&&(n.pixelStorei(k,ee),u[k]=ee)}function le(k){K.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function pe(k){te.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function J(k,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let ue=Z.get(k);ue===void 0&&(ue=n.getUniformBlockIndex(ee,k.name),n.uniformBlockBinding(ee,ue,ue),Z.set(k,ue))}function j(k,ee,Z){let ae=c.get(ee).get(k);l[ae]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,Z),l[ae]=Z)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,Q={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,w=null,v=null,S=null,b=null,x=null,M=new Ee(0,0,0),L=0,R=!1,I=null,U=null,B=null,D=null,F=null,K.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:we,bindFramebuffer:ot,drawBuffers:Ie,useProgram:ke,setBlending:_t,setMaterial:Mt,setFlipSided:Ut,setCullFace:gt,setLineWidth:Je,setPolygonOffset:ht,setScissorTest:kt,activeTexture:ii,bindTexture:Dt,unbindTexture:G,compressedTexImage2D:Di,compressedTexImage3D:At,texImage2D:E,texImage3D:W,pixelStorei:ie,getParameter:se,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:He,texStorage3D:P,texSubImage2D:Rt,texSubImage3D:xe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Ue,scissor:le,viewport:pe,reset:he}}function v_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Jr("canvas")}function y(P,E,W){let se=1,ie=He(P);if((ie.width>W||ie.height>W)&&(se=W/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let le=Math.floor(se*ie.width),pe=Math.floor(se*ie.height);d===void 0&&(d=g(le,pe));let J=E?g(le,pe):d;return J.width=le,J.height=pe,J.getContext("2d").drawImage(P,0,0,le,pe),Ne("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+le+"x"+pe+")."),J}else return"data"in P&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function w(P){return P.generateMipmaps}function v(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,E,W,se,ie,le=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===n.RED&&(W===n.FLOAT&&(J=n.R32F),W===n.HALF_FLOAT&&(J=n.R16F),W===n.UNSIGNED_BYTE&&(J=n.R8),W===n.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),W===n.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.R8UI),W===n.UNSIGNED_SHORT&&(J=n.R16UI),W===n.UNSIGNED_INT&&(J=n.R32UI),W===n.BYTE&&(J=n.R8I),W===n.SHORT&&(J=n.R16I),W===n.INT&&(J=n.R32I)),E===n.RG&&(W===n.FLOAT&&(J=n.RG32F),W===n.HALF_FLOAT&&(J=n.RG16F),W===n.UNSIGNED_BYTE&&(J=n.RG8),W===n.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),W===n.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RG8UI),W===n.UNSIGNED_SHORT&&(J=n.RG16UI),W===n.UNSIGNED_INT&&(J=n.RG32UI),W===n.BYTE&&(J=n.RG8I),W===n.SHORT&&(J=n.RG16I),W===n.INT&&(J=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGB8UI),W===n.UNSIGNED_SHORT&&(J=n.RGB16UI),W===n.UNSIGNED_INT&&(J=n.RGB32UI),W===n.BYTE&&(J=n.RGB8I),W===n.SHORT&&(J=n.RGB16I),W===n.INT&&(J=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),W===n.UNSIGNED_INT&&(J=n.RGBA32UI),W===n.BYTE&&(J=n.RGBA8I),W===n.SHORT&&(J=n.RGBA16I),W===n.INT&&(J=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),W===n.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),E===n.RGBA){let j=le?Kr:Qe.getTransfer(ie);W===n.FLOAT&&(J=n.RGBA32F),W===n.HALF_FLOAT&&(J=n.RGBA16F),W===n.UNSIGNED_BYTE&&(J=j===ut?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),W===n.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(P,E){let W;return P?E===null||E===Ki||E===Ts?W=n.DEPTH24_STENCIL8:E===Oi?W=n.DEPTH32F_STENCIL8:E===_r&&(W=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ki||E===Ts?W=n.DEPTH_COMPONENT24:E===Oi?W=n.DEPTH_COMPONENT32F:E===_r&&(W=n.DEPTH_COMPONENT16),W}function M(P,E){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==ei&&P.minFilter!==wt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function L(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),_.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function I(P){B(P.target)}function U(P){D(P.target)}function B(P){P.removeEventListener("dispose",I),R(P),N(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",U),R(P),X(P)}function F(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):B(E))}p.clear(),u.clear()}function N(P){let E=i.get(P);if(E.__webglInit===void 0)return;let W=P.source,se=f.get(W);if(se){let ie=se[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(P),Object.keys(se).length===0&&f.delete(W)}i.remove(P)}function O(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let W=P.source,se=f.get(W);delete se[E.__cacheKey],o.memory.textures--}function X(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&B(W),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let le=0;le<E.__webglFramebuffer[ie].length;le++)n.deleteFramebuffer(E.__webglFramebuffer[ie][le]);else n.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[ie]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let se=P.textures;for(let ie=0,le=se.length;ie<le;ie++){let pe=i.get(se[ie]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(se[ie])}i.remove(P)}let H=0;function q(){H=0}function Q(){return H}function ge(P){H=P}function Pe(){let P=H;return P>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function K(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function te(P,E){let W=i.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let se=P.image;if(se===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(W,P,E);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function de(P,E){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Mt(W,P,E);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function _e(P,E){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Mt(W,P,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function ne(P,E){let W=i.get(P);if(P.version>0&&W.__version!==P.version){Ut(W,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let we={[nn]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},ot={[ei]:n.NEAREST,[Gd]:n.NEAREST_MIPMAP_NEAREST,[So]:n.NEAREST_MIPMAP_LINEAR,[wt]:n.LINEAR,[dl]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},Ie={[qd]:n.NEVER,[Ih]:n.ALWAYS,[Xd]:n.LESS,[Ch]:n.LEQUAL,[Yd]:n.EQUAL,[Ph]:n.GEQUAL,[Zd]:n.GREATER,[Kd]:n.NOTEQUAL};function ke(P,E){if(E.type===Oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===wt||E.magFilter===dl||E.magFilter===So||E.magFilter===ki||E.minFilter===wt||E.minFilter===dl||E.minFilter===So||E.minFilter===ki)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,we[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,we[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,we[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ot[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ot[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ei||E.minFilter!==So&&E.minFilter!==ki||E.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function $e(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I),L(E));let se=E.source,ie=f.get(se);ie===void 0&&(ie={},f.set(se,ie));let le=K(E);if(le!==P.__cacheKey){ie[le]===void 0&&(ie[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[le].usedTimes++;let pe=ie[P.__cacheKey];pe!==void 0&&(ie[P.__cacheKey].usedTimes--,pe.usedTimes===0&&O(E)),P.__cacheKey=le,P.__webglTexture=ie[le].texture}return W}function Ye(P,E,W){return Math.floor(Math.floor(P/W)/E)}function _t(P,E,W,se){let le=P.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,se,E.data);else{le.sort((k,ee)=>k.start-ee.start);let pe=0;for(let k=1;k<le.length;k++){let ee=le[pe],Z=le[k],ue=ee.start+ee.count,ae=Ye(Z.start,E.width,4),ce=Ye(ee.start,E.width,4);Z.start<=ue+1&&ae===ce&&Ye(Z.start+Z.count-1,E.width,4)===ae?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++pe,le[pe]=Z)}le.length=pe+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let k=0,ee=le.length;k<ee;k++){let Z=le[k],ue=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),ce=ue%E.width,Le=Math.floor(ue/E.width),Ke=ae,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,ce,Le,Ke,oe,W,se,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Mt(P,E,W){let se=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=n.TEXTURE_3D);let ie=$e(P,E),le=E.source;t.bindTexture(se,P.__webglTexture,n.TEXTURE0+W);let pe=i.get(le);if(le.version!==pe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let oe=Qe.getPrimaries(Qe.workingColorSpace),De=E.colorSpace===In?null:Qe.getPrimaries(E.colorSpace),Ze=E.colorSpace===In||oe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let j=y(E.image,!1,s.maxTextureSize);j=Ue(E,j);let he=r.convert(E.format,E.colorSpace),k=r.convert(E.type),ee=b(E.internalFormat,he,k,E.normalized,E.colorSpace,E.isVideoTexture);ke(se,E);let Z,ue=E.mipmaps,ae=E.isVideoTexture!==!0,ce=pe.__version===void 0||ie===!0,Le=le.dataReady,Ke=M(E,j);if(E.isDepthTexture)ee=x(E.format===Pn,E.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,he,k,null));else if(E.isDataTexture)if(ue.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Ke,ee,ue[0].width,ue[0].height);for(let oe=0,De=ue.length;oe<De;oe++)Z=ue[oe],ae?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,he,k,Z.data):t.texImage2D(n.TEXTURE_2D,oe,ee,Z.width,Z.height,0,he,k,Z.data);E.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,Ke,ee,j.width,j.height),Le&&_t(E,j,he,k)):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,he,k,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,ee,ue[0].width,ue[0].height,j.depth);for(let oe=0,De=ue.length;oe<De;oe++)if(Z=ue[oe],E.format!==Ii)if(he!==null)if(ae){if(Le)if(E.layerUpdates.size>0){let Ze=Hh(Z.width,Z.height,E.format,E.type);for(let ye of E.layerUpdates){let xt=Z.data.subarray(ye*Ze/Z.data.BYTES_PER_ELEMENT,(ye+1)*Ze/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,Z.width,Z.height,1,he,xt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,j.depth,he,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ee,Z.width,Z.height,j.depth,0,Z.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,j.depth,he,k,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ee,Z.width,Z.height,j.depth,0,he,k,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Ke,ee,ue[0].width,ue[0].height);for(let oe=0,De=ue.length;oe<De;oe++)Z=ue[oe],E.format!==Ii?he!==null?ae?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,he,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ee,Z.width,Z.height,0,Z.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Z.width,Z.height,he,k,Z.data):t.texImage2D(n.TEXTURE_2D,oe,ee,Z.width,Z.height,0,he,k,Z.data)}else if(E.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,ee,j.width,j.height,j.depth),Le)if(E.layerUpdates.size>0){let oe=Hh(j.width,j.height,E.format,E.type);for(let De of E.layerUpdates){let Ze=j.data.subarray(De*oe/j.data.BYTES_PER_ELEMENT,(De+1)*oe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,j.width,j.height,1,he,k,Ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,k,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,he,k,j.data);else if(E.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,Ke,ee,j.width,j.height,j.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,k,j.data)):t.texImage3D(n.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,he,k,j.data);else if(E.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,Ke,ee,j.width,j.height);else{let oe=j.width,De=j.height;for(let Ze=0;Ze<Ke;Ze++)t.texImage2D(n.TEXTURE_2D,Ze,ee,oe,De,0,he,k,null),oe>>=1,De>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),j.parentNode!==oe){oe.appendChild(j),u.add(E),oe.onpaint=De=>{let Ze=De.changedElements;for(let ye of u)Ze.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Ze=n.RGBA,ye=n.RGBA,xt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ze,ye,xt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&ce){let oe=He(ue[0]);t.texStorage2D(n.TEXTURE_2D,Ke,ee,oe.width,oe.height)}for(let oe=0,De=ue.length;oe<De;oe++)Z=ue[oe],ae?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,he,k,Z):t.texImage2D(n.TEXTURE_2D,oe,ee,he,k,Z);E.generateMipmaps=!1}else if(ae){if(ce){let oe=He(j);t.texStorage2D(n.TEXTURE_2D,Ke,ee,oe.width,oe.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,k,j)}else t.texImage2D(n.TEXTURE_2D,0,ee,he,k,j);w(E)&&E.mipmapsAutoUpdate===!0&&v(se),pe.__version=le.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ut(P,E,W){if(E.image.length!==6)return;let se=$e(P,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let le=i.get(ie);if(ie.version!==le.__version||se===!0){t.activeTexture(n.TEXTURE0+W);let pe=Qe.getPrimaries(Qe.workingColorSpace),J=E.colorSpace===In?null:Qe.getPrimaries(E.colorSpace),j=E.colorSpace===In||pe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let he=E.isCompressedTexture||E.image[0].isCompressedTexture,k=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let ye=0;ye<6;ye++)!he&&!k?ee[ye]=y(E.image[ye],!0,s.maxCubemapSize):ee[ye]=k?E.image[ye].image:E.image[ye],ee[ye]=Ue(E,ee[ye]);let Z=ee[0],ue=r.convert(E.format,E.colorSpace),ae=r.convert(E.type),ce=b(E.internalFormat,ue,ae,E.normalized,E.colorSpace),Le=E.isVideoTexture!==!0,Ke=le.__version===void 0||se===!0,oe=ie.dataReady,De=M(E,Z);ke(n.TEXTURE_CUBE_MAP,E);let Ze;if(E.isDepthTexture){if(ce=x(E.format===Pn,E.type),Ke)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,Z.width,Z.height,0,ue,ae,null)}else if(he){Le&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ce,Z.width,Z.height);for(let ye=0;ye<6;ye++){Ze=ee[ye].mipmaps;for(let xt=0;xt<Ze.length;xt++){let Kt=Ze[xt];E.format!==Ii?ue!==null?Le?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt,0,0,Kt.width,Kt.height,ue,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt,ce,Kt.width,Kt.height,0,Kt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt,0,0,Kt.width,Kt.height,ue,ae,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt,ce,Kt.width,Kt.height,0,ue,ae,Kt.data)}}}else{if(Ze=E.mipmaps,Le&&Ke){Ze.length>0&&De++;let ye=He(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ce,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(k){Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ee[ye].width,ee[ye].height,ue,ae,ee[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,ee[ye].width,ee[ye].height,0,ue,ae,ee[ye].data);for(let xt=0;xt<Ze.length;xt++){let kn=Ze[xt].image[ye].image;Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt+1,0,0,kn.width,kn.height,ue,ae,kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt+1,ce,kn.width,kn.height,0,ue,ae,kn.data)}}else{Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ue,ae,ee[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,ue,ae,ee[ye]);for(let xt=0;xt<Ze.length;xt++){let Kt=Ze[xt];Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt+1,0,0,ue,ae,Kt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,xt+1,ce,ue,ae,Kt.image[ye])}}}w(E)&&E.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),le.__version=ie.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function gt(P,E,W,se,ie,le){let pe=r.convert(W.format,W.colorSpace),J=r.convert(W.type),j=b(W.internalFormat,pe,J,W.normalized,W.colorSpace),he=i.get(E),k=i.get(W);if(k.__renderTarget=E,!he.__hasExternalTextures){let ee=Math.max(1,E.width>>le),Z=Math.max(1,E.height>>le);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,le,j,ee,Z,E.depth,0,pe,J,null):t.texImage2D(ie,le,j,ee,Z,0,pe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),xe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ie,k.__webglTexture,0,Rt(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ie,k.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(P,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let se=E.depthTexture,ie=se&&se.isDepthTexture?se.type:null,le=x(E.stencilBuffer,ie),pe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(E),le,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(E),le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,P)}else{let se=E.textures;for(let ie=0;ie<se.length;ie++){let le=se[ie],pe=r.convert(le.format,le.colorSpace),J=r.convert(le.type),j=b(le.internalFormat,pe,J,le.normalized,le.colorSpace);xe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(E),j,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(E),j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(P,E,W){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(E.depthTexture);ie.__renderTarget=E;let le=se?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||le.width!==E.width||le.height!==E.height)&&(le.width=E.width,le.height=E.height,E.depthTexture.needsUpdate=!0),se?ne(E.depthTexture,0):te(E.depthTexture,0);let pe=ie.__webglTexture,J=Rt(E),j=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,he=E.depthTexture.format===Pn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===wn)xe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,j,pe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,he,j,pe,0);else if(E.depthTexture.format===Pn)xe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,j,pe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,he,j,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(P){let E=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let se=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=se}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)ht(E.__webglFramebuffer[se],P,se);else P.texture.mipmaps.length>0?ht(E.__webglFramebuffer[0],P,0):ht(E.__webglFramebuffer,P,0);else if(W){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=n.createRenderbuffer(),Je(E.__webglDepthbuffer[se],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,le)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Je(E.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ii(P,E,W){let se=i.get(P);E!==void 0&&gt(se.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&kt(P)}function Dt(P){let E=P.texture,W=i.get(P),se=i.get(E);P.addEventListener("dispose",U),L(P);let ie=P.textures,le=P.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=E.version,o.memory.textures++),le){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[J][j]=n.createFramebuffer()}else W.__webglFramebuffer[J]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)W.__webglFramebuffer[J]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pe)for(let J=0,j=ie.length;J<j;J++){let he=i.get(ie[J]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&xe(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){let j=ie[J];W.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let he=r.convert(j.format,j.colorSpace),k=r.convert(j.type),ee=b(j.internalFormat,he,k,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),Z=Rt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,ee,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,W.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Je(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),ke(n.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)gt(W.__webglFramebuffer[J][j],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else gt(W.__webglFramebuffer[J],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(E)?v(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,j=ie.length;J<j;J++){let he=ie[J],k=i.get(he),ee=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),ke(ee,he),gt(W.__webglFramebuffer,P,he,n.COLOR_ATTACHMENT0+J,ee,0),w(he)&&v(ee)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),ke(J,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)gt(W.__webglFramebuffer[j],P,E,n.COLOR_ATTACHMENT0,J,j);else gt(W.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,J,0);w(E)?v(J):E.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&kt(P)}function G(P){let E=P.textures;for(let W=0,se=E.length;W<se;W++){let ie=E[W];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let le=S(P),pe=i.get(ie).__webglTexture;t.bindTexture(le,pe),v(le),t.unbindTexture()}}}let Di=[];function At(P){if(P.samples>0){if(xe(P)===!1){let E=P.textures,W=P.width,se=P.height,ie=n.COLOR_BUFFER_BIT,le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(P),J=E.length>1;if(J)for(let he=0;he<E.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<E.length;he++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let k=i.get(E[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,W,se,0,0,W,se,ie,n.NEAREST),l===!0&&(Di.length=0,Di.push(n.COLOR_ATTACHMENT0+he),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Di.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Di))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<E.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let k=i.get(E[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Rt(P){return Math.min(s.maxSamples,P.samples)}function xe(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ue(P,E){let W=P.colorSpace,se=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Zr&&W!==In&&(Qe.getTransfer(W)===ut?(se!==Ii||ie!==fi)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",W)),E}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=ge,this.setTexture2D=te,this.setTexture2DArray=de,this.setTexture3D=_e,this.setTextureCube=ne,this.rebindTextures=ii,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=xe,this.dispose=F}function __(n,e){function t(i,s=In){let r,o=Qe.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Th)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sh)return n.BYTE;if(i===wh)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===Et)return n.HALF_FLOAT;if(i===Ah)return n.ALPHA;if(i===Rh)return n.RGB;if(i===Ii)return n.RGBA;if(i===wn)return n.DEPTH_COMPONENT;if(i===Pn)return n.DEPTH_STENCIL;if(i===jn)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===Qn)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===wo||i===Eo||i===To||i===Ao)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===yl||i===bl||i===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===wl||i===El||i===Tl||i===Al||i===Ro||i===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sl||i===wl)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===El)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return r.COMPRESSED_R11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ro)return r.COMPRESSED_RG11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Fl||i===Nl||i===Ul||i===kl||i===Ol||i===Bl||i===zl||i===Hl||i===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Wl||i===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vl)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Xl||i===Co||i===Yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ft({vertexShader:y_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends sn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new tu,g={},y=t.getContextAttributes(),w=null,v=null,S=[],b=[],x=new ve,M=null,L=null,R=new si;R.viewport=new vt;let I=new si;I.viewport=new vt;let U=[R,I],B=new al,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=S[K];return te===void 0&&(te=new ar,S[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=S[K];return te===void 0&&(te=new ar,S[K]=te),te.getGripSpace()},this.getHand=function(K){let te=S[K];return te===void 0&&(te=new ar,S[K]=te),te.getHandSpace()};function N(K){let te=b.indexOf(K.inputSource);if(te===-1)return;let de=S[te];de!==void 0&&(de.update(K.inputSource,K.frame,c||o),de.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let K=0;K<S.length;K++){let te=b[K];te!==null&&(b[K]=null,S[K].disconnect(te))}D=null,F=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,v=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,_e=null,ne=null;y.depth&&(ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?Pn:wn,_e=y.stencil?Ts:Ki);let we={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new bt(d.textureWidth,d.textureHeight,{format:Ii,type:fi,depthTexture:new En(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new bt(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(K){for(let te=0;te<K.removed.length;te++){let de=K.removed[te],_e=b.indexOf(de);_e>=0&&(b[_e]=null,S[_e].disconnect(de))}for(let te=0;te<K.added.length;te++){let de=K.added[te],_e=b.indexOf(de);if(_e===-1){for(let we=0;we<S.length;we++)if(we>=b.length){b.push(de),_e=we;break}else if(b[we]===null){b[we]=de,_e=we;break}if(_e===-1)break}let ne=S[_e];ne&&ne.connect(de)}}function H(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let te=K.near,de=K.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(de=m.depthFar)),B.near=I.near=R.near=te,B.far=I.far=R.far=de,(D!==B.near||F!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,F=B.far),B.layers.mask=K.layers.mask|6,R.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let _e=K.parent,ne=B.cameras;H(B,_e);for(let we=0;we<ne.length;we++)H(ne[we],_e);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),q(K,B,_e)};function q(K,te,de){de===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=rr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return g[K]};let Q=null;function ge(K,te){if(h=te.getViewerPose(c||o),p=te,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let _e=!1;de.length!==B.cameras.length&&(B.cameras.length=0,_e=!0);for(let Ie=0;Ie<de.length;Ie++){let ke=de[Ie],$e=null;if(f!==null)$e=f.getViewport(ke);else{let _t=u.getViewSubImage(d,ke);$e=_t.viewport,Ie===0&&(e.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(v))}let Ye=U[Ie];Ye===void 0&&(Ye=new si,Ye.layers.enable(Ie),Ye.viewport=new vt,U[Ie]=Ye),Ye.matrix.fromArray(ke.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(ke.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set($e.x,$e.y,$e.width,$e.height),Ie===0&&(B.matrix.copy(Ye.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),_e===!0&&B.cameras.push(Ye)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ie=u.getDepthInformation(de[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ie=0;Ie<de.length;Ie++){let ke=de[Ie].camera;if(ke){let $e=g[ke];$e||($e=new ao,g[ke]=$e);let Ye=u.getCameraImage(ke);$e.sourceTexture=Ye}}}}for(let de=0;de<S.length;de++){let _e=b[de],ne=S[de];_e!==null&&ne!==void 0&&ne.update(_e,te,c||o)}Q&&Q(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let Pe=new Af;Pe.setAnimationLoop(ge),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}},M_=new qe,kf=new ze;kf.set(-1,0,0,0,1,0,0,0,1);function S_(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Oh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===oi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===oi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,v=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===oi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w_(n,e,t,i){let s={},r={};function o(y,w){let v=w.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,w){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let S=w.program;i.updateUBOMapping(y,S);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let w=n.createBuffer(),v=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,x=v.length;b<x;b++){let M=v[b];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)h(M[L],b,L,S);else h(M,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,v,S){if(d(y,w,v,S)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let L=0;L<x.length;L++){let R=x[L],I=_(R,!0);u(R,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function u(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function d(y,w,v,S){let b=y.value,x=w+"_"+v;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let M=S[x],L=!1;for(let R=0;R<b.length;R++)f(b[R],M,R)===!0&&(L=!0);return L}return f(b,S,x)}function f(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let S=w[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let w=y.uniforms,v=0,S=16;for(let x=0,M=w.length;x<M;x++){let L=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,I=L.length;R<I;R++){let U=L[R],B=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(w[x])||Array.isArray(U.value),F=v;for(let O=0,X=B.length;O<X;O++){let H=B[O],q=_(H,D),Q=v%S,ge=Q%q.boundary,Pe=Q+ge;v+=ge,Pe!==0&&S-Pe<q.storage&&(v+=S-Pe),O===0&&(F=v),v+=q.storage}let N=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new N((v-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let b=v%S;return b>0&&(v+=S-b),y.__size=v,y.__cache={},this}function _(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var E_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hn=null;function T_(){return hn===null&&(hn=new Xi(E_,16,16,Qn,Et),hn.name="DFG_LUT",hn.minFilter=wt,hn.magFilter=wt,hn.wrapS=Ni,hn.wrapT=Ni,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}var Ql=class{constructor(e={}){let{canvas:t=Jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=f,m=new Set([vl,xl,gl]),g=new Set([fi,Ki,_r,Ts,pl,ml]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,b=null,x=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,B=null,D=null,F=null;this._outputColorSpace=$t;let N=0,O=0,X=null,H=-1,q=null,Q=new vt,ge=new vt,Pe=null,K=new Ee(0),te=0,de=t.width,_e=t.height,ne=1,we=null,ot=null,Ie=new vt(0,0,de,_e),ke=new vt(0,0,de,_e),$e=!1,Ye=new qn,_t=new Va,Mt=!1,Ut=!1,gt=new qe,Je=new C,ht=new vt,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function Dt(){return X===null?ne:1}let G=i;function Di(T,z){return t.getContext(T,z)}let At,Rt,xe,Wt,Ue,He,P,E,W,se,ie,le,pe,J,j,he,k,ee,Z,ue,ae,ce,Le;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){let z="webgl2";if(G=Di(z,T),G===null)throw Di(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(T){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Oe("WebGLRenderer: "+T.message),T}function Ke(){At=new kx(G),At.init(),ae=new __(G,At),Rt=new Tx(G,At,e,ae),xe=new x_(G,At),Rt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),B=G.createFramebuffer(),D=G.createFramebuffer(),F=G.createFramebuffer(),Wt=new zx(G),Ue=new n_,He=new v_(G,At,xe,Ue,Rt,ae,Wt),P=new Ux(R),E=new Gm(G),ce=new wx(G,E),W=new Ox(G,E,Wt,ce),se=new Gx(G,W,E,ce,Wt),ee=new Hx(G,Rt,He),j=new Ax(Ue),ie=new i_(R,P,At,Rt,ce,j),le=new S_(R,Ue),pe=new r_,J=new u_(At),k=new Sx(R,P,xe,se,p,l),he=new g_(R,se,Rt),Le=new w_(G,Wt,Rt,xe),Z=new Ex(G,At,Wt),ue=new Bx(G,At,Wt),Wt.programs=ie.programs,R.capabilities=Rt,R.extensions=At,R.properties=Ue,R.renderLists=pe,R.shadowMap=he,R.state=xe,R.info=Wt}_!==fi&&(L=new Wx(_,t.width,t.height,a,s,r));let oe=new iu(R,G);this.xr=oe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=At.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=At.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(T){T!==void 0&&(ne=T,this.setSize(de,_e,!1))},this.getSize=function(T){return T.set(de,_e)},this.setSize=function(T,z,Y=!0){if(oe.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}de=T,_e=z,t.width=Math.floor(T*ne),t.height=Math.floor(z*ne),Y===!0&&(t.style.width=T+"px",t.style.height=z+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(de*ne,_e*ne).floor()},this.setDrawingBufferSize=function(T,z,Y){de=T,_e=z,ne=Y,t.width=Math.floor(T*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(_===fi){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,z,Y,V){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,z,Y,V),xe.viewport(Q.copy(Ie).multiplyScalar(Dt()).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,z,Y,V){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,z,Y,V),xe.scissor(ge.copy(ke).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){xe.setScissorTest($e=T)},this.setOpaqueSort=function(T){we=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,Y=!0){let V=0;if(T){let $=!1;if(X!==null){let me=X.texture.format;$=m.has(me)}if($){let me=X.texture.type,Te=g.has(me),fe=k.getClearColor(),Me=k.getClearAlpha(),Ce=fe.r,We=fe.g,nt=fe.b;Te?(y[0]=Ce,y[1]=We,y[2]=nt,y[3]=Me,G.clearBufferuiv(G.COLOR,0,y)):(w[0]=Ce,w[1]=We,w[2]=nt,w[3]=Me,G.clearBufferiv(G.COLOR,0,w))}else V|=G.COLOR_BUFFER_BIT}z&&(V|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&G.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),k.dispose(),pe.dispose(),J.dispose(),He.dispose(),Ue.dispose(),P.dispose(),se.dispose(),W.dispose(),ce.dispose(),Le.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Lu),oe.removeEventListener("sessionend",Du),hs.stop()};function De(T){T.preventDefault(),jr("WebGLRenderer: Context Lost."),I=!0}function Ze(){jr("WebGLRenderer: Context Restored."),I=!1;let T=Wt.autoReset,z=he.enabled,Y=he.autoUpdate,V=he.needsUpdate,$=he.type;Ke(),Wt.autoReset=T,he.enabled=z,he.autoUpdate=Y,he.needsUpdate=V,he.type=$}function ye(T){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){let z=T.target;z.removeEventListener("dispose",xt),Kt(z)}function Kt(T){kn(T),Ue.remove(T)}function kn(T){let z=Ue.get(T).programs;z!==void 0&&(z.forEach(function(Y){ie.releaseProgram(Y)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Y,V,$,me){z===null&&(z=kt);let Te=$.isMesh&&$.matrixWorld.determinantAffine()<0,fe=Np(T,z,Y,V,$);xe.setMaterial(V,Te);let Me=Y.index,Ce=1;if(V.wireframe===!0){if(Me=W.getWireframeAttribute(Y),Me===void 0)return;Ce=2}let We=Y.drawRange,nt=Y.attributes.position,Ae=We.start*Ce,st=(We.start+We.count)*Ce;me!==null&&(Ae=Math.max(Ae,me.start*Ce),st=Math.min(st,(me.start+me.count)*Ce)),Me!==null?(Ae=Math.max(Ae,0),st=Math.min(st,Me.count)):nt!=null&&(Ae=Math.max(Ae,0),st=Math.min(st,nt.count));let Ot=st-Ae;if(Ot<0||Ot===1/0)return;ce.setup($,V,fe,Y,Me);let St,yt=Z;if(Me!==null&&(St=E.get(Me),yt=ue,yt.setIndex(St)),$.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*Dt()),yt.setMode(G.LINES)):yt.setMode(G.TRIANGLES);else if($.isLine){let ci=V.linewidth;ci===void 0&&(ci=1),xe.setLineWidth(ci*Dt()),$.isLineSegments?yt.setMode(G.LINES):$.isLineLoop?yt.setMode(G.LINE_LOOP):yt.setMode(G.LINE_STRIP)}else $.isPoints?yt.setMode(G.POINTS):$.isSprite&&yt.setMode(G.TRIANGLES);if($.isBatchedMesh)if(At.get("WEBGL_multi_draw"))yt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ci=$._multiDrawStarts,Re=$._multiDrawCounts,gi=$._multiDrawCount,dt=Me?E.get(Me).bytesPerElement:1,us=Ue.get(V).currentProgram.getUniforms();for(let hi=0;hi<gi;hi++)us.setValue(G,"_gl_DrawID",hi),yt.render(ci[hi]/dt,Re[hi])}else if($.isInstancedMesh)yt.renderInstances(Ae,Ot,$.count);else if(Y.isInstancedBufferGeometry){let ci=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,ci);yt.renderInstances(Ae,Ot,Re)}else yt.render(Ae,Ot)};function Iu(T,z,Y,V){U!==null&&T.isNodeMaterial&&U.setObject(V,T),Mt===!0&&j.setState(T,Y,!1),T.transparent===!0&&T.side===ti&&T.forceSinglePass===!1?(T.side=oi,T.needsUpdate=!0,Nr(T,z,V),T.side=Jn,T.needsUpdate=!0,Nr(T,z,V),T.side=ti):Nr(T,z,V)}this.compile=function(T,z,Y=null){Y===null&&(Y=T),U!==null&&U.renderStart(T,z,Y),b=J.get(Y),b.init(z),M.push(b),Y.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),T!==Y&&T.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Ut=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,Ut),Mt===!0&&j.setGlobalState(this.clippingPlanes,z),U!==null&&he.render(b.state.shadowsArray,Y,z);let V=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let me=$.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let fe=me[Te];Iu(fe,Y,z,$),V.add(fe)}else Iu(me,Y,z,$),V.add(me)}),b=M.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(T,z,Y=null){let V=this.compile(T,z,Y);return new Promise($=>{function me(){if(V.forEach(function(Te){let Me=Ue.get(Te).currentProgram;(Me===void 0||Me.isReady())&&V.delete(Te)}),V.size===0){$(T);return}setTimeout(me,10)}At.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Bc=null;function Dp(T){Bc&&Bc(T)}function Lu(){hs.stop()}function Du(){hs.start()}let hs=new Af;hs.setAnimationLoop(Dp),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(T){Bc=T,oe.setAnimationLoop(T),T===null?hs.stop():hs.start()},oe.addEventListener("sessionstart",Lu),oe.addEventListener("sessionend",Du),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(T,z);let Y=oe.enabled===!0&&oe.isPresenting===!0,V=L!==null&&(X===null||Y)&&L.begin(R,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,z,X),b=J.get(T,M.length),b.init(z),b.state.textureUnits=He.getTextureUnits(),M.push(b),gt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?_t.setFromArrayCamera(z):Ye.setFromProjectionMatrix(gt,Ui,z.reversedDepth),Ut=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,Ut),S=pe.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&zc(Te,z,-1/0,R.sortObjects)}zc(T,z,0,R.sortObjects),S.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(we,ot),ii=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ii&&k.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&j.beginShadows();let $=b.state.shadowsArray;if(he.render($,T,z),Mt===!0&&j.endShadows(),(V&&L.hasRenderPass())===!1){let Te=S.opaque,fe=S.transmissive;if(b.setupLights(),z.isArrayCamera){let Me=z.cameras;if(fe.length>0)for(let Ce=0,We=Me.length;Ce<We;Ce++){let nt=Me[Ce];Nu(Te,fe,T,nt)}ii&&k.render(T);for(let Ce=0,We=Me.length;Ce<We;Ce++){let nt=Me[Ce];Fu(S,T,nt,nt.viewport)}}else fe.length>0&&Nu(Te,fe,T,z),ii&&k.render(T),Fu(S,T,z)}X!==null&&O===0&&(He.updateMultisampleRenderTarget(X),He.updateRenderTargetMipmap(X)),V&&L.end(R),T.isScene===!0&&T.onAfterRender(R,T,z),ce.resetDefaultState(),H=-1,q=null,M.pop(),M.length>0?(b=M[M.length-1],He.setTextureUnits(b.state.textureUnits),Mt===!0&&j.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,U!==null&&U.renderEnd()};function zc(T,z,Y,V){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Te=z.isArrayCamera?_t:Ye;if(!T.frustumCulled||T.intersectsFrustum(Te)){V&&ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let fe=se.update(T),Me=T.material;Me.visible&&S.push(T,fe,Me,Y,ht.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Te=z.isArrayCamera?_t:Ye;if(!T.frustumCulled||T.intersectsFrustum(Te)){let fe=se.update(T),Me=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ht.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ht.copy(fe.boundingSphere.center)),ht.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(Me)){let Ce=fe.groups;for(let We=0,nt=Ce.length;We<nt;We++){let Ae=Ce[We],st=Me[Ae.materialIndex];st&&st.visible&&S.push(T,fe,st,Y,ht.z,Ae,z)}}else Me.visible&&S.push(T,fe,Me,Y,ht.z,null,z)}}}let me=T.children;for(let Te=0,fe=me.length;Te<fe;Te++)zc(me[Te],z,Y,V)}function Fu(T,z,Y,V){let{opaque:$,transmissive:me,transparent:Te}=T;b.setupLightsView(Y),Mt===!0&&j.setGlobalState(R.clippingPlanes,Y),V&&xe.viewport(Q.copy(V)),$.length>0&&Qo($,z,Y),me.length>0&&Qo(me,z,Y),Te.length>0&&Qo(Te,z,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Nu(T,z,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Ae=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new bt(1,1,{generateMipmaps:!0,type:Ae?Et:fi,minFilter:ki,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let me=b.state.transmissionRenderTarget[V.id],Te=V.viewport||Q;me.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(K),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),ii&&k.render(Y);let We=R.toneMapping;R.toneMapping=ln;let nt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),Mt===!0&&j.setGlobalState(R.clippingPlanes,V),Qo(T,Y,V),He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let st=0,Ot=z.length;st<Ot;st++){let St=z[st],{object:yt,geometry:ci,material:Re,group:gi}=St;if(Re.side===ti&&yt.layers.test(V.layers)){let dt=Re.side;Re.side=oi,Re.needsUpdate=!0,Uu(yt,Y,V,ci,Re,gi),Re.side=dt,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me))}R.setRenderTarget(fe,Me,Ce),R.setClearColor(K,te),nt!==void 0&&(V.viewport=nt),R.toneMapping=We}function Qo(T,z,Y){let V=z.isScene===!0?z.overrideMaterial:null;for(let $=0,me=T.length;$<me;$++){let Te=T[$],{object:fe,geometry:Me,group:Ce}=Te,We=Te.material;We.allowOverride===!0&&V!==null&&(We=V),fe.layers.test(Y.layers)&&Uu(fe,z,Y,Me,We,Ce)}}function Uu(T,z,Y,V,$,me){U!==null&&$.isNodeMaterial&&U.setObject(T,$),T.onBeforeRender(R,z,Y,V,$,me),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(R,z,Y,V,T,me),$.transparent===!0&&$.side===ti&&$.forceSinglePass===!1?($.side=oi,$.needsUpdate=!0,R.renderBufferDirect(Y,z,V,$,T,me),$.side=Jn,$.needsUpdate=!0,R.renderBufferDirect(Y,z,V,$,T,me),$.side=ti):R.renderBufferDirect(Y,z,V,$,T,me),T.onAfterRender(R,z,Y,V,$,me)}function ku(T){let z=0;for(let Y of T)Y.texture!==null&&z++;return z}function Nr(T,z,Y){z.isScene!==!0&&(z=kt);let V=Ue.get(T),$=b.state.lights,me=b.state.shadowsArray,Te=$.state.version,fe=ie.getParameters(T,$.state,me,z,Y,b.state.lightProbeGridArray),Me=ie.getProgramCacheKey(fe),Ce=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let We=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=P.get(T.envMap||V.environment,We),V.envMapRotation=V.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ce===void 0&&(T.addEventListener("dispose",xt),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let nt=Ce.get(Me);if(nt!==void 0){if(V.currentProgram===nt&&V.lightsStateVersion===Te)return Bu(T,fe),nt}else fe.uniforms=ie.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,Y,fe),T.onBeforeCompile(fe,R),nt=ie.acquireProgram(fe,Me),Ce.set(Me,nt),V.uniforms=fe.uniforms;let Ae=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=j.uniform),Bu(T,fe),V.needsLights=kp(T),V.lightsStateVersion=Te,V.needsLights&&(Ae.ambientLightColor.value=$.state.ambient,Ae.lightProbe.value=$.state.probe,Ae.sunLights.value=$.state.sun,Ae.sunLightShadows.value=$.state.sunShadow,Ae.directionalLights.value=$.state.directional,Ae.directionalLightShadows.value=$.state.directionalShadow,Ae.spotLights.value=$.state.spot,Ae.spotLightShadows.value=$.state.spotShadow,Ae.rectAreaLights.value=$.state.rectArea,Ae.ltc_1.value=$.state.rectAreaLTC1,Ae.ltc_2.value=$.state.rectAreaLTC2,Ae.pointLights.value=$.state.point,Ae.pointLightShadows.value=$.state.pointShadow,Ae.hemisphereLights.value=$.state.hemi,Ae.sunShadowMatrix.value=$.state.sunShadowMatrix,Ae.sunShadowCascade.value=$.state.sunShadowCascade,Ae.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ae.spotLightMatrix.value=$.state.spotLightMatrix,Ae.spotLightMap.value=$.state.spotLightMap,Ae.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=ku(b.state.lightProbeGridArray),V.currentProgram=nt,V.uniformsList=null,nt}function Fp(T,z,Y,V,$){let me=Ue.get(T),Te=me.currentProgram.id+","+V+","+$,fe=me.programVariants.get(Te);return fe===void 0?(fe=Nr(T,z,Y),me.programVariants.set(Te,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=$),fe}function Ou(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=yr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Bu(T,z){let Y=Ue.get(T);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Np(T,z,Y,V,$){z.isScene!==!0&&(z=kt),He.resetTextureUnits();let me=z.fog,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,fe=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Qe.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=P.get(V.envMap||Te,Me),We=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,nt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!Y.morphAttributes.position,st=!!Y.morphAttributes.normal,Ot=!!Y.morphAttributes.color,St=ln;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(St=R.toneMapping);let yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ci=yt!==void 0?yt.length:0,Re=Ue.get(V),gi=b.state.lights;if(Mt===!0&&(Ut===!0||T!==q)){let Pt=T===q&&V.id===H;j.setState(V,T,Pt)}let dt=!1,us=!1;V.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==gi.state.version||$.isBatchedMesh&&Re.batching===!1||!$.isBatchedMesh&&Re.batching===!0||$.isBatchedMesh&&Re.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Re.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Re.instancing===!1||!$.isInstancedMesh&&Re.instancing===!0||$.isSkinnedMesh&&Re.skinning===!1||!$.isSkinnedMesh&&Re.skinning===!0||$.isInstancedMesh&&Re.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Re.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Re.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Re.instancingMorph===!1&&$.morphTexture!==null||Re.envMap!==Ce||V.fog===!0&&Re.fog!==me||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==j.numPlanes||Re.numIntersection!==j.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==nt||Re.morphTargets!==Ae||Re.morphNormals!==st||Re.morphColors!==Ot||Re.morphTargetsCount!==ci||Re.numLightProbeGrids!==ku(b.state.lightProbeGridArray)?dt=!0:(Re.outputColorSpace!==fe||Re.toneMapping!==St)&&(us=!0):(dt=!0,Re.__version=V.version);let hi=Re.currentProgram;(dt===!0||us===!0)&&(hi=us===!0?Fp(V,z,$,fe,St):Nr(V,z,$),U&&V.isNodeMaterial&&U.onUpdateProgram(V,hi,Re));let ea=!1,On=!1,ds=!1,lt=hi.getUniforms(),ni=Re.uniforms;if(xe.useProgram(hi.program)&&(ea=!0,On=!0,ds=!0),V.id!==H&&(H=V.id,On=!0),ea||q!==T){xe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),lt.setValue(G,"projectionMatrix",T.projectionMatrix),lt.setValue(G,"viewMatrix",T.matrixWorldInverse);let Jt=lt.map.cameraPosition;Jt!==void 0&&Jt.setValue(G,Je.setFromMatrixPosition(T.matrixWorld)),Rt.logarithmicDepthBuffer&&lt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&lt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,On=!0,ds=!0)}if(Re.needsLights&&(gi.state.sunShadowMap.length>0&&lt.setValue(G,"sunShadowMap",gi.state.sunShadowMap,He),gi.state.directionalShadowMap.length>0&&lt.setValue(G,"directionalShadowMap",gi.state.directionalShadowMap,He),gi.state.spotShadowMap.length>0&&lt.setValue(G,"spotShadowMap",gi.state.spotShadowMap,He),gi.state.pointShadowMap.length>0&&lt.setValue(G,"pointShadowMap",gi.state.pointShadowMap,He)),$.isSkinnedMesh){lt.setOptional(G,$,"bindMatrix"),lt.setOptional(G,$,"bindMatrixInverse");let Pt=$.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(G,"boneTexture",Pt.boneTexture,He))}$.isBatchedMesh&&(lt.setOptional(G,$,"batchingTexture"),lt.setValue(G,"batchingTexture",$._matricesTexture,He),lt.setOptional(G,$,"batchingIdTexture"),lt.setValue(G,"batchingIdTexture",$._indirectTexture,He),lt.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&lt.setValue(G,"batchingColorTexture",$._colorsTexture,He));let Gi=Y.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&ee.update($,Y,hi),(On||Re.receiveShadow!==$.receiveShadow)&&(Re.receiveShadow=$.receiveShadow,lt.setValue(G,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(ni.envMapIntensity.value=z.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=T_()),On){if(lt.setValue(G,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Up(ni,ds),me&&V.fog===!0&&le.refreshFogUniforms(ni,me),le.refreshMaterialUniforms(ni,V,ne,_e,b.state.transmissionRenderTarget[T.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Pt=v,Jt=0;for(let mn of b.state.lightProbeGridArray)mn.texture!==null&&(Pt.textures[Jt]=mn.texture,Pt.min[Jt]=mn.boundingBox.min,Pt.max[Jt]=mn.boundingBox.max,Pt.resolution[Jt]=mn.resolution,Jt++);for(let mn in Pt)Pt[mn].length=Jt;ni.probesSH.value=Pt.textures,ni.probesMin.value=Pt.min,ni.probesMax.value=Pt.max,ni.probesResolution.value=Pt.resolution}yr.upload(G,Ou(Re),ni,He)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yr.upload(G,Ou(Re),ni,He),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&lt.setValue(G,"center",$.center),lt.setValue(G,"modelViewMatrix",$.modelViewMatrix),lt.setValue(G,"normalMatrix",$.normalMatrix),lt.setValue(G,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){let Pt=V.uniformsGroups;for(let Jt=0,mn=Pt.length;Jt<mn;Jt++){let Hu=Pt[Jt];Le.update(Hu,hi),Le.bind(Hu,hi)}}return hi}function Up(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function kp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,z,Y){let V=Ue.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=z,Ue.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let Y=Ue.get(T);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,Y=0){X=T,N=z,O=Y;let V=null,$=!1,me=!1;if(T){let fe=Ue.get(T);if(fe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(G.FRAMEBUFFER,fe.__webglFramebuffer),Q.copy(T.viewport),ge.copy(T.scissor),Pe=T.scissorTest,xe.viewport(Q),xe.scissor(ge),xe.setScissorTest(Pe),H=-1;return}else if(fe.__webglFramebuffer===void 0)He.setupRenderTarget(T);else if(fe.__hasExternalTextures)He.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(fe.__boundDepthTexture!==We){if(We!==null&&Ue.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(T)}}let Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Ce=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ce[z])?V=Ce[z][Y]:V=Ce[z],$=!0):T.samples>0&&He.useMultisampledRTT(T)===!1?V=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[Y]:V=Ce,Q.copy(T.viewport),ge.copy(T.scissor),Pe=T.scissorTest}else Q.copy(Ie).multiplyScalar(ne).floor(),ge.copy(ke).multiplyScalar(ne).floor(),Pe=$e;if(Y!==0&&(V=B),xe.bindFramebuffer(G.FRAMEBUFFER,V)&&xe.drawBuffers(T,V),xe.viewport(Q),xe.scissor(ge),xe.setScissorTest(Pe),$){let fe=Ue.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,fe.__webglTexture,Y)}else if(me){let fe=z;for(let Me=0;Me<T.textures.length;Me++){let Ce=Ue.get(T.textures[Me]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,Y,fe)}}else if(T!==null&&Y!==0){let fe=Ue.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fe.__webglTexture,Y)}H=-1};function zu(T){let z=Ue.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=Rt.textureFormatReadable(T.format),z.__typeReadable=Rt.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,Y,V,$,me,Te,fe=0){if(!(T&&T.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me){xe.bindFramebuffer(G.FRAMEBUFFER,Me);try{let Ce=T.textures[fe],We=Ce.format,nt=Ce.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);let Ae=zu(Ce);if(Ae.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-V&&Y>=0&&Y<=T.height-$&&G.readPixels(z,Y,V,$,ae.convert(We),ae.convert(nt),me)}finally{let Ce=X!==null?Ue.get(X).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,z,Y,V,$,me,Te,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me)if(z>=0&&z<=T.width-V&&Y>=0&&Y<=T.height-$){xe.bindFramebuffer(G.FRAMEBUFFER,Me);let Ce=T.textures[fe],We=Ce.format,nt=Ce.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);let Ae=zu(Ce);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,st),G.bufferData(G.PIXEL_PACK_BUFFER,me.byteLength,G.STREAM_READ),G.readPixels(z,Y,V,$,ae.convert(We),ae.convert(nt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ot=X!==null?Ue.get(X).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Ot);let St=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Qd(G,St,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,st),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,me),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(st),G.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,Y=0){let V=Math.pow(2,-Y),$=Math.floor(T.image.width*V),me=Math.floor(T.image.height*V),Te=z!==null?z.x:0,fe=z!==null?z.y:0;He.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,Te,fe,$,me),xe.unbindTexture()},this.copyTextureToTexture=function(T,z,Y=null,V=null,$=0,me=0){let Te,fe,Me,Ce,We,nt,Ae,st,Ot,St=T.isCompressedTexture?T.mipmaps[me]:T.image;if(Y!==null)Te=Y.max.x-Y.min.x,fe=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Ce=Y.min.x,We=Y.min.y,nt=Y.isBox3?Y.min.z:0;else{let lt=Math.pow(2,-$);Te=Math.floor(St.width*lt),fe=Math.floor(St.height*lt),T.isDataArrayTexture?Me=St.depth:T.isData3DTexture?Me=Math.floor(St.depth*lt):Me=1,Ce=0,We=0,nt=0}V!==null?(Ae=V.x,st=V.y,Ot=V.z):(Ae=0,st=0,Ot=0);let yt=ae.convert(z.format),ci=ae.convert(z.type),Re;z.isData3DTexture?(He.setTexture3D(z,0),Re=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(He.setTexture2DArray(z,0),Re=G.TEXTURE_2D_ARRAY):(He.setTexture2D(z,0),Re=G.TEXTURE_2D),xe.activeTexture(G.TEXTURE0),xe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),xe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xe.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let gi=xe.getParameter(G.UNPACK_ROW_LENGTH),dt=xe.getParameter(G.UNPACK_IMAGE_HEIGHT),us=xe.getParameter(G.UNPACK_SKIP_PIXELS),hi=xe.getParameter(G.UNPACK_SKIP_ROWS),ea=xe.getParameter(G.UNPACK_SKIP_IMAGES);xe.pixelStorei(G.UNPACK_ROW_LENGTH,St.width),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,St.height),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),xe.pixelStorei(G.UNPACK_SKIP_ROWS,We),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,nt);let On=T.isDataArrayTexture||T.isData3DTexture,ds=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let lt=Ue.get(T),ni=Ue.get(z),Gi=Ue.get(lt.__renderTarget),Pt=Ue.get(ni.__renderTarget);xe.bindFramebuffer(G.READ_FRAMEBUFFER,Gi.__webglFramebuffer),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Jt=0;Jt<Me;Jt++)On&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,$,nt+Jt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(z).__webglTexture,me,Ot+Jt)),G.blitFramebuffer(Ce,We,Ce+Te,We+fe,Ae,st,Ae+Te,st+fe,G.DEPTH_BUFFER_BIT,G.NEAREST);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Ue.has(T)){let lt=Ue.get(T),ni=Ue.get(z);xe.bindFramebuffer(G.READ_FRAMEBUFFER,D),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let Gi=0;Gi<Me;Gi++)On?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lt.__webglTexture,$,nt+Gi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,lt.__webglTexture,$),ds?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ni.__webglTexture,me,Ot+Gi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ni.__webglTexture,me),$!==0?G.blitFramebuffer(Ce,We,Ce+Te,We+fe,Ae,st,Ae+Te,st+fe,G.COLOR_BUFFER_BIT,G.NEAREST):ds?G.copyTexSubImage3D(Re,me,Ae,st,Ot+Gi,Ce,We,Te,fe):G.copyTexSubImage2D(Re,me,Ae,st,Ce,We,Te,fe);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ds?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Re,me,Ae,st,Ot,Te,fe,Me,yt,ci,St.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Re,me,Ae,st,Ot,Te,fe,Me,yt,St.data):G.texSubImage3D(Re,me,Ae,st,Ot,Te,fe,Me,yt,ci,St):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,me,Ae,st,Te,fe,yt,ci,St.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,me,Ae,st,St.width,St.height,yt,St.data):G.texSubImage2D(G.TEXTURE_2D,me,Ae,st,Te,fe,yt,ci,St);xe.pixelStorei(G.UNPACK_ROW_LENGTH,gi),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,dt),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,us),xe.pixelStorei(G.UNPACK_SKIP_ROWS,hi),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,ea),me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Re),xe.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&He.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?He.setTextureCube(T,0):T.isData3DTexture?He.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?He.setTexture2DArray(T,0):He.setTexture2D(T,0),xe.unbindTexture()},this.resetState=function(){N=0,O=0,X=null,xe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Sr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},A_=new Zi(-1,1,1,-1,0,1),nu=class extends tt{constructor(){super(),this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}},R_=new nu,ts=class{constructor(e){this._mesh=new Ge(R_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,A_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wr=class extends Li{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ji.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ts(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fo=class extends Li{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ic=class extends Li{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var nc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Et}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wr(Sr),this.copyPass.material.blending=Rn,this.timer=new mo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fo!==void 0&&(o instanceof Fo?i=!0:o instanceof ic&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sc=class extends Li{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ee}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Of={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Er=class n extends Li{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(r,o,{type:Et,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new bt(r,o,{type:Et,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new bt(r,o,{type:Et,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Of;this.highPassUniforms=Ji.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ji.clone(Sr.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader,premultipliedAlpha:!0,blending:Cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new $n,this._fsQuad=new ts(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ft({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Er.BlurDirectionX=new ve(1,0);Er.BlurDirectionY=new ve(0,1);var No={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var rc=class extends Li{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ji.clone(No.uniforms),this.material=new dr({name:No.name,uniforms:this.uniforms,vertexShader:No.vertexShader,fragmentShader:No.fragmentShader}),this._fsQuad=new ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Si={x:0,z:-95},Ct={x:34,z:74,yaw:.12},oc=520,Fe=(()=>{let n=Si.x-Ct.x,e=Si.z-Ct.z,t=Math.hypot(n,e),i=n/t,s=e/t,r=43.2;return{x:Ct.x+i*r,z:Ct.z+s*r,ux:i,uz:s,len:19,half:1.2,top:1}})();function su(n,e){let t=n-Fe.x,i=e-Fe.z;return{a:t*Fe.ux+i*Fe.uz,c:t*Fe.uz-i*Fe.ux}}function Rs(n,e,t=0){let{a:i,c:s}=su(n,e);return i>-t&&i<Fe.len+t&&Math.abs(s)<Fe.half+t}var ru={basse:{label:"Basse",pixelRatio:1,terrainSeg:256,msaa:0,grassNear:{count:4e4,tile:26,range:[9,13,0,0],width:.06,segs:2},grassFar:null,trees:2200,treeNear:80,shadow:1024,shadowSize:55,water:.35,bloom:!1,particles:120,rocks:160},moyenne:{label:"Moyenne",pixelRatio:1.25,terrainSeg:384,msaa:4,grassNear:{count:11e4,tile:34,range:[12,17,0,0],width:.042,segs:3},grassFar:{count:5e4,tile:96,range:[34,46,12,16],width:.1,segs:1},trees:3600,treeNear:130,shadow:2048,shadowSize:80,water:.5,bloom:!0,particles:260,rocks:240},haute:{label:"Haute",pixelRatio:1.75,terrainSeg:512,msaa:4,grassNear:{count:18e4,tile:40,range:[15,20,0,0],width:.038,segs:3},grassFar:{count:8e4,tile:120,range:[44,58,15,19],width:.09,segs:1},trees:4600,treeNear:170,shadow:4096,shadowSize:110,water:.6,bloom:!0,particles:360,rocks:300}};function Bf(){let n=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700;return n||e?"basse":"moyenne"}var Se={uTime:{value:0},uHeight:{value:null},uSunVis:{value:null},uMacro:{value:null},uSunDir:{value:new C(0,1,0)},uSunCol:{value:new Ee(1,1,1)},uMoonDir:{value:new C(-.056,.259,-.96).normalize()},uMoonCol:{value:new Ee(0,0,0)},uFogAway:{value:new Ee},uFogSide:{value:new Ee},uFogSun:{value:new Ee},uFogDensity:{value:1/5200},uFogFalloff:{value:1/140},uCamPos:{value:new C},uPlayer:{value:new C}},ou=n=>n.toFixed(4),Ln=`
#define WORLD ${ou(1600)}
#define HALFW ${ou(800)}
#define HMRES ${ou(1024)}
vec2 hmUV(vec2 xz) { return ((xz + HALFW) / WORLD * (HMRES - 1.0) + 0.5) / HMRES; }
vec2 worldUV(vec2 xz) { return (xz + HALFW) / WORLD; }
`,au=`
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
`,lu=`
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
`;function P_({translucency:n,noSunVis:e}){let t=Xe.lights_fragment_begin,i="getDirectionalLightInfo( directionalLight, directLight );";if(!t.includes(i))throw new Error("lights_fragment_begin: hook introuvable");if(t=t.replace(i,i+`
 directLight.color *= sunVisF;`),n){let s="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",r=t.indexOf("NUM_DIR_LIGHTS > 0"),o=t.indexOf(s,r);if(r<0||o<0)throw new Error("lights_fragment_begin: boucle directionnelle introuvable");t=t.slice(0,o+s.length)+`
      {
        float bt = pow(saturate(dot(-geometryViewDir, directLight.direction)), 5.0);
        float wrap = saturate(dot(geometryNormal, directLight.direction) * 0.5 + 0.5);
        reflectedLight.directDiffuse += directLight.color * vTransColor * (bt * 1.6 + wrap * 0.18);
      }`+t.slice(o+s.length)}return(e?`float sunVisF = 1.0;
`:`float sunVisF = sunVisAt(vW);
`)+t}var I_=Xe.normal_fragment_begin.replace("normal *= faceDirection;","");function Ht(n,e={}){let t=n.uniforms;if(t.uSunVis=Se.uSunVis,t.uFogAway=Se.uFogAway,t.uFogSide=Se.uFogSide,t.uFogSun=Se.uFogSun,t.uSunDir=Se.uSunDir,t.uFogDensity=Se.uFogDensity,t.uFogFalloff=Se.uFogFalloff,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
`+C_),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+Ln+lu+au).replace("#include <lights_fragment_begin>",P_(e)).replace("#include <fog_fragment>","gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);"),e.spec){let[i,s]=e.spec;n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      material.specularColor *= ${i.toFixed(3)}; material.specularColorBlended *= ${i.toFixed(3)}; material.specularF90 = ${s.toFixed(3)};`)}e.noFlip&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",I_))}var L_=.5*(Math.sqrt(3)-1),Uo=(3-Math.sqrt(3))/6;function zi(n=1){let e=new Uint8Array(512),t=new Uint8Array(256);for(let o=0;o<256;o++)t[o]=o;let i=n>>>0,s=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let o=255;o>0;o--){let a=Math.floor(s()*(o+1)),l=t[o];t[o]=t[a],t[a]=l}for(let o=0;o<512;o++)e[o]=t[o&255];let r=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]);return function(a,l){let c=(a+l)*L_,h=Math.floor(a+c),u=Math.floor(l+c),d=(h+u)*Uo,f=a-(h-d),p=l-(u-d),_=f>p?1:0,m=1-_,g=f-_+Uo,y=p-m+Uo,w=f-1+2*Uo,v=p-1+2*Uo,S=h&255,b=u&255,x=0,M=.5-f*f-p*p;if(M>0){let I=(e[S+e[b]]&7)*2;M*=M,x+=M*M*(r[I]*f+r[I+1]*p)}let L=.5-g*g-y*y;if(L>0){let I=(e[S+_+e[b+m]]&7)*2;L*=L,x+=L*L*(r[I]*g+r[I+1]*y)}let R=.5-w*w-v*v;if(R>0){let I=(e[S+1+e[b+1]]&7)*2;R*=R,x+=R*R*(r[I]*w+r[I+1]*v)}return 70*x}}function wi(n=7){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Gt=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};var cu=zi(11),hu=zi(23),Hf=zi(37),Gf=zi(51);function D_(n,e,t,i){let s=0,r=1,o=1,a=0;for(let l=0;l<i;l++)s+=r*n(e*o,t*o),a+=r,r*=.5,o*=2.03;return s/a}function Vf(n,e,t,i){let s=0,r=.55,o=1,a=1;for(let l=0;l<i;l++){let c=1-Math.abs(n(e*o,t*o));c*=c,c*=a,a=Math.min(1,Math.max(0,c*1.8)),s+=c*r,r*=.5,o*=2.07}return s}function F_(n,e,t,i){let s=0,r=1,o=0,a=0,l=1,c=0,h=.01;for(let u=0;u<i;u++){let d=e*l+u*17.3,f=t*l-u*9.1,p=n(d,f);o+=(n(d+h,f)-p)/h,a+=(n(d,f+h)-p)/h,s+=r*p/(1+o*o+a*a),c+=r,r*=.5,l*=2.02}return s/c}var Wf={x:Math.sin(.33),z:-Math.cos(.33)};function N_(n,e){let t=n+34*hu(n*.0028,e*.0028),i=e+34*hu(n*.0028+31.7,e*.0028-12.3),s=9+7*D_(cu,t*.0042,i*.0042,4)+.9*Gf(n*.045,e*.045),r=Math.hypot(n*.95,e+40),o=Gt(220,580,r+95*Hf(n*.0021,e*.0021));if(o>0){let u=(n*Wf.x+(e+40)*Wf.z)/Math.max(1,Math.hypot(n,e+40)),d=Gt(.78,.97,u+.06*cu(n*.004,e*.004));o*=1-d*(.82-.4*Gt(480,760,r));let f=Vf(hu,t*.0019+3.1,i*.0019-1.7,4),p=F_(Gf,t*.0047+1.3,i*.0047+4.2,6),_=Vf(Hf,t*.013+7.7,i*.013-2.2,3);s+=o*o*(20+215*Math.pow(f,1.3)+95*p)+o*40,s+=o*o*(_-.3)*18*(.4+f)}let a=n-Si.x,l=e-Si.z,c=Math.hypot(a*.72,l*1.05)+26*cu(n*.007+5.3,e*.007-3.1),h=1-Gt(105,205,c);if(h>0){let u=-9+Math.max(0,c-50)*.05;s=s*(1-h)+u*h}return s}var ac=class{constructor(){this.res=1024,this.data=new Float32Array(1024*1024),this.step=1600/1023}async generate(e){let{res:t,data:i,step:s}=this,r=performance.now();for(let o=0;o<t;o++){let a=-800+o*s,l=o*t;for(let c=0;c<t;c++)i[l+c]=N_(-800+c*s,a);performance.now()-r>40&&(e&&e(o/t),await new Promise(c=>setTimeout(c,0)),r=performance.now())}e&&e(1)}sample(e,t){let{res:i,data:s}=this,r=(e+800)/1600*(i-1),o=(t+800)/1600*(i-1);r=Math.min(i-1.001,Math.max(0,r)),o=Math.min(i-1.001,Math.max(0,o));let a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=l*i+a,d=s[u],f=s[u+1],p=s[u+i],_=s[u+i+1];return(d*(1-c)+f*c)*(1-h)+(p*(1-c)+_*c)*h}normal(e,t,i=new C,s=1.6){let r=this.sample(e+s,t)-this.sample(e-s,t),o=this.sample(e,t+s)-this.sample(e,t-s);return i.set(-r,2*s,-o).normalize()}texture(){let e=new Uint16Array(this.data.length);for(let i=0;i<e.length;i++)e[i]=to.toHalfFloat(this.data[i]);let t=new Xi(e,1024,1024,jn,Et);return t.minFilter=wt,t.magFilter=wt,t.wrapS=t.wrapT=Ni,t.generateMipmaps=!1,t.needsUpdate=!0,t}},lc=class{constructor(e,t){this.renderer=e,this.rt=new bt(512,512,{type:Et,depthBuffer:!1,minFilter:wt,magFilter:wt,generateMipmaps:!1}),this.mat=new ft({uniforms:{uHeight:{value:t},uSun:{value:new C(0,1,0)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Ln+`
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
        }`}),this.quad=new Ge(new Ci(2,2),this.mat),this.quad.frustumCulled=!1,this.cam=new Zi(-1,1,1,-1,0,1)}bake(e){this.mat.uniforms.uSun.value.copy(e);let t=this.renderer.getRenderTarget();return this.renderer.setRenderTarget(this.rt),this.renderer.render(this.quad,this.cam),this.renderer.setRenderTarget(t),this.rt.texture}};var U_=`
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
`,k_={grass:`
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
}`,cc=class{constructor(e){this.renderer=e,this.cam=new Zi(-1,1,1,-1,0,1),this.geo=new Ci(2,2),this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy())}bake(e,t,i,s=1){let r=new bt(i,i,{type:Et,depthBuffer:!1,wrapS:nn,wrapT:nn,minFilter:ki,magFilter:wt,generateMipmaps:!0,anisotropy:this.aniso}),o=new ft({uniforms:{uMode:{value:t},uStrength:{value:s},uSize:{value:i}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:U_+k_[e]+O_}),a=new Ge(this.geo,o);a.frustumCulled=!1;let l=this.renderer.getRenderTarget();return this.renderer.setRenderTarget(r),this.renderer.render(a,this.cam),this.renderer.setRenderTarget(l),o.dispose(),r.texture}bakeAll(e){let t={},i=[["grassA","grass",0,512],["grassN","grass",1,512,6],["rockA","rock",0,512],["rockN","rock",1,512,10],["pebA","pebbles",0,512],["pebN","pebbles",1,512,9],["barkA","bark",0,256],["barkN","bark",1,256,8],["waterN","water",1,512,9],["woodA","wood",0,256],["woodN","wood",1,256,5],["macro","macro",0,256]];return i.forEach(([s,r,o,a,l],c)=>{t[s]=this.bake(r,o,a,l||1),e&&e((c+1)/i.length)}),t.needles=B_(),t}};function B_(){let t=document.createElement("canvas");t.width=256,t.height=256;let i=document.createElement("canvas");i.width=256,i.height=256;let s=t.getContext("2d"),r=i.getContext("2d");s.fillStyle="rgb(38,58,30)",s.fillRect(0,0,256,256),r.fillStyle="#000",r.fillRect(0,0,256,256);let o=wi(91);s.lineCap=r.lineCap="round";let a=[];for(let d=0;d<34;d++){let f=.04+o()*.75,p=(o()-.5)*1.7*(1-f*.4),_=(.22+o()*.3)*(1-f*.55);a.push({x:f*256,y:256/2+(o()-.5)*18*f,ang:p,len:_*256})}a.push({x:0,y:256/2,ang:0,len:256*.97});for(let d of a){let f=d.x+Math.cos(d.ang)*d.len,p=d.y+Math.sin(d.ang)*d.len;r.strokeStyle="#fff",s.strokeStyle="rgb(70,52,36)",r.lineWidth=s.lineWidth=2.2;for(let m of[s,r])m.beginPath(),m.moveTo(d.x,d.y),m.lineTo(f,p),m.stroke();let _=Math.floor(d.len/2.2);for(let m=0;m<_;m++){let g=m/_,y=d.x+(f-d.x)*g,w=d.y+(p-d.y)*g;for(let v of[-1,1]){let S=d.ang+v*(.75+o()*.5)+(o()-.5)*.3,b=(10+o()*10)*(1-g*.3),x=y+Math.cos(S)*b,M=w+Math.sin(S)*b,L=40+o()*50,R=24+o()*30,I=18+o()*22,U=g>.7&&o()<.5;s.strokeStyle=U?`rgb(${R+40},${L+45},${I+10})`:`rgb(${R},${L},${I})`,r.strokeStyle="#fff",s.lineWidth=r.lineWidth=1.5;for(let B of[s,r])B.beginPath(),B.moveTo(y,w),B.lineTo(x,M),B.stroke()}}}let l=s.getImageData(0,0,256,256).data,c=r.getImageData(0,0,256,256).data,h=new Uint8Array(256*256*4);for(let d=0;d<256*256;d++)h[d*4]=l[d*4],h[d*4+1]=l[d*4+1],h[d*4+2]=l[d*4+2],h[d*4+3]=c[d*4];let u=new Xi(h,256,256,Ii);return u.colorSpace=$t,u.generateMipmaps=!0,u.minFilter=ki,u.magFilter=wt,u.flipY=!1,u.anisotropy=4,u.needsUpdate=!0,u}function $f(n,e){let t=e+1,i=new Float32Array(t*t*3),s=new Float32Array(t*t*3),r=h=>h*(.35+.65*h*h),o=new C;for(let h=0;h<t;h++){let u=r(h/e*2-1)*800;for(let d=0;d<t;d++){let f=r(d/e*2-1)*800,p=(h*t+d)*3;i[p]=f,i[p+1]=n.sample(f,u),i[p+2]=u,n.normal(f,u,o),s[p]=o.x,s[p+1]=o.y,s[p+2]=o.z}}let a=new Uint32Array(e*e*6),l=0;for(let h=0;h<e;h++)for(let u=0;u<e;u++){let d=h*t+u,f=d+1,p=d+t,_=p+1;u+h&1?a.set([d,p,f,f,p,_],l):a.set([d,p,_,d,_,f],l),l+=6}let c=new tt;return c.setAttribute("position",new et(i,3)),c.setAttribute("normal",new et(s,3)),c.setIndex(new et(a,1)),c.computeBoundingSphere(),c}function qf(n,e){let t=new mt({roughness:1,metalness:0});return t.onBeforeCompile=i=>{Ht(i),Object.assign(i.uniforms,{tGrassA:{value:n.grassA},tGrassN:{value:n.grassN},tRockA:{value:n.rockA},tRockN:{value:n.rockN},tPebA:{value:n.pebA},tPebN:{value:n.pebN},uMacro:Se.uMacro,uForest:{value:e}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      `).replace("#include <roughnessmap_fragment>","float roughnessFactor = rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);")},t.customProgramCacheKey=()=>"terrain-v1",t}var z_=zi(77),H_=zi(91),ns=256;function Xf(n,e,t,i){let s=n.sample(e,t);n.normal(e,t,i);let r=1-i.y,o=.5+.5*(.7*z_(e*.0055,t*.0055)+.3*H_(e*.017,t*.017));o=Gt(.42,.62,o);let a=Math.hypot(e*.95,t+40);o=Math.max(o,Gt(250,330,a)*(1-Gt(420,520,a))*.85),o*=Gt(2.6,6.5,s),o*=1-Gt(120,175,s),o*=1-Gt(.38,.58,r);let l=Math.hypot(e-Ct.x,t-Ct.z);o*=Gt(40,95,l);let c=new ve(Si.x-Ct.x,Si.z-Ct.z).normalize(),h=(e-Ct.x)*c.x+(t-Ct.z)*c.y,u=Math.abs((e-Ct.x)*c.y-(t-Ct.z)*c.x);return h>0&&h<260&&(o*=Gt(40,90,u)),o}function Yf(n){let e=new Uint8Array(ns*ns),t=new C,i=1600/ns;for(let r=0;r<ns;r++)for(let o=0;o<ns;o++){let a=-800+(o+.5)*i,l=-800+(r+.5)*i;e[r*ns+o]=Math.round(Xf(n,a,l,t)*255)}let s=new Xi(e,ns,ns,jn,fi);return s.minFilter=wt,s.magFilter=wt,s.generateMipmaps=!1,s.needsUpdate=!0,s}function Zf(n){let e=wi(2024),t=7.2,i=new C,s=[],r=Math.floor(1240/t);for(let o=0;o<r;o++)for(let a=0;a<r;a++){let l=-620+(a+e())*t,c=-620+(o+e())*t;if(Math.hypot(l,c+20)>640)continue;let h=Xf(n,l,c,i),u=.012*Gt(3,6,n.sample(l,c))*(1-Gt(.3,.5,1-i.y))*(1-Gt(100,150,n.sample(l,c))),d=Gt(45,100,Math.hypot(l-Ct.x,c-Ct.z)),f=h*.85+u*d;if(e()>f)continue;let p=n.sample(l,c);p<2.2||s.push({x:l,y:p,z:c,s:.55+e()*.7*(.6+.4*h),rot:e()*Math.PI*2,v:Math.floor(e()*3),pr:e(),tilt:(e()-.5)*.06})}return s.sort((o,a)=>o.pr-a.pr),s}function G_(n){let e=[];for(let s=0;s<n;s++){let r=s/n;e.push(-.5,r,0,.5,r,0)}e.push(0,1,0);let t=[];for(let s=0;s<n-1;s++){let r=s*2;t.push(r,r+1,r+2,r+1,r+3,r+2)}let i=(n-1)*2;return t.push(i,i+1,i+2),{pos:e,idx:t}}function uu(n,e){let{count:t,tile:i,range:s,width:r,segs:o}=n,a=new bs,{pos:l,idx:c}=G_(o);a.setAttribute("position",new Be(l,3)),a.setAttribute("normal",new Be(new Array(l.length).fill(0).map((m,g)=>g%3===2?1:0),3)),a.setIndex(c);let h=new Float32Array(t*4),u=wi(o*1e3+t),d=Math.ceil(Math.sqrt(t));for(let m=0;m<t;m++){let g=m%d,y=Math.floor(m/d);h[m*4]=((g+u())/d-.5)*i,h[m*4+1]=((y+u())/d-.5)*i,h[m*4+2]=u(),h[m*4+3]=u()}a.setAttribute("aOff",new on(h,4)),a.instanceCount=t,a.boundingSphere=new ri(new C,1e6);let f=new mt({roughness:.82,metalness:0,side:ti}),p={uTile:{value:i},uRange:{value:new vt(...s)},uWidth:{value:r},uForest:{value:e}};f.onBeforeCompile=m=>{Ht(m,{translucency:!0,noFlip:!0,spec:[.6,.3]}),Object.assign(m.uniforms,p,{uHeight:Se.uHeight,uMacro:Se.uMacro,uCamPos:Se.uCamPos,uPlayer:Se.uPlayer,uTime:Se.uTime}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aOff;
        uniform sampler2D uHeight, uMacro, uForest;
        uniform vec3 uCamPos, uPlayer;
        uniform float uTime, uTile, uWidth;
        uniform vec4 uRange;
        varying vec3 vTransColor;
        varying vec3 vGrassCol;
        ${Ln}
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
varying vec3 vGrassCol;`).replace("#include <map_fragment>","diffuseColor.rgb = vGrassCol;")},f.customProgramCacheKey=()=>"grass-v1";let _=new Ge(a,f);return _.frustumCulled=!1,_.receiveShadow=!0,_.castShadow=!1,_.userData.hideInReflection=!0,_}var Tr=16;function V_(n,e){let t=wi(n),i=[],s=[],r=[],o=[],a=[],l=[],c=[],h=new C,u=(v,S,b,x,M,L)=>(i.push(v.x,v.y,v.z),s.push(S.x,S.y,S.z),r.push(b,x),o.push(M,M,M),a.push(L),i.length/3-1),d=e?5:8,f=e?3:7;for(let v=0;v<=f;v++){let S=v/f*Tr*.97,b=.36*Math.pow(1-S/Tr,1.15)+.03;for(let x=0;x<=d;x++){let M=x/d*Math.PI*2;u(new C(Math.cos(M)*b,S-.4,Math.sin(M)*b),h.set(Math.cos(M),.12,Math.sin(M)).normalize(),x/d*2,S/2.5,1,S/Tr*.12)}}for(let v=0;v<f;v++)for(let S=0;S<d;S++){let b=v*(d+1)+S,x=b+1,M=b+d+1,L=M+1;l.push(b,M,x,x,M,L)}let p=new C(0,1,0),_=e?1:2,m=(v,S,b,x,M,L)=>{let R=new C(0,-1,0),I=i.length/3;for(let U=0;U<=_;U++){let B=U/_,D=v.clone().addScaledVector(S,b*B).addScaledVector(R,b*.16*B*B);for(let F of[-1,1]){let N=D.clone().addScaledVector(x,F),O=new C(N.x,0,N.z),X=O.length();X>.001&&O.divideScalar(X);let H=O.multiplyScalar(.85).add(new C(0,.45+M*.5,0)).normalize(),q=(.42+.58*B)*(.62+.38*Math.sqrt(M))*L;u(N,H,B,F<0?0:1,q,(M*.35+B*.4)*Math.min(1,b/3))}}for(let U=0;U<_;U++){let B=I+U*2;c.push(B,B+1,B+2,B+1,B+3,B+2)}},g=1.8+t()*.6,y=e?1.3:.6;for(;g<Tr-.6;){let v=(g-1.8)/(Tr-1.8),S=Math.pow(1-v,.92)*4.3+.5,b=e?4:5+Math.floor(t()*3),x=t()*Math.PI*2;for(let M=0;M<b;M++){let L=x+M/b*Math.PI*2+(t()-.5)*.6,R=new C(Math.cos(L),0,Math.sin(L)),I=-.22-v*.12+(t()-.5)*.25,U=new C(R.x,I,R.z).normalize(),B=S*(.82+t()*.36),D=B*.5+.35,F=R.clone().multiplyScalar(.12).add(new C(0,g,0)),N=new C().crossVectors(U,p).normalize();N.applyAxisAngle(U,(t()-.5)*.6).multiplyScalar(D*.5);let O=.85+t()*.3;m(F,U,B,N,v,O);{let X=new C().crossVectors(U,N).normalize().multiplyScalar(D*.32);m(F,U,B*.9,X,v,O*.9)}}g+=y*(.8+t()*.45)}for(let v=0;v<(e?2:3);v++){let S=v/3*Math.PI,b=new C(Math.cos(S),0,Math.sin(S)).multiplyScalar(.45);m(new C(0,Tr-1.6,0),p,2,b,1,1)}let w=new tt;return w.setAttribute("position",new Be(i,3)),w.setAttribute("normal",new Be(s,3)),w.setAttribute("uv",new Be(r,2)),w.setAttribute("color",new Be(o,3)),w.setAttribute("aSway",new Be(a,1)),w.setIndex([...l,...c]),w.addGroup(0,l.length,0),w.addGroup(l.length,c.length,1),w.computeBoundingSphere(),w}var Kf=`
  #include <begin_vertex>
  {
    vec3 ip = vec3(instanceMatrix[3].x, 0.0, instanceMatrix[3].z);
    float ph = dot(ip.xz, vec2(0.07, 0.05));
    float w = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.25;
    transformed.x += w * aSway * 0.6;
    transformed.z += w * aSway * 0.25;
  }
`;function W_(n,e){let t=new mt({map:n.barkA,normalMap:n.barkN,roughness:.92,metalness:0});t.normalScale.set(1.2,1.2),t.onBeforeCompile=s=>{Ht(s),s.uniforms.uTime=Se.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uTime;`).replace("#include <begin_vertex>",Kf)},t.customProgramCacheKey=()=>"bark-v1";let i=new mt({map:n.needles,side:ti,vertexColors:!0,roughness:.78,metalness:0,alphaTest:.42,alphaToCoverage:e>0,color:new Ee(.78,.86,.72)});return i.onBeforeCompile=s=>{Ht(s,{translucency:!0,noFlip:!0,spec:[.3,.12]}),s.uniforms.uTime=Se.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uTime;
varying vec3 vTransColor;`).replace("#include <begin_vertex>",Kf+`
vTransColor = vec3(0.07, 0.1, 0.02) * color.r;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTransColor;`).replace("#include <alphatest_fragment>",`diffuseColor.a = min(1.0, diffuseColor.a * (1.0 + 2.2 * smoothstep(15.0, 220.0, length(vW - cameraPosition))));
#include <alphatest_fragment>`)},i.customProgramCacheKey=()=>"leaf-v1-"+(e>0?"a2c":"at"),[t,i]}var hc=class{constructor(e,t,i,s){this.scene=e,this.trees=t.slice(0,s.trees),this.nearR=s.treeNear,this.mats=W_(i,s.msaa),this.meshes=[];let r=[0,0,0];for(let c of this.trees)r[c.v]++;let o=new qe,a=new zt,l=new _i;this.matrices=this.trees.map(c=>(l.set(c.tilt,c.rot,c.tilt*.7),a.setFromEuler(l),o.compose(new C(c.x,c.y,c.z),a,new C(c.s,c.s*(.9+c.pr*7%1*.25),c.s)).clone()));for(let c=0;c<3;c++){let h=[];for(let u=0;u<2;u++){let d=new an(V_(100+c*17,u),this.mats,Math.max(1,r[c]));d.count=0,d.castShadow=u===0,d.receiveShadow=!0,d.frustumCulled=!1,e.add(d),h.push(d)}this.meshes.push(h)}this.last=new C(1e9,0,0),this.grid=new Map;for(let c of this.trees){let h=Math.floor(c.x/8)+","+Math.floor(c.z/8);this.grid.has(h)||this.grid.set(h,[]),this.grid.get(h).push({x:c.x,z:c.z,r:.38*c.s+.25})}}update(e,t=!1){if(!t&&e.distanceToSquared(this.last)<36)return;this.last.copy(e);let i=this.nearR*this.nearR,s=this.meshes.map(r=>r.map(()=>0));this.trees.forEach((r,o)=>{let a=r.x-e.x,l=r.z-e.z,c=a*a+l*l<i?0:1;this.meshes[r.v][c].setMatrixAt(s[r.v][c]++,this.matrices[o])}),this.meshes.forEach((r,o)=>r.forEach((a,l)=>{a.count=s[o][l],a.instanceMatrix.needsUpdate=!0}))}colliders(e,t,i){let s=Math.floor(e/8),r=Math.floor(t/8);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.grid.get(s+a+","+(r+o));l&&i.push(...l)}}dispose(){for(let e of this.meshes)for(let t of e)this.scene.remove(t),t.geometry.dispose(),t.dispose();this.mats.forEach(e=>e.dispose())}};function Ar(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new tt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=Jf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Jf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new et(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Qf(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],d=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),_=d*p;for(let g=0;g<r;g++){let y=i?i.getX(g):g,w="";for(let v=0,S=a.length;v<S;v++){let b=a[v],x=n.getAttribute(b),M=x.itemSize;for(let L=0;L<M;L++)w+=`${Math.trunc(x[u[L]](y)*p+_)},`}w in t?h.push(t[w]):(l.push(y),t[w]=o,h.push(o),o++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,jf(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(y=>jf(y,l,c));return m.setIndex(h),m}function jf(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function $_(n){let e=zi(n),t=(c,h,u)=>(e(c,h)+e(h+3.1,u-7.7)+e(u-1.7,c+5.3))/3,i=new lo(1,3);i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=Qf(i);let s=i.attributes.position,r=new C,o=new Float32Array(s.count*3),a=1+n%3*.18,l=1-n%2*.12;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c).normalize();let h=1+.38*t(r.x*1.1,r.y*1.1,r.z*1.1)+.12*t(r.x*3.4,r.y*3.4,r.z*3.4)+.04*t(r.x*8,r.y*8,r.z*8);h=Math.min(h,1.05+.25*t(r.x*.6+9,r.y*.6,r.z*.6)),r.multiplyScalar(h),r.x*=a,r.z*=l,r.y*=.66,r.y<-.2&&(r.y=-.2+(r.y+.2)*.3),s.setXYZ(c,r.x,r.y,r.z);let u=.45+.55*Gt(-.3,.45,r.y);o[c*3]=o[c*3+1]=o[c*3+2]=u}return i.setAttribute("color",new et(o,3)),i.computeVertexNormals(),i.computeBoundingSphere(),i}function q_(n){let e=new mt({vertexColors:!0,roughness:.85,metalness:0});return e.onBeforeCompile=t=>{Ht(t),Object.assign(t.uniforms,{tRockA:{value:n.rockA},tRockN:{value:n.rockN},uMacro:Se.uMacro}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      `).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = rr;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);")},e.customProgramCacheKey=()=>"rock-v1",e}var uc=class{constructor(e,t,i,s){this.scene=e;let r=wi(555),o=new C,a=[],l=0;for(;a.length<s&&l++<s*200;){let d=r(),f=(r()-.5)*1100,p=(r()-.5)*1100;if(Math.hypot(f,p+20)>560||Rs(f,p,2.5))continue;let _=t.sample(f,p);t.normal(f,p,o);let m=1-o.y,g;if(d<.55){if(_<-.7||_>2.6)continue;g=.25+Math.pow(r(),2.2)*2.2}else if(d<.82){if(_<3||_>120||m>.3||r()>.35)continue;g=.35+Math.pow(r(),2)*2.2}else{if(m<.18||m>.55||_>200)continue;g=1.2+Math.pow(r(),1.5)*4.5}a.push({x:f,z:p,y:_-g*.22,s:g,rot:r()*Math.PI*2,v:Math.floor(r()*4),tilt:(r()-.5)*.4})}this.items=a,this.mat=q_(i),this.meshes=[];let c=new qe,h=new zt,u=new _i;for(let d=0;d<4;d++){let f=a.filter(_=>_.v===d),p=new an($_(300+d*13),this.mat,Math.max(1,f.length));f.forEach((_,m)=>{u.set(_.tilt,_.rot,_.tilt*.5),h.setFromEuler(u),c.compose(new C(_.x,_.y,_.z),h,new C(_.s,_.s,_.s)),p.setMatrixAt(m,c)}),p.count=f.length,p.castShadow=!0,p.receiveShadow=!0,p.computeBoundingSphere(),e.add(p),this.meshes.push(p)}this.grid=new Map;for(let d of a){if(d.s<.6)continue;let f=Math.floor(d.x/8)+","+Math.floor(d.z/8);this.grid.has(f)||this.grid.set(f,[]),this.grid.get(f).push({x:d.x,z:d.z,r:d.s*1,top:d.y+d.s*.62})}}colliders(e,t,i){let s=Math.floor(e/8),r=Math.floor(t/8);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.grid.get(s+a+","+(r+o));l&&i.push(...l)}}dispose(){for(let e of this.meshes)this.scene.remove(e),e.geometry.dispose(),e.dispose();this.mat.dispose()}};var dc=class extends Ge{constructor(e){let t=new Ci(720,520),i=new bt(512,512,{type:Et}),s=new qe,r=new ft({uniforms:{mirrorSampler:{value:i.texture},normalSampler:{value:e},textureMatrix:{value:s},uTime:Se.uTime,uSunDir:Se.uSunDir,uSunCol:Se.uSunCol,uMoonDir:Se.uMoonDir,uMoonCol:Se.uMoonCol,uHeight:Se.uHeight,uSunVis:Se.uSunVis,uFogAway:Se.uFogAway,uFogSide:Se.uFogSide,uFogSun:Se.uFogSun,uFogDensity:Se.uFogDensity,uFogFalloff:Se.uFogFalloff},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 mirrorCoord;
        varying vec3 vW;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vW = wp.xyz;
          mirrorCoord = textureMatrix * wp;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:Ln+lu+au+`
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
        }`,transparent:!0,depthWrite:!1,blending:cl,blendSrc:go,blendDst:xr,blendSrcAlpha:go,blendDstAlpha:xr});super(t,r),this.rotation.x=-Math.PI/2,this.position.set(Si.x,0,Si.z),this.rt=i,this.textureMatrix=s,this.scale_=.5,this.hidden=[],this.renderOrder=1;let o=new Ri,a=new C,l=new C,c=new C,h=new qe,u=new C,d=new vt,f=new C,p=new C,_=new vt,m=new si;this.mirrorCam=m,this.onBeforeRender=(g,y,w)=>{if(w===m||(l.setFromMatrixPosition(this.matrixWorld),c.setFromMatrixPosition(w.matrixWorld),h.extractRotation(this.matrixWorld),a.set(0,0,1).applyMatrix4(h),f.subVectors(l,c),f.dot(a)>0))return;f.reflect(a).negate().add(l),h.extractRotation(w.matrixWorld),u.set(0,0,-1).applyMatrix4(h).add(c),p.subVectors(l,u).reflect(a).negate().add(l),m.position.copy(f),m.up.set(0,1,0).applyMatrix4(h).reflect(a),m.lookAt(p),m.far=w.far,m.updateMatrixWorld(),m.projectionMatrix.copy(w.projectionMatrix),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),o.setFromNormalAndCoplanarPoint(a,l).applyMatrix4(m.matrixWorldInverse),d.set(o.normal.x,o.normal.y,o.normal.z,o.constant);let v=m.projectionMatrix;_.x=(Math.sign(d.x)+v.elements[8])/v.elements[0],_.y=(Math.sign(d.y)+v.elements[9])/v.elements[5],_.z=-1,_.w=(1+v.elements[10])/v.elements[14],d.multiplyScalar(2/d.dot(_)),v.elements[2]=d.x,v.elements[6]=d.y,v.elements[10]=d.z+1-.003,v.elements[14]=d.w,m.projectionMatrixInverse.copy(v).invert();let S=g.getRenderTarget(),b=g.shadowMap.autoUpdate;this.visible=!1;for(let x of this.hidden)x.visible=!1;g.shadowMap.autoUpdate=!1,g.setRenderTarget(i),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(y,m),this.visible=!0;for(let x of this.hidden)x.visible=!0;g.shadowMap.autoUpdate=b,g.setRenderTarget(S)}}setSize(e,t,i){this.rt.setSize(Math.max(64,Math.round(e*i)),Math.max(64,Math.round(t*i)))}};var Rr=class n extends Ge{constructor(){let e=n.SkyShader,t=new ft({name:e.name,uniforms:Ji.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:oi,depthWrite:!1});super(new Mi(1,1,1),t),this.isSky=!0}};Rr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var dn={turbidity:3.2,rayleigh:1.4,mie:.0045,g:.82},du=(n,e,t)=>Math.min(t,Math.max(e,n)),X_=[5804542996261093e-21,13562911419845635e-21,30265902468824876e-21],Y_=[18399918514433978e-2,27798023919660528e-2,40790479543861094e-2];function tp(n,e){let t=1e3*Math.max(0,1-Math.exp(-((1.6110731556870734-Math.acos(du(e.y,-1,1)))/1.5))),i=X_.map(m=>m*dn.rayleigh),s=Y_.map(m=>.434*(.2*dn.turbidity*1e-17)*m*dn.mie),r=Math.acos(Math.max(0,n.y)),o=1/(Math.cos(r)+.15*Math.pow(93.885-r*180/Math.PI,-1.253)),a=8400*o,l=1250*o,c=[0,1,2].map(m=>Math.exp(-(i[m]*a+s[m]*l))),h=n.x*e.x+n.y*e.y+n.z*e.z,u=3/(16*Math.PI)*(1+Math.pow(h*.5+.5,2)),d=dn.g*dn.g,f=1/(4*Math.PI)*((1-d)/Math.pow(1-2*dn.g*h+d,1.5)),p=[0,0,0],_=du(Math.pow(1-e.y,5),0,1);for(let m=0;m<3;m++){let g=(i[m]*u+s[m]*f)/(i[m]+s[m]),y=Math.pow(t*g*(1-c[m]),1.5);y*=1+(Math.pow(t*g*c[m],.5)-1)*_,p[m]=(y+.1*c[m])*.04+[0,3e-4,75e-5][m]}return{L:p,Fex:c}}function fc(n,e){return tp(n,e).L}function Z_(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,20,64,64,64);t.addColorStop(0,"rgba(190,205,255,0.35)"),t.addColorStop(1,"rgba(190,205,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.beginPath(),e.arc(64,64,22,0,Math.PI*2),e.fillStyle="#f2f0e6",e.fill(),e.save(),e.clip();for(let[s,r,o,a]of[[56,56,8,.22],[70,60,6,.18],[62,72,7,.16],[74,74,4,.2],[52,68,4,.12],[69,50,3,.15]])e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fillStyle=`rgba(110,110,120,${a})`,e.fill();e.restore();let i=new Yi(n);return i.colorSpace=$t,i}var pc=class n{constructor(e,t){this.renderer=e,this.scene=t,this.sky=new Rr,this.sky.scale.setScalar(4e3),t.add(this.sky),this.envSky=new Rr,this.envSky.scale.setScalar(4e3),this.envScene=new vs,this.envScene.add(this.envSky);for(let i of[this.sky,this.envSky]){let s=i.material.fragmentShader;if(!s.includes("gl_FragColor = vec4( texColor, 1.0 );"))throw new Error("Sky: point d'insertion manquant");i.material.fragmentShader=s.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor, vec3( 40.0 ) ), 1.0 );");let r=i.material.uniforms;r.turbidity.value=dn.turbidity,r.rayleigh.value=dn.rayleigh,r.mieCoefficient.value=dn.mie,r.mieDirectionalG.value=dn.g,r.cloudCoverage.value=.34,r.cloudDensity.value=.5,r.cloudElevation.value=.55,r.cloudScale.value=22e-5,r.cloudSpeed.value=25e-6}this.envSky.material.uniforms.showSunDisc.value=0,this.pmrem=new br(e),this.envRT=null,this.sun=new fr(16777215,1),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,this.sun.shadow.radius=2.5,t.add(this.sun,this.sun.target),this.moon=new fr(10466303,0),this.moon.position.copy(Se.uMoonDir.value).multiplyScalar(1e3),this.moonFill=new fo(7309e3,724242,0),t.add(this.moon,this.moon.target,this.moonFill),this.moonDisc=new _s(new Wn({map:Z_(),color:new Ee(2.2,2.3,2.5),transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.moonDisc.position.copy(Se.uMoonDir.value).multiplyScalar(1800),this.moonDisc.scale.setScalar(64),this.moonDisc.renderOrder=-1,t.add(this.moonDisc),this.dir=new C,this.hour=18.9,this.exposure=.5}static sunDirection(e,t=new C){let i=(e-6)/14,s=ct.degToRad(57*Math.sin(Math.PI*i)-3.5),r=ct.degToRad(180-(e-13)*26.5);return t.set(Math.sin(r)*Math.cos(s),Math.sin(s),-Math.cos(r)*Math.cos(s))}setHour(e){this.hour=e;let t=n.sunDirection(e,this.dir);this.sky.material.uniforms.sunPosition.value.copy(t),this.envSky.material.uniforms.sunPosition.value.copy(t),Se.uSunDir.value.copy(t);let{Fex:i}=tp(new C(t.x,Math.max(t.y,0),t.z).normalize(),t),r=22*ct.smoothstep(t.y,.012,.085);this.sun.color.setRGB(i[0],i[1],i[2]);let o=Math.max(i[0],i[1],i[2]);this.sun.color.multiplyScalar(1/Math.max(o,1e-4)),this.sun.intensity=r*Math.pow(o,.6),Se.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);let a=ct.smoothstep(-t.y,-.03,.12);this.moon.intensity=.9*a,this.moonFill.intensity=.35*a,Se.uMoonCol.value.copy(this.moon.color).multiplyScalar(this.moon.intensity),this.moonDisc.material.opacity=a,this.moonDisc.visible=a>.01;let l=.035,c=new ve(t.x,t.z).normalize(),h=(g,y)=>new C(g,l,y).normalize(),u=fc(h(c.x,c.y),t),d=fc(h(-c.y,c.x),t),f=fc(h(-c.x,-c.y),t);Se.uFogSun.value.setRGB(...u.map((g,y)=>Math.min(g,d[y]*1.6))),Se.uFogSide.value.setRGB(...d),Se.uFogAway.value.setRGB(...f),Se.uFogDensity.value=ct.lerp(1/4200,1/11e3,ct.smoothstep(t.y,.05,.6));let p=fc(new C(-c.x*.6,.8,-c.y*.6).normalize(),t),_=.2126*p[0]+.7152*p[1]+.0722*p[2],m=.2126*d[0]+.7152*d[1]+.0722*d[2];this.exposure=du(.36/Math.pow(Math.max((_+m)*.5,1e-4),.75),.18,6)}updateEnvironment(){let e=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,5e3),this.scene.environment=this.envRT.texture,e&&e.dispose()}followShadow(e,t){let i=this.sun.shadow.camera;i.right!==t&&(i.left=-t,i.right=t,i.top=t,i.bottom=-t,i.near=1,i.far=1400,i.updateProjectionMatrix());let s=2*t/this.sun.shadow.mapSize.x,r=this.dir,o=new qe().lookAt(new C,r.clone().negate(),new C(0,1,0)),a=o.clone().invert(),l=e.clone().applyMatrix4(a);l.x=Math.round(l.x/s)*s,l.y=Math.round(l.y/s)*s,l.applyMatrix4(o),this.sun.target.position.copy(l),this.sun.position.copy(l).addScaledVector(r,700),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld()}tick(e){this.sky.material.uniforms.time.value=e}};function ip(n){let e=wi(4242),t=new Float32Array(n*3),i=new Float32Array(n),s=34;for(let l=0;l<n;l++)t[l*3]=(e()-.5)*s,t[l*3+1]=e(),t[l*3+2]=(e()-.5)*s,i[l]=e();let r=new tt;r.setAttribute("position",new et(t,3)),r.setAttribute("aRnd",new et(i,1));let o=new ft({uniforms:{uTime:Se.uTime,uCamPos:Se.uCamPos,uHeight:Se.uHeight,uSunDir:Se.uSunDir,uSunCol:Se.uSunCol,uSunVis:Se.uSunVis,uTile:{value:s},uScale:{value:1}},vertexShader:Ln+`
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
      }`,transparent:!0,depthWrite:!1,blending:Cn}),a=new ys(r,o);return a.frustumCulled=!1,a.userData.hideInReflection=!0,a.renderOrder=2,a}function np(){let n=zi(808),e=360,t=14,i=880,s=2700,r=-40,o=[],a=[];for(let u=0;u<=t;u++){let d=u/t,f=i+(s-i)*Math.pow(d,1.3);for(let p=0;p<=e;p++){let _=p/e*Math.PI*2,m=Math.cos(_),g=Math.sin(_),y=0,w=1,v=2.2,S=0;for(let M=0;M<5;M++)y+=w*(1-Math.abs(n(m*v+d*1.7*(M+1),g*v-d*1.3))),S+=w,w*=.5,v*=2.1;y/=S;let b=Math.pow(Math.sin(Math.PI*Math.min(1,d*1.15)),.7),x=-40+(90+330*Math.pow(y,2.2))*b*(d<.08?d/.08:1);o.push(m*f,x,r+g*f)}}for(let u=0;u<t;u++)for(let d=0;d<e;d++){let f=u*(e+1)+d,p=f+1,_=f+e+1,m=_+1;a.push(f,p,_,p,m,_)}let l=new tt;l.setAttribute("position",new Be(o,3)),l.setIndex(a),l.computeVertexNormals();let c=new mt({color:new Ee(.055,.07,.06),roughness:1,metalness:0});c.onBeforeCompile=u=>{Ht(u,{noSunVis:!0}),u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`
      float snowH = smoothstep(190.0, 280.0, vW.y + 50.0 * sin(vW.x * 0.011) * sin(vW.z * 0.017));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.53, 0.6), snowH * 0.8);`)},c.customProgramCacheKey=()=>"horizon-v1";let h=new Ge(l,c);return h.frustumCulled=!1,h}var K_=1.68,mc=class{constructor(e,t,i){this.camera=e,this.field=t,this.dom=i,this.pos=new C(Ct.x,t.sample(Ct.x,Ct.z),Ct.z),this.vel=new C,this.yaw=Ct.yaw,this.pitch=.02,this.onGround=!0,this.keys=new Set,this.joy=new ve,this.touchRun=!1,this.jumpReq=!1,this.enabled=!1,this.walkPhase=0,this.bob=0,this.locked=!1,this.dragging=!1,this.onStep=null,this.colliders=[],this.getColliders=null,this.sens=.0021,this.frozen=!1,this.lookHook=null,this.moved=0,this.ranTime=0,this.lookAmount=0,this.onJump=null,this._bind()}_bind(){let e=i=>{this.enabled&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),this.keys.add(i.code),i.code==="Space"&&(this.jumpReq=!0))},t=i=>this.keys.delete(i.code);window.addEventListener("keydown",e),window.addEventListener("keyup",t),window.addEventListener("blur",()=>this.keys.clear()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.dom,!this.locked&&this.enabled&&this.onUnlock&&this.onUnlock()}),document.addEventListener("mousemove",i=>{this.enabled&&(this.locked||this.dragging)&&this.look(i.movementX,i.movementY)}),this.dom.addEventListener("pointerdown",i=>{!this.enabled||i.pointerType==="touch"||!this.locked&&(i.button===2||!this.leftIsAction)&&(this.dragging=!0)}),this.dom.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("pointerup",i=>{i.pointerType!=="touch"&&(this.dragging=!1)})}look(e,t){this.lookHook&&this.lookHook(e,t)&&(e=0),this.lookAmount+=Math.hypot(e,t)*this.sens,this.yaw-=e*this.sens,this.pitch=ct.clamp(this.pitch-t*this.sens,-1.45,1.45)}async lock(){try{let e=this.dom.requestPointerLock&&this.dom.requestPointerLock();return e&&e.catch&&await e,!0}catch{return!1}}bindTouch(e,t,i){let s=null,r=null,o=0,a=0,l=0,c=0,h=56;e.addEventListener("pointerdown",d=>{d.pointerType!=="touch"||!this.enabled||(e.setPointerCapture(d.pointerId),d.clientX<window.innerWidth*.45&&s===null&&!this.frozen?(s=d.pointerId,o=d.clientX,a=d.clientY,i.style.transform=`translate(${o-60}px, ${a-60}px)`,i.classList.add("on"),t.style.transform="translate(0px, 0px)"):r===null&&(r=d.pointerId,l=d.clientX,c=d.clientY))}),e.addEventListener("pointermove",d=>{if(d.pointerId===s){let f=d.clientX-o,p=d.clientY-a,_=Math.hypot(f,p);_>h&&(f*=h/_,p*=h/_),t.style.transform=`translate(${f}px, ${p}px)`,this.joy.set(f/h,-p/h)}else d.pointerId===r&&(this.look((d.clientX-l)*1.5,(d.clientY-c)*1.5),l=d.clientX,c=d.clientY)});let u=d=>{d.pointerId===s&&(s=null,this.joy.set(0,0),i.classList.remove("on")),d.pointerId===r&&(r=null)};e.addEventListener("pointerup",u),e.addEventListener("pointercancel",u)}groundAt(e,t){let i=this.field.sample(e,t);return Rs(e,t)?Math.max(i,Fe.top):i}update(e){let t=this.keys,i=0,s=0;this.enabled&&!this.frozen&&((t.has("KeyW")||t.has("ArrowUp"))&&(s+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(s-=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(i-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(i+=1),i+=this.joy.x,s+=this.joy.y);let r=Math.hypot(i,s);r>1&&(i/=r,s/=r);let o=!this.frozen&&(t.has("ShiftLeft")||t.has("ShiftRight")||this.touchRun||this.joy.length()>.92),a=this.groundAt(this.pos.x,this.pos.z),l=a<.15,c=Rs(this.pos.x,this.pos.z)&&this.pos.y>Fe.top-.1,h=(o?6.2:2.7)*(l?.55:1),u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=(-u*s+d*i)*h,p=(-d*s-u*i)*h,_=this.onGround?10:2.5,m=1-Math.exp(-_*e);this.vel.x+=(f-this.vel.x)*m,this.vel.z+=(p-this.vel.z)*m,this.vel.y-=19*e,this.jumpReq&&this.onGround&&!this.frozen&&this.enabled&&(this.vel.y=5,this.onGround=!1,this.onJump&&this.onJump()),this.jumpReq=!1;let g=this.pos.x,y=this.pos.z,w=g+this.vel.x*e,v=y+this.vel.z*e,S=this.groundAt(w,v),b=Math.hypot(w-g,v-y);if(b>1e-5){let N=Math.max(a,this.pos.y-.05);((S-N)/b>.95&&S>N||S<-.85)&&(w=g,v=y,this.vel.x*=.2,this.vel.z*=.2)}this.colliders.length=0,this.getColliders&&this.getColliders(w,v,this.colliders);for(let N of this.colliders){let O=w-N.x,X=v-N.z,H=Math.hypot(O,X),q=N.r+.3;N.top!==void 0&&this.pos.y>N.top-.25||H<q&&H>1e-4&&(w=N.x+O/H*q,v=N.z+X/H*q)}let x=w,M=v+20,L=Math.hypot(x,M);L>oc&&(w=x/L*oc,v=M/L*oc-20),this.pos.x=w,this.pos.z=v,this.pos.y+=this.vel.y*e;let R=this.groundAt(w,v);for(let N of this.colliders){if(N.top===void 0)continue;Math.hypot(w-N.x,v-N.z)<N.r*.75&&this.pos.y>=N.top-.3&&(R=Math.max(R,N.top))}this.pos.y<=R?(this.pos.y=R,this.vel.y=0,this.onGround=!0):this.pos.y>R+.25?this.onGround=!1:this.vel.y<=0&&(this.pos.y=R,this.vel.y=0,this.onGround=!0);let I=Math.hypot(this.vel.x,this.vel.z);if(this.moved+=Math.hypot(w-g,v-y),o&&I>4&&(this.ranTime+=e),this.onGround&&I>.3){let N=this.walkPhase;this.walkPhase+=e*I*2.1,Math.floor(N/Math.PI)!==Math.floor(this.walkPhase/Math.PI)&&this.onStep&&this.onStep(o,l,c)}let U=this.onGround?Math.min(I/6,1):0;this.bob+=(U-this.bob)*(1-Math.exp(-6*e));let B=this.camera,D=Math.abs(Math.sin(this.walkPhase))*.055*this.bob,F=Math.cos(this.walkPhase)*.03*this.bob;B.position.set(this.pos.x+d*F,this.pos.y+K_+D,this.pos.z-u*F),B.rotation.set(this.pitch,this.yaw,0,"YXZ")}};var gc=class{constructor(){this.ctx=null,this.muted=!1,this.day=1,this.nextBird=0}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination),this.master.gain.setTargetAtTime(this.muted?0:.9,t.currentTime,1.5);let i=t.sampleRate*4,s=t.createBuffer(1,i,t.sampleRate),r=t.createBuffer(1,i,t.sampleRate),o=s.getChannelData(0),a=r.getChannelData(0),l=0;for(let w=0;w<i;w++){let v=Math.random()*2-1;a[w]=v,l=(l+.02*v)/1.02,o[w]=l*3.5}this.white=r;let c=w=>{let v=t.createBufferSource();return v.buffer=w,v.loop=!0,v.start(),v},h=c(s);this.windLP=t.createBiquadFilter(),this.windLP.type="lowpass",this.windLP.frequency.value=380,this.windG=t.createGain(),this.windG.gain.value=.22,h.connect(this.windLP).connect(this.windG).connect(this.master);let u=c(r),d=t.createBiquadFilter();d.type="bandpass",d.frequency.value=2800,d.Q.value=.5,this.leavesG=t.createGain(),this.leavesG.gain.value=.012,u.connect(d).connect(this.leavesG).connect(this.master);let f=c(s),p=t.createBiquadFilter();p.type="bandpass",p.frequency.value=650,p.Q.value=1.4,this.waterG=t.createGain(),this.waterG.gain.value=0,f.connect(p).connect(this.waterG).connect(this.master);let _=t.createBuffer(1,t.sampleRate,t.sampleRate),m=_.getChannelData(0),g=Math.floor(t.sampleRate/16);for(let w=0;w<m.length;w++){let v=w%g;m[w]=v<240?(Math.random()*2-1)*Math.exp(-v/35):0}let y=(w,v)=>{let S=c(_),b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=w,b.Q.value=v;let x=t.createGain();return x.gain.value=0,S.connect(b).connect(x).connect(this.master),{src:S,g:x}};this.reelSnd=y(3200,1.2),this.dragSnd=y(5200,.9),this.dragSnd.src.playbackRate.value=4.2}_ok(){return this.ctx&&this.ctx.state==="running"}reel(e){if(!this._ok())return;let t=this.ctx.currentTime;this.reelSnd.g.gain.setTargetAtTime(e>0?.13:0,t,.03),e>0&&this.reelSnd.src.playbackRate.setTargetAtTime(.7+e*.8,t,.05)}drag(e,t=1){this._ok()&&this.dragSnd.g.gain.setTargetAtTime(e?.1*t:0,this.ctx.currentTime,.04)}_noise(e,t,i,s,r,o,a=.005){let l=this.ctx,c=l.createBufferSource();c.buffer=this.white;let h=l.createBiquadFilter();h.type=i,h.frequency.value=s,h.Q.value=r;let u=l.createGain();return u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(o,e+a),u.gain.exponentialRampToValueAtTime(4e-4,e+t),c.connect(h).connect(u).connect(this.master),c.start(e,Math.random()*3,t+.05),h}_tone(e,t,i,s,r,o="sine"){let a=this.ctx,l=a.createOscillator();l.type=o,l.frequency.setValueAtTime(t,e),l.frequency.exponentialRampToValueAtTime(i,e+s);let c=a.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(r,e+.008),c.gain.exponentialRampToValueAtTime(4e-4,e+s),l.connect(c).connect(this.master),l.start(e),l.stop(e+s+.05)}whoosh(e){if(!this._ok())return;let t=this.ctx.currentTime,i=this._noise(t,.35,"bandpass",900,1.5,.06+e*.08,.06);i.frequency.setValueAtTime(600,t),i.frequency.exponentialRampToValueAtTime(2400,t+.25)}plop(e=.3,t=10){if(!this._ok())return;let i=this.ctx.currentTime+Math.min(t/340,.15),s=Math.min(1,6/(t+3));this._tone(i,700-e*300,180,.12+e*.1,.09*s*(.6+e)),this._noise(i,.15+e*.35,"lowpass",1200+e*1500,.7,.08*s*(.4+e))}tick(){if(!this._ok())return;let e=this.ctx.currentTime;this._tone(e,1300,900,.06,.03)}bell(e=1){if(!this._ok())return;let t=this.ctx.currentTime,i=(s,r)=>{this._tone(t+s,2480,2465,.55,.03*r,"sine"),this._tone(t+s,3720,3700,.32,.016*r,"sine")};i(0,e),e>.6&&(i(.12,e*.9),i(.25,e*.75),i(.4,e*.6))}snap(){if(!this._ok())return;let e=this.ctx.currentTime;this._noise(e,.12,"highpass",2500,.7,.25,.002),this._tone(e,2400,300,.25,.05,"triangle")}chime(e){if(!this._ok())return;let t=this.ctx.currentTime,i={step:[[880,0],[1320,.09]],catch:[[523,0],[659,.1],[784,.2],[1047,.32]],level:[[392,0],[523,.12],[659,.24],[784,.36],[1047,.5]],bite:[[740,0],[740,.12]],fail:[[392,0],[311,.16]]}[e]||[];for(let[s,r]of i)this._tone(t+r,s,s*.998,e==="level"?.5:.3,e==="bite"?.05:.06,"triangle")}setMuted(e){this.muted=e,this.ctx&&this.master.gain.setTargetAtTime(e?0:.9,this.ctx.currentTime,.3)}update(e,t,i){if(!this.ctx||this.ctx.state!=="running")return;let s=this.ctx.currentTime;this.windLP.frequency.setTargetAtTime(260+t*520,s,.4),this.windG.gain.setTargetAtTime(.12+t*.22,s,.5),this.leavesG.gain.setTargetAtTime(.004+t*.02,s,.5),this.waterG.gain.setTargetAtTime(i*(.05+.03*Math.sin(e*.9)),s,.4),e>this.nextBird&&(this.nextBird=e+2.5+Math.random()*7/Math.max(this.day,.15),Math.random()<this.day&&this.bird())}bird(){let e=this.ctx,t=e.createStereoPanner?e.createStereoPanner():null,i=e.createGain();i.gain.value=0,t?(t.pan.value=Math.random()*1.6-.8,i.connect(t).connect(this.master)):i.connect(this.master);let s=.015+Math.random()*.03,r=2600+Math.random()*2400,o=2+Math.floor(Math.random()*5),a=e.currentTime+.05,l=Math.random();for(let c=0;c<o;c++){let h=e.createOscillator();h.type="sine";let u=r*(.9+Math.random()*.25),d=.05+Math.random()*.09;h.frequency.setValueAtTime(u,a),l<.5?h.frequency.exponentialRampToValueAtTime(u*1.45,a+d):h.frequency.exponentialRampToValueAtTime(u*.7,a+d);let f=e.createGain();f.gain.value=0,f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(s,a+.012),f.gain.exponentialRampToValueAtTime(5e-4,a+d),h.connect(f).connect(i),h.start(a),h.stop(a+d+.02),a+=d+.04+Math.random()*.12}i.gain.value=1}step(e,t,i){if(!this.ctx||this.ctx.state!=="running")return;let s=this.ctx;if(i){let h=s.currentTime;this._tone(h,160+Math.random()*40,90,.12,e?.12:.08),this._noise(h,.08,"bandpass",900,1.5,e?.06:.04,.003);return}let r=s.createBufferSource();r.buffer=this.white;let o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=t?700:1500+Math.random()*900,o.Q.value=t?1.2:.8;let a=s.createGain(),l=s.currentTime,c=(e?.09:.055)*(t?1.6:1);a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(c,l+.015),a.gain.exponentialRampToValueAtTime(5e-4,l+(t?.25:.14)),r.connect(o).connect(a).connect(this.master),r.start(l,Math.random()*3,.3)}};var sp=1.1;function xc(n,e,t,i,s,r){let o=new Mi(n,e,t),a=o.attributes.uv,l=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let u=0;u<6;u++)for(let d=0;d<4;d++){let f=u*4+d;a.setXY(f,a.getX(f)*l[u][0]/sp,a.getY(f)*l[u][1]/sp)}let c=o.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h[u*3]=i,h[u*3+1]=s,h[u*3+2]=r;return o.setAttribute("aWood",new et(h,3)),o}function J_(n){let e=new mt({roughness:.9,metalness:0});return e.onBeforeCompile=t=>{Ht(t),t.uniforms.tWoodA={value:n.woodA},t.uniforms.tWoodN={value:n.woodN},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"wood-v1",e}function rp(n,e){let t=wi(808),i=[],s=new qe,r=new zt,o=new _i,a=new C(1,1,1),l=Math.atan2(Fe.ux,Fe.uz),c=(g,y)=>({x:Fe.x+Fe.ux*g+Fe.uz*y,z:Fe.z+Fe.uz*g-Fe.ux*y}),h=(g,y,w,v,S,b=0,x=0,M=0)=>{let L=c(y,v);o.set(b,l+(S?Math.PI/2:0)+x,M,"YXZ"),r.setFromEuler(o),s.compose(new C(L.x,w,L.z),r,a),g.applyMatrix4(s),i.push(g)},u=Fe.top,d=.165,f=.014;for(let g=d/2;g<Fe.len;g+=d+f){let y=Fe.half*2+.06+(t()-.5)*.06,w=.78+t()*.32-(t()<.06?.2:0),v=xc(y,.038,d-t()*.01,t()*7,t()*7,w);h(v,g,u-.019+(t()-.5)*.008,(t()-.5)*.04,!1,0,(t()-.5)*.012,(t()-.5)*.012)}for(let g of[-.95,0,.95])h(xc(Fe.len,.17,.08,t()*5,t()*5,.75),Fe.len/2,u-.038-.085,g,!0);let p=[];for(let g=.3;g<=Fe.len-.1;g+=3.1)p.push(g);p.push(Fe.len-.12),p.forEach((g,y)=>{let w=y===p.length-1;for(let v of[-1.06,1.06]){let S=c(g,v),b=n.sample(S.x,S.z)-.6,x=w?u+.55:u-.04,M=x-b;if(M<.15)continue;let L=xc(M,.17,.17,t()*5,t()*5,.7+t()*.2);h(L,g,(x+b)/2,v,!1,0,0,Math.PI/2+(t()-.5)*.03)}h(xc(2.3,.15,.1,t()*5,t()*5,.72),g,u-.038-.17-.075,0,!1)});let _=Ar(i);i.forEach(g=>g.dispose()),_.computeBoundingSphere();let m=new Ge(_,J_(e));return m.castShadow=!0,m.receiveShadow=!0,m}var ap={ver:{id:"ver",name:"Ver de terre",short:"Ver",level:1,float:!0,desc:"Sous un bouchon. Presque tous les poissons en veulent, surtout les gardons et les perches.",tip:"Lance, puis attends sans mouliner : surveille le bouchon."},cuillere:{id:"cuillere",name:"Cuill\xE8re tournante",short:"Cuill\xE8re",level:2,lure:!0,desc:"Leurre en m\xE9tal qui brille en tournant. Les carnassiers (brochet, perche, truite) l'attaquent.",tip:"Lance, puis mouline doucement : le leurre doit bouger pour attirer les poissons."},mouche:{id:"mouche",name:"Mouche s\xE8che",short:"Mouche",level:3,fly:!0,desc:"Flotte \xE0 la surface. Id\xE9ale pour les truites qui gobent, \xE0 l'aube et au cr\xE9puscule.",tip:"Pose-la pr\xE8s des ronds dans l'eau et ferre d\xE8s que l'eau \xE9clate."},alevin:{id:"alevin",name:"Alevin (vif)",short:"Vif",level:2,float:!0,live:!0,desc:"Un petit poisson vivant sous un gros flotteur : l'app\xE2t des brochets et des grosses perches.",tip:"Quand le flotteur part sur le c\xF4t\xE9, attends qu'il plonge pour ferrer : le brochet doit avaler le vif."},asticot:{id:"asticot",name:"Asticots",short:"Asticots",level:2,float:!0,desc:"Petites larves blanches tr\xE8s appr\xE9ci\xE9es des gardons, chevesnes et truites.",tip:"Deux ou trois sur un petit hame\xE7on, au flotteur ou au fond."},mais:{id:"mais",name:"Ma\xEFs doux",short:"Ma\xEFs",level:3,float:!0,desc:"Grains jaunes et sucr\xE9s : carpes, tanches et gros gardons en raffolent.",tip:"Deux grains sur un hame\xE7on moyen, pos\xE9s pr\xE8s du fond."},bouillette:{id:"bouillette",name:"Bouillette",short:"Bouillette",level:5,desc:"Boule de farine et d'\u0153ufs cuite, trop grosse pour les petits poissons : l'app\xE2t des grosses carpes.",tip:"Au fond, avec un fil solide. Les carpes mordent surtout le soir et la nuit."}},Dn=[{id:"gardon",name:"Gardon",latin:"Rutilus rutilus",min:.06,max:.75,K:1.35,depth:[.4,5],baits:{ver:1,cuillere:.06,mouche:.35,alevin:0,asticot:1.3,mais:.7,bouillette:0},layer:.8,hook:[1,2],shy:.8,freq:1,fight:.35,jump:0,nibbles:[2,4],window:.95,xp:8,desc:"Petit poisson argent\xE9 aux nageoires rouges. Il grignote plusieurs fois avant de mordre.",look:{h:.27,w:.1,hump:.38,ped:.08,back:"#3d4a44",side:"#c9ccc4",belly:"#f1efe6",fin:"#c4442c",pattern:0,metal:.55}},{id:"perche",name:"Perche",latin:"Perca fluviatilis",min:.1,max:1.7,K:1.45,depth:[.8,7],baits:{ver:.75,cuillere:1,mouche:.12,alevin:.55,asticot:.55,mais:.05,bouillette:0},layer:.6,hook:[2,3],shy:.4,freq:.85,fight:.55,jump:.05,nibbles:[1,3],window:1.05,xp:14,desc:"Ray\xE9e de noir, nageoires orange. Elle chasse en bande et attaque volontiers la cuill\xE8re.",look:{h:.29,w:.12,hump:.33,ped:.08,back:"#3b4a1f",side:"#9aa449",belly:"#e9e2c0",fin:"#e0662a",pattern:1,metal:.15,spiny:1}},{id:"truite",name:"Truite fario",latin:"Salmo trutta fario",min:.25,max:3.2,K:1.1,depth:[.8,8],baits:{ver:.35,cuillere:.75,mouche:1.3,alevin:.3,asticot:.6,mais:.1,bouillette:0},layer:.3,hook:[2,3],shy:1,freq:.55,fight:.8,jump:.45,nibbles:[0,1],window:.8,xp:26,golden:1.9,rise:2.6,desc:"Robe dor\xE9e ponctu\xE9e de rouge et de noir. Vive et sauteuse, elle gobe en surface au coucher du soleil.",look:{h:.22,w:.11,hump:.4,ped:.1,back:"#4b4a28",side:"#b39a55",belly:"#efe2bd",fin:"#8a7444",pattern:2,metal:.2,adipose:1}},{id:"brochet",name:"Brochet",latin:"Esox lucius",min:1,max:10,K:.68,depth:[1.5,10],baits:{ver:.03,cuillere:.95,mouche:0,alevin:1.8,asticot:0,mais:0,bouillette:0},layer:.5,hook:[3,4],shy:.2,freq:.32,fight:1,jump:.25,nibbles:[0,0],window:1.15,xp:44,desc:"Le grand pr\xE9dateur du lac. Il frappe les leurres avec violence : une ligne solide aide beaucoup.",look:{h:.15,w:.1,hump:.5,ped:.11,back:"#2f3a1c",side:"#6e7a3a",belly:"#e6e0c4",fin:"#8b6a34",pattern:3,metal:.1,pike:1}},{id:"omble",name:"Omble chevalier",latin:"Salvelinus alpinus",min:.3,max:3.5,K:1,depth:[5,14],baits:{ver:.5,cuillere:.7,mouche:.1,alevin:.35,asticot:.3,mais:.05,bouillette:0},layer:.9,hook:[2,3],shy:.9,freq:.22,fight:.75,jump:.1,nibbles:[0,2],window:.9,xp:60,desc:"Poisson des lacs d'altitude au ventre rouge vif. Il vit en profondeur : lance loin, l\xE0 o\xF9 c'est profond.",look:{h:.22,w:.11,hump:.4,ped:.1,back:"#2c3a3c",side:"#6f7c74",belly:"#d9512a",fin:"#c94a26",pattern:4,metal:.2,adipose:1}},{id:"doree",name:"Truite dor\xE9e",latin:"L\xE9gende du lac",min:1.8,max:4.6,K:1.12,depth:[3.5,14],baits:{ver:.2,cuillere:.6,mouche:1,alevin:.25,asticot:.2,mais:0,bouillette:0},layer:.45,hook:[2,3],shy:1,freq:.05,fight:1,jump:.55,nibbles:[0,0],window:.75,xp:250,onlyGolden:!0,legendary:!0,desc:"On raconte qu'elle ne mord qu'\xE0 l'heure dor\xE9e, quand le soleil fr\xF4le les cr\xEAtes, au-dessus des eaux profondes.",look:{h:.23,w:.11,hump:.4,ped:.1,back:"#8a6a1c",side:"#f0c040",belly:"#fff1c4",fin:"#e8a030",pattern:5,metal:.65,adipose:1}},{id:"chevesne",name:"Chevesne",latin:"Squalius cephalus",min:.15,max:2.8,K:1.15,depth:[.4,6],baits:{ver:.4,cuillere:.3,mouche:.8,alevin:.05,asticot:1.4,mais:.35,bouillette:0},layer:.2,hook:[1,3],shy:1,freq:.5,fight:.6,jump:.08,nibbles:[0,2],window:.85,xp:22,desc:"Grosse t\xEAte et \xE9cailles bord\xE9es de noir. Tr\xE8s m\xE9fiant, il croise juste sous la surface : fil fin et asticots.",look:{h:.23,w:.12,hump:.4,ped:.1,back:"#353d36",side:"#bfc2b6",belly:"#efece0",fin:"#a3462c",pattern:6,metal:.5}},{id:"tanche",name:"Tanche",latin:"Tinca tinca",min:.25,max:3.2,K:1.55,depth:[.6,4.5],baits:{ver:1,cuillere:0,mouche:0,alevin:0,asticot:.55,mais:.9,bouillette:.25},layer:1,hook:[2,3],shy:.6,freq:.45,fight:.65,jump:0,nibbles:[2,4],window:1.05,xp:30,golden:1.5,desc:"Robe vert olive et yeux rouges. Elle fouille la vase pr\xE8s du bord, surtout \xE0 l'aube : app\xE2t pos\xE9 au fond.",look:{h:.27,w:.13,hump:.42,ped:.15,back:"#26301a",side:"#5d6a2c",belly:"#b9a95a",fin:"#333a1d",pattern:7,metal:.15,round:1}},{id:"carpe",name:"Carpe commune",latin:"Cyprinus carpio",min:1,max:15,K:1.75,depth:[1,7],baits:{ver:.25,cuillere:0,mouche:0,alevin:0,asticot:.3,mais:1.2,bouillette:1.5},layer:1,hook:[2,4],shy:.7,freq:.32,fight:.95,jump:0,nibbles:[1,3],window:1.3,xp:50,night:1.8,desc:"Grosses \xE9cailles dor\xE9es et quatre barbillons. Tr\xE8s puissante, elle part loin : fil solide, frein bien r\xE9gl\xE9.",look:{h:.3,w:.14,hump:.38,ped:.11,back:"#3a3420",side:"#a17d39",belly:"#e3cf98",fin:"#6b4b2a",pattern:6,metal:.35,barbel:1}},{id:"cristivomer",name:"Cristivomer",latin:"Salvelinus namaycush",min:1,max:11,K:.95,depth:[6.5,14],baits:{ver:.15,cuillere:.8,mouche:0,alevin:1.1,asticot:0,mais:0,bouillette:0},layer:.95,hook:[3,4],shy:.5,freq:.1,fight:.95,jump:.05,nibbles:[0,1],window:1,xp:90,desc:"Le grand omble des lacs profonds, gris constell\xE9 de taches p\xE2les. Il ne quitte presque jamais le fond du lac.",look:{h:.2,w:.11,hump:.4,ped:.1,back:"#353b35",side:"#79827a",belly:"#e6e2d6",fin:"#6a675a",pattern:8,metal:.2,adipose:1}},{id:"lotte",name:"Lotte",latin:"Lota lota",min:.3,max:3,K:.62,depth:[3,14],baits:{ver:1,cuillere:.05,mouche:0,alevin:.7,asticot:.3,mais:0,bouillette:.05},layer:1,hook:[2,4],shy:.3,freq:.35,fight:.3,jump:0,nibbles:[1,3],window:1.1,xp:45,onlyNight:!0,desc:"Seule morue d'eau douce, marbr\xE9e comme une pierre. Elle ne sort que la nuit, au ras du fond.",look:{h:.12,w:.1,hump:.33,ped:.06,back:"#3d3721",side:"#7b6c39",belly:"#d9cfa6",fin:"#4a4128",pattern:9,metal:.05,lota:1,round:1,barbel:1}},{id:"reine",name:"La Reine du lac",latin:"Carpe miroir \xB7 L\xE9gende du lac",min:16,max:24,K:1.9,depth:[2,9],baits:{ver:0,cuillere:0,mouche:0,alevin:0,asticot:0,mais:.15,bouillette:1},layer:1,hook:[3,4],shy:.8,freq:.025,fight:1,jump:0,nibbles:[1,2],window:1.4,xp:400,onlyNight:!0,legendary:!0,desc:"Une carpe miroir gigantesque. Les anciens disent qu'elle ne sort que la nuit, et ne regarde que les bouillettes.",look:{h:.31,w:.15,hump:.38,ped:.11,back:"#4a3a18",side:"#c99a32",belly:"#f2dca4",fin:"#7c5427",pattern:10,metal:.55,barbel:1}}],fu=Object.fromEntries(Dn.map(n=>[n.id,n]));function pu(n){return n<-.03?.75:n<.22?1.6:n>.6?.6:1}var op=n=>n>-.02&&n<.2;function j_(n,e){return e<n.depth[0]?Math.exp(-(n.depth[0]-e)*1.6):e>n.depth[1]?Math.exp(-(e-n.depth[1])*.8):1}function mu(n,e,t,i,s){return Dn.map(r=>{let o=r.freq*(r.baits[n]||0)*j_(r,e);return s&&(o*=s(r)),op(t)&&r.golden&&(o*=r.golden),r.onlyGolden&&!op(t)&&(o=0),r.onlyNight&&t>-.03&&(o=0),r.night&&t<-.03&&(o*=r.night),i&&(o*=r.rise||1.2),o})}function lp(n,e){let t=n.reduce((s,r)=>s+r,0);if(t<=0)return null;let i=e*t;for(let s=0;s<n.length;s++)if(i-=n[s],i<=0)return Dn[s];return Dn[n.length-1]}function cp(n,e,t){let i=Math.pow(e,2.3);t>.97&&(i=.75+.25*e);let s=n.min+(n.max-n.min)*i,r=Math.cbrt(100*s*1e3/n.K);return{kg:s,cm:r}}var gu=n=>n<1?Math.round(n*1e3)+" g":n.toFixed(2).replace(".",",")+" kg",xu=n=>Math.round(n)+" cm",ko=[0,50,130,250,420,650,950,1350,1900,2600,3500,4600,6e3,7700,9800];function hp(n){let e=1;for(;e<ko.length&&n>=ko[e];)e++;return e}var Oo=[{id:"first",name:"Premier poisson",desc:"Attrape ton premier poisson.",xp:20},{id:"kilo",name:"Belle prise",desc:"Un poisson de plus d'1 kg.",xp:40},{id:"pike_spoon",name:"M\xE2choires",desc:"Un brochet \xE0 la cuill\xE8re.",xp:60},{id:"trout_fly",name:"Gobage r\xE9ussi",desc:"Une truite \xE0 la mouche.",xp:60},{id:"pike_live",name:"Au vif",desc:"Un brochet p\xEAch\xE9 au vif.",xp:60},{id:"rig",name:"Monteur",desc:"Monte ta canne avec le guide de l'atelier.",xp:30},{id:"dusk",name:"Cr\xE9puscule",desc:"Un poisson quand le soleil est couch\xE9.",xp:40},{id:"release5",name:"P\xEAcheur responsable",desc:"Rel\xE2che 5 poissons.",xp:50},{id:"all",name:"Collection",desc:"Gardon, perche, truite, brochet et omble.",xp:150},{id:"fond",name:"Le nez dans la vase",desc:"Une tanche ou une carpe p\xEAch\xE9e au fond.",xp:50},{id:"heavy",name:"Poids lourd",desc:"Un poisson de plus de 5 kg.",xp:120},{id:"night",name:"Oiseau de nuit",desc:"Une lotte, la nuit.",xp:70},{id:"deep",name:"Les abysses",desc:"Un cristivomer.",xp:120},{id:"all2",name:"Grand collectionneur",desc:"Toutes les esp\xE8ces du lac (sans les l\xE9gendes).",xp:300},{id:"legend",name:"La l\xE9gende",desc:"La truite dor\xE9e.",xp:300},{id:"queen",name:"La Reine",desc:"La carpe miroir g\xE9ante, une nuit.",xp:500}];var rs={bambou:{id:"bambou",name:"Canne bambou 3 m",short:"Bambou 3 m",cw:[2,12],cast:24,maxDrag:2,level:1,color:[.42,.33,.17],desc:"Souple et l\xE9g\xE8re, parfaite au flotteur. Puissance 2 \xE0 12 g."},lancer:{id:"lancer",name:"Canne lancer 2,4 m",short:"Lancer 2,4 m",cw:[5,25],cast:30,maxDrag:4,level:2,color:[.14,.2,.32],desc:"Nerveuse, faite pour les leurres et la bombette. Puissance 5 \xE0 25 g."},carbone:{id:"carbone",name:"Canne carbone 3,6 m",short:"Carbone 3,6 m",cw:[10,40],cast:34,maxDrag:7,level:4,color:[.05,.07,.06],desc:"Longue et puissante : gros flotteurs, vifs, brochets. Puissance 10 \xE0 40 g."},feeder:{id:"feeder",name:"Canne feeder 3,6 m",short:"Feeder 3,6 m",cw:[15,60],cast:38,maxDrag:6,level:3,color:[.1,.23,.16],desc:"Faite pour p\xEAcher au fond : son scion fin et fluo plie \xE0 la moindre touche. Puissance 15 \xE0 60 g."}},Q_={bambou:1,lancer:.65,carbone:.6,feeder:1.8},ss={r1000:{id:"r1000",name:"Moulinet 1000",short:"1000",speed:2.1,maxDrag:3,k:3.2,level:3,desc:"Petit et l\xE9ger, pour les fils fins."},r2500:{id:"r2500",name:"Moulinet 2500",short:"2500",speed:2.5,maxDrag:5,k:6,level:1,desc:"Le moulinet \xE0 tout faire."},r4000:{id:"r4000",name:"Moulinet 4000",short:"4000",speed:3,maxDrag:9,k:12.5,level:4,desc:"Beaucoup de fil, frein puissant, ram\xE8ne vite."},r6000:{id:"r6000",name:"Moulinet carpe 6000",short:"6000",speed:3.2,maxDrag:12,k:24,level:5,desc:"\xC9norme bobine et frein tr\xE8s puissant : pour les carpes et les poissons g\xE9ants."}},ey={.12:1.7,.14:2.3,.16:2.9,.18:3.6,.2:4.4,.22:5.3,.26:7.3,.28:8.5,.33:11.6,.35:12.9},vc=n=>ey[Math.round(n*100)/100]??95*Math.pow(n,1.9),_c=[{d:.14,level:1},{d:.18,level:1},{d:.22,level:1},{d:.28,level:3},{d:.35,level:4}],yc=[{g:1,level:1},{g:2,level:1},{g:4,level:1},{g:8,level:4}],Pr=[{n:16,size:1,level:1},{n:12,size:2,level:1},{n:8,size:3,level:1},{n:4,size:4,level:2}],os={aucun:{id:"aucun",name:"Aucun",level:1},fluoro:{id:"fluoro",name:"Fluoro fin",level:1},acier:{id:"acier",name:"Acier",level:2,kg:9}},Ir=[{n:1,g:3,level:2},{n:2,g:6,level:2},{n:3,g:10,level:3}],vu=[{g:6,level:3},{g:12,level:3}],Bo=[{g:10,level:3},{g:20,level:3},{g:40,level:5}],_u={flotteur:{id:"flotteur",name:"Flotteur",level:1},leurre:{id:"leurre",name:"Cuill\xE8re",level:2},bombette:{id:"bombette",name:"Bombette + mouche",level:3},fond:{id:"fond",name:"Au fond",level:3}},up={ver:.5,asticot:.3,mais:.4,bouillette:2.5,alevin:3},Cr={flotteur:["ver","asticot","mais","alevin"],fond:["ver","asticot","mais","bouillette"]},ty={ver:1,asticot:2,alevin:2,mais:3,bouillette:5},Ps={ver:"Ver",asticot:"Asticots",mais:"Ma\xEFs",bouillette:"Bouillette",alevin:"Vif"},Zt=n=>(Math.round(n*10)/10).toFixed(1).replace(".",","),ai=n=>n.toFixed(2).replace(".",",")+" mm",Fn=n=>(n>=10?Math.round(n):Zt(n))+" g",mi=n=>Zt(n)+" kg";function Vt(n,e,t,i){switch(n){case"rod":return t>=rs[e].level;case"reel":return t>=ss[e].level;case"line":return t>=(_c.find(s=>s.d===e)||{level:99}).level;case"float":return t>=(yc.find(s=>s.g===e)||{level:99}).level;case"hook":return t>=(Pr.find(s=>s.n===e)||{level:99}).level;case"leader":return t>=os[e].level;case"mode":return e==="flotteur"||e==="leurre"&&(i||t>=2)||e==="bombette"&&t>=3||e==="fond"&&t>=3;case"spoon":return e===1&&i||t>=(Ir.find(s=>s.n===e)||{level:99}).level;case"bombette":return t>=3;case"plomb":return t>=(Bo.find(s=>s.g===e)||{level:99}).level;case"bait":return t>=(ty[e]??99);default:return!1}}function zo(n,e){let t=[];for(let i of Object.values(rs))Vt("rod",i.id,n,e)&&t.push(i.name);for(let i of Object.values(ss))Vt("reel",i.id,n,e)&&t.push(i.name);for(let i of _c)Vt("line",i.d,n,e)&&t.push("Fil "+ai(i.d));for(let i of yc)Vt("float",i.g,n,e)&&t.push("Flotteur "+i.g+" g");for(let i of Pr)Vt("hook",i.n,n,e)&&t.push("Hame\xE7on n\xB0"+i.n);Vt("leader","acier",n,e)&&t.push("Bas de ligne acier");for(let i of Ir)Vt("spoon",i.n,n,e)&&t.push("Cuill\xE8re n\xB0"+i.n);Vt("mode","bombette",n,e)&&t.push("Bombette et mouche"),Vt("mode","fond",n,e)&&t.push("P\xEAche au fond");for(let i of Bo)Vt("plomb",i.g,n,e)&&t.push("Plomb de fond "+i.g+" g");return Vt("bait","alevin",n,e)&&t.push("Alevins (vifs)"),Vt("bait","asticot",n,e)&&t.push("Asticots"),Vt("bait","mais",n,e)&&t.push("Ma\xEFs"),Vt("bait","bouillette",n,e)&&t.push("Bouillettes"),t}var ji={rod:"bambou",reel:"r2500",line:.18,mode:"flotteur",float:2,lead:1.8,depth:3,leader:"fluoro",hook:12,bait:"ver",spoon:1,bombette:12,plomb:20,drag:.9},bc=[{id:"gardon",name:"Gardon au ver",desc:"Flotteur l\xE9ger, fil fin, petit hame\xE7on, app\xE2t pr\xE8s du fond."},{id:"perche",name:"Perche au ver",desc:"Le montage du d\xE9butant : flotteur 2 g bien plomb\xE9, hame\xE7on n\xB012."},{id:"cuillere",name:"Cuill\xE8re",desc:"Leurre \xE0 lancer et \xE0 ramener : perches, truites, brochets."},{id:"vif",name:"Brochet au vif",desc:"Alevin vivant sous un gros flotteur, bas de ligne acier."},{id:"mouche",name:"Truite \xE0 la mouche",desc:"Bombette pour le poids, mouche au bout d'un long bas de ligne."},{id:"carpe",name:"Carpe au fond",desc:"Plomb pos\xE9 au fond, ma\xEFs ou bouillette, fil solide : surveille le scion, la nuit surtout."},{id:"chevesne",name:"Chevesne \xE0 l'asticot",desc:"Flotteur l\xE9ger, fil fin, asticots juste sous la surface."}];function Ho(n,e,t){let i=(c,h)=>Vt(c,h,e,t),s=c=>c.find(h=>i("rod",h))||"bambou",r=c=>c.find(h=>i("reel",h))||"r2500",o=(c,h)=>c.find(u=>i("line",u)&&(!h||ss[h].k/(u*u)>=100))||.18,a={...ji};if(n==="gardon")Object.assign(a,{rod:"bambou",reel:r(["r1000","r2500"]),line:.14,mode:"flotteur",float:1,lead:.9,depth:4,leader:"fluoro",hook:16,bait:"ver"});else if(n==="perche")Object.assign(a,{rod:"bambou",reel:"r2500",line:.18,mode:"flotteur",float:2,lead:1.8,depth:3,leader:"fluoro",hook:12,bait:"ver"});else if(n==="cuillere"){if(!i("mode","leurre"))return null;let c=s(["lancer","bambou"]);Object.assign(a,{rod:c,reel:"r2500",line:.18,mode:"leurre",spoon:i("spoon",2)&&c==="lancer"?2:1,leader:i("leader","acier")?"acier":"aucun"})}else if(n==="vif"){if(!i("bait","alevin"))return null;let c=s(["carbone","lancer","bambou"]),h=i("float",8)&&c==="carbone"?8:4,u=r(["r4000","r2500"]);Object.assign(a,{rod:c,reel:u,line:o([.28,.22],u),mode:"flotteur",float:h,lead:h*.9,depth:2.5,leader:"acier",hook:4,bait:"alevin"})}else if(n==="mouche"){if(!i("mode","bombette"))return null;Object.assign(a,{rod:s(["lancer","bambou"]),reel:"r2500",line:.18,mode:"bombette",bombette:12,leader:"fluoro"})}else if(n==="carpe"){if(!i("mode","fond"))return null;let c=s(["feeder","carbone","lancer"]),h=r(["r6000","r4000","r2500"]);Object.assign(a,{rod:c,reel:h,line:o([.35,.28,.22],h),mode:"fond",plomb:i("plomb",40)&&c!=="lancer"?40:20,leader:"fluoro",hook:8,bait:i("bait","bouillette")?"bouillette":"mais"}),a.bait==="bouillette"&&i("hook",4)&&(a.hook=4)}else if(n==="chevesne"){if(!i("bait","asticot"))return null;Object.assign(a,{rod:"bambou",reel:r(["r1000","r2500"]),line:.14,mode:"flotteur",float:1,lead:.9,depth:.8,leader:"fluoro",hook:16,bait:"asticot"})}else return null;a.rod==="bambou"&&a.mode==="bombette"&&(a.bombette=6);let l=Lr(a);return a.drag=Math.round(l.strength*.32*10)/10,a}function Is(n,e,t){let i={...ji,...n||{}},s=(r,o)=>Vt(r,o,e,t);return(!rs[i.rod]||!s("rod",i.rod))&&(i.rod="bambou"),(!ss[i.reel]||!s("reel",i.reel))&&(i.reel="r2500"),s("line",i.line)||(i.line=.18),(!_u[i.mode]||!s("mode",i.mode))&&(i.mode="flotteur"),s("float",i.float)||(i.float=2),s("hook",i.hook)||(i.hook=12),(!os[i.leader]||!s("leader",i.leader))&&(i.leader="fluoro"),s("spoon",i.spoon)||(i.spoon=1),(!s("bombette",i.bombette)||!vu.some(r=>r.g===i.bombette))&&(i.bombette=12),(!Bo.some(r=>r.g===i.plomb)||!s("plomb",i.plomb))&&(i.plomb=20),s("bait",i.bait)||(i.bait="ver"),i.mode==="fond"&&!Cr.fond.includes(i.bait)&&(i.bait="ver"),i.mode==="flotteur"&&!Cr.flotteur.includes(i.bait)&&(i.bait=s("bait","mais")?"mais":"ver"),i.lead=Math.max(0,Math.min(12,+i.lead||0)),i.depth=Math.max(.3,Math.min(8,+i.depth||3)),i.drag=Math.max(.2,Math.min(ss[i.reel].maxDrag,+i.drag||1)),i}function yu(n){return n.mode==="leurre"?"cuillere":n.mode==="bombette"?"mouche":n.bait}function dp(n){return n.mode==="leurre"?`Cuill\xE8re n\xB0${n.spoon} \xB7 ${ai(n.line)}`:n.mode==="bombette"?`Bombette ${n.bombette} g \xB7 mouche \xB7 ${ai(n.line)}`:n.mode==="fond"?`Fond ${n.plomb} g \xB7 ${Ps[n.bait].toLowerCase()} \xB7 ${ai(n.line)}`:`Flotteur ${n.float} g \xB7 ${Ps[n.bait].toLowerCase()} \xB7 ${ai(n.line)}`}function Lr(n,e={}){let t=rs[n.rod],i=ss[n.reel],s=n.mode,r=yu(n),o=s==="flotteur",a=s==="fond",l=Q_[n.rod]??1,c=vc(n.line),h=n.leader==="fluoro"?Math.max(.12,Math.round((n.line-.02)*100)/100):n.line,u=n.leader==="acier"?os.acier.kg:vc(h),d=Math.min(c,u),f=u<c?"leader":"line",p;o?p=n.float+n.lead+up[n.bait]:a?p=n.plomb+up[n.bait]:s==="leurre"?p=Ir.find(D=>D.n===n.spoon).g:p=n.bombette+.2;let[_,m]=t.cw,g=1;p<_?g=.4+.6*p/_:p>m&&(g=Math.max(.55,1-(p/m-1)*.9));let y=p>m*1.2,w=1.12-(n.line-.14)*1.4,v=.85+.25*Math.min(1,Math.max(0,(p-_)/(m-_))),S=t.cast*g*w*v,b=null;if(o){let D=n.lead/n.float,F=D>1.04?"coule":D>=.85?"parfait":D>=.6?"moyen":"sous";b={ratio:D,state:F,sens:{parfait:1,moyen:.6,sous:.3,coule:0}[F],window:{parfait:1.15,moyen:.9,sous:.65,coule:.5}[F],nibble:{parfait:1.25,moyen:.7,sous:.3,coule:0}[F]}}let x=n.drag/d,M=Math.max(.35,Math.min(1.3,.3+1.45*x)),L=Math.round(i.k/(n.line*n.line)),R=1.18-(n.line-.14)*1.6;n.leader==="fluoro"&&(R+=.08),n.leader==="acier"&&(R-=.3),o&&n.float>2&&(R-=.03*(n.float-2));let I=o||a?Pr.find(D=>D.n===n.hook).size:null,U=n.leader==="acier",B={rig:n,rod:t,reel:i,mode:s,bait:r,float:o,fond:a,tipSens:l,mainKg:c,leaderD:h,leaderKg:u,strength:d,weakest:f,castW:p,castFactor:g,castDist:S,overload:y,balance:b,dragRatio:x,slip:M,capacity:L,discretion:R,hookSize:I,steel:U,checks:[]};return B.scores={dist:Math.min(1,(S+4)/44),solid:Math.min(1,d/13),discret:Math.max(0,Math.min(1,(R-.6)/.7)),sens:o?b.sens:a?Math.min(1,l/1.8):null},B.checks=iy(B,e),B.ok=!B.checks.some(D=>D.lvl==="bad"),B}function fp(n,e,t){let i=1;if(i*=Math.max(.25,Math.min(1.4,1+(n.discretion-1)*(e.shy??.5)*1.6)),n.float||n.fond){let[s,r]=e.hook||[1,4];n.hookSize>r&&(i*=Math.pow(.3,n.hookSize-r)),(n.bait==="alevin"||n.bait==="bouillette")&&n.hookSize<3&&(i*=.5);let o=Math.max(.3,t),a=n.fond?1:Math.min(n.rig.depth,o)/o,l=e.layer??.5;i*=Math.max(.12,Math.exp(-Math.pow((a-l)/.38,2))),n.float&&n.balance.state==="sous"&&(i*=.8)}else if(n.mode==="leurre"){let s={brochet:[.6,1,1.5],perche:[1.2,1,.75],truite:[1.1,1,.8],gardon:[1.3,1,.5]}[e.id];s&&(i*=s[n.rig.spoon-1])}return i}function pp(n,e){if(!n.float&&!n.fond)return 0;let t=(e.hook||[1,4])[0];return n.hookSize<t?.07*(t-n.hookSize):0}function iy(n,e){let t=[],i=n.rig,s=n.rod,r=(u,d,f,p)=>t.push({lvl:u,title:d,text:f,key:p}),o=`${s.cw[0]} \xE0 ${s.cw[1]} g`;if(n.castW<s.cw[0]?r("warn","Trop l\xE9ger pour la canne",`Ton montage p\xE8se ${Fn(n.castW)} et ta canne lance de ${o} : elle ne se charge pas, tu lanceras court. Prends plus lourd, ou une canne plus l\xE9g\xE8re.`,"rod"):n.overload?r("bad","Trop lourd pour la canne",`${Fn(n.castW)} pour une canne de ${o} : au lancer, le montage risque de casser et de partir. All\xE8ge-le ou prends une canne plus puissante.`,"rod"):n.castW>s.cw[1]?r("warn","Un peu lourd pour la canne",`${Fn(n.castW)} pour une canne de ${o} : \xE7a passe, mais tu lances moins bien.`,"rod"):r("ok","Poids \xE0 lancer",`${Fn(n.castW)}, dans la puissance de ta canne (${o}) : elle se plie bien et lance loin.`,"rod"),n.float){let u=n.balance,d=Zt(i.float*.85),f=Zt(i.float);u.state==="parfait"?r("ok","Flotteur bien \xE9quilibr\xE9",`${Fn(i.lead)} de plomb pour un flotteur de ${i.float} g : seule l'antenne d\xE9passe. Le poisson ne sent rien et la moindre touche se voit.`,"lead"):u.state==="moyen"?r("warn","Flotteur un peu l\xE9ger",`Il d\xE9passe trop de l'eau : ajoute du plomb. Vise 85 \xE0 100 % de sa portance, soit ${d} \xE0 ${f} g.`,"lead"):u.state==="sous"?r("warn","Pas assez plomb\xE9",`Avec ${Fn(i.lead)}, le flotteur se couche : les touches se voient mal et le poisson sent la r\xE9sistance. Vise ${d} \xE0 ${f} g.`,"lead"):r("bad","Trop plomb\xE9 : il coule !",`${Fn(i.lead)} de plomb pour un flotteur de ${i.float} g : il va couler. Enl\xE8ve du plomb, vise ${d} \xE0 ${f} g.`,"lead"),i.bait==="alevin"&&i.float<4&&r("bad","Flotteur trop petit pour un vif","Un alevin vivant tire sur le flotteur et l'entra\xEEne sous l'eau. Il faut au moins 4 g.","float")}let a=Math.round(n.dragRatio*100),l=Zt(n.strength/3),c=n.weakest==="leader"?`ton bas de ligne (${mi(n.strength)}), le maillon le plus faible`:`ton fil (${mi(n.strength)})`;n.dragRatio>.45?r(n.dragRatio>.6?"bad":"warn","Frein trop serr\xE9",`Frein \xE0 ${mi(i.drag)}, ${a} % de ${c} : sur un d\xE9part, le fil cassera avant que le frein glisse. R\xE8gle-le vers ${l} kg (un tiers).`,"drag"):n.dragRatio<.18?r("warn","Frein trop desserr\xE9",`Frein \xE0 ${mi(i.drag)} seulement : le poisson prendra du fil sans arr\xEAt et tu ne le ram\xE8neras pas. R\xE8gle-le vers ${l} kg (un tiers de ${c}).`,"drag"):r("ok","Frein bien r\xE9gl\xE9",`${mi(i.drag)}, environ un tiers de ${c} : le fil glisse avant de casser.`,"drag"),i.drag>s.maxDrag+.05&&r("warn","Frein trop fort pour la canne",`Ta canne supporte environ ${mi(s.maxDrag)} de frein : au-del\xE0, elle peut casser sur un gros poisson.`,"drag"),n.capacity<100?r("warn","Peu de fil sur la bobine",`Ton ${n.reel.name.toLowerCase()} ne contient que ${n.capacity} m de ${ai(i.line)} : un gros poisson peut vider la bobine. Prends un moulinet plus gros ou un fil plus fin.`,"reel"):r("ok","Fil sur la bobine",`Ton ${n.reel.name.toLowerCase()} contient environ ${n.capacity} m de ${ai(i.line)} : assez pour les longs d\xE9parts.`,"reel");let h=n.bait==="alevin"||n.mode==="leurre";if(i.leader==="acier"?h?r("ok","Bas de ligne acier","Les dents du brochet ne peuvent pas le couper. Les poissons m\xE9fiants le voient un peu, mais pour les carnassiers c'est le bon choix.","leader"):r("warn","Acier inutile ici","Le bas de ligne acier sert contre les dents du brochet. Avec un ver ou une mouche, les poissons m\xE9fiants le voient et mordent moins.","leader"):(h&&r("warn","Pas de bas de ligne acier","Si un brochet attaque, il peut couper ton fil avec ses dents. Un bas de ligne acier r\xE8gle le probl\xE8me.","leader"),i.leader==="fluoro"?r("ok","Bas de ligne fin",`Un fluoro de ${ai(n.leaderD)}, plus fin que le corps de ligne : plus discret, et si tu accroches au fond tu ne perds que lui.`,"leader"):h||r("warn","Sans bas de ligne","\xC7a marche, mais un bas de ligne un peu plus fin que le corps de ligne rend ton montage plus discret et prot\xE8ge ton fil.","leader")),n.float||n.fond){let u=i.hook,d=n.hookSize;i.bait==="ver"?d>=4?r("warn","Hame\xE7on trop gros pour un ver",`Le n\xB0${u} est fait pour les vifs : gardons et perches n'arriveront pas \xE0 le prendre. Un n\xB012 ou n\xB016 ira mieux.`,"hook"):r("ok","Hame\xE7on",`N\xB0${u} avec un ver : ${u>=16?"id\xE9al pour les gardons":u>=12?"parfait pour perches et gardons":"pour les belles perches, truites et tanches"}. Plus le num\xE9ro est grand, plus l'hame\xE7on est petit.`,"hook"):i.bait==="asticot"?d>=3?r("warn","Hame\xE7on trop gros pour des asticots",`Les asticots sont petits : sur un n\xB0${u}, ils meurent et les poissons voient le fer. Prends un n\xB016 ou un n\xB012.`,"hook"):r("ok","Hame\xE7on",`N\xB0${u} avec deux ou trois asticots piqu\xE9s par la t\xEAte : gardons, chevesnes et truites adorent.`,"hook"):i.bait==="mais"?d<=1?r("warn","Hame\xE7on trop petit pour le ma\xEFs","Un grain de ma\xEFs cache la pointe d'un n\xB016 : le poisson se pique mal. Prends un n\xB012 ou un n\xB08.","hook"):r("ok","Hame\xE7on",`N\xB0${u} avec deux grains de ma\xEFs : carpes, tanches et gros gardons en raffolent.`,"hook"):i.bait==="bouillette"?(d<3?r("warn","Hame\xE7on trop petit pour une bouillette","Une bouillette, c'est gros : il faut un n\xB08 ou un n\xB04 pour bien piquer une carpe.","hook"):r("ok","Hame\xE7on",`N\xB0${u} avec la bouillette mont\xE9e sur un \xAB cheveu \xBB : l'hame\xE7on reste libre et se plante tout seul quand la carpe part.`,"hook"),i.line<.26&&r("warn","Fil fin pour la carpe","Une carpe peut d\xE9passer 10 kg et partir tr\xE8s loin : prends au moins du 0,28 mm et un gros moulinet.","line")):(d<3?r("warn","Hame\xE7on trop petit pour un vif",`Le n\xB0${u} tient mal l'alevin et pique mal un brochet. Prends un n\xB04.`,"hook"):r("ok","Hame\xE7on",`N\xB0${u} pour un vif : il tient l'alevin et pique bien dans la gueule d'un brochet.`,"hook"),e.vifs!==void 0&&e.vifs<=0&&r("bad","Seau \xE0 vifs vide","Garde des petits gardons ou de petites perches (moins de 200 g) : ils deviennent des alevins pour p\xEAcher au vif.","bait"),i.line<.22&&r("warn","Fil fin pour le brochet","Pour le brochet, prends au moins du 0,22 mm.","line")),n.float?r("info","Profondeur",`Ton app\xE2t p\xEAche \xE0 ${Zt(i.depth)} m sous le flotteur. Au bout du ponton, le fond est vers 4 \xE0 7 m. Apr\xE8s chaque lancer, la profondeur du fond s'affiche : r\xE8gle-toi dessus.`,"depth"):(r("info","P\xEAche au fond",`Le plomb de ${i.plomb} g pose l'app\xE2t sur le fond. Apr\xE8s le lancer, la ligne se tend : surveille le scion, le bout de la canne. De petites tapes : le poisson go\xFBte. S'il se plie franchement : ferre !`,"plomb"),n.tipSens<1?r("warn","Scion peu sensible","Ta canne est raide : les touches se verront \xE0 peine sur le scion. La canne feeder a un scion fin et fluo fait pour \xE7a.","rod"):n.tipSens>=1.5&&r("ok","Scion sensible","Le scion fluo de la feeder plie \xE0 la moindre touche : tu verras m\xEAme les poissons m\xE9fiants.","rod"))}else n.mode==="leurre"?r("info","Cuill\xE8re","Lance, puis mouline doucement : la palette tourne et brille. Plus tu moulines lentement, plus elle descend.","spoon"):r("info","Bombette","La bombette est une petite bulle remplie d'eau : elle donne le poids pour lancer la mouche, qui reste l\xE9g\xE8re et flotte au bout du bas de ligne.","bombette");return t}var Mc=class{constructor(e,t,i,s=Math.random,r={}){this.sp=e.sp,this.kg=e.kg,this.rod=t,this.slip=t.slip??.9,this.rand=s,this.opts=r,this.cutAt=r.cut&&!r.forgiving?1.2+s()*5:1/0,this.D=i,this.stam=1,this.tension=.25,this.over=0,this.slack=0,this.mode="rush",this.modeT=.9+s()*.6,this.side=0,this.sideTarget=s()<.5?-1:1,this.sideT=1.5,this.jumpT=0,this.stress=0,this.jumpRisk=!1,this.jumps=0,this.result=null,this.reason="",this.counter=0,this.slipping=!1,this.t=0,this.ratio=Math.min(2.6,this.kg/t.line),this.endurance=(.35+this.sp.fight*.9)*(.55+.6*Math.pow(this.kg,.75)),this.events=[]}_next(){let e=this.rand(),t=this.sp;if(this.mode!=="calm"){this.mode="calm",this.modeT=1.4+this.rand()*2.2;return}let i=.3+.5*this.stam*t.fight,s=t.fight>.5?.22:.06;e<i?(this.mode="rush",this.modeT=(.8+this.rand()*1.6)*(.5+.5*this.stam),this.sideTarget=this.rand()<.5?-1:1,this.sideT=1+this.rand()*1.5):e<i+s&&this.D>6?(this.mode="charge",this.modeT=.8+this.rand()*.8):(this.mode="calm",this.modeT=1.2+this.rand()*2)}forceRush(e){this.mode="rush",this.modeT=2.2,e&&(this.sideTarget=e,this.sideT=2.5)}step(e,t){if(this.result)return;this.events.length=0;let i=this.sp,s=this.rod,r=this.stam;if(this.t+=e,this.modeT-=e,this.modeT<=0&&this._next(),this.sideT-=e,this.sideT<=0){let _=this.rand();this.sideTarget=_<.42?-1:_<.84?1:0,this.sideT=1.6+this.rand()*2.4}this.side+=(this.sideTarget-this.side)*(1-Math.exp(-e*1.8));let o=Math.max(-1,Math.min(1,t.lean||0));this.counter=Math.max(-1,Math.min(1,-o*this.side));let a=!!t.reel,l,c;this.mode==="rush"?(l=(1.1+2.2*i.fight*Math.min(1,this.ratio+.35))*(.35+.65*r)*(1+.35*Math.max(0,this.ratio-1)),c=(.5+.55*this.ratio)*(.45+.55*r)*(.75+.25*i.fight)):this.mode==="charge"?(l=-(1.3+.9*i.fight),c=0):(l=.3*r,c=(.1+.28*this.ratio)*(.5+.5*r)),c*=1-.32*this.counter,this.jumpT>0&&(c*=.6);let h=a?s.reel:0;(this.mode==="charge"||this.slack>0)&&(this.slack=Math.max(0,this.slack+(-l-h)*e),this.D=Math.max(.5,this.D+l*e+(this.slack>0?0:-h*e))),this.slack<.02&&(this.slack=0);let u=this.slack>0,d;if(u)d=0;else if(d=c+(a?.16+.55*c:0),this.mode!=="charge"){let _=a?h*(1-.8*Math.min(1,c/.95)):0;this.D+=(l*(this.mode==="rush"?1:.4)-_)*e}d+=Math.sin(this.t*7.3)*.025+Math.sin(this.t*2.1)*.03,this.tension+=(d-this.tension)*(1-Math.exp(-e*7)),this.slipping=!1;let f=this.slip;if(this.tension>f&&(this.slipping=!0,this.D+=(this.tension-f)*10*e,this.tension=Math.min(this.tension,f+(a?.3:.04))),this.tension=Math.max(0,this.tension),this.tension>1?this.over+=e:this.over=Math.max(0,this.over-e*.6),this.over>.55)if(this.opts.forgiving)this.over=.3,this.tension=.85,this.events.push("nearbreak");else return this._end("break","La ligne a cass\xE9 ! La tension est rest\xE9e trop longtemps dans le rouge.");if(this.D>s.spool)if(this.opts.forgiving)this.D=s.spool-4,this.mode==="rush"&&(this.mode="calm");else return this._end("spool","Le poisson a vid\xE9 ta bobine\u2026 La ligne a cass\xE9.");if(this.slack>2.6)if(this.opts.forgiving)this.slack=1.2,this.events.push("nearslack");else return this._end("unhook","Fil mou : le poisson s'est d\xE9croch\xE9. Mouline quand il revient vers toi !");if(this.t>this.cutAt)return this._end("cut","Le brochet a coup\xE9 ton fil avec ses dents ! Mets un bas de ligne en acier dans l'atelier.");if(this.opts.unhookRisk&&!this.opts.forgiving&&this.mode==="rush"&&this.rand()<this.opts.unhookRisk*e)return this._end("unhook","Il s'est d\xE9croch\xE9 : ton hame\xE7on \xE9tait trop petit pour sa bouche. Prends un num\xE9ro plus petit (hame\xE7on plus gros).");if(Math.abs(this.side)>.45&&this.counter<.3&&i.fight>.5&&this.mode!=="charge"?this.stress+=e*Math.abs(this.side)*(.7-this.counter*.8)*(.5+.5*r):this.stress=Math.max(0,this.stress-e*.8),this.stress>3.2)if(this.opts.forgiving)this.stress=2,this.events.push("nearsnag");else return this._end("snag","Il s'est r\xE9fugi\xE9 dans les herbes et la ligne a cass\xE9. Penche la canne du c\xF4t\xE9 oppos\xE9 au poisson !");if(this.jumpT>0){if(this.jumpT-=e,a&&this.tension>.6&&(this.jumpRisk=!0),this.jumpT<=0&&(this.events.push("splash"),this.jumpRisk&&this.rand()<.5&&!this.opts.forgiving))return this._end("unhook","Il a saut\xE9 et s'est d\xE9croch\xE9 ! Pendant un saut, arr\xEAte de mouliner.")}else this.mode==="rush"&&r>.25&&this.jumps<3&&this.D>5&&this.rand()<i.jump*e*.7&&(this.jumpT=1,this.jumpRisk=!1,this.jumps++,this.events.push("jump"));let p=(.02+.13*this.tension+.14*Math.max(0,this.counter)+(this.mode==="rush"?.03:0))/this.endurance;if(this.stam=Math.max(this.opts.minStam||0,this.stam-p*e),this.opts.noLand&&(this.D<8&&this.mode!=="rush"&&this.forceRush(),this.D=Math.max(this.D,4.5)),this.D<2.3)return this._end("landed","")}_end(e,t){this.result=e,this.reason=t,e!=="landed"&&(this.tension=0)}};var Dr=14,as=128,Ls=2048,gp=n=>Math.sqrt(Math.max(0,n));function Vo(n,e){let t=(Math.imul(n|0,668265261)^Math.imul(e|0,374761393))>>>0;return t=Math.imul(t^t>>>15,2246822507)>>>0,t=Math.imul(t^t>>>13,3266489909)>>>0,((t^t>>>16)>>>0)/4294967296}function yi(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Vo(t,i),c=Vo(t+1,i),h=Vo(t,i+1),u=Vo(t+1,i+1);return l+(c-l)*o+(h-l)*a+(l-c-h+u)*o*a}var Sc=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],Fs=(n,e,t)=>Math.max(e,Math.min(t,n)),wc={cork:{proc:"cork"},eva:{proc:"eva",c:"#1c1d1d"},evaGrey:{proc:"eva",c:"#3b3d3c"},rubber:{proc:"eva",c:"#121212"},composite:{proc:"composite"},brass:{c:"#b8913f",r:.3,m:1},gold:{c:"#caa24c",r:.26,m:1},gun:{c:"#55595e",r:.3,m:1},silver:{c:"#c8cacc",r:.2,m:1},blue:{c:"#2d62b0",r:.28,m:1},green:{c:"#2f6b4a",r:.3,m:1},graphite:{proc:"graphite",c:"#141516"}},at=(n,e,t,i,s=i,r={})=>({s0:n,s1:e,mat:t,r0:i,r1:s,...r}),ny={bambou:{L:2.6,reelS:.085,b0:.165,butt:.0098,tipR:.0027,zones:[at(0,.006,"brass",.004,.0136,{round:1}),at(.006,.058,"cork",.0136,.0138,{bulge:5e-4}),at(.058,.064,"brass",.0143,.0143,{chamfer:1}),at(.064,.106,"cork",.0137,.0135),at(.106,.112,"brass",.0141,.0141,{chamfer:1}),at(.112,.155,"cork",.0134,.0121,{bulge:8e-4}),at(.155,.165,"brass",.0111,.0101)],blank:"bambou",wrap:"#8e1d14",trim:"#d9b45a",ferrules:[.5],nodes:.24,guides:{n:7,R0:.0085,R1:.0026,frame:"#cfd1d3",fm:1,fr:.16,insert:"#6e4524",ir:.08,im:0},label:{text:"BAMBOU REFENDU",sub:"3 m \xB7 2-12 g",color:"#e9cf8a",metal:1}},lancer:{L:2.2,reelS:.105,b0:.17,butt:.0082,tipR:.0022,zones:[at(0,.008,"rubber",.004,.0128,{round:1}),at(.008,.075,"eva",.0128,.0116,{bulge:6e-4}),at(.075,.08,"blue",.0119,.0119,{chamfer:1}),at(.08,.092,"blue",.0123,.0121,{chamfer:1}),at(.092,.118,"graphite",.0104),at(.118,.131,"blue",.0124,.0124,{knurl:5}),at(.131,.165,"eva",.0118,.0097),at(.165,.17,"blue",.0097,.0086)],blank:"bleu",wrap:"#eef0f0",trim:"#101418",guides:{n:7,R0:.0095,R1:.0024,frame:"#1b1d20",fm:.8,fr:.28,insert:"#45484d",ir:.12,im:.3},label:{text:"LANCER",sub:"2,4 m \xB7 5-25 g",color:"#f2f4f5",metal:0}},carbone:{L:2.9,reelS:.112,b0:.18,butt:.0086,tipR:.0021,zones:[at(0,.007,"rubber",.004,.0138,{round:1}),at(.007,.014,"composite",.0138,.0138),at(.014,.08,"cork",.0138,.0125,{bulge:6e-4}),at(.08,.085,"composite",.0123),at(.085,.095,"gun",.0125,.0124,{chamfer:1}),at(.095,.111,"gun",.0108),at(.111,.113,"gold",.0111),at(.113,.128,"gun",.0108),at(.128,.141,"gun",.0127,.0127,{knurl:6}),at(.141,.144,"gold",.0118),at(.144,.175,"cork",.0118,.0095),at(.175,.18,"gold",.0095,.0088)],blank:"carbone",wrap:"#121314",trim:"#d4ac4e",trimMetal:.8,deco:!0,guides:{n:8,R0:.0115,R1:.0024,frame:"#5b5f64",fm:1,fr:.24,insert:"#2e3034",ir:.1,im:.35},label:{text:"CARBONE HM",sub:"3,6 m \xB7 10-40 g",color:"#e2bd62",metal:1}},feeder:{L:2.9,reelS:.125,b0:.19,butt:.0088,tipR:.0028,quiver:.86,quiverR:.0017,zones:[at(0,.007,"rubber",.004,.0126,{round:1}),at(.007,.1,"evaGrey",.0126,.0122,{bulge:4e-4}),at(.1,.11,"silver",.0124,.0123,{chamfer:1}),at(.11,.142,"graphite",.0106),at(.142,.153,"silver",.0125,.0125,{knurl:5}),at(.153,.185,"evaGrey",.0117,.0096),at(.185,.19,"silver",.0096,.009)],blank:"feeder",wrap:"#173a28",trim:"#c9cbcd",trimMetal:.7,guides:{n:11,R0:.0105,R1:.0022,frame:"#cfd1d3",fm:1,fr:.16,insert:"#aeb2b5",ir:.12,im:0},label:{text:"FEEDER",sub:"3,6 m \xB7 15-60 g",color:"#d8dadc",metal:1}}};function sy(n,e){let t=Fs((e-n.b0)/(1-n.b0),0,1),i=n.tipR+(n.butt-n.tipR)*Math.pow(1-t,.85);if(n.quiver&&e>n.quiver){let s=Fs((e-n.quiver)/.012,0,1);i=i*(1-s)+(n.quiverR+(i-n.quiverR)*.25)*s}return i}function xp(n){let e=ny[n],t=e.L,i=e.guides,s=[];for(let v=1;v<=i.n;v++){let S=v/(i.n+1),b=e.b0+(1-e.b0)*(1-Math.pow(1-S,e.quiver?1.25:1.5)),x=i.R0*Math.pow(i.R1/i.R0,(v-1)/Math.max(1,i.n-1));s.push({s:b,R:x})}let r=s.map(v=>({s0:v.s-2.4*v.R/t,s1:v.s+2.4*v.R/t}));r.push({s0:.994,s1:1}),e.deco&&r.push({s0:e.b0+.004,s1:e.b0+.013,deco:!0}),r.push({s0:e.b0+.085,s1:e.b0+.089});let o=(e.ferrules||[]).map(v=>({s0:v-.018/t*2,s1:v})),a=[];if(e.nodes)for(let v=e.b0*t+.13;v<t-.08;v+=e.nodes*(.85+.3*Vo(Math.round(v*1e3),7)))a.push(v/t);let l=v=>e.zones.find(S=>v>=S.s0&&v<S.s1),c=v=>r.find(S=>v>=S.s0&&v<=S.s1),h=v=>o.find(S=>v>=S.s0&&v<=S.s1),u=v=>a.reduce((S,b)=>Math.min(S,Math.abs(v-b)*t),9);function d(v){if(v>=1)return 0;let S=l(v);if(S){let x=(v-S.s0)/(S.s1-S.s0),M=S.r0+(S.r1-S.r0)*x;return S.round&&(M=S.r0+(S.r1-S.r0)*Math.sqrt(1-Math.pow(1-x,2))),S.bulge&&(M+=S.bulge*Math.sin(Math.PI*x)),S.chamfer&&(M-=6e-4*Math.max(0,1-Math.min(x,1-x)*8)),S.knurl&&(M-=45e-5*(.5+.5*Math.cos(x*Math.PI*2*S.knurl))),M}let b=sy(e,v);if(h(v)?b+=.0011:c(v)&&(b+=32e-5),e.nodes){let x=u(v);x<.006&&(b*=1+.045*(1-x/.006))}return b}let f=new Set;for(let v=0;v<e.b0;v+=.0035)f.add(+v.toFixed(5));for(let v=e.b0;v<1;v+=.0075)f.add(+v.toFixed(5));let p=12e-5,_=v=>{f.add(+Math.max(0,v-p).toFixed(6)),f.add(+Math.min(1,v+p).toFixed(6))};for(let v of e.zones){_(v.s0),_(v.s1);let S=v.knurl?v.knurl*4:v.chamfer?6:0;for(let b=1;b<S;b++)f.add(+(v.s0+(v.s1-v.s0)*b/S).toFixed(6))}for(let v of r)_(v.s0),_(v.s1);for(let v of o)_(v.s0),_(v.s1);for(let v of a)for(let S of[-.006,-.003,0,.003,.006])f.add(+(v+S/t).toFixed(6));for(let v of s)f.add(+v.s.toFixed(6));if(e.quiver)for(let v=0;v<=4;v++)f.add(+(e.quiver+.003*v).toFixed(6));f.add(0),f.add(.9985),f.add(1);let g=[...f].filter(v=>v>=0&&v<=1).sort((v,S)=>v-S).map(v=>({s:v,r:d(v)}));g[0].r=0,g[g.length-1].r=1e-4;for(let v=0;v<g.length;v++){let S=g[Math.max(0,v-1)],b=g[Math.min(g.length-1,v+1)];g[v].k=Fs((b.r-S.r)/Math.max(1e-5,(b.s-S.s)*t),-3,3)}for(let v of s)v.ri=g.findIndex(S=>Math.abs(S.s-v.s)<1e-6);let y={s:1,R:.0021,ri:g.length-1};function w(v){let S=l(v);if(S)return{kind:"zone",mat:wc[S.mat],s0:S.s0};if(v>=.9985)return{kind:"metal",mat:wc.silver};if(h(v))return{kind:"metal",mat:e.ferrules?wc.brass:wc.silver};let x=c(v);if(x){let M=.0016/t,L=v-x.s0<M||x.s1-v<M||x.deco&&Math.abs(v-(x.s0+x.s1)/2)<M*.6;return{kind:"wrap",col:L?e.trim:e.wrap,metal:L&&e.trimMetal||0}}return{kind:"blank",node:e.nodes?u(v):9}}return{id:n,d:e,L:t,rings:g,guides:s,tip:y,radiusAt:d,featureAt:w}}function ry(n,e,t,i,s,r){let o,a=.5,l=0,c=0;if(e.kind==="zone"||e.kind==="metal"){let h=e.mat;if(h.proc==="cork"){let u=yi(i*260,s*260),d=yi(i*900+13,s*900+5),f=yi(i*50+7,s*50),p=.78+.22*u+.18*(f-.5),_=((i-e.s0*n.L)/.0127%1+1)%1;if((_<.04||_>.97)&&(p*=.86),o=[198*p,152*p,99*p],d>.7){let m=Math.min(1,(d-.7)*3);o=o.map((g,y)=>g*(1-m)+[86,58,34][y]*m)}a=.8}else if(h.proc==="eva"){let u=Sc(h.c),d=.88+.24*yi(i*1400,s*1400);o=u.map(f=>f*d),a=.9}else if(h.proc==="composite")o=yi(i*650,s*650)>.62?[150,112,72]:[24,22,20],a=.85;else if(h.proc==="graphite"){let u=.9+.2*yi(i*2500,s*300);o=Sc(h.c).map(d=>d*u),a=.42,c=.7,l=.1}else{let u=Sc(h.c),d=.93+.1*yi(i*40,s*2600);o=u.map(f=>f*d),a=h.r+.06*(yi(i*300,s*900)-.5),l=h.m}}else if(e.kind==="wrap"){let h=Sc(e.col),u=.9+.14*yi(i*3200,s*150);o=h.map(d=>d*u),a=.38,c=1,l=e.metal}else if(n.blank==="bambou"){let h=.86+.16*yi(i*8,s*1500)+.1*(yi(i*35,s*380)-.5);o=[204*h,162*h,92*h];let u=yi(i*5+3,s*55);if(u>.6){let d=Math.min(.8,(u-.6)*2.2);o=o.map((f,p)=>f*(1-d)+[112,72,34][p]*d)}e.node<.0035?o=o.map((d,f)=>d*.35+[70,44,22][f]*.65):e.node<.012&&(o=o.map(d=>d*(.82+.18*e.node/.012))),a=.45,c=.85}else if(n.blank==="bleu"){let h=yi(i*9e3,s*9e3),u=.8+.35*h;o=[30*u,74*u,146*u],l=.55,a=.22+.2*h,c=1}else if(n.blank==="carbone"){let u=Math.floor(i/.0062),d=Math.floor(s/.0062),f=i/.0062-u,p=s/.0062-d,_=(u+d&3)<2,m=Math.sin(_?Math.PI*p:Math.PI*f),g=yi(_?i*60:i*5e3,_?s*5e3:s*60),y=(_?26:15)*(.55+.45*m)*(.85+.3*g);o=[10+y,11+y,13+y*1.08],l=.25,a=_?.3:.42,c=1}else if(n.quiver&&t>n.quiver)t>.965?(o=Math.floor((t-.965)*n.L/.012)%2?[255,214,40]:[255,76,18],a=.3,c=1):t<n.quiver+.006?(o=[20,20,20],a=.4,c=1):(o=[236,236,228],a=.35,c=1);else{let h=yi(i*8e3,s*8e3),u=.85+.25*h;o=[26*u,62*u,42*u],l=.35,a=.24+.14*h,c=1}r[0]=o[0],r[1]=o[1],r[2]=o[2],r[3]=c,r[4]=a,r[5]=l}var bu=new Map;function vp(n){if(bu.has(n.id))return bu.get(n.id);let e=n.d,t=()=>{let m=document.createElement("canvas");return m.width=as,m.height=Ls,m},i=t(),s=t(),r=i.getContext("2d"),o=s.getContext("2d"),a=r.createImageData(as,Ls),l=o.createImageData(as,Ls),c=a.data,h=l.data,u=[0,0,0,0,0,0];for(let m=0;m<Ls;m++){let g=Math.pow((m+.5)/Ls,2),y=g*e.L,w=Math.max(.0025,n.radiusAt(Math.min(g,.998))),v=n.featureAt(g);for(let S=0;S<as;S++){let b=(S+.5)/as*Math.PI*2*w;ry(e,v,g,y,b,u);let x=(m*as+S)*4;c[x]=Fs(u[0],0,255),c[x+1]=Fs(u[1],0,255),c[x+2]=Fs(u[2],0,255),c[x+3]=255,h[x]=u[3]*255,h[x+1]=Fs(u[4],.03,1)*255,h[x+2]=u[5]*255,h[x+3]=255}}r.putImageData(a,0,0),o.putImageData(l,0,0);let d=e.label;if(d){let m=e.b0+.02,g=m+.04,y=Ls*.5/(Math.sqrt(g)*e.L)/1e4,w=as/(2*Math.PI*n.radiusAt(g))/1e4,v=(S,b)=>{S.save(),S.translate(.625*as,Math.sqrt(m)*Ls),S.rotate(Math.PI/2),S.scale(y,w),S.fillStyle=b,S.textBaseline="middle",S.font="bold 44px Arial, Helvetica, sans-serif",S.fillText(d.text,0,0);let x=S.measureText(d.text).width;S.font="32px Arial, Helvetica, sans-serif",S.fillText(d.sub,x+60,2),S.restore()};v(r,d.color),v(o,d.metal?"rgb(255,60,255)":"rgb(255,90,0)")}let f=new Yi(i);f.colorSpace=$t;let p=new Yi(s);for(let m of[f,p])m.flipY=!1,m.anisotropy=8,m.wrapS=nn;let _={map:f,orm:p};return bu.set(n.id,_),_}function Go(n,e,t,i=6){let s=new C().subVectors(e,n),r=s.length(),o=new Lt(t,t,r,i,1,!1);return o.applyQuaternion(new zt().setFromUnitVectors(new C(0,1,0),s.normalize())),o.translate((n.x+e.x)/2,(n.y+e.y)/2,(n.z+e.z)/2),o}function _p(){let n=(r,o,a)=>new C(r,o,a),e=new An(.88,.13,8,28);e.translate(0,-2,0);let t=[e,Go(n(0,-1.08,0),n(0,-.75,0),.12),Go(n(0,-.78,0),n(0,-.05,1.25),.1),Go(n(0,-.78,0),n(0,-.05,-1.25),.1),Go(n(0,-.02,1.2),n(0,-.02,2.1),.14,5),Go(n(0,-.02,-1.2),n(0,-.02,-2.1),.14,5)],i=Ar(t.map(r=>(r.deleteAttribute("uv"),r))),s=new An(.66,.12,8,28);return s.deleteAttribute("uv"),s.translate(0,-2,0),{frame:i,insert:s}}var mp={r1000:{sc:.84,body:"#cfc7b3",bm:.9,br:.28,rotor:"#1d1e20",accent:"#1d1e20",spool:"#d8d6cf",knob:"#1a1a1a",knobR:.8},r2500:{sc:1,body:"#2b2e33",bm:.85,br:.3,rotor:"#2b2e33",accent:"#b3261e",spool:"#bdbdb8",knob:"#5b3a20",knobR:.55},r4000:{sc:1.14,body:"#121315",bm:.6,br:.32,rotor:"#121315",accent:"#c9a14a",spool:"#c9a14a",knob:"#151515",knobR:.85},r6000:{sc:1.3,body:"#1b2a21",bm:.7,br:.3,rotor:"#141816",accent:"#9aa0a6",spool:"#2a2f2c",knob:"#151515",knobR:.85}};function Mu(n,e=36){let t=new Xn(n.map(([i,s])=>new ve(i,s)),e);return t.rotateX(-Math.PI/2),t}function Ds(n,e){let t=new mt({side:ti,...e});return t.onBeforeCompile=i=>Ht(i),t.customProgramCacheKey=()=>n,t}function oy(){let n=document.createElement("canvas");n.width=8,n.height=128;let e=n.getContext("2d");for(let i=0;i<128;i++){let s=200+40*Math.sin(i*2.1)+15*Math.random();e.fillStyle=`rgb(${s},${s},${s})`,e.fillRect(0,i,8,1)}let t=new Yi(n);return t.wrapS=t.wrapT=nn,t.repeat.set(1,1),t}function yp(n){let e=mp[n]||mp.r2500,t=Ds("reel-b",{color:e.body,metalness:e.bm,roughness:e.br}),i=Ds("reel-r",{color:e.rotor,metalness:.7,roughness:.34}),s=Ds("reel-a",{color:e.accent,metalness:1,roughness:.25}),r=Ds("reel-s",{color:e.spool,metalness:1,roughness:.22}),o=Ds("reel-c",{color:"#d9dbdd",metalness:1,roughness:.12}),a=Ds("reel-k",{color:e.knob,metalness:0,roughness:e.knobR}),l=Ds("reel-l",{color:"#8aa092",metalness:0,roughness:.42,map:oy()}),c=new Qt,h=(X,H,q=c)=>{let Q=new Ge(X,H);return q.add(Q),Q},u=-.052,d=new Mi(.0075,.0025,.05);d.translate(0,-6e-4,.004),h(d,t);let f=new Lt(.0033,.0052,.036,14);f.scale(.55,1,1),f.rotateX(-.28),f.translate(0,-.019,.007),h(f,t);let p=Mu([[0,-.037],[.008,-.036],[.015,-.032],[.019,-.025],[.021,-.015],[.0212,-.003],[.0198,.006],[.017,.0095],[.006,.0105],[0,.0105]]);p.scale(.8,1,1),p.translate(0,u,0),h(p,t);let _=new An(.0205,9e-4,6,40);_.scale(.8,1,1),_.translate(0,u,-.004),h(_,s);let m=new Lt(.0064,.0072,.006,24);m.rotateZ(Math.PI/2),m.translate(-.0185,u,.012),h(m,t);let g=new Lt(.0058,.0062,.005,24);g.rotateZ(Math.PI/2),g.translate(.0185,u,.012),h(g,s);let y=new Qt;y.position.set(0,u,-.0105),c.add(y),h(Mu([[.0055,0],[.012,6e-4],[.0192,.003],[.0213,.008],[.0219,.0158],[.0206,.0166],[.0196,.009],[.012,.006],[.0055,.006]]),i,y);let w=new An(.0216,7e-4,6,40);w.translate(0,0,-.0156),h(w,s,y);for(let X of[-1,1]){let H=new Mi(.0034,.0075,.021);H.rotateY(X*.36),H.translate(X*.0252,0,-.019),h(H,i,y)}let v=new Qt;v.position.set(0,0,-.0285),y.add(v),h(new An(.0292,.0011,6,36,Math.PI),o,v);let S=new Lt(.0024,.0024,.0056,16);S.rotateZ(Math.PI/2),S.translate(.0292,0,0),h(S,o,v);for(let X of[-1,1]){let H=new Lt(.0028,.0028,.003,14);H.rotateZ(Math.PI/2),H.translate(X*.0285,0,0),h(H,i,v)}let b=new Qt;b.position.set(0,u,-.0105),c.add(b),h(Mu([[.011,.009],[.0245,.0095],[.025,.012],[.0245,.019],[.0188,.0196],[.0188,.036],[.025,.0362],[.0257,.0378],[.0243,.0392],[.012,.0394]],48),r,b);let x=new Lt(.0226,.0226,.0162,40,1,!0);x.rotateX(Math.PI/2),x.translate(0,0,-.0279);let M=h(x,l,b),L=new Lt(.0102,.0112,.0105,48,1);L.rotateX(Math.PI/2);let R=L.attributes.position;for(let X=0;X<R.count;X++){let H=R.getX(X),q=R.getY(X);if(Math.hypot(H,q)>.009){let ge=Math.atan2(q,H),Pe=1-.07*(Math.floor(ge/(Math.PI*2)*48+48.5)%2);R.setXY(X,H*Pe,q*Pe)}}L.computeVertexNormals(),L.translate(0,0,-.0447),h(L,i,b);let I=new Lt(.0068,.0068,.0012,32);I.rotateX(Math.PI/2),I.translate(0,0,-.0502),h(I,s,b);let U=new Qt;U.position.set(-.022,u,.012),c.add(U);let B=new Lt(.0026,.0026,.008,12);B.rotateZ(Math.PI/2),B.translate(-.002,0,0),h(B,i,U);let D=new Mi(.0036,.05,.0068);D.translate(-.006,-.023,0),h(D,i,U);let F=new Lt(.0042,.0042,.006,16);F.rotateZ(Math.PI/2),F.translate(-.006,0,0),h(F,s,U);let N=new Lt(.0018,.0018,.006,10);N.rotateZ(Math.PI/2),N.translate(-.0095,-.046,0),h(N,o,U);let O=new Xn([[0,0],[.0045,8e-4],[.0072,.006],[.0076,.012],[.0064,.018],[.003,.0205],[0,.0208]].map(([X,H])=>new ve(X,H)),28);return O.rotateZ(Math.PI/2),O.translate(-.0118,-.046,0),h(O,a,U),c.scale.setScalar(e.sc),c.traverse(X=>{X.isMesh&&(X.frustumCulled=!1)}),{group:c,rotor:y,bail:v,spool:b,crank:U,lineMesh:M,rollerLocal:new C(.0292,0,0),sc:e.sc}}var Wo=56,Su=16,ay=5.2;function Nn(n,e,t){return n.onBeforeCompile=i=>Ht(i,t),n.customProgramCacheKey=()=>e,n}var Ec=class{constructor(e,t){this.camera=e,this.scene=t,this.root=new Qt,e.add(this.root),this.restPos=new C(.2,-.27,-.47),this.root.position.copy(this.restPos),this.rodMat=Nn(new co({roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.07}),"rod-v2"),this.rod=new Ge(new tt,this.rodMat),this.rod.frustumCulled=!1,this.root.add(this.rod);let i=_p();this.frameMat=Nn(new mt({color:13421772,metalness:1,roughness:.2}),"guide-f"),this.insertMat=Nn(new mt({color:5592405,metalness:0,roughness:.1}),"guide-i"),this.guideFrames=new an(i.frame,this.frameMat,Su),this.guideInserts=new an(i.insert,this.insertMat,Su);for(let w of[this.guideFrames,this.guideInserts])w.frustumCulled=!1,this.root.add(w);this.rodLinePos=new Float32Array((Su+3)*3);let s=new tt;s.setAttribute("position",new et(this.rodLinePos,3).setUsage(cn)),this.reels={},this.reel=null,this.bailT=0,this.bailOpen=!1,this.tipNod=0,this._rl=s,this._m=new qe,this._q=new zt,this._v=new C,this._w=new C,this._sc=new C;let r=new tt;this.linePos=new Float32Array(Wo*3),r.setAttribute("position",new et(this.linePos,3).setUsage(cn)),r.boundingSphere=new ri(new C,1e5),this.lineMat=new hr({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}),this.line=new ur(r,this.lineMat),this.line.frustumCulled=!1,this.line.renderOrder=0,t.add(this.line),this.rodLine=new ur(this._rl,this.lineMat),this.rodLine.frustumCulled=!1,this.root.add(this.rodLine),this.iso=new Qt;let o=new Ge(new Lt(.0021,.0021,.03,10,1),new $n({color:new Ee(.45,1.6,.4),toneMapped:!1}));o.rotation.x=Math.PI/2;let a=document.createElement("canvas");a.width=a.height=64;let l=a.getContext("2d"),c=l.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(150,255,140,0.9)"),c.addColorStop(.25,"rgba(90,255,90,0.35)"),c.addColorStop(1,"rgba(60,255,60,0)"),l.fillStyle=c,l.fillRect(0,0,64,64),this.isoGlow=new _s(new Wn({map:new Yi(a),blending:Cn,depthWrite:!1,transparent:!0,opacity:.55})),this.isoGlow.scale.setScalar(.08),this.iso.add(o,this.isoGlow),this.iso.visible=!1,this.root.add(this.iso);let h=[[0,-.11],[.0018,-.11],[.0018,-.07],[.006,-.06],[.016,-.03],[.02,0],[.017,.022],[.008,.042],[.0028,.05],[.0026,.13],[0,.135]].map(([w,v])=>new ve(w,v)),u=new Xn(h,14),d=new Float32Array(u.attributes.position.count*3);for(let w=0;w<u.attributes.position.count;w++){let v=u.attributes.position.getY(w),S=v>.05?[1,.32,.05]:v>.004?[.75,.05,.03]:v>-.07?[.92,.9,.82]:[.1,.1,.1];d.set(S,w*3)}u.setAttribute("color",new et(d,3)),this.float=new Ge(u,Nn(new mt({vertexColors:!0,roughness:.35,emissive:16734740,emissiveIntensity:0}),"float-v1")),this.float.scale.setScalar(1.5),this.floatBase={value:0},this.float.material.onBeforeCompile=w=>{Ht(w),w.uniforms.uFloatBase=this.floatBase,w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFloatBase;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= smoothstep(0.07, 0.085, vW.y - uFloatBase);`)},this.float.material.customProgramCacheKey=()=>"float-v2",t.add(this.float);let f=new Qt,p=new Ge(new Tn(1,14,8),Nn(new mt({color:14276300,roughness:.18,metalness:1}),"lure-v1"));p.scale.set(.012,.003,.022),p.position.set(.006,0,.012);let _=new Ge(new Lt(.004,.003,.03,8),Nn(new mt({color:8000784,roughness:.4,metalness:.3}),"lure-v2"));_.rotation.x=Math.PI/2,f.add(p,_),f.scale.setScalar(1.6),this.blade=p,this.lure=f,t.add(f);let m=new Qt,g=new Ge(new Tn(.006,8,6),Nn(new mt({color:3811864,roughness:.8}),"fly-v1"));g.scale.set(.7,.7,1.6);let y=new Ge(new Lt(.004,.005,.024,6),Nn(new mt({color:16184298,roughness:.9,emissive:16777215,emissiveIntensity:.25}),"fly-v2"));y.position.y=.014,m.add(g,y),m.scale.setScalar(1.7),this.fly=m,t.add(m),this.bomb=new Ge(new Tn(.018,14,10),Nn(new mt({color:15266542,roughness:.08,metalness:0,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.08}),"bomb-v1")),this.bomb.scale.set(1,.8,1.4),t.add(this.bomb),this.floatSize=1,this.bombSize=1,this.bait="ver",this.mode="flotteur",this.setBait("ver"),this.shown=0,this.pose={pitch:.55,yaw:.1,roll:-.12,lift:0},this.target={pitch:.55,yaw:.1,roll:-.12,lift:0},this.bend=0,this.bendTarget=0,this.pull=new C(0,-1,0),this.tip=new C,this.crankAngle=0,this.shake=0,this.visible=!1,this.setModel("bambou","r2500"),this.setVisible(!1)}get terminal(){return{flotteur:this.float,leurre:this.lure,bombette:this.fly}[this.mode]||null}get reflectHidden(){return[this.line]}setModel(e,t){if(e!==this.rodId){this.rodId=e;let s=this.design=xp(e),r=s.rings.length,o=Dr+1,a=new Float32Array(r*o*3),l=new Float32Array(r*o*3),c=new Float32Array(r*o*2);for(let m=0;m<r;m++)for(let g=0;g<o;g++)c[(m*o+g)*2]=g/Dr,c[(m*o+g)*2+1]=gp(s.rings[m].s);let h=[];for(let m=0;m<r-1;m++)for(let g=0;g<Dr;g++){let y=m*o+g,w=y+1,v=y+o,S=v+1;h.push(y,v,w,w,v,S)}let u=new tt;u.setAttribute("position",new et(a,3).setUsage(cn)),u.setAttribute("normal",new et(l,3).setUsage(cn)),u.setAttribute("uv",new et(c,2)),u.setIndex(h),u.boundingSphere=new ri(new C(0,0,-1.5),4);let d=this.rod.geometry;this.rod.geometry=u,d.dispose();let f=vp(s);this.rodMat.map=f.map,this.rodMat.roughnessMap=f.orm,this.rodMat.metalnessMap=f.orm,this.rodMat.clearcoatMap=f.orm,this.rodMat.needsUpdate=!0;let p=s.d.guides;this.frameMat.color.set(p.frame),this.frameMat.metalness=p.fm,this.frameMat.roughness=p.fr,this.insertMat.color.set(p.insert),this.insertMat.metalness=p.im,this.insertMat.roughness=p.ir,this.guideFrames.count=this.guideInserts.count=s.guides.length+1,this.points=Array.from({length:r},()=>new C),this.ups=Array.from({length:r},()=>new C),this.sides=Array.from({length:r},()=>new C),this.tangents=Array.from({length:r},()=>new C),this._rl.setDrawRange(0,s.guides.length+3);let _=1-.05/s.L;this.isoRi=s.rings.reduce((m,g,y)=>Math.abs(g.s-_)<Math.abs(s.rings[m].s-_)?y:m,0)}t&&t!==this.reelId&&(this.reelId=t,this.reel&&this.root.remove(this.reel.group),this.reel=this.reels[t]||(this.reels[t]=yp(t)),this.root.add(this.reel.group));let i=this.design;this.reel.group.position.set(0,-i.radiusAt(i.d.reelS)+4e-4,0)}setLineLook(e){if(!this.reel)return;this.reel.lineMesh.material.color.setRGB(.55+(.35-e)*.5,.66+(.35-e)*.35,.58+(.35-e)*.4)}setBait(e){this.bait=e;let t=this.mode;this.float.visible=t==="flotteur"&&this.visible,this.lure.visible=t==="leurre"&&this.visible,this.fly.visible=this.bomb.visible=t==="bombette"&&this.visible,this.iso.visible=t==="fond"}setRig(e){this.mode=e.mode,this.setBait(this.bait),this.floatSize=Math.cbrt(e.float/2),this.lure.scale.setScalar(1.6*[.8,1,1.25][e.spoon-1]),this.bombSize=Math.cbrt(e.bombette/10),this.lineMat.opacity=Math.min(.92,.62+(e.line-.14)*1.3),this.setModel(e.rod,e.reel),this.setLineLook(e.line)}setVisible(e){this.visible=e,this.root.visible=e,this.line.visible=e,this.setBait(this.bait)}_rest(){let e=this.camera,t=-.47,i=Math.tan(ct.degToRad(e.fov)/2)*-t,s=i*e.aspect;return this.restPos.set(Math.min(.2,s*.45),-i*.56,t),this.restPos}updateRod(e,t){let i=this.pose,s=this.target,r=1-Math.exp(-e*(s.fast?22:9));i.pitch+=(s.pitch-i.pitch)*r,i.yaw+=(s.yaw-i.yaw)*r,i.roll+=(s.roll-i.roll)*r,i.lift+=(s.lift-i.lift)*(1-Math.exp(-e*7));let o=this.shake*(Math.random()-.5),a=this._rest();this.root.position.set(a.x,a.y-i.lift*.7,a.z+i.lift*.15),this.root.rotation.set(i.pitch+o*.03,i.yaw+o*.02,i.roll,"YXZ"),this.root.visible=this.visible&&i.lift<.95,this.debugView&&(this.root.position.fromArray(this.debugView.pos),this.root.rotation.set(...this.debugView.rot,"YXZ")),this.bend+=(this.bendTarget-this.bend)*(1-Math.exp(-e*10)),t&&(this.crankAngle+=e*14),this.bailT+=((this.bailOpen?1:0)-this.bailT)*(1-Math.exp(-e*16)),this.camera.updateMatrixWorld(!0),this._q.copy(this.root.getWorldQuaternion(this._q)).invert();let l=this._v.copy(this.pull).applyQuaternion(this._q).normalize(),c=new C(0,0,-1),h=this._w.set(0,-1,0).applyQuaternion(this._q),u=l.clone().addScaledVector(c,-l.dot(c)).multiplyScalar(this.bend);u.add(h.clone().addScaledVector(c,-h.dot(c)).multiplyScalar(.07));let d=u.length(),f=d>1e-5?u.divideScalar(d):new C(0,-1,0);d=Math.min(d,1.45);let p=new C().crossVectors(c,f).normalize(),_=this.design,m=_.L,g=_.rings,y=_.d.b0+.02,w=this.points,v=this.ups,S=this.sides,b=this.tangents,x=new C(0,0,_.d.reelS*m),M=this._q,L=new C(1,0,0),R=new C(0,1,0),I=0;for(let te=0;te<g.length;te++){let de=g[te].s,_e=(de+I)/2,ne=_e>y?Math.pow((_e-y)/(1-y),1.7):0,we=this.tipNod*ct.smoothstep(_e,.78,1);M.setFromAxisAngle(p,d*ne+we),b[te].copy(c).applyQuaternion(M),x.addScaledVector(b[te],(de-I)*m),w[te].copy(x),v[te].copy(R).applyQuaternion(M),S[te].copy(L).applyQuaternion(M),I=de}let U=Dr+1,B=this.rod.geometry.attributes.position,D=this.rod.geometry.attributes.normal,F=B.array,N=D.array;for(let te=0;te<g.length;te++){let de=g[te].r,_e=g[te].k,ne=w[te],we=v[te],ot=S[te],Ie=b[te];for(let ke=0;ke<U;ke++){let $e=ke/Dr*Math.PI*2,Ye=Math.cos($e),_t=Math.sin($e),Mt=-we.x*Ye+ot.x*_t,Ut=-we.y*Ye+ot.y*_t,gt=-we.z*Ye+ot.z*_t,Je=(te*U+ke)*3;F[Je]=ne.x+Mt*de,F[Je+1]=ne.y+Ut*de,F[Je+2]=ne.z+gt*de;let ht=Mt-Ie.x*_e,kt=Ut-Ie.y*_e,ii=gt-Ie.z*_e,Dt=Math.hypot(ht,kt,ii)||1;N[Je]=ht/Dt,N[Je+1]=kt/Dt,N[Je+2]=ii/Dt}}B.needsUpdate=!0,D.needsUpdate=!0;let O=this._m,X=this._sc,H=this.rodLinePos,q=_.guides,Q=(te,de,_e,ne)=>{let we=w[de],ot=v[de],Ie=S[de],ke=b[de];O.makeBasis(Ie,ot,X.copy(ke).negate()),O.scale(X.set(_e,_e,_e)),O.setPosition(we.x+ot.x*ne*_e,we.y+ot.y*ne*_e,we.z+ot.z*ne*_e),this.guideFrames.setMatrixAt(te,O),this.guideInserts.setMatrixAt(te,O);let $e=(2-ne)*_e;H[(te+1)*3]=we.x-ot.x*$e,H[(te+1)*3+1]=we.y-ot.y*$e,H[(te+1)*3+2]=we.z-ot.z*$e};for(let te=0;te<q.length;te++)Q(te,q[te].ri,q[te].R,0);if(Q(q.length,g.length-1,_.tip.R,1.05),this.guideFrames.instanceMatrix.needsUpdate=!0,this.guideInserts.instanceMatrix.needsUpdate=!0,this.iso.visible){let te=this.isoRi,de=g[te].r+.0021;this.iso.position.set(w[te].x+v[te].x*de,w[te].y+v[te].y*de,w[te].z+v[te].z*de),O.makeBasis(S[te],v[te],X.copy(b[te]).negate()),this.iso.quaternion.setFromRotationMatrix(O)}let ge=this.reel;ge.rotor.rotation.z=this.crankAngle*ay,ge.spool.position.z=-.0105+Math.sin(this.crankAngle*.5)*.0032,ge.crank.rotation.x=-this.crankAngle,ge.bail.rotation.x=this.bailT*2.05,this.root.updateMatrixWorld(!0);let Pe=this._w.copy(ge.rollerLocal);ge.bail.localToWorld(Pe),this.bailT>.3&&ge.spool.localToWorld(Pe.set(0,.024,-.037)),this.root.worldToLocal(Pe),H[0]=Pe.x,H[1]=Pe.y,H[2]=Pe.z;let K=q.length+1;return this.tip.set(H[K*3],H[K*3+1],H[K*3+2]),H[(K+1)*3]=this.tip.x,H[(K+1)*3+1]=this.tip.y,H[(K+1)*3+2]=this.tip.z,this._rl.attributes.position.needsUpdate=!0,this.tip.applyMatrix4(this.root.matrixWorld),this.tip}updateLine(e,t,i=null){let s=this.tip,r=this.linePos,o=this.lineMat.color;o.copy(Se.uFogSide.value).multiplyScalar(1.1),o.r+=Se.uSunCol.value.r*.012,o.g+=Se.uSunCol.value.g*.012,o.b+=Se.uSunCol.value.b*.012;let a=i||e,l=i?Wo-6:Wo;for(let c=0;c<l;c++){let h=c/(l-1),u=s.x+(a.x-s.x)*h,d=s.y+(a.y-s.y)*h,f=s.z+(a.z-s.z)*h;d-=t*4*h*(1-h),d<.004&&a.y>=-.01&&(d=.004),r[c*3]=u,r[c*3+1]=d,r[c*3+2]=f}if(i)for(let c=l;c<Wo;c++){let h=(c-l+1)/(Wo-l);r[c*3]=i.x+(e.x-i.x)*h,r[c*3+1]=i.y+(e.y-i.y)*h,r[c*3+2]=i.z+(e.z-i.z)*h}this.line.geometry.attributes.position.needsUpdate=!0,this.pull.set(r[3]-s.x,r[4]-s.y,r[5]-s.z),this.pull.lengthSq()<1e-8&&this.pull.set(0,-1,0)}};var ls=.84;function ly(n){let e=i=>{if(i<n.hump){let r=i/n.hump;return .1+.9*Math.pow(Math.sin(r*Math.PI/2),.72)}let s=(i-n.hump)/(ls-n.hump);return n.ped+(1-n.ped)*Math.pow(Math.cos(s*Math.PI/2),1.2)},t=i=>n.pike?.5+.5*Math.min(1,i/.34):1;return{hh:i=>n.h*e(i)*t(i),ww:i=>n.w*Math.pow(e(i),1.15)*(n.pike?.75+.25*Math.min(1,i/.3):1)}}function cy(n){let e=[],t=[],i=[],s=(b,x,M,L,R,I)=>(e.push(b,x,M),t.push(L,R,I),e.length/3-1),{hh:r,ww:o}=ly(n),a=30,l=16,c=[];for(let b=0;b<=a;b++){let x=.012+(ls-.012)*Math.pow(b/a,1.05),M=.5-x,L=r(x),R=o(x),I=[];for(let U=0;U<l;U++){let B=U/l*Math.PI*2,D=Math.cos(B),F=Math.sin(B),N=F>0?1+(n.spiny?.08:0):.9;I.push(s(R*D,L*F*N,M,x,F,0))}c.push(I)}for(let b=0;b<a;b++)for(let x=0;x<l;x++){let M=c[b][x],L=c[b][(x+1)%l],R=c[b+1][x],I=c[b+1][(x+1)%l];i.push(M,R,L,L,R,I)}let h=s(0,-.005,.5,0,0,0);for(let b=0;b<l;b++)i.push(h,c[0][b],c[0][(b+1)%l]);let u=s(0,0,.5-ls-.004,ls,0,0);for(let b=0;b<l;b++)i.push(u,c[a][(b+1)%l],c[a][b]);let d=(b,x)=>{let M=b.length,L=b.map(I=>s(I[0],I[1],I[2],I[3],I[4]??0,1)),R=x.map(I=>s(I[0],I[1],I[2],I[3],I[4]??1,1));for(let I=0;I<M-1;I++)i.push(L[I],R[I],L[I+1],L[I+1],R[I],R[I+1])},f=b=>r(b)*(1+(n.spiny?.08:0)),p=(b,x,M,L,R=0)=>{let I=[],U=[];for(let D=0;D<=9;D++){let F=D/9,N=b+(x-b)*F,O=L(F)*M*(R&&D%2?.8:1);I.push([0,f(N)-.004,.5-N,N,0]),U.push([0,f(N)+O,.5-N-O*.35,N,1])}d(I,U)},_=(b,x,M)=>{let L=[],R=[];for(let I=0;I<=6;I++){let U=I/6,B=b+(x-b)*U,D=Math.sin(Math.min(1,U*1.6)*Math.PI*.5)*(1-U*.5)*M;L.push([0,-r(B)*.9+.004,.5-B,B,0]),R.push([0,-r(B)*.9-D,.5-B-D*.45,B,1])}d(R,L)},m=n.h;n.lota?(p(.3,.38,m*.45,b=>Math.sin(b*Math.PI)),p(.42,.82,m*.5,b=>Math.sin(Math.min(1,b*8)*Math.PI/2)*(1-.25*b))):n.spiny?(p(.27,.5,m*.55,b=>Math.sin(Math.min(1,b*2.2)*Math.PI/2)*(1-b*.55),1),p(.53,.7,m*.42,b=>Math.sin(Math.min(1,b*2)*Math.PI/2)*(1-b*.6))):n.pike?p(.66,.8,m*.75,b=>Math.sin(Math.min(1,b*1.7)*Math.PI/2)*(1-b*.5)):p(.36,.52,m*.62,b=>Math.sin(Math.min(1,b*2.5)*Math.PI/2)*(1-b*.6)),n.adipose&&p(.71,.77,m*.16,b=>Math.sin(b*Math.PI)),n.lota?_(.46,.82,m*.75):n.pike?_(.67,.8,m*.7):_(.58,.7,m*.45);{let b=[],x=[],L=r(ls)*.95,R=m*(n.pike?.95:1.05),I=n.pike?.015:n.round?.004:n.spiny?.05:.065;for(let U=0;U<=10;U++){let B=U/10,D=B*2-1;b.push([0,D*L,.5-ls+.01,ls,0]);let F=.5-ls-.17+I*Math.pow(1-Math.abs(D),1.4)-(n.pike||n.round?.035*(1-D*D):0);x.push([0,D*R,F,1,1])}d(b,x)}let g=(b,x,M,L,R,I,U)=>{for(let B of[-1,1]){let D=-r(b)*x,F=B*o(b)*M,N=[[F,D,.5-b,b,0],[F,D-.004,.5-b-U,b+U,0]],O=[[F+B*L,D+R,.5-b-I,b+I,1],[F+B*L*.7,D+R*.9,.5-b-U-I*.6,b+U+I*.6,1]];B>0?d(N,O):d(O,N)}};g(n.pike?.22:.21,.5,.85,m*.32,-m*.18,m*.4,.03),g(n.spiny?.3:n.pike?.55:.46,.85,.45,m*.15,-m*.28,m*.34,.03);let y=new tt;y.setAttribute("position",new Be(e,3)),y.setAttribute("aFish",new Be(t,3)),y.setIndex(i),y.computeVertexNormals();let w=[y],v=n.pike?.12:.085;for(let b of[-1,1]){let x=new Tn(m*.085,10,8);x.deleteAttribute("uv");let M=x.attributes.normal,L=M.count,R=new Float32Array(L*3);for(let I=0;I<L;I++)R[I*3]=v,R[I*3+1]=M.getX(I)*b,R[I*3+2]=2;x.setAttribute("aFish",new et(R,3)),x.scale(.55,1,1),x.translate(b*o(v)*.86,r(v)*.28,.5-v),w.push(x)}if(n.barbel)for(let b of n.lota?[0]:[-1,1]){let x=new Lt(.0045,.0018,n.lota?.05:.04,5);x.deleteAttribute("uv"),x.rotateX(n.lota?.5:1.1),x.rotateZ(b*.5),x.translate(b*o(.03)*.5,-r(.03)*.75-.015,.49);let M=new Float32Array(x.attributes.position.count*3);for(let L=0;L<x.attributes.position.count;L++)M[L*3]=.02,M[L*3+1]=.6,M[L*3+2]=1;x.setAttribute("aFish",new et(M,3)),w.push(x)}let S=Ar(w);return S.computeBoundingSphere(),S.boundingSphere.radius+=.2,S}var wu=new Map;function hy(n){let e=n.look,t={uSwim:{value:0},uAmp:{value:.4},uBend:{value:0},cBack:{value:new Ee(e.back)},cSide:{value:new Ee(e.side)},cBelly:{value:new Ee(e.belly)},cFin:{value:new Ee(e.fin)},uPattern:{value:e.pattern},uLamp:{value:0}},i=new mt({roughness:.32,metalness:e.metal,side:ti,transparent:!0,depthWrite:!0});return i.onBeforeCompile=s=>{Ht(s,{noFlip:!1}),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},i.customProgramCacheKey=()=>"fish-v3",i.userData.u=t,i}function bp(n){wu.has(n.id)||wu.set(n.id,cy(n.look));let e=new Ge(wu.get(n.id),hy(n));return e.renderOrder=3,e.castShadow=!0,e.userData.anim=e.material.userData.u,e}var Tc=64,$o=320,Ac=class{constructor(e){this.scene=e;let t=new bs,i=new Ci(2,2);i.rotateX(-Math.PI/2),t.setIndex(i.index),t.setAttribute("position",i.attributes.position),this.ringData=new Float32Array(Tc*4);for(let l=0;l<Tc;l++)this.ringData[l*4+2]=-999;this.ringAttr=new on(this.ringData,4),this.ringAttr.setUsage(cn),t.setAttribute("aRing",this.ringAttr),t.instanceCount=Tc,this.ringNext=0;let s=new ft({uniforms:{uTime:Se.uTime,uFogSide:Se.uFogSide,uSunCol:Se.uSunCol,uFogSun:Se.uFogSun},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1});this.rings=new Ge(t,s),this.rings.frustumCulled=!1,this.rings.renderOrder=2,e.add(this.rings),this.drops=[];let r=new Float32Array($o*3),o=new Float32Array($o);for(let l=0;l<$o;l++)r[l*3+1]=-1e3,this.drops.push({x:0,y:-1e3,z:0,vx:0,vy:0,vz:0,t:0,life:0,s:1});let a=new tt;a.setAttribute("position",new et(r,3).setUsage(cn)),a.setAttribute("aLife",new et(o,1).setUsage(cn)),a.boundingSphere=new ri(new C,1e6),this.dropMat=new ft({uniforms:{uFogSide:Se.uFogSide,uSunCol:Se.uSunCol,uScale:{value:1}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1}),this.dropMesh=new ys(a,this.dropMat),this.dropMesh.frustumCulled=!1,this.dropMesh.renderOrder=3,e.add(this.dropMesh),this.dropNext=0}get hiddenInReflection(){return[this.rings,this.dropMesh]}ring(e,t,i=.5,s=0){let r=this.ringNext;this.ringNext=(this.ringNext+1)%Tc,this.ringData.set([e,t,Se.uTime.value+s,i],r*4),this.ringAttr.needsUpdate=!0}splash(e,t,i=12,s=1,r=.02){for(let o=0;o<i;o++){let a=this.drops[this.dropNext];this.dropNext=(this.dropNext+1)%$o;let l=Math.random()*Math.PI*2,c=Math.random(),h=(.4+Math.random()*1.1)*s;a.x=e+Math.cos(l)*.05*s,a.z=t+Math.sin(l)*.05*s,a.y=r,a.vx=Math.cos(l)*h*(1-c*.6),a.vz=Math.sin(l)*h*(1-c*.6),a.vy=(1.2+c*2.6)*Math.sqrt(s),a.t=0,a.life=.5+Math.random()*.6}}setPixelScale(e){this.dropMat.uniforms.uScale.value=e}update(e){let t=this.dropMesh.geometry.attributes.position,i=this.dropMesh.geometry.attributes.aLife,s=!1;for(let r=0;r<$o;r++){let o=this.drops[r];o.y<-100||(o.t+=e,o.vy-=9.8*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,(o.y<0||o.t>o.life)&&(o.y=-1e3),t.setXYZ(r,o.x,o.y,o.z),i.setX(r,o.y<-100?0:1-o.t/o.life),s=!0)}s&&(t.needsUpdate=!0,i.needsUpdate=!0)}};var Eu=.55,Mp=n=>Math.atan2(Math.sin(n),Math.cos(n)),Rc=class{constructor({scene:e,camera:t,player:i,field:s,audio:r,progress:o,sky:a}){Object.assign(this,{scene:e,camera:t,player:i,field:s,audio:r,progress:o,sky:a}),this.tackle=new Ec(t,e),this.fx=new Ac(e),this.state="off",this.listeners=[],this.term=new C,this.termVel=new C,this.termPrev=new C,this.flight=null,this.plan=null,this.scare=0,this.fight=null,this.fish=null,this.fishMesh=null,this.rises=[],this.riseClock=3,this.leanMouse=0,this.leanKeys=0,this.lean=0,this.holding=!1,this.chargeT=0,this.power=0,this.reelT=0,this.stateT=0,this.time=0,this.exposure=1,this.tuto=null,this.lastCast=null,this.result=null,this.zoom=0,this.stats={reelGain:0,counterT:0,high:!1,relaxed:!1,lureT:0},this.sinkT=0,this.setRig(o.d.rig,!1),i.lookHook=l=>this._lookHook(l),this._v=new C}on(e){this.listeners.push(e)}emit(e,t){for(let i of this.listeners)i(e,t)}get rod(){return rs[this.rodId]}get bait(){return ap[this.baitId]}get busy(){return!["off","ready"].includes(this.state)}setRig(e,t=!0,i=!1){if(this.busy&&this.gear&&!i)return!1;let s=this.progress.setRig(e,t),r=this.baitId;return this.rig=s,this.gear=Lr(s,{vifs:this.progress.d.vifs}),this.rodId=s.rod,this.baitId=yu(s),this.tackle.setBait(this.baitId),this.tackle.setRig(s),r!==void 0&&r!==this.baitId&&this.emit("bait",this.baitId),this.emit("gear"),!0}useStarterRig(){return this.busy?!1:this.setRig({...ji,rod:this.progress.has("rod",this.rig.rod)?this.rig.rod:"bambou"})}refreshGear(){this.gear=Lr(this.rig,{vifs:this.progress.d.vifs})}_set(e){this.state=e,this.stateT=0,this.player.frozen=!["off","ready"].includes(e),this.player.leftIsAction=e!=="off",this.emit("state",e)}_lookHook(e){return this.state!=="fight"?!1:(this.leanMouse=ct.clamp(this.leanMouse+e*.0045,-1,1),!0)}toggleRod(){if(this.state==="off"){this.tackle.setVisible(!0),this.tackle.pose.lift=1,this.term.copy(this.tackle.tip),this.termPrev.copy(this.term),this._set("ready"),this.emit("rod",!0);return}if(this.state==="ready"){this._set("off"),this.emit("rod",!1);return}this.emit("toast",{text:"Ram\xE8ne d'abord ta ligne (R)",kind:"info"})}press(){this.holding=!0;let e=this.state;if(e==="off"){this.emit("toast",{text:"Sors ta canne d'abord (F)",kind:"info"});return}if(e==="ready"){if(this.baitId==="alevin"&&this.progress.d.vifs<=0){this.emit("toast",{text:"Ton seau \xE0 vifs est vide ! Garde de petits gardons ou de petites perches, ou change de montage dans l'atelier.",kind:"warn",dur:4});return}this.chargeT=0,this.power=0,this._set("charging"),this.emit("charge");return}if(e==="waiting"){if(this.plan&&this.plan.phase==="take"){this._hook();return}if(this.plan&&this.plan.phase==="run"){this._early("Trop t\xF4t ! Le brochet n'avait pas encore aval\xE9 le vif. Attends que le flotteur plonge.");return}if(this.plan){this._early();return}if(this.baitId!=="cuillere"&&this.stateT<.5)return;this.tackle.target.pitch=1.05,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},120)}}release(){this.holding=!1,this.state==="charging"&&this._cast()}reelIn(){if(this.state==="caught"){this.decide(!1);return}this.state==="waiting"&&(this.plan=null,this._set("retrieve"))}_cast(){let e=this.power;if(e<.06||this.chargeT<.18){this._set("ready");return}let t=this.player.yaw,i=this.player.pitch,s=this.gear;if(s.overload&&e>.8&&!this.tuto){this.audio.whoosh(e),this.audio.snap(),this.baitId==="alevin"&&this.progress.useVif(),this.tackle.target.pitch=.2,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},200),this._set("ready"),this.emit("snapoff"),this.emit("toast",{text:`Crac ! ${Zt(s.castW)} g, c'est trop lourd pour ta canne (${s.rod.cw[0]} \xE0 ${s.rod.cw[1]} g) : le montage est parti. All\xE8ge-le dans l'atelier, ou lance plus doucement.`,kind:"warn",dur:5});return}let r=s.castDist,o=(4+e*r)*ct.clamp(1+i*.7,.55,1.25),a=(Math.random()-.5)*.06*o,l=-Math.sin(t),c=-Math.cos(t),h=new C(this.player.pos.x+l*o+c*a,0,this.player.pos.z+c*o-l*a),u=this.field.sample(h.x,h.z);h.y=Math.max(0,u);let d=this.tackle.tip.clone();this.flight={from:d,to:h,t:0,T:.55+o*.028,H:1.2+o*.16,power:e,dist:o},this.tackle.target.pitch=.2,this.tackle.target.fast=!0,this.audio.whoosh(e),this._set("flying")}_land(){let e=this.flight;this.term.copy(e.to);let t=-this.field.sample(e.to.x,e.to.z),i=this._nearRise(e.to),s={ok:t>=.35,dist:e.dist,depth:t,nearRise:i,pos:e.to.clone(),power:e.power};if(this.lastCast=s,t<0)s.reason="land",this.emit("toast",{text:"Rat\xE9 : ton lancer a fini sur la berge. Vise l'eau !",kind:"warn"}),this._set("retrieve");else if(t<.35)s.reason="shallow",this.audio.plop(.15,e.dist),this.fx.ring(e.to.x,e.to.z,.25),this.emit("toast",{text:"Pas assez d'eau ici : lance plus loin, l\xE0 o\xF9 c'est profond.",kind:"warn"}),this._set("retrieve");else if(this.audio.plop(this.gear.fond?.45:this.baitId==="cuillere"?.35:this.baitId==="mouche"?.05:.22,e.dist),this.fx.ring(e.to.x,e.to.z,this.baitId==="mouche"?.15:.32),this.baitId!=="mouche"&&this.fx.splash(e.to.x,e.to.z,6,.4),this.plan=null,this.reelT=0,this.sinkT=0,this._set("waiting"),this.tackle.target.fast=!1,this.gear.fond&&(this.term.y=-t+.04,this.tuto||this.emit("toast",{text:`Sonde : ${Zt(t)} m d'eau \xB7 plomb pos\xE9 au fond. Surveille le scion !`,kind:"info",dur:3.2})),this.gear.float&&!this.tuto){let r=this.rig,o=r.depth>=t-.05,a=this.gear.balance.state==="sous"?" \xB7 flotteur couch\xE9 : ajoute du plomb":"";this.emit("toast",{text:`Sonde : ${Zt(t)} m d'eau \xB7 app\xE2t \xE0 ${Zt(Math.min(r.depth,t))} m${o?", pos\xE9 sur le fond":""}${a}`,kind:a?"warn":"info",dur:a?4.2:3.2})}this.emit("cast",s)}_nearRise(e,t=25){let i=this.time;return this.rises.some(s=>i-s.t<t&&Math.hypot(s.x-e.x,s.z-e.z)<7)}_plan(e){let t=Math.max(0,-this.field.sample(this.term.x,this.term.z)),i,s;if(e)i=fu[e.sp],s={sp:i,kg:e.kg,cm:Math.cbrt(100*e.kg*1e3/i.K)};else{let c=mu(this.baitId,t,this.sky.dir.y,this._nearRise(this.term),this._mod(t));if(i=lp(c,Math.random()),!i)return null;let h=this.baitId==="alevin"?Math.pow(Math.random(),.6):Math.random();s={sp:i,...cp(i,h,Math.random())}}let o=(this.gear.float||this.gear.fond)&&this.baitId!=="alevin"?e?e.nibbles:i.nibbles[0]+Math.floor(Math.random()*(i.nibbles[1]-i.nibbles[0]+1)):0,a=this.gear.balance,l=i.window*(this.baitId==="mouche"?.85:1)*(a?a.window:1);return this.gear.fond&&(l=i.window*(.85+.25*this.gear.tipSens)),this.baitId==="alevin"&&(l=2.4),{fish:s,nibbles:o,phase:"gap",t:e?e.delay:.3+Math.random()*.6,window:e?e.window:l,forced:!!e}}_mod(e){let t=this.gear;return i=>fp(t,i,e)}_biteRate(){let e=this.baitId,t=Math.max(0,-this.field.sample(this.term.x,this.term.z)),i=this._nearRise(this.term);if(this.gear.balance&&this.gear.balance.state==="coule")return 0;let s=mu(e,t,this.sky.dir.y,i,this._mod(t)).reduce((a,l)=>a+l,0),o=({ver:1/11,asticot:1/10,mais:1/12,bouillette:1/15,cuillere:1/8,alevin:1/10}[e]||1/13)*pu(this.sky.dir.y)*ct.clamp(s,.15,1.4);return i&&(o*=e==="mouche"?2.6:1.7),this.scare>0&&(o*=.12),o}_early(e){this.plan=null,this.scare=5,this.audio.chime("fail"),this.emit("early"),this.emit("toast",{text:e||"Trop t\xF4t ! Le poisson a eu peur. Attends que le bouchon s'enfonce.",kind:"warn",dur:e?3.6:2.6})}_hook(){let e=this.plan.fish,t=this.plan.forced;this.plan=null;let i=Math.max(4,Math.hypot(this.term.x-this.player.pos.x,this.term.z-this.player.pos.z)),s=this.gear,r;if(t&&this.tuto)r=this.tuto.fightOpts||{};else{let a=e.sp.id==="brochet"&&!s.steel?Math.max(.35,.75-(s.rig.line-.14)*1.5):0;r={cut:Math.random()<a,unhookRisk:pp(s,e.sp)}}let o={line:s.strength*.75,reel:s.reel.speed,spool:Math.max(30,s.capacity*.55),slip:s.slip};this.fight=new Mc(e,o,i,Math.random,r),this.fish=e,this.fishBaseYaw=Math.atan2(this.term.x-this.player.pos.x,this.term.z-this.player.pos.z),this.fishPos=this.term.clone(),this.fishPos.y=-.4,this.fishHeading=this.fishBaseYaw,this.fishMesh&&this._dropFish(),this.fishMesh=bp(e.sp),this.fishMesh.scale.setScalar(e.cm/100),this.scene.add(this.fishMesh),this.leanMouse=0,this.stats={reelGain:0,counterT:0,high:!1,relaxed:!1,lureT:this.stats.lureT},this.tackle.target.pitch=1.25,this.tackle.target.fast=!0,setTimeout(()=>{this.tackle.target.fast=!1},150),this.fx.splash(this.term.x,this.term.z,10,.6),this.fx.ring(this.term.x,this.term.z,.5),this.audio.plop(.5,i),this._set("fight"),this.emit("hook",e)}_dropFish(){this.fishMesh&&(this.fishMesh.parent&&this.fishMesh.parent.remove(this.fishMesh),this.fishMesh.material.dispose(),this.fishMesh=null)}decide(e){if(this.state!=="caught"||this.decided)return;this.decided=!0;let t=this.progress.addCatch(this.fish,e,{bait:this.baitId,mode:this.rig.mode,sunY:this.sky.dir.y});this.refreshGear(),this.result={keep:e,...t},this.audio.chime(t.levelUp?"level":"step"),this.emit("decided",{fish:this.fish,...this.result}),this.releaseAnim={t:0,keep:e}}preview(e){let t=this.progress.d.journal[e.sp.id];return{newSpecies:!t||t.n===0,record:!!t&&t.n>0&&e.kg>t.kg}}_updateRises(e){let t=this.time;this.rises=this.rises.filter(c=>t-c.t<30),this.riseClock-=e;let i=this.tuto&&this.tuto.riseAt;if(this.riseClock>0)return;if(i){this._rise(i.x+(Math.random()-.5)*1.5,i.z+(Math.random()-.5)*1.5),this.riseClock=3.5+Math.random()*1.5;return}let s=pu(this.sky.dir.y);this.riseClock=(5+Math.random()*10)/s;let r=this.player.yaw+(Math.random()-.5)*2.4,o=9+Math.random()*32,a=this.player.pos.x-Math.sin(r)*o,l=this.player.pos.z-Math.cos(r)*o;this.field.sample(a,l)>-1||this._rise(a,l)}_rise(e,t){this.rises.push({x:e,z:t,t:this.time}),this.fx.ring(e,t,.38),this.fx.ring(e,t,.22,.25),this.fx.splash(e,t,4,.3);let i=Math.hypot(e-this.player.pos.x,t-this.player.pos.z);i<45&&this.audio.plop(.12,i),this.emit("rise",{x:e,z:t})}update(e){this.time+=e,this.stateT+=e,this.scare=Math.max(0,this.scare-e),this._updateRises(e),this.fx.update(e);let t=this.tackle,i=this.player,s=this.state,r=t.target,o=this.leanKeys;this.leanMouse*=Math.exp(-e*.5),this.lean=ct.clamp(this.leanMouse+o,-1,1),r.lift=s==="off"?1:s==="caught"?.55:0,r.roll=-.12,r.yaw=.02;let a=!1;if(s==="ready"&&(r.pitch=.5+Math.sin(this.time*1.3)*.015,t.bendTarget=.04),s==="charging"){this.chargeT+=e;let d=this.chargeT/.85%2;this.power=d<1?d:2-d,r.pitch=1.45+this.power*.2,t.bendTarget=.05}(s==="flying"||s==="retrieve")&&(this.stateT>.25&&(r.pitch=.45),t.bendTarget=s==="retrieve"?.12:.02),s==="waiting"&&(this.gear.fond?(r.pitch=this.holding?.22:.3,r.yaw=.05,t.bendTarget=.1):(r.pitch=this.holding&&this.baitId==="cuillere"?.35:.48,t.bendTarget=this.plan&&this.plan.phase==="take"?.35:.05));let l=0;if(s==="waiting"&&this.gear.fond&&!this.holding){let d=this.gear.tipSens,f=this.plan;l=.012*d*Math.sin(this.time*1.7)*(.6+.4*Math.sin(this.time*.37)),f&&f.phase==="nibble"&&(l+=.1*d*Math.sin((.35-f.t)/.35*Math.PI)),f&&f.phase==="take"&&(l+=.3*d*Math.min(1,(f.window-f.t)/.3)*(.85+.15*Math.sin(this.time*14)))}if(t.tipNod+=(l-t.tipNod)*(1-Math.exp(-e*18)),s==="fight"){let d=this.fight;r.pitch=.62,r.yaw=-.02+this.lean*.5,r.roll=-.12+this.lean*.25,t.bendTarget=.12+d.tension*1.2,t.shake=Math.max(0,d.tension-.82)*.8+(d.slipping?.15:0)}else t.shake=0;if(s==="landing"&&(r.pitch=1,t.bendTarget=.5),t.bailOpen=s==="charging"||s==="flying"&&this.stateT<this.flight.T-.05,s==="off"&&t.pose.lift>.97&&t.visible&&t.setVisible(!1),s==="flying"){let d=this.flight;d.t+=e;let f=Math.min(1,d.t/d.T);this.term.lerpVectors(d.from,d.to,f),this.term.y+=d.H*4*f*(1-f),f>=1&&this._land()}else if(s==="waiting")this._updateWaiting(e),a=this.holding&&!this.plan;else if(s==="retrieve"){let d=i.pos.x-this.term.x,f=i.pos.z-this.term.z,p=Math.hypot(d,f),_=7*e;this.term.x+=d/p*Math.min(_,p),this.term.z+=f/p*Math.min(_,p),this.term.y=Math.max(0,this.field.sample(this.term.x,this.term.z))+.01,a=!0,p<2.6&&(this.termPrev.copy(this.term),this._set("ready"),this.emit("retrieved"))}else s==="fight"?a=this._updateFight(e):s==="landing"?this._updateLanding(e):s==="caught"&&this._updateCaught(e);let c=(s==="landing"||s==="caught")&&this.fishMesh?this.fishMesh.userData.anim.uLamp:null;this._lampU&&this._lampU!==c&&(this._lampU.value=0),c&&(c.value=.4*ct.smoothstep(-this.sky.dir.y,-.03,.1)),this._lampU=c,this.audio.reel(a?s==="retrieve"?1:.6:0),this.audio.drag(s==="fight"&&this.fight&&this.fight.slipping,1),i.camera.updateMatrixWorld(!0);let h=t.updateRod(e,a);["off","ready","charging"].includes(this.state)&&this._hang(e,h),this._drawLine(),this._placeTerminal(e);let u=["waiting","fight","charging","flying"].includes(this.state)?1:0;this.zoom+=(u-this.zoom)*(1-Math.exp(-e*2))}_hang(e,t){let i=this.term,s=this.termPrev,r=(i.x-s.x)*.98,o=(i.y-s.y)*.98,a=(i.z-s.z)*.98;s.copy(i),i.x+=r,i.y+=o-9.8*e*e,i.z+=a;let l=this._v.subVectors(i,t),c=l.length();c>3?(i.copy(t),i.y-=Eu,s.copy(i)):c>Eu&&i.copy(t).addScaledVector(l,Eu/c),this.termVel.subVectors(i,s).divideScalar(Math.max(e,.001))}_updateWaiting(e){let t=this.player,i=this.baitId,s=-this.field.sample(this.term.x,this.term.z),r=this.plan,o=this.holding&&!r,a=this.gear.balance;if(a&&a.state==="coule"&&!o){let c=this.sinkT;this.sinkT+=e,c<1.6&&this.sinkT>=1.6&&(this.emit("toast",{text:"Ton flotteur a coul\xE9 : trop de plomb pour lui ! Ram\xE8ne ta ligne et all\xE8ge la plomb\xE9e dans l'atelier de montage.",kind:"warn",dur:5}),this.emit("sunk"))}if(i==="alevin"&&!o&&(!r||r.phase==="gap")&&(this.term.x+=Math.sin(this.time*.7)*Math.sin(this.time*1.9)*e*.12,this.term.z+=Math.cos(this.time*.53)*Math.sin(this.time*1.3)*e*.12),o){let c=t.pos.x-this.term.x,h=t.pos.z-this.term.z,u=Math.hypot(c,h),d=(i==="cuillere"?1.2:1.5)*e;if(this.term.x+=c/u*d,this.term.z+=h/u*d,this.reelT+=e,i==="cuillere"&&(this.stats.lureT+=e),u<2.6||s<.2){this.termPrev.copy(this.term),this._set("ready"),this.emit("retrieved");return}}else this.reelT=0;if(this.gear.fond&&(this.term.y=-Math.max(0,s)+.04),i==="cuillere"){let c=-Math.min(Math.max(.3,s-.3),2.5),h=o?-.45:c;this.term.y+=(h-this.term.y)*(1-Math.exp(-e*(o?1.5:.45)))}let l=this.tuto&&this.tuto.forcedBite;if(!r){let c=i==="cuillere"?this.reelT>.6:!o&&this.stateT>(this.gear.fond?1.6:1.2);l&&this.stateT>.5&&!o?this.plan=this._plan(l):!l&&c&&Math.random()<this._biteRate()*e&&(this.plan=this._plan(null));return}if(r.t-=e,r.phase==="gap"&&r.t<=0&&i==="alevin"&&!r.ran){r.ran=!0,r.phase="run",r.t=1.8+Math.random()*1.2;let c=Math.random()*Math.PI*2;r.dir={x:Math.cos(c),z:Math.sin(c)},this.progress.useVif(),this.refreshGear(),this.audio.tick(),this.fx.ring(this.term.x,this.term.z,.3),this.emit("run"),this.emit("toast",{text:"Le flotteur part sur le c\xF4t\xE9\u2026 Un carnassier a pris le vif. Attends qu'il plonge !",kind:"info",dur:r.t});return}if(r.phase==="run"){if(this.term.x+=r.dir.x*e*.5,this.term.z+=r.dir.z*e*.5,r.t>0)return;r.t=0,r.phase="gap"}if(r.phase==="gap"&&r.t<=0)if(r.nibbles>0)r.phase="nibble",r.t=.35,r.nibbles--,this.gear.fond?this.audio.bell(.35):(this.audio.tick(),this.fx.ring(this.term.x,this.term.z,.12)),this.emit("nibble");else{r.phase="take",r.t=r.window,this.audio.chime("bite"),i==="mouche"?(this.fx.ring(this.term.x,this.term.z,.4),this.fx.splash(this.term.x,this.term.z,8,.45),this.audio.plop(.3,12)):this.gear.float?(this.fx.ring(this.term.x,this.term.z,.3),this.audio.plop(.15,12)):this.gear.fond?(this.audio.bell(1),r.fish.sp.fight>.9&&this.audio.tick()):this.audio.tick(),this.emit("bite",r.fish);let c=this.gear.fond&&(r.fish.sp.id==="carpe"||r.fish.sp.id==="reine"),h=i==="cuillere"?"\xC7a tape ! Ferre !":c?"D\xE9part ! Le scion plonge : ferre !":this.gear.fond?"Le scion plonge ! Ferre !":"Touche ! Ferre !";this.emit("toast",{text:h,kind:"bite",dur:r.window})}else r.phase==="nibble"&&r.t<=0?(r.phase="gap",r.t=.7+Math.random()*1.1):r.phase==="take"&&r.t<=0&&(this.plan=null,this.scare=2,this.emit("late"),this.emit("toast",{text:"Trop tard : il a recrach\xE9 l'app\xE2t. Clique d\xE8s que \xE7a mord !",kind:"warn"}))}_updateFight(e){let t=this.fight,i=this.player,s=this.holding,r=t.D;t.step(e,{reel:s,lean:this.lean}),s&&t.D<r&&(this.stats.reelGain+=r-t.D),t.counter>.4&&(this.stats.counterT+=e),t.tension>.82&&(this.stats.high=!0),this.stats.high&&t.tension<.6&&(this.stats.relaxed=!0);for(let m of t.events)m==="jump"&&(this.fx.splash(this.fishPos.x,this.fishPos.z,14,.9),this.fx.ring(this.fishPos.x,this.fishPos.z,.6),this.audio.plop(.7,t.D),this.emit("jump")),m==="splash"&&(this.fx.splash(this.fishPos.x,this.fishPos.z,16,1),this.fx.ring(this.fishPos.x,this.fishPos.z,.7),this.audio.plop(.9,t.D)),(m==="nearbreak"||m==="nearslack"||m==="nearsnag")&&this.emit("near",m);let o=this.fishBaseYaw+t.side*.55*Math.min(1,10/Math.max(t.D,4)),a=i.pos.x+Math.sin(o)*t.D,l=i.pos.z+Math.cos(o)*t.D,c;if(t.jumpT>0){let m=1-t.jumpT;c=Math.sin(Math.PI*m)*(.45+.25*Math.cbrt(t.kg))}else c=-ct.lerp(.25,1.3,t.stam)*ct.smoothstep(t.D,3,9)-.15,c=Math.max(c,Math.min(-.15,this.field.sample(a,l)+.3));let h=(a-this.fishPos.x)/Math.max(e,.001),u=(l-this.fishPos.z)/Math.max(e,.001);Math.hypot(h,u)>.25&&(this.fishHeading+=Mp(Math.atan2(h,u)-this.fishHeading)*(1-Math.exp(-e*4))),this.fishPos.set(a,c,l);let d=this.fishMesh,f=d.userData.anim;d.position.copy(this.fishPos),d.rotation.set(t.jumpT>0?-Math.cos(Math.PI*(1-t.jumpT))*.9:0,this.fishHeading,t.jumpT>0?.5:0,"YXZ"),f.uSwim.value+=e*(t.mode==="rush"?16:t.jumpT>0?20:8),f.uAmp.value=t.mode==="rush"||t.jumpT>0?1:.55,f.uBend.value=t.jumpT>0?Math.sin(this.time*18)*.6:0;let p=Math.atan2(-(a-i.pos.x),-(l-i.pos.z));i.yaw+=Mp(p-i.yaw)*(1-Math.exp(-e*1.4));let _=Math.max(-.32,-Math.atan2(i.camera.position.y-.2,Math.max(t.D,2))+.04);if(i.pitch+=(_-i.pitch)*(1-Math.exp(-e*.8)),t.result)if(t.result==="landed")this._set("landing"),this.landT=0,this.landFrom=this.camera.worldToLocal(d.position.clone()),this.camera.add(d),d.position.copy(this.landFrom),this.fx.splash(a,l,18,1),this.fx.ring(a,l,.6),this.audio.plop(.8,4);else{let m=this.fish;this.audio.snap(),this.audio.chime("fail"),this.emit("toast",{text:t.reason,kind:"warn",dur:4.5}),this.emit("lost",{result:t.result,fish:m}),this._dropFish(),this.fight=null,t.result==="unhook"?(this.term.set(a,0,l),this._set("retrieve")):(this._set("ready"),this.term.copy(this.tackle.tip),this.termPrev.copy(this.term))}return s&&!t.slack}_holdPos(){let e=this._hold||(this._hold=new C),t=window.innerWidth||960,i=window.innerHeight||540,s=Math.tan(ct.degToRad(this.camera.fov)/2),r=s*t/i,o=this.fish?this.fish.cm/100:.3,a=t<=700&&i>t,l=t>i&&i<560&&document.body.classList.contains("touch"),c=a?0:l?Math.min(300,t*.42)+24:Math.min(360,t*.45),h=a?Math.min(360,i*.45):0,u=(t-c)/t,d=(i-h)/i,f=Math.max(.55,o/(2*.78*r*u),o*.3/(2*.7*s*d)),p=(t-c)/2/t*2-1,_=1-(i-h)/2/i*2;return e.set(p*f*r,_*f*s-.06,-f),e}_updateLanding(e){this.landT+=e/1.1;let t=Math.min(1,this.landT),i=this.fishMesh,s=t*t*(3-2*t);i.position.lerpVectors(this.landFrom,this._holdPos(),s),i.position.y+=Math.sin(Math.PI*t)*.5,i.rotation.set(0,Math.PI/2,.2*(1-s));let r=i.userData.anim;r.uSwim.value+=e*18,r.uAmp.value=1,t>=1&&(this.fight=null,this.decided=!1,this.result=null,this._set("caught"),this.audio.chime("catch"),this.emit("landed",{fish:this.fish,...this.preview(this.fish)}))}_updateCaught(e){let t=this.fishMesh;if(this.player.pitch+=(-.06-this.player.pitch)*(1-Math.exp(-e*2)),!t)return;let i=t.userData.anim,s=Math.max(0,Math.sin(this.time*.9))**8;if(i.uSwim.value+=e*(6+s*20),i.uAmp.value=.15+s*.9,i.uBend.value=Math.sin(this.time*.7)*.15,!this.releaseAnim){let o=this._holdPos();t.position.set(o.x,o.y+Math.sin(this.time*1.4)*.01,o.z),t.rotation.set(.05,Math.PI/2+Math.sin(this.time*.6)*.15,.08);return}let r=this.releaseAnim;if(r.t+=e,r.keep?(t.position.y-=e*1.4,t.rotation.z+=e*1.5):(t.position.z-=e*1.6,t.position.y-=e*1.1,i.uAmp.value=1),r.t>.7){if(!r.keep){let o=this.camera.localToWorld(t.position.clone()),a=this._v.set(-Math.sin(this.player.yaw),0,-Math.cos(this.player.yaw)),l=this.player.pos.x+a.x*2.5,c=this.player.pos.z+a.z*2.5;this.fx.splash(l,c,12,.7),this.fx.ring(l,c,.5),this.audio.plop(.5,3)}this._dropFish(),this.releaseAnim=null,this.fish=null,this._set("ready"),this.term.copy(this.tackle.tip),this.termPrev.copy(this.term)}}_drawLine(){let e=this.tackle,t=this.state,i=this.term,s=e.tip;if(t==="fight"||t==="landing"){let o=t==="fight"?this.fishPos:this.fishMesh.getWorldPosition(this._v),a=this.fight,l=a?a.slack:0;if(o.y<0&&t==="fight"){let c=Math.hypot(o.x-s.x,o.z-s.z),h=Math.min(.35,-o.y*.9/Math.max(c,1)),u=new C(o.x+(s.x-o.x)*h,.004,o.z+(s.z-o.z)*h);e.updateLine(o,l>0?Math.min(2.2,.3+l*.8):.02,u)}else e.updateLine(o,0,null);return}if((t==="waiting"||t==="retrieve")&&(this.baitId==="cuillere"||this.gear.fond)&&i.y<-.05){let o=Math.hypot(i.x-s.x,i.z-s.z),a=Math.min(.5,-i.y*1.2/Math.max(o,1)),l=new C(i.x+(s.x-i.x)*a,.004,i.z+(s.z-i.z)*a);e.updateLine(i,this.gear.fond?.01:.05,l);return}let r=0;t==="waiting"&&(r=Math.hypot(i.x-s.x,i.z-s.z)*(this.holding?.02:.09)),t==="flying"&&(r=.3),e.updateLine(this.state==="caught"?s:i,r,null)}_placeTerminal(e){let t=this.tackle,i=this.state,s=this.term,r=i==="fight"||i==="landing"||i==="caught"||i==="off";if(t.float.visible=t.lure.visible=t.fly.visible=t.bomb.visible=!1,r||!t.visible)return;let o=t.terminal;if(!o)return;o.visible=!0,o.position.copy(s),o.rotation.set(0,0,0);let a=this.camera.position.distanceTo(s),l=Math.min(3.6,1+Math.max(0,a-4)*.1);if(o===t.float){let c=s.y,h=t.floatSize;if(o.scale.setScalar(1.5*l*h),i==="waiting"){let u=l*h,d=this.gear.balance||{state:"moyen",nibble:.7},f={parfait:-.042,moyen:-.006,sous:.004,coule:0}[d.state];c=(.008*Math.sin(this.time*1.7)+f)*u;let p=d.state==="sous"?1.3:0,_=this.plan;if(_&&_.phase==="nibble"&&(c-=.035*u*d.nibble*Math.sin((.35-_.t)/.35*Math.PI)),_&&_.phase==="run"&&(c-=.03*u,p=Math.max(p*.5,.35+Math.sin(this.time*9)*.08)),_&&_.phase==="take"){let m=Math.min(1,(_.window-_.t)/(d.state==="sous"?.6:.25));c-=.22*u*m,p*=1-m,s.x+=Math.sin(this.time*3)*e*.15}d.state==="coule"&&(c=-Math.min(.6,this.sinkT*.22)*u-.04*u),o.rotation.z=Math.sin(this.time*1.1)*.06+p,o.position.y=c}else i!=="flying"&&(o.rotation.z=ct.clamp(this.termVel.x*.2,-.6,.6));t.floatBase.value=o.position.y,o.material.emissiveIntensity=.55/Math.max(this.exposure,.2)}else if(o===t.lure)t.blade.rotation.z+=e*(i==="waiting"&&this.holding?30:i==="flying"?20:2),o.rotation.y=this.player.yaw;else if(o===t.fly){o.scale.setScalar(1.7*l),i==="waiting"&&(o.position.y=this.plan&&this.plan.phase==="take"?-.08:.004),o.children[1].material.emissiveIntensity=.3/Math.max(this.exposure,.2);let c=t.bomb;c.visible=!0;let h=this.player.pos,u=h.x-s.x,d=h.z-s.z,f=Math.max(.01,Math.hypot(u,d)),p=i==="flying"?.25:Math.min(1.5,f*.4);c.position.set(s.x+u/f*p,i==="flying"?s.y+.05:.002,s.z+d/f*p),c.scale.setScalar(l*t.bombSize)}}};var It=n=>document.getElementById(n),fn=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Cc=class{constructor(e){this.touch=e,this.el={prompt:It("prompt"),power:It("power"),powerFill:It("powerFill"),fight:It("fightbox"),tfill:It("tfill"),fdist:It("fdist"),fmsg:It("fmsg"),fleft:It("fleft"),fright:It("fright"),sfill:It("sfill"),lean:It("leanDot"),toast:It("toast"),card:It("card"),lvl:It("lvlChip"),lvlFill:It("lvlFill"),lvlTxt:It("lvlTxt"),bait:It("baitChip"),journal:It("journal"),bag:It("bag"),jbody:It("jbody"),bbody:It("bbody"),tdrag:It("tdrag")},this.toastT=0,this.cardT=0}key(e,t){return this.touch?t:e}prompt(e,t,i){let s=(o,a)=>this.key(o,a),r="";e==="off"?r=s("<kbd>F</kbd> sortir la canne","Touche <b>Canne</b> pour p\xEAcher"):e==="ready"?r=s("Maintiens <kbd>clic</kbd> ou <kbd>E</kbd> pour armer \xB7 <kbd>B</kbd> montage \xB7 <kbd>F</kbd> ranger","Maintiens <b>Action</b> pour armer le lancer"):e==="charging"?r=s("Rel\xE2che pour lancer","Rel\xE2che pour lancer"):e==="waiting"?i&&i.gear&&i.gear.fond?r=s("Surveille le scion, le bout de la canne \xB7 <kbd>clic</kbd> quand il plonge \xB7 <kbd>R</kbd> ramener","Surveille le scion (le bout de la canne) \xB7 touche <b>Action</b> quand il plonge"):t==="ver"||t==="asticot"||t==="mais"?r=s("Surveille le bouchon \xB7 <kbd>clic</kbd> quand il coule \xB7 maintiens pour ramener \xB7 <kbd>R</kbd> tout ramener","Touche <b>Action</b> quand le bouchon coule \xB7 <b>Ramener</b> pour relancer"):t==="alevin"?r=s("P\xEAche au vif : quand le flotteur part sur le c\xF4t\xE9, attends qu'il plonge, puis <kbd>clic</kbd> \xB7 <kbd>R</kbd> ramener","Quand le flotteur part, attends qu'il plonge, puis touche <b>Action</b>"):t==="cuillere"?r=s("Maintiens <kbd>clic</kbd> pour mouliner doucement \xB7 re-clique quand \xE7a tape \xB7 <kbd>R</kbd> ramener","Maintiens <b>Action</b> pour mouliner \xB7 re-touche quand \xE7a tape"):r=s("Ferre d\xE8s que l'eau \xE9clate sur la mouche \xB7 <kbd>R</kbd> ramener","Touche <b>Action</b> d\xE8s que l'eau \xE9clate sur la mouche"):e==="fight"?r=s("Maintiens <kbd>clic</kbd> pour mouliner \xB7 rel\xE2che dans le rouge \xB7 penche la canne avec la souris ou <kbd>Q</kbd>/<kbd>D</kbd>","Maintiens <b>Action</b> pour mouliner \xB7 glisse le doigt pour pencher la canne"):e==="retrieve"?r="On ram\xE8ne la ligne\u2026":e==="caught"&&(r=""),r!==this._lastPrompt&&(this.el.prompt.innerHTML=r,this._lastPrompt=r),this.el.prompt.classList.toggle("show",!!r)}power(e){let t=e!==null;this.el.power.classList.toggle("show",t),t&&(this.el.powerFill.style.transform=`scaleY(${e.toFixed(3)})`)}fight(e,t){let i=!!e;if(this.el.fight.classList.toggle("show",i),!i)return;let s=Math.min(1.15,e.tension)/1.15;this.el.tfill.style.transform=`scaleX(${s.toFixed(3)})`,this.el.tfill.className=e.tension>.92?"red":e.tension>.72?"amber":"",this._slip!==e.slip&&(this._slip=e.slip,this.el.tdrag.style.left=(Math.min(1,e.slip/1.15)*100).toFixed(1)+"%"),this.el.tdrag.classList.toggle("on",!!e.slipping),this.el.fdist.textContent=Math.max(0,e.D).toFixed(1).replace(".",",")+" m",this.el.sfill.style.transform=`scaleX(${e.stam.toFixed(3)})`;let r="";e.slack>0?r="Fil mou ! Mouline vite":e.slipping&&e.slip>1?r="Frein trop serr\xE9 : le fil va casser !":e.jumpT>0?r="Il saute ! Ne mouline pas":e.tension>.92?r="Trop tendu : rel\xE2che !":Math.abs(e.side)>.45?r=e.side<0?"Il tire \xE0 gauche : penche \xE0 droite":"Il tire \xE0 droite : penche \xE0 gauche":e.mode==="rush"?r="Il part en fl\xE8che !":r="Mouline !",r!==this._lastMsg&&(this.el.fmsg.textContent=r,this._lastMsg=r),this.el.fleft.classList.toggle("on",e.side<-.45),this.el.fright.classList.toggle("on",e.side>.45),this.el.fight.classList.toggle("good",e.counter>.4),this.el.lean.style.transform=`translateX(${(t*46).toFixed(1)}px)`}toast(e,t="info",i=2.6){let s=this.el.toast;s.textContent=e,s.className="show "+t,this.toastT=i}tick(e){this.toastT>0&&(this.toastT-=e,this.toastT<=0&&(this.el.toast.className="")),this.cardT>0&&(this.cardT-=e,this.cardT<=0&&this.hideCard())}level(e){let t=e,i=t.xpNext,s=i?(t.d.xp-t.xpLevelStart)/(i-t.xpLevelStart):1;this.el.lvlTxt.textContent=`Niv. ${t.level}`,this.el.lvlFill.style.transform=`scaleX(${Math.max(0,Math.min(1,s)).toFixed(3)})`,this.el.lvl.title=i?`${t.d.xp} / ${i} XP`:`${t.d.xp} XP`}bait(e,t){this.el.bait.textContent=dp(e)+(e.mode==="flotteur"&&e.bait==="alevin"?` \xB7 ${t} vif${t>1?"s":""}`:"")}showCard(e,t){let i=this.el.card,s=e.sp,r=s.legendary?"L\xE9gendaire !":t.newSpecies?"Nouvelle esp\xE8ce !":t.record?"Nouveau record !":"";i.innerHTML=`
      ${r?`<div class="cbadge">${r}</div>`:""}
      <h3>${fn(s.name)}</h3>
      <p class="latin">${fn(s.latin)}</p>
      <div class="cstats"><div><b>${gu(e.kg)}</b><span>poids</span></div><div><b>${xu(e.cm)}</b><span>longueur</span></div></div>
      <p class="cdesc">${fn(s.desc)}</p>
      <div class="cact">
        <button id="keepBtn">Garder <kbd>G</kbd></button>
        <button id="relBtn" class="primary">Rel\xE2cher <kbd>R</kbd></button>
      </div>
      <p class="chint">Rel\xE2cher rapporte 25 % d'XP en plus.</p>
      <div class="cres" id="cres"></div>`,i.classList.add("show"),this.cardT=0}cardResult(e){let t=It("cres");if(!t)return;let i=[`<b>+${e.xp} XP</b>${e.keep?" \xB7 gard\xE9 dans ta bourriche":" \xB7 rel\xE2ch\xE9, merci pour lui !"}`];e.levelUp&&i.push(`<b>Niveau ${e.levelUp} !</b>`),e.vif&&i.push(`Mis dans ton seau \xE0 vifs (${e.vifs})`),e.vifGift&&i.push("Cadeau : <b>6 alevins</b> pour p\xEAcher au vif !");for(let s of e.unlocked.slice(0,4))i.push(`D\xE9bloqu\xE9 : <b>${fn(s)}</b>${this.touch?"":" (atelier : <kbd>B</kbd>)"}`);e.unlocked.length>4&&i.push(`\u2026 et ${e.unlocked.length-4} autre${e.unlocked.length>5?"s":""} dans l'atelier`);for(let s of e.done)i.push(`D\xE9fi r\xE9ussi : <b>${fn(s.name)}</b> (+${s.xp} XP)`);t.innerHTML=i.map(s=>`<p>${s}</p>`).join(""),this.el.card.classList.add("decided"),this.cardT=3.2+e.done.length*.8+Math.min(5,e.unlocked.length)*.8+(e.vif||e.vifGift?.8:0)}hideCard(){this.el.card.classList.remove("show","decided"),this.cardT=0}renderJournal(e){let t=e,i=t.d,s=Dn.map(a=>{let l=i.journal[a.id],c=a.look,h=`background:linear-gradient(180deg,${c.back},${c.side} 55%,${c.belly})`;return l?`<div class="jcard"><div class="sw" style="${h}"></div><div><h4>${fn(a.name)} <span class="n">\xD7${l.n}</span></h4>
        <p class="latin">${fn(a.latin)}</p>
        <p>Record : <b>${gu(l.kg)}</b> \xB7 ${xu(l.cm)}</p></div></div>`:`<div class="jcard unknown"><div class="sw"></div><div><h4>${a.legendary?"L\xE9gende ?":"Esp\xE8ce inconnue"}</h4>
          <p class="hint">${fn(dy(a))}</p></div></div>`}).join(""),r=Oo.map(a=>`<li class="${i.challenges[a.id]?"ok":""}"><span class="tick" aria-hidden="true"></span><b>${fn(a.name)}</b> ${fn(a.desc)} <span class="xp">+${a.xp} XP</span></li>`).join(""),o=t.xpNext;this.el.jbody.innerHTML=`
      <p class="jstats">Niveau <b>${t.level}</b> \xB7 ${i.xp}${o?" / "+o:""} XP \xB7 ${i.catches} prise${i.catches>1?"s":""} \xB7 ${i.released} rel\xE2ch\xE9${i.released>1?"s":""} \xB7 ${i.kept} gard\xE9${i.kept>1?"s":""}</p>
      <div class="jgrid">${s}</div>
      <h3>D\xE9fis</h3><ul class="jch">${r}</ul>`}open(e,t){let i=e==="journal"?this.el.journal:this.el.bag;i.hidden=!t}isOpen(e){return!(e==="journal"?this.el.journal:this.el.bag).hidden}},uy={ver:"au ver",cuillere:"\xE0 la cuill\xE8re",mouche:"\xE0 la mouche",alevin:"au vif",asticot:"aux asticots",mais:"au ma\xEFs",bouillette:"\xE0 la bouillette"};function dy(n){let e=Object.entries(n.baits).sort((r,o)=>o[1]-r[1])[0][0];if(n.id==="reine")return"On parle d'une ombre \xE9norme qui fouille la vase la nuit\u2026 et qui ne regarde que les bouillettes.";if(n.legendary)return"Une rumeur parle d'un \xE9clat dor\xE9 au cr\xE9puscule, au-dessus des eaux profondes.";let t=n.depth[0]>=6?"au plus profond du lac":n.depth[0]>=4?"en eau profonde":n.depth[1]<=5?"pr\xE8s du bord":"\xE0 mi-profondeur",i=n.layer>=.98?", app\xE2t pos\xE9 au fond":n.layer>=.75?", app\xE2t pr\xE8s du fond":n.layer<=.35?", app\xE2t pr\xE8s de la surface":"",s=n.onlyNight?", seulement la nuit":n.night?", surtout la nuit":"";return`Indice : plut\xF4t ${t}${i}, ${uy[e]}${s}.`}var Sp="lac-peche-v1",fy=12;function wp(){return{xp:0,journal:{},kept:0,released:0,catches:0,rig:{...ji},vifs:0,vifGift:!1,guideDone:!1,gift:!1,challenges:{},tuto:0,tutoDone:!1,log:[]}}var Pc=class{constructor(){this.d=wp();try{let e=localStorage.getItem(Sp);if(e){let t=JSON.parse(e);if(Object.assign(this.d,t),!t.rig){let i=t.bait==="cuillere"?"cuillere":t.bait==="mouche"?"mouche":"perche";this.d.rig=Ho(i,this.level,this.d.gift)||{...ji},t.rod==="carbone"&&this.level>=4&&(this.d.rig.rod="carbone")}}}catch{}this.d.rig=Is(this.d.rig,this.level,this.d.gift),this._vifGift()}save(){try{localStorage.setItem(Sp,JSON.stringify(this.d))}catch{}}get level(){return hp(this.d.xp)}get xpLevelStart(){return ko[this.level-1]}get xpNext(){return ko[this.level]??null}has(e,t){return Vt(e,t,this.level,this.d.gift)}_vifGift(){return!this.d.vifGift&&this.has("bait","alevin")?(this.d.vifGift=!0,this.d.vifs=Math.max(this.d.vifs,6),!0):!1}useVif(){return this.d.vifs<=0?!1:(this.d.vifs--,this.save(),!0)}setRig(e,t=!0){return this.d.rig=Is(e,this.level,this.d.gift),t&&this.save(),this.d.rig}addCatch(e,t,i){let s=this.d,r=e.sp,o=new Set(zo(this.level,s.gift)),a=this.level,l=s.journal[r.id]||(s.journal[r.id]={n:0,kg:0,cm:0}),c=l.n===0,h=!c&&e.kg>l.kg;l.n++,e.kg>l.kg&&(l.kg=e.kg,l.cm=e.cm),s.catches++,t?s.kept++:s.released++;let u=r.xp*(.6+.8*(e.kg-r.min)/(r.max-r.min));c&&(u*=1.5),h&&(u*=1.3),t||(u*=1.25),u=Math.max(1,Math.round(u)),s.xp+=u;let d=!1;t&&(r.id==="gardon"||r.id==="perche")&&e.kg<=.2&&this.has("bait","alevin")&&s.vifs<fy&&(s.vifs++,d=!0);let f=[],p=g=>{if(!s.challenges[g]){s.challenges[g]=!0;let y=Oo.find(w=>w.id===g);s.xp+=y.xp,f.push(y)}};p("first"),e.kg>=1&&p("kilo"),r.id==="brochet"&&i.bait==="cuillere"&&p("pike_spoon"),r.id==="brochet"&&i.bait==="alevin"&&p("pike_live"),(r.id==="truite"||r.id==="doree")&&i.bait==="mouche"&&p("trout_fly"),i.sunY<-.01&&p("dusk"),s.released>=5&&p("release5"),["gardon","perche","truite","brochet","omble"].every(g=>s.journal[g])&&p("all"),r.id==="doree"&&p("legend"),(r.id==="carpe"||r.id==="tanche"||r.id==="reine")&&i.mode==="fond"&&p("fond"),e.kg>=5&&p("heavy"),r.id==="lotte"&&p("night"),r.id==="cristivomer"&&p("deep"),Dn.filter(g=>!g.legendary).every(g=>s.journal[g.id])&&p("all2"),r.id==="reine"&&p("queen"),s.log.unshift({id:r.id,kg:+e.kg.toFixed(3),cm:Math.round(e.cm),kept:t}),s.log.length=Math.min(s.log.length,12);let _=zo(this.level,s.gift).filter(g=>!o.has(g)),m=this._vifGift();return this.save(),{xp:u,newSpecies:c,record:h,done:f,levelUp:this.level>a?this.level:0,unlocked:_,vif:d,vifGift:m,vifs:s.vifs}}finishGuide(){let e=this.d,t=!e.guideDone,i=new Set(zo(this.level,e.gift)),s=this.level;e.guideDone=!0;let r=null;e.challenges.rig||(e.challenges.rig=!0,r=Oo.find(l=>l.id==="rig"),e.xp+=r.xp);let o=zo(this.level,e.gift).filter(l=>!i.has(l)),a=this._vifGift();return this.save(),{first:t,challenge:r,levelUp:this.level>s?this.level:0,unlocked:o,vifGift:a}}speciesList(){return Dn.map(e=>({sp:e,j:this.d.journal[e.id]||null}))}reset(){this.d=wp(),this.save()}};var en=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),py=new Set(["line","float","hook","spoon","bombette","plomb","lead","depth","drag"]),Ep={ver:"tous poissons",asticot:"gardon, chevesne",mais:"carpe, tanche",bouillette:"grosses carpes",alevin:"brochet"},qo=n=>(n<2?Math.round(n*100)/100:Math.round(n*10)/10).toString().replace(".",",")+" g",cs=n=>Math.max(0,Math.min(100,n*100)).toFixed(1)+"%",Qi=[{id:"intro",title:"Monter sa canne",text:"Monter une canne, c'est assembler les pi\xE8ces dans l'ordre : la canne, le moulinet, le fil qu'on passe dans les anneaux, puis le flotteur, les plombs, le bas de ligne, l'hame\xE7on et l'app\xE2t. Ensuite on r\xE8gle la profondeur et le frein. On le fait ensemble, pi\xE8ce par pi\xE8ce, et le sch\xE9ma montre chaque \xE9tape.",btn:"Commencer"},{id:"rod",sec:"rod",title:"La canne",text:"Choisis ta canne. Regarde sa <b>puissance</b> (par exemple 2\u201312 g) : c'est le poids qu'elle lance bien. Trop l\xE9ger, elle ne se plie pas et lance court. Trop lourd, elle peut casser. Pour p\xEAcher au flotteur, la canne bambou est parfaite.",ok:n=>n.g.touched.rod,okText:n=>`${n.rod.name} : elle lance bien de ${n.rod.cw[0]} \xE0 ${n.rod.cw[1]} g. Retiens ces chiffres, on va peser le montage.`},{id:"reel",sec:"reel",title:"Le moulinet",text:"Fixe le moulinet sous la canne. Son chiffre (1000, 2500, 4000) est sa taille : plus il est gros, plus il contient de fil et plus son <b>frein</b> peut serrer fort. Un 2500 va bien avec une canne l\xE9g\xE8re.",ok:n=>n.g.touched.reel,okText:n=>`${n.reel.name} fix\xE9 : son frein serre jusqu'\xE0 ${n.reel.maxDrag} kg.`},{id:"line",sec:"line",title:"Le fil",text:"Remplis la bobine avec le <b>corps de ligne</b>. Plus le fil est \xE9pais, plus il est solide, mais plus les poissons le voient et moins tu lances loin. Pour d\xE9buter, 0,18 mm (3,6 kg) est un bon choix.",ok:n=>n.g.touched.line,okText:n=>`${ai(n.rig.line)} : il tient ${mi(n.mainKg)}. Ta bobine en contient environ ${n.capacity} m.`},{id:"thread",title:"Passer le fil dans les anneaux",text:"Passe le fil dans les anneaux, du plus gros (pr\xE8s du moulinet) au plus petit (le scion, au bout). <b>Touche les anneaux dans l'ordre</b>, sur le sch\xE9ma ou ci-dessous : du plus gros au plus petit.",ok:n=>n.g.threaded>=5,okText:()=>"Le fil passe dans tous les anneaux jusqu'au scion. Un anneau oubli\xE9 et le fil frotte, s'use et casse."},{id:"float",sec:"float",title:"Le flotteur",text:"Enfile le flotteur sur le fil. Son poids en grammes est sa <b>portance</b> : le poids de plomb qu'il peut porter. Petit flotteur : plus sensible. Gros flotteur : plus stable, il porte plus loin et il est obligatoire pour un vif. Prends un 2 g.",ok:n=>n.g.touched.float,okText:n=>`Flotteur de ${n.rig.float} g : il peut porter environ ${n.rig.float} g de plomb.`},{id:"lead",sec:"lead",title:"La plomb\xE9e",text:"Pince les plombs sous le flotteur. C'est le plus important pour bien <b>g\xE9rer le poids</b> : vise 85 \xE0 100 % de sa portance, pour que seule l'antenne d\xE9passe de l'eau. Pas assez : il se couche et les touches se voient mal. Trop : il coule. Regarde le flotteur sur le sch\xE9ma.",ok:(n,e)=>e.balance&&e.balance.state==="parfait",hint:n=>({sous:"Il est couch\xE9 : ajoute du plomb.",moyen:"Il d\xE9passe encore trop : un peu plus de plomb.",coule:"Trop de plomb : il coule ! Enl\xE8ves-en un peu."})[n.balance.state],okText:n=>`${qo(n.rig.lead)} pour un flotteur de ${n.rig.float} g : seule l'antenne d\xE9passe. La moindre touche le fera bouger.`},{id:"term",sec:"leader",also:["hook"],title:"Bas de ligne et hame\xE7on",text:"Attache le <b>bas de ligne</b> : un fil un peu plus fin au bout de la ligne. Il est plus discret, et si tu accroches le fond, tu ne perds que lui. Puis choisis l'<b>hame\xE7on</b> : plus le num\xE9ro est grand, plus il est petit. N\xB016 pour les gardons, n\xB012 pour les perches, n\xB04 pour les vifs.",ok:n=>n.rig.leader!=="aucun"&&n.g.touched.hook,hint:(n,e)=>e.rig.leader==="aucun"?"Choisis un bas de ligne.":"Choisis un hame\xE7on.",okText:n=>`Bas de ligne ${n.rig.leader==="acier"?"en acier":"fluoro de "+ai(n.leaderD)}, hame\xE7on n\xB0${n.rig.hook}.`},{id:"bait",sec:"bait",title:"L'app\xE2t",text:"Accroche l'app\xE2t sur l'hame\xE7on. Le ver pla\xEEt \xE0 presque tous les poissons. L'alevin, un petit poisson vivant, attire les brochets. Il se d\xE9bloque au niveau 2.",ok:n=>n.g.touched.bait,okText:n=>n.rig.bait==="alevin"?"Vif piqu\xE9 par la l\xE8vre : il reste vivant et nage sous le flotteur.":"Ver bien piqu\xE9 : la pointe de l'hame\xE7on d\xE9passe un peu pour bien ferrer."},{id:"depth",sec:"depth",title:"La profondeur",text:"R\xE8gle la <b>profondeur</b> : la distance entre le flotteur et l'hame\xE7on. Au bout du ponton, il y a environ 4 \xE0 6 m d'eau. R\xE8gle entre 2,5 et 3,5 m pour p\xEAcher entre deux eaux, l\xE0 o\xF9 chassent les perches. Apr\xE8s chaque lancer, la sonde t'indique le fond.",ok:n=>n.rig.depth>=2.45&&n.rig.depth<=3.55,hint:(n,e)=>e.rig.depth<2.45?"Un peu plus profond.":"Un peu moins profond.",okText:n=>`Ton app\xE2t p\xEAchera \xE0 ${Zt(n.rig.depth)} m sous la surface.`},{id:"drag",sec:"drag",title:"Le frein",text:"R\xE8gle le <b>frein</b> du moulinet : quand un poisson tire fort, il laisse filer du fil avant que le fil casse. La r\xE8gle : environ <b>un tiers</b> de la solidit\xE9 du maillon le plus faible. Trop serr\xE9 : le fil casse. Trop desserr\xE9 : tu ne ram\xE8nes jamais le poisson.",ok:(n,e)=>e.dragRatio>=.245&&e.dragRatio<=.405,hint:n=>n.dragRatio<.245?`Serre un peu (vise ${Zt(n.strength/3)} kg).`:`Desserre un peu (vise ${Zt(n.strength/3)} kg).`,okText:n=>`Frein \xE0 ${mi(n.rig.drag)} : il glisse bien avant les ${mi(n.strength)} qui cassent le fil. En combat, le trait blanc de la jauge de tension montre ce r\xE9glage.`},{id:"end",title:"Ta canne est mont\xE9e !",text:"Bravo ! Regarde les conseils du moniteur : tout est au vert. Reviens ici quand tu veux pour changer de montage selon le poisson que tu cherches. Les montages tout pr\xEAts t'aident aussi. Ferme l'atelier et va p\xEAcher !",btn:"Terminer"}],Hi=Object.fromEntries(Qi.map((n,e)=>[n.id,e])),Fr=520,Un=250,Ve=112,pt=330,Ic=28*Math.PI/180,Tp=[46,104],Tu=[[.3,6.5],[.46,5],[.6,4],[.73,3.2],[.86,2.6]],my={bambou:3,lancer:2.4,carbone:3.6,feeder:3.6},gy={bambou:"#b89a5a",lancer:"#45628c",carbone:"#26302c",feeder:"#2a5a3e"},xy={r1000:.82,r2500:1,r4000:1.2,r6000:1.38};function Ap(n,e,t,i){let s=r=>r.toFixed(1);if(n==="asticot"){let r="";for(let[o,a,l]of[[-2,4,-20],[3,7,25],[-1,10,-8]])r+=`<ellipse cx="${s(e+o)}" cy="${s(t+i*.5+a)}" rx="4.6" ry="1.9" fill="#efe6cf" stroke="#b9ab88" stroke-width=".5" transform="rotate(${l} ${s(e+o)} ${s(t+i*.5+a)})"/>`;return r}return n==="mais"?`<circle cx="${s(e+1)}" cy="${s(t+i*.4)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/><circle cx="${s(e+2)}" cy="${s(t+i*.4+6)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/>`:n==="bouillette"?`<line x1="${s(e)}" y1="${s(t+i*1.5)}" x2="${s(e-3)}" y2="${s(t+i*1.5+6)}" stroke="#d8d4c8" stroke-width=".8"/><circle cx="${s(e-4)}" cy="${s(t+i*1.5+11)}" r="6" fill="#c9855a" stroke="#8a4f2e" stroke-width=".8"/><circle cx="${s(e-6)}" cy="${s(t+i*1.5+9)}" r="1.4" fill="#e4b28a"/>`:`<path d="M${s(e-1)} ${s(t+1)} c6 3 -5 6 1 9 s-5 6 2 9 s-6 3 -2 7" fill="none" stroke="#d98a96" stroke-width="3" stroke-linecap="round"/>`}function vy(n,e){let t=n.rig,i=F=>e.gi===null||e.gi>=Hi[F],s=F=>e.hl===F?" hl":"",r=58*my[t.rod],o=Math.cos(Ic),a=-Math.sin(Ic),l=Math.sin(Ic),c=Math.cos(Ic),h=(F,N=0)=>[Tp[0]+o*r*F+l*N,Tp[1]+a*r*F+c*N],u=h(1),d=e.bottom,f=(Un-10-Ve)/Math.max(5,d+1.4),p=F=>Ve+F*f,_=F=>Math.max(.8,d+(F-pt)*.006),m=.7+(t.line-.14)*7,g=[];g.push(`<defs>
    <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21606b"/><stop offset="1" stop-color="#0d282c"/></linearGradient>
    <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0.47" stop-color="#e0471f"/><stop offset="0.47" stop-color="#f0ece0"/></linearGradient>
  </defs>`),g.push(`<rect x="0" y="${Ve}" width="${Fr}" height="${Un-Ve}" fill="url(#wg)"/>`);let y=`M0 ${p(_(0)).toFixed(1)}`;for(let F=40;F<=Fr;F+=40)y+=` L${F} ${(p(_(F))+Math.sin(F*.07)*2).toFixed(1)}`;g.push(`<path d="${y} L${Fr} ${Un} L0 ${Un}Z" fill="#3a3122"/>`),g.push(`<g fill="#5d4530"><rect x="14" y="${Ve-4}" width="6" height="${Un-Ve}"/><rect x="92" y="${Ve-4}" width="6" height="${Un-Ve}"/></g>`),g.push(`<rect x="0" y="${Ve-12}" width="128" height="8" rx="1.5" fill="#7a5a3a"/>`);let w=gy[t.rod],v=(F,N,O,X)=>{let H=h(F),q=h(N);return`<line x1="${H[0].toFixed(1)}" y1="${H[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${X}" stroke-width="${O}" stroke-linecap="round"/>`},S=v(0,.2,6.5,"#a8825a")+v(.2,.45,4.2,w)+v(.45,.75,3,w)+v(.75,1,1.9,w);if(t.rod==="bambou")for(let F=.3;F<1;F+=.14){let N=h(F,-2.6),O=h(F,2.6);S+=`<line x1="${N[0].toFixed(1)}" y1="${N[1].toFixed(1)}" x2="${O[0].toFixed(1)}" y2="${O[1].toFixed(1)}" stroke="#7e6532" stroke-width="1.2"/>`}if(Tu.forEach(([F,N],O)=>{let X=h(F,N+2),H=e.gi===null||e.gi>Hi.thread||O<e.threaded,q=e.gi===Hi.thread&&O===e.threaded;S+=`<circle class="ring${q?" next":""}" cx="${X[0].toFixed(1)}" cy="${X[1].toFixed(1)}" r="${N}" fill="none" stroke="${H?"#d8d6cf":"#8c8f8a"}" stroke-width="1.4"/>`,e.gi===Hi.thread&&(S+=`<circle data-ring="${O}" cx="${X[0].toFixed(1)}" cy="${X[1].toFixed(1)}" r="15" fill="transparent" class="hit"/><text class="rn" x="${X[0].toFixed(1)}" y="${(X[1]+N+13).toFixed(1)}">${O+1}</text>`)}),g.push(`<g class="part${s("rod")}${s("rings")}">${S}</g>`),i("rod")){let F=h(.56,-9);g.push(`<text class="lbl" x="${F[0].toFixed(1)}" y="${F[1].toFixed(1)}" text-anchor="middle" transform="rotate(-28 ${F[0].toFixed(1)} ${F[1].toFixed(1)})">${en(n.rod.short)} \xB7 ${n.rod.cw[0]}\u2013${n.rod.cw[1]} g</text>`)}let b=xy[t.reel]||1,x=h(.12,17*b);if(i("reel")){let[F,N]=x,O=10*b,X=h(.12,2),H=`<line x1="${X[0].toFixed(1)}" y1="${X[1].toFixed(1)}" x2="${F.toFixed(1)}" y2="${N.toFixed(1)}" stroke="#3b3d3f" stroke-width="3"/>`;H+=`<circle cx="${F.toFixed(1)}" cy="${N.toFixed(1)}" r="${O.toFixed(1)}" fill="#2f3234" stroke="#9a9c98" stroke-width="1.2"/>`,i("line")&&(H+=`<circle cx="${F.toFixed(1)}" cy="${N.toFixed(1)}" r="${(O*.68).toFixed(1)}" fill="none" stroke="#e8e5d8" stroke-width="${(O*.38).toFixed(1)}" opacity=".85"/>`),H+=`<circle cx="${F.toFixed(1)}" cy="${N.toFixed(1)}" r="${(O*.28).toFixed(1)}" fill="#c9cbc6" class="knob${e.hl==="drag"?" hl":""}"/>`,H+=`<line x1="${(F+O).toFixed(1)}" y1="${N.toFixed(1)}" x2="${(F+O+6).toFixed(1)}" y2="${(N+8).toFixed(1)}" stroke="#9a9c98" stroke-width="2"/><circle cx="${(F+O+6).toFixed(1)}" cy="${(N+8).toFixed(1)}" r="2.6" fill="#6a4a2a"/>`,g.push(`<g class="part${s("reel")}${s("drag")}">${H}</g>`),g.push(`<text class="lbl sm" x="${(F-4).toFixed(1)}" y="${(N+O+15).toFixed(1)}" text-anchor="middle">${en(n.reel.short)}</text>`)}let M=e.gi===null||e.gi>Hi.thread,L=[];if(i("thread")){L.push([x[0]+2,x[1]-10*b*.5]);let F=M?5:e.threaded;for(let N=0;N<F;N++){let[O,X]=Tu[N];L.push(h(O,X+2))}if(M)L.push(u);else if(F>0){let N=L[L.length-1];L.push([N[0]+4,N[1]+14])}}let R=`fill="none" stroke="#ecebe2" stroke-opacity=".9" stroke-width="${m.toFixed(2)}"`;L.length>1&&g.push(`<polyline class="part${s("line")}" points="${L.map(F=>F.map(N=>N.toFixed(1)).join(",")).join(" ")}" ${R}/>`),i("line")&&e.gi!==null&&e.gi<=Hi.line&&g.push(`<text class="lbl sm" x="${(x[0]+20).toFixed(1)}" y="${(x[1]+4).toFixed(1)}">Fil ${ai(t.line)}</text>`);let I=[],U=[],B=[],D=t.leader==="acier"?'stroke="#a7b0b5" stroke-width="1.7" stroke-dasharray="3 1.6"':t.leader==="fluoro"?`stroke="#a8e6ff" stroke-width="${Math.max(.6,m*.8).toFixed(2)}"`:`stroke="#ecebe2" stroke-width="${m.toFixed(2)}"`;if(n.mode==="flotteur"&&M&&i("float")){let F=Math.cbrt(t.float/2),N=4.2*F,O=10*F,X=12*F,H=i("lead")?n.balance.state:"sous",q=Ve+O*.25,Q=0;H==="parfait"&&(q=Ve+O-1),H==="sous"&&(q=Ve-1.5,Q=74),H==="coule"&&(q=Ve+30+O);let ge=Q?[pt-O,q]:[pt,q-O-X],Pe=[(u[0]+ge[0])/2,Math.max(u[1],ge[1])+26];U.push(`<path class="part${s("line")}" d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} Q${Pe[0].toFixed(1)} ${Pe[1].toFixed(1)} ${ge[0].toFixed(1)} ${ge[1].toFixed(1)}" ${R}/>`);let K=(ke,$e)=>(1-ke)*(1-ke)*u[$e]+2*(1-ke)*ke*Pe[$e]+ke*ke*ge[$e];B.push(`<text class="lbl sm" x="${(K(.45,0)-6).toFixed(1)}" y="${(K(.45,1)+4).toFixed(1)}" text-anchor="end">Fil ${ai(t.line)}</text>`);let te=_(pt),de=Math.min(t.depth,te),_e=Q?[pt+O*.9,q+2]:[pt,q+O+7*F],ne=p(de),we=pt;if(i("lead")){let ke=`<line x1="${_e[0].toFixed(1)}" y1="${_e[1].toFixed(1)}" x2="${pt}" y2="${(Q?_e[1]+6:_e[1]).toFixed(1)}" ${R}/>`,$e=i("term"),Ye=$e?Math.max(16,(ne-Ve)*.2):0,_t=Math.max(_e[1]+8,ne-Ye);ke+=`<line x1="${pt}" y1="${(Q?_e[1]+6:_e[1]).toFixed(1)}" x2="${pt}" y2="${_t.toFixed(1)}" ${R}/>`,t.depth>te+.05&&$e?(we=pt+Math.min(60,(t.depth-te)*f),ke+=`<line x1="${pt}" y1="${_t.toFixed(1)}" x2="${pt}" y2="${(ne-1).toFixed(1)}" ${D}/><line x1="${pt}" y1="${(ne-1).toFixed(1)}" x2="${we.toFixed(1)}" y2="${(p(_(we))-1).toFixed(1)}" ${D}/>`):$e&&(ke+=`<line x1="${pt}" y1="${_t.toFixed(1)}" x2="${pt}" y2="${ne.toFixed(1)}" ${D}/><circle cx="${pt}" cy="${_t.toFixed(1)}" r="1.8" fill="none" stroke="#cfcfcf" stroke-width="1"/>`);let Mt=Math.min(12,Math.round(t.lead/.25)),Ut=Ve+(_t-Ve)*.62,gt="";for(let Je=0;Je<Mt;Je++)gt+=`<circle cx="${pt}" cy="${(Ut+(Je-(Mt-1)/2)*5.2).toFixed(1)}" r="2.5" fill="#8d9296" stroke="#5c6064" stroke-width=".6"/>`;if(ke+=`<g class="part${s("lead")}">${gt}</g>`,I.push(ke),Mt&&B.push(`<text class="lbl sm" x="${pt+9}" y="${(Ut+4).toFixed(1)}">Plombs ${qo(t.lead)}</text>`),$e){let Je=t.depth>te+.05?p(_(we))-4:ne,ht=[4,5.5,7,9][n.hookSize-1],kt=`<path d="M${we.toFixed(1)} ${(Je-1).toFixed(1)} L${we.toFixed(1)} ${(Je+ht*.9).toFixed(1)} Q${we.toFixed(1)} ${(Je+ht*1.6).toFixed(1)} ${(we+ht*.6).toFixed(1)} ${(Je+ht*1.6).toFixed(1)} Q${(we+ht*1.15).toFixed(1)} ${(Je+ht*1.5).toFixed(1)} ${(we+ht*1.05).toFixed(1)} ${(Je+ht*.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;if(i("bait"))if(t.bait==="alevin"){let Dt=we+2,G=Je+ht*.9;kt=`<g><ellipse cx="${(Dt+13).toFixed(1)}" cy="${G.toFixed(1)}" rx="12" ry="4.2" fill="#c3ccc9"/><path d="M${(Dt+24).toFixed(1)} ${G.toFixed(1)} l7 -5 v10z" fill="#9fa9a6"/><circle cx="${(Dt+4).toFixed(1)}" cy="${(G-1).toFixed(1)}" r="1.1" fill="#1a1a1a"/><path d="M${(Dt+8).toFixed(1)} ${(G-3.5).toFixed(1)} h12" stroke="#7d8a86" stroke-width="1"/></g>`+kt}else kt+=Ap(t.bait,we,Je,ht);I.push(`<g class="part${s("hook")}${s("bait")}">${kt}</g>`);let ii=we+(t.bait==="alevin"&&i("bait")?40:14);B.push(`<text class="lbl sm" x="${ii.toFixed(1)}" y="${(Je+6).toFixed(1)}">Hame\xE7on n\xB0${t.hook}${i("bait")?" \xB7 "+Ps[t.bait].toLowerCase():""}</text>`),t.leader!=="aucun"&&B.push(`<text class="lbl sm" x="${pt-8}" y="${(_t+10).toFixed(1)}" text-anchor="end">${t.leader==="acier"?"Acier":"Fluoro"}</text>`)}if(i("depth")){let Je=pt-34;B.push(`<g class="part${s("depth")}"><line x1="${Je}" y1="${Ve+2}" x2="${Je}" y2="${ne.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${Je-4}" y1="${Ve+2}" x2="${Je+4}" y2="${Ve+2}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${Je-4}" y1="${ne.toFixed(1)}" x2="${Je+4}" y2="${ne.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/>
          <text class="lbl dep" x="${Je-6}" y="${((Ve+ne)/2+5).toFixed(1)}" text-anchor="end">${Zt(t.depth)} m</text></g>`)}}let ot=`<g class="part${s("float")}" transform="translate(${pt} ${q.toFixed(1)}) rotate(${Q})">
      <line x1="0" y1="${O.toFixed(1)}" x2="0" y2="${(O+7*F).toFixed(1)}" stroke="#222" stroke-width="1.3"/>
      <rect x="-0.9" y="${(-O-X).toFixed(1)}" width="1.8" height="${X.toFixed(1)}" fill="#ff7a1a"/>
      <ellipse cx="0" cy="0" rx="${N.toFixed(1)}" ry="${O.toFixed(1)}" fill="url(#fg)" stroke="#5a2a18" stroke-width=".6"/></g>`;H==="coule"?I.push(ot):U.push(ot);let Ie={parfait:["ok","Bien \xE9quilibr\xE9"],moyen:["warn","D\xE9passe trop"],sous:["warn","Couch\xE9 : pas assez de plomb"],coule:["bad","Il coule : trop de plomb !"]}[H];B.push(`<text class="lbl" x="${pt+14}" y="${Ve-30}">Flotteur ${t.float} g</text>`),i("lead")&&B.push(`<text class="lbl st ${Ie[0]}" x="${pt+14}" y="${Ve-14}">${Ie[1]}</text>`)}else if(n.mode==="leurre"&&M){let F=[.8,1,1.25][t.spoon-1],N=pt-30,O=pt+70,X=p(Math.min(1.6,_(pt)-.4));U.push(`<path d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} Q${((u[0]+N)/2).toFixed(1)} ${(Ve-6).toFixed(1)} ${N} ${Ve}" ${R}/>`);let H=O-26,q=Ve+(X-Ve)*(H-N)/(O-N);I.push(`<line x1="${N}" y1="${Ve}" x2="${H.toFixed(1)}" y2="${q.toFixed(1)}" ${R}/><line x1="${H.toFixed(1)}" y1="${q.toFixed(1)}" x2="${O-8}" y2="${(X-1).toFixed(1)}" ${D}/>`),I.push(`<g class="part${s("spoon")}" transform="translate(${O} ${X.toFixed(1)}) rotate(14) scale(${F})">
      <ellipse cx="2" cy="-3" rx="7.5" ry="4.2" fill="#dcd9cf" stroke="#9a978f" stroke-width=".7"/>
      <rect x="-8" y="-1.6" width="16" height="3.2" rx="1.5" fill="#9b1d14"/>
      <path d="M8 0 l5 0 M13 0 q4 0 4 4 M13 0 q4 0 4 -4 M13 0 q1 5 -2 6" stroke="#cfcfc9" stroke-width="1" fill="none"/></g>`),B.push(`<text class="lbl" x="${O+22}" y="${(X+4).toFixed(1)}">Cuill\xE8re n\xB0${t.spoon} \xB7 ${Ir[t.spoon-1].g} g</text>`),B.push(`<text class="lbl sm" x="${(O-6).toFixed(1)}" y="${(X+26).toFixed(1)}">\u2190 mouline doucement</text>`),B.push(`<text class="lbl sm" x="${((u[0]+N)/2).toFixed(1)}" y="${(Ve-16).toFixed(1)}">Fil ${ai(t.line)}</text>`)}else if(n.mode==="bombette"&&M){let F=6*Math.cbrt(t.bombette/10),N=pt-20,O=pt+150;U.push(`<path d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} Q${((u[0]+N)/2).toFixed(1)} ${(Ve-8).toFixed(1)} ${(N-F).toFixed(1)} ${Ve-1}" ${R}/>`),U.push(`<path d="M${(N+F).toFixed(1)} ${Ve-.5} q40 -3 75 0 t${(O-N-F-75).toFixed(1)} 0" fill="none" ${D}/>`),U.push(`<g class="part${s("bombette")}"><circle cx="${N}" cy="${Ve}" r="${F.toFixed(1)}" fill="rgba(225,240,236,.28)" stroke="#e8f2ee" stroke-width="1"/><path d="M${(N-F).toFixed(1)} ${Ve} a${F.toFixed(1)} ${F.toFixed(1)} 0 0 0 ${(2*F).toFixed(1)} 0z" fill="rgba(90,160,180,.6)"/></g>`),U.push(`<g transform="translate(${O} ${Ve-2})"><ellipse cx="0" cy="0" rx="4.5" ry="1.8" fill="#5a3d22"/><path d="M-1 -1 l-2 -8 M1 -1 l2 -8" stroke="#f3f0e6" stroke-width="1.6"/><path d="M-4 0 h8" stroke="#a07a4a" stroke-width="1"/></g>`),B.push(`<text class="lbl" x="${N-10}" y="${Ve-22}" text-anchor="middle">Bombette ${t.bombette} g</text>`),B.push(`<text class="lbl sm" x="${(N+O)/2}" y="${Ve+18}" text-anchor="middle">bas de ligne ~1,5 m</text>`),B.push(`<text class="lbl" x="${O}" y="${Ve-16}" text-anchor="middle">Mouche</text>`)}else if(n.mode==="fond"&&M){let F=pt-40,N=pt+60,O=p(_(N))-5;U.push(`<path class="part${s("line")}" d="M${u[0].toFixed(1)} ${u[1].toFixed(1)} Q${((u[0]+F)/2).toFixed(1)} ${(Ve-4).toFixed(1)} ${F} ${Ve}" ${R}/>`),I.push(`<line x1="${F}" y1="${Ve}" x2="${N-3}" y2="${(O-5).toFixed(1)}" ${R}/>`);let X=Math.cbrt(t.plomb/20);I.push(`<g class="part${s("plomb")}" transform="translate(${N} ${O.toFixed(1)}) scale(${X.toFixed(2)})"><path d="M0 -9 C5 -9 7 2 6 4 C5 7 -5 7 -6 4 C-7 2 -5 -9 0 -9z" fill="#8d9296" stroke="#5c6064" stroke-width=".8"/><circle cx="0" cy="-10" r="1.6" fill="none" stroke="#cfcfcf" stroke-width="1"/></g>`);let H=N+46,q=p(_(H))-12;I.push(`<path d="M${N+3} ${(O-2).toFixed(1)} Q${N+24} ${(O+3).toFixed(1)} ${H} ${q.toFixed(1)}" fill="none" ${D}/>`);let Q=[4,5.5,7,9][n.hookSize-1],ge=`<path d="M${H} ${(q-1).toFixed(1)} L${H} ${(q+Q*.9).toFixed(1)} Q${H} ${(q+Q*1.6).toFixed(1)} ${(H+Q*.6).toFixed(1)} ${(q+Q*1.6).toFixed(1)} Q${(H+Q*1.15).toFixed(1)} ${(q+Q*1.5).toFixed(1)} ${(H+Q*1.05).toFixed(1)} ${(q+Q*.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;I.push(`<g class="part${s("hook")}${s("bait")}">${Ap(t.bait,H,q,Q)}${ge}</g>`),B.push(`<text class="lbl" x="${N}" y="${(O-18).toFixed(1)}" text-anchor="middle">Plomb ${t.plomb} g</text>`),B.push(`<text class="lbl sm" x="${H+14}" y="${(q+26).toFixed(1)}" text-anchor="end">Hame\xE7on n\xB0${t.hook} \xB7 ${Ps[t.bait].toLowerCase()}</text>`),B.push(`<text class="lbl sm" x="${((u[0]+F)/2).toFixed(1)}" y="${(Ve-14).toFixed(1)}">Fil ${ai(t.line)}</text>`),B.push(`<g class="part${s("rod")}"><circle cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="7" fill="none" stroke="#ffc65c" stroke-width="1.3" stroke-dasharray="3 2"/><text class="lbl sm" x="${(u[0]+10).toFixed(1)}" y="${(u[1]+4).toFixed(1)}">Scion : surveille-le !</text></g>`)}else M&&U.push(`<line x1="${u[0].toFixed(1)}" y1="${u[1].toFixed(1)}" x2="${(u[0]+6).toFixed(1)}" y2="${(u[1]+26).toFixed(1)}" ${R}/>`);return g.push(I.join("")),g.push(`<rect x="0" y="${Ve}" width="${Fr}" height="${Un-Ve}" fill="rgba(28,86,98,.38)"/>`),g.push(`<line x1="0" y1="${Ve}" x2="${Fr}" y2="${Ve}" stroke="#a9d8dd" stroke-opacity=".6" stroke-width="1.2"/>`),g.push(U.join("")),g.push(B.join("")),g.push(`<text class="lbl sm" x="8" y="${Un-8}">Fond \u2248 ${Zt(d)} m${e.sonde?" (ton dernier lancer)":" (bout du ponton)"}</text>`),`<svg viewBox="0 0 ${Fr} ${Un}" role="img" aria-label="Sch\xE9ma du montage">${g.join("")}</svg>`}var Lc=class{constructor({root:e,title:t,fishing:i,progress:s,isTouch:r,onEvent:o}){Object.assign(this,{root:e,title:t,fishing:i,progress:s,isTouch:r,onEvent:o||(()=>{})}),this.rig={...s.d.rig},this.g=null,this.note="",e.addEventListener("click",a=>this._click(a)),e.addEventListener("input",a=>this._input(a)),e.addEventListener("change",a=>this._change(a))}get level(){return this.progress.level}has(e,t){return Vt(e,t,this.level,this.progress.d.gift)}lockTxt(e,t,i){return e==="spoon"&&t===1&&!this.progress.d.gift&&this.level<2?"Tuto ou niv. 2":`Niv. ${i}`}analysis(){return Lr(this.rig,{vifs:this.progress.d.vifs})}render(){this.g||(this.rig={...this.fishing.rig});let e=this.fishing.busy;this.title.textContent="Atelier de montage",this.root.innerHTML=`
      <div class="ws${this.g?" guiding":""}">
        <div class="wstop"></div>
        <div class="wsgrid">
          <div class="wsleft">
            <div class="wsdiag"></div>
            <div class="wsstats"></div>
            <div class="wschecks"></div>
          </div>
          <div class="wsright">
            ${e?`<p class="warn">Ta ligne est \xE0 l'eau : ram\xE8ne-la (<kbd class="desk-only">R</kbd> ou <b>Ramener</b>) pour changer ton montage.</p>`:""}
            <fieldset class="wsparts" ${e?"disabled":""}></fieldset>
          </div>
        </div>
      </div>`,this._top(),this._parts(),this._live()}_top(){let e=this.root.querySelector(".wstop");if(!e)return;if(e.classList.toggle("g",!!this.g),e.classList.toggle("n",!this.g&&!!this.note),this.g){let i=Qi[this.g.i],s=!!i.sec;e.innerHTML=`<div class="gbar"><b>Guide \xB7 \xE9tape ${this.g.i+1}/${Qi.length}</b><span class="gprog"><i style="width:${cs(this.g.i/(Qi.length-1))}"></i></span><button data-g="quit">Quitter le guide</button></div>
        ${s?"":this._bubble(i)}`;return}let t=bc.map((i,s)=>{let r=!!Ho(i.id,this.level,this.progress.d.gift);return`<button class="pre" data-preset="${i.id}" ${r&&!this.fishing.busy?"":"disabled"} title="${en(i.desc)}">${this.isTouch?"":`<kbd>${s+1}</kbd> `}${en(i.name)}${r?"":" <small>(verrouill\xE9)</small>"}</button>`}).join("");e.innerHTML=`<div class="wspre"><span class="wsl">Montages tout pr\xEAts</span><div class="wsprel">${t}</div></div>
      <button class="primary wsguide" data-g="start" ${this.fishing.busy?"disabled":""}>${this.progress.d.guideDone?"":'<span class="new">Nouveau</span> '}Apprendre \xE0 monter sa canne</button>
      ${this.note?`<p class="wsnote">${this.note}</p>`:""}`}_bubble(e){let t=this.analysis(),i=e.ok?e.ok(this,t):!0,s="";e.ok&&(i?s=`<p class="gok">\u2713 ${e.okText(t,this)}</p>`:this.g.msg?s=`<p class="gno">${this.g.msg}</p>`:e.hint&&this._touchedStep(e)&&(s=`<p class="gno">${e.hint(t,this)}</p>`));let r=e.btn?`<button class="primary" data-g="next">${e.btn}</button>`:`<button class="${i?"primary":""}" data-g="next" ${i?"":"disabled"}>Suivant</button>`,o=e.id==="thread"?`<div class="rings" role="group" aria-label="Anneaux de la canne">${[2,0,4,1,3].map(a=>{let l=Math.round(Tu[a][1]*4.2),c=a<this.g.threaded;return`<button class="ringbtn${c?" done":""}" data-ring="${a}" ${c?"disabled":""} aria-label="Anneau ${["le plus gros","gros","moyen","petit","le plus petit"][a]}"><i style="width:${l}px;height:${l}px"></i></button>`}).join("")}</div>`:"";return`<div class="gbub" data-step="${e.id}"><h4>${en(e.title)}</h4><p class="gt">${e.text}</p>${o}<div class="gfb">${s}</div><div class="gbtn">${r}</div></div>`}_touchedStep(e){return e.id==="lead"?this.rig.lead>0:e.id==="depth"?this.g.touched.depth:e.id==="drag"?this.g.touched.drag:e.id==="term"?this.g.touched.leader||this.g.touched.hook:!1}_parts(){let e=this.root.querySelector(".wsparts");if(!e)return;let t=this.rig,i=this.analysis(),s=this.g?Qi[this.g.i]:null,r=[],o=0,a=(u,d,f,p,_,m=u)=>{let g=this.has(m,d),y=t[u]===d;return`<button class="chip${y?" on":""}" data-k="${u}" data-v="${d}" ${g?"":"disabled"} aria-pressed="${y}"><b>${f}</b><span>${g?p:this.lockTxt(m,d,_)}</span></button>`},l=(u,d,f,p)=>{let _=s&&(s.sec===u||(s.also||[]).includes(u));this.g&&!this._guideShows(u)||(o++,r.push(`<section class="wsec${_?" focus":""}" data-sec="${u}"><h4><span class="n">${o}</span>${d}</h4><p class="help">${f}</p>${p}${_&&s.sec===u?this._bubble(s):""}</section>`))},c=(u,d,f,p,_,m,g,y)=>`<div class="sl">
      <button class="stp" data-k="${u}" data-d="${-_}" aria-label="${d} : moins">\u2212</button>
      <span class="slw">${y?`<i class="zone" style="left:${cs((y[0]-f)/(p-f))};width:${cs((y[1]-y[0])/(p-f))}"></i>`:""}<input type="range" data-k="${u}" min="${f}" max="${p}" step="${_}" value="${m}" aria-label="${d}"></span>
      <button class="stp" data-k="${u}" data-d="${_}" aria-label="${d} : plus">+</button>
      <output data-o="${u}">${g}</output></div>`;if(l("rod","Canne","Sa <b>puissance</b> (en grammes) est le poids qu'elle lance bien.",`<div class="chips">${Object.values(rs).map(u=>a("rod",u.id,u.short,`${u.cw[0]}\u2013${u.cw[1]} g`,u.level)).join("")}</div>`),l("reel","Moulinet","Plus il est gros, plus il contient de fil et plus son frein serre fort.",`<div class="chips">${Object.values(ss).map(u=>a("reel",u.id,u.short,`frein ${u.maxDrag} kg`,u.level)).join("")}</div>`),l("line","Fil (corps de ligne)","Plus \xE9pais : plus solide, mais plus visible et il lance moins loin.",`<div class="chips">${_c.map(u=>a("line",u.d,ai(u.d),mi(vc(u.d)),u.level)).join("")}</div>`),l("mode","Technique","Flotteur et app\xE2t naturel, leurre qu'on ram\xE8ne, ou mouche lanc\xE9e avec une bombette.",`<div class="chips">${Object.values(_u).map(u=>a("mode",u.id,u.name,{flotteur:"app\xE2t naturel",leurre:"\xE0 mouliner",bombette:"en surface",fond:"scion, carpe"}[u.id],u.level)).join("")}</div>`),t.mode==="flotteur"){l("float","Flotteur","Son poids est sa <b>portance</b> : le plomb qu'il peut porter.",`<div class="chips">${yc.map(p=>a("float",p.g,p.g+" g",p.g<=1?"tr\xE8s sensible":p.g<=2?"polyvalent":p.g<=4?"stable, vif":"gros vif, loin",p.level)).join("")}</div>`);let u=Math.max(2,Math.round(t.float*1.5)),d=t.float<=1?.05:.1;l("lead","Plomb\xE9e",`Vise 85 \xE0 100 % de la portance (${qo(t.float*.85)} \xE0 ${t.float} g) : seule l'antenne d\xE9passe.`,c("lead","Plomb\xE9e",0,u,d,t.lead,this._out("lead",i),[t.float*.85,t.float])),l("depth","Profondeur","Distance entre le flotteur et l'hame\xE7on : \xE0 quelle hauteur d'eau p\xEAche ton app\xE2t.",c("depth","Profondeur",.3,8,.1,t.depth,this._out("depth",i))),l("leader","Bas de ligne","Le bout de ligne, juste avant l'hame\xE7on.",`<div class="chips">${Object.values(os).map(p=>a("leader",p.id,p.name,p.id==="aucun"?"fil direct":p.id==="fluoro"?ai(Math.max(.12,Math.round((t.line-.02)*100)/100)):"9 kg, anti-dents",p.level)).join("")}</div>`),l("hook","Hame\xE7on","Plus le num\xE9ro est grand, plus l'hame\xE7on est petit.",`<div class="chips">${Pr.map(p=>a("hook",p.n,"n\xB0"+p.n,["petit","moyen","gros","tr\xE8s gros"][p.size-1],p.level)).join("")}</div>`);let f=this.progress.d.vifs;l("bait","App\xE2t",this.has("bait","alevin")?`Seau \xE0 vifs : <b>${f}</b> alevin${f>1?"s":""}. Garde de petits gardons ou perches (moins de 200 g) pour le remplir.`:"Ver de terre. Les asticots et l'alevin vivant (pour le brochet) arrivent au niveau 2.",`<div class="chips">${Cr.flotteur.map(p=>a("bait",p,p==="alevin"?"Alevin":Ps[p],p==="alevin"&&this.has("bait","alevin")?`${f} vif${f>1?"s":""}`:Ep[p],{ver:1,asticot:2,mais:3,alevin:2}[p])).join("")}</div>`)}else t.mode==="fond"?(l("plomb","Plomb","Il emm\xE8ne l'app\xE2t au fond et le tient en place. Plus lourd : il lance plus loin, mais il faut une canne assez puissante.",`<div class="chips">${Bo.map(u=>a("plomb",u.g,u.g+" g",u.g<=10?"pr\xE8s du bord":u.g<=20?"polyvalent":"tr\xE8s loin",u.level)).join("")}</div>`),l("leader","Bas de ligne","Entre le plomb et l'hame\xE7on : il reste couch\xE9 sur le fond.",`<div class="chips">${Object.values(os).map(u=>a("leader",u.id,u.name,u.id==="aucun"?"fil direct":u.id==="fluoro"?"discret":"inutile ici",u.level)).join("")}</div>`),l("hook","Hame\xE7on","Petit pour les asticots, moyen pour le ma\xEFs, gros pour la bouillette.",`<div class="chips">${Pr.map(u=>a("hook",u.n,"n\xB0"+u.n,["petit","moyen","gros","tr\xE8s gros"][u.size-1],u.level)).join("")}</div>`),l("bait","App\xE2t","Au fond, on p\xEAche les poissons qui fouillent la vase : tanches, carpes, et la nuit\u2026 les lottes.",`<div class="chips">${Cr.fond.map(u=>a("bait",u,Ps[u],Ep[u],{ver:1,asticot:2,mais:3,bouillette:5}[u])).join("")}</div>`)):t.mode==="leurre"?(l("spoon","Cuill\xE8re","Plus grosse : elle lance plus loin et attire les gros carnassiers.",`<div class="chips">${Ir.map(u=>a("spoon",u.n,"n\xB0"+u.n,u.g+" g",u.level)).join("")}</div>`),l("leader","Bas de ligne","Contre les dents du brochet, seul l'acier r\xE9siste.",`<div class="chips">${Object.values(os).map(u=>a("leader",u.id,u.name,u.id==="aucun"?"fil direct":u.id==="fluoro"?"discret":"9 kg, anti-dents",u.level)).join("")}</div>`)):(l("bombette","Bombette","Une bulle qu'on remplit d'eau : elle donne le poids pour lancer la mouche.",`<div class="chips">${vu.map(u=>a("bombette",u.g,u.g+" g",u.g<=6?"canne l\xE9g\xE8re":"plus loin",u.level)).join("")}</div>`),l("leader","Bas de ligne","Long et fin : la mouche doit se poser sans m\xE9fiance.",`<div class="chips">${Object.values(os).map(u=>a("leader",u.id,u.name,u.id==="aucun"?"fil direct":u.id==="fluoro"?"tr\xE8s discret":"inutile ici",u.level)).join("")}</div>`));let h=i.reel.maxDrag;l("drag","Frein du moulinet",`Il laisse filer le fil avant qu'il casse. R\xE8gle : <b>un tiers</b> de la solidit\xE9 (${mi(i.strength)} \u2192 ${Zt(i.strength/3)} kg).`,c("drag","Frein",.2,h,.1,t.drag,this._out("drag",i),[Math.min(h,i.strength*.25),Math.min(h,i.strength*.4)])),e.innerHTML=r.join("")}_guideShows(e){let i={rod:"rod",reel:"reel",line:"line",float:"float",lead:"lead",leader:"term",hook:"term",bait:"bait",depth:"depth",drag:"drag"}[e];return!!i&&this.g.i>=Hi[i]}_out(e,t){let i=this.rig;return e==="lead"?`${qo(i.lead)} \xB7 ${Math.round(i.lead/i.float*100)} %`:e==="depth"?`${Zt(i.depth)} m`:`${mi(i.drag)} \xB7 ${Math.round(t.dragRatio*100)} %`}_live(){let e=this.analysis(),t=this.root.querySelector(".wsdiag");if(!t)return;let i=this.fishing.lastCast,s=i&&i.ok&&i.depth>.5;t.innerHTML=vy(e,{gi:this.g?this.g.i:null,threaded:this.g?this.g.threaded:5,hl:this.g?this._hl():null,bottom:s?i.depth:5,sonde:s}),this.root.querySelector(".wsstats").innerHTML=this._stats(e),this.root.querySelector(".wschecks").innerHTML=this._checks(e);for(let r of this.root.querySelectorAll("output[data-o]"))r.textContent=this._out(r.dataset.o,e);if(this.g){let r=Qi[this.g.i],o=this.root.querySelector(".gbub");if(o&&r.ok){let a=document.createElement("div");a.innerHTML=this._bubble(r);let l=a.firstElementChild;o.querySelector(".gfb").innerHTML=l.querySelector(".gfb").innerHTML,o.querySelector(".gbtn").innerHTML=l.querySelector(".gbtn").innerHTML;let c=o.querySelector(".rings"),h=l.querySelector(".rings");c&&h&&(c.innerHTML=h.innerHTML)}}}_hl(){let e=Qi[this.g.i].id;return{rod:"rod",reel:"reel",line:"line",thread:"rings",float:"float",lead:"lead",term:"hook",bait:"bait",depth:"depth",drag:"drag"}[e]||null}_stats(e){let t=e.rig,i=(u,d,f,p,_,m,g,y)=>`<div class="gg">
      <div class="gl"><span>${u}</span><b class="${y}">${d}</b></div>
      <div class="gb"><i class="gz" style="left:${cs(p[0]/f)};width:${cs((p[1]-p[0])/f)}"></i>${_<f?`<i class="gr" style="left:${cs(_/f)}"></i>`:""}<i class="gm ${y}" style="left:${cs(m/f)}"></i></div>
      <div class="gs">${g}</div></div>`,s=(u,d,f)=>`<div class="sb"><span>${u}</span><em>${f}</em><i><b style="width:${cs(d)}"></b></i></div>`,r=e.rod.cw,o=e.overload?"bad":e.castW<r[0]||e.castW>r[1]?"warn":"ok",a=i("Poids \xE0 lancer",Fn(e.castW),Math.max(r[1]*1.5,e.castW*1.1),r,r[1]*1.2,e.castW,`Puissance de la canne : ${r[0]} \xE0 ${r[1]} g`,o);if(e.float&&(!this.g||this.g.i>=Hi.lead)){let u=e.balance.state;a+=i("Plomb\xE9e / portance",`${qo(t.lead)} / ${t.float} g`,t.float*1.35,[t.float*.85,t.float],t.float*1.04,Math.min(t.lead,t.float*1.35),{parfait:"Seule l'antenne d\xE9passe",moyen:"Il d\xE9passe trop de l'eau",sous:"Il se couche sur l'eau",coule:"Il coule !"}[u],u==="parfait"?"ok":u==="coule"?"bad":"warn")}let l=e.dragRatio>.6?"bad":e.dragRatio>.45||e.dragRatio<.18?"warn":"ok";(!this.g||this.g.i>=Hi.drag)&&(a+=i("Frein",`${mi(t.drag)} \xB7 ${Math.round(e.dragRatio*100)} %`,e.strength,[e.strength*.25,e.strength*.4],e.strength*.6,Math.min(t.drag,e.strength),`Le fil casse \xE0 ${mi(e.strength)}${e.weakest==="leader"?" (bas de ligne)":""}`,l));let c=e.scores.discret,h=e.fond?s("Scion",e.scores.sens,e.tipSens>=1.5?"tr\xE8s sensible":e.tipSens>=1?"sensible":"raide"):"";return a+=`<div class="sbs">${s("Distance",e.scores.dist,`\u2248 ${Math.round(e.castDist+4)} m`)}${s("Solidit\xE9",e.scores.solid,mi(e.strength))}${s("Discr\xE9tion",c,c>.7?"tr\xE8s discret":c>.45?"discret":c>.25?"assez visible":"tr\xE8s visible")}${s("Fil en bobine",Math.min(1,e.capacity/400),e.capacity+" m")}${h}</div>`,a}_reached(e){if(!this.g)return!0;let t={rod:"rod",reel:"reel",line:"line",float:"float",lead:"lead",leader:"term",hook:"term",bait:"bait",depth:"depth",drag:"drag"}[e];return!t||this.g.i>Hi[t]||this.g.i===Hi[t]&&this._stepOk()}_stepOk(){let e=Qi[this.g.i];return!e.ok||!!e.ok(this,this.analysis())}_checks(e){let t={bad:0,warn:1,ok:2,info:3},i={bad:"\u2715",warn:"!",ok:"\u2713",info:"i"},s=e.checks.filter(l=>this._reached(l.key)).sort((l,c)=>t[l.lvl]-t[c.lvl]);if(!s.length)return"";let r=s.filter(l=>l.lvl==="bad").length,o=s.filter(l=>l.lvl==="warn").length;return`<h4>Conseils du moniteur \xB7 ${r?`<b class="bad">${r} probl\xE8me${r>1?"s":""}</b>`:o?`<b class="warn">${o} point${o>1?"s":""} \xE0 am\xE9liorer</b>`:'<b class="ok">Montage \xE9quilibr\xE9</b>'}</h4><ul>${s.map(l=>`<li class="${l.lvl}"><span class="ci" aria-hidden="true">${i[l.lvl]}</span><div><b>${en(l.title)}</b> ${en(l.text)}</div></li>`).join("")}</ul>`}_apply(e=!0){this.rig=Is(this.rig,this.level,this.progress.d.gift),!this.g&&(this.fishing.setRig(this.rig,e),this.rig={...this.fishing.rig})}set(e,t){if(this.fishing.busy)return;py.has(e)&&(t=Number(t));let i=this.rig[e];this.rig[e]=t,e==="float"&&i!==t&&!this.g&&(this.rig.lead=Math.round(this.rig.lead/i*t*20)/20),e==="bait"&&t==="alevin"&&!this.g&&(this.rig.float<4&&this.has("float",4)&&(this.rig.float=4,this.rig.lead=3.6),this.rig.hook!==4&&this.has("hook",4)&&(this.rig.hook=4)),e==="bait"&&t==="bouillette"&&!this.g&&this.rig.hook>8&&(this.rig.hook=8),e==="mode"&&t==="fond"&&i!=="fond"&&!this.g&&!Cr.fond.includes(this.rig.bait)&&(this.rig.bait="ver"),this.g&&(this.g.touched[e]=!0,this.g.msg=""),this.note="",this._apply(),this._parts(),this._live(),this._focus(e,t),this.onEvent("rig",this.rig)}_focus(e,t){let i=this.root.querySelector(`.chip[data-k="${e}"][data-v="${t}"]`);i&&document.activeElement&&document.activeElement!==document.body&&!this.isTouch&&i.focus({preventScroll:!0})}preset(e){if(this.fishing.busy||this.g)return!1;let t=Ho(e,this.level,this.progress.d.gift);if(!t)return!1;this.rig=t,this._apply();let i=bc.find(s=>s.id===e);return this.note=`<b>${en(i.name)}</b> : ${en(i.desc)}`,this.render(),this.onEvent("preset",e),!0}presetIndex(e){let t=bc[e];return t?this.preset(t.id):!1}startGuide(){if(this.fishing.busy)return;this.saved={...this.fishing.rig};let e=this.fishing.rig;this.rig=Is({...ji,rod:e.rod,reel:e.reel,line:e.line,mode:"flotteur",lead:0,depth:1,leader:"aucun",hook:12,bait:"ver",drag:99},this.level,this.progress.d.gift),this.g={i:0,threaded:0,touched:{},msg:""},this.render(),this._scrollTop()}quitGuide(e=!0){this.g&&(this.g=null,e&&this.saved&&this.fishing.setRig(this.saved),this.render())}nextStep(){let e=this.g;if(!e)return;let t=Qi[e.i];if(t.ok&&!t.ok(this,this.analysis()))return;if(e.i===Qi.length-1){this._finishGuide();return}e.i++,e.msg="",this.render();let i=Qi[e.i];if(i.sec){let s=this.root.querySelector(`.wsec[data-sec="${i.sec}"]`);s&&s.scrollIntoView({block:"nearest",behavior:"smooth"})}else this._scrollTop()}_scrollTop(){let e=this.root.closest(".mcard");e&&(e.scrollTop=0)}_finishGuide(){let e={...this.rig};this.g=null,this.fishing.setRig(e),this.rig={...this.fishing.rig};let t=this.progress.finishGuide(),i=t.challenge?`D\xE9fi r\xE9ussi : <b>${en(t.challenge.name)}</b> (+${t.challenge.xp} XP). `:"";t.levelUp&&(i+=`<b>Niveau ${t.levelUp} !</b> `),t.unlocked.length&&(i+=`D\xE9bloqu\xE9 : ${t.unlocked.map(s=>`<b>${en(s)}</b>`).join(", ")}. `),t.vifGift&&(i+="Cadeau : <b>6 alevins</b> dans ton seau \xE0 vifs. "),this.note=i+"Ta canne est mont\xE9e, va p\xEAcher !",this.render(),this.onEvent("guide",t)}_thread(e){let t=this.g;if(!(!t||t.i!==Hi.thread||t.threaded>=5)){if(e===t.threaded)t.threaded++,t.msg="";else{if(e<t.threaded)return;t.msg=t.threaded===0?"Pas celui-l\xE0 : commence par le plus gros anneau, pr\xE8s du moulinet.":"Tu as saut\xE9 un anneau ! Il faut les passer tous, du plus gros au plus petit."}this._live()}}_click(e){let t=e.target,i=t.closest&&t.closest("[data-ring]");if(i){this._thread(Number(i.getAttribute("data-ring")));return}let s=t.closest("button");if(!(!s||s.disabled)){if(s.dataset.g==="start"){this.startGuide();return}if(s.dataset.g==="quit"){this.quitGuide();return}if(s.dataset.g==="next"){this.nextStep();return}if(s.dataset.preset){this.preset(s.dataset.preset);return}if(s.classList.contains("chip")){this.set(s.dataset.k,s.dataset.v);return}if(s.classList.contains("stp")){let r=s.dataset.k,o=this.root.querySelector(`input[data-k="${r}"]`);if(!o||this.fishing.busy)return;let a=Number(s.dataset.d),l=Math.min(Number(o.max),Math.max(Number(o.min),Math.round((this.rig[r]+a)/Math.abs(a))*Math.abs(a)));o.value=String(l),this._slide(r,l,!0)}}}_input(e){let t=e.target;t.type!=="range"||!t.dataset.k||this._slide(t.dataset.k,Number(t.value),!1)}_change(e){let t=e.target;t.type!=="range"||!t.dataset.k||(this._apply(!0),this.onEvent("rig",this.rig))}_slide(e,t,i){this.fishing.busy||(this.rig[e]=Math.round(t*100)/100,this.g&&(this.g.touched[e]=!0,this.g.msg=""),this.rig=Is(this.rig,this.level,this.progress.d.gift),this.g||(this.fishing.setRig(this.rig,i),this.rig={...this.fishing.rig}),this._live())}onClose(){this.note=""}};var rt=n=>`<kbd>${n}</kbd>`,Xo={x:Fe.x+Fe.ux*(Fe.len+13)+Fe.uz*4,z:Fe.z+Fe.uz*(Fe.len+13)-Fe.ux*4},_y=new C(Fe.x+Fe.ux*(Fe.len-1.5),Fe.top+.9,Fe.z+Fe.uz*(Fe.len-1.5)),Nt=[{id:"intro",info:!0,title:"Bienvenue au lac !",d:`Ce tutoriel t'apprend tout le jeu, une \xE9tape \xE0 la fois : se d\xE9placer, lancer, ferrer, combattre un poisson, puis tout le reste. Chaque \xE9tape se valide toute seule quand tu la r\xE9ussis.<br>Appuie sur ${rt("Entr\xE9e")} pour continuer. ${rt("P")} passe une \xE9tape.`,t:"Ce tutoriel t'apprend tout le jeu, une \xE9tape \xE0 la fois. Chaque \xE9tape se valide toute seule quand tu la r\xE9ussis.<br><b>R\xE9duire</b> range ce panneau, <b>Passer</b> saute une \xE9tape."},{id:"look",title:"Regarder autour de toi",d:"Bouge la souris pour tourner la t\xEAte. Fais un tour d'horizon !",t:"Fais glisser ton doigt sur la moiti\xE9 droite de l'\xE9cran pour tourner la t\xEAte.",enter:n=>{n.s.l0=n.player.lookAmount},check:n=>n.player.lookAmount-n.s.l0>(n.isTouch?1.5:2.2)},{id:"walk",title:"Marcher",d:`Avance avec ${rt("Z")} (ou ${rt("W")}), recule avec ${rt("S")}, va sur les c\xF4t\xE9s avec ${rt("Q")}/${rt("A")} et ${rt("D")}. Les fl\xE8ches marchent aussi.`,t:"Pose ton pouce dans le cercle en bas \xE0 gauche, puis fais-le glisser vers o\xF9 tu veux aller.",enter:n=>{n.s.m0=n.player.moved},check:n=>n.player.moved-n.s.m0>8},{id:"run",title:"Courir",d:`Maintiens ${rt("Maj")} en avan\xE7ant pour courir.`,t:"Pousse ton pouce jusqu'au bord du cercle, ou active le bouton <b>Courir</b>.",enter:n=>{n.s.r0=n.player.ranTime},check:n=>n.player.ranTime-n.s.r0>1.5},{id:"jump",title:"Sauter",d:`Appuie sur ${rt("Espace")} pour sauter. Pratique pour grimper sur les rochers.`,t:"Touche le bouton <b>Sauter</b>.",on:{jump:()=>!0}},{id:"dock",title:"Va au bout du ponton",d:`Le ponton en bois avance dans le lac : au bout, l'eau est plus profonde et les poissons plus nombreux. Suis le rep\xE8re orange, ou appuie sur ${rt("Entr\xE9e")} pour y aller directement.`,t:"Au bout du ponton, l'eau est plus profonde. Suis le rep\xE8re orange, ou touche <b>M'y emmener</b>.",go:!0,marker:()=>({pos:_y,label:"Bout du ponton"}),check:n=>Rs(n.player.pos.x,n.player.pos.z)&&su(n.player.pos.x,n.player.pos.z).a>Fe.len-4},{id:"rod",title:"Sortir la canne",d:`Appuie sur ${rt("F")} pour sortir ta canne. Le bouchon rouge pend au bout du fil.`,t:"Touche le bouton <b>Canne</b>.",enter:n=>{n.fishing.state!=="off"&&n.done()},on:{rod:n=>n}},{id:"cast",title:"Lancer",d:`Tourne-toi vers le large. Maintiens ${rt("clic gauche")} (ou ${rt("E")}) : la jauge monte et descend. Rel\xE2che quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,t:"Tourne-toi vers le large. Maintiens le gros bouton <b>Action</b> : la jauge monte et descend. Rel\xE2che quand elle est en haut.",enter:n=>{let e=n.fishing.gear;(n.fishing.rig.mode!=="flotteur"||n.fishing.baitId!=="ver"||e.balance&&e.balance.state==="coule"||e.overload)&&n.fishing.useStarterRig(),n.fishing.tuto={forcedBite:{sp:"perche",kg:.42,nibbles:2,window:2.8,delay:3.2},fightOpts:{forgiving:!0,minStam:.4,noLand:!0}},n.fishing.state==="waiting"&&n.done()},on:{cast:(n,e)=>(n.ok||e.extra("Ton bouchon doit tomber dans l'eau assez profonde : vise plus loin."),n.ok)}},{id:"wait",title:"Attendre la touche",d:"Regarde ton bouchon. Quand il tremble un peu, c'est un poisson qui go\xFBte l'app\xE2t : <b>ne fais rien encore</b> !",on:{nibble:()=>!0,early:(n,e)=>{e.extra("Trop t\xF4t ! Attends que le bouchon s'enfonce compl\xE8tement.")}},retreat:"cast"},{id:"strike",title:"Ferrer",d:`Quand le bouchon <b>s'enfonce sous l'eau</b>, clique tout de suite (ou ${rt("E")}) : c'est le ferrage, il plante l'hame\xE7on.`,t:"Quand le bouchon <b>s'enfonce sous l'eau</b>, touche <b>Action</b> tout de suite : c'est le ferrage.",on:{hook:()=>!0,early:(n,e)=>e.extra("Trop t\xF4t : le bouchon n'avait pas coul\xE9. Le poisson revient, attends le bon moment."),late:(n,e)=>e.extra("Un peu trop tard ! Pas grave, il va revenir. Sois pr\xEAt.")},retreat:"cast"},{id:"reel",title:"Mouliner",d:`Le poisson est accroch\xE9 ! Maintiens ${rt("clic gauche")} pour mouliner et le rapprocher.`,t:"Le poisson est accroch\xE9 ! Maintiens <b>Action</b> pour mouliner.",highlight:"#fightbox",check:n=>n.fishing.stats.reelGain>4},{id:"tension",title:"Surveiller la tension",d:"Le poisson d\xE9marre ! Si la jauge de tension passe <b>dans le rouge</b>, rel\xE2che le clic, sinon la ligne casse. Le frein du moulinet lui laisse prendre du fil. Reprends quand la jauge redescend.",t:"Le poisson d\xE9marre ! Si la jauge passe <b>dans le rouge</b>, rel\xE2che <b>Action</b>, sinon la ligne casse. Reprends quand elle redescend.",highlight:"#fightbox",enter:n=>{n.fishing.stats.high=!1,n.fishing.stats.relaxed=!1,n.s.rush=0,n.s.t=0},tick:(n,e)=>{let t=n.fishing.fight;t&&(n.s.t+=e,n.s.rush-=e,!n.fishing.stats.high&&n.s.rush<=0&&(t.forceRush(),n.s.rush=3.5))},check:n=>n.fishing.stats.high&&n.fishing.stats.relaxed||n.s.t>11},{id:"counter",title:"Contrer le poisson",d:`La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Penche ta canne <b>du c\xF4t\xE9 oppos\xE9</b> : bouge la souris dans l'autre sens, ou utilise ${rt("Q")}/${rt("A")} et ${rt("D")}. Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,t:"La fl\xE8che orange montre de quel c\xF4t\xE9 le poisson tire. Fais glisser ton doigt <b>du c\xF4t\xE9 oppos\xE9</b> pour pencher la canne. Le cadre devient vert quand c'est bon.",highlight:"#fightbox",enter:n=>{n.fishing.stats.counterT=0,n.s.side=0},tick:(n,e)=>{let t=n.fishing.fight;t&&(n.s.side-=e,n.s.side<=0&&(t.sideTarget=t.sideTarget>0?-1:1,t.sideT=99,n.s.side=4))},check:n=>n.fishing.stats.counterT>2,exit:n=>{let e=n.fishing.fight;e&&(e.opts.minStam=0,e.opts.noLand=!1,e.sideT=2)}},{id:"land",title:"Sortir le poisson",d:"Continue : mouline quand la tension est verte, rel\xE2che dans le rouge, contre ses d\xE9parts. Quand il est fatigu\xE9, ram\xE8ne-le jusqu'au ponton !",t:"Continue : mouline quand la tension est verte, rel\xE2che dans le rouge, contre ses d\xE9parts. Ram\xE8ne-le jusqu'\xE0 toi !",highlight:"#fightbox",enter:n=>{let e=n.fishing.fight;e&&(e.opts.minStam=0,e.opts.noLand=!1)},on:{landed:()=>!0}},{id:"decide",title:"Garder ou rel\xE2cher",d:`Bravo, ta premi\xE8re prise ! Regarde sa fiche : esp\xE8ce, poids, taille. Appuie sur ${rt("G")} pour la garder ou ${rt("R")} pour la rel\xE2cher. Rel\xE2cher rapporte plus d'exp\xE9rience.`,t:"Bravo, ta premi\xE8re prise ! Touche <b>Garder</b> ou <b>Rel\xE2cher</b>. Rel\xE2cher rapporte plus d'exp\xE9rience.",on:{decided:()=>!0},exit:n=>{n.fishing.tuto=null}},{id:"journal",title:"Ton carnet de p\xEAche",d:`Appuie sur ${rt("J")} pour ouvrir ton carnet : esp\xE8ces trouv\xE9es, records, niveau et d\xE9fis. Appuie \xE0 nouveau sur ${rt("J")} pour le fermer.`,t:"Touche le <b>carnet</b> (l'ic\xF4ne livre, en haut), regarde tes prises, puis ferme-le.",highlight:"#journalBtn",enter:n=>{n.s.opened=!1},on:{journal:(n,e)=>(n&&(e.s.opened=!0),!n&&e.s.opened)}},{id:"bait",title:"L'atelier de montage",d:`Ici, tu montes ta canne toi-m\xEAme : moulinet, fil, flotteur, plombs, hame\xE7on, app\xE2t, frein\u2026 Appuie sur ${rt("B")} pour ouvrir l'<b>atelier de montage</b> et suis le guide <b>Apprendre \xE0 monter sa canne</b>. Si ta ligne est \xE0 l'eau, ram\xE8ne-la d'abord avec ${rt("R")}.`,t:"Ici, tu montes ta canne toi-m\xEAme. Touche l'<b>hame\xE7on</b> en haut pour ouvrir l'atelier de montage, puis suis le guide <b>Apprendre \xE0 monter sa canne</b>. Ram\xE8ne d'abord ta ligne si elle est \xE0 l'eau.",highlight:"#bagBtn",enter:n=>{n.progress.d.gift||(n.progress.d.gift=!0,n.progress.save())},on:{guide:()=>!0,bag:(n,e)=>n&&e.progress.d.guideDone}},{id:"lure",title:"P\xEAcher au leurre",d:`Cadeau : une <b>cuill\xE8re tournante</b> ! Ouvre l'atelier (${rt("B")}) et choisis le montage tout pr\xEAt <b>Cuill\xE8re</b> (touche ${rt("3")}). Lance-la, puis <b>maintiens le clic pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si \xE7a tape, rel\xE2che et re-clique pour ferrer.`,t:"Cadeau : une <b>cuill\xE8re tournante</b> ! Dans l'atelier (l'hame\xE7on en haut), choisis le montage <b>Cuill\xE8re</b>. Lance-la, puis <b>maintiens Action pour mouliner doucement</b>. Si \xE7a tape, rel\xE2che et re-touche pour ferrer.",enter:n=>{n.progress.d.gift||(n.progress.d.gift=!0,n.progress.save()),n.toast("Cadeau : une cuill\xE8re tournante !"),n.s.l0=n.fishing.stats.lureT},check:n=>n.fishing.baitId==="cuillere"&&n.fishing.stats.lureT-n.s.l0>4,progress:n=>Math.min(1,(n.fishing.stats.lureT-n.s.l0)/4)},{id:"hour",title:"L'heure de la p\xEAche",d:`Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule, et la truite dor\xE9e ne sort qu'\xE0 l'heure dor\xE9e. Change l'heure avec ${rt("T")} / ${rt("Y")} ou avec le curseur <b>Heure</b> en haut.`,t:"Les poissons mordent mieux \xE0 l'aube et au cr\xE9puscule. Touche l'<b>heure</b> en haut, puis fais glisser le curseur.",highlight:".time",enter:n=>{n.s.h0=n.getHour()},check:n=>Math.abs(n.getHour()-n.s.h0)>=.5},{id:"rise",title:"Les gobages",d:`Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance pr\xE8s de ces ronds (suis le rep\xE8re) pour avoir plus de touches. ${rt("R")} ram\xE8ne ta ligne si elle est \xE0 l'eau.`,t:"Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance pr\xE8s de ces ronds (suis le rep\xE8re). <b>Ramener</b> r\xE9cup\xE8re ta ligne.",marker:()=>({pos:new C(Xo.x,.4,Xo.z),label:"Gobages"}),enter:n=>{n.fishing.tuto={riseAt:Xo},n.fishing.riseClock=.5},on:{cast:(n,e)=>{if(!n.ok)return!1;let t=Math.hypot(n.pos.x-Xo.x,n.pos.z-Xo.z);return t>9&&e.extra(`Presque ! Tu es tomb\xE9 \xE0 ${Math.round(t)} m des ronds. Vise le rep\xE8re.`),t<=9}},exit:n=>{n.fishing.tuto=null}},{id:"photo",title:"Mode photo",d:`Appuie sur ${rt("H")} pour cacher l'interface et profiter du paysage. Appuie encore sur ${rt("H")} pour la retrouver.`,t:"Touche l'<b>appareil photo</b> en haut pour cacher l'interface, puis le bouton <b>\xD7</b> pour la retrouver.",enter:n=>{n.s.on=!1},on:{photo:(n,e)=>(n&&(e.s.on=!0),!n&&e.s.on)}},{id:"end",info:!0,title:"Tu es pr\xEAt !",d:`Bravo, tu connais tout le jeu. Tes objectifs : trouver les 5 esp\xE8ces du lac, battre tes records, r\xE9ussir les d\xE9fis du carnet\u2026 et attraper la l\xE9gendaire <b>truite dor\xE9e</b>. On dit qu'elle mord \xE0 l'heure dor\xE9e, au-dessus des eaux profondes.<br>${rt("\xC9chap")} menu \xB7 ${rt("M")} son \xB7 ${rt("J")} carnet \xB7 ${rt("B")} atelier de montage. Bonne p\xEAche !`,t:"Bravo, tu connais tout le jeu. Objectifs : les 5 esp\xE8ces du lac, tes records, les d\xE9fis du carnet\u2026 et la l\xE9gendaire <b>truite dor\xE9e</b>, qui mord \xE0 l'heure dor\xE9e au-dessus des eaux profondes. Bonne p\xEAche !",button:"Terminer"}],Bw=Nt.length,yy=["reel","tension","counter","land"],Dc=class{constructor({fishing:e,player:t,progress:i,camera:s,isTouch:r,audio:o,getHour:a,toast:l,travel:c}){Object.assign(this,{fishing:e,player:t,progress:i,camera:s,isTouch:r,audio:o,getHour:a,toast:l,travel:c});let h=u=>document.getElementById(u);this.el={box:h("tuto"),num:h("tutoNum"),title:h("tutoTitle"),text:h("tutoText"),extra:h("tutoExtra"),bar:h("tutoBar"),next:h("tutoNext"),skip:h("tutoSkip"),quit:h("tutoQuit"),marker:h("marker"),mlabel:h("mLabel"),mdist:h("mDist"),pill:h("tutoPill"),pnum:h("tutoPillNum"),ptitle:h("tutoPillTitle"),min:h("tutoMin"),go:h("tutoGo")},this.mini=!1,this.autoMinT=0,this.i=-1,this.s={},this.active=!1,this.doneT=0,this.hl=null,this.el.next.addEventListener("click",()=>this.info()),this.el.skip.addEventListener("click",()=>this.skip()),this.el.quit.addEventListener("click",()=>this.quit()),this.el.min.addEventListener("click",()=>{this.mini=!0,this.autoMinT=0}),this.el.pill.addEventListener("click",()=>{this.mini=!1,this.autoMinT=0}),this.el.go.addEventListener("click",()=>{this.travel&&this.travel()}),this.el.row=this.el.box.querySelector(".trow"),r&&(this.el.box.querySelector(".thead").prepend(this.el.skip),this.el.skip.textContent="Passer",this.el.quit.textContent="Quitter"),this._p=new C}start(e=0){this.active=!0,this.progress.d.tutoDone=!1,e>=7&&e<=14&&(e=6),this.go(e)}go(e){let t=Nt[this.i];if(t&&t.exit&&this.i!==e&&t.exit(this),this.i=e,e>=Nt.length){this.finish();return}this.progress.d.tuto=e,this.progress.save(),this.s={},this.doneT=0;let i=Nt[e],s=this.el;s.box.hidden=!1,s.box.classList.remove("ok"),s.num.textContent=this.isTouch?`\xC9tape ${e+1}/${Nt.length}`:`Tutoriel \xB7 \xE9tape ${e+1} / ${Nt.length}`,s.title.textContent=i.title,s.text.innerHTML=this.isTouch&&i.t?i.t:i.d,s.extra.textContent="",s.bar.style.transform=`scaleX(${(e/(Nt.length-1)).toFixed(3)})`,s.next.hidden=!i.info,s.next.textContent=i.button||"Continuer",s.skip.hidden=!!i.info,s.go.hidden=!i.go,s.row.hidden=this.isTouch&&s.next.hidden&&s.go.hidden,s.pnum.textContent=`${e+1}/${Nt.length}`,s.ptitle.textContent=i.title,document.body.classList.add("tuto-on"),this.mini=!1;let r=s.text.textContent.length;this.autoMinT=this.isTouch&&!i.info&&this.shortScreen()?Math.min(12,Math.max(7,4+r/20)):0,this.setHighlight(i.highlight||null),i.enter&&i.enter(this)}shortScreen(){return innerHeight<560&&innerWidth>innerHeight}setHighlight(e){this.hl&&this.hl.forEach(t=>t.classList.remove("tuto-hl")),this.hl=e?[...document.querySelectorAll(e)]:null,this.hl&&this.hl.forEach(t=>t.classList.add("tuto-hl"))}extra(e){this.el.extra.textContent=e}done(){this.doneT>0||!this.active||(this.doneT=.9,this.el.box.classList.add("ok"),this.el.extra.textContent="R\xE9ussi !",this.el.ptitle.textContent="R\xE9ussi !",this.audio.chime("step"))}info(){this.active&&Nt[this.i]&&Nt[this.i].info&&this.go(this.i+1)}skip(){this.active&&!Nt[this.i].info&&this.go(this.i+1)}quit(){Nt[this.i]&&Nt[this.i].exit&&Nt[this.i].exit(this),this.fishing.tuto=null,this.progress.d.gift||(this.progress.d.gift=!0),this.finish()}finish(){this.active=!1,this.progress.d.tutoDone=!0,this.progress.d.tuto=0,this.progress.save(),this.el.box.hidden=!0,this.el.box.classList.remove("mini"),document.body.classList.remove("tuto-on"),this.el.marker.hidden=!0,this.setHighlight(null),this.fishing.tuto=null}event(e,t){if(!this.active||this.doneT>0)return;let i=Nt[this.i];if(i){if(i.retreat&&(e==="retrieved"||e==="state"&&t==="ready")){this.go(Nt.findIndex(s=>s.id===i.retreat));return}if(yy.includes(i.id)){if(e==="landed"&&i.id!=="land"){this.go(Nt.findIndex(s=>s.id==="decide"));return}if(e==="lost"||e==="state"&&(t==="ready"||t==="off")){this.go(Nt.findIndex(s=>s.id==="cast")),this.extra("Le poisson s'est \xE9chapp\xE9. Relance, il va revenir !");return}}i.on&&i.on[e]&&i.on[e](t,this)&&this.done()}}key(e){if(!this.active)return!1;if(e==="Enter"||e==="NumpadEnter"){if(Nt[this.i].info)return this.info(),!0;if(Nt[this.i].go&&this.travel&&this.doneT<=0)return this.travel(),!0}return e==="KeyP"?(this.skip(),!0):!1}update(e){if(!this.active)return;let t=Nt[this.i];this.autoMinT>0&&(this.autoMinT-=e,this.autoMinT<=0&&(this.mini=!0));let i=this.fishing.state==="landing"||this.fishing.state==="caught";this.el.box.classList.toggle("mini",this.mini||i),this.doneT>0?(this.doneT-=e,this.doneT<=0&&this.go(this.i+1)):t&&(t.tick&&t.tick(this,e),t.check&&t.check(this)&&this.done());let s=t&&t.marker&&this.doneT<=0?t.marker(this):null,r=this.el.marker;if(!s){r.hidden=!0;return}r.hidden=!1;let o=this._p.copy(s.pos).project(this.camera),a=o.z>1,l=o.x,c=o.y;a&&(l=-l,c=-c);let h=a||Math.abs(l)>.9||Math.abs(c)>.72;if(h){let m=Math.max(Math.abs(l)/.86,Math.abs(c)/.68);l/=m,c/=m}let u=innerWidth,d=innerHeight,f=(l*.5+.5)*u,p=(-c*.5+.5)*d;if(h&&!this.el.box.hidden){let m=this.el.box.getBoundingClientRect();f>m.left-70&&f<m.right+70&&p>m.top-10&&p<m.bottom+70&&(m.bottom+80<d-20?p=m.bottom+80:f=m.right+80)}f=ct.clamp(f,64,u-64),p=ct.clamp(p,70,d-12),r.style.transform=`translate(${f.toFixed(0)}px, ${p.toFixed(0)}px)`,r.classList.toggle("off",h);let _=Math.hypot(s.pos.x-this.player.pos.x,s.pos.z-this.player.pos.z);this.el.mlabel.textContent=h?(l<0?"\u25C0 ":"")+s.label+(l<0?"":" \u25B6"):s.label,this.el.mdist.textContent=Math.round(_)+" m"}};var it=n=>document.getElementById(n),re={menu:it("menu"),bar:it("bar"),status:it("status"),play:it("play"),title:it("menuTitle"),hud:it("hud"),hour:it("hour"),hourVal:it("hourVal"),fps:it("fps"),sound:it("sound"),photo:it("photo"),full:it("full"),pause:it("pauseBtn"),hint:it("hint"),touch:it("touch"),knob:it("knob"),joy:it("joy"),run:it("runBtn"),jump:it("jumpBtn"),quality:it("quality"),err:it("err"),journalBtn:it("journalBtn"),bagBtn:it("bagBtn"),rodBtn:it("rodBtn"),actBtn:it("actBtn"),reelBtn:it("reelBtn"),card:it("card"),photoExit:it("photoExit"),tutoReplay:it("tutoReplay"),resetAll:it("resetAll"),journal:it("journal"),bag:it("bag"),bbody:it("bbody"),timeBox:it("timeBox"),fade:it("fade"),fullMenu:it("fullMenu")},pn=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;document.body.classList.toggle("touch",pn);function Cp(n){console.error(n),re.err.textContent="Impossible de lancer la 3D sur cet appareil : "+(n&&n.message?n.message:n),re.err.hidden=!1}var bi;try{bi=new Ql({canvas:it("c"),antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(n){throw Cp(n),n}bi.toneMapping=ws;bi.shadowMap.enabled=!0;bi.shadowMap.type=Ms;bi.setClearColor(0);var li=new vs;li.environmentIntensity=.8;var Ei=new si(68,innerWidth/innerHeight,.06,5e3);li.add(Ei);var A={qname:null,q:null,field:null,tex:null,forestTex:null,treeList:null,terrain:null,grass:[],forest:null,rocks:null,pollen:null,lake:null,sky:null,sunVis:null,composer:null,bloom:null,finalPass:null,player:null,audio:new gc,started:!1,paused:!0,photo:!1,dyn:1,envDirty:!1,envTimer:0,exposure:.5,time:0,baseFov:68,maxDt:.05,fishing:null,hud:null,progress:null,tuto:null,dock:null};function Ns(n,e){re.bar.style.width=Math.round(n*100)+"%",e&&(re.status.textContent=e)}var Yo=()=>new Promise(n=>requestAnimationFrame(()=>n()));async function by(){Ns(.02,"Sculpture du relief\u2026"),await Yo();let n=new ac;await n.generate(e=>Ns(.02+e*.5)),A.field=n,Se.uHeight.value=n.texture(),Ns(.55,"Peinture des textures\u2026"),await Yo(),A.tex=new cc(bi).bakeAll(),Se.uMacro.value=A.tex.macro,Ns(.68,"Plantation de la for\xEAt\u2026"),await Yo(),A.forestTex=Yf(n),A.treeList=Zf(n),Ns(.8,"Lever du soleil\u2026"),await Yo(),A.sky=new pc(bi,li),A.sunVis=new lc(bi,Se.uHeight.value),A.terrainMat=qf(A.tex,A.forestTex),A.lake=new dc(A.tex.waterN),li.add(A.lake),li.add(np()),A.dock=rp(n,A.tex),li.add(A.dock),A.player=new mc(Ei,n,bi.domElement),A.player.yaw=Math.atan2(-(Si.x-Ct.x),-(Si.z-Ct.z))+.05,A.player.getColliders=(e,t,i)=>{A.forest&&A.forest.colliders(e,t,i),A.rocks&&A.rocks.colliders(e,t,i)},A.player.onStep=(e,t,i)=>A.audio.step(e,t,i),A.player.onUnlock=()=>{!A.paused&&!Jo()&&Oc()},A.player.bindTouch(re.touch,re.knob,re.joy),A.progress=new Pc,A.hud=new Cc(pn),A.fishing=new Rc({scene:li,camera:Ei,player:A.player,field:n,audio:A.audio,progress:A.progress,sky:A.sky}),A.tuto=new Dc({fishing:A.fishing,player:A.player,progress:A.progress,camera:Ei,isTouch:pn,audio:A.audio,getHour:()=>parseFloat(re.hour.value),toast:e=>A.hud.toast(e,"gift",3.5),travel:wy}),A.workshop=new Lc({root:re.bbody,title:re.bag.querySelector("h2"),fishing:A.fishing,progress:A.progress,isTouch:pn,onEvent:(e,t)=>{e==="guide"&&(A.hud.level(A.progress),Uc()),A.tuto.event(e,t)}}),A.fishing.on(Sy),A.player.onJump=()=>A.tuto.event("jump"),A.hud.level(A.progress),A.hud.bait(A.fishing.rig,A.progress.d.vifs),Uc(),jo(parseFloat(re.hour.value)),Ns(.9,"Mise en place\u2026"),await Yo(),Ru(My()),A.player.update(0),Ns(1,""),re.status.textContent="",re.menu.classList.add("ready"),re.play.disabled=!1,re.play.focus()}function My(){let n=null;try{n=localStorage.getItem("lac-qualite")}catch{}return ru[n]?n:Bf()}function Ru(n){let e=ru[n];A.qname=n,A.q=e;try{localStorage.setItem("lac-qualite",n)}catch{}for(let s of re.quality.querySelectorAll("button"))s.setAttribute("aria-pressed",s.dataset.q===n?"true":"false");A.terrain&&(li.remove(A.terrain),A.terrain.geometry.dispose()),A.terrain=new Ge($f(A.field,e.terrainSeg),A.terrainMat),A.terrain.receiveShadow=!0,li.add(A.terrain);for(let s of A.grass)li.remove(s),s.geometry.dispose(),s.material.dispose();A.grass=[uu(e.grassNear,A.forestTex)],e.grassFar&&A.grass.push(uu(e.grassFar,A.forestTex)),A.grass.forEach(s=>li.add(s)),A.forest&&A.forest.dispose(),A.forest=new hc(li,A.treeList,A.tex,e),A.forest.update(A.player.pos,!0),A.rocks&&A.rocks.dispose(),A.rocks=new uc(li,A.field,A.tex,e.rocks),A.pollen&&(li.remove(A.pollen),A.pollen.geometry.dispose(),A.pollen.material.dispose()),A.pollen=ip(e.particles),li.add(A.pollen),A.pollen.renderOrder=2,A.lake.hidden=[...A.grass,A.pollen,...A.fishing.fx.hiddenInReflection];let t=A.sky.sun;t.shadow.mapSize.set(e.shadow,e.shadow),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null),A.composer&&(A.composer.renderTarget1.dispose(),A.composer.renderTarget2.dispose());let i=new bt(4,4,{type:Et,samples:e.msaa});A.composer=new nc(bi,i),A.composer.addPass(new sc(li,Ei)),A.bloom=null,e.bloom&&(A.bloom=new Er(new ve(256,256),.12,.5,6),A.composer.addPass(A.bloom)),A.composer.addPass(new rc),A.finalPass=new wr({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 d = vUv - 0.5;
        c.rgb *= 1.0 - dot(d, d) * 0.6;
        float n = fract(sin(dot(vUv * 913.7 + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
        c.rgb += (n - 0.5) * 0.014;
        gl_FragColor = c;
      }`}),A.composer.addPass(A.finalPass),Nc(),A.forest.update(A.player.pos,!0)}function Nc(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,A.q?A.q.pixelRatio:1)*A.dyn;Ei.aspect=n/e,A.baseFov=n/e<.8?78:68,Ei.fov=A.baseFov,Ei.updateProjectionMatrix(),A.fishing&&A.fishing.fx.setPixelScale(3.1*e*t/720),bi.setPixelRatio(t),bi.setSize(n,e,!1),A.composer&&(A.composer.setPixelRatio(t),A.composer.setSize(n,e)),A.lake&&A.q&&A.lake.setSize(n*t,e*t,A.q.water)}addEventListener("resize",Nc);function jo(n){A.sky.setHour(n),Se.uSunVis.value=A.sunVis.bake(A.sky.dir),A.envDirty=!0;let e=Math.floor(n),t=Math.floor((n-e)*60);re.hourVal.textContent=pn?`${e}h${String(t).padStart(2,"0")}`:`${e} h ${String(t).padStart(2,"0")}`,A.audio.day=ct.smoothstep(A.sky.dir.y,-.05,.12)}re.hour.addEventListener("input",()=>jo(parseFloat(re.hour.value)));re.quality.addEventListener("click",n=>{let e=n.target.closest("button[data-q]");!e||e.dataset.q===A.qname||!A.field||(re.status.textContent="Changement de qualit\xE9\u2026",setTimeout(()=>{Ru(e.dataset.q),re.status.textContent=""},30))});async function kc(){if(!A.field)return;A.audio.start();let n=!A.started;A.started=!0,A.paused=!1,A.player.enabled=!0,re.menu.classList.add("hidden"),re.title.textContent="Pause",re.play.textContent="Reprendre",document.body.classList.add("playing");let e=!0;pn||(e=await A.player.lock()),(n||A.tutoRestart)&&!A.progress.d.tutoDone&&A.tuto.start(A.tutoRestart?0:A.progress.d.tuto),A.tutoRestart=!1,Uc();let t="";e?A.tuto.active||(t=pn?"Touche Canne pour p\xEAcher \xB7 carnet et atelier de montage en haut":"F : canne \xB7 clic : lancer / ferrer / mouliner \xB7 J : carnet \xB7 B : montage \xB7 \xC9chap : menu"):t="Souris non captur\xE9e : clic maintenu pour regarder (clic droit quand la canne est sortie)",re.hint.textContent=t,re.hint.classList.toggle("show",!!t),clearTimeout(A.hintT),A.hintT=setTimeout(()=>re.hint.classList.remove("show"),7e3)}function Oc(){A.paused=!0,A.player.enabled=!1,A.player.keys.clear(),A.fishing&&A.fishing.release(),re.actBtn.classList.remove("held"),re.menu.classList.remove("hidden"),document.body.classList.remove("playing"),Cu(),Uc(),document.pointerLockElement&&document.exitPointerLock()}function Uc(){A.progress&&(re.tutoReplay.hidden=!A.started&&!A.progress.d.tutoDone&&A.progress.d.tuto===0,re.resetAll.hidden=A.progress.d.catches===0&&!A.started)}function Sy(n,e){let t=A.hud;n==="toast"&&t.toast(e.text,e.kind,e.dur),n==="state"&&(document.body.classList.toggle("rod",e!=="off"),(e==="charging"||e==="off"||e==="fight")&&t.hideCard()),n==="landed"&&t.showCard(e.fish,e),n==="decided"&&(t.cardResult(e),t.level(A.progress),e.levelUp&&t.toast(`Niveau ${e.levelUp} !`,"gift",3),t.bait(A.fishing.rig,A.progress.d.vifs),A.hud.isOpen("bag")&&A.workshop.render()),(n==="gear"||n==="run")&&t.bait(A.fishing.rig,A.progress.d.vifs),n==="state"&&(e==="ready"||e==="waiting")&&A.hud.isOpen("bag")&&A.workshop.render(),A.tuto.event(n,e)}function Us(n,e){let t=e!==void 0?e:!A.hud.isOpen(n);if(t&&(Cu(n),n==="journal"?A.hud.renderJournal(A.progress):A.workshop.render(),A.fishing.release()),A.hud.isOpen(n)===t)return;A.hud.open(n,t),n==="bag"&&!t&&A.workshop.onClose();let i=Jo();document.body.classList.toggle("modal-on",i),i?(A.player.keys.clear(),A.player.enabled=!1,document.pointerLockElement&&(A.relock=!0,document.exitPointerLock())):A.started&&!A.paused&&(A.player.enabled=!0,A.relock&&!pn&&A.player.lock(),A.relock=!1),A.tuto.event(n,t)}function Cu(n){for(let e of["journal","bag"])e!==n&&A.hud&&A.hud.isOpen(e)&&Us(e,!1)}var Jo=()=>A.hud&&(A.hud.isOpen("journal")||A.hud.isOpen("bag"));re.play.addEventListener("click",kc);re.pause.addEventListener("click",Oc);re.sound.addEventListener("click",()=>{A.audio.setMuted(!A.audio.muted);let n=A.audio.muted?"Son coup\xE9":"Son";re.sound.setAttribute("aria-pressed",A.audio.muted?"false":"true"),re.sound.setAttribute("aria-label",n),re.sound.querySelector(".lb").textContent=n});re.photo.addEventListener("click",()=>Pu());re.photoExit.addEventListener("click",()=>Pu());re.journalBtn.addEventListener("click",()=>Us("journal"));re.bagBtn.addEventListener("click",()=>Us("bag"));for(let n of["journal","bag"])re[n].addEventListener("click",e=>{(e.target===re[n]||e.target.closest("[data-close]"))&&Us(n,!1)});re.card.addEventListener("click",n=>{n.target.closest("#keepBtn")&&A.fishing.decide(!0),n.target.closest("#relBtn")&&A.fishing.decide(!1)});re.tutoReplay.addEventListener("click",()=>{A.progress.d.tutoDone=!1,A.progress.d.tuto=0,A.progress.save(),A.tutoRestart=!0,A.tuto.active&&A.tuto.finish(),kc()});re.resetAll.addEventListener("click",()=>{if(re.resetAll.dataset.confirm!=="1"){re.resetAll.dataset.confirm="1",re.resetAll.textContent="Effacer toute la progression ? Clique pour confirmer",setTimeout(()=>{re.resetAll.dataset.confirm="",re.resetAll.textContent="Nouvelle partie"},4e3);return}re.resetAll.dataset.confirm="",re.resetAll.textContent="Nouvelle partie",A.fishing.busy&&A.fishing.reelIn(),A.progress.reset(),A.fishing.setRig({...ji},!0,!0),A.workshop.g&&A.workshop.quitGuide(!1),A.hud.level(A.progress),A.tutoRestart=!0,A.tuto.active&&A.tuto.finish(),kc()});re.rodBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),A.fishing.toggleRod()});re.reelBtn.addEventListener("pointerdown",n=>{n.stopPropagation(),A.fishing.reelIn()});re.actBtn.addEventListener("pointerdown",n=>{n.stopPropagation();try{re.actBtn.setPointerCapture(n.pointerId)}catch{}re.actBtn.classList.add("held"),A.fishing.press()});var Pp=()=>{re.actBtn.classList.remove("held"),A.fishing.release()};re.actBtn.addEventListener("pointerup",Pp);re.actBtn.addEventListener("pointercancel",Pp);bi.domElement.addEventListener("pointerdown",n=>{n.pointerType==="touch"||n.button!==0||A.paused||!A.started||Jo()||(A.player.locked||A.fishing.state!=="off")&&A.fishing.press()});addEventListener("pointerup",n=>{n.pointerType==="touch"||n.button!==0||A.fishing&&A.fishing.release()});async function Ip(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{re.full.hidden=!0,re.fullMenu.hidden=!0}}re.full.addEventListener("click",Ip);re.fullMenu.addEventListener("click",Ip);re.fullMenu.hidden=!(pn&&document.fullscreenEnabled);if(pn){let n=0,e=()=>{clearTimeout(n),re.timeBox.classList.remove("open")},t=o=>{clearTimeout(n),n=setTimeout(e,o)};re.timeBox.addEventListener("click",o=>{o.target.closest(".pop")||(o.preventDefault(),re.timeBox.classList.toggle("open")?t(5e3):e())}),re.hour.addEventListener("input",()=>t(2500));let i=null,s=o=>{let a=re.hour.getBoundingClientRect(),l=parseFloat(re.hour.min),c=parseFloat(re.hour.max),h=l+ct.clamp((o-a.left)/a.width,0,1)*(c-l);re.hour.value=String(h),jo(h),t(2500)};re.hour.addEventListener("pointerdown",o=>{if(o.pointerType==="touch"){o.preventDefault(),i=o.pointerId;try{re.hour.setPointerCapture(o.pointerId)}catch{}s(o.clientX)}}),re.hour.addEventListener("pointermove",o=>{o.pointerId===i&&s(o.clientX)});let r=o=>{o.pointerId===i&&(i=null)};re.hour.addEventListener("pointerup",r),re.hour.addEventListener("pointercancel",r),document.addEventListener("pointerdown",o=>{re.timeBox.contains(o.target)||e()},!0)}function wy(){A.fishing.busy||(re.fade.classList.add("on"),setTimeout(()=>{let n=A.player;n.pos.set(Fe.x+Fe.ux*(Fe.len-2),Fe.top,Fe.z+Fe.uz*(Fe.len-2)),n.vel.set(0,0,0),n.yaw=Math.atan2(-Fe.ux,-Fe.uz),n.pitch=-.03,re.fade.classList.remove("on")},420))}function Pu(){A.photo=!A.photo,document.body.classList.toggle("photo",A.photo),A.tuto&&A.tuto.event("photo",A.photo)}re.run.addEventListener("pointerdown",n=>{n.stopPropagation(),A.player.touchRun=!A.player.touchRun,re.run.setAttribute("aria-pressed",String(A.player.touchRun))});re.jump.addEventListener("pointerdown",n=>{n.stopPropagation(),A.player.jumpReq=!0});addEventListener("keydown",n=>{if(!A.started)return;if(n.code==="Escape"&&!A.paused&&!A.player.locked){Jo()?Cu():Oc();return}if(A.paused)return;if(A.tuto.key(n.code)){n.preventDefault();return}let e=A.fishing;if(!n.repeat&&(n.code==="KeyF"&&e.toggleRod(),n.code==="KeyE"&&!Jo()&&e.press(),n.code==="KeyR"&&e.reelIn(),n.code==="KeyG"&&e.decide(!0),n.code==="KeyJ"&&Us("journal"),n.code==="KeyB"&&Us("bag"),A.hud.isOpen("bag"))){let t=/^(?:Digit|Numpad)([1-7])$/.exec(n.code);t&&!A.workshop.g&&(A.fishing.busy?A.hud.toast("Ram\xE8ne d'abord ta ligne (R)","warn"):A.workshop.presetIndex(Number(t[1])-1))}if(n.code==="KeyH"&&Pu(),n.code==="KeyM"&&re.sound.click(),n.code==="KeyT"||n.code==="KeyY"){let t=parseFloat(re.hour.value)+(n.code==="KeyT"?.25:-.25);re.hour.value=String(ct.clamp(t,parseFloat(re.hour.min),parseFloat(re.hour.max))),jo(parseFloat(re.hour.value))}});addEventListener("keyup",n=>{n.code==="KeyE"&&A.fishing&&A.fishing.release()});var Rp=performance.now(),Fc=0,Au=0,Zo=0,Ko=0;function Lp(n){if(requestAnimationFrame(Lp),!A.composer)return;let e=Math.max(0,(n-Rp)/1e3),t=Math.min(e,A.maxDt);if(Rp=n,A.time+=t,Se.uTime.value=A.time,A.started||(A.player.yaw+=Math.sin(A.time*.12)*6e-4),A.player.update(A.paused?0:t),A.started&&!A.paused){let r=A.player.keys,o=A.fishing;o.leanKeys=o.state==="fight"?(r.has("KeyD")||r.has("ArrowRight")?1:0)-(r.has("KeyA")||r.has("ArrowLeft")?1:0):0,o.exposure=A.exposure,o.update(t),A.tuto.update(t)}if(A.fishing&&A.started){let r=A.fishing,o=A.hud;o.prompt(r.state,r.baitId,r),o.power(r.state==="charging"?r.power:null),o.fight(r.state==="fight"?r.fight:null,r.lean),o.tick(t),document.body.classList.toggle("fighting",r.state==="fight"),document.body.classList.toggle("caught",r.state==="landing"||r.state==="caught"||o.el.card.classList.contains("show")),!A.walked&&A.player.moved>40&&(A.walked=!0,document.body.classList.add("walked"));let a=A.baseFov*(1-.13*r.zoom);Math.abs(Ei.fov-a)>.01&&(Ei.fov=a,Ei.updateProjectionMatrix())}Se.uCamPos.value.copy(Ei.position),Se.uPlayer.value.copy(A.player.pos),A.forest.update(Ei.position),A.sky.followShadow(A.player.pos,A.q.shadowSize),A.sky.tick(A.time),A.envDirty?(A.envTimer-=t,A.envTimer<=0&&(A.sky.updateEnvironment(),A.envDirty=!1,A.envTimer=.25)):A.envTimer=Math.max(0,A.envTimer-t),A.exposure+=(A.sky.exposure-A.exposure)*(1-Math.exp(-t*2.5)),bi.toneMappingExposure=A.exposure,A.finalPass.uniforms.uTime.value=A.time,A.bloom&&(A.bloom.strength=.08+.06*ct.smoothstep(.25-A.sky.dir.y,0,.25));let i=.5+.5*Math.sin(A.time*.23)*Math.sin(A.time*.071+1.3),s=ct.smoothstep(4-A.field.sample(A.player.pos.x,A.player.pos.z),0,3.5);if(A.audio.update(A.time,i,s),A.composer.render(t),Fc+=e,Au++,Fc>1){let r=Au/Fc;re.fps.textContent=Math.round(r)+" i/s",A.started&&!A.paused&&(r<38?(Zo++,Ko=0):r>57?(Ko++,Zo=0):(Zo=0,Ko=0),Zo>=2&&A.dyn>.6&&(A.dyn=Math.max(.6,A.dyn-.1),Nc(),Zo=0),Ko>=4&&A.dyn<1&&(A.dyn=Math.min(1,A.dyn+.1),Nc(),Ko=0)),Fc=0,Au=0}}by().then(()=>requestAnimationFrame(Lp)).catch(Cp);window.__lac={S:A,U:Se,scene:li,camera:Ei,renderer:bi,setHour:jo,applyQuality:Ru,start:kc,pause:Oc,toggleModal:Us};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
