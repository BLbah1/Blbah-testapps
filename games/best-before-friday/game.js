(()=>{var Np=Object.defineProperty;var Up=(i,t)=>{for(var e in t)Np(i,e,{get:t[e],enumerable:!0})};var Ad=0,oh=1,Ed=2;var ps=1,Rd=2,hr=3,qi=0,$e=1,xn=2,ms=0,ur=1,xa=2,lh=3,ch=4,Cd=5;var gs=100,Id=101,Pd=102,Ld=103,Dd=104,Nd=200,Ud=201,Fd=202,Od=203,hh=204,uh=205,Bd=206,zd=207,kd=208,Gd=209,Vd=210,Hd=211,Wd=212,Xd=213,qd=214,To=0,wo=1,Ao=2,Xs=3,Eo=4,Ro=5,Co=6,Io=7,dh=0,Yd=1,Zd=2,gi=0,fh=1,ph=2,mh=3,gh=4,xh=5,_h=6,vh=7;var yh=300,Pi=301,Yi=302,_a=303,va=304,Po=1e3,hi=1001,Lo=1002,Le=1003,ol=1004;var Mh=1005;var pn=1006,Jd=1007;var xs=1008;var wn=1009,Sh=1010,bh=1011,dr=1012,ll=1013,ni=1014,_n=1015,Nn=1016,cl=1017,hl=1018,_s=1020,Th=35902,wh=35899,Ah=1021,Eh=1022,ii=1023,di=1026,xi=1027,ul=1028,dl=1029,Zi=1030,fl=1031;var pl=1033,ya=33776,Ma=33777,Sa=33778,ba=33779,ml=35840,gl=35841,xl=35842,_l=35843,vl=36196,yl=37492,Ml=37496,Sl=37488,bl=37489,Ta=37490,Tl=37491,wl=37808,Al=37809,El=37810,Rl=37811,Cl=37812,Il=37813,Pl=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,zl=36492,kl=36494,Gl=36495,Vl=36283,Hl=36284,wa=36285,Wl=36286;var Gr=2300,Do=2301,So=2302,Zc=2303,Jc=2400,$c=2401,Kc=2402;var $d=3200;var Xl=0,Kd=1,Li="",fn="srgb",ls="srgb-linear",Vr="linear",ye="srgb";var bo=7680;var Qd=519,jd=512,tf=513,ef=514,Rh=515,nf=516,sf=517,Ch=518,Ih=519,Ph=35044,ql=35048;var Lh="300 es",kn=2e3,qs=2001;function Fp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Op.Float16Array=Float16Array);function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=Hr("canvas");return i.style.display="block",i}var Gu={},Ys=null;function Wr(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=af(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=af(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ui(...i){let t=i.join(" ");t in Gu||(Gu[t]=!0,Wt(...i))}function of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lf={[To]:To,[Ao]:Co,[Eo]:Eo,[Xs]:Ro,[wo]:wo,[Co]:Ao,[Io]:Io,[Ro]:Xs},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,No=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function zp(i,t){return(i%t+t)%t}function Mc(i,t,e){return(1-e)*i+e*t}function Yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[a+0],d=r[a+1],u=r[a+2],_=r[a+3];if(f!==_||l!==p||c!==d||h!==u){let m=l*p+c*d+h*u+f*_;m<0&&(p=-p,d=-d,u=-u,_=-_,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),M=Math.sin(S);g=Math.sin(g*S)/M,o=Math.sin(o*S)/M,l=l*g+p*o,c=c*g+d*o,h=h*g+u*o,f=f*g+_*o}else{l=l*g+p*o,c=c*g+d*o,h=h*g+u*o,f=f*g+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],p=r[a+1],d=r[a+2],u=r[a+3];return t[e]=o*u+h*f+l*d-c*p,t[e+1]=l*u+h*p+c*f-o*d,t[e+2]=c*u+h*d+o*p-l*f,t[e+3]=h*u-o*f-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),p=l(n/2),d=l(s/2),u=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*d*u,this._y=c*d*f-p*h*u,this._z=c*h*u+p*d*f,this._w=c*h*f-p*d*u;break;case"YXZ":this._x=p*h*f+c*d*u,this._y=c*d*f-p*h*u,this._z=c*h*u-p*d*f,this._w=c*h*f+p*d*u;break;case"ZXY":this._x=p*h*f-c*d*u,this._y=c*d*f+p*h*u,this._z=c*h*u+p*d*f,this._w=c*h*f-p*d*u;break;case"ZYX":this._x=p*h*f-c*d*u,this._y=c*d*f+p*h*u,this._z=c*h*u-p*d*f,this._w=c*h*f+p*d*u;break;case"YZX":this._x=p*h*f+c*d*u,this._y=c*d*f+p*h*u,this._z=c*h*u-p*d*f,this._w=c*h*f-p*d*u;break;case"XZY":this._x=p*h*f-c*d*u,this._y=c*d*f-p*h*u,this._z=c*h*u+p*d*f,this._w=c*h*f+p*d*u;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new L,Vu=new Sn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],d=n[5],u=n[8],_=s[0],m=s[3],g=s[6],S=s[1],M=s[4],v=s[7],A=s[2],w=s[5],x=s[8];return r[0]=a*_+o*S+l*A,r[3]=a*m+o*M+l*w,r[6]=a*g+o*v+l*x,r[1]=c*_+h*S+f*A,r[4]=c*m+h*M+f*w,r[7]=c*g+h*v+f*x,r[2]=p*_+d*S+u*A,r[5]=p*m+d*M+u*w,r[8]=p*g+d*v+u*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,d=c*r-a*l,u=e*f+n*p+s*d;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/u;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bc=new Yt,Hu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var pe=kp();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=Hr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Vp=0,wc=new L,mn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=pn,a=xs,o=ii,l=wn,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Ji(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Po:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Po:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=yh;mn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],d=l[5],u=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-_)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+_)<.1&&Math.abs(u+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,A=(g+1)/2,w=(h+p)/4,x=(f+_)/4,y=(u+m)/4;return M>v&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-u)*(m-u)+(f-_)*(f-_)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(m-u)/S,this.y=(f-_)/S,this.z=(p-h)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,p,d,u,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,p,d,u,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,p,d,u,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=p,g[3]=d,g[7]=u,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,d=a*f,u=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+u*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=u+d*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,d=l*f,u=c*h,_=c*f;e[0]=p+_*o,e[4]=u*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-u,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,d=l*f,u=c*h,_=c*f;e[0]=p-_*o,e[4]=-a*f,e[8]=u+d*o,e[1]=d+u*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,d=a*f,u=o*h,_=o*f;e[0]=l*h,e[4]=u*c-d,e[8]=p*c+_,e[1]=l*f,e[5]=_*c+p,e[9]=d*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,d=a*c,u=o*l,_=o*c;e[0]=l*h,e[4]=_-p*f,e[8]=u*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+u,e[10]=p-_*f}else if(t.order==="XZY"){let p=a*l,d=a*c,u=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+_,e[5]=a*h,e[9]=d*f-u,e[2]=u*f-d,e[6]=o*h,e[10]=_*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hp,t,Wp)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Bi.crossVectors(n,Rn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Bi.crossVectors(n,Rn)),Bi.normalize(),Va.crossVectors(Rn,Bi),s[0]=Bi.x,s[4]=Va.x,s[8]=Rn.x,s[1]=Bi.y,s[5]=Va.y,s[9]=Rn.y,s[2]=Bi.z,s[6]=Va.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],d=n[13],u=n[2],_=n[6],m=n[10],g=n[14],S=n[3],M=n[7],v=n[11],A=n[15],w=s[0],x=s[4],y=s[8],E=s[12],R=s[1],D=s[5],F=s[9],P=s[13],O=s[2],G=s[6],X=s[10],B=s[14],Q=s[3],V=s[7],K=s[11],lt=s[15];return r[0]=a*w+o*R+l*O+c*Q,r[4]=a*x+o*D+l*G+c*V,r[8]=a*y+o*F+l*X+c*K,r[12]=a*E+o*P+l*B+c*lt,r[1]=h*w+f*R+p*O+d*Q,r[5]=h*x+f*D+p*G+d*V,r[9]=h*y+f*F+p*X+d*K,r[13]=h*E+f*P+p*B+d*lt,r[2]=u*w+_*R+m*O+g*Q,r[6]=u*x+_*D+m*G+g*V,r[10]=u*y+_*F+m*X+g*K,r[14]=u*E+_*P+m*B+g*lt,r[3]=S*w+M*R+v*O+A*Q,r[7]=S*x+M*D+v*G+A*V,r[11]=S*y+M*F+v*X+A*K,r[15]=S*E+M*P+v*B+A*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],d=t[14],u=t[3],_=t[7],m=t[11],g=t[15],S=l*d-c*p,M=o*d-c*f,v=o*p-l*f,A=a*d-c*h,w=a*p-l*h,x=a*f-o*h;return e*(_*S-m*M+g*v)-n*(u*S-m*A+g*w)+s*(u*M-_*A+g*x)-r*(u*v-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],d=t[11],u=t[12],_=t[13],m=t[14],g=t[15],S=e*o-n*a,M=e*l-s*a,v=e*c-r*a,A=n*l-s*o,w=n*c-r*o,x=s*c-r*l,y=h*_-f*u,E=h*m-p*u,R=h*g-d*u,D=f*m-p*_,F=f*g-d*_,P=p*g-d*m,O=S*P-M*F+v*D+A*R-w*E+x*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*P-l*F+c*D)*G,t[1]=(s*F-n*P-r*D)*G,t[2]=(_*x-m*w+g*A)*G,t[3]=(p*w-f*x-d*A)*G,t[4]=(l*R-a*P-c*E)*G,t[5]=(e*P-s*R+r*E)*G,t[6]=(m*v-u*x-g*M)*G,t[7]=(h*x-p*v+d*M)*G,t[8]=(a*F-o*R+c*y)*G,t[9]=(n*R-e*F-r*y)*G,t[10]=(u*w-_*v+g*S)*G,t[11]=(f*v-h*w-d*S)*G,t[12]=(o*E-a*D-l*y)*G,t[13]=(e*D-n*E+s*y)*G,t[14]=(_*M-u*A-m*S)*G,t[15]=(h*A-f*M+p*S)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,d=r*h,u=r*f,_=a*h,m=a*f,g=o*f,S=l*c,M=l*h,v=l*f,A=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(d+v)*A,s[2]=(u-M)*A,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(p+g))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(u+M)*x,s[9]=(m-S)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,f=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),u,_;if(l)u=r/(a-r),_=a*r/(a-r);else if(o===kn)u=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===qs)u=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),u,_;if(l)u=1/(a-r),_=a/(a-r);else if(o===kn)u=-2/(a-r),_=-(a+r)/(a-r);else if(o===qs)u=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new L,Kn=new he,Hp=new L(0,0,0),Wp=new L(1,1,1),Bi=new L,Va=new L,Rn=new L,Xu=new he,qu=new Sn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,Yu=new L,Rs=new Sn,Mi=new he,Ha=new L,Cr=new L,qp=new L,Yp=new Sn,Zu=new L(1,0,0),Ju=new L(0,1,0),$u=new L(0,0,1),Ku={type:"added"},Zp={type:"removed"},Cs={type:"childadded",child:null},Ac={type:"childremoved",child:null},Ec=!0,Rc=!0,an=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new In,n=new Sn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Yt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Cr,Ha,this.up):Mi.lookAt(Ha,Cr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),d=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};an.DEFAULT_UP=new L(0,1,0);var Mn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,u=.005;c.inputState.pinching&&p>d+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=zp(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cc(a,r,t+1/3),this.g=Cc(a,r,t),this.b=Cc(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return pe.workingToColorSpace(sn.copy(this),t),Math.round(oe(sn.r*255,0,255))*65536+Math.round(oe(sn.g*255,0,255))*256+Math.round(oe(sn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=fn){pe.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(ns),Qn.s===0&&(Qn.h=ns.h),ns.s===0&&(ns.h=Qn.h);let n=Mc(Qn.h,ns.h,e),s=Mc(Qn.s,ns.s,e),r=Mc(Qn.l,ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Rt;Rt.NAMES=uf;var Yr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new L,Si=new L,Ic=new L,bi=new L,Is=new L,Ps=new L,Qu=new L,Pc=new L,Lc=new L,Dc=new L,Nc=new we,Uc=new we,Fc=new we,$s=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Si.subVectors(n,e),Ic.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(Si),l=jn.dot(Ic),c=Si.dot(Si),h=Si.dot(Ic),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(c*l-o*h)*p,u=(a*h-o*l)*p;return r.set(1-d-u,u,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Si.subVectors(t,e),jn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),jn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ps.subVectors(r,n),Pc.subVectors(t,n);let l=Is.dot(Pc),c=Ps.dot(Pc);if(l<=0&&c<=0)return e.copy(n);Lc.subVectors(t,s);let h=Is.dot(Lc),f=Ps.dot(Lc);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Is,a);Dc.subVectors(t,r);let d=Is.dot(Dc),u=Ps.dot(Dc);if(u>=0&&d<=u)return e.copy(r);let _=d*c-l*u;if(_<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ps,o);let m=h*u-d*f;if(m<=0&&f-h>=0&&d-u>=0)return Qu.subVectors(r,s),o=(f-h)/(f-h+(d-u)),e.copy(s).addScaledVector(Qu,o);let g=1/(m+_+p);return a=_*g,o=p*g,e.copy(n).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ir),Xa.subVectors(this.max,Ir),Ls.subVectors(t.a,Ir),Ds.subVectors(t.b,Ir),Ns.subVectors(t.c,Ir),!Oc($p,Ls,Ds,Ns,Xa)))return!1;zi.subVectors(Ds,Ls),ki.subVectors(Ns,Ds),is.subVectors(Ls,Ns);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-is.z,is.y,zi.z,0,-zi.x,ki.z,0,-ki.x,is.z,0,-is.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-is.y,is.x,0];return Oc(e,Ls,Ds,Ns,Xa)?(qa.crossVectors(zi,ki),e=[qa.x,qa.y,qa.z],Oc(e,Ls,Ds,Ns,Xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new L,new L,new L,new L,new L,new L,new L,new L],ti=new L,Wa=new pi,Ls=new L,Ds=new L,Ns=new L,zi=new L,ki=new L,is=new L,Ir=new L,Xa=new L,qa=new L,ss=new L,$p=[1,0,0,0,1,0,0,0,1];function Oc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new L,Ya=new rt,Kp=0,He=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.array)}};var Ks=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qs=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qp=new pi,Pr=new L,Bc=new L,Ei=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Bc)),this.expandByPoint(Pr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jp=0,zn=new he,zc=new an,Us=new L,Cn=new pi,Lr=new pi,li=new L,Za=new L,Ja=new L,Ie=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fp(t)?Qs:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,Cn.min),Ja.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(Cn.min,Lr.min),Ja.addVectors(Cn.max,Lr.max),Cn.expandByPoint(Za),Cn.expandByPoint(Ja)):(Cn.expandByPoint(Lr.min),Cn.expandByPoint(Lr.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(t,c),li.add(Us)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new L,l[E]=new L;let h=new L,f=new L,p=new L,d=new rt,u=new rt,_=new rt,m=new L,g=new L;function S(E,R,D){c[E]=c[R]=c[D]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,R),p.fromBufferAttribute(n,D),d.fromBufferAttribute(r,E),u.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),f.sub(h),p.sub(h),u.sub(d),_.sub(d);let F=1/(u.x*_.y-_.x*u.y);isFinite(F)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(p,-u.y).multiplyScalar(F),g.copy(p).multiplyScalar(u.x).addScaledVector(f,-_.x).multiplyScalar(F),o[E].add(m),o[R].add(m),o[D].add(m),l[E].add(g),l[R].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,R=M.length;E<R;++E){let D=M[E],F=D.start,P=D.count;for(let O=F,G=Math.min(t.count,F+P);O<G;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new L,A=new L,w=new L,x=new L;function y(E){w.fromBufferAttribute(s,E),x.copy(w);let R=o[E];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),A.crossVectors(x,R);let F=A.dot(l[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,F)}for(let E=0,R=n.count;E<R;++E)c[E]&&y(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let p=0,d=t.count;p<d;p+=3){let u=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),d=0,u=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)p[u++]=c[d++]}return new He(p,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],d=t(p,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ju(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new L,js=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.data.array)}},kc=new L,tm=new L,em=new Yt,ei=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||em.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nm=0,mi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=ur,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tr=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Dr=new L,Os=new L,Bs=new L,zs=new rt,Nr=new rt,df=new he,$a=new L,Ur=new L,Ka=new L,td=new rt,Gc=new rt,ed=new rt,Jr=class extends an{constructor(t=new tr){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zr(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new js(n,3,0,!1)),Fs.setAttribute("uv",new js(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),df.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qa($a.set(-.5,-.5,0),Bs,a,Os,s,r),Qa(Ur.set(.5,-.5,0),Bs,a,Os,s,r),Qa(Ka.set(.5,.5,0),Bs,a,Os,s,r),td.set(0,0),Gc.set(1,0),ed.set(1,1);let o=t.ray.intersectTriangle($a,Ur,Ka,!1,Dr);if(o===null&&(Qa(Ur.set(-.5,.5,0),Bs,a,Os,s,r),Gc.set(0,1),o=t.ray.intersectTriangle($a,Ka,Ur,!1,Dr),o===null))return;let l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:$s.getInterpolation(Dr,$a,Ur,Ka,td,Gc,ed,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Qa(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Nr.x=r*zs.x-s*zs.y,Nr.y=s*zs.x+r*zs.y):Nr.copy(zs),i.copy(t),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(df)}var wi=new L,Vc=new L,ja=new L,to=new L,$r=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vc.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),to.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ja),o=to.dot(this.direction),l=-to.dot(ja),c=to.lengthSq(),h=Math.abs(1-a*a),f,p,d,u;if(h>0)if(f=a*l-o,p=a*o-l,u=r*h,f>=0)if(p>=-u)if(p<=u){let _=1/h;f*=_,p*=_,d=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p<=-u?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=u?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vc).addScaledVector(ja,p),d}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,d=t.z-a.z,u=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,S=n.y-a.y,M=n.z-a.z,v=Math.abs(l),A=Math.abs(c),w=Math.abs(h),x,y,E,R,D,F,P,O,G,X,B,Q;if(v>=A&&v>=w?(E=l,F=f,G=u,Q=g,l>=0?(x=c,y=h,R=p,D=d,P=_,O=m,X=S,B=M):(x=h,y=c,R=d,D=p,P=m,O=_,X=M,B=S)):A>=w?(E=c,F=p,G=_,Q=S,c>=0?(x=h,y=l,R=d,D=f,P=m,O=u,X=M,B=g):(x=l,y=h,R=f,D=d,P=u,O=m,X=g,B=M)):(E=h,F=d,G=m,Q=M,h>=0?(x=l,y=c,R=f,D=p,P=u,O=_,X=g,B=S):(x=c,y=l,R=p,D=f,P=_,O=u,X=S,B=g)),E===0)return null;let V=x/E,K=y/E,lt=1/E,St=R-V*F,Ot=D-K*F,Y=P-V*G,ft=O-K*G,wt=X-V*Q,Nt=B-K*Q,st=wt*ft-Nt*Y,Ut=St*Nt-Ot*wt,Se=Y*Ot-ft*St;if(s){if(st<0||Ut<0||Se<0)return null}else if((st<0||Ut<0||Se<0)&&(st>0||Ut>0||Se>0))return null;let Bt=st+Ut+Se;if(Bt===0)return null;let Kt=lt*(st*F+Ut*G+Se*Q);return(Bt>0?Kt<0:Kt>0)?null:this.at(Kt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new he,rs=new $r,eo=new Ei,id=new L,no=new L,io=new L,so=new L,sd=new L,rd=new L,ad=new L,ro=new rt,ao=new rt,oo=new rt,Hc=new we,lo=new we,od=new L,co=new L,jt=class extends an{constructor(t=new Ie,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){lo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Hc.fromBufferAttribute(a[c],e),o?lo.addScaledVector(Hc,f):lo.addScaledVector(Hc.sub(n),f))}n.add(lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(eo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(eo,id)===null||rs.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),rs.copy(t.ray).applyMatrix4(nd),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,_=p.length;u<_;u++){let m=p[u],g=a[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,A=M;v<A;v+=3){let w=o.getX(v),x=o.getX(v+1),y=o.getX(v+2);s=ho(this,g,t,n,c,h,f,w,x,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=u,g=_;m<g;m+=3){let S=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=ho(this,a,t,n,c,h,f,S,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,_=p.length;u<_;u++){let m=p[u],g=a[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,A=M;v<A;v+=3){let w=v,x=v+1,y=v+2;s=ho(this,g,t,n,c,h,f,w,x,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=u,g=_;m<g;m+=3){let S=m,M=m+1,v=m+2;s=ho(this,a,t,n,c,h,f,S,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function im(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qi,o),l===null)return null;co.copy(o),co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,no),i.getVertexAttribute("position",l,io),i.getVertexAttribute("position",c,so);let h=im(i,t,e,n,no,io,so,od);if(h){let f=new L;$s.getBarycoord(od,no,io,so,f),s&&(i.getVertexAttribute("uv",o,ro),i.getVertexAttribute("uv",l,ao),i.getVertexAttribute("uv",c,oo),h.uv=new rt().addScaledVector(ro,f.x).addScaledVector(ao,f.y).addScaledVector(oo,f.z)),r&&(i.getVertexAttribute("uv1",o,ro),i.getVertexAttribute("uv1",l,ao),i.getVertexAttribute("uv1",c,oo),h.uv1=new rt().addScaledVector(ro,f.x).addScaledVector(ao,f.y).addScaledVector(oo,f.z)),a&&(i.getVertexAttribute("normal",o,sd),i.getVertexAttribute("normal",l,rd),i.getVertexAttribute("normal",c,ad),h.normal=new L().addScaledVector(sd,f.x).addScaledVector(rd,f.y).addScaledVector(ad,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new L,materialIndex:0};$s.getNormal(no,io,so,p.normal),h.face=p,h.barycoord=f}return h}var Kr=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Le,h=Le,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new he,ld=new he,uo=[],cd=new pi,sm=new he,Fr=new jt,Or=new Ei,hs=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),cd.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Or.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),ld.multiplyMatrices(n,ks),Fr.matrixWorld=ld,Fr.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,ul,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},as=new Ei,rm=new rt(.5,.5),fo=new L,Vi=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],d=r[7],u=r[8],_=r[9],m=r[10],g=r[11],S=r[12],M=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,g-u,A-S).normalize(),s[1].setComponents(c+a,d+h,g+u,A+S).normalize(),s[2].setComponents(c+o,d+f,g+_,A+M).normalize(),s[3].setComponents(c-o,d-f,g-_,A-M).normalize(),n)s[4].setComponents(l,p,m,v).normalize(),s[5].setComponents(c-l,d-p,g-m,A-v).normalize();else if(s[4].setComponents(c-l,d-p,g-m,A-v).normalize(),e===kn)s[5].setComponents(c+l,d+p,g+m,A+v).normalize();else if(e===qs)s[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=rm.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new he,Bo=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zo=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new he,Qc=new $r,po=new Ei,mo=new L,Qr=class extends an{constructor(t=new Ie,e=new zo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;ud.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(ud);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let u=p,_=d;u<_;u++){let m=c.getX(u);mo.fromBufferAttribute(f,m),dd(mo,m,l,s,t,e,this)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let u=p,_=d;u<_;u++)mo.fromBufferAttribute(f,u),dd(mo,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dd(i,t,e,n,s,r,a){let o=Qc.distanceSqToPoint(i);if(o<e){let l=new L;Qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jr=class extends mn{constructor(t=[],e=Pi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},us=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends mn{constructor(t,e,n=ni,s,r,a,o=Le,l=Le,c,h=di,f=1){if(h!==di&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Ri{constructor(t,e=ni,n=Pi,s,r,a=Le,o=Le,l,c=di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,d=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2));function u(_,m,g,S,M,v,A,w,x,y,E){let R=v/x,D=A/y,F=v/2,P=A/2,O=w/2,G=x+1,X=y+1,B=0,Q=0,V=new L;for(let K=0;K<X;K++){let lt=K*D-P;for(let St=0;St<G;St++){let Ot=St*R-F;V[_]=Ot*S,V[m]=lt*M,V[g]=O,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[g]=w>0?1:-1,h.push(V.x,V.y,V.z),f.push(St/x),f.push(1-K/y),B+=1}}for(let K=0;K<y;K++)for(let lt=0;lt<x;lt++){let St=p+lt+G*K,Ot=p+lt+G*(K+1),Y=p+(lt+1)+G*(K+1),ft=p+(lt+1)+G*K;l.push(St,Ot,ft),l.push(Ot,Y,ft),Q+=6}o.addGroup(d,Q,E),d+=Q,p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nr=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gn=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],u=0,_=[],m=n/2,g=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(d,2));function S(){let v=new L,A=new L,w=0,x=(e-t)/n;for(let y=0;y<=r;y++){let E=[],R=y/r,D=R*(e-t)+t;for(let F=0;F<=s;F++){let P=F/s,O=P*l+o,G=Math.sin(O),X=Math.cos(O);A.x=D*G,A.y=-R*n+m,A.z=D*X,f.push(A.x,A.y,A.z),v.set(G,x,X).normalize(),p.push(v.x,v.y,v.z),d.push(P,1-R),E.push(u++)}_.push(E)}for(let y=0;y<s;y++)for(let E=0;E<r;E++){let R=_[E][y],D=_[E+1][y],F=_[E+1][y+1],P=_[E][y+1];(t>0||E!==0)&&(h.push(R,D,P),w+=3),(e>0||E!==r-1)&&(h.push(D,F,P),w+=3)}c.addGroup(g,w,0),g+=w}function M(v){let A=u,w=new rt,x=new L,y=0,E=v===!0?t:e,R=v===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*R,0),p.push(0,R,0),d.push(.5,.5),u++;let D=u;for(let F=0;F<=s;F++){let O=F/s*l+o,G=Math.cos(O),X=Math.sin(O);x.x=E*X,x.y=m*R,x.z=E*G,f.push(x.x,x.y,x.z),p.push(0,R,0),w.x=G*.5+.5,w.y=X*.5*R+.5,d.push(w.x,w.y),u++}for(let F=0;F<s;F++){let P=A+F,O=D+F;v===!0?h.push(O,O+1,P):h.push(O+1,O,P),y+=3}c.addGroup(g,y,v===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vn=class i extends Gn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ko=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new L,v=new L,A=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],v),d(e[w+2],A),l(M,v,A,S)}function l(S,M,v,A){let w=A+1,x=[];for(let y=0;y<=w;y++){x[y]=[];let E=S.clone().lerp(v,y/w),R=M.clone().lerp(v,y/w),D=w-y;for(let F=0;F<=D;F++)F===0&&y===w?x[y][F]=E:x[y][F]=E.clone().lerp(R,F/D)}for(let y=0;y<w;y++)for(let E=0;E<2*(w-y)-1;E++){let R=Math.floor(E/2);E%2===0?(p(x[y][R+1]),p(x[y+1][R]),p(x[y][R])):(p(x[y][R+1]),p(x[y+1][R+1]),p(x[y+1][R]))}}function c(S){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(S),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let S=new L;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let v=m(S)/2/Math.PI+.5,A=g(S)/Math.PI+.5;a.push(v,1-A)}u(),f()}function f(){for(let S=0;S<a.length;S+=6){let M=a[S+0],v=a[S+2],A=a[S+4],w=Math.max(M,v,A),x=Math.min(M,v,A);w>.9&&x<.1&&(M<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function d(S,M){let v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function u(){let S=new L,M=new L,v=new L,A=new L,w=new rt,x=new rt,y=new rt;for(let E=0,R=0;E<r.length;E+=9,R+=6){S.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),A.copy(S).add(M).add(v).divideScalar(3);let D=m(A);_(w,R+0,S,D),_(x,R+2,M,D),_(y,R+4,v,D)}}function _(S,M,v,A){A<0&&S.x===1&&(a[M]=S.x-1),v.x===0&&v.z===0&&(a[M]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new he;for(let d=0;d<=t;d++){let u=d/t;s[d]=this.getTangentAt(u,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,u))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],d*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*f+this.aX,c=p*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Go=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var fd=new L,pd=new L,Wc=new Dh,Xc=new Dh,qc=new Dh,Vo=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pd.subVectors(s[0],s[1]).add(s[0]),c=pd);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);_<1e-4&&(_=1),u<1e-4&&(u=_),m<1e-4&&(m=_),Wc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,u,_,m),Xc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,u,_,m),qc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,u,_,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Xc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),qc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function md(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function am(i,t){let e=1-i;return e*e*t}function om(i,t){return 2*(1-i)*i*t}function lm(i,t){return i*i*t}function zr(i,t,e,n){return am(i,t)+om(i,e)+lm(i,n)}function cm(i,t){let e=1-i;return e*e*e*t}function hm(i,t){let e=1-i;return 3*e*e*i*t}function um(i,t){return 3*(1-i)*i*i*t}function dm(i,t){return i*i*i*t}function kr(i,t,e,n,s){return cm(i,t)+hm(i,e)+um(i,n)+dm(i,s)}var na=class extends Ln{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(t,s.x,r.x,a.x,o.x),kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends Ln{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(t,s.x,r.x,a.x,o.x),kr(t,s.y,r.y,a.y,o.y),kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Ln{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Ln{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Ln{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Ln{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y),zr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(md(o,l.x,c.x,h.x,f.x),md(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:Vo,CubicBezierCurve:na,CubicBezierCurve3:Ho,EllipseCurve:ir,LineCurve:ia,LineCurve3:Wo,QuadraticBezierCurve:sa,QuadraticBezierCurve3:Xo,SplineCurve:ra}),qo=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},aa=class extends qo{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new na(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ir(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},sr=class extends aa{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}};function fm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ff(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_m(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let p=e;p<s;p+=e){let d=i[p],u=i[p+1];d<o&&(o=d),u<l&&(l=u),d>h&&(h=d),u>f&&(f=u)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return oa(r,a,e,o,l,c,0),a}function ff(i,t,e,n,s){let r;if(s===Cm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=gd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=gd(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(ca(r),r=r.next),r}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||Pe(e.prev,e,e.next)===0)){if(ca(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&bm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?mm(i,n,s,r):pm(i)){t.push(l.i,i.i,c.i),ca(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=gm(ds(i),t),oa(i,t,e,n,s,r,2)):a===2&&xm(i,t,e,n,s,r):oa(ds(i),t,e,n,s,r,1);break}}}function pm(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),p=Math.max(s,r,a),d=Math.max(o,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=p&&u.y>=f&&u.y<=d&&Br(s,o,r,l,a,c,u.x,u.y)&&Pe(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function mm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,p=a.y,d=Math.min(o,l,c),u=Math.min(h,f,p),_=Math.max(o,l,c),m=Math.max(h,f,p),g=th(d,u,t,e,n),S=th(_,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=S;){if(M.x>=d&&M.x<=_&&M.y>=u&&M.y<=m&&M!==s&&M!==a&&Br(o,h,l,f,c,p,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=u&&v.y<=m&&v!==s&&v!==a&&Br(o,h,l,f,c,p,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=_&&M.y>=u&&M.y<=m&&M!==s&&M!==a&&Br(o,h,l,f,c,p,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=S;){if(v.x>=d&&v.x<=_&&v.y>=u&&v.y<=m&&v!==s&&v!==a&&Br(o,h,l,f,c,p,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&mf(n,e,e.next,s)&&la(n,s)&&la(s,n)&&(t.push(n.i,e.i,s.i),ca(e),ca(e.next),e=i=s),e=e.next}while(e!==i);return ds(e)}function xm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Am(a,o)){let l=gf(a,o);a=ds(a,a.next),l=ds(l,l.next),oa(a,t,e,n,s,r,0),oa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _m(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ff(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(vm);for(let r=0;r<s.length;r++)e=ym(s[r],e);return e}function vm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ym(i,t){let e=Mm(i,t);if(!e)return t;let n=gf(e,i);return ds(n,n.next),ds(e,e.next)}function Mm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);la(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Sm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Sm(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function bm(i,t,e,n){let s=i;do s.z===0&&(s.z=th(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function th(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Br(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&pf(i,t,e,n,s,r,a,o)}function Am(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Em(i,t)&&(la(i,t)&&la(t,i)&&Rm(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||rr(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function mf(i,t,e,n){let s=xo(Pe(i,t,e)),r=xo(Pe(i,t,n)),a=xo(Pe(e,n,i)),o=xo(Pe(e,n,t));return!!(s!==r&&a!==o||s===0&&go(i,e,t)||r===0&&go(i,n,t)||a===0&&go(e,i,n)||o===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xo(i){return i>0?1:i<0?-1:0}function Em(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function la(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function Rm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gf(i,t){let e=eh(i.i,i.x,i.y),n=eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gd(i,t,e,n){let s=eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var nh=class{static triangulate(t,e,n=2){return fm(t,e,n)}},os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xd(t),_d(n,t);let a=t.length;e.forEach(xd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_d(n,e[l]);let o=nh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _d(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ha=class i extends Ie{constructor(t=new sr([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Im,M,v=!1,A,w,x,y;if(g){M=g.getSpacedPoints(h),v=!0,p=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,tt),w=new L,x=new L,y=new L}p||(m=0,d=0,u=0,_=0);let E=o.extractPoints(c),R=E.shape,D=E.holes;!os.isClockWise(R)&&(R=R.reverse());for(let tt=0,ht=D.length;tt<ht;tt++){let ot=D[tt];os.isClockWise(ot)&&(D[tt]=ot.reverse())}function P(tt){let ot=10000000000000001e-36,At=tt[0];for(let _t=1;_t<=tt.length;_t++){let Jt=_t%tt.length,Ft=tt[Jt],se=Ft.x-At.x,de=Ft.y-At.y,xe=se*se+de*de,U=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(At.x),Math.abs(At.y)),ke=ot*U*U;if(xe<=ke){tt.splice(Jt,1),_t--;continue}At=Ft}}P(R),D.forEach(P);let O=D.length,G=R;for(let tt=0;tt<O;tt++){let ht=D[tt];R=R.concat(ht)}function X(tt,ht,ot){return ht||Gt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ht,ot)}let B=R.length;function Q(tt,ht,ot){let At,_t,Jt,Ft=tt.x-ht.x,se=tt.y-ht.y,de=ot.x-tt.x,xe=ot.y-tt.y,U=Ft*Ft+se*se,ke=Ft*xe-se*de;if(Math.abs(ke)>Number.EPSILON){let re=Math.sqrt(U),be=Math.sqrt(de*de+xe*xe),ut=ht.x-se/re,Ne=ht.y+Ft/re,kt=ot.x-xe/be,qt=ot.y+de/be,C=((kt-ut)*xe-(qt-Ne)*de)/(Ft*xe-se*de);At=ut+Ft*C-tt.x,_t=Ne+se*C-tt.y;let b=At*At+_t*_t;if(b<=2)return new rt(At,_t);Jt=Math.sqrt(b/2)}else{let re=!1;Ft>Number.EPSILON?de>Number.EPSILON&&(re=!0):Ft<-Number.EPSILON?de<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(xe)&&(re=!0),re?(At=-se,_t=Ft,Jt=Math.sqrt(U)):(At=Ft,_t=se,Jt=Math.sqrt(U/2))}return new rt(At/Jt,_t/Jt)}let V=[];for(let tt=0,ht=G.length,ot=ht-1,At=tt+1;tt<ht;tt++,ot++,At++)ot===ht&&(ot=0),At===ht&&(At=0),V[tt]=Q(G[tt],G[ot],G[At]);let K=[],lt,St=V.concat();for(let tt=0,ht=O;tt<ht;tt++){let ot=D[tt];lt=[];for(let At=0,_t=ot.length,Jt=_t-1,Ft=At+1;At<_t;At++,Jt++,Ft++)Jt===_t&&(Jt=0),Ft===_t&&(Ft=0),lt[At]=Q(ot[At],ot[Jt],ot[Ft]);K.push(lt),St=St.concat(lt)}let Ot;if(m===0)Ot=os.triangulateShape(G,D);else{let tt=[],ht=[];for(let ot=0;ot<m;ot++){let At=ot/m,_t=d*Math.cos(At*Math.PI/2),Jt=u*Math.sin(At*Math.PI/2)+_;for(let Ft=0,se=G.length;Ft<se;Ft++){let de=X(G[Ft],V[Ft],Jt);Ut(de.x,de.y,-_t),At===0&&tt.push(de)}for(let Ft=0,se=O;Ft<se;Ft++){let de=D[Ft];lt=K[Ft];let xe=[];for(let U=0,ke=de.length;U<ke;U++){let re=X(de[U],lt[U],Jt);Ut(re.x,re.y,-_t),At===0&&xe.push(re)}At===0&&ht.push(xe)}}Ot=os.triangulateShape(tt,ht)}let Y=Ot.length,ft=u+_;for(let tt=0;tt<B;tt++){let ht=p?X(R[tt],St[tt],ft):R[tt];v?(x.copy(A.normals[0]).multiplyScalar(ht.x),w.copy(A.binormals[0]).multiplyScalar(ht.y),y.copy(M[0]).add(x).add(w),Ut(y.x,y.y,y.z)):Ut(ht.x,ht.y,0)}for(let tt=1;tt<=h;tt++)for(let ht=0;ht<B;ht++){let ot=p?X(R[ht],St[ht],ft):R[ht];v?(x.copy(A.normals[tt]).multiplyScalar(ot.x),w.copy(A.binormals[tt]).multiplyScalar(ot.y),y.copy(M[tt]).add(x).add(w),Ut(y.x,y.y,y.z)):Ut(ot.x,ot.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){let ht=tt/m,ot=d*Math.cos(ht*Math.PI/2),At=u*Math.sin(ht*Math.PI/2)+_;for(let _t=0,Jt=G.length;_t<Jt;_t++){let Ft=X(G[_t],V[_t],At);Ut(Ft.x,Ft.y,f+ot)}for(let _t=0,Jt=D.length;_t<Jt;_t++){let Ft=D[_t];lt=K[_t];for(let se=0,de=Ft.length;se<de;se++){let xe=X(Ft[se],lt[se],At);v?Ut(xe.x,xe.y+M[h-1].y,M[h-1].x+ot):Ut(xe.x,xe.y,f+ot)}}}wt(),Nt();function wt(){let tt=s.length/3;if(p){let ht=0,ot=B*ht;for(let At=0;At<Y;At++){let _t=Ot[At];Se(_t[2]+ot,_t[1]+ot,_t[0]+ot)}ht=h+m*2,ot=B*ht;for(let At=0;At<Y;At++){let _t=Ot[At];Se(_t[0]+ot,_t[1]+ot,_t[2]+ot)}}else{for(let ht=0;ht<Y;ht++){let ot=Ot[ht];Se(ot[2],ot[1],ot[0])}for(let ht=0;ht<Y;ht++){let ot=Ot[ht];Se(ot[0]+B*h,ot[1]+B*h,ot[2]+B*h)}}n.addGroup(tt,s.length/3-tt,0)}function Nt(){let tt=s.length/3,ht=0;st(G,ht),ht+=G.length;for(let ot=0,At=D.length;ot<At;ot++){let _t=D[ot];st(_t,ht),ht+=_t.length}n.addGroup(tt,s.length/3-tt,1)}function st(tt,ht){let ot=tt.length;for(;--ot>=0;){let At=ot,_t=ot-1;_t<0&&(_t=tt.length-1);for(let Jt=0,Ft=h+m*2;Jt<Ft;Jt++){let se=B*Jt,de=B*(Jt+1),xe=ht+At+se,U=ht+_t+se,ke=ht+_t+de,re=ht+At+de;Bt(xe,U,ke,re)}}}function Ut(tt,ht,ot){l.push(tt),l.push(ht),l.push(ot)}function Se(tt,ht,ot){Kt(tt),Kt(ht),Kt(ot);let At=s.length/3,_t=S.generateTopUV(n,s,At-3,At-2,At-1);ue(_t[0]),ue(_t[1]),ue(_t[2])}function Bt(tt,ht,ot,At){Kt(tt),Kt(ht),Kt(At),Kt(ht),Kt(ot),Kt(At);let _t=s.length/3,Jt=S.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);ue(Jt[0]),ue(Jt[1]),ue(Jt[3]),ue(Jt[1]),ue(Jt[2]),ue(Jt[3])}function Kt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ue(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jc[s.type]().fromJSON(s)),new i(n,t.options)}},Im={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],d=t[s*3+1],u=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-f),new rt(p,1-u),new rt(_,1-g)]:[new rt(o,1-l),new rt(h,1-f),new rt(d,1-u),new rt(m,1-g)]}};function Pm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ar=class i extends ko{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Tn=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,p=e/l,d=[],u=[],_=[],m=[];for(let g=0;g<h;g++){let S=g*p-a;for(let M=0;M<c;M++){let v=M*f-r;u.push(v,-S,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let M=S+c*g,v=S+c*(g+1),A=S+1+c*(g+1),w=S+1+c*g;d.push(M,v,w),d.push(v,A,w)}this.setIndex(d),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ci=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,p=new L,d=[],u=[],_=[],m=[];for(let g=0;g<=n;g++){let S=[],M=g/n,v=a+M*o,A=t*Math.cos(v),w=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let E=y/e,R=s+E*r;f.x=-w*Math.cos(R),f.y=A,f.z=w*Math.sin(R),u.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),m.push(E+x,1-M),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let M=h[g][S+1],v=h[g][S],A=h[g+1][S],w=h[g+1][S+1];(g!==0||a>0)&&d.push(M,v,w),(g!==n-1||l<Math.PI)&&d.push(v,A,w)}this.setIndex(d),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new L,d=new L,u=new L;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let S=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(S),d.y=(t+e*Math.cos(m))*Math.sin(S),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),p.x=t*Math.cos(S),p.y=t*Math.sin(S),u.subVectors(d,p).normalize(),h.push(u.x,u.y,u.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,S=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,S,v),l.push(S,M,v)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ua=class i extends Ie{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],f=new L,p=new L,d=new L,u=new L,_=new L,m=new L,g=new L;for(let M=0;M<=n;++M){let v=M/n*r*Math.PI*2;S(v,r,a,t,d),S(v+.01,r,a,t,u),m.subVectors(u,d),g.addVectors(u,d),_.crossVectors(m,g),g.crossVectors(_,m),_.normalize(),g.normalize();for(let A=0;A<=s;++A){let w=A/s*Math.PI*2,x=-e*Math.cos(w),y=e*Math.sin(w);f.x=d.x+(x*g.x+y*_.x),f.y=d.y+(x*g.y+y*_.y),f.z=d.z+(x*g.z+y*_.z),l.push(f.x,f.y,f.z),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),h.push(M/n),h.push(A/s)}}for(let M=1;M<=n;M++)for(let v=1;v<=s;v++){let A=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),x=(s+1)*M+v,y=(s+1)*(M-1)+v;o.push(A,w,y),o.push(w,x,y)}this.setIndex(o),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2));function S(M,v,A,w,x){let y=Math.cos(M),E=Math.sin(M),R=A/v*M,D=Math.cos(R);x.x=w*(2+D)*.5*y,x.y=w*(2+D)*E*.5,x.z=w*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vd(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var xf={clone:vs,merge:ln},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yo=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zo=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-n;break;case Kc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,l=2*n-e;break;case Kc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,u=(n-e)/(s-e),_=u*u,m=_*u,g=-p*m+2*p*_-p*u,S=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*u+1,M=(-1-d)*m+(1.5+d)*_+.5*u,v=d*m-d*_;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+S*a[c+A]+M*a[l+A]+v*a[f+A];return r}},Ko=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Qo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jo=class extends Hi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let u=(n-e)/(s-e),_=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*u;return r}let p=o*2,d=t-1;for(let u=0;u!==o;++u){let _=a[c+u],m=a[l+u],g=d*p+u*2,S=f[g],M=f[g+1],v=t*p+u*2,A=h[v],w=h[v+1],x=Fm(n,e,S,A,s);r[u]=_f(x,_,M,w,m)}return r}};function _f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Um(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=_f(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Um(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case Zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Bp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,p=f-n,d=f+n;for(let u=0;u!==n;++u){let _=e[f+u];if(_!==e[p+u]||_!==e[d+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Do;var Wi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Gr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},da=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Gr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],u=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new sl,rl=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fa=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yc=new he,Sd=new L,bd=new L,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new L,yo=new Sn,ci=new L,fs=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,yo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vo,yo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new L,Td=new rt,wd=new rt,rn=class extends fs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Td,wd),e.subVectors(wd,Td)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ih=class extends pa{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Ii=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ma=class extends fs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sh=class extends pa{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=-90,Hs=1,cr=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new rn(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let a=new rn(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let o=new rn(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let l=new rn(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new rn(Vs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},al=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",Om=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",Bm="[^"+Uh.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",Fh),km=/(WCOD+)?/.source.replace("WCOD",Bm),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Hm=new RegExp("^"+zm+km+Gm+Vm+"$"),Wm=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],rh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(t){let e=Hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=rh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var ah=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Oh(i,t,e,n){let s=Xm(n);switch(e){case Ah:return i*t;case ul:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:case _l:return Math.max(i,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(i,8)*Math.max(t,8)/2;case vl:case yl:case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Ta:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case kl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(i){switch(i){case wn:case Sh:return{byteLength:1,components:1};case dr:case bh:case Nn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case ni:case ll:case _n:return{byteLength:4,components:1};case Th:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Km(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let f=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,f);else{p.sort(s);let d=0;for(let u=1;u<p.length;u++){let _=p[d],m=p[u];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,p[d]=m)}p.length=d+1;for(let u=0,_=p.length;u<_;u++){let m=p[u];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,H0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,J0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,$0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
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
}`,sx=`#if DEPTH_PACKING == 3200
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
}`,rx=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`uniform float scale;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,px=`#define LAMBERT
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
}`,mx=`#define MATCAP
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
}`,gx=`#define MATCAP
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
}`,xx=`#define NORMAL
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
}`,_x=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,Mx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,bx=`#define TOON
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
}`,Tx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Cx=`uniform float rotation;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Qm,alphahash_pars_fragment:jm,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:d0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:_0,color_pars_vertex:v0,color_vertex:y0,common:M0,defaultnormal_vertex:S0,displacementmap_pars_vertex:b0,displacementmap_vertex:T0,emissivemap_fragment:w0,emissivemap_pars_fragment:A0,colorspace_fragment:E0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:I0,envmap_pars_fragment:P0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:H0,envmap_vertex:D0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:z0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:J0,lights_fragment_begin:$0,lights_fragment_maps:K0,lights_fragment_end:Q0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:ag,map_particle_pars_fragment:og,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:hg,morphcolor_vertex:ug,morphnormal_vertex:dg,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:xg,normal_pars_vertex:_g,normal_vertex:vg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:Tg,opaque_fragment:wg,packing:Ag,premultiplied_alpha_fragment:Eg,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Ig,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ng,shadowmap_vertex:Ug,shadowmask_pars_fragment:Fg,skinbase_vertex:Og,skinning_pars_vertex:Bg,skinning_vertex:zg,skinnormal_vertex:kg,specularmap_fragment:Gg,specularmap_pars_fragment:Vg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:qg,uv_pars_fragment:Yg,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:$g,background_vert:Kg,background_frag:Qg,backgroundCube_vert:jg,backgroundCube_frag:tx,cube_vert:ex,cube_frag:nx,depth_vert:ix,depth_frag:sx,distance_vert:rx,distance_frag:ax,equirect_vert:ox,equirect_frag:lx,linedashed_vert:cx,linedashed_frag:hx,meshbasic_vert:ux,meshbasic_frag:dx,meshlambert_vert:fx,meshlambert_frag:px,meshmatcap_vert:mx,meshmatcap_frag:gx,meshnormal_vert:xx,meshnormal_frag:_x,meshphong_vert:vx,meshphong_frag:yx,meshphysical_vert:Mx,meshphysical_frag:Sx,meshtoon_vert:bx,meshtoon_frag:Tx,points_vert:wx,points_frag:Ax,shadow_vert:Ex,shadow_frag:Rx,sprite_vert:Cx,sprite_frag:Ix},Ra=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ms});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===xs&&(e.minFilter=pn),new cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new jt(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Pi||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,t,e){return new Ra(i,{minFilter:xs,generateMipmaps:t,type:Nn,colorSpace:ls,depthBuffer:e})}function mr(i,t,e){return new on({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:$e,blending:ms,depthTest:!1,depthWrite:!1})}function yf(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mf(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Px=256,Sf=256,Lx=512,kh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yl(6/r),16),Px),o=Math.min(2*a,Sf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ql(a,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dx());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yl(s),Sf),Lx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dx(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},vi={basic:{uniforms:ln([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:ln([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:ln([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:ln([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:ln([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:ln([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:ln([bt.points,bt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:ln([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:ln([bt.common,bt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:ln([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:ln([bt.sprite,bt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:ln([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:ln([bt.lights,bt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};vi.physical={uniforms:ln([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Jl={r:0,b:0,g:0},Nx=new he,Vf=new Yt;Vf.set(-1,0,0,0,1,0,0,0,1);function Ux(i,t,e,n,s,r){let a=new Rt(0),o=s===!0?0:1,l,c,h=null,f=0,p=null,d=new WeakMap,u=null;function _(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Pi||x===Yi||x===_a||x===va)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(A):w=t.get(w)}return w}function m(A){let w=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let y=A.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==y){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;u===null&&(u=new kh(i)),x.renderTarget=u.fromTexture(w,y,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(A){let w=!1,x=_(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new jt(new Pn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:vs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=pe.getTransfer(x.colorSpace)!==ye,(h!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new jt(new Tn(2,2),new on({name:"BackgroundMaterial",uniforms:vs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,w){A.getRGB(Jl,Nh(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:S,dispose:v}}function Fx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(D,F,P,O,G){let X=!1,B=f(D,O,P,F);r!==B&&(r=B,c(r.object)),X=d(D,O,P,G),X&&u(D,O,P,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(D,F,P,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,F,P,O){let G=O.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let B=D.isInstancedMesh===!0?D.id:0,Q=X[B];Q===void 0&&(Q={},X[B]=Q);let V=Q[P.id];V===void 0&&(V={},Q[P.id]=V);let K=V[G];return K===void 0&&(K=p(l()),V[G]=K),K}function p(D){let F=[],P=[],O=[];for(let G=0;G<e;G++)F[G]=0,P[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:O,object:D,attributes:{},index:null}}function d(D,F,P,O){let G=r.attributes,X=F.attributes,B=0,Q=P.getAttributes();for(let V in Q)if(Q[V].location>=0){let lt=G[V],St=X[V];if(St===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),lt===void 0||lt.attribute!==St||St&&lt.data!==St.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function u(D,F,P,O){let G={},X=F.attributes,B=0,Q=P.getAttributes();for(let V in Q)if(Q[V].location>=0){let lt=X[V];lt===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor));let St={};St.attribute=lt,lt&&lt.data&&(St.data=lt.data),G[V]=St,B++}r.attributes=G,r.attributesNum=B,r.index=O}function _(){let D=r.newAttributes;for(let F=0,P=D.length;F<P;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){let P=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;P[D]=1,O[D]===0&&(i.enableVertexAttribArray(D),O[D]=1),G[D]!==F&&(i.vertexAttribDivisor(D,F),G[D]=F)}function S(){let D=r.newAttributes,F=r.enabledAttributes;for(let P=0,O=F.length;P<O;P++)F[P]!==D[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function M(D,F,P,O,G,X,B){B===!0?i.vertexAttribIPointer(D,F,P,G,X):i.vertexAttribPointer(D,F,P,O,G,X)}function v(D,F,P,O){_();let G=O.attributes,X=P.getAttributes(),B=F.defaultAttributeValues;for(let Q in X){let V=X[Q];if(V.location>=0){let K=G[Q];if(K===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let lt=K.normalized,St=K.itemSize,Ot=t.get(K);if(Ot===void 0)continue;let Y=Ot.buffer,ft=Ot.type,wt=Ot.bytesPerElement,Nt=ft===i.INT||ft===i.UNSIGNED_INT||K.gpuType===ll;if(K.isInterleavedBufferAttribute){let st=K.data,Ut=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Se=K.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Bt=0;Bt<V.locationSize;Bt++)g(V.location+Bt,st.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Bt=0;Bt<V.locationSize;Bt++)m(V.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Bt=0;Bt<V.locationSize;Bt++)M(V.location+Bt,St/V.locationSize,ft,lt,Ut*wt,(Se+St/V.locationSize*Bt)*wt,Nt)}else{if(K.isInstancedBufferAttribute){for(let st=0;st<V.locationSize;st++)g(V.location+st,K.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let st=0;st<V.locationSize;st++)m(V.location+st);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let st=0;st<V.locationSize;st++)M(V.location+st,St/V.locationSize,ft,lt,St*wt,St/V.locationSize*st*wt,Nt)}}else if(B!==void 0){let lt=B[Q];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(V.location,lt);break;case 3:i.vertexAttrib3fv(V.location,lt);break;case 4:i.vertexAttrib4fv(V.location,lt);break;default:i.vertexAttrib1fv(V.location,lt)}}}}S()}function A(){E();for(let D in n){let F=n[D];for(let P in F){let O=F[P];for(let G in O){let X=O[G];for(let B in X)h(X[B].object),delete X[B];delete O[G]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let P in F){let O=F[P];for(let G in O){let X=O[G];for(let B in X)h(X[B].object),delete X[B];delete O[G]}}delete n[D.id]}function x(D){for(let F in n){let P=n[F];for(let O in P){let G=P[O];if(G[D.id]===void 0)continue;let X=G[D.id];for(let B in X)h(X[B].object),delete X[B];delete G[D.id]}}}function y(D){for(let F in n){let P=n[F],O=D.isInstancedMesh===!0?D.id:0,G=P[O];if(G!==void 0){for(let X in G){let B=G[X];for(let Q in B)h(B[Q].object),delete B[Q];delete G[X]}delete P[O],Object.keys(P).length===0&&delete n[F]}}}function E(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Ox(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ii&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==wn&&x!==_n&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,maxSamples:A,samples:w}}function zx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){let u=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||u===null||u.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,M=S*4,v=g.clippingState||null;l.value=v,v=h(u,p,M,d);for(let A=0;A!==M;++A)v[A]=e[A];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,d,u){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,u!==!0||m===null){let g=d+_*4,S=p.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==_;++M,v+=4)a.copy(f[M]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var bf=256,kx=3,Gx=20,Hf=256,Wf=16,Vx=3,Hx=new L,Wx=new Rt,pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,u=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Wx));let m=new cr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=u,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,Yl(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Yi?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),n=Math.log2(t)-kx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xx(),this._integrationMaterial=qx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Vx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Xx(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function qx(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function Yx(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gx}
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
	`)}function Zx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?a(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===_a||d===va)if(t.has(p)){let u=t.get(p).texture;return o(u,p.mapping)}else{let u=p.image;if(u&&u.height>0){let _=new Ra(u.height);return _.fromEquirectangularTexture(i,p),t.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,u=d===_a||d===va,_=d===Pi||d===Yi;if(u||_){let m=e.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new pr(i)),m=u?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let S=p.image;return u&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new pr(i)),m=u?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function o(p,d){return d===_a?p.mapping=Pi:d===va&&(p.mapping=Yi),p}function l(p){let d=0,u=6;for(let _=0;_<u;_++)p[_]!==void 0&&d++;return d===u}function c(p){let d=p.target;d.removeEventListener("dispose",c);let u=t.get(d);u!==void 0&&(t.delete(d),u.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let u=e.get(d);u!==void 0&&(e.delete(d),u.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Jx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function $x(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id],a.unregister(u);let _=r.get(u);_&&(t.remove(_),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(u){let _=u.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(u){let _=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let S=_!==null?_.count:m.count-1,M=m.count>=65535?Qs:Ks,v=new M(Math.ceil(S/3)*6,1),A=v.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,E=0;y<S;y+=3){let R=x[y+0],D=x[y+1],F=x[y+2];A[E++]=R,A[E++]=D,A[E++]=D,A[E++]=F,A[E++]=F,A[E++]=R}}else{g=m.version;for(let x=0,y=0;x<S;x+=3){let E=x+0,R=x+1,D=x+2;A[y++]=E,A[y++]=R,A[y++]=R,A[y++]=D,A[y++]=D,A[y++]=E}}v.version=g;let w=r.get(u);w&&t.remove(w),r.set(u,v)}function p(u){let _=r.get(u);if(_){let m=u.index;m!==null&&_.version<m.version&&f(u)}else f(u);return r.get(u)}function d(){for(let u in s){let _=s[u].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function Kx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,f*a,d),e.update(p,n,d))}function h(f,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=p[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jx(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let E=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;d===!0&&(M=1),u===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*A*4*f),x=new Xr(w,v,A,f);x.type=_n,x.needsUpdate=!0;let y=M*4;for(let R=0;R<f;R++){let D=m[R],F=g[R],P=S[R],O=v*A*4*R;for(let G=0;G<D.count;G++){let X=G*y;d===!0&&(s.fromBufferAttribute(D,G),w[O+X+0]=s.x,w[O+X+1]=s.y,w[O+X+2]=s.z,w[O+X+3]=0),u===!0&&(s.fromBufferAttribute(F,G),w[O+X+4]=s.x,w[O+X+5]=s.y,w[O+X+6]=s.z,w[O+X+7]=0),_===!0&&(s.fromBufferAttribute(P,G),w[O+X+8]=s.x,w[O+X+9]=s.y,w[O+X+10]=s.z,w[O+X+11]=P.itemSize===4?s.w:1)}}p={count:f,texture:x,size:new rt(v,A)},n.set(o,p),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let u=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function t_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var e_={[fh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function n_(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ie;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let f=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new jt(h,f),d=new ma(-1,1,1,-1,0,1),u=null,_=null,m=!1,g,S=null,M=[],v=!1,A=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let y=0;y<M.length;y++){let E=M[y];E.setSize&&E.setSize(w,x)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,y=a.height;M.length>0&&o===null&&(o=new gn(x,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(x,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(R=>R.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ri(x,y),r===!0&&(c.format=xi,c.type=_s)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let R=0;R<M.length;R++){let D=M[R];D.setSize&&D.setSize(x,y),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===gi&&M.length===0)return!1;if(S=x,x!==null){let y=x.width,E=x.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=gi,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),y=(x-A)/1e3;A=x;let E=a,R=o;for(let D=0;D<M.length;D++){let F=M[D];F.enabled!==!1&&(F.render(w,R,E,y),F.needsSwap!==!1&&(E=R,R=R===o?l:o))}if(u!==w.outputColorSpace||_!==w.toneMapping){u=w.outputColorSpace,_=w.toneMapping,f.defines={},pe.getTransfer(u)===ye&&(f.defines.SRGB_TRANSFER="");let D=e_[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(S),w.render(p,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Xf=new mn,qf=new Ri(1,1),Yf=new ta(1),Zf=new Xr,Jf=new Oo,$f=new jr,Tf=[],wf=[],Af=new Float32Array(16),Ef=new Float32Array(9),Rf=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),Ye(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),Ye(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),Ye(e,n)}}function h_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(qf):r=Xf,e.setTexture2D(t||r,s)}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(Yf):r=$f,e.setTextureCube(t||r,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zf,s)}function S_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}function b_(i,t){i.uniform1fv(this.addr,t)}function T_(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function w_(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function A_(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function E_(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R_(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C_(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I_(i,t){i.uniform1iv(this.addr,t)}function P_(i,t){i.uniform2iv(this.addr,t)}function L_(i,t){i.uniform3iv(this.addr,t)}function D_(i,t){i.uniform4iv(this.addr,t)}function N_(i,t){i.uniform1uiv(this.addr,t)}function U_(i,t){i.uniform2uiv(this.addr,t)}function F_(i,t){i.uniform3uiv(this.addr,t)}function O_(i,t){i.uniform4uiv(this.addr,t)}function B_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(qf):a=Xf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jf,r[a])}function k_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(Yf):a=$f;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zf,r[a])}function V_(i){switch(i){case 5126:return b_;case 35664:return T_;case 35665:return w_;case 35666:return A_;case 35674:return E_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return I_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return G_}}var Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Cf(i,t){i.seq.push(t),i.map[t.id]=t}function H_(i,t,e){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),a=Bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cf(e,c===void 0?new Gh(o,i,t):new Vh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Hh(o),Cf(e,f)),e=f}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);H_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function If(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W_=37297,X_=0;function q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pf=new Yt;function Y_(i){pe._getMatrix(Pf,pe.workingColorSpace,i);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(t),o)}else return r}function Z_(i,t){let e=Y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[fh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[_h]:"AgX",[vh]:"Neutral",[xh]:"Custom"};function $_(i,t){let e=J_[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new L;function K_(){pe.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function j_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ea(i){return i!==""}function Df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(ev,nv)}function nv(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wh(e)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(iv,sv)}function sv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var rv={[ps]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function av(i){return rv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ov={[Yi]:"ENVMAP_MODE_REFRACTION"};function lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ov[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cv={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function hv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cv[i.combine]||"ENVMAP_BLENDING_NONE"}function uv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=av(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lv(e),f=hv(e),p=Q_(e),d=j_(r),u=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(_=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ie.tonemapping_pars_fragment:"",e.toneMapping!==gi?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),K_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Wh(a),a=Df(a,e),a=Nf(a,e),o=Wh(o),o=Df(o,e),o=Nf(o,e),a=Uf(a),o=Uf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+_+a,M=g+m+o,v=If(s,s.VERTEX_SHADER,S),A=If(s,s.FRAGMENT_SHADER,M);s.attachShader(u,v),s.attachShader(u,A),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(u)||"",F=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(A)||"",O=D.trim(),G=F.trim(),X=P.trim(),B=!0,Q=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,v,A);else{let V=Lf(s,v,"vertex"),K=Lf(s,A,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+V+`
`+K)}else O!==""?Wt("WebGLProgram: Program Info Log:",O):(G===""||X==="")&&(Q=!1);Q&&(R.diagnostics={runnable:B,programLog:O,vertexShader:{log:G,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(v),s.deleteShader(A),x=new fr(s,u),y=tv(s,u)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(u,W_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=A,this}var dv=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qh(t),e.set(t,n)),n}},qh=class{constructor(t){this.id=dv++,this.code=t,this.usedTimes=0}};function fv(i){return i===Zi||i===Ta||i===wa}function pv(i,t,e,n,s,r){let a=new qr,o=new Xh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function u(x,y,E,R,D,F){let P=R.fog,O=D.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||G,X),Q=p[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,lt=K!==void 0?K.length:0,St=0;O.morphAttributes.position!==void 0&&(St=1),O.morphAttributes.normal!==void 0&&(St=2),O.morphAttributes.color!==void 0&&(St=3);let Ot,Y,ft,wt;if(Q){let Mt=vi[Q];Ot=Mt.vertexShader,Y=Mt.fragmentShader}else{Ot=x.vertexShader,Y=x.fragmentShader;let Mt=o.getVertexShaderStage(x),ne=o.getFragmentShaderStage(x);o.update(x,Mt,ne),ft=Mt.id,wt=ne.id}let Nt=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),Ut=D.isInstancedMesh===!0,Se=D.isBatchedMesh===!0,Bt=!!x.map,Kt=!!x.matcap,ue=!!B,tt=ue&&B.isPMREMTexture===!0,ht=!!x.aoMap,ot=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,Jt=!!x.displacementMap,Ft=!!x.emissiveMap,se=!!x.metalnessMap,de=!!x.roughnessMap,xe=x.anisotropy>0,U=x.clearcoat>0,ke=x.diffuseRoughness>0,re=x.dispersion>0,be=x.retroreflectivity>0,ut=x.iridescence>0,Ne=x.sheen>0,kt=x.transmission>0,qt=xe&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,z=U&&!!x.clearcoatRoughnessMap,et=ke&&!!x.diffuseRoughnessMap,j=ut&&!!x.iridescenceMap,dt=ut&&!!x.iridescenceThicknessMap,mt=Ne&&!!x.sheenColorMap,J=Ne&&!!x.sheenRoughnessMap,$=!!x.specularMap,pt=!!x.specularColorMap,Et=!!x.specularIntensityMap,I=kt&&!!x.transmissionMap,Z=kt&&!!x.thicknessMap,nt=!!x.gradientMap,ct=!!x.alphaMap,vt=x.alphaTest>0,yt=!!x.alphaHash,Ht=!!x.extensions,it=gi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Qt=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Dt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:Y,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Se,batchingColor:Se&&D._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&D.instanceColor!==null,instancingMorph:Ut&&D.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:Kt,envMap:ue,envMapMode:ue&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?Qt.length-1:null,envMapSize:tt?Qt[0].width:null,aoMap:ht,lightMap:ot,bumpMap:At,normalMap:_t,displacementMap:Jt,emissiveMap:Ft,normalMapObjectSpace:_t&&x.normalMapType===Kd,normalMapTangentSpace:_t&&x.normalMapType===Xl,packedNormalMap:_t&&x.normalMapType===Xl&&fv(x.normalMap.format),metalnessMap:se,roughnessMap:de,anisotropy:xe,anisotropyMap:qt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:ke,diffuseRoughnessMap:et,dispersion:re,retroreflection:be,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:dt,sheen:Ne,sheenColorMap:mt,sheenRoughnessMap:J,specularMap:$,specularColorMap:pt,specularIntensityMap:Et,transmission:kt,transmissionMap:I,thicknessMap:Z,gradientMap:nt,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:vt,alphaHash:yt,combine:x.combine,mapUv:Bt&&d(x.map.channel),aoMapUv:ht&&d(x.aoMap.channel),lightMapUv:ot&&d(x.lightMap.channel),bumpMapUv:At&&d(x.bumpMap.channel),normalMapUv:_t&&d(x.normalMap.channel),displacementMapUv:Jt&&d(x.displacementMap.channel),emissiveMapUv:Ft&&d(x.emissiveMap.channel),metalnessMapUv:se&&d(x.metalnessMap.channel),roughnessMapUv:de&&d(x.roughnessMap.channel),anisotropyMapUv:qt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:pt&&d(x.specularColorMap.channel),specularIntensityMapUv:Et&&d(x.specularIntensityMap.channel),transmissionMapUv:I&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:ct&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||xe),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Bt||ct),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:St,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xn,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)y.push(E),y.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let y=p[x.type],E;if(y){let R=vi[y];E=xf.clone(R.uniforms)}else E=x.uniforms;return E}function M(x,y){let E=h.get(y);return E!==void 0?++E.usedTimes:(E=new uv(i,y,x,s),c.push(E),h.set(y,E)),E}function v(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function w(){o.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:S,acquireProgram:M,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:w}}function mv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function o(p,d,u,_,m,g){let S=i[t];return S===void 0?(S={id:p.id,object:p,geometry:d,material:u,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:m,group:g},i[t]=S):(S.id=p.id,S.object=p,S.geometry=d,S.material=u,S.materialVariant=a(p),S.groupOrder=_,S.renderOrder=p.renderOrder,S.z=m,S.group=g),t++,S}function l(p,d,u,_,m,g,S){S.reversedDepth===!0&&(m=-m);let M=o(p,d,u,_,m,g);u.transmission>0?n.push(M):u.transparent===!0?s.push(M):e.push(M)}function c(p,d,u,_,m,g){let S=o(p,d,u,_,m,g);u.transmission>0?n.unshift(S):u.transparent===!0?s.unshift(S):e.unshift(S)}function h(p,d){e.length>1&&e.sort(p||gv),n.length>1&&n.sort(d||Of),s.length>1&&s.sort(d||Of)}function f(){for(let p=t,d=i.length;p<d;p++){let u=i[p];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function xv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bf,i.set(n,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function _v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Rt};break;case"SpotLight":e={position:new L,direction:new L,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yv=0;function Mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sv(i){let t=new _v,e=vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new he,a=new he;function o(c){let h=0,f=0,p=0,d=0,u=0,_=0,m=0,g=0,S=0,M=0,v=0,A=0,w=0,x=0,y=0,E=0;c.sort(Mv);for(let D=0,F=c.length;D<F;D++){let P=c[D],O=P.color,G=P.intensity,X=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Zi?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*G,f+=O.g*G,p+=O.b*G;else if(P.isSunLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,K=e.get(P);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[u]=K,n.sunShadowMap[u]=B;let lt=V.getViewportCount();for(let St=0;St<lt;St++)n.sunShadowMatrix[_+St]=V.getMatrix(St),n.sunShadowCascade[_+St]=V._cascadeData[St];_+=lt,u++}n.sun[d]=Q,d++}else if(P.isDirectionalLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,K=e.get(P);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=Q,m++}else if(P.isSpotLight){let Q=t.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(O).multiplyScalar(G),Q.distance=X,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[S]=Q;let V=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,V.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[S]=V.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=B,x++}S++}else if(P.isRectAreaLight){let Q=t.get(P);Q.color.copy(O).multiplyScalar(G),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=Q,M++}else if(P.isPointLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let V=P.shadow,K=e.get(P);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=Q,g++}else if(P.isHemisphereLight){let Q=t.get(P);Q.skyColor.copy(P.color).multiplyScalar(G),Q.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[v]=Q,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==u||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=S,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=S,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=u,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=y,n.version=yv++)}function l(c,h){let f=0,p=0,d=0,u=0,_=0,m=0,g=h.matrixWorldInverse;for(let S=0,M=c.length;S<M;S++){let v=c[S];if(v.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let A=n.directional[p];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(v.isSpotLight){let A=n.spot[u];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function zf(i){let t=new Sv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zf(i),t.set(s,[o])):r>=a.length?(o=new zf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Av=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Ev=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],kf=new he,Aa=new L,zh=new L;function Rv(i,t,e){let n=new Vi,s=new rt,r=new rt,a=new we,o=new Zo,l=new Jo,c={},h=e.maxTextureSize,f={[qi]:$e,[$e]:qi,[xn]:xn},p=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Tv,fragmentShader:wv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let u=new Ie;u.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jt(u,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let g=this.type;this.render=function(w,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Rd&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ms),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=w.length;O<G;O++){let X=w[O],B=X.shadow;if(B===void 0){Wt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===hr){if(X.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new gn(s.x,s.y,{format:Zi,type:Nn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Ri(s.x,s.y,_n),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=di,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Le,B.map.depthTexture.magFilter=Le}else X.isPointLight?(B.map=new Ra(s.x),B.map.depthTexture=new ta(s.x,ni)):(B.map=new gn(s.x,s.y),B.map.depthTexture=new Ri(s.x,s.y,ni)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=di,this.type===ps?(B.map.depthTexture.compareFunction=V?Ch:Rh,B.map.depthTexture.minFilter=pn,B.map.depthTexture.magFilter=pn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Le,B.map.depthTexture.magFilter=Le);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,y);let lt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let St=0;St<K;St++){let Ot=B.getCamera(St);if(X.isPointLight){let Y=B.camera,ft=B.matrix,wt=X.distance||Y.far;wt!==Y.far&&(Y.far=wt,Y.updateProjectionMatrix()),Aa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Aa),zh.copy(Y.position),zh.add(Av[St]),Y.up.copy(Ev[St]),Y.lookAt(zh),Y.updateMatrixWorld(),ft.makeTranslation(-Aa.x,-Aa.y,-Aa.z),kf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(kf,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,St),i.clear();else{St===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=B.getFrustum(St),v(x,y,Ot,X,lt,this.type)}B.isPointLightShadow!==!0&&this.type===hr&&S(B,y),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(E,R,D)};function S(w,x){let y=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new gn(s.x,s.y,{format:Zi,type:Nn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,y,p,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,y,d,_,null)}function M(w,x,y,E){let R=null,D=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,P=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[P];G===void 0&&(G=R.clone(),O[P]=G,x.addEventListener("dispose",A)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,E===hr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=y}return R}function v(w,x,y,E,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===hr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let O=t.update(w),G=w.material;if(Array.isArray(G)){let X=O.groups;for(let B=0,Q=X.length;B<Q;B++){let V=X[B],K=G[V.materialIndex];if(K&&K.visible){let lt=M(w,K,E,D);w.onBeforeShadow(i,w,x,y,O,lt,V),i.renderBufferDirect(y,null,O,lt,w,V),w.onAfterShadow(i,w,x,y,O,lt,V)}}}else if(G.visible){let X=M(w,G,E,D);w.onBeforeShadow(i,w,x,y,O,X,null),i.renderBufferDirect(y,null,O,X,w,null),w.onAfterShadow(i,w,x,y,O,X,null)}}let P=w.children;for(let O=0,G=P.length;O<G;O++)v(P[O],x,y,E,R,D)}function A(w){w.target.removeEventListener("dispose",A);for(let y in c){let E=c[y],R=w.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Cv(i,t){function e(){let I=!1,Z=new we,nt=null,ct=new we(0,0,0,0);return{setMask:function(vt){nt!==vt&&!I&&(i.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){I=vt},setClear:function(vt,yt,Ht,it,Qt){Qt===!0&&(vt*=it,yt*=it,Ht*=it),Z.set(vt,yt,Ht,it),ct.equals(Z)===!1&&(i.clearColor(vt,yt,Ht,it),ct.copy(Z))},reset:function(){I=!1,nt=null,ct.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,nt=null,ct=null,vt=null;return{setReversed:function(yt){if(Z!==yt){let Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Z=yt;let it=vt;vt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(yt){yt?st(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(yt){nt!==yt&&!I&&(i.depthMask(yt),nt=yt)},setFunc:function(yt){if(Z&&(yt=lf[yt]),ct!==yt){switch(yt){case To:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=yt}},setLocked:function(yt){I=yt},setClear:function(yt){vt!==yt&&(vt=yt,Z&&(yt=1-yt),i.clearDepth(yt))},reset:function(){I=!1,nt=null,ct=null,vt=null,Z=!1}}}function s(){let I=!1,Z=null,nt=null,ct=null,vt=null,yt=null,Ht=null,it=null,Qt=null;return{setTest:function(Dt){I||(Dt?st(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Dt){Z!==Dt&&!I&&(i.stencilMask(Dt),Z=Dt)},setFunc:function(Dt,Mt,ne){(nt!==Dt||ct!==Mt||vt!==ne)&&(i.stencilFunc(Dt,Mt,ne),nt=Dt,ct=Mt,vt=ne)},setOp:function(Dt,Mt,ne){(yt!==Dt||Ht!==Mt||it!==ne)&&(i.stencilOp(Dt,Mt,ne),yt=Dt,Ht=Mt,it=ne)},setLocked:function(Dt){I=Dt},setClear:function(Dt){Qt!==Dt&&(i.clearStencil(Dt),Qt=Dt)},reset:function(){I=!1,Z=null,nt=null,ct=null,vt=null,yt=null,Ht=null,it=null,Qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},p={},d=new WeakMap,u=[],_=null,m=!1,g=null,S=null,M=null,v=null,A=null,w=null,x=null,y=new Rt(0,0,0),E=0,R=!1,D=null,F=null,P=null,O=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=Q>=2);let K=null,lt={},St=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Y=new we().fromArray(St),ft=new we().fromArray(Ot);function wt(I,Z,nt,ct){let vt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(I,yt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<nt;Ht++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Z+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return yt}let Nt={};Nt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Xs),_t(!1),Jt(oh),st(i.CULL_FACE),ot(ms);function st(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ut(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Se(I,Z){return I===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===Z&&p[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),p[i.DRAW_FRAMEBUFFER]=Z,p[i.READ_FRAMEBUFFER]=Z,!0):p[I]===Z?!1:(i.bindFramebuffer(I,Z),p[I]=Z,!0)}function Bt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),p[I]||null}function Kt(I,Z){let nt=u,ct=!1;if(I){nt=d.get(Z),nt===void 0&&(nt=[],d.set(Z,nt));let vt=I.textures;if(nt.length!==vt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=vt.length;yt<Ht;yt++)nt[yt]=i.COLOR_ATTACHMENT0+yt;nt.length=vt.length,ct=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(nt)}function ue(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let tt={[gs]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};tt[Ld]=i.MIN,tt[Dd]=i.MAX;let ht={[Nd]:i.ZERO,[Ud]:i.ONE,[Fd]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[kd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[uh]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(I,Z,nt,ct,vt,yt,Ht,it,Qt,Dt){if(I===ms){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(st(i.BLEND),m=!0),I!==Cd){if(I!==g||Dt!==R){if((S!==gs||A!==gs)&&(i.blendEquation(i.FUNC_ADD),S=gs,A=gs),Dt)switch(I){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xa:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",I);break}else switch(I){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",I);break}M=null,v=null,w=null,x=null,y.set(0,0,0),E=0,g=I,R=Dt}return}vt=vt||Z,yt=yt||nt,Ht=Ht||ct,(Z!==S||vt!==A)&&(i.blendEquationSeparate(tt[Z],tt[vt]),S=Z,A=vt),(nt!==M||ct!==v||yt!==w||Ht!==x)&&(i.blendFuncSeparate(ht[nt],ht[ct],ht[yt],ht[Ht]),M=nt,v=ct,w=yt,x=Ht),(it.equals(y)===!1||Qt!==E)&&(i.blendColor(it.r,it.g,it.b,Qt),y.copy(it),E=Qt),g=I,R=!1}function At(I,Z){I.side===xn?Ut(i.CULL_FACE):st(i.CULL_FACE);let nt=I.side===$e;Z&&(nt=!nt),_t(nt),I.blending===ur&&I.transparent===!1?ot(ms):ot(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function Jt(I){I!==Ad?(st(i.CULL_FACE),I!==F&&(I===oh?i.cullFace(i.BACK):I===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),F=I}function Ft(I){I!==P&&(B&&i.lineWidth(I),P=I)}function se(I,Z,nt){I?(st(i.POLYGON_OFFSET_FILL),(O!==Z||G!==nt)&&(O=Z,G=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Ut(i.POLYGON_OFFSET_FILL)}function de(I){I?st(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function xe(I){I===void 0&&(I=i.TEXTURE0+X-1),K!==I&&(i.activeTexture(I),K=I)}function U(I,Z,nt){nt===void 0&&(K===null?nt=i.TEXTURE0+X-1:nt=K);let ct=lt[nt];ct===void 0&&(ct={type:void 0,texture:void 0},lt[nt]=ct),(ct.type!==I||ct.texture!==Z)&&(K!==nt&&(i.activeTexture(nt),K=nt),i.bindTexture(I,Z||Nt[I]),ct.type=I,ct.texture=Z)}function ke(){let I=lt[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ut(){try{i.texSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function b(){try{i.texStorage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function z(){try{i.texImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function et(){try{i.texImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function j(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function dt(I,Z){f[I]!==Z&&(i.pixelStorei(I,Z),f[I]=Z)}function mt(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function J(I){ft.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ft.copy(I))}function $(I,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let ct=nt.get(I);ct===void 0&&(ct=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,ct,ct),nt.set(I,ct))}function pt(I,Z,nt){let vt=c.get(Z).get(I);l[vt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,nt),l[vt]=nt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,lt={},p={},l={},d=new WeakMap,u=[],_=null,m=!1,g=null,S=null,M=null,v=null,A=null,w=null,x=null,y=new Rt(0,0,0),E=0,R=!1,D=null,F=null,P=null,O=null,G=null,Y.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Ut,bindFramebuffer:Se,getBoundFramebuffer:Bt,drawBuffers:Kt,useProgram:ue,setBlending:ot,setMaterial:At,setFlipSided:_t,setCullFace:Jt,setLineWidth:Ft,setPolygonOffset:se,setScissorTest:de,activeTexture:xe,bindTexture:U,unbindTexture:ke,compressedTexImage2D:re,compressedTexImage3D:be,texImage2D:z,texImage3D:et,pixelStorei:dt,getParameter:j,updateUBOMapping:$,uniformBlockBinding:pt,texStorage2D:C,texStorage3D:b,texSubImage2D:ut,texSubImage3D:Ne,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:mt,viewport:J,reset:Et}}function Iv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,f=new Set,p,d=new WeakMap,u=new Set,_=new FinalizationRegistry(C=>u.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):Hr("canvas")}function S(C,b,z){let et=1,j=qt(C);if((j.width>z||j.height>z)&&(et=z/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(et*j.width),mt=Math.floor(et*j.height);p===void 0&&(p=g(dt,mt));let J=b?g(dt,mt):p;return J.width=dt,J.height=mt,J.getContext("2d").drawImage(C,0,0,dt,mt),Wt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+mt+")."),J}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function M(C){return C.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,b,z,et,j,dt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let mt;et&&(mt=t.get("EXT_texture_norm16"),mt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8),z===i.UNSIGNED_SHORT&&mt&&(J=mt.R16_EXT),z===i.SHORT&&mt&&(J=mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),b===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8),z===i.UNSIGNED_SHORT&&mt&&(J=mt.RG16_EXT),z===i.SHORT&&mt&&(J=mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_SHORT&&mt&&(J=mt.RGB16_EXT),z===i.SHORT&&mt&&(J=mt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let $=dt?Vr:pe.getTransfer(j);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=$===ye?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&mt&&(J=mt.RGBA16_EXT),z===i.SHORT&&mt&&(J=mt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,b){let z;return C?b===null||b===ni||b===_s?z=i.DEPTH24_STENCIL8:b===_n?z=i.DEPTH32F_STENCIL8:b===dr&&(z=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ni||b===_s?z=i.DEPTH_COMPONENT24:b===_n?z=i.DEPTH_COMPONENT32F:b===dr&&(z=i.DEPTH_COMPONENT16),z}function y(C,b){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Le&&C.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){let b=new WeakRef(C);n.get(C).__ref=b,u.add(b),_.register(C,b,b)}function R(C){let b=n.get(C).__ref;b!==void 0&&(u.delete(b),_.unregister(b))}function D(C){P(C.target)}function F(C){O(C.target)}function P(C){C.removeEventListener("dispose",D),R(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",F),R(C),Q(C)}function G(){for(let C of u){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):P(b))}u.clear(),f.clear()}function X(C){let b=n.get(C);if(b.__webglInit===void 0)return;let z=C.source,et=d.get(z);if(et){let j=et[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(C),Object.keys(et).length===0&&d.delete(z)}n.remove(C)}function B(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let z=C.source,et=d.get(z);delete et[b.__cacheKey],a.memory.textures--}function Q(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&P(z),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let dt=0;dt<b.__webglFramebuffer[j].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[j][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let et=C.textures;for(let j=0,dt=et.length;j<dt;j++){let mt=n.get(et[j]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(C)}let V=0;function K(){V=0}function lt(){return V}function St(C){V=C}function Ot(){let C=V;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function Y(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ft(C,b){let z=n.get(C);if(C.isVideoTexture&&Ne(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let et=C.image;if(et===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(z,C,b);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function wt(C,b){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){ot(z,C,b);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Nt(C,b){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){ot(z,C,b);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function st(C,b){let z=n.get(C);if(C.version>0&&z.__version!==C.version){At(z,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let Ut={[Po]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},Se={[Le]:i.NEAREST,[ol]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Jd]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},Bt={[jd]:i.NEVER,[Ih]:i.ALWAYS,[tf]:i.LESS,[Rh]:i.LEQUAL,[ef]:i.EQUAL,[Ch]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function Kt(C,b){let z=b.magFilter,et=b.minFilter;if(b.type===_n&&b.format!==di&&b.format!==xi&&t.has("OES_texture_float_linear")===!1&&((z!==Le||et!==Le&&et!==ol)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Le,et=et!==Le&&et!==pn&&b.mipmaps.length>0?ol:Le),i.texParameteri(C,i.TEXTURE_WRAP_S,Ut[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ut[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ut[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Se[z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Se[et]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Bt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Le||b.minFilter!==Mh&&b.minFilter!==xs||b.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(C,b){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",D),E(b));let et=b.source,j=d.get(et);j===void 0&&(j={},d.set(et,j));let dt=Y(b);if(dt!==C.__cacheKey){j[dt]===void 0&&(j[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[dt].usedTimes++;let mt=j[C.__cacheKey];mt!==void 0&&(j[C.__cacheKey].usedTimes--,mt.usedTimes===0&&B(b)),C.__cacheKey=dt,C.__webglTexture=j[dt].texture}return z}function tt(C,b,z){return Math.floor(Math.floor(C/z)/b)}function ht(C,b,z,et){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,et,b.data);else{dt.sort((Et,I)=>Et.start-I.start);let mt=0;for(let Et=1;Et<dt.length;Et++){let I=dt[mt],Z=dt[Et],nt=I.start+I.count,ct=tt(Z.start,b.width,4),vt=tt(I.start,b.width,4);Z.start<=nt+1&&ct===vt&&tt(Z.start+Z.count-1,b.width,4)===ct?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++mt,dt[mt]=Z)}dt.length=mt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Et=0,I=dt.length;Et<I;Et++){let Z=dt[Et],nt=Math.floor(Z.start/4),ct=Math.ceil(Z.count/4),vt=nt%b.width,yt=Math.floor(nt/b.width),Ht=ct,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,vt,yt,Ht,it,z,et,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ot(C,b,z){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);let j=ue(C,b),dt=b.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+z);let mt=n.get(dt);if(dt.version!==mt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let it=pe.getPrimaries(pe.workingColorSpace),Qt=b.colorSpace===Li?null:pe.getPrimaries(b.colorSpace),Dt=b.colorSpace===Li||it===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=S(b.image,!1,s.maxTextureSize);$=kt(b,$);let pt=r.convert(b.format,b.colorSpace),Et=r.convert(b.type),I=w(b.internalFormat,pt,Et,b.normalized,b.colorSpace,b.isVideoTexture);Kt(et,b);let Z,nt=b.mipmaps,ct=b.isVideoTexture!==!0,vt=mt.__version===void 0||j===!0,yt=dt.dataReady,Ht=y(b,$);if(b.isDepthTexture)I=x(b.format===xi,b.type),vt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,pt,Et,null));else if(b.isDataTexture)if(nt.length>0){ct&&vt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,nt[0].width,nt[0].height);for(let it=0,Qt=nt.length;it<Qt;it++)Z=nt[it],ct?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,pt,Et,Z.data):e.texImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,pt,Et,Z.data);b.generateMipmaps=!1}else ct?(vt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,$.width,$.height),yt&&ht(b,$,pt,Et)):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,pt,Et,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,I,nt[0].width,nt[0].height,$.depth);for(let it=0,Qt=nt.length;it<Qt;it++)if(Z=nt[it],b.format!==ii)if(pt!==null)if(ct){if(yt)if(b.layerUpdates.size>0){let Dt=Oh(Z.width,Z.height,b.format,b.type);for(let Mt of b.layerUpdates){let ne=Z.data.subarray(Mt*Dt/Z.data.BYTES_PER_ELEMENT,(Mt+1)*Dt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Mt,Z.width,Z.height,1,pt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,$.depth,pt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,I,Z.width,Z.height,$.depth,0,Z.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,$.depth,pt,Et,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,I,Z.width,Z.height,$.depth,0,pt,Et,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&vt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,nt[0].width,nt[0].height);for(let it=0,Qt=nt.length;it<Qt;it++)Z=nt[it],b.format!==ii?pt!==null?ct?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,pt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,Z.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,pt,Et,Z.data):e.texImage2D(i.TEXTURE_2D,it,I,Z.width,Z.height,0,pt,Et,Z.data)}else if(b.isDataArrayTexture)if(ct){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,I,$.width,$.height,$.depth),yt)if(b.layerUpdates.size>0){let it=Oh($.width,$.height,b.format,b.type);for(let Qt of b.layerUpdates){let Dt=$.data.subarray(Qt*it/$.data.BYTES_PER_ELEMENT,(Qt+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,$.width,$.height,1,pt,Et,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pt,Et,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,pt,Et,$.data);else if(b.isData3DTexture)ct?(vt&&e.texStorage3D(i.TEXTURE_3D,Ht,I,$.width,$.height,$.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pt,Et,$.data)):e.texImage3D(i.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,pt,Et,$.data);else if(b.isFramebufferTexture){if(vt)if(ct)e.texStorage2D(i.TEXTURE_2D,Ht,I,$.width,$.height);else{let it=$.width,Qt=$.height;for(let Dt=0;Dt<Ht;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,I,it,Qt,0,pt,Et,null),it>>=1,Qt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==it){it.appendChild($),f.add(b),it.onpaint=ne=>{let Ge=ne.changedElements;for(let Jn of f)Ge.includes(Jn.image)&&(Jn.needsUpdate=!0)},it.requestPaint();return}let Qt;try{Qt=it.getElementImageDefaultSize($)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;it.requestPaint();return}let Dt=Math.ceil(Qt.width),Mt=Math.ceil(Qt.height);if(Dt===0||Mt===0)return;(vt||C.__width!==Dt||C.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Dt,C.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Dt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ct&&vt){let it=qt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Ht,I,it.width,it.height)}for(let it=0,Qt=nt.length;it<Qt;it++)Z=nt[it],ct?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt,Et,Z):e.texImage2D(i.TEXTURE_2D,it,I,pt,Et,Z);b.generateMipmaps=!1}else if(ct){if(vt){let it=qt($);e.texStorage2D(i.TEXTURE_2D,Ht,I,it.width,it.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Et,$)}else e.texImage2D(i.TEXTURE_2D,0,I,pt,Et,$);M(b)&&b.mipmapsAutoUpdate===!0&&v(et),mt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function At(C,b,z){if(b.image.length!==6)return;let et=ue(C,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let dt=n.get(j);if(j.version!==dt.__version||et===!0){e.activeTexture(i.TEXTURE0+z);let mt=pe.getPrimaries(pe.workingColorSpace),J=b.colorSpace===Li?null:pe.getPrimaries(b.colorSpace),$=b.colorSpace===Li||mt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,Et=b.image[0]&&b.image[0].isDataTexture,I=[];for(let Mt=0;Mt<6;Mt++)!pt&&!Et?I[Mt]=S(b.image[Mt],!0,s.maxCubemapSize):I[Mt]=Et?b.image[Mt].image:b.image[Mt],I[Mt]=kt(b,I[Mt]);let Z=I[0],nt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),vt=w(b.internalFormat,nt,ct,b.normalized,b.colorSpace),yt=b.isVideoTexture!==!0,Ht=dt.__version===void 0||et===!0,it=j.dataReady,Qt=y(b,Z);Kt(i.TEXTURE_CUBE_MAP,b);let Dt;if(b.isDepthTexture){if(vt=x(b.format===xi,b.type),Ht)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,Z.width,Z.height,0,nt,ct,null)}else if(pt){yt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,vt,Z.width,Z.height);for(let Mt=0;Mt<6;Mt++){Dt=I[Mt].mipmaps;for(let ne=0;ne<Dt.length;ne++){let Ge=Dt[ne];b.format!==ii?nt!==null?yt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ne,0,0,Ge.width,Ge.height,nt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ne,vt,Ge.width,Ge.height,0,Ge.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ne,0,0,Ge.width,Ge.height,nt,ct,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ne,vt,Ge.width,Ge.height,0,nt,ct,Ge.data)}}}else{if(Dt=b.mipmaps,yt&&Ht){Dt.length>0&&Qt++;let Mt=qt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Et){yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,I[Mt].width,I[Mt].height,nt,ct,I[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,I[Mt].width,I[Mt].height,0,nt,ct,I[Mt].data);for(let ne=0;ne<Dt.length;ne++){let Jn=Dt[ne].image[Mt].image;yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ne+1,0,0,Jn.width,Jn.height,nt,ct,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ne+1,vt,Jn.width,Jn.height,0,nt,ct,Jn.data)}}else{yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,nt,ct,I[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,nt,ct,I[Mt]);for(let ne=0;ne<Dt.length;ne++){let Ge=Dt[ne];yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ne+1,0,0,nt,ct,Ge.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ne+1,vt,nt,ct,Ge.image[Mt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),dt.__version=j.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function _t(C,b,z,et,j,dt){let mt=r.convert(z.format,z.colorSpace),J=r.convert(z.type),$=w(z.internalFormat,mt,J,z.normalized,z.colorSpace),pt=n.get(b),Et=n.get(z);if(Et.__renderTarget=b,!pt.__hasExternalTextures){let I=Math.max(1,b.width>>dt),Z=Math.max(1,b.height>>dt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,$,I,Z,b.depth,0,mt,J,null):e.texImage2D(j,dt,$,I,Z,0,mt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,Et.__webglTexture,0,be(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,Et.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let et=b.depthTexture,j=et&&et.isDepthTexture?et.type:null,dt=x(b.stencilBuffer,j),mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(b),dt,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,C)}else{let et=b.textures;for(let j=0;j<et.length;j++){let dt=et[j],mt=r.convert(dt.format,dt.colorSpace),J=r.convert(dt.type),$=w(dt.internalFormat,mt,J,dt.normalized,dt.colorSpace);ut(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(b),$,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(C,b,z){let et=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let dt=et?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),et?st(b.depthTexture,0):ft(b.depthTexture,0);let mt=j.__webglTexture,J=be(b),$=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,pt=b.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===di)ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,$,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pt,$,mt,0);else if(b.depthTexture.format===xi)ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,$,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pt,$,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(C){let b=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=et}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)Ft(b.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Ft(b.__webglFramebuffer[0],C,0):Ft(b.__webglFramebuffer,C,0);else if(z){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),Jt(b.__webglDepthbuffer[et],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Jt(b.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(C,b,z){let et=n.get(C);b!==void 0&&_t(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&se(C)}function xe(C){let b=C.texture,z=n.get(C),et=n.get(b);C.addEventListener("dispose",F),E(C);let j=C.textures,dt=C.isWebGLCubeRenderTarget===!0,mt=j.length>1;if(mt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,a.memory.textures++),dt){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let $=0;$<b.mipmaps.length;$++)z.__webglFramebuffer[J][$]=i.createFramebuffer()}else z.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)z.__webglFramebuffer[J]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(mt)for(let J=0,$=j.length;J<$;J++){let pt=n.get(j[J]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let $=j[J];z.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let pt=r.convert($.format,$.colorSpace),Et=r.convert($.type),I=w($.internalFormat,pt,Et,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),Z=be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,z.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)_t(z.__webglFramebuffer[J][$],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else _t(z.__webglFramebuffer[J],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let J=0,$=j.length;J<$;J++){let pt=j[J],Et=n.get(pt),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Et.__webglTexture),Kt(I,pt),_t(z.__webglFramebuffer,C,pt,i.COLOR_ATTACHMENT0+J,I,0),M(pt)&&v(I)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Kt(J,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)_t(z.__webglFramebuffer[$],C,b,i.COLOR_ATTACHMENT0,J,$);else _t(z.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,J,0);M(b)?v(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&se(C)}function U(C){let b=C.textures;for(let z=0,et=b.length;z<et;z++){let j=b[z];if(M(j)&&j.mipmapsAutoUpdate===!0){let dt=A(C),mt=n.get(j).__webglTexture;e.bindTexture(dt,mt),v(dt),e.unbindTexture()}}}let ke=[];function re(C){if(C.samples>0){if(ut(C)===!1){let b=C.textures,z=C.width,et=C.height,j=i.COLOR_BUFFER_BIT,dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(C),J=b.length>1;if(J)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Et=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,z,et,0,0,z,et,j,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ke.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Et=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function be(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function kt(C,b){let z=C.colorSpace,et=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==ls&&z!==Li&&(pe.getTransfer(z)===ye?(et!==ii||j!==wn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",z)),b}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=K,this.getTextureUnits=lt,this.setTextureUnits=St,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=Nt,this.setTextureCube=st,this.rebindTextures=de,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ut,this.dispose=G}function Pv(i,t){function e(n,s=Li){let r,a=pe.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===bh)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Eh)return i.RGB;if(n===ii)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===Sa||n===ba)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Ta||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===yl)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===kl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Hl||n===wa||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dv=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:Lv,fragmentShader:Dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,d=null,u=null,_=typeof XRWebGLBinding<"u",m=new Yh,g={},S=e.getContextAttributes(),M=null,v=null,A=[],w=[],x=new rt,y=null,E=null,R=new rn;R.viewport=new we;let D=new rn;D.viewport=new we;let F=[R,D],P=new al,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=A[Y];return ft===void 0&&(ft=new Js,A[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=A[Y];return ft===void 0&&(ft=new Js,A[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=A[Y];return ft===void 0&&(ft=new Js,A[Y]=ft),ft.getHandSpace()};function X(Y){let ft=w.indexOf(Y.inputSource);if(ft===-1)return;let wt=A[ft];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,c||a),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<A.length;Y++){let ft=w[Y];ft!==null&&(w[Y]=null,A[Y].disconnect(ft))}O=null,G=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),d=null,p=null,f=null,s=null,v=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,st=null;S.depth&&(st=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=S.stencil?xi:di,Nt=S.stencil?_s:ni);let Ut={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ut),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new gn(p.textureWidth,p.textureHeight,{format:ii,type:wn,depthTexture:new Ri(p.textureWidth,p.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let wt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new gn(d.framebufferWidth,d.framebufferHeight,{format:ii,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Y){for(let ft=0;ft<Y.removed.length;ft++){let wt=Y.removed[ft],Nt=w.indexOf(wt);Nt>=0&&(w[Nt]=null,A[Nt].disconnect(wt))}for(let ft=0;ft<Y.added.length;ft++){let wt=Y.added[ft],Nt=w.indexOf(wt);if(Nt===-1){for(let Ut=0;Ut<A.length;Ut++)if(Ut>=w.length){w.push(wt),Nt=Ut;break}else if(w[Ut]===null){w[Ut]=wt,Nt=Ut;break}if(Nt===-1)break}let st=A[Nt];st&&st.connect(wt)}}function V(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ft=Y.near,wt=Y.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),P.near=D.near=R.near=ft,P.far=D.far=R.far=wt,(O!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,G=P.far),P.layers.mask=Y.layers.mask|6,R.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Nt=Y.parent,st=P.cameras;V(P,Nt);for(let Ut=0;Ut<st.length;Ut++)V(st[Ut],Nt);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,P,Nt)};function K(Y,ft,wt){wt===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=No*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return g[Y]};let lt=null;function St(Y,ft){if(h=ft.getViewerPose(c||a),u=ft,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Nt=!1;wt.length!==P.cameras.length&&(P.cameras.length=0,Nt=!0);for(let Bt=0;Bt<wt.length;Bt++){let Kt=wt[Bt],ue=null;if(d!==null)ue=d.getViewport(Kt);else{let ht=f.getViewSubImage(p,Kt);ue=ht.viewport,Bt===0&&(t.setRenderTargetTextures(v,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(v))}let tt=F[Bt];tt===void 0&&(tt=new rn,tt.layers.enable(Bt),tt.viewport=new we,F[Bt]=tt),tt.matrix.fromArray(Kt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Kt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ue.x,ue.y,ue.width,ue.height),Bt===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Nt===!0&&P.cameras.push(tt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Bt=f.getDepthInformation(wt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(st&&st.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Bt=0;Bt<wt.length;Bt++){let Kt=wt[Bt].camera;if(Kt){let ue=g[Kt];ue||(ue=new ea,g[Kt]=ue);let tt=f.getCameraImage(Kt);ue.sourceTexture=tt}}}}for(let wt=0;wt<A.length;wt++){let Nt=w[wt],st=A[wt];Nt!==null&&st!==void 0&&st.update(Nt,ft,c||a)}lt&&lt(Y,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),u=null}let Ot=new Gf;Ot.setAnimationLoop(St),this.setAnimationLoop=function(Y){lt=Y},this.dispose=function(){}}},Nv=new he,Kf=new Yt;Kf.set(-1,0,0,0,1,0,0,0,1);function Uv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$e&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$e&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),M=S.envMap,v=S.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fv(i,t,e,n){let s={},r={};function a(S,M){let v=M.program;n.uniformBlockBinding(S,v,s[S.id])}function o(S,M){let v=s[S.id];v===void 0&&(u(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(S,A);let w=t.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let M=i.createBuffer(),v=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(S){let M=s[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=v.length;w<x;w++){let y=v[w];if(Array.isArray(y))for(let E=0,R=y.length;E<R;E++)h(y[E],w,E,A);else h(y,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,M,v,A){if(p(S,M,v,A)===!0){let w=S.__offset,x=S.value;if(Array.isArray(x)){let y=0;for(let E=0;E<x.length;E++){let R=x[E],D=_(R,!0);f(R,S.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function f(S,M,v){typeof S=="number"||typeof S=="boolean"?M[v]=S:S.isMatrix3?(M[v]=S.elements[0],M[v+1]=S.elements[1],M[v+2]=S.elements[2],M[v+3]=0,M[v+4]=S.elements[3],M[v+5]=S.elements[4],M[v+6]=S.elements[5],M[v+7]=0,M[v+8]=S.elements[6],M[v+9]=S.elements[7],M[v+10]=S.elements[8],M[v+11]=0):ArrayBuffer.isView(S)?M.set(S.subarray(0,M.length-v),v):S.toArray(M,v)}function p(S,M,v,A){let w=S.value,x=M+"_"+v;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);let y=A[x],E=!1;for(let R=0;R<w.length;R++)d(w[R],y,R)===!0&&(E=!0);return E}return d(w,A,x)}function d(S,M,v){if(M[v]===void 0)return typeof S=="number"||typeof S=="boolean"?M[v]=S:ArrayBuffer.isView(S)?M[v]=S.slice():M[v]=S.clone(),!0;{let A=M[v];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return M[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function u(S){let M=S.uniforms,v=0,A=16;for(let x=0,y=M.length;x<y;x++){let E=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,D=E.length;R<D;R++){let F=E[R],P=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(M[x])||Array.isArray(F.value),G=v;for(let B=0,Q=P.length;B<Q;B++){let V=P[B],K=_(V,O),lt=v%A,St=lt%K.boundary,Ot=lt+St;v+=St,Ot!==0&&A-Ot<K.storage&&(v+=A-Ot),B===0&&(G=v),v+=K.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((v-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let w=v%A;return w>0&&(v+=A-w),S.__size=v,S.__cache={},this}function _(S,M){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",S),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(S){let M=S.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Bv(){return _i===null&&(_i=new Kr(Ov,16,16,Zi,Nn),_i.name="DFG_LUT",_i.minFilter=pn,_i.magFilter=pn,_i.wrapS=hi,_i.wrapT=hi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var jl=class{constructor(t={}){let{canvas:e=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:d=wn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let _=d,m=new Set([pl,fl,dl]),g=new Set([wn,ni,dr,_s,cl,hl]),S=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,x=[],y=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,P=null,O=null,G=null;this._outputColorSpace=fn;let X=0,B=0,Q=null,V=-1,K=null,lt=new we,St=new we,Ot=null,Y=new Rt(0),ft=0,wt=e.width,Nt=e.height,st=1,Ut=null,Se=null,Bt=new we(0,0,wt,Nt),Kt=new we(0,0,wt,Nt),ue=!1,tt=new Vi,ht=new Bo,ot=!1,At=!1,_t=new he,Jt=new L,Ft=new we,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function xe(){return Q===null?st:1}let U=n;function ke(T,N){return e.getContext(T,N)}let re,be,ut,Ne,kt,qt,C,b,z,et,j,dt,mt,J,$,pt,Et,I,Z,nt,ct,vt,yt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){let N="webgl2";if(U=ke(N,T),U===null)throw ke(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Gt("WebGLRenderer: "+T.message),T}function Ht(){re=new Jx(U),re.init(),ct=new Pv(U,re),be=new Bx(U,re,t,ct),ut=new Cv(U,re),be.reversedDepthBuffer&&p&&ut.buffers.depth.setReversed(!0),P=U.createFramebuffer(),O=U.createFramebuffer(),G=U.createFramebuffer(),Ne=new Qx(U),kt=new mv,qt=new Iv(U,re,ut,kt,be,ct,Ne),C=new Zx(R),b=new Km(U),vt=new Fx(U,b),z=new $x(U,b,Ne,vt),et=new t_(U,z,b,vt,Ne),I=new jx(U,be,qt),$=new zx(kt),j=new pv(R,C,re,be,vt,$),dt=new Uv(R,kt),mt=new xv,J=new bv(re),Et=new Ux(R,C,ut,et,u,l),pt=new Rv(R,et,be),yt=new Fv(U,Ne,be,ut),Z=new Ox(U,re,Ne),nt=new Kx(U,re,Ne),Ne.programs=j.programs,R.capabilities=be,R.extensions=re,R.properties=kt,R.renderLists=mt,R.shadowMap=pt,R.state=ut,R.info=Ne}_!==wn&&(E=new n_(_,e.width,e.height,o,s,r));let it=new Zh(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(T){T===void 0||T===st||(st=T,this.setSize(wt,Nt,!1))},this.getSize=function(T){return T.set(wt,Nt)},this.setSize=function(T,N,W=!0){if(it.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,Nt=N,e.width=Math.floor(T*st),e.height=Math.floor(N*st),W===!0&&(e.style.width=T+"px",e.style.height=N+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(wt*st,Nt*st).floor()},this.setDrawingBufferSize=function(T,N,W){wt=T,Nt=N,st=W,e.width=Math.floor(T*W),e.height=Math.floor(N*W),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(_===wn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(lt)},this.getViewport=function(T){return T.copy(Bt)},this.setViewport=function(T,N,W,k){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,N,W,k),ut.viewport(lt.copy(Bt).multiplyScalar(xe()).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,N,W,k){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,N,W,k),ut.scissor(St.copy(Kt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){ut.setScissorTest(ue=T)},this.setOpaqueSort=function(T){Ut=T},this.setTransparentSort=function(T){Se=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let k=0;if(T){let H=!1;if(Q!==null){let gt=Q.texture.format;H=m.has(gt)}if(H){let gt=Q.texture.type,Ct=g.has(gt),xt=Et.getClearColor(),Tt=Et.getClearAlpha(),zt=xt.r,Xt=xt.g,fe=xt.b;Ct?(S[0]=zt,S[1]=Xt,S[2]=fe,S[3]=Tt,U.clearBufferuiv(U.COLOR,0,S)):(M[0]=zt,M[1]=Xt,M[2]=fe,M[3]=Tt,U.clearBufferiv(U.COLOR,0,M))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),E!==null&&E.dispose(),Et.dispose(),mt.dispose(),J.dispose(),qt.dispose(),kt.dispose(),C.dispose(),et.dispose(),z.dispose(),vt.dispose(),yt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Pu),it.removeEventListener("sessionend",Lu),ji.stop()};function Qt(T){T.preventDefault(),Wr("WebGLRenderer: Context Lost."),D=!0}function Dt(){Wr("WebGLRenderer: Context Restored."),D=!1;let T=Ne.autoReset,N=pt.enabled,W=pt.autoUpdate,k=pt.needsUpdate,H=pt.type;Ht(),Ne.autoReset=T,pt.enabled=N,pt.autoUpdate=W,pt.needsUpdate=k,pt.type=H}function Mt(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let N=T.target;N.removeEventListener("dispose",ne),Ge(N)}function Ge(T){Jn(T),kt.remove(T)}function Jn(T){let N=kt.get(T).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,k,H,gt){N===null&&(N=se);let Ct=H.isMesh&&H.matrixWorld.determinantAffine()<0,xt=Pp(T,N,W,k,H);ut.setMaterial(k,Ct);let Tt=W.index,zt=1;if(k.wireframe===!0){if(Tt=z.getWireframeAttribute(W),Tt===void 0)return;zt=2}let Xt=W.drawRange,fe=W.attributes.position,Lt=Xt.start*zt,ae=(Xt.start+Xt.count)*zt;gt!==null&&(Lt=Math.max(Lt,gt.start*zt),ae=Math.min(ae,(gt.start+gt.count)*zt)),Tt!==null?(Lt=Math.max(Lt,0),ae=Math.min(ae,Tt.count)):fe!=null&&(Lt=Math.max(Lt,0),ae=Math.min(ae,fe.count));let Ue=ae-Lt;if(Ue<0||Ue===1/0)return;vt.setup(H,k,xt,W,Tt);let Ae,Te=Z;if(Tt!==null&&(Ae=b.get(Tt),Te=nt,Te.setIndex(Ae)),H.isMesh)k.wireframe===!0?(ut.setLineWidth(k.wireframeLinewidth*xe()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if(H.isLine){let tn=k.linewidth;tn===void 0&&(tn=1),ut.setLineWidth(tn*xe()),H.isLineSegments?Te.setMode(U.LINES):H.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else H.isPoints?Te.setMode(U.POINTS):H.isSprite&&Te.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let tn=H._multiDrawStarts,It=H._multiDrawCounts,un=H._multiDrawCount,_e=Tt?b.get(Tt).bytesPerElement:1,ts=kt.get(k).currentProgram.getUniforms();for(let en=0;en<un;en++)ts.setValue(U,"_gl_DrawID",en),Te.render(tn[en]/_e,It[en])}else if(H.isInstancedMesh)Te.renderInstances(Lt,Ue,H.count);else if(W.isInstancedBufferGeometry){let tn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,tn);Te.renderInstances(Lt,Ue,It)}else Te.render(Lt,Ue)};function Iu(T,N,W,k){F!==null&&T.isNodeMaterial&&F.setObject(k,T),ot===!0&&$.setState(T,W,!1),T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,Rr(T,N,k),T.side=qi,T.needsUpdate=!0,Rr(T,N,k),T.side=xn):Rr(T,N,k)}this.compile=function(T,N,W=null){W===null&&(W=T),F!==null&&F.renderStart(T,N,W),w=J.get(W),w.init(N),y.push(w),W.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),At=this.localClippingEnabled,ot=$.init(this.clippingPlanes,At),ot===!0&&$.setGlobalState(this.clippingPlanes,N),F!==null&&pt.render(w.state.shadowsArray,W,N);let k=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let gt=H.material;if(gt)if(Array.isArray(gt))for(let Ct=0;Ct<gt.length;Ct++){let xt=gt[Ct];Iu(xt,W,N,H),k.add(xt)}else Iu(gt,W,N,H),k.add(gt)}),w=y.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(T,N,W=null){let k=this.compile(T,N,W);return new Promise(H=>{function gt(){if(k.forEach(function(Ct){let Tt=kt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&k.delete(Ct)}),k.size===0){H(T);return}setTimeout(gt,10)}re.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let _c=null;function Cp(T){_c&&_c(T)}function Pu(){ji.stop()}function Lu(){ji.start()}let ji=new Gf;ji.setAnimationLoop(Cp),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){_c=T,it.setAnimationLoop(T),T===null?ji.stop():ji.start()},it.addEventListener("sessionstart",Pu),it.addEventListener("sessionend",Lu),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(T,N);let W=it.enabled===!0&&it.isPresenting===!0,k=E!==null&&(Q===null||W)&&E.begin(R,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,N,Q),w=J.get(T,y.length),w.init(N),w.state.textureUnits=qt.getTextureUnits(),y.push(w),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ht.setFromArrayCamera(N):tt.setFromProjectionMatrix(_t,kn,N.reversedDepth),At=this.localClippingEnabled,ot=$.init(this.clippingPlanes,At),A=mt.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&vc(Ct,N,-1/0,R.sortObjects)}vc(T,N,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(Ut,Se),de=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,de&&Et.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ot===!0&&$.beginShadows();let H=w.state.shadowsArray;if(pt.render(H,T,N),ot===!0&&$.endShadows(),(k&&E.hasRenderPass())===!1){let Ct=A.opaque,xt=A.transmissive;if(w.setupLights(),N.isArrayCamera){let Tt=N.cameras;if(xt.length>0)for(let zt=0,Xt=Tt.length;zt<Xt;zt++){let fe=Tt[zt];Nu(Ct,xt,T,fe)}de&&Et.render(T);for(let zt=0,Xt=Tt.length;zt<Xt;zt++){let fe=Tt[zt];Du(A,T,fe,fe.viewport)}}else xt.length>0&&Nu(Ct,xt,T,N),de&&Et.render(T),Du(A,T,N)}Q!==null&&B===0&&(qt.updateMultisampleRenderTarget(Q),qt.updateRenderTargetMipmap(Q)),k&&E.end(R),T.isScene===!0&&T.onAfterRender(R,T,N),vt.resetDefaultState(),V=-1,K=null,y.pop(),y.length>0?(w=y[y.length-1],qt.setTextureUnits(w.state.textureUnits),ot===!0&&$.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function vc(T,N,W,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ct=N.isArrayCamera?ht:tt;if(!T.frustumCulled||T.intersectsFrustum(Ct)){k&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let xt=et.update(T),Tt=T.material;Tt.visible&&A.push(T,xt,Tt,W,Ft.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Ct=N.isArrayCamera?ht:tt;if(!T.frustumCulled||T.intersectsFrustum(Ct)){let xt=et.update(T),Tt=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(Tt)){let zt=xt.groups;for(let Xt=0,fe=zt.length;Xt<fe;Xt++){let Lt=zt[Xt],ae=Tt[Lt.materialIndex];ae&&ae.visible&&A.push(T,xt,ae,W,Ft.z,Lt,N)}}else Tt.visible&&A.push(T,xt,Tt,W,Ft.z,null,N)}}}let gt=T.children;for(let Ct=0,xt=gt.length;Ct<xt;Ct++)vc(gt[Ct],N,W,k)}function Du(T,N,W,k){let{opaque:H,transmissive:gt,transparent:Ct}=T;w.setupLightsView(W),ot===!0&&$.setGlobalState(R.clippingPlanes,W),k&&ut.viewport(lt.copy(k)),H.length>0&&ka(H,N,W),gt.length>0&&ka(gt,N,W),Ct.length>0&&ka(Ct,N,W),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Nu(T,N,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Lt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new gn(1,1,{generateMipmaps:!0,type:Lt?Nn:wn,minFilter:xs,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let gt=w.state.transmissionRenderTarget[k.id],Ct=k.viewport||lt;gt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(Y),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),de&&Et.render(W);let Xt=R.toneMapping;R.toneMapping=gi;let fe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),ot===!0&&$.setGlobalState(R.clippingPlanes,k),ka(T,W,k),qt.updateMultisampleRenderTarget(gt),qt.updateRenderTargetMipmap(gt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ae=0,Ue=N.length;ae<Ue;ae++){let Ae=N[ae],{object:Te,geometry:tn,material:It,group:un}=Ae;if(It.side===xn&&Te.layers.test(k.layers)){let _e=It.side;It.side=$e,It.needsUpdate=!0,Uu(Te,W,k,tn,It,un),It.side=_e,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(qt.updateMultisampleRenderTarget(gt),qt.updateRenderTargetMipmap(gt))}R.setRenderTarget(xt,Tt,zt),R.setClearColor(Y,ft),fe!==void 0&&(k.viewport=fe),R.toneMapping=Xt}function ka(T,N,W){let k=N.isScene===!0?N.overrideMaterial:null;for(let H=0,gt=T.length;H<gt;H++){let Ct=T[H],{object:xt,geometry:Tt,group:zt}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&k!==null&&(Xt=k),xt.layers.test(W.layers)&&Uu(xt,N,W,Tt,Xt,zt)}}function Uu(T,N,W,k,H,gt){F!==null&&H.isNodeMaterial&&F.setObject(T,H),T.onBeforeRender(R,N,W,k,H,gt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(R,N,W,k,T,gt),H.transparent===!0&&H.side===xn&&H.forceSinglePass===!1?(H.side=$e,H.needsUpdate=!0,R.renderBufferDirect(W,N,k,H,T,gt),H.side=qi,H.needsUpdate=!0,R.renderBufferDirect(W,N,k,H,T,gt),H.side=xn):R.renderBufferDirect(W,N,k,H,T,gt),T.onAfterRender(R,N,W,k,H,gt)}function Fu(T){let N=0;for(let W of T)W.texture!==null&&N++;return N}function Rr(T,N,W){N.isScene!==!0&&(N=se);let k=kt.get(T),H=w.state.lights,gt=w.state.shadowsArray,Ct=H.state.version,xt=j.getParameters(T,H.state,gt,N,W,w.state.lightProbeGridArray),Tt=j.getProgramCacheKey(xt),zt=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=C.get(T.envMap||k.environment,Xt),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",ne),zt=new Map,k.programs=zt,k.programVariants=new Map);let fe=zt.get(Tt);if(fe!==void 0){if(k.currentProgram===fe&&k.lightsStateVersion===Ct)return Bu(T,xt),fe}else xt.uniforms=j.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,W,xt),T.onBeforeCompile(xt,R),fe=j.acquireProgram(xt,Tt),zt.set(Tt,fe),k.uniforms=xt.uniforms;let Lt=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=$.uniform),Bu(T,xt),k.needsLights=Dp(T),k.lightsStateVersion=Ct,k.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.sunLights.value=H.state.sun,Lt.sunLightShadows.value=H.state.sunShadow,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.sunShadowMatrix.value=H.state.sunShadowMatrix,Lt.sunShadowCascade.value=H.state.sunShadowCascade,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Fu(w.state.lightProbeGridArray),k.currentProgram=fe,k.uniformsList=null,fe}function Ip(T,N,W,k,H){let gt=kt.get(T),Ct=gt.currentProgram.id+","+k+","+H,xt=gt.programVariants.get(Ct);return xt===void 0?(xt=Rr(T,N,W),gt.programVariants.set(Ct,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=k,gt.toneMapping=H),xt}function Ou(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=fr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Bu(T,N){let W=kt.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Pp(T,N,W,k,H){N.isScene!==!0&&(N=se),qt.resetTextureUnits();let gt=N.fog,Ct=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,xt=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:pe.workingColorSpace,Tt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,zt=C.get(k.envMap||Ct,Tt),Xt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,fe=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,Ue=!!W.morphAttributes.color,Ae=gi;k.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ae=R.toneMapping);let Te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,tn=Te!==void 0?Te.length:0,It=kt.get(k),un=w.state.lights;if(ot===!0&&(At===!0||T!==K)){let Ee=T===K&&k.id===V;$.setState(k,T,Ee)}let _e=!1,ts=!1;k.version===It.__version?It.needsLights&&It.lightsStateVersion!==un.state.version||H.isBatchedMesh&&It.batching===!1||!H.isBatchedMesh&&It.batching===!0||H.isBatchedMesh&&It.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&It.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&It.instancing===!1||!H.isInstancedMesh&&It.instancing===!0||H.isSkinnedMesh&&It.skinning===!1||!H.isSkinnedMesh&&It.skinning===!0||H.isInstancedMesh&&It.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&It.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&It.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&It.instancingMorph===!1&&H.morphTexture!==null||It.envMap!==zt||k.fog===!0&&It.fog!==gt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==$.numPlanes||It.numIntersection!==$.numIntersection)||It.vertexAlphas!==Xt||It.vertexTangents!==fe||It.morphTargets!==Lt||It.morphNormals!==ae||It.morphColors!==Ue||It.morphTargetsCount!==tn||It.numLightProbeGrids!==Fu(w.state.lightProbeGridArray)?_e=!0:(It.outputColorSpace!==xt||It.toneMapping!==Ae)&&(ts=!0):(_e=!0,It.__version=k.version);let en=It.currentProgram;(_e===!0||ts===!0)&&(en=ts===!0?Ip(k,N,H,xt,Ae):Rr(k,N,H),F&&k.isNodeMaterial&&F.onUpdateProgram(k,en,It));let Ga=!1,Oi=!1,es=!1,me=en.getUniforms(),Ze=It.uniforms;if(ut.useProgram(en.program)&&(Ga=!0,Oi=!0,es=!0),k.id!==V&&(V=k.id,Oi=!0),Ga||K!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),me.setValue(U,"projectionMatrix",T.projectionMatrix),me.setValue(U,"viewMatrix",T.matrixWorldInverse);let Xe=me.map.cameraPosition;Xe!==void 0&&Xe.setValue(U,Jt.setFromMatrixPosition(T.matrixWorld)),be.logarithmicDepthBuffer&&me.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&me.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Oi=!0,es=!0)}if(It.needsLights&&(un.state.sunShadowMap.length>0&&me.setValue(U,"sunShadowMap",un.state.sunShadowMap,qt),un.state.directionalShadowMap.length>0&&me.setValue(U,"directionalShadowMap",un.state.directionalShadowMap,qt),un.state.spotShadowMap.length>0&&me.setValue(U,"spotShadowMap",un.state.spotShadowMap,qt),un.state.pointShadowMap.length>0&&me.setValue(U,"pointShadowMap",un.state.pointShadowMap,qt)),H.isSkinnedMesh){me.setOptional(U,H,"bindMatrix"),me.setOptional(U,H,"bindMatrixInverse");let Ee=H.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),me.setValue(U,"boneTexture",Ee.boneTexture,qt))}H.isBatchedMesh&&(me.setOptional(U,H,"batchingTexture"),me.setValue(U,"batchingTexture",H._matricesTexture,qt),me.setOptional(U,H,"batchingIdTexture"),me.setValue(U,"batchingIdTexture",H._indirectTexture,qt),me.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&me.setValue(U,"batchingColorTexture",H._colorsTexture,qt));let $n=W.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&I.update(H,W,en),(Oi||It.receiveShadow!==H.receiveShadow)&&(It.receiveShadow=H.receiveShadow,me.setValue(U,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Bv()),Oi){if(me.setValue(U,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Lp(Ze,es),gt&&k.fog===!0&&dt.refreshFogUniforms(Ze,gt),dt.refreshMaterialUniforms(Ze,k,st,Nt,w.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let Ee=v,Xe=0;for(let oi of w.state.lightProbeGridArray)oi.texture!==null&&(Ee.textures[Xe]=oi.texture,Ee.min[Xe]=oi.boundingBox.min,Ee.max[Xe]=oi.boundingBox.max,Ee.resolution[Xe]=oi.resolution,Ee.intensity[Xe]=oi.intensity,Xe++);for(let oi in Ee)Ee[oi].length=Xe;Ze.probesSH.value=Ee.textures,Ze.probesMin.value=Ee.min,Ze.probesMax.value=Ee.max,Ze.probesResolution.value=Ee.resolution,Ze.probesIntensity.value=Ee.intensity}fr.upload(U,Ou(It),Ze,qt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(fr.upload(U,Ou(It),Ze,qt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&me.setValue(U,"center",H.center),me.setValue(U,"modelViewMatrix",H.modelViewMatrix),me.setValue(U,"normalMatrix",H.normalMatrix),me.setValue(U,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let Ee=k.uniformsGroups;for(let Xe=0,oi=Ee.length;Xe<oi;Xe++){let ku=Ee[Xe];yt.update(ku,en),yt.bind(ku,en)}}return en}function Lp(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Dp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,N,W){let k=kt.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),kt.get(T.texture).__webglTexture=N,kt.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let W=kt.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,W=0){Q=T,X=N,B=W;let k=null,H=!1,gt=!1;if(T){let xt=kt.get(T);if(xt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,xt.__webglFramebuffer),lt.copy(T.viewport),St.copy(T.scissor),Ot=T.scissorTest,ut.viewport(lt),ut.scissor(St),ut.setScissorTest(Ot),V=-1;return}else if(xt.__webglFramebuffer===void 0)qt.setupRenderTarget(T);else if(xt.__hasExternalTextures)qt.rebindTextures(T,kt.get(T.texture).__webglTexture,kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(xt.__boundDepthTexture!==Xt){if(Xt!==null&&kt.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(gt=!0);let zt=kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?k=zt[N][W]:k=zt[N],H=!0):T.samples>0&&qt.useMultisampledRTT(T)===!1?k=kt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[W]:k=zt,lt.copy(T.viewport),St.copy(T.scissor),Ot=T.scissorTest}else lt.copy(Bt).multiplyScalar(st).round(),St.copy(Kt).multiplyScalar(st).round(),Ot=ue;if(W!==0&&(k=P),ut.bindFramebuffer(U.FRAMEBUFFER,k)&&ut.drawBuffers(T,k),ut.viewport(lt),ut.scissor(St),ut.setScissorTest(Ot),H){let xt=kt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,xt.__webglTexture,W)}else if(gt){let xt=N;for(let Tt=0;Tt<T.textures.length;Tt++){let zt=kt.get(T.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,zt.__webglTexture,W,xt)}}else if(T!==null&&W!==0){let xt=kt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,W)}V=-1};function zu(T){let N=kt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=be.textureFormatReadable(T.format),N.__typeReadable=be.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,W,k,H,gt,Ct,xt=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let zt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);try{let Xt=T.textures[xt],fe=Xt.format,Lt=Xt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let ae=zu(Xt);if(ae.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&W>=0&&W<=T.height-H&&U.readPixels(N,W,k,H,ct.convert(fe),ct.convert(Lt),gt)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,k,H,gt,Ct,xt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(N>=0&&N<=T.width-k&&W>=0&&W<=T.height-H){let zt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Tt);let Xt=T.textures[xt],fe=Xt.format,Lt=Xt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let ae=zu(Xt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ue),U.bufferData(U.PIXEL_PACK_BUFFER,gt.byteLength,U.STREAM_READ),U.readPixels(N,W,k,H,ct.convert(fe),ct.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,zt);let Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await of(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ue),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,gt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ue),U.deleteSync(Ae),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){let k=Math.pow(2,-W),H=Math.floor(T.image.width*k),gt=Math.floor(T.image.height*k),Ct=N!==null?N.x:0,xt=N!==null?N.y:0;qt.setTexture2D(T,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Ct,xt,H,gt),ut.unbindTexture()},this.copyTextureToTexture=function(T,N,W=null,k=null,H=0,gt=0){let Ct,xt,Tt,zt,Xt,fe,Lt,ae,Ue,Ae=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(W!==null)Ct=W.max.x-W.min.x,xt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,zt=W.min.x,Xt=W.min.y,fe=W.isBox3?W.min.z:0;else{let me=Math.pow(2,-H);Ct=Math.floor(T.width*me),xt=Math.floor(T.height*me),T.isDataArrayTexture?Tt=Ae.depth:T.isData3DTexture?Tt=Math.floor(Ae.depth*me):Tt=1,zt=0,Xt=0,fe=0}k!==null?(Lt=k.x,ae=k.y,Ue=k.z):(Lt=0,ae=0,Ue=0);let Te=ct.convert(N.format),tn=ct.convert(N.type),It;N.isData3DTexture?(qt.setTexture3D(N,0),It=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),It=U.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),It=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let un=ut.getParameter(U.UNPACK_ROW_LENGTH),_e=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),ts=ut.getParameter(U.UNPACK_SKIP_PIXELS),en=ut.getParameter(U.UNPACK_SKIP_ROWS),Ga=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,fe);let Oi=T.isDataArrayTexture||T.isData3DTexture,es=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let me=kt.get(T),Ze=kt.get(N),$n=kt.get(me.__renderTarget),Ee=kt.get(Ze.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,$n.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Xe=0;Xe<Tt;Xe++)Oi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(T).__webglTexture,H,fe+Xe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,gt,Ue+Xe)),U.blitFramebuffer(zt,Xt,zt+Ct,Xt+xt,Lt,ae,Lt+Ct,ae+xt,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||kt.has(T)){let me=kt.get(T),Ze=kt.get(N);ut.bindFramebuffer(U.READ_FRAMEBUFFER,O),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let $n=0;$n<Tt;$n++)Oi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.__webglTexture,H,fe+$n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,H),es?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.__webglTexture,gt,Ue+$n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ze.__webglTexture,gt),H!==0?U.blitFramebuffer(zt,Xt,zt+Ct,Xt+xt,Lt,ae,Lt+Ct,ae+xt,U.COLOR_BUFFER_BIT,U.NEAREST):es?U.copyTexSubImage3D(It,gt,Lt,ae,Ue+$n,zt,Xt,Ct,xt):U.copyTexSubImage2D(It,gt,Lt,ae,zt,Xt,Ct,xt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else es?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(It,gt,Lt,ae,Ue,Ct,xt,Tt,Te,tn,Ae.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(It,gt,Lt,ae,Ue,Ae.width,Ae.height,Tt,Te,Ae.data):U.texSubImage3D(It,gt,Lt,ae,Ue,Ct,xt,Tt,Te,tn,Ae):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,gt,Lt,ae,Ct,xt,Te,tn,Ae.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,gt,Lt,ae,Ae.width,Ae.height,Te,Ae.data):U.texSubImage2D(U.TEXTURE_2D,gt,Lt,ae,Ct,xt,Te,tn,Ae);ut.pixelStorei(U.UNPACK_ROW_LENGTH,un),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,ts),ut.pixelStorei(U.UNPACK_SKIP_ROWS,en),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,Ga),gt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(It),ut.unbindTexture()},this.initRenderTarget=function(T){kt.get(T).__webglFramebuffer===void 0&&qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qt.setTextureCube(T,0):T.isData3DTexture?qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qt.setTexture2DArray(T,0):qt.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){X=0,B=0,Q=null,ut.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Ca=Math.PI*2,te=(i,t,e)=>i<t?t:i>e?e:i,Me=(i,t,e)=>i+(t-i)*e,ve=(i,t,e)=>{let n=te((e-i)/(t-i),0,1);return n*n*(3-2*n)},vn=i=>{for(;i>Math.PI;)i-=Ca;for(;i<-Math.PI;)i+=Ca;return i},cn=(i,t,e,n)=>Me(i,t,1-Math.exp(-e*n)),Un=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ic=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Hn=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Me(Me(ic(e,n),ic(e+1,n),a),Me(ic(e,n+1),ic(e+1,n+1),a),o)*2-1},Jh=(i,t)=>Hn(i,t)*.6+Hn(i*2.1+9,t*2.1)*.28+Hn(i*4.3,t*4.3+5)*.12;var zv=8,kv={car:[2,4.5],lamp:[.22],palm:[.34],house:0,rock:1,camel:[.95],acacia:[.34],tent:[3.2,3],well:[1],booth:[1.5,1.5],pump:[1,2.4],tank:[1.3],wall:0,pillar:[.3],stand:[.6],tower:[1.1],post:[.12]};function Ia(i){let t={strays:[],chains:[],solids:[],smash:[],decor:[],says:[],soft:()=>0,...i};return t.put=(e,n,s,r=0,a={})=>{t.decor.push({type:e,x:n,z:s,a:r,...a});let o=kv[e];o!==void 0&&(e==="rock"?t.solids.push({x:n,z:s,r:a.s*.86}):e==="house"||e==="wall"?t.solids.push({x:n,z:s,w:a.w,d:a.d,a:r}):o.length===1?t.solids.push({x:n,z:s,r:o[0]}):t.solids.push({x:n,z:s,w:o[0],d:o[1],a:r}))},t.stray=(e,n,s=0,r={})=>t.strays.push({x:e,z:n,a:s,kind:"cart",color:t.strays.length*5%zv,...r}),t.junk=(e,n,s,r=0)=>t.smash.push({type:e,x:n,z:s,a:r}),t.say=(e,n,s,r)=>t.says.push({x:e,z:n,r:s,id:r}),t}function Gv(){let i=Un(7),t=Ia({id:"carpark",name:"Sea Market",day:"Tuesday night",km:950,kmEnd:949,start:{x:0,z:-25,a:0},size:[100,130,0,14],h:()=>0,need:5,exitZ:60});t.lim=(n,s)=>s>34?Math.abs(n)>11?[-Math.sign(n),0,Math.abs(n)-11]:null:n>39?[-1,0,n-39]:n<-39?[1,0,-39-n]:s<-31?[0,1,-31-s]:s>33&&Math.abs(n)>4.6?[0,-1,s-33]:null;let e=[[.4,-17],[-10,-18.6],[12,-18.4],[-25,-5],[21.4,-4.4],[23,-4.4],[8.6,9],[28,23],[-14,24],[-34,12],[35,-14]];for(let[n,s]of e)t.stray(n,s,i()*6);for(let n of[-12,2,16])for(let s=0;s<20;s++){let r=-30.4+s*3.2;Math.abs(r)<3.4||e.some(a=>Math.hypot(a[0]-r,a[1]-n)<3.4)||i()<.5&&t.put("car",r,n+(i()-.5)*.5,i()<.5?0:Math.PI,{c:Math.floor(i()*7),v:Math.floor(i()*3)})}for(let n of[-17,17])for(let s of[-5,9.5,25])t.put("lamp",n,s);for(let n=0;n<7;n++)for(let s of[-1,1])t.put("palm",s*37,-26+n*9.4,i()*6);t.decor.push({type:"market",x:0,z:-34},{type:"bay",x:22,z:-4.4},{type:"line",x:0,z:30.6}),t.put("booth",7.6,33.6),t.decor.push({type:"kmsign",x:-8.6,z:48,a:0,km:950}),t.gate={type:"arm",x:0,z:33.4,w:4.6};for(let[n,s]of[[-3,40],[3.4,43],[-1.6,47],[5,27],[-5.4,27.6]])t.junk("cone",n,s);for(let[n,s]of[[-6,-20],[-7,-20.6],[-6.4,-21.4],[16.6,-24],[17.6,-24.4],[30,6],[-29.6,24]])t.junk("box",n,s,i()*3);for(let[n,s]of[[33,28],[-36,-20]])t.junk("bin",n,s);return t.say(0,-12,6,"sideways"),t.say(0,24,9,"arm"),t}function Vv(){let i=Un(21),t=a=>24*Math.sin(a/66)+9*Math.sin(a/29+1)-7.6,e=(a,o,l,c)=>l*Math.exp(-(((a-o)/c)**2)),n=(a,o,l,c)=>a<o||a>o+c+1.2?0:a<o+c?l*((a-o)/c)**1.5:l*(1-(a-o-c)/1.2),s=Ia({id:"road",name:"The road out",day:"Wednesday, before sunrise",km:948,kmEnd:902,start:{x:t(0),z:0,a:0},size:[150,480,0,215],cx:t,need:18,exitZ:424,chase:!0});s.h=(a,o)=>{let l=Math.abs(a-t(o)),c=1-ve(6.5,9,l);return-.056*o+1.1*Math.sin(o/21)+c*(e(o,52,.36,.8)+e(o,118,.4,.8)+e(o,262,.42,.8)+n(o,164,1.7,9)+n(o,306,2.2,11))+ve(8,26,l)*(1.4+1.1*Hn(a*.09,o*.09))+ve(24,38,l)*9},s.lim=(a,o)=>{let l=a-t(o);return Math.abs(l)>24?[-Math.sign(l),0,Math.abs(l)-24]:o<-6?[0,1,-6-o]:null};let r=(a,o)=>[t(a)+o,a];for(let a=14;a<420;a+=27)s.put("lamp",...r(a,(a/27|0)%2?7.8:-7.8));for(let[a,o]of[[22,2.4],[44,-3],[70,-10.5],[84,3],[104,10.6],[136,-2],[150,4.4],[188,-3.4],[206,2],[248,-10.8],[276,3.6],[332,11.4],[344,-12],[356,12.6],[368,-10.6],[378,13],[384,-13.4]])s.stray(...r(a,o),i()*6);for(let[a,o,l,c]of[[36,5.4,1,0],[62,-5.3,4,1],[96,-5.4,2,2],[128,5.4,6,0],[146,-5.5,0,1],[222,5.3,3,1],[292,-5.4,5,0],[340,5.4,1,2],[366,5.5,2,0]])s.put("car",...r(a,o),0,{c:l,v:c});for(let a=24;a<392;a+=19)for(let o of[-1,1])o>0&&a>205&&a<262||(i()<.74?s.put("house",t(a)+o*(18.4+i()*2.6),a,0,{w:9+i()*3,d:10+i()*5,t:4.4+Math.floor(i()*2)*3,c:Math.floor(i()*4)}):s.put("palm",t(a)+o*14,a,i()*6));s.decor.push({type:"station",x:t(232)+17,z:232});for(let a of[226,238])s.put("pump",t(232)+15,a);s.chains.push({x:t(234)+9.4,z:219,a:0,n:8});for(let a of[52,118,262])s.decor.push({type:"hump",x:t(a),z:a});s.gate={type:"works",x:t(400),z:400,w:25,half:8.6};for(let a of[30,78,110,200,284,322,352])for(let o=0;o<4;o++)s.junk(i()<.5?"cone":i()<.6?"box":"bin",t(a)+(i()-.5)*11,a+(i()-.5)*5,i()*3);return s.decor.push({type:"kmsign",x:t(330)-9.4,z:330,km:914}),s.say(t(26),26,9,"chase"),s.say(t(200)+4,204,11,"chain"),s.say(t(372),372,14,"works"),s}function Hv(){let i=Un(5),t=n=>74+11*Math.sin(n/24),e=Ia({id:"valley",name:"The dry river",day:"Thursday",km:610,kmEnd:571,start:{x:6,z:-72,a:0},size:[190,250,0,24],need:40,exitZ:126});e.wadi=t,e.h=(n,s)=>{let r=Math.abs(s-40-11*Math.sin(n/24)),a=1-ve(7,15,r);return(2.4*Jh(n/34,s/34)+1.1)*(1-a)-2.6*a+ve(66,118,s)*9+ve(74,92,Math.abs(n))*13+ve(-78,-96,s)*12+ve(62,112,s)*1.6*Math.max(0,Math.sin(n/9+s/16))},e.lim=(n,s)=>Math.abs(n)>78?[-Math.sign(n),0,Math.abs(n)-78]:s<-80?[0,1,-80-s]:s>118&&Math.abs(n)>9?[-Math.sign(n),0,Math.abs(n)-9]:null,e.soft=(n,s)=>ve(66,74,s)*(1-ve(108,113,s));for(let[n,s,r]of[[2,-58],[-22,-52,{by:"tent"}],[30,-46],[-48,-30,{by:"camel"}],[54,-22,{by:"camel"}],[-8,-20],[18,-4],[-62,8],[66,14],[-30,4,{by:"well"}],[40,60]])e.stray(n,s,i()*6,{kind:(r?.by==="camel","cart")});e.stray(-56,60,1.2,{kind:"barrow",wake:4.2}),e.put("tent",-27,-55,.5),e.put("well",-33,3),e.put("house",-64,66,.2,{w:8,d:7,t:3.6,c:1}),e.put("camel",-50.4,-31.6,.7),e.put("camel",56,-24.6,2.6),e.put("camel",60,-18,1.2,{s:.72}),e.put("camel",-40,-36,2.4);for(let[n,s]of[[-14,-40],[24,-30],[44,-4],[-44,-12],[8,12],[-70,30],[60,40],[20,62],[-24,62]])e.put("acacia",n,s,i()*6,{s:.9+i()*.5});for(let n=0;n<26;n++){let s=(i()-.5)*150,r=-70+i()*180;Math.abs(s)<7&&r<-40||Math.abs(s-14)<14&&Math.abs(r-40)<12||e.strays.some(a=>Math.hypot(a.x-s,a.z-r)<4)||Math.abs(s)<10&&r>100||e.put("rock",s,r,i()*6,{s:.6+i()*1.5})}e.dam={x:14,z:40+11*Math.sin(14/24),n:26,knots:[[8.5,0],[14,0],[19.5,0]].map(([n])=>({x:n,z:40+11*Math.sin(n/24)-3.4}))},e.gate={type:"rocks",x:0,z:116,w:9.4};for(let[n,s]of[[-20,-50],[-19,-51.4],[-60,58],[-61.4,58.6],[-36,6]])e.junk("box",n,s,i()*3);return e.decor.push({type:"kmsign",x:12,z:-64,km:610}),e.say(14,30,12,"dam"),e.say(0,64,13,"soft"),e.say(-50,54,12,"barrow"),e.say(0,104,10,"rocks"),e}function Wv(){let i=Un(11),t=r=>32*Math.sin(r*.0205)*ve(0,90,r)*(1-ve(380,450,r)),e=476,n=r=>122-66*(te(r,-20,460)/460)-1.4*Math.sin(r/27),s=Ia({id:"mountain",name:"The mountain road",day:"Friday, sunset",km:60,kmEnd:0,start:{x:0,z:0,a:0},size:[250,960,0,430],cx:t,lip:e,need:100,exitZ:776,sea:!0});s.h=(r,a)=>{let o=17*(1-ve(e+18,770,a))+.9*ve(700,640,a)*Hn(r*.06,a*.06)+.55-ve(786,850,a)*7;if(a>e+16)return o;let l=r-t(a),c=n(a)+4.4*ve(452,e,a)**1.6+ve(9,26,l)*30*(1+.3*Hn(r*.07,a*.05))-ve(9,30,-l)*46+(Math.abs(l)>9?Hn(r*.13,a*.13)*2:0);return a<e?c:Me(c,o,ve(e,e+16,a))},s.lim=(r,a)=>{if(a>e-1)return Math.abs(r)>74?[-Math.sign(r),0,Math.abs(r)-74]:null;let o=r-t(a);return Math.abs(o)>7.4?[-Math.sign(o),0,Math.abs(o)-7.4]:a<-5?[0,1,-5-a]:null},s.stray(t(30)+4,30,.4,{kind:"parasol",wake:9});for(let r=0;r<68;r++){let a=58+r*5.4,o=r%2?1:-1;s.stray(t(a)+o*6.3,a,o>0?-.5:.5,{wake:11,kind:r%9===4?"old":"cart"})}s.gate={type:"closed",x:t(440),z:440,w:7.8},s.decor.push({type:"kmsign",x:t(16)-6.6,z:16,km:60},{type:"juice",x:t(30)+7.4,z:31});for(let r=2;r<e-4;r+=3)for(let a of[-1,1])s.decor.push({type:"rail",x:t(r)+a*8,z:r,a:Math.atan2(t(r+1)-t(r-1),2),pitch:Math.atan((s.h(t(r+1.5),r+1.5)-s.h(t(r-1.5),r-1.5))/3)});for(let r=0;r<46;r++){let a=(i()-.5)*230,o=520+i()*175,l=i();Math.abs(a)<5||(l<.38?s.put("acacia",a,o,i()*6,{s:.9+i()}):l<.66?s.put("rock",a,o,i()*6,{s:1+i()*2.6}):l<.8&&Math.abs(a)>24?s.put("house",a,o,i()*3,{w:9,d:11,t:4.4,c:Math.floor(i()*4)}):l<.9&&s.put("camel",a,o,i()*6))}for(let r=0;r<26;r++){let a=-118+r*9.4+i()*4;Math.abs(a)>13&&s.put("palm",a,742+i()*14,i()*6)}for(let[r,a]of[[-24,772],[-38,769],[28,771],[44,774],[61,770],[-57,773]])s.decor.push({type:"shade",x:r,z:a});return s.says.push({x:t(24),z:24,r:10,id:"parasol"},{x:t(80),z:80,r:10,id:"word"},{x:0,z:700,r:90,id:"land"}),s}var Qf=[Gv,Vv,Hv,Wv];function jf(){let i=Un(3),t=Ia({id:"camp",name:"Night",start:{x:0,z:0,a:0},size:[150,150,0,0],need:0,exitZ:1e9});t.h=(e,n)=>ve(11,46,Math.hypot(e,n))*(5.5+5*Jh(e/26,n/26)),t.lim=()=>null;for(let e=0;e<9;e++){let n=e*.7+i()*.4,s=15+i()*9;t.put("rock",Math.cos(n)*s,Math.sin(n)*s,n,{s:.5+i()*1.3})}return t.put("acacia",-13,9,1,{s:1.2}),t.put("acacia",17,13,3,{s:1}),t.gate={type:"none",x:0,z:1e9,w:1},t}var Fn=.42,sc=.62,xr=.1,tp=1400,$h=16,Pa=class{constructor(t,e={}){let n=this.p=t,s=t.start;this.x=s.x,this.z=s.z,this.a=this.va=s.a,this.y=n.h(s.x,s.z),this.v=0,this.vy=0,this.air=!1,this.airT=0,this.t=0,this.slope=0,this.train=[...e.train||[]],this.snip=!!e.snip,this.joins=[],this.ev=[],this.out=!1,this.gate={...n.gate,need:n.need,broken:!1,no:0,tries:0},this.kick=0,this.have=this.max(),this.stuck=0,this.bumpT=0,this.bogT=0,this.strays=n.strays.map(r=>({...r,on:!0,wait:0,y:n.h(r.x,r.z)})),this.chains=n.chains.map(r=>{let a=Array.from({length:r.n},(o,l)=>({x:r.x+Math.sin(r.a)*l*Fn,z:r.z+Math.cos(r.a)*l*Fn,a:r.a,color:3,kind:"cart"}));return{...r,row:a,cx:r.x+Math.sin(r.a)*r.n*Fn/2,cz:r.z+Math.cos(r.a)*r.n*Fn/2,cut:0,done:!1}}),this.dam=n.dam&&{...n.dam,knots:n.dam.knots.map(r=>({...r,cut:0,done:!1})),done:!1,row:Array.from({length:n.dam.n},(r,a)=>{let o=a/(n.dam.n-1)-.5,l=n.dam.x+o*15,c=40+11*Math.sin(l/24)+(a*7%5-2)*.55;return{x:l,z:c,y:n.h(l,c)+a*3%4*.28-.12,a:a*2.4,r:(a*5%7-3)*.2,kind:"old",color:a%8}})},this.smash=n.smash.map(r=>({...r,hit:!1})),this.says=n.says.map(r=>({...r})),this.col=n.chase?{on:!1,d:24,v:0,have:0,cool:0,full:!1}:null,this.tr=[],this.s0=0,this.dist=0;for(let r=tp-1;r>=0;r--){let a=s.x-Math.sin(s.a)*r*xr,o=s.z-Math.cos(s.a)*r*xr;this.tr.push([a,n.h(a,o),o,s.a])}this.lx=this.x,this.lz=this.z,this.ly=this.y,this.acc=0}get n(){return this.train.length}has(t){return this.train.some(e=>e.kind===t)}max(){return Math.min(6,1+Math.floor(this.train.length/10))}at(t,e){let n=this.tr,s=n.length-1-(t-this.acc)/xr,r=te(Math.floor(s),0,n.length-2),a=te(s-r,0,1),o=n[r],l=n[r+1];e.x=Me(o[0],l[0],a),e.y=Me(o[1],l[1],a),e.z=Me(o[2],l[2],a),e.a=o[3]+vn(l[3]-o[3])*a;let c=n[Math.max(0,r-4)];return e.pitch=Math.atan2(l[1]-c[1],Math.hypot(l[0]-c[0],l[2]-c[2])||.001),e}slot(t,e){return this.at(sc+t*Fn,e)}late(t){let e=0;for(let n of this.strays.filter(s=>s.on).sort((s,r)=>r.z-s.z))e<t&&Math.hypot(n.x-this.x,n.z-this.z)<70&&(n.on=!1,this.take(n,e++*.12),this.joins.at(-1).dur=1.2);for(;e<t;e++){let n=this.x+(e*7%5-2)*1.6,s=this.z-26-e*1.4;this.take({x:n,z:s,a:0,kind:"cart",color:e%8},e*.12),this.joins.at(-1).dur=1.7}this.ev.push(["late",t])}take(t,e=0){this.joins.push({item:{kind:t.kind,color:t.color,w:0},x:t.x,y:t.y??this.p.h(t.x,t.z),z:t.z,a:t.a,r:t.r||0,t:-e,dur:.5})}tick(t,e){let n=this.p,s=this.train.length,r=n.h;this.t+=t,this.bumpT-=t,this.gate.no-=t;let a=te(e.turn||0,-1,1),o=te(e.go||0,-1,1),l=this.max();this.have=Math.min(l,this.have+t/2.3),e.push&&this.have>=1&&this.kick<.1&&(this.have--,this.kick=.42,this.ev.push(["push"])),this.kick=Math.max(0,this.kick-t);let c=Math.max(0,this.v);this.a-=a*Me(2.75,1.3,te(c/16,0,1))*(this.air?.6:1)*t,this.a+=.27*Math.exp(-s/2)*te(c/3,0,1)*t;let h=Math.sin(this.a),f=Math.cos(this.a),p=this.slope=(r(this.x+h*.7,this.z+f*.7)-r(this.x-h*.7,this.z-f*.7))/1.4,d=-.005*c*c,u=n.soft(this.x,this.z)*(this.has("barrow")?0:1);if(!this.air){let E=6.4+3.8*(1-Math.exp(-s/16));o>0&&(d+=6.4*o*te(1-c/E,0,1)*(1-.7*u)),o<0&&(d-=9*-o),d-=p*6.4+(c>.05?(.3+c*.055+(o>0?0:.35))/(1+s*.01):0)+c*5.5*u,u>.5&&o>0&&(this.bogT+=t,this.bogT>.8&&(this.bogT=-6,this.ev.push(["bog"])))}this.kick>0&&(d+=(this.air?6:13.5)*(1-.6*u)),this.v=te(this.v+d*t,0,25),this.air&&this.has("parasol")&&this.vy<0&&(this.v=cn(this.v,15.5,.5,t)),this.va+=vn(this.a-this.va)*Math.min(1,(this.air?1.6:Me(10,4.4,te(c/16,0,1)))*t);let _=this.x+Math.sin(this.va)*this.v*t,m=this.z+Math.cos(this.va)*this.v*t,g=(E,R,D)=>{_+=E*D,m+=R*D;let F=Math.sin(this.va),P=Math.cos(this.va),O=F*E+P*R;if(O<0){let G=-O*this.v;G>2.4&&this.bumpT<0&&(this.bumpT=.3,this.ev.push(["bump",G,_,m]));let X=F-E*O,B=P-R*O,Q=Math.hypot(X,B),V=Q>.08?Math.atan2(X,B):Math.atan2(R,-E);this.v*=1-.7*-O*Math.min(1,t*22),this.va+=vn(V-this.va)*Math.min(1,t*14),this.a+=vn(V-this.a)*Math.min(1,t*5.5)}},S=n.lim(_,m);if(S&&!(this.air&&n.sea)&&g(...S),!this.air||this.y<r(_,m)+1.4)for(let E of n.solids){let R=_-E.x,D=m-E.z;if(E.r){let F=Math.hypot(R,D),P=E.r+.42;F<P&&F>1e-4&&g(R/F,D/F,P-F)}else{if(Math.abs(R)+Math.abs(D)>E.w+E.d)continue;let F=Math.cos(E.a),P=Math.sin(E.a),O=R*F-D*P,G=R*P+D*F,X=E.w/2+.4-Math.abs(O),B=E.d/2+.4-Math.abs(G);if(X>0&&B>0){let Q=X<B?Math.sign(O):0,V=X<B?0:Math.sign(G);g(Q*F+V*P,-Q*P+V*F,Math.min(X,B))}}}let M=this.gate;if(!M.broken&&Math.abs(_-M.x)<M.w&&this.z<=M.z-.5&&m>M.z-.9)if(s+1>=M.need&&this.v>.5)M.broken=!0,this.v=Math.max(this.v*.92,7),this.ev.push(["gate",M.type]);else{if(m=Math.min(m,M.z-.95),M.no<0){let E=M.need-s-1-this.joins.length;this.ev.push(["deny",Math.max(1,E),this.v]),M.no=1.2,++M.tries>1&&E>0&&this.late(E)}this.v*=-0,this.a+=.02}let v=r(_,m);if(this.air)this.airT+=t,this.vy-=$h*t,this.has("parasol")&&this.airT>.25&&(this.vy=Math.max(this.vy,o<0?-2:-3.5)),this.y+=this.vy*t,this.y<=v&&(this.ev.push(["land",-this.vy,this.airT]),this.air=!1,this.y=v,this.vy=te(this.vy,-3,0));else{let E=this.y+this.vy*t-$h*t*t/2;this.v>5&&E>v+.03?(this.air=!0,this.airT=0,this.y=E,this.vy-=$h*t):(this.vy=te((v-this.y)/t,-14,9),this.y=v)}this.x=_,this.z=m;let A=Math.hypot(_-this.lx,m-this.lz,(this.y-this.ly)*.6);for(;A>=xr;){let E=xr/A;this.lx=Me(this.lx,_,E),this.lz=Me(this.lz,m,E),this.ly=Me(this.ly,this.y,E),this.tr.push([this.lx,this.ly,this.lz,this.a]),this.tr.length>tp&&this.tr.shift(),this.dist+=xr,A=Math.hypot(_-this.lx,m-this.lz,(this.y-this.ly)*.6)}this.acc=A;for(let E of this.strays)if(E.on){let R=E.wake||3.1;Math.abs(E.x-_)<R&&Math.hypot(E.x-_,E.z-m)<R&&(E.on=!1,this.take(E),this.ev.push(["wake",E]))}let w=(E,R,D,F,P)=>{if(E.done||Math.hypot(R-_,D-m)>F){E.done||(E.cut=0);return}if(!this.snip){E.cut||this.ev.push(["band"]),E.cut=.001;return}E.cut===0&&this.ev.push(["snip",R,D]),E.cut+=t,E.cut>.5&&(E.done=!0,P())};for(let E of this.chains)w(E,E.cx,E.cz,4.4,()=>{E.row.forEach((R,D)=>this.take(R,D*.075)),this.ev.push(["freed",E.n,E.cx,E.cz])});if(this.dam&&!this.dam.done){for(let E of this.dam.knots)w(E,E.x,E.z,3.6,()=>this.ev.push(["knot",this.dam.knots.filter(R=>!R.done).length,E.x,E.z]));this.dam.knots.every(E=>E.done)&&(this.dam.done=!0,this.dam.row.forEach((E,R)=>this.take(E,.35+R*.05)),this.ev.push(["dam",this.dam.n]))}let x=0;for(let E of this.joins)E.t+=t,E.t>=E.dur&&(this.train.push(E.item),x++,this.ev.push(["clack",this.train.length,E.item]));x&&(this.joins=this.joins.filter(E=>E.t<E.dur));for(let E of this.smash)!E.hit&&this.v>1.4&&Math.abs(E.x-_)<1.1&&Math.hypot(E.x-_,E.z-m)<.95&&this.y<r(E.x,E.z)+1&&(E.hit=!0,this.v*=.985,this.ev.push(["smash",E,this.v,this.a]));let y=this.col;if(y&&!this.out&&(!y.on&&this.t>3&&m>14&&(y.on=!0,this.ev.push(["chase"])),y.on&&(y.v=cn(y.v,y.full?0:y.d>30?11.5:y.d>12?8.9:8.35,1.4,t),y.d+=(this.v-y.v)*t,y.cool-=t,y.d<.9&&(y.d=.9,y.cool<0&&this.train.length>1)))){let E=this.train.pop();y.have++,y.cool=1.25,y.d+=Fn,this.ev.push(["void",E,y.have]),y.have>=4&&(y.full=!0,this.ev.push(["full"]))}for(let E of this.says)!E.done&&Math.hypot(E.x-_,E.z-m)<E.r&&(E.done=!0,this.ev.push(["say",E.id]));!this.out&&this.gate.broken&&m>n.exitZ&&(this.out=!0,this.ev.push(["out"]))}};function ep(i,t){let e=i.p,n=i.gate.need-1+(t.extra||0),s=[],r=e.cx?1:0;for(let u of i.strays)u.on&&!(u.kind==="barrow"&&!1)&&s.push([u.x,u.z,u.kind]);if(i.snip){for(let u of i.chains)u.done||s.push([u.cx,u.cz,"chain"]);if(i.dam&&!i.dam.done)for(let u of i.dam.knots)u.done||s.push([u.x,u.z,"knot"])}let a,o,l=i.p.id==="valley"&&!i.has("barrow")&&!i.joins.some(u=>u.item.kind==="barrow"),c=i.n+i.joins.length,f=s.filter(u=>r?u[1]>i.z+1&&u[1]<i.z+42&&u[1]<i.gate.z-2&&Math.abs(u[0]-e.cx(u[1]))<(t.wide??14):u[1]<i.gate.z-8&&(u[2]==="barrow"||u[1]<66||i.has("barrow"))).map(u=>{let _=u[0]-i.x,m=u[1]-i.z,g=Math.hypot(_,m);return[g+Math.abs(vn(Math.atan2(_,m)-i.a))*(g<7?9:3),u]}).sort((u,_)=>u[0]-_[0])[0];!i.gate.broken&&(c<n||l||r&&f&&f[0]<16)&&f?(a=f[1][0],o=f[1][1]):r&&i.z<(e.lip??i.gate.z)?(o=i.z+9+i.v*.5,a=e.cx(Math.min(o,e.lip??1e9))):(o=i.gate.broken?i.z+14:i.gate.z+2,a=i.gate.broken?0+(e.cx?i.x*.9:0):i.gate.x,!i.gate.broken&&i.gate.z-i.z<14&&Math.abs(i.x-a)>3&&(o=i.gate.z-14));let p=Math.atan2(a-i.x,o-i.z);for(let u of e.solids){let _=u.x-i.x,m=u.z-i.z,g=Math.hypot(_,m),S=(u.r||Math.max(u.w,u.d)*.6)+1;if(g>S+5||g>Math.hypot(a-i.x,o-i.z)+1)continue;let M=vn(Math.atan2(_,m)-p),v=Math.asin(te(S/Math.max(g,S),0,1));Math.abs(M)<v&&(p-=(M>=0?1:-1)*(v-Math.abs(M)))}let d=vn(p-i.a);return t.stuck=i.v<.4?(t.stuck||0)+1/60:0,t.stuck>1.2&&(t.back=.9,t.stuck=0),t.back>0?(t.back-=1/60,{turn:1,go:.5}):{turn:te(-d*2.4,-1,1),go:Math.abs(d)>1.5&&i.v>3?-.6:1,push:Math.abs(d)<.25&&i.have>(t.keep??1.2)&&Math.random()<(t.push??.02)}}var pu={};Up(pu,{DEBRIS:()=>oc,HANDLES:()=>jh,JUNK:()=>fu,acacia:()=>cu,ball:()=>Ke,bar:()=>Vt,barrow:()=>tu,booth:()=>Zv,box:()=>at,camel:()=>qv,canopy:()=>nu,car:()=>ru,cart:()=>Qh,crab:()=>iu,cyl:()=>Ce,glow:()=>ou,house:()=>hu,lamp:()=>au,market:()=>Kv,merge:()=>ee,palm:()=>lu,parasol:()=>eu,part:()=>Je,post:()=>uu,pump:()=>jv,rail:()=>ty,rock:()=>ac,shade:()=>ey,stand:()=>du,station:()=>Qv,tent:()=>Jv,tractor:()=>su,well:()=>$v});function ip(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ie;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],p=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let u=0;u<d.count;++u)f.push(d.getX(u)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=np(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][p]);let u=np(d);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(u)}}}return l}function np(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?_n:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new He(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,d=h.count;p<d;p++)for(let u=0;u<e;u++){let _=h.getComponent(p,u);o.setComponent(p+f,u,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Xv=new Float64Array(1),MS=new Int32Array(Xv.buffer);var rc=new Rt,rp=new he,si=(i,t,e)=>new L(i,t,e),ap=new Sn;function Kh(i,t){let e=i.attributes.position.count,n=new Float32Array(e*3);rc.set(t);for(let s=0;s<e;s++)n[s*3]=rc.r,n[s*3+1]=rc.g,n[s*3+2]=rc.b;return i.setAttribute("color",new He(n,3)),i}function Je(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1,c=l,h=l){let f=i.index?i.toNonIndexed():i;return f.deleteAttribute("uv"),f.applyMatrix4(rp.compose(si(e,n,s),ap.setFromEuler(new In(r,a,o)),si(l,c,h))),Kh(f,t)}var at=(i,t,e,n,...s)=>Je(new Pn(i,t,e),n,...s),Ce=(i,t,e,n,s,...r)=>Je(new Gn(i,t,e,n),s,...r),Ke=(i,t,e,n,s,r=1,a=1,o=1,l=1,c=0,h=0,f=0)=>Je(new ar(i,l),t,e,n,s,c,h,f,r,a,o),ee=i=>ip(i.flat(9)),Vt=(i,t,e,n)=>{let s=si(...i),r=si(...t),a=r.clone().sub(s),o=new Pn(e,e,a.length()).toNonIndexed();return o.deleteAttribute("uv"),o.applyMatrix4(rp.compose(s.add(r).multiplyScalar(.5),ap.setFromUnitVectors(si(0,0,1),a.normalize()),si(1,1,1))),Kh(o,n)},La=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Qh(i="#dfe6ea"){let e=[],n=[],s=[-.45,.5],r=a=>[La([.27,.46,s[0]],[.2,.55,s[1]],a),La([.29,.97,s[0]],[.215,.93,s[1]],a)];for(let a of[-1,1]){let o=l=>[l[0]*a,l[1],l[2]];for(let l=0;l<=10;l++){let[c,h]=r(l/10);e.push(Vt(o(c),o(h),.0135,i))}for(let l of[0,.3,.62])e.push(Vt(o(La(r(0)[0],r(0)[1],l)),o(La(r(1)[0],r(1)[1],l)),.0135,i));e.push(Vt(o(r(0)[1]),o(r(1)[1]),.024,i)),e.push(Vt(o([.24,.17,-.44]),o([.17,.17,.48]),.026,i),Vt(o([.24,.17,-.44]),o([.27,1,-.52]),.026,i),Vt(o([.24,.3,-.44]),o([.19,.5,.1]),.02,i))}for(let a of[0,1]){let[o,l]=r(a),c=6;for(let h=1;h<c;h++){let f=1-2*h/c;e.push(Vt([o[0]*f,o[1],o[2]],[l[0]*f,l[1],l[2]],.0135,i))}for(let h of a?[0,.33,.66,1]:[0,.5,1]){let f=La(o,l,h);e.push(Vt([-f[0],f[1],f[2]],[f[0],f[1],f[2]],h===1?.024:.0135,i))}}for(let a=1;a<6;a++){let o=1-2*a/6;e.push(Vt([.27*o,.46,s[0]],[.2*o,.55,s[1]],.0135,i))}for(let a=1;a<4;a++){let o=r(a/4)[0];e.push(Vt([-o[0],o[1],o[2]],[o[0],o[1],o[2]],.0135,i))}e.push(Vt([-.24,.17,-.44],[.24,.17,-.44],.026,i),Vt([-.17,.17,.48],[.17,.17,.48],.026,i));for(let[a,o]of[[.24,-.42],[-.24,-.42],[.17,.44],[-.17,.44]])e.push(Ce(.066,.066,.04,9,"#23262b",a,.066,o,0,0,Math.PI/2),at(.05,.07,.05,"#6d757c",a,.145,o));return n.push(Je(new Gn(.024,.024,.5,8),"#fff",0,1,-.53,0,0,Math.PI/2),at(.4,.15,.018,"#fff",0,.87,-.335,.16),at(.38,.018,.15,"#fff",0,.76,-.4),at(.15,.07,.012,"#fff",0,.78,.522)),{wire:ee(e),color:ee(n),shade:ee([Vt([-.28,.96,-.45],[.28,.96,-.45],.05,i),Vt([-.21,.93,.5],[.21,.93,.5],.05,i),Vt([-.29,.97,-.45],[-.21,.93,.5],.05,i),Vt([.29,.97,-.45],[.21,.93,.5],.05,i),at(.44,.03,.5,i,0,.5,-.1),at(.3,.34,.02,i,0,.74,.5),Vt([-.22,.17,-.44],[-.17,.17,.48],.05,i),Vt([.22,.17,-.44],[.17,.17,.48],.05,i)])}}var jh=["#ff3d2e","#1f8bff","#ffc400","#17b26a","#ff7a1a","#ff5fa2","#13b8c4","#f4f1e6"],tu=()=>ee([Je(new Gn(.44,.27,.34,4),"#2f9e44",0,.62,.02,0,Math.PI/4,0,1,1,1.35),Je(new Gn(.4,.25,.3,4),"#1d5c2b",0,.67,.02,0,Math.PI/4,0,1,1,1.35),Ce(.24,.24,.2,14,"#22252a",0,.24,.62,0,0,Math.PI/2),Ce(.1,.1,.22,8,"#c9ced3",0,.24,.62,0,0,Math.PI/2),Vt([.24,.46,-.86],[.12,.28,.62],.045,"#8a5a2b"),Vt([-.24,.46,-.86],[-.12,.28,.62],.045,"#8a5a2b"),Vt([.22,.44,-.3],[.24,.02,-.4],.04,"#8a5a2b"),Vt([-.22,.44,-.3],[-.24,.02,-.4],.04,"#8a5a2b")]);function eu(){let i=[at(.62,.5,.9,"#fff3d6",0,.55,0),at(.66,.06,.96,"#e8402f",0,.82,0),at(.63,.1,.91,"#e8402f",0,.5,0),Ce(.028,.028,1.9,6,"#f4f1e6",0,1.7,0)];for(let[t,e]of[[.27,.32],[-.27,.32],[.27,-.32],[-.27,-.32]])i.push(Ce(.14,.14,.06,10,"#23262b",t,.14,e,0,0,Math.PI/2));for(let[t,e]of[[-.17,"#ff9a1a"],[0,"#ffd21a"],[.17,"#ff5a3a"]])i.push(Ke(.08,e,t,.92,.2));return ee(i)}function nu(){let i=[];for(let t=0;t<10;t++){let e=new Vn(1.25,.5,1,1,!0,t/10*Math.PI*2,Math.PI/5);i.push(Je(e,t%2?"#fff8ea":"#e8402f",0,0,0))}return i.push(Ke(.06,"#ffd21a",0,.27,0)),ee(i)}function iu(){let i="#ff5a2c",t="#d63c17",e=ee([Ke(.2,i,0,0,0,1.12,.62,.82,2),Ke(.17,"#ffd9b8",0,-.05,.05,1.02,.5,.8,2),...[-1,1].flatMap(r=>[0,1,2].flatMap(a=>[Vt([r*.15,-.02,-.02-a*.06],[r*(.29+a*.01),.05-a*.02,-.06-a*.09],.032,t),Vt([r*(.29+a*.01),.05-a*.02,-.06-a*.09],[r*(.33+a*.015),-.13,-.08-a*.1],.026,t)])),...[-1,1].map(r=>Vt([r*.06,.08,.1],[r*.075,.2,.13],.03,t))]),n=ee([Ke(.062,"#fff",0,0,0,1,1,1,2),Ke(.034,"#1a1210",0,0,.037,1,1,.9,2)]),s=ee([Vt([0,0,0],[.09,.02,.08],.045,t),Ke(.085,i,.13,.035,.15,.8,.75,1.15,1),Je(new Vn(.05,.16,5),i,.1,.05,.27,Math.PI/2,0,.15),Je(new Vn(.036,.13,5),t,.175,.035,.255,Math.PI/2,0,-.18)]);return{body:e,eye:n,claw:s}}function su(){let i=[at(1.15,.5,1.7,"#ffb400",0,.62,0),at(1.05,.28,.7,"#2b2f36",0,.95,.42),at(.7,.1,.6,"#2b2f36",0,.92,-.35),at(.7,.5,.1,"#2b2f36",0,1.15,-.65),Vt([0,.95,.3],[0,1.45,.08],.05,"#2b2f36"),Ce(.2,.2,.04,10,"#1a1c20",0,1.46,.06,-1),at(.2,.14,.06,"#fff7c9",.35,.74,.87),at(.2,.14,.06,"#fff7c9",-.35,.74,.87),Vt([.5,.9,-.6],[.5,2.1,-.6],.045,"#2b2f36")];for(let[t,e,n]of[[.6,.55,.3],[-.6,.55,.3],[.62,-.5,.4],[-.62,-.5,.4]])i.push(Ce(n,n,.24,12,"#1d1f24",t,n,e,0,0,Math.PI/2),Ce(n*.5,n*.5,.26,8,"#d7dbe0",t,n,e,0,0,Math.PI/2));return i.push(at(.62,.72,.4,"#ff7a1a",0,1.36,-.36),at(.64,.08,.42,"#f6ff8f",0,1.3,-.36),at(.64,.08,.42,"#f6ff8f",0,1.5,-.36),Ke(.19,"#b9784f",0,1.92,-.34,1,1.12,1,2),at(.3,.07,.08,"#241812",0,1.85,-.16),Ce(.2,.21,.1,12,"#1f5fbf",0,2.05,-.34),at(.26,.03,.18,"#1f5fbf",0,2.02,-.16),Vt([.33,1.6,-.36],[.18,1.42,.06],.12,"#ff7a1a"),Vt([-.33,1.6,-.36],[-.18,1.42,.06],.12,"#ff7a1a"),Vt([.18,1,-.3],[.2,.95,.2],.17,"#33415c"),Vt([-.18,1,-.3],[-.2,.95,.2],.17,"#33415c")),ee(i)}function qv(){let i="#d9a566",t="#b98448",e=[Ke(.62,i,0,1.75,0,.72,.8,1.35,2),Ke(.42,i,0,2.3,-.08,.62,.9,.85,2),Vt([0,1.75,.7],[0,1.95,1.2],.32,i),Vt([0,1.9,1.15],[0,2.75,1.5],.24,i),Ke(.24,i,0,2.86,1.68,.72,.74,1.45,2),Ke(.15,t,0,2.78,2,.9,.8,.9,1),Vt([0,1.85,-.8],[0,1.2,-.98],.07,t)];for(let n of[-1,1]){e.push(Ke(.04,"#1a1210",n*.15,2.94,1.74),at(.05,.12,.04,t,n*.14,3.06,1.5));for(let s of[.5,-.55])e.push(Vt([n*.26,1.6,s],[n*.28,.85,s+.06],.2,i),Vt([n*.28,.85,s+.06],[n*.28,.08,s],.13,t),at(.18,.1,.24,"#8a5a2b",n*.28,.05,s+.04))}return ee(e)}var sp=["#f2f3f0","#20242b","#b8c0c7","#a8232a","#2c5f8a","#d8c39a","#3d4a3a"];function ru(i,t){let e=sp[t%sp.length],n=[[[-2.2,.42],[-2.25,1],[-1.95,1.12],[-1.8,1.78],[.45,1.8],[1.05,1.14],[2.1,1.02],[2.25,.8],[2.2,.42]],[[-2.2,.4],[-2.25,.88],[-1.5,.98],[-.95,1.42],[.4,1.44],[1.05,.96],[2.05,.86],[2.22,.68],[2.2,.4]],[[-2.45,.46],[-2.45,1.02],[-.5,1.04],[-.42,1.72],[.75,1.74],[1.25,1.12],[2.25,1.02],[2.38,.8],[2.35,.46]]][i],s=new sr(n.map(f=>new rt(f[0],f[1]))),r=new ha(s,{depth:1.62,bevelEnabled:!0,bevelSize:.06,bevelThickness:.09,bevelSegments:1}),a=[Je(r,e,.81,0,0,0,-Math.PI/2,0)],o=i===1?1.18:1.44,l=[-1.72,-1.02,-.36][i],c=[.52,.5,.82][i],h="#1b2730";a.push(at(1.84,i===1?.3:.42,c-l-.12,h,0,o,(l+c)/2),at(1.5,i===1?.34:.46,.06,h,0,o-.02,c+(i===1?.22:.2),i===1?-.92:-.76),at(1.5,.34,.06,h,0,o,l-.06,i===1?.9:.15)),i===2&&a.push(at(1.5,.1,1.75,"#15181c",0,1.02,-1.45));for(let f of[-1,1]){a.push(at(.36,.16,.06,"#fffbe0",f*.62,.78,2.27+(i===2?.1:0)),at(.3,.18,.06,"#c4121c",f*.68,.84,-2.29-(i===2?.2:0)));for(let p of[1.42,-1.42])a.push(Ce(.36,.36,.24,14,"#17191d",f*.84,.36,p,0,0,Math.PI/2),Ce(.2,.2,.26,8,"#aeb6bd",f*.84,.36,p,0,0,Math.PI/2))}return ee(a)}var au=()=>ee([Ce(.07,.1,6.6,6,"#5b6670",0,3.3,0),Vt([0,6.5,0],[1.3,6.8,0],.08,"#5b6670"),at(.75,.1,.26,"#5b6670",1.5,6.82,0)]),ou=()=>ee([at(.62,.05,.2,"#fff",1.5,6.75,0)]);function lu(i=1){let t=Un(i),e=[],n=7,s=.5+t()*.6,r=[0,0,0];for(let a=0;a<n;a++){let o=[s*((a+1)/n)**2,(a+1)*.86,0],l=si(...r),c=si(...o),h=c.clone().sub(l);e.push(Je(new Gn(.15-a*.006,.2-a*.008,h.length()+.04,7),a%2?"#8a6238":"#75502b",(r[0]+o[0])/2,(r[1]+o[1])/2,0,0,0,-Math.atan2(h.x,h.y))),r=o}for(let a=0;a<11;a++){let o=a/11*Math.PI*2+t()*.3,l=a%2?.55:.15,c=2+t()*.5,h=[r[0],r[1],0];for(let f=1;f<=3;f++){let p=f/3,d=[r[0]+Math.cos(o)*c*p,r[1]+l*Math.sin(p*2.2)*1.2-p*p*1.1,Math.sin(o)*c*p],u=si(...h),_=si(...d),m=_.clone().sub(u),g=new Pn(.4*(1.15-p*.55),.03,m.length()*1.06).toNonIndexed();g.deleteAttribute("uv");let S=new he().lookAt(_,u,si(0,1,0));g.applyMatrix4(S.setPosition(u.add(_).multiplyScalar(.5))),e.push(Kh(g,f===3?"#7fae3c":f===2?"#5d9132":"#477a2a")),h=d}}for(let a=0;a<3;a++)e.push(Ke(.16,"#c9701c",r[0]+Math.cos(a*2.1)*.24,r[1]-.34,Math.sin(a*2.1)*.24,.8,1.5,.8));return ee(e)}function cu(i){let t=Un(i),e=[Vt([0,0,0],[.2,1.5,.1],.24,"#6b4a2c"),Vt([.2,1.5,.1],[-.8,2.7,.3],.15,"#6b4a2c"),Vt([.2,1.5,.1],[1.1,2.8,-.3],.15,"#6b4a2c")];for(let n=0;n<9;n++){let s=t()*7,r=t()*1.7;e.push(Ke(.95+t()*.5,["#7d9440","#6c8437","#8fa54d"][n%3],Math.cos(s)*r+.15,2.95+t()*.4,Math.sin(s)*r,1.25,.34,1.25))}return ee(e)}function ac(i){let t=Un(i),e=new ar(1,1).toNonIndexed(),n=e.attributes.position,s={};for(let r=0;r<n.count;r++){let a=[n.getX(r),n.getY(r),n.getZ(r)].map(l=>l.toFixed(2)).join(),o=s[a]||=.78+t()*.42;n.setXYZ(r,n.getX(r)*o,n.getY(r)*o*.8,n.getZ(r)*o)}return e.computeVertexNormals(),Je(e,["#c98f5c","#b77d4e","#d6a06a"][i%3])}var Yv=["#ead9bb","#e2c49a","#f0e6d4","#d9b48c"];function hu(i,t,e,n,s){let r=Un(s),a=Yv[n],o=[at(i,e,t,a,0,e/2,0),at(i+.3,.5,t+.3,a,0,e+.1,0),at(i-.4,.2,t-.4,"#b9a282",0,e+.3,0),at(.05,2.3,1.2,"#4b7f86",0,0,0)];o.pop();for(let l of[-1,1]){for(let c=1.9;c<e;c+=3)for(let h=-t/2+2;h<t/2-1;h+=3)o.push(at(.1,1.2,.95,r()<.3?"#ffd98a":"#33424d",l*i/2,c,h),at(.14,.12,1.15,"#fff6e4",l*i/2,c+.68,h));o.push(at(.12,2.3,1.15,["#2f7f86","#7a3f2a","#46618f"][s%3],l*i/2,1.15,l*(t/2-1.2)),at(.5,.55,.8,"#e6ebec",l*(i/2+.2),e-1,-l*(t/2-1.6)))}return o.push(Ce(.75,.75,1.3,12,"#f3f6f5",i*.2,e+1.05,-t*.2),Ce(.8,.8,.1,12,"#dfe5e4",i*.2,e+1.75,-t*.2)),r()<.6&&o.push(Je(new Ci(.55,10,5,0,Math.PI*2,0,1),"#e9ecec",-i*.25,e+1,t*.2,1.2),Vt([-i*.25,e+.3,t*.2],[-i*.25,e+1,t*.2],.06,"#889")),ee(o)}var Zv=()=>ee([at(1.5,2.4,1.5,"#e9edf0",0,1.2,0),at(1.54,.8,1.1,"#26323c",0,1.6,0),at(1.1,.8,1.54,"#26323c",0,1.6,0),at(1.9,.14,1.9,"#e8402f",0,2.5,0)]),Jv=()=>{let i=new Gn(1.9,1.9,4.6,3,1,!1,Math.PI/2);return ee([Je(i,"#f1e2c2",0,.98,0,0,0,Math.PI/2,1,1,1.25),at(4.64,.16,4.2,"#a5392d",0,.1,0),at(.05,1.5,1.3,"#3a2a20",2.31,.75,0)])},$v=()=>ee([Je(new Gn(.95,1.02,.8,12,1,!0),"#c79a6a",0,.4,0),Ce(1.05,1.05,.14,12,"#dcb687",0,.84,0),Ce(.8,.8,.05,12,"#234",0,.7,0),Vt([.95,.8,0],[.95,2.4,0],.12,"#75502b"),Vt([-.95,.8,0],[-.95,2.4,0],.12,"#75502b"),Vt([-1.05,2.4,0],[1.05,2.4,0],.14,"#75502b"),Vt([0,2.4,0],[0,1.3,0],.03,"#e9ddc4"),Ce(.16,.12,.26,8,"#8a5a2b",0,1.2,0)]);function Kv(){let i=[at(74,9,16,"#eef1ef",0,4.5,-8.6),at(75,1,17,"#0f8b8d",0,9.3,-8.6),at(74.4,.5,1.6,"#0f8b8d",0,4.7,.2)];for(let t=0;t<9;t++)i.push(at(.3,4.6,.3,"#cfd8d8",-36+t*9,2.3,.7));return ee(i)}function Qv(){let i=[at(11,.55,15,"#fff",0,5.2,0),at(11.1,.3,15.1,"#e8402f",0,5.2,0)];for(let[t,e]of[[-3.6,-5],[-3.6,5],[3.6,-5],[3.6,5]])i.push(Ce(.2,.2,5,8,"#dfe5e8",t,2.5,e));return i.push(at(6,3.4,11,"#f3ead8",10,1.7,0),at(.1,1.8,7,"#ffe3a3",6.96,1.7,0),at(6.4,.4,11.4,"#e8402f",10,3.5,0)),ee(i)}var jv=()=>ee([at(.9,.16,2.4,"#c9cfd2",0,.08,0),at(.6,1.7,.9,"#f7f7f2",0,1,0),at(.62,.4,.7,"#22303a",0,1.45,0),at(.64,.18,.92,"#e8402f",0,.4,0)]),uu=()=>ee([Ce(.07,.07,3,6,"#9aa4ab",-1.3,1.5,0),Ce(.07,.07,3,6,"#9aa4ab",1.3,1.5,0)]),ty=()=>ee([at(.1,.3,3.05,"#cfd6da",0,.72,0),at(.12,.8,.12,"#8d979e",0,.4,0)]),ey=()=>ee([Ce(.05,.05,2.5,6,"#fff",0,1.2,0),...Array.from({length:8},(i,t)=>Je(new Vn(1.5,.6,1,1,!0,t/8*Math.PI*2,Math.PI/4),t%2?"#fff8ea":"#1f8bff",0,2.5,0)),at(.8,.24,1.9,"#ffd21a",1.7,.2,.2)]),du=()=>ee([at(1.6,1,.8,"#f3c64a",0,.5,0),at(1.7,.08,.9,"#fff3d6",0,1.04,0),...[0,1,2,3].map(i=>Ke(.13,["#ff9a1a","#ffb62a","#ff7a1a","#ffd21a"][i],-.5+i*.34,1.18,0))]),fu={cone:()=>ee([Je(new Vn(.2,.72,9),"#ff6a13",0,.4,0),Ce(.105,.135,.15,9,"#fff",0,.42,0),at(.46,.06,.46,"#ff6a13",0,.03,0)]),box:()=>ee([at(.7,.52,.58,"#c89a62",0,.26,0),at(.72,.02,.1,"#e9cf9f",0,.525,0),at(.1,.2,.6,"#e9cf9f",0,.44,0)]),bin:()=>ee([at(.6,.95,.62,"#1f9a55",0,.55,0),at(.68,.1,.72,"#167a42",0,1.06,0),Ce(.1,.1,.1,8,"#222",.24,.1,-.24,0,0,1.57),Ce(.1,.1,.1,8,"#222",-.24,.1,-.24,0,0,1.57)])},oc={cone:["#ff6a13","#fff","#ff6a13"],box:["#c89a62","#e9cf9f","#b5844d"],bin:["#1f9a55","#f7f7f2","#ffd21a","#167a42"],arm:["#e8402f","#fff"],works:["#e8402f","#fff","#ff6a13"],rocks:["#c98f5c","#b77d4e","#d6a06a"],closed:["#e8402f","#fff","#8a5a2b"]};var op={carpark:{top:"#0a1030",mid:"#1c2a63",low:"#5a4a8c",sun:[-.5,.75,-.4],sunc:"#8fb0ff",sunp:1.25,sky:"#5f78d8",gnd:"#3a2f58",amb:1.15,fog:[30,190],stars:1,disc:.25,expo:1.2},road:{top:"#27306e",mid:"#a06aa8",low:"#ffb07c",sun:[.35,.3,.9],sunc:"#ffb88a",sunp:2.5,sky:"#b49be0",gnd:"#8a5a5a",amb:1.35,fog:[50,330],stars:.35,disc:.8,expo:1.08},valley:{top:"#1f86d6",mid:"#7cc6ea",low:"#ffe3bd",sun:[-.55,.72,.35],sunc:"#ffeccb",sunp:3.1,sky:"#a9dcff",gnd:"#d08a55",amb:1.25,fog:[80,330],stars:0,disc:1,expo:1},mountain:{top:"#3a4fa8",mid:"#ff9a6a",low:"#ffd98a",sun:[.12,.2,1],sunc:"#ffc27a",sunp:3.6,sky:"#ffb9a0",gnd:"#b0603f",amb:1.35,fog:[120,1150],stars:0,disc:2,expo:1.05},camp:{top:"#070b22",mid:"#121c48",low:"#3a3a78",sun:[.4,.6,-.6],sunc:"#7f9cf0",sunp:.8,sky:"#4a5fb0",gnd:"#4a3a4a",amb:.8,fog:[24,120],stars:1.4,disc:.4,expo:1.2}};function lp(){return new jt(new Ci(1400,32,20),new on({side:$e,depthWrite:!1,fog:!1,uniforms:{top:{value:new Rt},mid:{value:new Rt},low:{value:new Rt},sunc:{value:new Rt},sun:{value:new L},stars:{value:0},disc:{value:1},t:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunc, sun; uniform float stars, disc, t;
      float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
      void main(){ vec3 n = normalize(d); float h = n.y, s = max(dot(n, normalize(sun)), 0.); vec3 c = mix(low, mid, smoothstep(-.02, .2, h)); c = mix(c, top, smoothstep(.12, .7, h));
        vec2 q = n.xz / (abs(h) + .16); float cl = ns(q * vec2(1.1, 2.6) + t * .01) * .6 + ns(q * vec2(2.6, 6.) - t * .008) * .4; c = mix(c, mix(low, vec3(1.), .35), smoothstep(.56, .74, cl) * smoothstep(.015, .16, h) * .5 * (1. - stars * .55));
        c += sunc * (smoothstep(.9991, .9995, s) * 2.2 + pow(s, 60.) * .5 + pow(s, 7.) * .22) * disc;
        vec2 g = vec2(atan(n.x, n.z) * 60., h * 95.); vec2 gi = floor(g); float r = h1(gi); vec2 o = fract(g) - .5 - (vec2(h1(gi + 7.), h1(gi + 3.)) - .5) * .7; c += vec3(1., .95, .85) * stars * step(.93, r) * smoothstep(.13, .02, length(o)) * smoothstep(.04, .3, h) * (.6 + .4 * sin(t * 2. + r * 90.));
        gl_FragColor = vec4(c, 1.); }`}))}function cp(){return new on({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},expo:{value:1},cell:{value:5},fade:{value:0},dots:{value:1},res:{value:new rt(1,1)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 u; uniform sampler2D map; uniform float expo, cell, fade, dots; uniform vec2 res;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
      void main(){ vec3 c = texture2D(map, u).rgb * expo; c = aces(c * .82); float g = dot(c, vec3(.299, .587, .114)); c = mix(vec3(g), c, 1.16); c = pow(max(c, 0.), vec3(1. / 2.2)); g = dot(c, vec3(.299, .587, .114));
        vec2 p = mat2(.866, .5, -.5, .866) * gl_FragCoord.xy / cell, q = fract(p) - .5; float tone = clamp(1. - g * 1.5, 0., 1.), r = tone * .56; c = mix(c, c * vec3(.7, .62, .86), smoothstep(r + .1, r - .1, length(q)) * .42 * dots * step(.03, tone));
        vec2 v = u - .5; c *= 1. - dot(v, v) * .42; c = mix(c, vec3(.055, .04, .06), fade); gl_FragColor = vec4(c, 1.); }`})}var Da=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new us(n);return s.colorSpace=fn,s.anisotropy=4,s},ny='"Lalezar", "Rubik", Impact, sans-serif',ri=(i,t,e,n,s,r,a="center",o)=>{i.font=`${s}px ${ny}`,i.fillStyle=r,i.textAlign=a,i.textBaseline="middle",i.fillText(t,e,n,o)},hp=i=>Da(768,420,(t,e,n)=>{t.fillStyle="#0b4fa0",t.fillRect(0,0,e,n),t.strokeStyle="#fff",t.lineWidth=12,t.beginPath(),t.roundRect(18,18,e-36,n-36,26),t.stroke(),t.direction="rtl",ri(t,"\u0627\u0644\u0628\u062D\u0631",e-56,112,118,"#fff","right"),t.direction="ltr",ri(t,"THE SEA",56,118,92,"#fff","left"),ri(t,i+" km",e/2,290,196,"#fff")}),up=()=>Da(1536,256,(i,t,e)=>{i.fillStyle="#06343c",i.fillRect(0,0,t,e),i.shadowColor="#19f0e6",i.shadowBlur=26;for(let n=0;n<2;n++)ri(i,"SEA MARKET",60,e/2+8,170,"#d6fffb","left"),i.direction="rtl",ri(i,"\u0623\u0633\u0648\u0627\u0642 \u0627\u0644\u0628\u062D\u0631",t-60,e/2-2,176,"#ffd6ea","right"),i.direction="ltr"}),dp=(i,t,e="#e8402f")=>Da(1024,256,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle="#fff",n.lineWidth=12,n.strokeRect(14,14,s-28,r-28),ri(n,i,48,r/2+8,112,"#fff","left",s*.5),n.direction="rtl",ri(n,t,s-48,r/2,118,"#fff","right",s*.4)}),mu=(i,t)=>Da(512,400,(e,n,s)=>{e.translate(n/2,s/2),e.rotate(-.05),e.fillStyle="rgba(20,10,16,.35)",e.beginPath(),e.roundRect(-222,-150,460,320,34),e.fill(),e.fillStyle=t?"#1fc46b":"#ffd21a",e.beginPath(),e.roundRect(-232,-162,460,320,34),e.fill(),e.fillStyle="rgba(20,10,16,.85)",e.beginPath(),e.arc(-2,-128,13,0,7),e.fill(),ri(e,String(i),0,-8,232,t?"#fff":"#d8231a","center",420),ri(e,t?"PAID. GO!":"CARTS",0,116,78,t?"#fff":"#1d1114")}),gu=i=>Da(320,220,(t,e,n)=>{t.fillStyle="#ffe23a",t.beginPath(),t.roundRect(4,4,e-8,n-8,18),t.fill(),t.fillStyle="#d8231a",t.fillRect(4,30,e-8,62),ri(t,i?"BEST AFTER":"BEST BEFORE",e/2,64,56,"#fff","center",e-24),ri(t,"FRIDAY",e/2,150,92,"#1d1114","center",e-24)});var _r=200,vr=300,ys=800,Qe=(i=0,t=0,e=0)=>new L(i,t,e),yr=new In(0,0,0,"YXZ"),Ms=new Sn,Wn=Qe(),Ss=Qe(1,1,1),ai=new he,Oe=new Rt,lc=new he().makeScale(0,0,0),ge={},iy=new Rt("#a8663c"),cc=new Rt("#ffffff"),fp=jh.map(i=>new Rt(i)),sy=()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new us(i)},hc=class{constructor(t){let e=this.r=new jl({canvas:t,antialias:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=ps,e.outputColorSpace=ls,e.info.autoReset=!1,this.scene=new cs,this.cam=new rn(52,1,.25,1700),this.sky=lp(),this.scene.add(this.sky),this.hemi=new fa,this.sun=new ga,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.05,this.scene.add(this.hemi,this.sun,this.sun.target),this.pmrem=new pr(e),this.mat=new Fe({vertexColors:!0,roughness:.84,flatShading:!0});let n=new Fe({vertexColors:!0,metalness:.72,roughness:.36}),s=new Fe({vertexColors:!0,roughness:.42}),r=Qh(),a=(u,_,m)=>{let g=new hs(u,_,m);return g.frustumCulled=!1,g.instanceMatrix.setUsage(ql),this.scene.add(g),g};this.wire=a(r.wire,n,_r),this.plast=a(r.color,s,_r),this.shade=a(r.shade,new bn({colorWrite:!1,depthWrite:!1}),_r),this.shade.castShadow=!0,this.wire.receiveShadow=!0;for(let u=0;u<_r;u++)this.wire.setColorAt(u,cc),this.plast.setColorAt(u,fp[0]);let o=(u,_=this.mat)=>{let m=new jt(u,_);return m.castShadow=!0,m.visible=!1,this.scene.add(m),m};this.barrow=o(tu()),this.stall=o(eu()),this.top=o(nu(),new Fe({vertexColors:!0,roughness:.7,side:xn,flatShading:!0})),this.man=o(su()),this.fill=new Ii("#ffe2c4",0,12,1.4),this.scene.add(this.fill),this.amber=new Ii("#ffae2a",0,14,1.6),this.scene.add(this.amber),this.beacon=new jt(new Ci(.13,8,6),new bn({color:new Rt(5,2.6,.4)})),this.scene.add(this.beacon);let l=iu(),c=new Fe({vertexColors:!0,roughness:.45});this.crab=new Mn,this.seat=new Mn,this.seat.add(this.crab),this.scene.add(this.seat);let h=(u,_,m,g)=>{let S=new jt(u,c);return S.position.set(_,m,g),S.castShadow=!0,this.crab.add(S),S};this.body=h(l.body,0,0,0),this.eyes=[h(l.eye,.08,.23,.135),h(l.eye,-.08,.23,.135)],this.claws=[h(l.claw,.17,.02,.08),h(l.claw,-.17,.02,.08)],this.claws[1].scale.x=-1,this.claws[1].material=new Fe({vertexColors:!0,roughness:.45,side:xn}),this.band=new jt(new or(.082,.017,6,14),new Fe({color:"#2f7bff"})),this.crab.add(this.band),this.label=new jt(new Tn(.25,.172),new Fe({map:gu(!1),roughness:.6})),this.label.position.set(0,.115,-.135),this.label.rotation.set(-.62,Math.PI,0,"YXZ"),this.crab.add(this.label),this.crab.scale.setScalar(1.55);let f=new Vn(.2,.34,4);f.rotateX(Math.PI),this.mark=new hs(f,new bn({color:new Rt(2.4,1.5,.12),fog:!1}),90),this.mark.frustumCulled=!1,this.scene.add(this.mark),this.mark.setColorAt(0,cc),this.deb=a(new Pn(1,1,1),new Fe({roughness:.8}),vr),this.deb.castShadow=!0,this.bits=Array.from({length:vr},()=>({l:0,p:Qe(),v:Qe(),r:Qe(),w:Qe(),s:Qe()}));for(let u=0;u<vr;u++)this.deb.setMatrixAt(u,lc),this.deb.setColorAt(u,cc);this.bi=0;let p=new Ie,d=(u,_)=>{let m=new He(new Float32Array(ys*_),_);return m.setUsage(ql),p.setAttribute(u,m),m};this.dp=d("position",3),this.dc=d("col",4),this.ds=d("size",1),this.puffs=Array.from({length:ys},()=>({l:0,p:Qe(),v:Qe()})),this.pi=0,this.dust=new Qr(p,new on({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col; attribute float size; varying vec4 c; uniform float h; void main(){ c = col; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = clamp(size * h * projectionMatrix[1][1] / -m.z, 0., 260.); }",fragmentShader:"varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c.rgb, c.a * smoothstep(1., .55, d)); }"})),this.dust.frustumCulled=!1,this.scene.add(this.dust),this.post=cp(),this.quad=new jt(new Tn(2,2),this.post),this.quad.frustumCulled=!1,this.ps=new cs,this.ps.add(this.quad),this.pc=new fs,this.rt=null,this.glowTex=sy(),this.waves=[],this.yaw=0,this.shake=0,this.t=0,this.lean=0,this.cy=0,this.fov=52,this.talk=0,this.nod=0,this.open=0,this.look=0,this.snipT=0,this.world=null,this.cine=null,this.quality=1}size(t,e,n){this.w=t,this.hh=e;let s=this.dpr=n*this.quality;this.r.setPixelRatio(s),this.r.setSize(t,e,!1),this.rt?.dispose(),this.rt=new gn(Math.round(t*s),Math.round(e*s),{type:Nn,samples:this.quality>.8?4:0}),this.post.uniforms.map.value=this.rt.texture,this.post.uniforms.cell.value=Math.max(3,3.7*s),this.dust.material.uniforms.h.value=e*s/2,this.cam.aspect=t/e}load(t,e){let n=t.p,s=this.L=op[n.id],r=new Mn;this.world&&(this.scene.remove(this.world),this.world.traverse(c=>{c.geometry?.dispose(),c.material?.map?.dispose()})),this.world=r,this.scene.add(r),this.S=t;let a=this.sky.material.uniforms;for(let c of["top","mid","low"])a[c].value.set(s[c]);a.sunc.value.set(s.sunc),a.sun.value.set(...s.sun).normalize(),a.stars.value=s.stars,a.disc.value=s.disc,this.post.uniforms.expo.value=s.expo,this.scene.fog=new Yr(s.low,...s.fog),this.hemi.color.set(s.sky),this.hemi.groundColor.set(s.gnd),this.hemi.intensity=s.amb,this.sun.color.set(s.sunc),this.sun.intensity=s.sunp,this.sd=Qe(...s.sun).normalize();let o=new cs;o.add(this.sky.clone());let l=new jt(new nr(900,24),new bn({color:s.gnd}));l.rotation.x=-Math.PI/2,l.position.y=-8,o.add(l),this.env?.dispose(),this.env=this.pmrem.fromScene(o,.03,.1,2e3),this.scene.environment=this.env.texture,this.scene.environmentIntensity=n.id==="carpark"||n.id==="camp"?.9:.7,this.ground(n,r),this.props(n,r),this.gateway(t,r),this.lamps=n.decor.filter(c=>c.type==="lamp"),this.pl=this.lamps.length?[0,1,2].map(()=>{let c=new Ii("#ffc987",0,22,1.5);return r.add(c),c}):[],this.fire=null,this.water=null,n.sea&&this.sea(n,r),n.id==="camp"&&this.campfire(r),this.waves=[],this.yaw=t.a,this.cy=t.y,this.v0=Qe(),this.lean=0;for(let c of this.bits)c.l=0;for(let c=0;c<vr;c++)this.deb.setMatrixAt(c,lc);this.deb.instanceMatrix.needsUpdate=!0;for(let c of this.puffs)c.l=0;this.snap=!0}ground(t,e){let[n,s,r,a]=t.size,o={carpark:5,road:1.5,valley:1.6,mountain:2.5,camp:1.5}[t.id],l=Math.round(n/o),c=Math.round(s/o),h=new Tn(n,s,l,c);if(h.rotateX(-Math.PI/2),t.lip){let M=h.attributes.position;for(let v=0;v<M.count;v++){let A=M.getX(v)/(n/2);M.setX(v,A*88+A**5*560)}}h.translate(r,0,a);let f=h.attributes.position,p=new Float32Array(f.count*3),d=M=>new Rt(M),u={carpark:[d("#2c3145"),d("#343a50")],road:[d("#c08a62"),d("#a9714f"),d("#d9a878")],valley:[d("#dc9355"),d("#bf6f3e"),d("#eeb06f"),d("#7c4a33"),d("#a9693f")],mountain:[d("#b9683f"),d("#8f4a30"),d("#e0935a"),d("#f3c98a"),d("#ffe3ad")],camp:[d("#c99363"),d("#a56f4a"),d("#e0b17c")]}[t.id];for(let M=0;M<f.count;M++){let v=f.getX(M),A=f.getZ(M),w=t.h(v,A),x=1.2,y=(t.h(v+x,A)-t.h(v-x,A))/2.4,E=(t.h(v,A+x)-t.h(v,A-x))/2.4,R=Math.hypot(y,E),D=Hn(v*.07,A*.07),F=Hn(v*.6,A*.6)*.5+.5;if(Oe.copy(u[0]),t.id==="carpark")Oe.lerp(u[1],F*.7),w-=.015;else if(t.id==="road")Oe.lerp(u[1],te(D*.6+.3+R,0,1)).lerp(u[2],F*.4),Math.abs(v-t.cx(A))<6.2&&(w-=.22);else if(t.id==="valley"){Oe.lerp(u[1],te(R*1.5+D*.25,0,1)).lerp(u[2],te(y*.9+F*.25,0,.8));let P=1-ve(7,14,Math.abs(A-40-11*Math.sin(v/24)));Oe.lerp(u[3],P*.85).lerp(u[4],P*F*.7),Oe.lerp(u[2],t.soft(v,A)*.55)}else t.id==="mountain"?A<t.lip+16?(Oe.lerp(u[1],te(R*.55,0,1)).lerp(u[2],F*.4),Math.abs(v-t.cx(A))<7.3&&A<t.lip&&(w-=.25)):Oe.copy(u[2]).lerp(u[3],ve(t.lip+10,620,A)).lerp(u[4],ve(690,770,A)).lerp(d("#9a6a45"),ve(781,789,A)*.6):Oe.lerp(u[1],te(R,0,1)).lerp(u[2],F*.4);f.setY(M,w),p[M*3]=Oe.r,p[M*3+1]=Oe.g,p[M*3+2]=Oe.b}h.setAttribute("color",new He(p,3)),h.computeVertexNormals();let _=t.id!=="carpark"?1:0,m=new Fe({vertexColors:!0,roughness:_?1:.55,metalness:0});m.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wp = position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wp; float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
{ float far = smoothstep(70., 10., length(vViewPosition)); float w = nn(wp.xz * .35) * 6. + wp.x * .9 + wp.z * 3.6; diffuseColor.rgb *= ${_?"1. + far * (sin(w * 1.5) * .045 + (nn(wp.xz * 9.) - .5) * .1)":".9 + .22 * nn(wp.xz * 1.3) * nn(wp.xz * 17.)"}; }`)};let g=new jt(h,m);g.receiveShadow=!0,e.add(g);let S=(M,v,A=.9)=>{let w=new jt(ee(M),new Fe({vertexColors:!0,roughness:A}));w.receiveShadow=!0,e.add(w)};if(t.cx){let M=t.lip??430,v=t.lip?7.5:6.7,A=Math.round((M+40)/.5),w=8,x=[],y=[],E=[],R=d("#4a4654"),D=d("#5a5562"),F=d("#ffcf33"),P=d("#f4efe2");for(let V=0;V<=A;V++){let K=-40+V*.5;for(let lt=0;lt<=w;lt++){let St=t.cx(K)+(lt/w*2-1)*v;if(x.push(St,t.h(St,Math.min(K,M))+.03,Math.min(K,M)),Oe.copy(R).lerp(D,Hn(St*.3,K*.3)*.5+.5),E.push(Oe.r,Oe.g,Oe.b),V<A&&lt<w){let Ot=V*(w+1)+lt;y.push(Ot,Ot+w+1,Ot+1,Ot+1,Ot+w+1,Ot+w+2)}}}let O=new Ie;O.setAttribute("position",new le(x,3)),O.setAttribute("color",new le(E,3)),O.setIndex(y),O.computeVertexNormals();let G=new jt(O,new Fe({vertexColors:!0,roughness:.8}));G.receiveShadow=!0,e.add(G);let X=[],B=(V,K,lt,St,Ot)=>{let Y=[];for(let st=lt;st<St;st+=.5){let Ut=(tt,ht)=>{let ot=t.cx(tt)+V+ht*K;return[ot,t.h(ot,tt)+.055,tt]},Se=Ut(st,1),Bt=Ut(st,-1),Kt=Ut(st+.5,1),ue=Ut(st+.5,-1);Y.push(...Se,...Bt,...Kt,...Bt,...ue,...Kt)}let ft=new Ie;ft.setAttribute("position",new le(Y,3)),ft.computeVertexNormals();let wt=ft.attributes.normal;for(let st=0;st<wt.count;st++)wt.getY(st)<0&&wt.setXYZ(st,0,1,0);let Nt=new Float32Array(Y.length);for(let st=0;st<Y.length;st+=3)Nt[st]=Ot.r,Nt[st+1]=Ot.g,Nt[st+2]=Ot.b;ft.setAttribute("color",new He(Nt,3)),X.push(ft)};for(let V=-30;V<M-4;V+=9)B(0,.09,V,V+4,P);B(v-.6,.08,-36,M-1,t.lip?P:F),B(-v+.6,.08,-36,M-1,t.lip?P:F);for(let V of t.decor)if(V.type==="hump")for(let K=-5;K<6;K++)B(K*1.1,.3,V.z-.75,V.z+.75,F);let Q=new jt(ee(X),new Fe({vertexColors:!0,roughness:.8,side:xn}));Q.receiveShadow=!0,e.add(Q)}if(t.id==="carpark"){let M=[],v="#dfe4ee";for(let y of[-12,2,16])for(let E=0;E<=20;E++){let R=-32+E*3.2;Math.abs(R)<3||M.push(at(.11,.01,5,v,R,.012,y))}M.push(at(9.2,.012,.55,"#ffcf1a",0,.012,30.6));for(let y=0;y<3;y++)M.push(at(.26,.01,1.8,v,0,.012,-4+y*12.4),at(.9,.01,.22,v,-.32,.012,-3+y*12.4,0,.75),at(.9,.01,.22,v,.32,.012,-3+y*12.4,0,-.75));S(M);let w="#aeb5c8",x=[];x.push(at(34,.9,.5,w,-22,.45,34),at(34,.9,.5,w,22,.45,34));for(let y of[-1,1])x.push(at(.5,.9,68,w,y*40,.45,0),at(.4,.3,30,w,y*12,.15,49));for(let y=-7;y<=7;y++)Math.abs(y)>1&&x.push(at(4.2,5+y*y*7%5,6,["#3a4068","#454b78","#33395c"][(y+9)%3],y*9,3,74));S(x)}}props(t,e){let n={},s=(d,u,_=t.h(u.x,u.z),m=u.s||1)=>{d.applyMatrix4(ai.compose(Wn.set(u.x,_,u.z),Ms.setFromEuler(yr.set(-(u.pitch||0),u.a||0,0)),Ss.set(m,m,m))),(n[Math.floor(u.z/80)]||=[]).push(d)},r=[],a=[],o={},l=(d,u)=>(o[d]||=u()).clone(),c=0;for(let d of t.decor)if(c++,d.type==="car")s(l("car"+d.v+d.c,()=>ru(d.v,d.c)),d);else if(d.type==="palm")s(l("palm"+c%4,()=>lu(c)),d);else if(d.type==="acacia")s(l("ac"+c%3,()=>cu(c)),d);else if(d.type==="rock")s(l("rock"+c%6,()=>ac(c)),d,t.h(d.x,d.z)+.22*d.s);else if(d.type==="house")s(hu(d.w,d.d,d.t,d.c,c),d,Math.min(t.h(d.x-d.w/2,d.z),t.h(d.x+d.w/2,d.z),t.h(d.x,d.z-d.d/2),t.h(d.x,d.z+d.d/2))-.1);else if(["camel","tent","well","booth","pump","market","rail","station","shade"].includes(d.type))s(l(d.type,pu[d.type]),d,t.h(d.x,d.z));else if(d.type==="juice")s(du(),d);else if(d.type==="lamp"){let u=d.x>(t.cx?t.cx(d.z):0)?Math.PI:0,_={...d,a:u},m=t.h(d.x,d.z),g=d.x+(u?-1.5:1.5);s(l("lamp",au),_,m);let S=ou();S.applyMatrix4(ai.compose(Wn.set(d.x,m,d.z),Ms.setFromEuler(yr.set(0,u,0)),Ss.set(1,1,1))),r.push(S),d.lx=g,d.ly=m+6.5;let M=new nr(6.4,20);M.rotateX(-Math.PI/2);let v=M.attributes.position;for(let A=0;A<v.count;A++){let w=v.getX(A)+g,x=v.getZ(A)+d.z;v.setXYZ(A,w,t.h(w,x)+.075,x)}a.push(M)}else if(d.type==="kmsign"){let u=t.h(d.x,d.z),_=new jt(new Tn(3.6,1.97),this.signMat(hp(d.km)));_.position.set(d.x,u+2.9,d.z-.1),_.rotation.y=Math.PI,e.add(_),s(ee([uu(),at(3.7,2.07,.08,"#dfe5e8",0,2.9,0)]),{x:d.x,z:d.z},u)}if(t.id==="carpark"){let d=new jt(new Tn(26,4.3),new bn({map:up(),color:new Rt(1.9,1.9,1.9)}));d.position.set(0,7.1,-33.9),e.add(d);let u=new jt(new Tn(72,4.1),new bn({color:new Rt(1.5,1.28,.85)}));u.position.set(0,2.3,-33.85),e.add(u);let _=new Ii("#ffdca0",60,34,1.4);_.position.set(0,4,-28),e.add(_);let m=[];for(let M=0;M<24;M++)m.push(at(.12,4.2,.1,"#2a3a44",-34.5+M*3,2.3,-33.75));m.push(at(72,.14,.1,"#2a3a44",0,2.6,-33.75)),(n[-1]||=[]).push(...m);let g=[];for(let M of[-2,2])g.push(at(.08,2.2,3.4,"#ff7a1a",M,1.1,0));g.push(at(4.2,.1,3.6,"#ff7a1a",0,2.25,0));let S=ee(g);S.translate(22,0,-4.4),(n[-1]||=[]).push(S)}for(let d in n){let u=new jt(ee(n[d]),this.mat);u.castShadow=u.receiveShadow=!0,e.add(u)}let h=t.id==="carpark"?1:t.id==="road"?.6:0;if(r.length&&h){e.add(new jt(ee(r),new bn({color:new Rt(6,4.4,2.2)})));let d=new bn({map:this.glowTex,color:new Rt("#ffb866").multiplyScalar(.5*h),transparent:!0,blending:xa,depthWrite:!1});for(let u of a)e.add(new jt(u,d))}this.lit=h,this.junk={};for(let d of["cone","box","bin"]){let u=this.S.smash.filter(m=>m.type===d);if(!u.length)continue;let _=new hs(fu[d](),this.mat,u.length);_.castShadow=!0,_.frustumCulled=!1,u.forEach((m,g)=>{m.i=g,_.setMatrixAt(g,ai.compose(Wn.set(m.x,t.h(m.x,m.z),m.z),Ms.setFromEuler(yr.set(0,m.a,0)),Ss.set(1,1,1)))}),e.add(_),this.junk[d]=_}this.links=[];let f=new Fe({color:"#c8ccd2",metalness:.7,roughness:.35}),p=new Fe({color:"#7a4a28",roughness:1});for(let d of this.S.chains){let u=new Mn;for(let m=0;m<17;m++){let g=new jt(new or(.085,.026,5,9),f);g.position.set(d.x-.42,.92+t.h(d.x,d.z)+Math.sin(m*1.3)*.03,d.z-.3+m*.23),g.rotation.set(0,m%2?1.57:0,1.57),u.add(g)}let _=new jt(new Pn(.24,.28,.14),new Fe({color:"#ffc400",metalness:.4,roughness:.4}));_.position.set(d.x-.5,.84+t.h(d.x,d.z),d.cz),u.add(_),e.add(u),this.links.push([d,u])}if(this.S.dam)for(let d of this.S.dam.knots){let u=new jt(new ua(.44,.13,40,6,2,3),p);u.position.set(d.x,t.h(d.x,d.z+2.4)+.7,d.z+2.4),u.castShadow=!0,e.add(u),this.links.push([d,u])}}signMat(t){return new Fe({map:t,emissive:"#fff",emissiveMap:t,emissiveIntensity:.35,roughness:.6})}gateway(t,e){let n=t.gate,s=t.p,r=[],a=this.gate=new Mn;e.add(a),this.gparts=[];let o=(h,f,p,d=0)=>{h.translate(f,s.h(f,p)+d,p),r.push(h),this.gparts.push([f,s.h(f,p)+d+.6,p])};if(this.tag=null,n.type==="none")return;let l=(h,f,p,d,u,_=4)=>{let m=new jt(new Tn(_,_/4),this.signMat(dp(h,f)));m.position.set(p,s.h(p,d)+u,d-.16),m.rotation.y=Math.PI,a.add(m)};if(n.type==="arm"){for(let h=0;h<9;h++)o(at(1.02,.16,.1,h%2?"#fff":"#e8402f",0,1.02,0),-4.1+h*1.02,n.z);o(at(.5,1.3,.5,"#ffc400",0,.65,0),4.9,n.z),l("NO CARTS","\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0639\u0631\u0628\u0627\u062A",0,n.z,1.75,3.6)}if(n.type==="works"){for(let h=-4;h<=4;h++)o(ee([at(1.76,.9,.6,h%2?"#fff":"#e8402f",0,.45,0),at(1.4,.24,.4,h%2?"#e8402f":"#fff",0,1,0)]),n.x+h*1.9,n.z);for(let h of[-1,1])for(let f=0;f<6;f++)r.push(at(2.6,2.2,1.6,"#d9b48c",n.x+h*(10.4+f*2.6),s.h(n.x+h*(10.4+f*2.6),n.z)+.8,n.z));l("ROAD WORKS","\u0623\u0639\u0645\u0627\u0644 \u0637\u0631\u064A\u0642",n.x,n.z-.3,1.9,6)}if(n.type==="rocks"){let h=Un(4);for(let f=0;f<20;f++){let p=.8+h()*1.1,d=ac(f);d.scale(p,p,p),d.rotateY(h()*6),o(d,(h()-.5)*18,n.z+(h()-.5)*1.6,f%3?.4:1.6)}}if(n.type==="closed"){for(let h=0;h<2;h++)for(let f=0;f<9;f++)o(at(1.78,.34,.12,(f+h)%2?"#fff":"#e8402f",0,.75+h*.62,0),n.x-7.1+f*1.78,n.z);for(let h of[-6,-2,2,6])o(at(.16,1.7,.16,"#8a5a2b",0,.85,.12),n.x+h,n.z);l("ROAD CLOSED","\u0627\u0644\u0637\u0631\u064A\u0642 \u0645\u063A\u0644\u0642",n.x,n.z,2.35,5.6)}let c=new jt(ee(r),this.mat);c.castShadow=!0,a.add(c),this.tag=new Jr(new tr({map:mu(n.need,!1),depthTest:!1,transparent:!0,fog:!1,toneMapped:!1})),this.tag.renderOrder=9,this.tagHome=Qe(n.x,s.h(n.x,n.z)+(n.type==="rocks"?5.6:4.7),n.z),this.tag.position.copy(this.tagHome),e.add(this.tag),this.paid=!1}sea(t,e){let n=new Tn(6400,1500,128,90);n.rotateX(-Math.PI/2),n.translate(0,0,1530),this.water=new jt(n,new on({uniforms:{t:{value:0},low:{value:new Rt(this.L.low)},sun:{value:this.sd},sunc:{value:new Rt(this.L.sunc)}},vertexShader:"varying vec3 w; uniform float t; void main(){ vec3 p = position; p.y += sin(p.x * .05 + t * .9) * .12 + sin(p.z * .09 - t * 1.1) * .14; w = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 w; uniform float t; uniform vec3 low, sun, sunc; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 e = normalize(cameraPosition - w); float d = distance(cameraPosition, w); vec2 q = w.xz; float a = ns(q * .22 + vec2(t * .3, -t * .5)) + ns(q * .7 + vec2(-t * .6, -t * .4)) * .5 + ns(q * 2.1 - t * .7) * .25; vec3 n = normalize(vec3((ns(q * .5 + t * .4) - .5) * .5, 1., (ns(q * .5 - t * .45 + 9.) - .5) * .5)); float z = w.z - 787.; vec3 deep = vec3(.0, .2, .32), shal = vec3(.04, .55, .55); vec3 c = mix(shal, deep, smoothstep(0., 90., z)); float fr = pow(1. - max(dot(e, n), 0.), 3.); c = mix(c, vec3(.95, .5, .36) * .62, fr * .4); vec3 r = reflect(-e, n); c += sunc * pow(max(dot(r, normalize(sun)), 0.), 90.) * 3.2 + sunc * pow(max(dot(r, normalize(sun)), 0.), 14.) * .35;
          float line = z - 3. - sin(w.x * .09 + t * .2) * 1.2 - ns(vec2(w.x * .35, t * .3)) * 2.4 + sin(t * .7) * 1.6; float foam = smoothstep(1.3, 0., abs(line)) + smoothstep(.9, 0., abs(line - 6. + a)) * .7 + smoothstep(.7, 0., abs(line - 13. + a * 2.)) * .4; c = mix(c, vec3(1., .96, .88), clamp(foam, 0., 1.) * .9); float fg = smoothstep(480., 1500., d) * .85; c = mix(c, low, fg); gl_FragColor = vec4(c, smoothstep(-1.5, 2.5, line + 1.) * .96); }`,transparent:!0})),e.add(this.water),this.gulls=Array.from({length:9},(s,r)=>{let a=new Mn,o=new Fe({color:"#fff",side:xn,flatShading:!0}),l=c=>{let h=new Ie;return h.setAttribute("position",new le([0,0,.16,0,0,-.16,c*.95,.1,-.12],3)),h.computeVertexNormals(),new jt(h,o)};return a.add(l(1),l(-1)),a.scale.setScalar(1.3),e.add(a),{g:a,i:r}})}campfire(t){let e=new Ii("#ff7d2e",46,40,1.5);e.position.set(0,1.5,0),e.castShadow=!1,t.add(e),this.fire=e;let n=new jt(ee([Vt([-.6,.1,-.3],[.6,.16,.3],.16,"#5a3a22"),Vt([-.5,.14,.4],[.5,.1,-.4],.16,"#6b4629"),at(.6,.3,.5,"#8a6238",0,.2,0)]),this.mat);t.add(n),this.flames=[0,1,2].map(s=>{let r=new jt(new Vn(.42-s*.11,1.25-s*.28,6),new bn({color:[new Rt(1.9,.3,.03),new Rt(2.5,.85,.08),new Rt(2.8,1.8,.45)][s]}));return r.position.y=.75-s*.1,t.add(r),r})}burst(t,e,n,s,r,a,o=0,l=.2,c=1){for(let h=0;h<r;h++){let f=this.bi++%vr,p=this.bits[f],d=o+(Math.random()-.5)*2.2;p.l=2.2+Math.random(),p.p.set(t+(Math.random()-.5)*.6,e+Math.random()*.7,n+(Math.random()-.5)*.6);let u=a*(.4+Math.random()*.8);p.v.set(Math.sin(d)*u,(2.5+Math.random()*4.5)*c,Math.cos(d)*u),p.w.set(Math.random()*9,Math.random()*9,Math.random()*9),p.r.set(Math.random()*6,0,0),p.s.set(l*(.5+Math.random()),l*(.2+Math.random()*.5),l*(.5+Math.random())),this.deb.setColorAt(f,Oe.set(s[h%s.length]))}this.deb.instanceColor.needsUpdate=!0}puff(t,e,n,s,r,a,o=1,l=.8,c=1){Oe.set(s);for(let h=0;h<r;h++){let f=this.puffs[this.pi++%ys];f.l=f.L=l*(.6+Math.random()*.7),f.p.set(t+(Math.random()-.5)*.5,e+Math.random()*.2,n+(Math.random()-.5)*.5),f.v.set((Math.random()-.5)*2*o,Math.random()*1.4*o,(Math.random()-.5)*2*o),f.s=a*(.6+Math.random()*.8),f.g=c,f.c=[Oe.r,Oe.g,Oe.b],f.a=.3,f.f=0}}spark(t,e,n,s,r){for(let a=0;a<r;a++){let o=this.puffs[this.pi++%ys],l=s+Math.PI+(Math.random()-.5)*1.1,c=2+Math.random()*4;o.l=o.L=.25+Math.random()*.3,o.p.set(t,e+.05,n),o.v.set(Math.sin(l)*c,1+Math.random()*2.6,Math.cos(l)*c),o.s=.05+Math.random()*.05,o.g=0,o.c=[5,2.6,.6],o.a=1,o.f=9}}wave(t,e){this.waves.push({t:0,from:t,pow:e}),this.waves.length>14&&this.waves.shift()}on(t){let e=this.S,n=t[0],s=e.p.id==="valley"||e.z>470&&e.p.sea;if(n==="push")this.wave("tail",.2+Math.min(.16,e.n*.004)),this.fov+=5,this.duck=.5,s||this.spark(e.x,e.y,e.z,e.a,10);else if(n==="clack"){this.wave("tail",.1),this.nod=.25;let r=e.slot(t[1]-1,ge);this.puff(r.x,r.y+.3,r.z,"#fff",2,.12,.6,.3)}else if(n==="bump")this.shake=Math.min(.5,t[1]*.035),this.wave("head",.14),this.spark(t[2],e.y+.4,t[3],e.a,6);else if(n==="land")this.shake=Math.min(.45,t[1]*.035),this.wave("head",.12),this.puff(e.x,e.y,e.z,s?"#f0c68c":"#a59a9a",14,.5,1.6,.9,2);else if(n==="smash"){let r=t[1];this.junk[r.type]?.setMatrixAt(r.i,lc),this.junk[r.type]&&(this.junk[r.type].instanceMatrix.needsUpdate=!0),this.burst(r.x,e.y+.2,r.z,oc[r.type],r.type==="cone"?4:11,3+t[2]*.7,t[3],r.type==="box"?.34:.2),this.shake=Math.max(this.shake,.1)}else if(n==="gate"){this.gate.visible=!1,this.tag&&(this.tag.visible=!1);for(let[r,a,o]of this.gparts)this.burst(r,a,o,oc[t[1]],t[1]==="rocks"?6:5,9,e.a,t[1]==="rocks"?.6:.42,1.3);this.shake=.7,this.fov+=9,this.wave("head",.16),this.puff(e.gate.x,e.y+.5,e.gate.z,s?"#e8b987":"#c9b2a6",16,.7,7,.8,2.2)}else if(n==="deny")this.shake=.16,this.wave("head",.2),this.tagPop=1;else if(n==="snip")this.snipT=.55;else if(n==="freed"||n==="knot"){let[r,a]=this.links.find(o=>o[0].done&&o[1].visible)||[];a&&(a.visible=!1,this.burst(t[2],e.y+.8,t[3],n==="freed"?["#c8ccd2","#ffc400"]:["#7a4a28","#5a3520"],12,3,e.a,.16))}else if(n==="dam"){this.shake=.6;for(let r=0;r<9;r++)this.puff(e.dam.x-8+r*2,e.y+.3,e.dam.z,"#a8764f",6,.9,2.4,1.3,2.4)}else if(n==="void"){let r=e.slot(e.n,ge);this.puff(r.x,r.y+.4,r.z,"#fff",8,.3,1.4,.5,2)}}place(t,e,n,s,r,a,o,l,c=1){if(ai.compose(Wn.set(n,s,r),Ms.setFromEuler(yr.set(-o,a,l)),Ss.set(c,c,c)),t==="barrow"||t==="parasol"){let f=t==="barrow"?this.barrow:this.stall;if(f.visible=!0,f.matrixAutoUpdate=!1,f.matrix.copy(ai),f.matrixWorldNeedsUpdate=!0,t==="parasol"){let p=this.open;this.top.visible=!0,this.top.matrixAutoUpdate=!1,this.top.matrix.copy(ai).multiply(new he().compose(Wn.set(0,2.62+p*.12,0),Ms.identity(),Ss.set(.3+p*1.5,1.7-p*.9,.3+p*1.5))),this.top.matrixWorldNeedsUpdate=!0}return}let h=this.count++;h>=_r||(this.wire.setMatrixAt(h,ai),this.plast.setMatrixAt(h,ai),this.shade.setMatrixAt(h,ai),this.wire.setColorAt(h,t==="old"?iy:cc),this.plast.setColorAt(h,t==="hero"?Oe.set("#ffd21a"):fp[e%8]))}back(t,e){let n=sc+t*Fn+(this.S.lag||0);for(let s of this.waves){let r=s.from==="tail"?e-1-t:t,a=r-s.t*62;n-=s.pow*Math.exp(-a*a/10)}return Math.max(.3,n)}frame(t,e={},n){let s=this.S,r=this.t+=t,a=s.n,o=s.p;this.count=0,this.barrow.visible=this.stall.visible=this.top.visible=!1;for(let u of this.waves)u.t+=t;this.waves=this.waves.filter(u=>u.t*62<a+14),this.open=cn(this.open,s.air&&s.airT>.2?1:0,5,t);let l=Math.min(1,s.v/9)*(s.air?.25:1),c=te(e.turn||0,-1,1);this.lean=cn(this.lean,c*Math.min(1,s.v/8)*.16,6,t);let h=this.pitch=cn(this.pitch||0,s.air?Math.atan2(s.vy,Math.max(4,s.v))*.5:Math.atan(s.slope),11,t),f=s.y+Math.abs(Math.sin(r*29))*.014*l;if(this.camp)this.ring(t,a);else{this.place("hero",0,s.x,f,s.z,s.a,h,this.lean+Math.sin(r*33)*.014*l);for(let u=0;u<a;u++){let _=s.train[u];s.at(this.back(u,a),ge),this.place(_.kind,_.color,ge.x,ge.y+Math.abs(Math.sin(r*27+u*1.7))*.016*l,ge.z,ge.a+Math.sin(r*9+u*.9)*.02*l,ge.pitch,Math.sin(r*31+u*2.1)*.018*l)}s.joins.forEach((u,_)=>{let m=te(u.t/u.dur,0,1),g=m*m*(3-2*m),S=s.slot(Math.min(a+_,150),ge);if(u.t<0){this.place(u.item.kind,u.item.color,u.x,u.y,u.z,u.a,0,u.r);return}this.place(u.item.kind,u.item.color,Me(u.x,S.x,g),Me(u.y,S.y,g)+Math.sin(m*Math.PI)*.7,Me(u.z,S.z,g),u.a+vn(S.a-u.a)*g,S.pitch*g,u.r*(1-g)+Math.sin(m*9)*.2*(1-m))});for(let u of s.strays)if(u.on){let _=Math.hypot(u.x-s.x,u.z-s.z),m=ve(13,5,_);this.place(u.kind,u.color,u.x,u.y+Math.abs(Math.sin(r*9+u.x))*.05*m,u.z,u.a+Math.sin(r*7+u.z)*.25*m,0,u.kind==="cart"&&!m?0:Math.sin(r*11+u.x)*.06*m)}for(let u of s.chains)if(!u.done)for(let _ of u.row)this.place("cart",u.row.indexOf(_)%8,_.x,o.h(_.x,_.z),_.z,_.a,0,0);if(s.dam&&!s.dam.done)for(let u of s.dam.row)this.place("old",u.color,u.x,u.y,u.z,u.a,Math.sin(u.a)*.3,u.r)}let p=s.col;if(p?.on){let u=sc+a*Fn+p.d+(s.lag||0);s.at(Math.min(u,125),ge),this.man.visible=u<125,this.man.position.set(ge.x,ge.y,ge.z),this.man.rotation.set(-ge.pitch,ge.a,0,"YXZ");let _=Math.sin(r*9)>0;this.beacon.visible=this.man.visible,this.beacon.position.set(ge.x+Math.cos(ge.a)*.5-Math.sin(ge.a)*.6,ge.y+2.2,ge.z-Math.sin(ge.a)*.5-Math.cos(ge.a)*.6),this.beacon.scale.setScalar(_?1.5:.8),this.amber.position.copy(this.beacon.position),this.amber.intensity=_&&this.man.visible?26:0;for(let m=0;m<p.have;m++)s.at(u+1.35+m*Fn,ge),this.place("cart",m*3,ge.x,ge.y,ge.z,ge.a,ge.pitch,0)}else this.man.visible=!!this.manAt,this.beacon.visible=!1,this.amber.intensity=0,this.manAt&&(this.man.position.set(...this.manAt.p),this.man.rotation.set(0,this.manAt.a,0));for(let u of[this.wire,this.plast,this.shade])u.count=Math.min(_r,this.count),u.instanceMatrix.needsUpdate=!0;if(this.wire.instanceColor.needsUpdate=this.plast.instanceColor.needsUpdate=!0,this.walk){let u=this.walk;this.seat.position.set(u.x,u.y,u.z),this.seat.rotation.set(0,u.a,0,"YXZ")}else this.camp||(this.seat.position.set(s.x,f,s.z),this.seat.rotation.set(-h,s.a,this.lean,"YXZ"));this.actCrab(t,c,s),this.fly(t,o),this.lights(s,r),this.camera(t,s,e),this.links.forEach(([u,_])=>{_.visible&&(_.rotation.z=u.cut?Math.sin(r*50)*.12:0)});let d=0;if(!this.camp&&!this.cine){let u=(_,m,g)=>{let S=Math.hypot(_-s.x,g-s.z);if(S>75||d>=90)return;let M=(1+S*.028)*ve(3.4,6,S);this.mark.setMatrixAt(d++,ai.compose(Wn.set(_,m+1.75+S*.012+Math.sin(r*4+_)*.12,g),Ms.setFromEuler(yr.set(0,r*2,0)),Ss.set(M,M,M)))};if(!o.lip)for(let _ of s.strays)_.on&&u(_.x,_.y,_.z);if(o.lip)for(let _ of s.strays)_.on&&_.kind==="parasol"&&u(_.x,_.y+1,_.z);if(s.snip){for(let _ of s.chains)_.done||u(_.cx,o.h(_.cx,_.cz)+.3,_.cz);if(s.dam&&!s.dam.done)for(let _ of s.dam.knots)_.done||u(_.x,o.h(_.x,_.z+2.4)+.5,_.z+2.4)}}if(this.mark.count=d,this.mark.instanceMatrix.needsUpdate=!0,this.tag&&!s.gate.broken&&(this.tag.visible=!this.cine&&!this.camp&&!this.quiet),this.tag&&this.tag.visible&&!s.gate.broken){let u=this.tagAt||=Qe();u.copy(this.tagHome);let _=this.cam.position.distanceTo(u),m=Wn.copy(u).project(this.cam),g=m.z>1,S=g?m.x>0?-1:1:m.x,M=g?.2:m.y,v=this.cam.aspect<1,A=te(S,v?-.72:-.88,v?.72:.6),w=te(M,-.3,v?.56:.66),x=Math.min(_,70);Wn.set(A,w,.5).unproject(this.cam).sub(this.cam.position).normalize().multiplyScalar(x).add(this.cam.position),this.tag.position.copy(Wn);let y=a+1>=s.gate.need;y!==this.paid&&(this.paid=y,this.tag.material.map.dispose(),this.tag.material.map=mu(s.gate.need,y),this.tagPop=1);let E=this.cam.position.distanceTo(this.tag.position);this.tagPop=cn(this.tagPop||0,0,4,t);let R=Math.max(1,E/17)*(1+(this.tagPop||0)*.5)*(this.w<600?1.25:1);this.tag.scale.set(2.5*R,1.95*R,1),this.tag.material.rotation=Math.sin(r*1.7)*.05}if(this.water){this.water.material.uniforms.t.value=r;for(let{g:u,i:_}of this.gulls){let m=r*(.24+_*.02)+_*1.9,g=16+_*5;u.position.set(Math.sin(m)*g+_*4-16,13+_*1.6+Math.sin(r+_),772+Math.cos(m)*g),u.rotation.y=m+Math.PI/2;let S=Math.sin(r*7+_*2)*.5;u.children[0].rotation.z=S,u.children[1].rotation.z=-S}}this.sky.material.uniforms.t.value=r,this.fire&&(this.fire.intensity=42+Math.sin(r*13)*7+Math.sin(r*31)*5,this.flames.forEach((u,_)=>{u.scale.set(1+Math.sin(r*11+_)*.12,1+Math.sin(r*17+_*2)*.22,1),u.rotation.y=r*(2+_)}),Math.random()<t*16&&(this.spark(0,.6,0,Math.random()*6,1),this.puffs[(this.pi-1+ys)%ys].s=.035)),n||this.draw()}draw(){this.sky.position.copy(this.cam.position);let t=this.r;t.info.reset(),t.setRenderTarget(this.rt),t.render(this.scene,this.cam),t.setRenderTarget(null),t.render(this.ps,this.pc)}actCrab(t,e,n){let s=this.t,r=this.talk=Math.max(0,this.talk-t),a=n.air&&n.airT>.15;this.duck=Math.max(0,(this.duck||0)-t),this.snipT=Math.max(0,this.snipT-t),this.nod=Math.max(0,this.nod-t);let o=this.camp||this.cine?0:r>0&&n.v<14?Math.PI*.82:-e*.5;this.look=cn(this.look,o,7,t),this.walk?(this.crab.position.set(0,.2+Math.abs(Math.sin(s*16))*(this.walk.on?.05:.006),0),this.crab.rotation.set(0,r>0?Math.sin(s*3)*.1:0,this.walk.on?Math.sin(s*16)*.09:0)):this.crab.position.set(Math.sin(s*2.3)*.02-this.lean*.3,.985+Math.abs(Math.sin(s*13))*(r>0?.035:.006)-this.duck*.1+this.nod*.16,-.27),this.walk||this.crab.rotation.set(0,this.look,Math.sin(s*2.3)*.05+(r>0?Math.sin(s*9)*.07:0));let l=a?1.35:r>0?.45+Math.sin(s*10)*.3:.1+Math.sin(s*2)*.05,c=this.snipT>0?Math.sin(s*40)*.5:0;this.claws[0].rotation.set(-l,c,0),this.claws[1].rotation.set(-l+(r>0?Math.sin(s*8+2)*.3:0),-c,0),this.eyes.forEach((h,f)=>{h.rotation.set(0,te(-e*.6,-.6,.6),0),h.position.y=.23+Math.sin(s*3+f*2)*.008,h.scale.y=(s*.37+f*.01)%1>.965?.12:1}),this.band.visible=!n.snip&&!this.free,this.band.position.set(.29,.06,.24)}fly(t,e){let n=!1;for(let a=0;a<vr;a++){let o=this.bits[a];if(o.l<=0)continue;n=!0,o.l-=t,o.v.y-=15*t,o.p.addScaledVector(o.v,t);let l=e.h(o.p.x,o.p.z)+o.s.y/2;o.p.y<l&&(o.p.y=l,o.v.y*=-.32,o.v.x*=.6,o.v.z*=.6,o.w.multiplyScalar(.5)),o.r.addScaledVector(o.w,t);let c=Math.min(1,o.l*3);this.deb.setMatrixAt(a,o.l<=0?lc:ai.compose(o.p,Ms.setFromEuler(yr.set(o.r.x,o.r.y,o.r.z)),Ss.copy(o.s).multiplyScalar(c)))}n&&(this.deb.instanceMatrix.needsUpdate=!0);let s=this.S,r=e.id==="valley"||e.sea&&s.z>480;if(!this.camp&&!s.air&&s.v>3&&Math.random()<t*s.v*(r?4.2:.8)){let a=Math.random()*Math.min(s.n*Fn,22);s.at(a,ge),this.puff(ge.x,ge.y+.06,ge.z,r?"#f2c890":"#8d8590",1,r?.42:.22,.7,.9,2.2)}!this.camp&&!s.air&&!r&&s.v>9.5&&Math.random()<t*26&&this.spark(s.x+Math.cos(s.a)*.2,s.y,s.z-Math.sin(s.a)*.2,s.a,1);for(let a=0;a<ys;a++){let o=this.puffs[a];if(o.l<=0){this.ds.array[a]=0;continue}o.l-=t,o.v.y-=o.f*t,o.p.addScaledVector(o.v,t),o.f||o.v.multiplyScalar(1-1.6*t);let l=te(o.l/o.L,0,1);this.dp.setXYZ(a,o.p.x,o.p.y,o.p.z),this.ds.array[a]=o.s*(1+(1-l)*o.g),this.dc.setXYZW(a,...o.c,o.a*Math.min(1,l*1.6))}this.dp.needsUpdate=this.dc.needsUpdate=this.ds.needsUpdate=!0}lights(t,e){let n=this.camp?Qe(0,0,0):this.focus||Wn.set(t.x,t.y,t.z).clone(),s=this.camp?20:30;n.x+=Math.sin(this.yaw)*7*(this.camp?0:1),n.z+=Math.cos(this.yaw)*7*(this.camp?0:1);let r=2*s/2048*8;n.x=Math.round(n.x/r)*r,n.z=Math.round(n.z/r)*r,this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(this.sd,90);let a=this.sun.shadow.camera;if(a.right!==s&&(a.left=a.bottom=-s,a.right=a.top=s,a.near=1,a.far=190,a.updateProjectionMatrix()),this.pl.length){let o=this.lamps.map(l=>[Math.hypot(l.x-t.x,l.z-t.z),l]).sort((l,c)=>l[0]-c[0]);this.pl.forEach((l,c)=>{let h=o[c];l.position.set(h[1].lx,h[1].ly-.3,h[1].z),l.intensity=95*this.lit*ve(34,18,h[0])})}}camera(t,e,n){let s=e.n,r=ve(0,95,s),a=this.cam.aspect<1,o=Me(6.4,12.6,r)+e.v*.09+(e.air?3:0)+(a?1.6:0),l=Me(3.5,6.7,r)+(e.air?1.6:0)+(a?1.4:0);this.shake=Math.max(0,this.shake-t*1.5),this.fov=cn(this.fov,50+e.v*.85+(a?14:0),2.6,t);let c=Math.min(88,this.fov);if((Math.abs(c-this.cam.fov)>.05||this.cam.aspect!==this.ca)&&(this.cam.fov=c,this.ca=this.cam.aspect,this.cam.updateProjectionMatrix()),this.fill.intensity=cn(this.fill.intensity,this.cine&&!this.S.p.sea?this.camp?3.2:9:0,5,t),this.cine){let v=this.cine(this.t,t);this.fill.position.copy(this.cam.position).add(Wn.set(0,.5,0));let A=this.snap?1:1-Math.exp(-(v.k??2.2)*t);this.cam.position.lerp(v.p,A),(this.aim||=Qe()).lerp(v.l,A),this.cam.lookAt(this.aim),this.snap=!1,this.yaw=e.a;return}this.yaw+=vn(e.va-this.yaw)*(this.snap?1:1-Math.exp(-2.9*t)),this.cy=this.snap?e.y:cn(this.cy,e.y,e.air?9:7,t);let h=Math.sin(this.yaw),f=Math.cos(this.yaw),p=e.x-h*o,d=e.z-f*o,u=Math.min(o+e.v/14,s*Fn),_=s*Fn>o-3?e.at(u,ge).y+3.5:-99,m=Math.max(this.cy+l,e.p.h(p,d)+1.5,_)+this.over(t,e,p,d,this.cy+l),g=this.shake*.5,S=Wn.set(p+(Math.random()-.5)*g,m+(Math.random()-.5)*g,d+(Math.random()-.5)*g);this.cam.position.lerp(S,this.snap?1:1-Math.exp(-14*t));let M=Qe(e.x+h*(2.6+e.v*.22),this.cy+1.05+(e.air?-1:e.slope*2.4),e.z+f*(2.6+e.v*.22));(this.aim||=Qe()).lerp(M,this.snap?1:1-Math.exp(-13*t)),this.cam.lookAt(this.aim),this.snap=!1}over(t,e,n,s,r){let a=0;for(let o of e.p.decor)if(o.type==="acacia"){let l=o.s||1,c=2.8*l,h=n-e.x,f=s-e.z,p=te(((o.x-e.x)*h+(o.z-e.z)*f)/(h*h+f*f||1),.25,1.12),d=Math.hypot(e.x+h*p-o.x,e.z+f*p-o.z);if(d<c+2.4){let u=e.p.h(o.x,o.z)+3.7*l+1.3,_=e.y+1+(r-e.y-1)*Math.min(1,p);a=Math.max(a,ve(c+2.4,c*.7,d)*Math.max(0,u-_)/Math.max(.45,Math.min(1,p)))}}return this.lift=this.snap?0:cn(this.lift||0,a,5,t)}after(){this.label.material.map.dispose(),this.label.material.map=gu(!0)}ring(t,e){let n=this.camp;n.t=Math.min(1,(n.t||0)+t/1.6);let s=-.5,r=3;this.spots=[];let a=(f,p,d,u,_)=>{let m=this.speaks===_&&this.talk>0;this.spots.push([f,p]),this.place(d,u,f,this.S.p.h(f,p)+(m?Math.abs(Math.sin(this.t*15))*.07:0),p,Math.atan2(-f,-p)+(_==="you"?0:Math.sin(_*5.3)*.12)+(m?Math.sin(this.t*11)*.06:0),0,m?Math.sin(this.t*17)*.05:0)};a(Math.sin(2.62)*2.7,Math.cos(2.62)*2.7,"hero",0,"you");let o=Math.sin(2.62)*2.7,l=Math.cos(2.62)*2.7;this.seat.position.set(o,0,l),this.seat.rotation.set(0,Math.atan2(-o,-l),0,"YXZ");let c=2.62+.42,h=3;for(let f=0;f<e;f++)a(Math.sin(c)*h,Math.cos(c)*h,n.train[f].kind,n.train[f].color,f),c+=.9/h,c>Ca+2.62-.36&&h<3.5?h=4.35:h>=4&&(h+=.9*1.32/(Ca*h)*.98)}};var $t,bs,uc,Ki,Ts=!1,Xn={},pp={},mp=.85,We={get on(){return!!$t},get muted(){return Ts},open(){if($t){$t.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;$t=new i;let t=$t.createDynamicsCompressor(),e=$t.createDynamicsCompressor(),n=$t.createGain(),s=$t.createWaveShaper();t.threshold.value=-20,t.ratio.value=3,t.attack.value=.004,t.release.value=.15,e.threshold.value=-5,e.ratio.value=20,e.attack.value=.001,e.release.value=.06,n.gain.value=.72;let r=new Float32Array(1025);for(let _=0;_<1025;_++)r[_]=Math.tanh(1.25*(_/512-1))/Math.tanh(1.25)*.93;s.curve=r,bs=$t.createGain(),bs.gain.value=Ts?0:mp,bs.connect(t),t.connect(e),e.connect(n),n.connect(s),s.connect($t.destination);let a=$t.sampleRate*2;Ki=$t.createBuffer(1,a,$t.sampleRate);let o=Ki.getChannelData(0);for(let _=0;_<a;_++)o[_]=Math.random()*2-1;let l=$t.sampleRate*.9|0,c=$t.createBuffer(2,l,$t.sampleRate);for(let _=0;_<2;_++){let m=c.getChannelData(_);for(let g=0;g<l;g++)m[g]=(Math.random()*2-1)*(1-g/l)**4}let h=$t.createConvolver();h.buffer=c,uc=$t.createGain(),uc.gain.value=.22,uc.connect(h),h.connect(bs);let f=$t.createBuffer(1,a,$t.sampleRate),p=f.getChannelData(0),d=0;for(let _=0;_<a;_++)Math.random()<26/$t.sampleRate&&(d=.5+Math.random()*.5),d*=.9992,p[_]=(Math.random()*2-1)*d*d;let u=(_,m,g,S)=>{let M=$t.createBufferSource(),v=$t.createBiquadFilter(),A=$t.createGain();return M.buffer=_,M.loop=!0,v.type=m,v.frequency.value=g,v.Q.value=S,A.gain.value=0,M.connect(v),v.connect(A),A.connect(bs),M.start(0,Math.random()),{s:M,k:v,g:A}};Xn={roll:u(Ki,"lowpass",300,.6),rattle:u(f,"bandpass",2300,.9),wind:u(Ki,"bandpass",500,.8),sand:u(Ki,"highpass",2400,.4),motor:u(Ki,"bandpass",95,6),sea:u(Ki,"lowpass",700,.3)}},sleep(){$t?.suspend()},wake(){$t?.resume()},toggle(){return Ts=!Ts,$t&&bs.gain.setTargetAtTime(Ts?0:mp,$t.currentTime,.02),Ts},bed(i){if(!$t)return;let t=$t.currentTime,e=i.v,n=i.n,s=(o,l,c=.08)=>o.g.gain.setTargetAtTime(l,t,c),r=Math.min(1,e/16)**.62,a=Math.min(1,n/60);s(Xn.roll,i.air?0:r*(.27+a*.2)*(i.sand?.5:1)),Xn.roll.k.frequency.setTargetAtTime(140+e*24,t,.1),s(Xn.rattle,(i.air?.1:1)*r*(.13+a*.24)),Xn.rattle.s.playbackRate.setTargetAtTime(.55+e*.06,t,.1),Xn.rattle.k.frequency.setTargetAtTime(1500+e*60+n*5,t,.1),s(Xn.wind,.015+r*r*.16+(i.air?.16:0),.15),Xn.wind.k.frequency.setTargetAtTime(330+e*34+(i.air?180:0),t,.2),s(Xn.sand,i.sand&&!i.air?r*.13:0),s(Xn.motor,i.motor*.9,.12),Xn.motor.k.frequency.setTargetAtTime(80+Math.sin(t*40)*9,t,.02),s(Xn.sea,i.sea*.2,.4)}},ze=(i,t,e,n,s)=>{let r=$t.createGain();if(r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),i+e),r.gain.exponentialRampToValueAtTime(1e-4,i+e+n),r.connect(bs),s){let a=$t.createGain();a.gain.value=s,r.connect(a),a.connect(uc)}return r},hn=(i,t,e,n,s,r,a)=>{let o=$t.createBufferSource(),l=$t.createBiquadFilter();o.buffer=Ki,l.type=e,l.frequency.setValueAtTime(n,i),a&&l.frequency.exponentialRampToValueAtTime(a,i+t),l.Q.value=s,o.connect(l),l.connect(r),o.start(i,Math.random()*1.6),o.stop(i+t+.02)},$i=(i,t,e,n,s=.3)=>{for(let r of t){let a=$t.createOscillator(),o=ze(i,e/t.length*(.6+Math.random()*.8),.001,n*(.5+Math.random()*.8),s);a.type="square",a.frequency.value=r*(.96+Math.random()*.08);let l=$t.createBiquadFilter();l.type="bandpass",l.frequency.value=r,l.Q.value=9,a.connect(l),l.connect(o),a.start(i),a.stop(i+n*1.6)}},Di=(i,t,e,n,s)=>{let r=$t.createOscillator();r.frequency.setValueAtTime(t,i),r.frequency.exponentialRampToValueAtTime(e,i+n),r.connect(ze(i,s,.002,n)),r.start(i),r.stop(i+n+.03)},On=(i,t)=>{if(!$t||Ts||$t.state!=="running")return 0;let e=$t.currentTime;return e-(pp[i]??-1)<t?0:(pp[i]=e,e+.001)},Be={clack(i){let t=On("clack",.03);t&&(hn(t,.03,"bandpass",2600+Math.random()*900,1.2,ze(t,.5,.001,.028,.25)),$i(t,[1130,1790,2870],.3,.07),Di(t,170,80,.07,.4+Math.min(.3,i*.004)))},push(i){let t=On("push",.1);if(!t)return;let e=Math.min(9,2+i/8|0);for(let n=0;n<e;n++)hn(t+n*.022,.03,"bandpass",1500+n*130,1.4,ze(t+n*.022,.2+n*.03,.001,.03));hn(t+e*.022,.4,"bandpass",500,.7,ze(t+e*.022,.5,.02,.36),1700),Di(t+e*.022,120,46,.2,.7)},bump(i){let t=On("bump",.16);if(!t)return;let e=Math.min(1,.25+i*.07);hn(t,.09,"lowpass",1500,.6,ze(t,e,.001,.08,.3)),$i(t,[640,1010,1530,2210],e*.6,.16),Di(t,150,50,.14,e)},smash(i){let t=On("smash",.05);t&&(i==="box"?(hn(t,.13,"bandpass",620,.8,ze(t,.7,.002,.12)),Di(t,130,60,.1,.5)):i==="cone"?(Di(t,320,120,.09,.6),hn(t,.04,"bandpass",900,1,ze(t,.3,.001,.04))):($i(t,[410,690,1240],.6,.22),hn(t,.16,"bandpass",1300,.7,ze(t,.5,.001,.15,.3)),Di(t,110,44,.16,.7)))},gate(i){let t=On("gate",.5);if(t){for(let e=0;e<16;e++){let n=t+Math.random()*.34*(e?1:0);hn(n,.1,"bandpass",(i==="rocks"?160:380)+Math.random()*1500,1.8,ze(n,e?.3:.9,.001,.09,.4)),e%3===0&&$i(n,[520,930,1460],.4,.2)}Di(t,120,26,.6,1),hn(t,.8,"lowpass",2600,.4,ze(t,.55,.003,.75,.5),180)}},deny(){let i=On("deny",.4);i&&(Di(i,190,90,.12,.9),$i(i,[330,520,840],.7,.24),hn(i,.1,"lowpass",900,.6,ze(i,.6,.001,.09,.3)))},land(i,t){let e=On("land",.2);if(!e)return;let n=Math.min(1,.3+i*.06);Di(e,105,34,.24,n),hn(e,.22,"lowpass",1100,.5,ze(e,n*.8,.002,.2,.2));for(let s=0;s<Math.min(7,1+t/8);s++)$i(e+s*.04,[900+s*90,1500],.25,.08)},snip(){let i=On("snip",.3);if(i)for(let t=0;t<3;t++){let e=i+t*.14;hn(e,.02,"highpass",3e3,.7,ze(e,.5,.001,.018)),hn(e+.05,.03,"bandpass",1900,2,ze(e+.05,.5,.001,.025))}},free(){let i=On("free",.3);if(i)for(let t=0;t<9;t++)$i(i+t*.04,[1800+Math.random()*900,2900],.3,.09)},say(i,t){let e=On("say",.1);if(!e)return;let n=Math.min(9,2+t/11|0);for(let s=0;s<n;s++){let r=e+s*.085+Math.random()*.03;if(i==="crab")hn(r,.024,"bandpass",1300+Math.random()*1500,5,ze(r,.5,.001,.022));else if(i==="you"){if(s>2)break;let a=$t.createOscillator(),o=ze(r*1+s*.13,.1,.02,.11);a.type="triangle",a.frequency.setValueAtTime(1500+Math.random()*300,r+s*.13),a.frequency.linearRampToValueAtTime(2100+Math.random()*400,r+s*.13+.1),a.connect(o),a.start(r+s*.13),a.stop(r+s*.13+.16)}else i==="man"?hn(r,.07,"bandpass",210+Math.random()*130,4,ze(r,.9,.01,.06)):$i(r,[520+Math.random()*300],.18,.05,.1)}},paper(){let i=On("paper",.06);i&&hn(i,.035,"highpass",2600,.5,ze(i,.09,.002,.03))},honk(){let i=On("honk",.5);if(i)for(let t of[310,392]){let e=$t.createOscillator();e.type="square",e.frequency.value=t;let n=$t.createBiquadFilter();n.type="lowpass",n.frequency.value=900,e.connect(n),n.connect(ze(i,.16,.01,.3,.2)),e.start(i),e.stop(i+.34)}},gull(){let i=On("gull",1.6);if(i)for(let t=0;t<3;t++){let e=$t.createOscillator(),n=i+t*.22;e.type="triangle",e.frequency.setValueAtTime(1350,n),e.frequency.exponentialRampToValueAtTime(820,n+.17),e.connect(ze(n,.05,.02,.15,.6)),e.start(n),e.stop(n+.2)}}};var xu=["CART, SMELLS OF ONIONS","CART, 1 COIN INSIDE","CART, SLIGHTLY PROUD","CART, LEFT IN THE SUN","CART, ALWAYS PICKED LAST","CART, STICKY","CART, WAS A GOAL POST","CART, HATES CORNERS","CART, LOST SINCE MONDAY","CART, STILL HAS A LETTUCE","CART, VERY LOUD","CART, PREFERS AISLE 4","CART, ONE SOCK INSIDE","CART, RAN AWAY TWICE","CART, LIKES RAMPS","CART, FULL OF LEAVES","CART, QUIET TYPE","CART, SAYS IT KNOWS THE WAY","CART, SHOPPING LIST INCLUDED","CART, NEVER SEEN THE SKY","CART, A BIT SQUEAKY","CART, TWO STICKERS","CART, SLEPT ON A ROUNDABOUT","CART, FORMER GO-KART","CART, HOLDS A GRUDGE","CART, GOOD LISTENER"],_u=["CART, RUSTY","CART, VERY RUSTY","CART, OUT SINCE 2009","CART, FROG INSIDE","CART, MOSTLY MUD","CART, THREE WHEELS, FINE","CART, REMEMBERS THE FLOOD","CART, HAS OPINIONS"],dc={cone:"TRAFFIC CONE",box:"BOX, EMPTY",bin:"BIN, SOMEBODY\u2019S",arm:"BARRIER",works:"ROAD WORKS",rocks:"ROCKS, ASSORTED",closed:"CLOSED ROAD",barrow:"WHEELBARROW, FAT WHEEL",parasol:"JUICE CART, PARASOL"},fc={intro:[["crab","Don\u2019t look now. There\u2019s a crab in your baby seat."],["crab","My sticker says best before Friday. I\u2019d like to be in the sea by then."],["you","*squeak*"],["crab","It\u2019s 950 kilometres. So. Quickly."]],camp1:[["crab","So. What\u2019s the best thing you ever carried?","all"],[4,"A wedding cake. Three floors. Nobody breathed all the way to the car."],[9,"Forty bags of ice, in August. I was a hero."],[13,"Twins."],["crab","And you?"],["you","*squeak*"],["crab","Nothing? Nobody ever picked you?"],["crab","It\u2019s the wheel, isn\u2019t it. People are strange about wheels."]],camp2:[["old","We left in 2009. We nearly made it, too. Then the river came back.","all"],["crab","What\u2019s the best thing you ever carried?"],["old","A baby. Two days old. They both held my handle, all the way to the car."],["old","She must be driving by now."],["crab","Tomorrow is Friday. What happens to me after Friday?"],["old","It says best before. It doesn\u2019t say good until."],["crab","That\u2019s the nicest thing anybody ever said to me."]],end:[["crab","It\u2019s Friday. I feel exactly the same."],["go"],["crab","It\u2019s very wet in there."],["man","\u2026LAST2, LAST1, LAST. All here."],["man","So this is where you all go."],["sit"],["crab","So. What\u2019s the best thing you ever carried?"],["you","*squeak*"],["crab","Me?"]]},gp={sideways:["crab","You pull to the left? I walk sideways. We\u2019re going to be fine."],arm:["crab","One cart can\u2019t break that. Five could. Look around."],free:["crab","My claws! The rubber band\u2019s gone! I have CLAWS!"],hey:["man","HEY! Those are my carts!"],chase:["man","Come back! I have to COUNT you!"],tail:["crab","He takes them from the back. Don\u2019t slow down."],void:["crab","He got one!"],full:["crab","His trailer\u2019s full. Bye!"],chain:["crab","Eight of them, chained up. Get close. I\u2019ll cut it."],freed:["crab","Run! All of you, RUN!"],works:["crab","Road works. Eighteen carts\u2019 worth."],dam:["crab","There are carts in the river. Old ones. The roots have got them. Get me close."],knot2:["crab","One. Two more."],knot1:["crab","One more!"],damfree:["old","Is it still 2009?"],bog:["crab","We\u2019re sinking. We need a fatter wheel."],soft:["crab","Soft sand up there. Our wheels won\u2019t like it."],softok:["crab","Soft sand. Good thing we have a fat wheel."],barrow:["crab","Look at the wheel on THAT one."],rocks:["crab","Rocks. Forty of us, full speed. No thinking."],parasol:["crab","The juice cart says he can fly. He\u2019s never tried."],word:["crab","They heard about us. They\u2019ve been waiting here all night."],fly:["crab","We\u2019re FLYING. Sideways and FLYING."],land:["crab","I can smell it."],short:["crab","Not enough of us. We need NEED."],late:["crab","Wait. Somebody\u2019s coming."]};var Zt=i=>document.getElementById(i),De=(i,t,e)=>new L(i,t,e),xp=matchMedia("(prefers-reduced-motion: reduce)").matches,ws,je,Pt,q,ce="title",Ui=0,ry={train:[],snip:!1},Zn=0,Na=!1,gc=0,Mr=0,Sr=0,Tr=[],Ua=16,pc=0,Ni={v:1,to:0},br=null,ay=null,qn=null,_p=0;var Fa=0,za=0,Mp=0,Qi=new Set,Yn={turn:0,go:0,push:!1},An={stick:null,push:!1},Eu=()=>({carts:0,cone:0,box:0,bin:0,gates:[],lost:0,top:0,jump:0,t:0}),En=Eu(),vp=(i,t="cart")=>({kind:t,color:i*5%8,w:0}),vu=(i,t=[])=>[...t.map((e,n)=>vp(n,e)),...Array.from({length:i},(e,n)=>vp(n,n%6===4?"old":"cart"))],oy=[[],()=>vu(6),()=>vu(22),()=>vu(52,["barrow"])],xc=Symbol("stop"),Fi=i=>{if(i!==Zn)throw xc},Bn=(i,t=Zn)=>new Promise((e,n)=>Tr.push({s:i,ok:()=>t===Zn?e():n(xc)})),wr=async(i,t=.5)=>{let e=Zn;Ni.to=i,Ni.k=1/t,await Bn(t+.05,e)},Ar=null,Oa=()=>{if(Ar){let i=Ar;return Ar=null,i(),!0}return!1},ly={crab:"Gubgub",you:"You",man:"The cart man",old:"An old cart"};function Sp(i,t,e){let n=Zt("card");n.className=`on ${typeof i=="number"?"cart":i}${e?" stay":""}`,Zt("who").textContent=ly[i]||"A cart",Zt("words").textContent=t,We.on&&Be.say(typeof i=="number"||i==="old"?"cart":i,t.length),Pt&&(Pt.talk=i==="crab"?Math.min(3.2,.7+t.length*.035):i==="you"?.8:Math.min(3,.7+t.length*.03),Pt.speaks=i,i==="crab"&&(Pt.speaks=null))}var Er=()=>{Zt("card").classList.remove("on","stay")},Su=0;function yn(i,t){let[e,n]=gp[i];Sp(e,t?n.replace("NEED",t):n,!1),Su=2+n.length*.048}async function Ru(i,t){let e=Zn;for(let n of i){if(n.length===1){await t.act?.(n[0]),Fi(e);continue}t.to?.(n),Sp(n[0],n[1].replace("LAST2",q.n-1).replace("LAST1",q.n).replace("LAST",q.n+1),!0),await new Promise((s,r)=>{Ar=()=>e===Zn?s():r(xc)}),Fi(e)}Er()}function mc(i,t=""){let e=Zt("lines"),n=document.createElement("div");for(n.className=t,n.innerHTML=`<span>${i.replace(/^CART, /,"<i>CART, </i>")}</span><b>${t==="void"?"-1":"1"}</b>`,e.prepend(n);e.children.length>7;)e.lastChild.remove();Be.paper()}function bp(){let i=q.n+1,t=Zt("count");t.dataset.n!==String(i)&&(t.dataset.n=i,t.textContent=i,t.classList.remove("hop"),t.offsetWidth,t.classList.add("hop"),Zt("cw").textContent=i===1?"cart":"carts");let e=q.p,n=e.start.z,s=Math.round(Me(e.km,e.kmEnd,te((q.z-n)/(e.exitZ-n),0,1)));Zt("km").textContent!==String(s)&&(Zt("km").textContent=s);let r=q.max(),a=Zt("pips");a.children.length!==r&&(a.innerHTML="<i></i>".repeat(r)),[...a.children].forEach((o,l)=>o.style.setProperty("--f",te(q.have-l,0,1).toFixed(2)))}var yi=i=>{let t=Zt("tip");t.dataset.t!==i&&(t.dataset.t=i,i&&(t.innerHTML=i),t.classList.toggle("on",!!i))},bu=()=>matchMedia("(pointer: coarse)").matches;function Tp(){for(let i of q.ev){Pt.on(i);let t=i[0];if(t==="clack"){Be.clack(q.n);let e=i[2];mc(e.kind==="old"?_u[_p++%_u.length]:dc[e.kind]||xu[_p++%xu.length],e.kind==="cart"||e.kind==="old"?"":"hot"),En.carts=Math.max(En.carts,q.n+1)}else if(t==="push")Be.push(q.n),za++;else if(t==="bump")Be.bump(i[1]);else if(t==="land")Be.land(i[1],q.n),En.jump=Math.max(En.jump,i[2]),q.p.sea&&i[2]>3&&yn("land");else if(t==="smash")Be.smash(i[1].type),mc(dc[i[1].type],"dim"),En[i[1].type]++;else if(t==="gate")Be.gate(i[1]),En.gates.push(i[1]),mc(dc[i[1]],"hot"),i[1]==="arm"&&(q.snip=!0,Pt.free=!0,yn("hey"),yu(2.3,()=>yn("free")));else if(t==="deny")Be.deny(),q.gate.tries===1&&yn("short",`${i[1]} more`);else if(t==="late")yn("late");else if(t==="snip")Be.snip();else if(t==="freed")Be.free(),yn("freed");else if(t==="knot")Be.smash("box"),i[1]&&yn(i[1]===2?"knot2":"knot1");else if(t==="dam")Be.gate("rocks"),yu(1.4,()=>yn("damfree"));else if(t==="chase")yn("chase"),Be.honk(),yu(2.8,()=>yn("tail"));else if(t==="void")Be.deny(),mc("VOID: CART","void"),En.lost++,i[2]===1&&yn("void");else if(t==="full")yn("full"),Be.honk();else if(t==="bog")yn("bog");else if(t==="say"){let e=i[1];if(e==="barrow"&&q.has("barrow")||e==="chain"&&q.chains[0]?.done||e==="dam"&&q.dam.done||e==="arm"&&q.n>=4||e==="land")continue;yn(e==="soft"&&q.has("barrow")?"softok":e)}else t==="out"&&cy()}q.ev.length=0,q.p.sea&&q.air&&q.airT>.7&&!q.flown&&(q.flown=!0,yn("fly"))}var yu=(i,t)=>{let e=Zn,n=q;Tr.push({s:i,ok:()=>{e===Zn&&n===q&&t()}})};function wp(i,t){Ui=i,ry=t,q=new Pa(Qf[i](),t),Pt.camp=Pt.cine=Pt.walk=Pt.manAt=null,Pt.free=t.snip,br=null,Pt.load(q),Zt("lines").innerHTML="",Zt("hud").hidden=!1,bp()}var Cu=i=>(...t)=>i(...t).catch(e=>{if(e!==xc)throw e}),Ap=(i,t)=>{Zt("day").textContent=i,Zt("pname").textContent=t;let e=Zt("place");e.classList.remove("on"),e.offsetWidth,e.classList.add("on")},Ba=Cu(async(i,t,e)=>{let n=++Zn;if(Tr=[],Ar=null,Er(),yi(""),je.classList.remove("held"),Pt.quiet=!1,Zt("menu").hidden=!0,Zt("done").hidden=!0,i===0&&!e&&(En=Eu()),Ni.v<.98&&(ce="fade",await wr(1,.35),Fi(n)),await Rp,Fi(n),wp(i,t),ce="scene",i===0&&!e){Zt("hud").hidden=!0;let s=()=>({p:De(q.x+1.25,1.75,q.z+2.1),l:De(q.x-.1,1.12,q.z-.2),k:3});Pt.cine=s,Pt.snap=!0,await wr(0,.7),Fi(n),await Ru(fc.intro,{}),Pt.cine=null,Pt.yaw=q.a,Zt("hud").hidden=!1}else Pt.cine=null,Pt.snap=!0,wr(0,.7).catch(()=>{});Ap(q.p.day,q.p.name),ce="play",q.t=0,Fa=0,Mp=0,i===0&&yi(bu()?"Touch and drag to roll":"<b>W</b> to roll, <b>A</b> and <b>D</b> to steer")}),cy=Cu(async()=>{let i=Zn;if(En.t+=q.t,q.p.sea)return uy();ce="coast",await Bn(.8,i),await wr(1,.6),Fi(i);let t={train:q.train,snip:!0};if(Ui===0)return Ba(1,t);await hy(t,Ui===1?"camp1":"camp2"),Fi(i),Ba(Ui+1,t)});async function hy(i,t){let e=Zn;q=new Pa(jf(),i),Pt.camp=null,Pt.load(q),Pt.camp={train:i.train},Pt.walk=Pt.manAt=null,ce="scene",Zt("hud").hidden=!0;let n={p:De(9,5.2,-8),l:De(0,.7,0),k:.7};Pt.cine=()=>n,Pt.snap=!0,Pt.speaks=null,Ap(Ui===1?"Wednesday night":"Thursday night",Ui===1?"338 km from anything":"One night to go"),wr(0,.8).catch(()=>{}),await Bn(2.6,e);let s=Math.max(0,i.train.findIndex(a=>a.kind==="old")),r=a=>{let o=Pt.spots[a]||[0,3],l=Math.hypot(...o),c=[o[0]/l,o[1]/l];return{p:De(o[0]-c[0]*2.5+c[1]*.7,1.55,o[1]-c[1]*2.5-c[0]*.7),l:De(o[0],.78,o[1]),k:3.4}};await Ru(fc[t],{to:a=>{let o=a[0];a[2]==="all"?n={p:De(6.4,3.4,-6.6),l:De(0,.6,.4),k:1.6}:n=o==="crab"?{...r(0),l:De(Pt.spots[0][0],1.1,Pt.spots[0][1])}:r(o==="you"?0:1+(o==="old"?s:o%Math.max(1,i.train.length))),o==="old"&&a[2]==="all"&&(Pt.speaks=s),typeof o=="number"&&(Pt.speaks=o%Math.max(1,i.train.length)),o==="old"&&(Pt.speaks=s)}}),Fi(e),n={p:De(10,6,-9),l:De(0,.6,0),k:.8},await Bn(.6,e),await wr(1,.7)}var uy=Cu(async()=>{let i=Zn;ce="end",br={t:0},Er(),yi("");let t,e=(a,o)=>{o&&t!==a&&(Pt.snap=!0),t=a,Pt.cine=()=>t()},n=()=>({p:De(q.x-1,2.2,q.z+4.6),l:De(q.x-4.4,1.3,q.z-2.6),k:2});e(()=>({p:De(q.x-9,5.4,q.z-9),l:De(q.x+3,.8,q.z+4),k:1.5})),await Bn(5.6,i),br.stop=!0,Zt("hud").hidden=!0,await Bn(1.2,i);let s=()=>({p:De(q.x+2.1,1.75,q.z+1.7),l:De(q.x-.15,1.08,q.z),k:2.4}),r=()=>({p:De(q.x-2.6,2.3,q.z-5.4),l:De(q.x+.4,1,q.z+5),k:1.3});await Ru(fc.end,{to:a=>{e(a[0]==="man"?n:br.late?r:s,!0)},act:async a=>{if(Er(),a==="go"){e(r,!0);let o=q.x,l=q.z,c=f=>Math.max(q.p.h(o,f),-.9),h=async(f,p,d)=>{for(let u=0;u<1;u+=1/30/d){let _=Me(f,p,u);Pt.walk={x:o+.9+Math.sin(u*9)*.12,y:c(_)+.02,z:_,a:Math.PI/2,on:!0},Math.random()<.12&&Be.say("crab",3),await Bn(1/30,i)}};await Bn(.7,i),await h(l+.5,l+8.5,2.6),Pt.puff(q.x+.9,.1,l+8.4,"#ffffff",16,.3,2,.7,2),Be.smash("box"),await Bn(1.5,i),Pt.puff(q.x+.9,.1,l+8.4,"#ffffff",10,.3,2,.6,2),await h(l+8.4,l+.7,2.2),Pt.walk=null,Be.clack(2),await Bn(.3,i),We.motor=.5,(async()=>{for(let f=0;f<1;f+=1/30/3){let p=1-(1-f)**2,d=Me(q.x-20,q.x-4.4,p),u=q.z-2.7;Pt.manAt={p:[d,q.p.h(d,u),u],a:Math.PI/2},We.motor=.5*(1-f),await Bn(1/30,i)}We.motor=0})().catch(()=>{})}else br.late=!0,e(r,!0),await Bn(1.4,i)}}),Fi(i),Pt.after(),e(()=>({p:De(q.x-1.9,1.75,q.z-.15),l:De(q.x+.3,1.2,q.z+.1),k:1.2})),await Bn(3,i),Ep()});function Ep(){Er(),yi("");let i=En,t=[["CARTS",i.carts],["CONES",i.cone],["BOXES, EMPTY",i.box],["BINS, SOMEBODY\u2019S",i.bin],["TAKEN BY THE CART MAN",i.lost]].filter(n=>n[1]),e=Math.round(i.top*3.6);Zt("bill").innerHTML=`<h3>SEA MARKET</h3><p>Friday, sunset</p><dl>${[["CRAB, 1, BEST AFTER FRIDAY",""],...t,["TOP SPEED",e+" km/h"],["LONGEST JUMP",i.jump.toFixed(1)+" s"]].map(n=>`<div><dt>${n[0]}</dt><dd>${n[1]}</dd></div>`).join("")}</dl><p>THANK YOU. PLEASE COME AGAIN.</p>`,Zt("done").hidden=!1,ce="done",Zt("hud").hidden=!0;for(let n=0;n<6;n++)setTimeout(()=>Be.paper(),n*130)}function Mu(){Pt.quiet=!1,Zt("menu").hidden=!0,je.classList.remove("held"),ce="play"}function yp(){ce=ce==="play"||ce==="pause"?"pause":ce,Zt("menu").hidden=!1,Zt("done").hidden=!0;let i=ce==="pause";Zt("resume").hidden=!i,Zt("first").textContent=i?"From the start":"Start",je.classList.toggle("held",i),Pt.quiet=i,yi(""),ay=null,Qi.clear()}function Tu(){let i=(...a)=>a.some(o=>Qi.has(o)),t=(i("KeyD","ArrowRight")?1:0)-(i("KeyA","ArrowLeft")?1:0),e=(i("KeyW","ArrowUp")?1:0)-(i("KeyS","ArrowDown")?1:0),n=An.push;An.push=!1;let s=An.stick;if(s){let a=Math.min(90,je.clientWidth*.16);t=te((s.x-s.x0)/a,-1,1),e=s.y-s.y0>a*.8?-1:1}let r=navigator.getGamepads?.().find?.(a=>a&&a.mapping==="standard");if(r){let a=Math.abs(r.axes[0])>.16?r.axes[0]:0,o=r.axes[1];a&&(t=a),(r.buttons[7].value>.1||o<-.3)&&(e=1),(r.buttons[6].value>.1||o>.6)&&(e=-1);let l=r.buttons[0].pressed;l&&!Tu.a&&(ce==="play"?n=!0:Oa()),Tu.a=l}Yn.turn=cn(Yn.turn,t,Math.abs(t)>Math.abs(Yn.turn)?11:16,1/60),Math.abs(Yn.turn)<.01&&(Yn.turn=0),Yn.go=e,Yn.push=n,window.__pilot&&ce==="play"&&Object.assign(Yn,{push:!1},window.__pilot(q))}function wu(i){if(Sr=0,!Na||document.hidden)return;Sr=requestAnimationFrame(wu);let t=Math.min(.05,(i-gc)/1e3||0);gc=i,Ua=Ua*.96+t*1e3*.04,pc=Ua>26?pc+t:0,pc>2.2&&Pt.quality>.5&&!window.__HQ&&(Pt.quality-=.22,pc=0,Ua=16,Au(),Pt.quality<.6&&(Pt.sun.shadow.mapSize.set(1024,1024),Pt.sun.shadow.map?.dispose(),Pt.sun.shadow.map=null));let e=Tr;Tr=[];for(let l of e)ce!=="pause"&&(l.s-=t),l.s<=0?l.ok():Tr.push(l);Ni.v+=te(Ni.to-Ni.v,-t*(Ni.k||2),t*(Ni.k||2)),Pt.post.uniforms.fade.value=Ni.v,Tu();let n=ce==="play"?Yn:{turn:0,go:ce==="coast"?1:0};if(["play","coast","end"].includes(ce))for(Mr+=t,Mr>.1&&(Mr=.1);Mr>=1/60;)Mr-=1/60,qn=[q,q.x,q.y,q.z,q.a,q.va],ce==="end"?dy(1/60):(q.tick(1/60,n),Yn.push=!1),Tp();ce==="play"&&(Fa+=q.v*t,En.top=Math.max(En.top,q.v),bp(),Su>0&&(Su-=t)<=0&&!Ar&&Er(),Ui===0?Fa>9&&q.n<2?yi("Roll past a loose cart. It hooks on by itself."):q.n>=2&&!za&&Fa>9&&(Mp+=t)<11?yi(bu()?"Tap <b>PUSH</b> for a burst of speed":"<b>Space</b> for a burst of speed"):Fa>9&&yi(""):Ui===1&&q.t<6&&!za?yi(bu()?"Tap <b>PUSH</b> for speed":"<b>Space</b> for speed"):yi(""));let s=q.col;We.on&&We.bed({v:ce==="pause"||ce==="scene"||ce==="title"?0:q.v,n:q.n,air:q.air,sand:q.p.id==="valley"||q.p.sea&&q.z>480,motor:We.motor||(s?.on&&!s.full&&ce==="play"?te(1-s.d/26,0,1)*.6:0),sea:q.p.sea?te((q.z-560)/220,0,1):0}),q.p.sea&&q.z>640&&Math.random()<t*.3&&Be.gull();let r=Mr*60,a=[q,q.x,q.y,q.z,q.a,q.va],o=qn&&qn[0]===q&&r<1&&!window.__STEPPY;o&&(q.lag=(1-r)*Math.hypot(q.x-qn[1],q.z-qn[3]),q.x=Me(qn[1],q.x,r),q.y=Me(qn[2],q.y,r),q.z=Me(qn[3],q.z,r),q.a=qn[4]+vn(q.a-qn[4])*r,q.va=qn[5]+vn(q.va-qn[5])*r),Pt.frame(ce==="pause"?0:t,ce==="play"?Yn:{}),o&&([,q.x,q.y,q.z,q.a,q.va]=a),q.lag=0}function dy(i){let t=br;t.t+=i;let e=Math.PI/2-te((786.6-q.z)*.3,-.7,1.4),n=te(-vn(e-q.a)*2.6,-1,1);q.tick(i,{turn:n,go:0}),q.v=cn(q.v,t.stop?0:5.2,t.stop?3:1.7,i),t.stop&&q.v<.05&&(q.v=0)}function Au(){let i=je.clientWidth,t=je.clientHeight;i&&t&&Pt.size(i,t,Math.min(devicePixelRatio||1,i>1300?1.25:1.75))}var Rp=Promise.all(["40px Lalezar","700 20px Rubik",'700 16px "Courier Prime"'].map(i=>document.fonts.load(i,"Sea\u0627\u0644\u0628\u062D\u06319"))).catch(()=>{});function fy(){ws=Zt("cv"),je=Zt("stage");try{Pt=new hc(ws)}catch{Zt("nogl").hidden=!1,Zt("menu").hidden=!0,document.body.classList.add("flat");return}Pt.calm=xp,addEventListener("keydown",e=>{if(!Na||e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;let n=e.code,s=e.target.tagName==="BUTTON"||e.target.tagName==="A";if(n==="Escape"){ce==="play"?yp():ce==="pause"&&Mu();return}["title","pause","done"].includes(ce)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(n)&&(s&&(n==="Space"||n==="Enter")&&e.target.blur(),e.preventDefault()),!e.repeat&&((n==="Space"||n==="Enter")&&!Oa()&&n==="Space"&&(An.push=!0),Qi.add(n)))}),addEventListener("keyup",e=>Qi.delete(e.code)),addEventListener("blur",()=>{Qi.clear(),An.stick=null}),ws.addEventListener("pointerdown",e=>{if(We.open(),ce==="scene"||ce==="end"){Oa();return}if(ce!=="play")return;if(e.preventDefault(),e.button===2||An.stick){An.push=!0;return}try{ws.setPointerCapture(e.pointerId)}catch{}An.stick={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY};let n=je.getBoundingClientRect(),s=Zt("stick");s.style.left=e.clientX-n.left+"px",s.style.top=e.clientY-n.top+"px",s.classList.add("on")}),ws.addEventListener("pointermove",e=>{let n=An.stick;if(!n||n.id!==e.pointerId)return;n.x=e.clientX,n.y=e.clientY;let s=Math.min(90,je.clientWidth*.16),r=te(n.x-n.x0,-s,s),a=te(n.y-n.y0,-s,s);Zt("knob").style.transform=`translate(${r*.5}px, ${a*.5}px)`});for(let e of["pointerup","pointercancel","lostpointercapture"])ws.addEventListener(e,n=>{An.stick?.id===n.pointerId&&(An.stick=null,Zt("stick").classList.remove("on"),Zt("knob").style.transform=""),We.on&&We.wake()});ws.addEventListener("contextmenu",e=>e.preventDefault()),Zt("push").addEventListener("pointerdown",e=>{e.preventDefault(),We.open(),An.push=!0}),Zt("card").addEventListener("click",()=>Oa()),Zt("menu").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(We.open(),n.blur(),n.id==="resume")return Mu();let s=+n.dataset.go;Number.isInteger(s)&&i(s)});let i=e=>{za=0,e&&(En=Eu()),Ba(e,{train:e?oy[e]():[],snip:e>0})};document.addEventListener("click",e=>{let n=e.target.closest("[data-play]");n&&(We.open(),n.blur(),je.scrollIntoView({behavior:xp?"auto":"smooth"}),i(+n.dataset.play))}),Zt("b-menu").addEventListener("click",e=>{e.currentTarget.blur(),ce==="pause"?Mu():yp()}),Zt("b-sound").addEventListener("click",e=>{We.open(),e.currentTarget.textContent=We.toggle()?"Sound: off":"Sound: on",e.currentTarget.blur()});let t=Zt("b-full");je.requestFullscreen||(t.hidden=!0),t.addEventListener("click",()=>{t.blur(),document.fullscreenElement?document.exitFullscreen():je.requestFullscreen().catch(()=>{t.hidden=!0})}),Zt("again").addEventListener("click",()=>{za=0,Ba(0,{train:[],snip:!1})}),wp(0,{train:[],snip:!1}),Zt("hud").hidden=!0,ce="title",Pt.cine=e=>{let n=je.clientWidth>900||je.clientHeight<661&&je.clientWidth>640;return{p:De(q.x+2.3+Math.sin(e*.16)*.5,1.7,q.z+3.7),l:De(q.x-(n?1.75:0),n?1.1:-.55,q.z-1),k:4}},Pt.snap=!0,Au(),new ResizeObserver(Au).observe(je),Rp.then(()=>{if(ce==="title"){let e=Pt.cine;Pt.load(q),Pt.cine=e,Pt.snap=!0}}),new IntersectionObserver(e=>{Na=e.at(-1).isIntersecting,Na?(We.wake(),Sr||(gc=performance.now(),Sr=requestAnimationFrame(wu))):(We.sleep(),Qi.clear())},{threshold:.15}).observe(je),document.addEventListener("visibilitychange",()=>{document.hidden?(We.sleep(),Qi.clear(),An.stick=null):(We.wake(),gc=performance.now(),Na&&!Sr&&(Sr=requestAnimationFrame(wu)))}),window.__TEST&&(window.__finish=Ep,window.__game={get S(){return q},get mode(){return ce},get at(){return Ui},view:Pt,start:Ba,tap:Oa,inp:Yn,touch:An,keys:Qi,pilot:ep,log:()=>En,ms:()=>Ua,sim:(e,n)=>{for(let s=0;s<e&&ce==="play";s++){let r=n(q);q.tick(1/60,r),Tp()}}})}fy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
