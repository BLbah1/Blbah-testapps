(()=>{var Ou=0,Nc=1,Bu=2;var ws=1,zu=2,ur=3,ss=0,en=1,Sn=2,Ts=0,fr=1,Uc=2,Fc=3,Oc=4,No=5;var As=100,ku=101,Gu=102,Vu=103,Uo=104,Hu=200,ta=201,Wu=202,Xu=203,Bc=204,zc=205,qu=206,Yu=207,Zu=208,$u=209,Ju=210,Ku=211,Qu=212,ju=213,tf=214,no=0,io=1,so=2,js=3,ro=4,ao=5,oo=6,lo=7,Fo=0,ef=1,nf=2,xi=0,kc=1,Gc=2,Vc=3,Hc=4,Wc=5,Xc=6,qc=7;var Yc=300,Bi=301,rs=302,ea=303,na=304,co=1e3,Wn=1001,ho=1002,Ne=1003,Oo=1004;var Zc=1005;var tn=1006,sf=1007;var Es=1008;var nn=1009,$c=1010,Jc=1011,dr=1012,Bo=1013,si=1014,wn=1015,sn=1016,zo=1017,ko=1018,Rs=1020,Kc=35902,Qc=35899,jc=1021,th=1022,Tn=1023,ui=1026,_i=1027,pr=1028,Go=1029,as=1030,Vo=1031;var Ho=1033,ia=33776,sa=33777,ra=33778,aa=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Zo=36196,$o=37492,Jo=37496,Ko=37488,Qo=37489,oa=37490,jo=37491,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,fl=37820,dl=37821,pl=36492,ml=36494,gl=36495,xl=36283,_l=36284,la=36285,vl=36286;var Dr=2300,uo=2301,to=2302,Tc=2303,Ac=2400,Ec=2401,Rc=2402;var rf=3200;var ca=0,af=1,zi="",On="srgb",_s="srgb-linear",Nr="linear",de="srgb";var eo=7680;var of=519,lf=512,cf=513,hf=514,eh=515,uf=516,ff=517,nh=518,ih=519,df=35044,yl=35048;var sh="300 es",Xn=2e3,tr=2001;function lp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cp.Float16Array=Float16Array);function hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){let i=Ur("canvas");return i.style.display="block",i}var ou={},er=null;function rh(...i){let t="THREE."+i.shift();er?er("log",t,...i):console.log(t,...i)}function mf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=mf(i);let t="THREE."+i.shift();if(er)er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=mf(i);let t="THREE."+i.shift();if(er)er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in ou||(ou[t]=!0,Gt(...i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xf={[no]:no,[so]:oo,[ro]:ro,[js]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:js},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ec=Math.PI/180,fo=180/Math.PI;function ha(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function up(i,t){return(i%t+t)%t}function nc(i,t,e){return(1-e)*i+e*t}function Ml(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,o=Math.sin(o*v)/T,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new z,lu=new An,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],T=s[4],w=s[7],C=s[2],S=s[5],x=s[8];return r[0]=a*_+o*v+l*C,r[3]=a*m+o*T+l*S,r[6]=a*g+o*w+l*x,r[1]=c*_+h*v+f*C,r[4]=c*m+h*T+f*S,r[7]=c*g+h*w+f*x,r[2]=u*_+d*v+p*C,r[5]=u*m+d*T+p*S,r[8]=u*g+d*w+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Ht,cu=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:de,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var ae=pp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=Ur("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mp=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ha(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var gp=0,ac=new z,En=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=tn,a=Es,o=Tn,l=nn,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ha(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case co:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case co:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Yc;En.DEFAULT_ANISOTROPY=1;var he=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(d+1)/2,C=(g+1)/2,S=(h+u)/4,x=(f+_)/4,b=(p+m)/4;return T>w&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=x/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,_p)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Yi.crossVectors(n,Un),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Yi.crossVectors(n,Un)),Yi.normalize(),Aa.crossVectors(Un,Yi),s[0]=Yi.x,s[4]=Aa.x,s[8]=Un.x,s[1]=Yi.y,s[5]=Aa.y,s[9]=Un.y,s[2]=Yi.z,s[6]=Aa.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],T=n[7],w=n[11],C=n[15],S=s[0],x=s[4],b=s[8],I=s[12],R=s[1],D=s[5],O=s[9],P=s[13],U=s[2],W=s[6],k=s[10],G=s[14],Z=s[3],q=s[7],tt=s[11],at=s[15];return r[0]=a*S+o*R+l*U+c*Z,r[4]=a*x+o*D+l*W+c*q,r[8]=a*b+o*O+l*k+c*tt,r[12]=a*I+o*P+l*G+c*at,r[1]=h*S+f*R+u*U+d*Z,r[5]=h*x+f*D+u*W+d*q,r[9]=h*b+f*O+u*k+d*tt,r[13]=h*I+f*P+u*G+d*at,r[2]=p*S+_*R+m*U+g*Z,r[6]=p*x+_*D+m*W+g*q,r[10]=p*b+_*O+m*k+g*tt,r[14]=p*I+_*P+m*G+g*at,r[3]=v*S+T*R+w*U+C*Z,r[7]=v*x+T*D+w*W+C*q,r[11]=v*b+T*O+w*k+C*tt,r[15]=v*I+T*P+w*G+C*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*d-c*u,T=o*d-c*f,w=o*u-l*f,C=a*d-c*h,S=a*u-l*h,x=a*f-o*h;return e*(_*v-m*T+g*w)-n*(p*v-m*C+g*S)+s*(p*T-_*C+g*x)-r*(p*w-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,T=e*l-s*a,w=e*c-r*a,C=n*l-s*o,S=n*c-r*o,x=s*c-r*l,b=h*_-f*p,I=h*m-u*p,R=h*g-d*p,D=f*m-u*_,O=f*g-d*_,P=u*g-d*m,U=v*P-T*O+w*D+C*R-S*I+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return t[0]=(o*P-l*O+c*D)*W,t[1]=(s*O-n*P-r*D)*W,t[2]=(_*x-m*S+g*C)*W,t[3]=(u*S-f*x-d*C)*W,t[4]=(l*R-a*P-c*I)*W,t[5]=(e*P-s*R+r*I)*W,t[6]=(m*w-p*x-g*T)*W,t[7]=(h*x-u*w+d*T)*W,t[8]=(a*O-o*R+c*b)*W,t[9]=(n*R-e*O-r*b)*W,t[10]=(p*S-_*w+g*v)*W,t[11]=(f*w-h*S-d*v)*W,t[12]=(o*I-a*D-l*b)*W,t[13]=(e*D-n*I+s*b)*W,t[14]=(_*T-p*C-m*v)*W,t[15]=(h*C-f*T+u*v)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,v=l*c,T=l*h,w=l*f,C=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*C,s[1]=(d+w)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(d-w)*S,s[5]=(1-(u+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+T)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,f=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,e.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Xn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===tr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Xn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===tr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new z,jn=new ce,xp=new z(0,0,0),_p=new z(1,1,1),Yi=new z,Aa=new z,Un=new z,uu=new ce,fu=new An,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vp=0,du=new z,ks=new An,Ri=new ce,Ea=new z,Er=new z,yp=new z,Mp=new An,pu=new z(1,0,0),mu=new z(0,1,0),gu=new z(0,0,1),xu={type:"added"},bp={type:"removed"},Gs={type:"childadded",child:null},oc={type:"childremoved",child:null},lc=!0,cc=!0,bn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Rn,n=new An,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ht}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=lc,this.matrixWorldAutoUpdate=cc,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(mu,t)}rotateZ(t){return this.rotateOnAxis(gu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(mu,t)}translateZ(t){return this.translateOnAxis(gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Er,Ea,this.up):Ri.lookAt(Ea,Er,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ri),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cc=t}};bn.DEFAULT_UP=new z(0,1,0);var ye=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ds={h:0,s:0,l:0};function hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=up(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hc(a,r,t+1/3),this.g=hc(a,r,t),this.b=hc(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return ae.workingToColorSpace(un.copy(this),t),Math.round(ee(un.r*255,0,255))*65536+Math.round(ee(un.g*255,0,255))*256+Math.round(ee(un.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=On){ae.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(ds),ti.s===0&&(ti.h=ds.h),ds.s===0&&(ds.h=ti.h);let n=nc(ti.h,ds.h,e),s=nc(ti.s,ds.s,e),r=nc(ti.l,ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Rt;Rt.NAMES=_f;var Br=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new z,Ci=new z,uc=new z,Ii=new z,Vs=new z,Hs=new z,_u=new z,fc=new z,dc=new z,pc=new z,mc=new he,gc=new he,xc=new he,zr=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ci.subVectors(n,e),uc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ci),l=ei.dot(uc),c=Ci.dot(Ci),h=Ci.dot(uc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(xc,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ci.subVectors(t,e),ei.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,n),Hs.subVectors(r,n),fc.subVectors(t,n);let l=Vs.dot(fc),c=Hs.dot(fc);if(l<=0&&c<=0)return e.copy(n);dc.subVectors(t,s);let h=Vs.dot(dc),f=Hs.dot(dc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Vs,a);pc.subVectors(t,r);let d=Vs.dot(pc),p=Hs.dot(pc);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Hs,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return _u.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(_u,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),Ca.subVectors(this.max,Rr),Ws.subVectors(t.a,Rr),Xs.subVectors(t.b,Rr),qs.subVectors(t.c,Rr),!_c(wp,Ws,Xs,qs,Ca)))return!1;Zi.subVectors(Xs,Ws),$i.subVectors(qs,Xs),ps.subVectors(Ws,qs);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-ps.z,ps.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,ps.z,0,-ps.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-ps.y,ps.x,0];return _c(e,Ws,Xs,qs,Ca)?(Ia.crossVectors(Zi,$i),e=[Ia.x,Ia.y,Ia.z],_c(e,Ws,Xs,qs,Ca)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new z,new z,new z,new z,new z,new z,new z,new z],ni=new z,Ra=new di,Ws=new z,Xs=new z,qs=new z,Zi=new z,$i=new z,ps=new z,Rr=new z,Ca=new z,Ia=new z,ms=new z,wp=[1,0,0,0,1,0,0,0,1];function _c(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new z,Pa=new Pt,Tp=0,Me=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=df,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dp(t,this.array)}};var sr=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ap=new di,Cr=new z,vc=new z,Ui=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(vc)),this.expandByPoint(Cr.copy(t.center).sub(vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ep=0,Hn=new ce,yc=new bn,Ys=new z,Fn=new di,Ir=new di,li=new z,La=new z,Da=new z,we=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(La.addVectors(this.boundingBox.min,Fn.min),Da.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(La),this.boundingBox.expandByPoint(Da)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(La.addVectors(Fn.min,Ir.min),Da.addVectors(Fn.max,Ir.max),Fn.expandByPoint(La),Fn.expandByPoint(Da)):(Fn.expandByPoint(Ir.min),Fn.expandByPoint(Ir.max))}Fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),li.add(Ys)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new z,l[I]=new z;let h=new z,f=new z,u=new z,d=new Pt,p=new Pt,_=new Pt,m=new z,g=new z;function v(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(O),o[I].add(m),o[R].add(m),o[D].add(m),l[I].add(g),l[R].add(g),l[D].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,R=T.length;I<R;++I){let D=T[I],O=D.start,P=D.count;for(let U=O,W=Math.min(t.count,O+P);U<W;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new z,C=new z,S=new z,x=new z;function b(I){S.fromBufferAttribute(s,I),x.copy(S);let R=o[I];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),C.crossVectors(x,R);let O=C.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Me(u,h,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new z,Rp=new z,Cp=new Ht,ii=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(Rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ip=0,pi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ha(),this.name="",this.type="Material",this.blending=fr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=zc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new z,bc=new z,Na=new z,Ua=new z,kr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bc.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Na),o=Ua.dot(this.direction),l=-Ua.dot(Na),c=Ua.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bc).addScaledVector(Na,u),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,T=n.z-a.z,w=Math.abs(l),C=Math.abs(c),S=Math.abs(h),x,b,I,R,D,O,P,U,W,k,G,Z;if(w>=C&&w>=S?(I=l,O=f,W=p,Z=g,l>=0?(x=c,b=h,R=u,D=d,P=_,U=m,k=v,G=T):(x=h,b=c,R=d,D=u,P=m,U=_,k=T,G=v)):C>=S?(I=c,O=u,W=_,Z=v,c>=0?(x=h,b=l,R=d,D=f,P=m,U=p,k=T,G=g):(x=l,b=h,R=f,D=d,P=p,U=m,k=g,G=T)):(I=h,O=d,W=m,Z=T,h>=0?(x=l,b=c,R=f,D=u,P=p,U=_,k=g,G=v):(x=c,b=l,R=u,D=f,P=_,U=p,k=v,G=g)),I===0)return null;let q=x/I,tt=b/I,at=1/I,yt=R-q*O,Zt=D-tt*O,K=P-q*W,mt=U-tt*W,Tt=k-q*Z,Nt=G-tt*Z,vt=Tt*mt-Nt*K,qt=yt*Nt-Zt*Tt,Be=K*Zt-mt*yt;if(s){if(vt<0||qt<0||Be<0)return null}else if((vt<0||qt<0||Be<0)&&(vt>0||qt>0||Be>0))return null;let Ot=vt+qt+Be;if(Ot===0)return null;let me=at*(vt*O+qt*W+Be*Z);return(Ot>0?me<0:me>0)?null:this.at(me/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vu=new ce,gs=new kr,Fa=new Ui,yu=new z,Oa=new z,Ba=new z,za=new z,Mu=new z,bu=new z,Su=new z,ka=new Pt,Ga=new Pt,Va=new Pt,Sc=new he,Ha=new he,wu=new z,Wa=new z,ne=class extends bn{constructor(t=new we,e=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ha.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Sc.fromBufferAttribute(a[c],e),o?Ha.addScaledVector(Sc,f):Ha.addScaledVector(Sc.sub(n),f))}n.add(Ha)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Fa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Fa,yu)===null||gs.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(vu.copy(r).invert(),gs.copy(t.ray).applyMatrix4(vu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=v,C=T;w<C;w+=3){let S=o.getX(w),x=o.getX(w+1),b=o.getX(w+2);s=Xa(this,g,t,n,c,h,f,S,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=Xa(this,a,t,n,c,h,f,v,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=v,C=T;w<C;w+=3){let S=w,x=w+1,b=w+2;s=Xa(this,g,t,n,c,h,f,S,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,T=m+1,w=m+2;s=Xa(this,a,t,n,c,h,f,v,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pp(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ss,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wa);return c<e.near||c>e.far?null:{distance:c,point:Wa.clone(),object:i}}function Xa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Oa),i.getVertexAttribute("position",l,Ba),i.getVertexAttribute("position",c,za);let h=Pp(i,t,e,n,Oa,Ba,za,wu);if(h){let f=new z;zr.getBarycoord(wu,Oa,Ba,za,f),s&&(i.getVertexAttribute("uv",o,ka),i.getVertexAttribute("uv",l,Ga),i.getVertexAttribute("uv",c,Va),h.uv=new Pt().addScaledVector(ka,f.x).addScaledVector(Ga,f.y).addScaledVector(Va,f.z)),r&&(i.getVertexAttribute("uv1",o,ka),i.getVertexAttribute("uv1",l,Ga),i.getVertexAttribute("uv1",c,Va),h.uv1=new Pt().addScaledVector(ka,f.x).addScaledVector(Ga,f.y).addScaledVector(Va,f.z)),a&&(i.getVertexAttribute("normal",o,Mu),i.getVertexAttribute("normal",l,bu),i.getVertexAttribute("normal",c,Su),h.normal=new z().addScaledVector(Mu,f.x).addScaledVector(bu,f.y).addScaledVector(Su,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};zr.getNormal(Oa,Ba,za,u.normal),h.face=u,h.barycoord=f}return h}var Ms=class extends En{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ne,h=Ne,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new ce,Tu=new ce,qa=[],Au=new di,Lp=new ce,Pr=new ne,Lr=new Ui,bs=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Au.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Lr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Tu.multiplyMatrices(n,Zs),Pr.matrixWorld=Tu,Pr.raycast(t,qa);for(let a=0,o=qa.length;a<o;a++){let l=qa[a];l.instanceId=r,l.object=this,e.push(l)}qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,pr,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xs=new Ui,Dp=new Pt(.5,.5),Ya=new z,Qi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],T=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-a,d-h,g-p,C-v).normalize(),s[1].setComponents(c+a,d+h,g+p,C+v).normalize(),s[2].setComponents(c+o,d+f,g+_,C+T).normalize(),s[3].setComponents(c-o,d-f,g-_,C-T).normalize(),n)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,d-u,g-m,C-w).normalize();else if(s[4].setComponents(c-l,d-u,g-m,C-w).normalize(),e===Xn)s[5].setComponents(c+l,d+u,g+m,C+w).normalize();else if(e===tr)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=Dp.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new ce,xo=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _o=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ru=new ce,Cc=new kr,Za=new Ui,$a=new z,Gr=class extends bn{constructor(t=new we,e=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,t.ray.intersectsSphere(Za)===!1)return;Ru.copy(s).invert(),Cc.copy(t.ray).applyMatrix4(Ru);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let m=c.getX(p);$a.fromBufferAttribute(f,m),Cu($a,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)$a.fromBufferAttribute(f,p),Cu($a,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cu(i,t,e,n,s,r,a){let o=Cc.distanceSqToPoint(i);if(o<e){let l=new z;Cc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Vr=class extends En{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Fi=class extends En{constructor(t,e,n=si,s,r,a,o=Ne,l=Ne,c,h=ui,f=1){if(h!==ui&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends Fi{constructor(t,e=si,n=Bi,s,r,a=Ne,o=Ne,l,c=ui){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ji=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2));function p(_,m,g,v,T,w,C,S,x,b,I){let R=w/x,D=C/b,O=w/2,P=C/2,U=S/2,W=x+1,k=b+1,G=0,Z=0,q=new z;for(let tt=0;tt<k;tt++){let at=tt*D-P;for(let yt=0;yt<W;yt++){let Zt=yt*R-O;q[_]=Zt*v,q[m]=at*T,q[g]=U,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),f.push(yt/x),f.push(1-tt/b),G+=1}}for(let tt=0;tt<b;tt++)for(let at=0;at<x;at++){let yt=u+at+W*tt,Zt=u+at+W*(tt+1),K=u+(at+1)+W*(tt+1),mt=u+(at+1)+W*tt;l.push(yt,Zt,mt),l.push(Zt,K,mt),Z+=6}o.addGroup(d,Z,I),d+=Z,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mi=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function v(){let w=new z,C=new z,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let P=O/s,U=P*l+o,W=Math.sin(U),k=Math.cos(U);C.x=D*W,C.y=-R*n+m,C.z=D*k,f.push(C.x,C.y,C.z),w.set(W,x,k).normalize(),u.push(w.x,w.y,w.z),d.push(P,1-R),I.push(p++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=_[I][b],D=_[I+1][b],O=_[I+1][b+1],P=_[I][b+1];(t>0||I!==0)&&(h.push(R,D,P),S+=3),(e>0||I!==r-1)&&(h.push(D,O,P),S+=3)}c.addGroup(g,S,0),g+=S}function T(w){let C=p,S=new Pt,x=new z,b=0,I=w===!0?t:e,R=w===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let U=O/s*l+o,W=Math.cos(U),k=Math.sin(U);x.x=I*k,x.y=m*R,x.z=I*W,f.push(x.x,x.y,x.z),u.push(0,R,0),S.x=W*.5+.5,S.y=k*.5*R+.5,d.push(S.x,S.y),p++}for(let O=0;O<s;O++){let P=C+O,U=D+O;w===!0?h.push(U,U+1,P):h.push(U+1,U,P),b+=3}c.addGroup(g,b,w===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vo=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new z,w=new z,C=new z;for(let S=0;S<e.length;S+=3)d(e[S+0],T),d(e[S+1],w),d(e[S+2],C),l(T,w,C,v)}function l(v,T,w,C){let S=C+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let I=v.clone().lerp(w,b/S),R=T.clone().lerp(w,b/S),D=S-b;for(let O=0;O<=D;O++)O===0&&b===S?x[b][O]=I:x[b][O]=I.clone().lerp(R,O/D)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let R=Math.floor(I/2);I%2===0?(u(x[b][R+1]),u(x[b+1][R]),u(x[b][R])):(u(x[b][R+1]),u(x[b+1][R+1]),u(x[b+1][R]))}}function c(v){let T=new z;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(v),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let v=new z;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let w=m(v)/2/Math.PI+.5,C=g(v)/Math.PI+.5;a.push(w,1-C)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let T=a[v+0],w=a[v+2],C=a[v+4],S=Math.max(T,w,C),x=Math.min(T,w,C);S>.9&&x<.1&&(T<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,T){let w=v*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function p(){let v=new z,T=new z,w=new z,C=new z,S=new Pt,x=new Pt,b=new Pt;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),w.set(r[I+6],r[I+7],r[I+8]),S.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),C.copy(v).add(T).add(w).divideScalar(3);let D=m(C);_(S,R+0,v,D),_(x,R+2,T,D),_(b,R+4,w,D)}}function _(v,T,w,C){C<0&&v.x===1&&(a[T]=v.x-1),w.x===0&&w.z===0&&(a[T]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Xr=class i extends vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qr=class i extends we{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new z,u=new Pt,d=new z,p=new z,_=new z,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){let T=n+v*h*s,w=Math.sin(T),C=Math.cos(T);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*w,f.y=t[S].y,f.z=t[S].x*C,a.push(f.x,f.y,f.z),u.x=v/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*w,b=l[3*S+1],I=l[3*S+0]*C;c.push(x,b,I)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let w=T+v*t.length,C=w,S=w+t.length,x=w+t.length+1,b=w+1;r.push(C,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("uv",new ge(o,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var gi=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let T=0;T<c;T++){let w=T*f-r;p.push(w,-v,0),_.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let T=v+c*g,w=v+c*(g+1),C=v+1+c*(g+1),S=v+1+c*g;d.push(T,w,S),d.push(w,C,S)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Oi=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,u=new z,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],T=g/n,w=a+T*o,C=t*Math.cos(w),S=Math.sqrt(t*t-C*C),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=s+I*r;f.x=-S*Math.cos(R),f.y=C,f.z=S*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(I+x,1-T),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let T=h[g][v+1],w=h[g][v],C=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&d.push(T,w,S),(g!==n-1||l<Math.PI)&&d.push(w,C,S)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ar=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new z,d=new z,p=new z;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,w=(s+1)*_+m;l.push(g,v,w),l.push(v,T,w)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Iu(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Np(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var vf={clone:Cs,merge:dn},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yo=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},or=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ss=class extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Fo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mo=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bo=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,o=2*e-n;break;case Rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=t,l=2*n-e;break;case Rc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,T=(-1-d)*m+(1.5+d)*_+.5*p,w=d*m-d*_;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+v*a[c+C]+T*a[l+C]+w*a[f+C];return r}},wo=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},To=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ao=class extends ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*u+p*2,v=f[g],T=f[g+1],w=t*u+p*2,C=h[w],S=h[w+1],x=Bp(n,e,v,C,s);r[p]=yf(x,_,T,S,m)}return r}};function yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Op(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Op(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ja(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case uo:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ja(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ja(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&hp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=uo;var es=class extends Bn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Dr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Eo.prototype.ValueTypeName="color";var Ro=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="number";var Co=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yr=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Bn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Dr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="vector";var Po=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new Po,Lo=class{constructor(t){this.manager=t!==void 0?t:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zr=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wc=new ce,Du=new z,Nu=new z,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new z,Qa=new An,ci=new z,is=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,Qa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Qa,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ka,Qa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Qa,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new z,Uu=new Pt,Fu=new Pt,fn=class extends is{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Uu,Fu),e.subVectors(Fu,Uu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ic=class extends $r{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},cr=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ic}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Jr=class extends is{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pc=class extends $r{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qr=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Js=-90,Ks=1,hr=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Js,Ks,t,e);s.layers=this.layers,this.add(s);let r=new fn(Js,Ks,t,e);r.layers=this.layers,this.add(r);let a=new fn(Js,Ks,t,e);a.layers=this.layers,this.add(a);let o=new fn(Js,Ks,t,e);o.layers=this.layers,this.add(o);let l=new fn(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new fn(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Do=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lh="\\[\\]\\.:\\/",zp=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",kp="[^"+lh.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",ch),Vp=/(WCOD+)?/.source.replace("WCOD",kp),Hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),Xp=new RegExp("^"+Gp+Vp+Hp+Wp+"$"),qp=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],Lc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=Xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(e.objectIndex)||ja.includes(s)||ja.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Lc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w1=new Float32Array(1);var Dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Di=Yp();function Yp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Zp(i){Math.abs(i)>65504&&Gt("DataUtils.toHalfFloat(): Value out of range."),i=ee(i,-65504,65504),Di.floatView[0]=i;let t=Di.uint32View[0],e=t>>23&511;return Di.baseTable[e]+((t&8388607)>>Di.shiftTable[e])}function $p(i){let t=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[t]+(i&1023)]+Di.exponentTable[t],Di.floatView[0]}var jr=class{static toHalfFloat(t){return Zp(t)}static fromHalfFloat(t){return $p(t)}};function hh(i,t,e,n){let s=Jp(n);switch(e){case jc:return i*t;case pr:return i*t/s.components*s.byteLength;case Go:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case Vo:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Ho:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case Wo:case qo:return Math.max(i,8)*Math.max(t,8)/2;case Zo:case $o:case Ko:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case oa:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case la:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jp(i){switch(i){case nn:case $c:return{byteLength:1,components:1};case dr:case Jc:case sn:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case si:case Bo:case wn:return{byteLength:4,components:1};case Kc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ANISOTROPY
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform float backgroundBlurriness;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:_m,bumpmap_pars_fragment:vm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Em,common:Rm,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Im,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Dm,colorspace_fragment:Nm,colorspace_pars_fragment:Um,envmap_fragment:Fm,envmap_common_pars_fragment:Om,envmap_pars_fragment:Bm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Jm,envmap_vertex:km,fog_vertex:Gm,fog_pars_vertex:Vm,fog_fragment:Hm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:qm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Zm,lights_pars_begin:$m,lights_toon_fragment:Km,lights_toon_pars_fragment:Qm,lights_phong_fragment:jm,lights_phong_pars_fragment:t0,lights_physical_fragment:e0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:r0,lightprobes_pars_fragment:a0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:f0,map_particle_fragment:d0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:x0,morphcolor_vertex:_0,morphnormal_vertex:v0,morphtarget_pars_vertex:y0,morphtarget_vertex:M0,normal_fragment_begin:b0,normal_fragment_maps:S0,normal_pars_fragment:w0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:P0,opaque_fragment:L0,packing:D0,premultiplied_alpha_fragment:N0,project_vertex:U0,dithering_fragment:F0,dithering_pars_fragment:O0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:G0,shadowmap_vertex:V0,shadowmask_pars_fragment:H0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:Z0,specularmap_pars_fragment:$0,tonemapping_fragment:J0,tonemapping_pars_fragment:K0,transmission_fragment:Q0,transmission_pars_fragment:j0,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distance_vert:fg,distance_frag:dg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:xg,meshbasic_vert:_g,meshbasic_frag:vg,meshlambert_vert:yg,meshlambert_frag:Mg,meshmatcap_vert:bg,meshmatcap_frag:Sg,meshnormal_vert:wg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Eg,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Ig,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ng,shadow_frag:Ug,sprite_vert:Fg,sprite_frag:Og},da=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ts});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===Es&&(e.minFilter=tn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new ne(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tl(i,t,e){return new da(i,{minFilter:Es,generateMipmaps:t,type:sn,colorSpace:_s,depthBuffer:e})}function gr(i,t,e){return new Ge({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:en,blending:Ts,depthTest:!1,depthWrite:!1})}function bf(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sf(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bg=256,wf=256,zg=512,dh=class{constructor(t){this._cubeMapGenerator=new wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ml(6/r),16),Bg),o=Math.min(2*a,wf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Tl(a,!1,!1),n.texture.minFilter=tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ml(s),wf),zg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function kg(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},yi={basic:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:dn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:dn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:dn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:dn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:dn([_t.points,_t.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:dn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:dn([_t.common,_t.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:dn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:dn([_t.sprite,_t.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:dn([_t.common,_t.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:dn([_t.lights,_t.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};yi.physical={uniforms:dn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var bl={r:0,b:0,g:0},Gg=new ce,Wf=new Ht;Wf.set(-1,0,0,0,1,0,0,0,1);function Vg(i,t,e,n,s,r){let a=new Rt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(C){let S=C.isScene===!0?C.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Bi||x===rs||x===ea||x===na)&&C.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(C):S=t.get(S)}return S}function m(C){let S=C.background,x=d.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(C,x));let b=C.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new dh(i)),x.renderTarget=p.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(C){let S=!1,x=_(C);x===null?T(a,o):x&&x.isColor&&(T(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new ne(new ji(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Cs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wf),c.material.toneMapped=ae.getTransfer(x.colorSpace)!==de,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ne(new gi(2,2),new Ge({name:"BackgroundMaterial",uniforms:Cs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,S){C.getRGB(bl,oh(i)),e.buffers.color.setClear(bl.r,bl.g,bl.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,S=1){a.set(C),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:g,addToRenderList:v,dispose:w}}function Hg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,O,P,U,W){let k=!1,G=f(D,U,P,O);r!==G&&(r=G,c(r.object)),k=d(D,U,P,W),k&&p(D,U,P,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,w(D,O,P,U),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,P,U){let W=U.wireframe===!0,k=n[O.id];k===void 0&&(k={},n[O.id]=k);let G=D.isInstancedMesh===!0?D.id:0,Z=k[G];Z===void 0&&(Z={},k[G]=Z);let q=Z[P.id];q===void 0&&(q={},Z[P.id]=q);let tt=q[W];return tt===void 0&&(tt=u(l()),q[W]=tt),tt}function u(D){let O=[],P=[],U=[];for(let W=0;W<e;W++)O[W]=0,P[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:U,object:D,attributes:{},index:null}}function d(D,O,P,U){let W=r.attributes,k=O.attributes,G=0,Z=P.getAttributes();for(let q in Z)if(Z[q].location>=0){let at=W[q],yt=k[q];if(yt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),at===void 0||at.attribute!==yt||yt&&at.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function p(D,O,P,U){let W={},k=O.attributes,G=0,Z=P.getAttributes();for(let q in Z)if(Z[q].location>=0){let at=k[q];at===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));let yt={};yt.attribute=at,at&&at.data&&(yt.data=at.data),W[q]=yt,G++}r.attributes=W,r.attributesNum=G,r.index=U}function _(){let D=r.newAttributes;for(let O=0,P=D.length;O<P;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let P=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;P[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),W[D]!==O&&(i.vertexAttribDivisor(D,O),W[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let P=0,U=O.length;P<U;P++)O[P]!==D[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function T(D,O,P,U,W,k,G){G===!0?i.vertexAttribIPointer(D,O,P,W,k):i.vertexAttribPointer(D,O,P,U,W,k)}function w(D,O,P,U){_();let W=U.attributes,k=P.getAttributes(),G=O.defaultAttributeValues;for(let Z in k){let q=k[Z];if(q.location>=0){let tt=W[Z];if(tt===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let at=tt.normalized,yt=tt.itemSize,Zt=t.get(tt);if(Zt===void 0)continue;let K=Zt.buffer,mt=Zt.type,Tt=Zt.bytesPerElement,Nt=mt===i.INT||mt===i.UNSIGNED_INT||tt.gpuType===Bo;if(tt.isInterleavedBufferAttribute){let vt=tt.data,qt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Be=tt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ot=0;Ot<q.locationSize;Ot++)g(q.location+Ot,vt.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)m(q.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ot=0;Ot<q.locationSize;Ot++)T(q.location+Ot,yt/q.locationSize,mt,at,qt*Tt,(Be+yt/q.locationSize*Ot)*Tt,Nt)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<q.locationSize;vt++)g(q.location+vt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<q.locationSize;vt++)m(q.location+vt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let vt=0;vt<q.locationSize;vt++)T(q.location+vt,yt/q.locationSize,mt,at,yt*Tt,yt/q.locationSize*vt*Tt,Nt)}}else if(G!==void 0){let at=G[Z];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(q.location,at);break;case 3:i.vertexAttrib3fv(q.location,at);break;case 4:i.vertexAttrib4fv(q.location,at);break;default:i.vertexAttrib1fv(q.location,at)}}}}v()}function C(){I();for(let D in n){let O=n[D];for(let P in O){let U=O[P];for(let W in U){let k=U[W];for(let G in k)h(k[G].object),delete k[G];delete U[W]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let P in O){let U=O[P];for(let W in U){let k=U[W];for(let G in k)h(k[G].object),delete k[G];delete U[W]}}delete n[D.id]}function x(D){for(let O in n){let P=n[O];for(let U in P){let W=P[U];if(W[D.id]===void 0)continue;let k=W[D.id];for(let G in k)h(k[G].object),delete k[G];delete W[D.id]}}}function b(D){for(let O in n){let P=n[O],U=D.isInstancedMesh===!0?D.id:0,W=P[U];if(W!==void 0){for(let k in W){let G=W[k];for(let Z in G)h(G[Z].object),delete G[Z];delete W[k]}delete P[U],Object.keys(P).length===0&&delete n[O]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Wg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Tn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==nn&&x!==wn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:w,maxSamples:C,samples:S}}function qg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,T=v*4,w=g.clippingState||null;l.value=w,w=h(p,u,T,d);for(let C=0;C!==T;++C)w[C]=e[C];g.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,w=d;T!==_;++T,w+=4)a.copy(f[T]).applyMatrix4(v,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Tf=256,Yg=3,Zg=20,Xf=256,qf=16,$g=3,Jg=new z,Kg=new Rt,Al=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Kg));let m=new hr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tf,Ml(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===rs?this._setSize(t.image.length===0?Tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Tl(t,!1,!1),n=Math.log2(t)-Yg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qg(),this._integrationMaterial=jg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$g)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qg(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xf}u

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
	`)}function jg(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qf}},`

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
	`)}function tx(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zg}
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
	`)}function ex(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ea||d===na)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new da(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ea||d===na,_=d===Bi||d===rs;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Al(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Al(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===ea?u.mapping=Bi:d===na&&(u.mapping=rs),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function nx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function ix(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,T=m.count>=65535?rr:sr,w=new T(Math.ceil(v/3)*6,1),C=w.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,I=0;b<v;b+=3){let R=x[b+0],D=x[b+1],O=x[b+2];C[I++]=R,C[I++]=D,C[I++]=D,C[I++]=O,C[I++]=O,C[I++]=R}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,R=x+1,D=x+2;C[b++]=I,C[b++]=R,C[b++]=R,C[b++]=D,C[b++]=D,C[b++]=I}}w.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,w)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function sx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ax(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let w=o.attributes.position.count*T,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*C*4*f),x=new Fr(S,w,C,f);x.type=wn,x.needsUpdate=!0;let b=T*4;for(let R=0;R<f;R++){let D=m[R],O=g[R],P=v[R],U=w*C*4*R;for(let W=0;W<D.count;W++){let k=W*b;d===!0&&(s.fromBufferAttribute(D,W),S[U+k+0]=s.x,S[U+k+1]=s.y,S[U+k+2]=s.z,S[U+k+3]=0),p===!0&&(s.fromBufferAttribute(O,W),S[U+k+4]=s.x,S[U+k+5]=s.y,S[U+k+6]=s.z,S[U+k+7]=0),_===!0&&(s.fromBufferAttribute(P,W),S[U+k+8]=s.x,S[U+k+9]=s.y,S[U+k+10]=s.z,S[U+k+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Pt(w,C)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ox(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var lx={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function cx(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new we;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let f=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ne(h,f),d=new Jr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,T=[],w=!1,C=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<T.length;b++){let I=T[b];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;let x=a.width,b=a.height;T.length>0&&o===null&&(o=new Ke(x,b,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(x,b,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Fi(x,b),r===!0&&(c.format=_i,c.type=Rs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let D=T[R];D.setSize&&D.setSize(x,b),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===xi&&T.length===0)return!1;if(v=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return w===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=xi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),b=(x-C)/1e3;C=x;let I=a,R=o;for(let D=0;D<T.length;D++){let O=T[D];O.enabled!==!1&&(O.render(S,R,I,b),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,f.defines={},ae.getTransfer(p)===de&&(f.defines.SRGB_TRANSFER="");let D=lx[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Yf=new En,Zf=new Fi(1,1),$f=new Hr(1),Jf=new Fr,Kf=new go,Qf=new Vr,Af=[],Ef=[],Rf=new Float32Array(16),Cf=new Float32Array(9),If=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;If.set(n),i.uniformMatrix2fv(this.addr,!1,If),Ye(e,n)}}function mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),Ye(e,n)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Rf.set(n),i.uniformMatrix4fv(this.addr,!1,Rf),Ye(e,n)}}function xx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Cl(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cl(Zf):r=Yf,e.setTexture2D(t||r,s)}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kf,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cl($f):r=Qf,e.setTextureCube(t||r,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jf,s)}function Cx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return _x;case 35668:case 35672:return vx;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return bx;case 36295:return Sx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Rx}}function Ix(i,t){i.uniform1fv(this.addr,t)}function Px(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function Lx(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function Dx(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function Nx(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ux(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fx(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ox(i,t){i.uniform1iv(this.addr,t)}function Bx(i,t){i.uniform2iv(this.addr,t)}function zx(i,t){i.uniform3iv(this.addr,t)}function kx(i,t){i.uniform4iv(this.addr,t)}function Gx(i,t){i.uniform1uiv(this.addr,t)}function Vx(i,t){i.uniform2uiv(this.addr,t)}function Hx(i,t){i.uniform3uiv(this.addr,t)}function Wx(i,t){i.uniform4uiv(this.addr,t)}function Xx(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cl(Zf):a=Yf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qx(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kf,r[a])}function Yx(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cl($f):a=Qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Zx(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jf,r[a])}function $x(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Nx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Gx;case 36294:return Vx;case 36295:return Hx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cx(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function Jx(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pf(e,c===void 0?new ph(o,i,t):new mh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new gh(o),Pf(e,f)),e=f}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Jx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kx=37297,Qx=0;function jx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Df=new Ht;function t_(i){ae._getMatrix(Df,ae.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jx(i.getShaderSource(t),o)}else return r}function e_(i,t){let e=t_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n_={[kc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Hc]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};function i_(i,t){let e=n_[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new z;function s_(){ae.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function a_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fa(i){return i!==""}function Uf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(l_,c_)}function c_(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xh(e)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(i){return i.replace(h_,u_)}function u_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var f_={[ws]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function d_(i){return f_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p_={[rs]:"ENVMAP_MODE_REFRACTION"};function m_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":p_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g_={[Fo]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":g_[i.combine]||"ENVMAP_BLENDING_NONE"}function __(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=d_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m_(e),f=x_(e),u=r_(e),d=a_(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(_=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==xi?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=xh(a),a=Uf(a,e),a=Ff(a,e),o=xh(o),o=Uf(o,e),o=Ff(o,e),a=Of(a),o=Of(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,T=g+m+o,w=Lf(s,s.VERTEX_SHADER,v),C=Lf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(C)||"",U=D.trim(),W=O.trim(),k=P.trim(),G=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,C);else{let q=Nf(s,w,"vertex"),tt=Nf(s,C,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+q+`
`+tt)}else U!==""?Gt("WebGLProgram: Program Info Log:",U):(W===""||k==="")&&(Z=!1);Z&&(R.diagnostics={runnable:G,programLog:U,vertexShader:{log:W,prefix:_},fragmentShader:{log:k,prefix:m}})}s.deleteShader(w),s.deleteShader(C),x=new mr(s,p),b=o_(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Kx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=C,this}var v_=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}};function y_(i){return i===as||i===oa||i===la}function M_(i,t,e,n,s,r){let a=new Or,o=new _h,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,I,R,D,O){let P=R.fog,U=D.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||W,k),Z=u[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,at=tt!==void 0?tt.length:0,yt=0;U.morphAttributes.position!==void 0&&(yt=1),U.morphAttributes.normal!==void 0&&(yt=2),U.morphAttributes.color!==void 0&&(yt=3);let Zt,K,mt,Tt;if(Z){let xt=yi[Z];Zt=xt.vertexShader,K=xt.fragmentShader}else{Zt=x.vertexShader,K=x.fragmentShader;let xt=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,xt,Jt),mt=xt.id,Tt=Jt.id}let Nt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),qt=D.isInstancedMesh===!0,Be=D.isBatchedMesh===!0,Ot=!!x.map,me=!!x.matcap,Re=!!G,se=Re&&G.isPMREMTexture===!0,Qe=!!x.aoMap,Fe=!!x.lightMap,zn=!!x.bumpMap&&x.wireframe===!1,Ce=!!x.normalMap,Jn=!!x.displacementMap,je=!!x.emissiveMap,Nn=!!x.metalnessMap,kn=!!x.roughnessMap,Gn=x.anisotropy>0,B=x.clearcoat>0,Vn=x.diffuseRoughness>0,Ie=x.dispersion>0,Pe=x.retroreflectivity>0,ct=x.iridescence>0,We=x.sheen>0,Bt=x.transmission>0,Wt=Gn&&!!x.anisotropyMap,E=B&&!!x.clearcoatMap,y=B&&!!x.clearcoatNormalMap,V=B&&!!x.clearcoatRoughnessMap,et=Vn&&!!x.diffuseRoughnessMap,j=ct&&!!x.iridescenceMap,ot=ct&&!!x.iridescenceThicknessMap,ht=We&&!!x.sheenColorMap,J=We&&!!x.sheenRoughnessMap,Q=!!x.specularMap,lt=!!x.specularColorMap,wt=!!x.specularIntensityMap,L=Bt&&!!x.transmissionMap,$=Bt&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,pt=x.alphaTest>0,gt=!!x.alphaHash,zt=!!x.extensions,it=xi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(it=i.toneMapping);let $t=se?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,It={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Zt,fragmentShader:K,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Be,batchingColor:Be&&D._colorsTexture!==null,instancing:qt,instancingColor:qt&&D.instanceColor!==null,instancingMorph:qt&&D.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:me,envMap:Re,envMapMode:Re&&G.mapping,envMapPMREM:se,envMapMaxLod:se?$t.length-1:null,envMapSize:se?$t[0].width:null,aoMap:Qe,lightMap:Fe,bumpMap:zn,normalMap:Ce,displacementMap:Jn,emissiveMap:je,normalMapObjectSpace:Ce&&x.normalMapType===af,normalMapTangentSpace:Ce&&x.normalMapType===ca,packedNormalMap:Ce&&x.normalMapType===ca&&y_(x.normalMap.format),metalnessMap:Nn,roughnessMap:kn,anisotropy:Gn,anisotropyMap:Wt,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:Vn,diffuseRoughnessMap:et,dispersion:Ie,retroreflection:Pe,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:We,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:Q,specularColorMap:lt,specularIntensityMap:wt,transmission:Bt,transmissionMap:L,thicknessMap:$,gradientMap:nt,opaque:x.transparent===!1&&x.blending===fr&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:gt,combine:x.combine,mapUv:Ot&&d(x.map.channel),aoMapUv:Qe&&d(x.aoMap.channel),lightMapUv:Fe&&d(x.lightMap.channel),bumpMapUv:zn&&d(x.bumpMap.channel),normalMapUv:Ce&&d(x.normalMap.channel),displacementMapUv:Jn&&d(x.displacementMap.channel),emissiveMapUv:je&&d(x.emissiveMap.channel),metalnessMapUv:Nn&&d(x.metalnessMap.channel),roughnessMapUv:kn&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:lt&&d(x.specularColorMap.channel),specularIntensityMapUv:wt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ce||Gn),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ot||rt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:yt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===de,decodeVideoTextureEmissive:je&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===de,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Sn,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&x.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=u[x.type],I;if(b){let R=yi[b];I=vf.clone(R.uniforms)}else I=x.uniforms;return I}function T(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new __(i,b,x,s),c.push(I),h.set(b,I)),I}function w(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:S}}function b_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let T=o(u,d,p,_,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(u,d,p,_,m,g){let v=o(u,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||S_),n.length>1&&n.sort(d||zf),s.length>1&&s.sort(d||zf)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function w_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kf,i.set(n,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Rt};break;case"SpotLight":e={position:new z,direction:new z,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C_(i){let t=new T_,e=A_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ce,a=new ce;function o(c){let h=0,f=0,u=0,d=0,p=0,_=0,m=0,g=0,v=0,T=0,w=0,C=0,S=0,x=0,b=0,I=0;c.sort(R_);for(let D=0,O=c.length;D<O;D++){let P=c[D],U=P.color,W=P.intensity,k=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===as?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*W,f+=U.g*W,u+=U.b*W;else if(P.isSunLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=G;let at=q.getViewportCount();for(let yt=0;yt<at;yt++)n.sunShadowMatrix[_+yt]=q.getMatrix(yt),n.sunShadowCascade[_+yt]=q._cascadeData[yt];_+=at,p++}n.sun[d]=Z,d++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=Z,m++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(U).multiplyScalar(W),Z.distance=k,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[v]=Z;let q=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,q.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[v]=q.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=G,x++}v++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(U).multiplyScalar(W),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=Z,T++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=Z,g++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(W),Z.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[w]=Z,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==p||R.numDirectionalShadows!==C||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=p,R.numDirectionalShadows=C,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=b,n.version=E_++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let w=c[v];if(w.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(w.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Gf(i){let t=new C_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function I_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gf(i),t.set(s,[o])):r>=a.length?(o=new Gf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,D_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],N_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Vf=new ce,ua=new z,fh=new z;function U_(i,t,e){let n=new Qi,s=new Pt,r=new Pt,a=new he,o=new Mo,l=new bo,c={},h=e.maxTextureSize,f={[ss]:en,[en]:ss,[Sn]:Sn},u=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:P_,fragmentShader:L_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===zu&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=S.length;U<W;U++){let k=S[U],G=k.shadow;if(G===void 0){Gt("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ur){if(k.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ke(s.x,s.y,{format:as,type:sn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new Fi(s.x,s.y,wn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=ui,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ne,G.map.depthTexture.magFilter=Ne}else k.isPointLight?(G.map=new da(s.x),G.map.depthTexture=new Hr(s.x,si)):(G.map=new Ke(s.x,s.y),G.map.depthTexture=new Fi(s.x,s.y,si)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=ui,this.type===ws?(G.map.depthTexture.compareFunction=q?nh:eh,G.map.depthTexture.minFilter=tn,G.map.depthTexture.magFilter=tn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ne,G.map.depthTexture.magFilter=Ne);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,b);let at=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let yt=0;yt<tt;yt++){let Zt=G.getCamera(yt);if(k.isPointLight){let K=G.camera,mt=G.matrix,Tt=k.distance||K.far;Tt!==K.far&&(K.far=Tt,K.updateProjectionMatrix()),ua.setFromMatrixPosition(k.matrixWorld),K.position.copy(ua),fh.copy(K.position),fh.add(D_[yt]),K.up.copy(N_[yt]),K.lookAt(fh),K.updateMatrixWorld(),mt.makeTranslation(-ua.x,-ua.y,-ua.z),Vf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Vf,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(G.map),i.clear());let K=G.getViewport(yt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}n=G.getFrustum(yt),w(x,b,Zt,k,at,this.type)}G.isPointLightShadow!==!0&&this.type===ur&&v(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,D)};function v(S,x){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ke(s.x,s.y,{format:as,type:sn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function T(S,x,b,I){let R=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,P=x.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let W=U[P];W===void 0&&(W=R.clone(),U[P]=W,x.addEventListener("dispose",C)),R=W}if(R.visible=x.visible,R.wireframe=x.wireframe,I===ur?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function w(S,x,b,I,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===ur)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=t.update(S),W=S.material;if(Array.isArray(W)){let k=U.groups;for(let G=0,Z=k.length;G<Z;G++){let q=k[G],tt=W[q.materialIndex];if(tt&&tt.visible){let at=T(S,tt,I,D);S.onBeforeShadow(i,S,x,b,U,at,q),i.renderBufferDirect(b,null,U,at,S,q),S.onAfterShadow(i,S,x,b,U,at,q)}}}else if(W.visible){let k=T(S,W,I,D);S.onBeforeShadow(i,S,x,b,U,k,null),i.renderBufferDirect(b,null,U,k,S,null),S.onAfterShadow(i,S,x,b,U,k,null)}}let P=S.children;for(let U=0,W=P.length;U<W;U++)w(P[U],x,b,I,R,D)}function C(S){S.target.removeEventListener("dispose",C);for(let b in c){let I=c[b],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function F_(i,t){function e(){let L=!1,$=new he,nt=null,rt=new he(0,0,0,0);return{setMask:function(pt){nt!==pt&&!L&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){L=pt},setClear:function(pt,gt,zt,it,$t){$t===!0&&(pt*=it,gt*=it,zt*=it),$.set(pt,gt,zt,it),rt.equals($)===!1&&(i.clearColor(pt,gt,zt,it),rt.copy($))},reset:function(){L=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,nt=null,rt=null,pt=null;return{setReversed:function(gt){if($!==gt){let zt=t.get("EXT_clip_control");gt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),$=gt;let it=pt;pt=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(gt){gt?vt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(gt){nt!==gt&&!L&&(i.depthMask(gt),nt=gt)},setFunc:function(gt){if($&&(gt=xf[gt]),rt!==gt){switch(gt){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=gt}},setLocked:function(gt){L=gt},setClear:function(gt){pt!==gt&&(pt=gt,$&&(gt=1-gt),i.clearDepth(gt))},reset:function(){L=!1,nt=null,rt=null,pt=null,$=!1}}}function s(){let L=!1,$=null,nt=null,rt=null,pt=null,gt=null,zt=null,it=null,$t=null;return{setTest:function(It){L||(It?vt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(It){$!==It&&!L&&(i.stencilMask(It),$=It)},setFunc:function(It,xt,Jt){(nt!==It||rt!==xt||pt!==Jt)&&(i.stencilFunc(It,xt,Jt),nt=It,rt=xt,pt=Jt)},setOp:function(It,xt,Jt){(gt!==It||zt!==xt||it!==Jt)&&(i.stencilOp(It,xt,Jt),gt=It,zt=xt,it=Jt)},setLocked:function(It){L=It},setClear:function(It){$t!==It&&(i.clearStencil(It),$t=It)},reset:function(){L=!1,$=null,nt=null,rt=null,pt=null,gt=null,zt=null,it=null,$t=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,T=null,w=null,C=null,S=null,x=null,b=new Rt(0,0,0),I=0,R=!1,D=null,O=null,P=null,U=null,W=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=Z>=2);let tt=null,at={},yt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),K=new he().fromArray(yt),mt=new he().fromArray(Zt);function Tt(L,$,nt,rt){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(L,gt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<nt;zt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D($+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let Nt={};Nt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(js),Ce(!1),Jn(Nc),vt(i.CULL_FACE),Fe(Ts);function vt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function qt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Be(L,$){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[L]===$?!1:(i.bindFramebuffer(L,$),u[L]=$,!0)}function Ot(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function me(L,$){let nt=p,rt=!1;if(L){nt=d.get($),nt===void 0&&(nt=[],d.set($,nt));let pt=L.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,zt=pt.length;gt<zt;gt++)nt[gt]=i.COLOR_ATTACHMENT0+gt;nt.length=pt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function Re(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let se={[As]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};se[Vu]=i.MIN,se[Uo]=i.MAX;let Qe={[Hu]:i.ZERO,[ta]:i.ONE,[Wu]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(L,$,nt,rt,pt,gt,zt,it,$t,It){if(L===Ts){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),L!==No){if(L!==g||It!==R){if((v!==As||C!==As)&&(i.blendEquation(i.FUNC_ADD),v=As,C=As),It)switch(L){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",L);break}else switch(L){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",L);break}T=null,w=null,S=null,x=null,b.set(0,0,0),I=0,g=L,R=It}return}pt=pt||$,gt=gt||nt,zt=zt||rt,($!==v||pt!==C)&&(i.blendEquationSeparate(se[$],se[pt]),v=$,C=pt),(nt!==T||rt!==w||gt!==S||zt!==x)&&(i.blendFuncSeparate(Qe[nt],Qe[rt],Qe[gt],Qe[zt]),T=nt,w=rt,S=gt,x=zt),(it.equals(b)===!1||$t!==I)&&(i.blendColor(it.r,it.g,it.b,$t),b.copy(it),I=$t),g=L,R=!1}function zn(L,$){L.side===Sn?qt(i.CULL_FACE):vt(i.CULL_FACE);let nt=L.side===en;$&&(nt=!nt),Ce(nt),L.blending===fr&&L.transparent===!1?Fe(Ts):Fe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let rt=L.stencilWrite;o.setTest(rt),rt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Nn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function Jn(L){L!==Ou?(vt(i.CULL_FACE),L!==O&&(L===Nc?i.cullFace(i.BACK):L===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),O=L}function je(L){L!==P&&(G&&i.lineWidth(L),P=L)}function Nn(L,$,nt){L?(vt(i.POLYGON_OFFSET_FILL),(U!==$||W!==nt)&&(U=$,W=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):qt(i.POLYGON_OFFSET_FILL)}function kn(L){L?vt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function Gn(L){L===void 0&&(L=i.TEXTURE0+k-1),tt!==L&&(i.activeTexture(L),tt=L)}function B(L,$,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+k-1:nt=tt);let rt=at[nt];rt===void 0&&(rt={type:void 0,texture:void 0},at[nt]=rt),(rt.type!==L||rt.texture!==$)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(L,$||Nt[L]),rt.type=L,rt.texture=$)}function Vn(){let L=at[tt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function ct(){try{i.texSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function We(){try{i.texSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function et(){try{i.texImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function j(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function ot(L,$){f[L]!==$&&(i.pixelStorei(L,$),f[L]=$)}function ht(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function J(L){mt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),mt.copy(L))}function Q(L,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let rt=nt.get(L);rt===void 0&&(rt=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,rt,rt),nt.set(L,rt))}function lt(L,$,nt){let pt=c.get($).get(L);l[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,at={},u={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,T=null,w=null,C=null,S=null,x=null,b=new Rt(0,0,0),I=0,R=!1,D=null,O=null,P=null,U=null,W=null,K.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:qt,bindFramebuffer:Be,getBoundFramebuffer:Ot,drawBuffers:me,useProgram:Re,setBlending:Fe,setMaterial:zn,setFlipSided:Ce,setCullFace:Jn,setLineWidth:je,setPolygonOffset:Nn,setScissorTest:kn,activeTexture:Gn,bindTexture:B,unbindTexture:Vn,compressedTexImage2D:Ie,compressedTexImage3D:Pe,texImage2D:V,texImage3D:et,pixelStorei:ot,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:lt,texStorage2D:E,texStorage3D:y,texSubImage2D:ct,texSubImage3D:We,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:ht,viewport:J,reset:wt}}function O_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return m?new OffscreenCanvas(E,y):Ur("canvas")}function v(E,y,V){let et=1,j=Wt(E);if((j.width>V||j.height>V)&&(et=V/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ot=Math.floor(et*j.width),ht=Math.floor(et*j.height);u===void 0&&(u=g(ot,ht));let J=y?g(ot,ht):u;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(E,0,0,ot,ht),Gt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+ht+")."),J}else return"data"in E&&Gt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,y,V,et,j,ot=!1){if(E!==null){if(i[E]!==void 0)return i[E];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),V===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),y===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),V===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),V===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){let Q=ot?Nr:ae.getTransfer(j);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Q===de?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),V===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(E,y){let V;return E?y===null||y===si||y===Rs?V=i.DEPTH24_STENCIL8:y===wn?V=i.DEPTH32F_STENCIL8:y===dr&&(V=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===si||y===Rs?V=i.DEPTH_COMPONENT24:y===wn?V=i.DEPTH_COMPONENT32F:y===dr&&(V=i.DEPTH_COMPONENT16),V}function b(E,y){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ne&&E.minFilter!==tn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=new WeakRef(E);n.get(E).__ref=y,p.add(y),_.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function D(E){P(E.target)}function O(E){U(E.target)}function P(E){E.removeEventListener("dispose",D),R(E),k(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function U(E){E.removeEventListener("dispose",O),R(E),Z(E)}function W(){for(let E of p){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?U(y):P(y))}p.clear(),f.clear()}function k(E){let y=n.get(E);if(y.__webglInit===void 0)return;let V=E.source,et=d.get(V);if(et){let j=et[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(E),Object.keys(et).length===0&&d.delete(V)}n.remove(E)}function G(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let V=E.source,et=d.get(V);delete et[y.__cacheKey],a.memory.textures--}function Z(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&P(V),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let ot=0;ot<y.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(y.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let et=E.textures;for(let j=0,ot=et.length;j<ot;j++){let ht=n.get(et[j]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(E)}let q=0;function tt(){q=0}function at(){return q}function yt(E){q=E}function Zt(){let E=q;return E>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function K(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function mt(E,y){let V=n.get(E);if(E.isVideoTexture&&We(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let et=E.image;if(et===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(V,E,y);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function Tt(E,y){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Fe(V,E,y);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function Nt(E,y){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Fe(V,E,y);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function vt(E,y){let V=n.get(E);if(E.version>0&&V.__version!==E.version){zn(V,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let qt={[co]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},Be={[Ne]:i.NEAREST,[Oo]:i.NEAREST_MIPMAP_NEAREST,[Zc]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},Ot={[lf]:i.NEVER,[ih]:i.ALWAYS,[cf]:i.LESS,[eh]:i.LEQUAL,[hf]:i.EQUAL,[nh]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function me(E,y){let V=y.magFilter,et=y.minFilter;if(y.type===wn&&y.format!==ui&&y.format!==_i&&t.has("OES_texture_float_linear")===!1&&((V!==Ne||et!==Ne&&et!==Oo)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ne,et=et!==Ne&&et!==tn&&y.mipmaps.length>0?Oo:Ne),i.texParameteri(E,i.TEXTURE_WRAP_S,qt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,qt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,qt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Be[V]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Be[et]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ot[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ne||y.minFilter!==Zc&&y.minFilter!==Es||y.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Re(E,y){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",D),I(y));let et=y.source,j=d.get(et);j===void 0&&(j={},d.set(et,j));let ot=K(y);if(ot!==E.__cacheKey){j[ot]===void 0&&(j[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[ot].usedTimes++;let ht=j[E.__cacheKey];ht!==void 0&&(j[E.__cacheKey].usedTimes--,ht.usedTimes===0&&G(y)),E.__cacheKey=ot,E.__webglTexture=j[ot].texture}return V}function se(E,y,V){return Math.floor(Math.floor(E/V)/y)}function Qe(E,y,V,et){let ot=E.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,et,y.data);else{ot.sort((wt,L)=>wt.start-L.start);let ht=0;for(let wt=1;wt<ot.length;wt++){let L=ot[ht],$=ot[wt],nt=L.start+L.count,rt=se($.start,y.width,4),pt=se(L.start,y.width,4);$.start<=nt+1&&rt===pt&&se($.start+$.count-1,y.width,4)===rt?L.count=Math.max(L.count,$.start+$.count-L.start):(++ht,ot[ht]=$)}ot.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let wt=0,L=ot.length;wt<L;wt++){let $=ot[wt],nt=Math.floor($.start/4),rt=Math.ceil($.count/4),pt=nt%y.width,gt=Math.floor(nt/y.width),zt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,pt,gt,zt,it,V,et,y.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Fe(E,y,V){let et=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=i.TEXTURE_3D);let j=Re(E,y),ot=y.source;e.bindTexture(et,E.__webglTexture,i.TEXTURE0+V);let ht=n.get(ot);if(ot.version!==ht.__version||j===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let it=ae.getPrimaries(ae.workingColorSpace),$t=y.colorSpace===zi?null:ae.getPrimaries(y.colorSpace),It=y.colorSpace===zi||it===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,s.maxTextureSize);Q=Bt(y,Q);let lt=r.convert(y.format,y.colorSpace),wt=r.convert(y.type),L=S(y.internalFormat,lt,wt,y.normalized,y.colorSpace,y.isVideoTexture);me(et,y);let $,nt=y.mipmaps,rt=y.isVideoTexture!==!0,pt=ht.__version===void 0||j===!0,gt=ot.dataReady,zt=b(y,Q);if(y.isDepthTexture)L=x(y.format===_i,y.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,lt,wt,null));else if(y.isDataTexture)if(nt.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,zt,L,nt[0].width,nt[0].height);for(let it=0,$t=nt.length;it<$t;it++)$=nt[it],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,lt,wt,$.data):e.texImage2D(i.TEXTURE_2D,it,L,$.width,$.height,0,lt,wt,$.data);y.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,zt,L,Q.width,Q.height),gt&&Qe(y,Q,lt,wt)):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,lt,wt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,L,nt[0].width,nt[0].height,Q.depth);for(let it=0,$t=nt.length;it<$t;it++)if($=nt[it],y.format!==Tn)if(lt!==null)if(rt){if(gt)if(y.layerUpdates.size>0){let It=hh($.width,$.height,y.format,y.type);for(let xt of y.layerUpdates){let Jt=$.data.subarray(xt*It/$.data.BYTES_PER_ELEMENT,(xt+1)*It/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,xt,$.width,$.height,1,lt,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,Q.depth,lt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,L,$.width,$.height,Q.depth,0,$.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,Q.depth,lt,wt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,L,$.width,$.height,Q.depth,0,lt,wt,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,zt,L,nt[0].width,nt[0].height);for(let it=0,$t=nt.length;it<$t;it++)$=nt[it],y.format!==Tn?lt!==null?rt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,it,L,$.width,$.height,0,$.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,lt,wt,$.data):e.texImage2D(i.TEXTURE_2D,it,L,$.width,$.height,0,lt,wt,$.data)}else if(y.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,L,Q.width,Q.height,Q.depth),gt)if(y.layerUpdates.size>0){let it=hh(Q.width,Q.height,y.format,y.type);for(let $t of y.layerUpdates){let It=Q.data.subarray($t*it/Q.data.BYTES_PER_ELEMENT,($t+1)*it/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Q.width,Q.height,1,lt,wt,It)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,wt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,lt,wt,Q.data);else if(y.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,zt,L,Q.width,Q.height,Q.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,wt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,lt,wt,Q.data);else if(y.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,zt,L,Q.width,Q.height);else{let it=Q.width,$t=Q.height;for(let It=0;It<zt;It++)e.texImage2D(i.TEXTURE_2D,It,L,it,$t,0,lt,wt,null),it>>=1,$t>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==it){it.appendChild(Q),f.add(y),it.onpaint=Jt=>{let ze=Jt.changedElements;for(let Kn of f)ze.includes(Kn.image)&&(Kn.needsUpdate=!0)},it.requestPaint();return}let $t;try{$t=it.getElementImageDefaultSize(Q)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;it.requestPaint();return}let It=Math.ceil($t.width),xt=Math.ceil($t.height);if(It===0||xt===0)return;(pt||E.__width!==It||E.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=It,E.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:It,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&pt){let it=Wt(nt[0]);e.texStorage2D(i.TEXTURE_2D,zt,L,it.width,it.height)}for(let it=0,$t=nt.length;it<$t;it++)$=nt[it],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,wt,$):e.texImage2D(i.TEXTURE_2D,it,L,lt,wt,$);y.generateMipmaps=!1}else if(rt){if(pt){let it=Wt(Q);e.texStorage2D(i.TEXTURE_2D,zt,L,it.width,it.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,wt,Q)}else e.texImage2D(i.TEXTURE_2D,0,L,lt,wt,Q);T(y)&&y.mipmapsAutoUpdate===!0&&w(et),ht.__version=ot.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function zn(E,y,V){if(y.image.length!==6)return;let et=Re(E,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let ot=n.get(j);if(j.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let ht=ae.getPrimaries(ae.workingColorSpace),J=y.colorSpace===zi?null:ae.getPrimaries(y.colorSpace),Q=y.colorSpace===zi||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,wt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let xt=0;xt<6;xt++)!lt&&!wt?L[xt]=v(y.image[xt],!0,s.maxCubemapSize):L[xt]=wt?y.image[xt].image:y.image[xt],L[xt]=Bt(y,L[xt]);let $=L[0],nt=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),pt=S(y.internalFormat,nt,rt,y.normalized,y.colorSpace),gt=y.isVideoTexture!==!0,zt=ot.__version===void 0||et===!0,it=j.dataReady,$t=b(y,$);me(i.TEXTURE_CUBE_MAP,y);let It;if(y.isDepthTexture){if(pt=x(y.format===_i,y.type),zt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,$.width,$.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,$.width,$.height,0,nt,rt,null)}else if(lt){gt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,pt,$.width,$.height);for(let xt=0;xt<6;xt++){It=L[xt].mipmaps;for(let Jt=0;Jt<It.length;Jt++){let ze=It[Jt];y.format!==Tn?nt!==null?gt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,ze.width,ze.height,nt,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,pt,ze.width,ze.height,0,ze.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,ze.width,ze.height,nt,rt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,pt,ze.width,ze.height,0,nt,rt,ze.data)}}}else{if(It=y.mipmaps,gt&&zt){It.length>0&&$t++;let xt=Wt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,pt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(wt){gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,L[xt].width,L[xt].height,nt,rt,L[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,L[xt].width,L[xt].height,0,nt,rt,L[xt].data);for(let Jt=0;Jt<It.length;Jt++){let Kn=It[Jt].image[xt].image;gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,Kn.width,Kn.height,nt,rt,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,pt,Kn.width,Kn.height,0,nt,rt,Kn.data)}}else{gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,nt,rt,L[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,nt,rt,L[xt]);for(let Jt=0;Jt<It.length;Jt++){let ze=It[Jt];gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,nt,rt,ze.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,pt,nt,rt,ze.image[xt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ot.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Ce(E,y,V,et,j,ot){let ht=r.convert(V.format,V.colorSpace),J=r.convert(V.type),Q=S(V.internalFormat,ht,J,V.normalized,V.colorSpace),lt=n.get(y),wt=n.get(V);if(wt.__renderTarget=y,!lt.__hasExternalTextures){let L=Math.max(1,y.width>>ot),$=Math.max(1,y.height>>ot);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,Q,L,$,y.depth,0,ht,J,null):e.texImage2D(j,ot,Q,L,$,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,wt.__webglTexture,0,Pe(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,wt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jn(E,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let et=y.depthTexture,j=et&&et.isDepthTexture?et.type:null,ot=x(y.stencilBuffer,j),ht=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(y),ot,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(y),ot,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ot,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,E)}else{let et=y.textures;for(let j=0;j<et.length;j++){let ot=et[j],ht=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),Q=S(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(y),Q,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(E,y,V){let et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let ot=et?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||ot.width!==y.width||ot.height!==y.height)&&(ot.width=y.width,ot.height=y.height,y.depthTexture.needsUpdate=!0),et?vt(y.depthTexture,0):mt(y.depthTexture,0);let ht=j.__webglTexture,J=Pe(y),Q=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,lt=y.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ui)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Q,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Q,ht,0);else if(y.depthTexture.format===_i)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Q,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(E){let y=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=et}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)je(y.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?je(y.__webglFramebuffer[0],E,0):je(y.__webglFramebuffer,E,0);else if(V){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=i.createRenderbuffer(),Jn(y.__webglDepthbuffer[et],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Jn(y.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kn(E,y,V){let et=n.get(E);y!==void 0&&Ce(et.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Nn(E)}function Gn(E){let y=E.texture,V=n.get(E),et=n.get(y);E.addEventListener("dispose",O),I(E);let j=E.textures,ot=E.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=y.version,a.memory.textures++),ot){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)V.__webglFramebuffer[J][Q]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,Q=j.length;J<Q;J++){let lt=n.get(j[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ct(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Q=j[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let lt=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),L=S(Q.internalFormat,lt,wt,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),$=Pe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Jn(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),me(i.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Ce(V.__webglFramebuffer[J][Q],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Ce(V.__webglFramebuffer[J],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,Q=j.length;J<Q;J++){let lt=j[J],wt=n.get(lt),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,wt.__webglTexture),me(L,lt),Ce(V.__webglFramebuffer,E,lt,i.COLOR_ATTACHMENT0+J,L,0),T(lt)&&w(L)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),me(J,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Ce(V.__webglFramebuffer[Q],E,y,i.COLOR_ATTACHMENT0,J,Q);else Ce(V.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,J,0);T(y)?w(J):y.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Nn(E)}function B(E){let y=E.textures;for(let V=0,et=y.length;V<et;V++){let j=y[V];if(T(j)&&j.mipmapsAutoUpdate===!0){let ot=C(E),ht=n.get(j).__webglTexture;e.bindTexture(ot,ht),w(ot),e.unbindTexture()}}}let Vn=[];function Ie(E){if(E.samples>0){if(ct(E)===!1){let y=E.textures,V=E.width,et=E.height,j=i.COLOR_BUFFER_BIT,ot=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(E),J=y.length>1;if(J)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let wt=n.get(y[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,V,et,0,0,V,et,j,i.NEAREST),l===!0&&(Vn.length=0,Vn.push(i.COLOR_ATTACHMENT0+lt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Vn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let wt=n.get(y[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Pe(E){return Math.min(s.maxSamples,E.samples)}function ct(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function We(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Bt(E,y){let V=E.colorSpace,et=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==_s&&V!==zi&&(ae.getTransfer(V)===de?(et!==Tn||j!==nn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",V)),y}function Wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=tt,this.getTextureUnits=at,this.setTextureUnits=yt,this.setTexture2D=mt,this.setTexture2DArray=Tt,this.setTexture3D=Nt,this.setTextureCube=vt,this.rebindTextures=kn,this.setupRenderTarget=Gn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ct,this.dispose=W}function B_(i,t){function e(n,s=zi){let r,a=ae.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Jc)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===th)return i.RGB;if(n===Tn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===pr)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===as)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Ho)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===$o||n===Jo||n===Ko||n===Qo||n===oa||n===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===$o)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ko)return r.COMPRESSED_R11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===_l||n===la||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new yh,g={},v=e.getContextAttributes(),T=null,w=null,C=[],S=[],x=new Pt,b=null,I=null,R=new fn;R.viewport=new he;let D=new fn;D.viewport=new he;let O=[R,D],P=new Do,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=C[K];return mt===void 0&&(mt=new ir,C[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=C[K];return mt===void 0&&(mt=new ir,C[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=C[K];return mt===void 0&&(mt=new ir,C[K]=mt),mt.getHandSpace()};function k(K){let mt=S.indexOf(K.inputSource);if(mt===-1)return;let Tt=C[mt];Tt!==void 0&&(Tt.update(K.inputSource,K.frame,c||a),Tt.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<C.length;K++){let mt=S[K];mt!==null&&(S[K]=null,C[K].disconnect(mt))}U=null,W=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,w=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Nt=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?_i:ui,Nt=v.stencil?Rs:si);let qt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Ke(u.textureWidth,u.textureHeight,{format:Tn,type:nn,depthTexture:new Fi(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ke(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let mt=0;mt<K.removed.length;mt++){let Tt=K.removed[mt],Nt=S.indexOf(Tt);Nt>=0&&(S[Nt]=null,C[Nt].disconnect(Tt))}for(let mt=0;mt<K.added.length;mt++){let Tt=K.added[mt],Nt=S.indexOf(Tt);if(Nt===-1){for(let qt=0;qt<C.length;qt++)if(qt>=S.length){S.push(Tt),Nt=qt;break}else if(S[qt]===null){S[qt]=Tt,Nt=qt;break}if(Nt===-1)break}let vt=C[Nt];vt&&vt.connect(Tt)}}function q(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let mt=K.near,Tt=K.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),P.near=D.near=R.near=mt,P.far=D.far=R.far=Tt,(U!==P.near||W!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,W=P.far),P.layers.mask=K.layers.mask|6,R.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Nt=K.parent,vt=P.cameras;q(P,Nt);for(let qt=0;qt<vt.length;qt++)q(vt[qt],Nt);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,P,Nt)};function tt(K,mt,Tt){Tt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(Tt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(K){return g[K]};let at=null;function yt(K,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let Nt=!1;Tt.length!==P.cameras.length&&(P.cameras.length=0,Nt=!0);for(let Ot=0;Ot<Tt.length;Ot++){let me=Tt[Ot],Re=null;if(d!==null)Re=d.getViewport(me);else{let Qe=f.getViewSubImage(u,me);Re=Qe.viewport,Ot===0&&(t.setRenderTargetTextures(w,Qe.colorTexture,Qe.depthStencilTexture),t.setRenderTarget(w))}let se=O[Ot];se===void 0&&(se=new fn,se.layers.enable(Ot),se.viewport=new he,O[Ot]=se),se.matrix.fromArray(me.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(me.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Re.x,Re.y,Re.width,Re.height),Ot===0&&(P.matrix.copy(se.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Nt===!0&&P.cameras.push(se)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ot=f.getDepthInformation(Tt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<Tt.length;Ot++){let me=Tt[Ot].camera;if(me){let Re=g[me];Re||(Re=new Wr,g[me]=Re);let se=f.getCameraImage(me);Re.sourceTexture=se}}}}for(let Tt=0;Tt<C.length;Tt++){let Nt=S[Tt],vt=C[Tt];Nt!==null&&vt!==void 0&&vt.update(Nt,mt,c||a)}at&&at(K,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Zt=new Hf;Zt.setAnimationLoop(yt),this.setAnimationLoop=function(K){at=K},this.dispose=function(){}}},G_=new ce,jf=new Ht;jf.set(-1,0,0,0,1,0,0,0,1);function V_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,oh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),T=v.envMap,w=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,t,e,n){let s={},r={};function a(v,T){let w=T.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,T){let w=s[v.id];w===void 0&&(p(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",m));let C=T.program;n.updateUBOMapping(v,C);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let T=i.createBuffer(),w=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],w=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,x=w.length;S<x;S++){let b=w[S];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)h(b[I],S,I,C);else h(b,S,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,w,C){if(u(v,T,w,C)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],D=_(R,!0);f(R,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,T,w){typeof v=="number"||typeof v=="boolean"?T[w]=v:v.isMatrix3?(T[w]=v.elements[0],T[w+1]=v.elements[1],T[w+2]=v.elements[2],T[w+3]=0,T[w+4]=v.elements[3],T[w+5]=v.elements[4],T[w+6]=v.elements[5],T[w+7]=0,T[w+8]=v.elements[6],T[w+9]=v.elements[7],T[w+10]=v.elements[8],T[w+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-w),w):v.toArray(T,w)}function u(v,T,w,C){let S=v.value,x=T+"_"+w;if(Array.isArray(S)){C[x]===void 0&&(C[x]=[]);let b=C[x],I=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(I=!0);return I}return d(S,C,x)}function d(v,T,w){if(T[w]===void 0)return typeof v=="number"||typeof v=="boolean"?T[w]=v:ArrayBuffer.isView(v)?T[w]=v.slice():T[w]=v.clone(),!0;{let C=T[w];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return T[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(v){let T=v.uniforms,w=0,C=16;for(let x=0,b=T.length;x<b;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,D=I.length;R<D;R++){let O=I[R],P=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(T[x])||Array.isArray(O.value),W=w;for(let G=0,Z=P.length;G<Z;G++){let q=P[G],tt=_(q,U),at=w%C,yt=at%tt.boundary,Zt=at+yt;w+=yt,Zt!==0&&C-Zt<tt.storage&&(w+=C-Zt),G===0&&(W=w),w+=tt.storage}let k=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new k((w-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let S=w%C;return S>0&&(w+=C-S),v.__size=w,v.__cache={},this}function _(v,T){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var W_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function X_(){return vi===null&&(vi=new Ms(W_,16,16,as,sn),vi.name="DFG_LUT",vi.minFilter=tn,vi.magFilter=tn,vi.wrapS=Wn,vi.wrapT=Wn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var El=class{constructor(t={}){let{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=nn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Ho,Vo,Go]),g=new Set([nn,si,dr,Rs,zo,ko]),v=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,S=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,P=null,U=null,W=null;this._outputColorSpace=On;let k=0,G=0,Z=null,q=-1,tt=null,at=new he,yt=new he,Zt=null,K=new Rt(0),mt=0,Tt=e.width,Nt=e.height,vt=1,qt=null,Be=null,Ot=new he(0,0,Tt,Nt),me=new he(0,0,Tt,Nt),Re=!1,se=new Qi,Qe=new xo,Fe=!1,zn=!1,Ce=new ce,Jn=new z,je=new he,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kn=!1;function Gn(){return Z===null?vt:1}let B=n;function Vn(M,F){return e.getContext(M,F)}let Ie,Pe,ct,We,Bt,Wt,E,y,V,et,j,ot,ht,J,Q,lt,wt,L,$,nt,rt,pt,gt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){let F="webgl2";if(B=Vn(F,M),B===null)throw Vn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(M){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),kt("WebGLRenderer: "+M.message),M}function zt(){Ie=new nx(B),Ie.init(),rt=new B_(B,Ie),Pe=new Xg(B,Ie,t,rt),ct=new F_(B,Ie),Pe.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),P=B.createFramebuffer(),U=B.createFramebuffer(),W=B.createFramebuffer(),We=new rx(B),Bt=new b_,Wt=new O_(B,Ie,ct,Bt,Pe,rt,We),E=new ex(R),y=new sm(B),pt=new Hg(B,y),V=new ix(B,y,We,pt),et=new ox(B,V,y,pt,We),L=new ax(B,Pe,Wt),Q=new qg(Bt),j=new M_(R,E,Ie,Pe,pt,Q),ot=new V_(R,Bt),ht=new w_,J=new I_(Ie),wt=new Vg(R,E,ct,et,p,l),lt=new U_(R,et,Pe),gt=new H_(B,We,Pe,ct),$=new Wg(B,Ie,We),nt=new sx(B,Ie,We),We.programs=j.programs,R.capabilities=Pe,R.extensions=Ie,R.properties=Bt,R.renderLists=ht,R.shadowMap=lt,R.state=ct,R.info=We}_!==nn&&(I=new cx(_,e.width,e.height,o,s,r));let it=new Mh(R,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let M=Ie.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ie.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(M){M===void 0||M===vt||(vt=M,this.setSize(Tt,Nt,!1))},this.getSize=function(M){return M.set(Tt,Nt)},this.setSize=function(M,F,Y=!0){if(it.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=M,Nt=F,e.width=Math.floor(M*vt),e.height=Math.floor(F*vt),Y===!0&&(e.style.width=M+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(Tt*vt,Nt*vt).floor()},this.setDrawingBufferSize=function(M,F,Y){Tt=M,Nt=F,vt=Y,e.width=Math.floor(M*Y),e.height=Math.floor(F*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(_===nn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(at)},this.getViewport=function(M){return M.copy(Ot)},this.setViewport=function(M,F,Y,H){M.isVector4?Ot.set(M.x,M.y,M.z,M.w):Ot.set(M,F,Y,H),ct.viewport(at.copy(Ot).multiplyScalar(Gn()).round())},this.getScissor=function(M){return M.copy(me)},this.setScissor=function(M,F,Y,H){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,F,Y,H),ct.scissor(yt.copy(me).multiplyScalar(Gn()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(M){ct.setScissorTest(Re=M)},this.setOpaqueSort=function(M){qt=M},this.setTransparentSort=function(M){Be=M},this.getClearColor=function(M){return M.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Y=!0){let H=0;if(M){let X=!1;if(Z!==null){let ut=Z.texture.format;X=m.has(ut)}if(X){let ut=Z.texture.type,At=g.has(ut),ft=wt.getClearColor(),Mt=wt.getClearAlpha(),Lt=ft.r,Vt=ft.g,re=ft.b;At?(v[0]=Lt,v[1]=Vt,v[2]=re,v[3]=Mt,B.clearBufferuiv(B.COLOR,0,v)):(T[0]=Lt,T[1]=Vt,T[2]=re,T[3]=Mt,B.clearBufferiv(B.COLOR,0,T))}else H|=B.COLOR_BUFFER_BIT}F&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I!==null&&I.dispose(),wt.dispose(),ht.dispose(),J.dispose(),Wt.dispose(),Bt.dispose(),E.dispose(),et.dispose(),V.dispose(),pt.dispose(),gt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Kh),it.removeEventListener("sessionend",Qh),hs.stop()};function $t(M){M.preventDefault(),rh("WebGLRenderer: Context Lost."),D=!0}function It(){rh("WebGLRenderer: Context Restored."),D=!1;let M=We.autoReset,F=lt.enabled,Y=lt.autoUpdate,H=lt.needsUpdate,X=lt.type;zt(),We.autoReset=M,lt.enabled=F,lt.autoUpdate=Y,lt.needsUpdate=H,lt.type=X}function xt(M){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Jt(M){let F=M.target;F.removeEventListener("dispose",Jt),ze(F)}function ze(M){Kn(M),Bt.remove(M)}function Kn(M){let F=Bt.get(M).programs;F!==void 0&&(F.forEach(function(Y){j.releaseProgram(Y)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Y,H,X,ut){F===null&&(F=Nn);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,ft=rp(M,F,Y,H,X);ct.setMaterial(H,At);let Mt=Y.index,Lt=1;if(H.wireframe===!0){if(Mt=V.getWireframeAttribute(Y),Mt===void 0)return;Lt=2}let Vt=Y.drawRange,re=Y.attributes.position,Ct=Vt.start*Lt,te=(Vt.start+Vt.count)*Lt;ut!==null&&(Ct=Math.max(Ct,ut.start*Lt),te=Math.min(te,(ut.start+ut.count)*Lt)),Mt!==null?(Ct=Math.max(Ct,0),te=Math.min(te,Mt.count)):re!=null&&(Ct=Math.max(Ct,0),te=Math.min(te,re.count));let Oe=te-Ct;if(Oe<0||Oe===1/0)return;pt.setup(X,H,ft,Y,Mt);let ve,_e=$;if(Mt!==null&&(ve=y.get(Mt),_e=nt,_e.setIndex(ve)),X.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*Gn()),_e.setMode(B.LINES)):_e.setMode(B.TRIANGLES);else if(X.isLine){let ln=H.linewidth;ln===void 0&&(ln=1),ct.setLineWidth(ln*Gn()),X.isLineSegments?_e.setMode(B.LINES):X.isLineLoop?_e.setMode(B.LINE_LOOP):_e.setMode(B.LINE_STRIP)}else X.isPoints?_e.setMode(B.POINTS):X.isSprite&&_e.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ln=X._multiDrawStarts,Et=X._multiDrawCounts,Mn=X._multiDrawCount,ue=Mt?y.get(Mt).bytesPerElement:1,us=Bt.get(H).currentProgram.getUniforms();for(let cn=0;cn<Mn;cn++)us.setValue(B,"_gl_DrawID",cn),_e.render(ln[cn]/ue,Et[cn])}else if(X.isInstancedMesh)_e.renderInstances(Ct,Oe,X.count);else if(Y.isInstancedBufferGeometry){let ln=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,ln);_e.renderInstances(Ct,Oe,Et)}else _e.render(Ct,Oe)};function Jh(M,F,Y,H){O!==null&&M.isNodeMaterial&&O.setObject(H,M),Fe===!0&&Q.setState(M,Y,!1),M.transparent===!0&&M.side===Sn&&M.forceSinglePass===!1?(M.side=en,M.needsUpdate=!0,Ar(M,F,H),M.side=ss,M.needsUpdate=!0,Ar(M,F,H),M.side=Sn):Ar(M,F,H)}this.compile=function(M,F,Y=null){Y===null&&(Y=M),O!==null&&O.renderStart(M,F,Y),S=J.get(Y),S.init(F),b.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==Y&&M.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),zn=this.localClippingEnabled,Fe=Q.init(this.clippingPlanes,zn),Fe===!0&&Q.setGlobalState(this.clippingPlanes,F),O!==null&&lt.render(S.state.shadowsArray,Y,F);let H=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ut=X.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){let ft=ut[At];Jh(ft,Y,F,X),H.add(ft)}else Jh(ut,Y,F,X),H.add(ut)}),S=b.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(M,F,Y=null){let H=this.compile(M,F,Y);return new Promise(X=>{function ut(){if(H.forEach(function(At){let Mt=Bt.get(At).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(At)}),H.size===0){X(M);return}setTimeout(ut,10)}Ie.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let jl=null;function ip(M){jl&&jl(M)}function Kh(){hs.stop()}function Qh(){hs.start()}let hs=new Hf;hs.setAnimationLoop(ip),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(M){jl=M,it.setAnimationLoop(M),M===null?hs.stop():hs.start()},it.addEventListener("sessionstart",Kh),it.addEventListener("sessionend",Qh),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(M,F);let Y=it.enabled===!0&&it.isPresenting===!0,H=I!==null&&(Z===null||Y)&&I.begin(R,Z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,F,Z),S=J.get(M,b.length),S.init(F),S.state.textureUnits=Wt.getTextureUnits(),b.push(S),Ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Qe.setFromArrayCamera(F):se.setFromProjectionMatrix(Ce,Xn,F.reversedDepth),zn=this.localClippingEnabled,Fe=Q.init(this.clippingPlanes,zn),C=ht.get(M,x.length),C.init(),x.push(C),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&tc(At,F,-1/0,R.sortObjects)}tc(M,F,0,R.sortObjects),C.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&C.sort(qt,Be),kn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,kn&&wt.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&Q.beginShadows();let X=S.state.shadowsArray;if(lt.render(X,M,F),Fe===!0&&Q.endShadows(),(H&&I.hasRenderPass())===!1){let At=C.opaque,ft=C.transmissive;if(S.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(ft.length>0)for(let Lt=0,Vt=Mt.length;Lt<Vt;Lt++){let re=Mt[Lt];tu(At,ft,M,re)}kn&&wt.render(M);for(let Lt=0,Vt=Mt.length;Lt<Vt;Lt++){let re=Mt[Lt];jh(C,M,re,re.viewport)}}else ft.length>0&&tu(At,ft,M,F),kn&&wt.render(M),jh(C,M,F)}Z!==null&&G===0&&(Wt.updateMultisampleRenderTarget(Z),Wt.updateRenderTargetMipmap(Z)),H&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,F),pt.resetDefaultState(),q=-1,tt=null,b.pop(),b.length>0?(S=b[b.length-1],Wt.setTextureUnits(S.state.textureUnits),Fe===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,O!==null&&O.renderEnd()};function tc(M,F,Y,H){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let At=F.isArrayCamera?Qe:se;if(!M.frustumCulled||M.intersectsFrustum(At)){H&&je.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ce);let ft=et.update(M),Mt=M.material;Mt.visible&&C.push(M,ft,Mt,Y,je.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let At=F.isArrayCamera?Qe:se;if(!M.frustumCulled||M.intersectsFrustum(At)){let ft=et.update(M),Mt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),je.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),je.copy(ft.boundingSphere.center)),je.applyMatrix4(M.matrixWorld).applyMatrix4(Ce)),Array.isArray(Mt)){let Lt=ft.groups;for(let Vt=0,re=Lt.length;Vt<re;Vt++){let Ct=Lt[Vt],te=Mt[Ct.materialIndex];te&&te.visible&&C.push(M,ft,te,Y,je.z,Ct,F)}}else Mt.visible&&C.push(M,ft,Mt,Y,je.z,null,F)}}}let ut=M.children;for(let At=0,ft=ut.length;At<ft;At++)tc(ut[At],F,Y,H)}function jh(M,F,Y,H){let{opaque:X,transmissive:ut,transparent:At}=M;S.setupLightsView(Y),Fe===!0&&Q.setGlobalState(R.clippingPlanes,Y),H&&ct.viewport(at.copy(H)),X.length>0&&wa(X,F,Y),ut.length>0&&wa(ut,F,Y),At.length>0&&wa(At,F,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function tu(M,F,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ct=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Ke(1,1,{generateMipmaps:!0,type:Ct?sn:nn,minFilter:Es,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let ut=S.state.transmissionRenderTarget[H.id],At=H.viewport||at;ut.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(ut),R.getClearColor(K),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),kn&&wt.render(Y);let Vt=R.toneMapping;R.toneMapping=xi;let re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Fe===!0&&Q.setGlobalState(R.clippingPlanes,H),wa(M,Y,H),Wt.updateMultisampleRenderTarget(ut),Wt.updateRenderTargetMipmap(ut),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let te=0,Oe=F.length;te<Oe;te++){let ve=F[te],{object:_e,geometry:ln,material:Et,group:Mn}=ve;if(Et.side===Sn&&_e.layers.test(H.layers)){let ue=Et.side;Et.side=en,Et.needsUpdate=!0,eu(_e,Y,H,ln,Et,Mn),Et.side=ue,Et.needsUpdate=!0,Ct=!0}}Ct===!0&&(Wt.updateMultisampleRenderTarget(ut),Wt.updateRenderTargetMipmap(ut))}R.setRenderTarget(ft,Mt,Lt),R.setClearColor(K,mt),re!==void 0&&(H.viewport=re),R.toneMapping=Vt}function wa(M,F,Y){let H=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ut=M.length;X<ut;X++){let At=M[X],{object:ft,geometry:Mt,group:Lt}=At,Vt=At.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),ft.layers.test(Y.layers)&&eu(ft,F,Y,Mt,Vt,Lt)}}function eu(M,F,Y,H,X,ut){O!==null&&X.isNodeMaterial&&O.setObject(M,X),M.onBeforeRender(R,F,Y,H,X,ut),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(R,F,Y,H,M,ut),X.transparent===!0&&X.side===Sn&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,R.renderBufferDirect(Y,F,H,X,M,ut),X.side=ss,X.needsUpdate=!0,R.renderBufferDirect(Y,F,H,X,M,ut),X.side=Sn):R.renderBufferDirect(Y,F,H,X,M,ut),M.onAfterRender(R,F,Y,H,X,ut)}function nu(M){let F=0;for(let Y of M)Y.texture!==null&&F++;return F}function Ar(M,F,Y){F.isScene!==!0&&(F=Nn);let H=Bt.get(M),X=S.state.lights,ut=S.state.shadowsArray,At=X.state.version,ft=j.getParameters(M,X.state,ut,F,Y,S.state.lightProbeGridArray),Mt=j.getProgramCacheKey(ft),Lt=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Vt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=E.get(M.envMap||H.environment,Vt),H.envMapRotation=H.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Lt===void 0&&(M.addEventListener("dispose",Jt),Lt=new Map,H.programs=Lt,H.programVariants=new Map);let re=Lt.get(Mt);if(re!==void 0){if(H.currentProgram===re&&H.lightsStateVersion===At)return su(M,ft),re}else ft.uniforms=j.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,Y,ft),M.onBeforeCompile(ft,R),re=j.acquireProgram(ft,Mt),Lt.set(Mt,re),H.uniforms=ft.uniforms;let Ct=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),su(M,ft),H.needsLights=op(M),H.lightsStateVersion=At,H.needsLights&&(Ct.ambientLightColor.value=X.state.ambient,Ct.sunLights.value=X.state.sun,Ct.sunLightShadows.value=X.state.sunShadow,Ct.directionalLights.value=X.state.directional,Ct.directionalLightShadows.value=X.state.directionalShadow,Ct.spotLights.value=X.state.spot,Ct.spotLightShadows.value=X.state.spotShadow,Ct.rectAreaLights.value=X.state.rectArea,Ct.ltc_1.value=X.state.rectAreaLTC1,Ct.ltc_2.value=X.state.rectAreaLTC2,Ct.pointLights.value=X.state.point,Ct.pointLightShadows.value=X.state.pointShadow,Ct.hemisphereLights.value=X.state.hemi,Ct.sunShadowMatrix.value=X.state.sunShadowMatrix,Ct.sunShadowCascade.value=X.state.sunShadowCascade,Ct.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ct.spotLightMatrix.value=X.state.spotLightMatrix,Ct.spotLightMap.value=X.state.spotLightMap,Ct.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=nu(S.state.lightProbeGridArray),H.currentProgram=re,H.uniformsList=null,re}function sp(M,F,Y,H,X){let ut=Bt.get(M),At=ut.currentProgram.id+","+H+","+X,ft=ut.programVariants.get(At);return ft===void 0?(ft=Ar(M,F,Y),ut.programVariants.set(At,ft)):(ut.currentProgram=ft,ut.uniformsList=null,ut.outputColorSpace=H,ut.toneMapping=X),ft}function iu(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=mr.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function su(M,F){let Y=Bt.get(M);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function rp(M,F,Y,H,X){F.isScene!==!0&&(F=Nn),Wt.resetTextureUnits();let ut=F.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,ft=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ae.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Lt=E.get(H.envMap||At,Mt),Vt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,re=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,ve=xi;H.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ve=R.toneMapping);let _e=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ln=_e!==void 0?_e.length:0,Et=Bt.get(H),Mn=S.state.lights;if(Fe===!0&&(zn===!0||M!==tt)){let be=M===tt&&H.id===q;Q.setState(H,M,be)}let ue=!1,us=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Mn.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==Lt||H.fog===!0&&Et.fog!==ut||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Vt||Et.vertexTangents!==re||Et.morphTargets!==Ct||Et.morphNormals!==te||Et.morphColors!==Oe||Et.morphTargetsCount!==ln||Et.numLightProbeGrids!==nu(S.state.lightProbeGridArray)?ue=!0:(Et.outputColorSpace!==ft||Et.toneMapping!==ve)&&(us=!0):(ue=!0,Et.__version=H.version);let cn=Et.currentProgram;(ue===!0||us===!0)&&(cn=us===!0?sp(H,F,X,ft,ve):Ar(H,F,X),O&&H.isNodeMaterial&&O.onUpdateProgram(H,cn,Et));let Ta=!1,qi=!1,fs=!1,le=cn.getUniforms(),Je=Et.uniforms;if(ct.useProgram(cn.program)&&(Ta=!0,qi=!0,fs=!0),H.id!==q&&(q=H.id,qi=!0),Ta||tt!==M){ct.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),le.setValue(B,"projectionMatrix",M.projectionMatrix),le.setValue(B,"viewMatrix",M.matrixWorldInverse);let Xe=le.map.cameraPosition;Xe!==void 0&&Xe.setValue(B,Jn.setFromMatrixPosition(M.matrixWorld)),Pe.logarithmicDepthBuffer&&le.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&le.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,qi=!0,fs=!0)}if(Et.needsLights&&(Mn.state.sunShadowMap.length>0&&le.setValue(B,"sunShadowMap",Mn.state.sunShadowMap,Wt),Mn.state.directionalShadowMap.length>0&&le.setValue(B,"directionalShadowMap",Mn.state.directionalShadowMap,Wt),Mn.state.spotShadowMap.length>0&&le.setValue(B,"spotShadowMap",Mn.state.spotShadowMap,Wt),Mn.state.pointShadowMap.length>0&&le.setValue(B,"pointShadowMap",Mn.state.pointShadowMap,Wt)),X.isSkinnedMesh){le.setOptional(B,X,"bindMatrix"),le.setOptional(B,X,"bindMatrixInverse");let be=X.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),le.setValue(B,"boneTexture",be.boneTexture,Wt))}X.isBatchedMesh&&(le.setOptional(B,X,"batchingTexture"),le.setValue(B,"batchingTexture",X._matricesTexture,Wt),le.setOptional(B,X,"batchingIdTexture"),le.setValue(B,"batchingIdTexture",X._indirectTexture,Wt),le.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&le.setValue(B,"batchingColorTexture",X._colorsTexture,Wt));let Qn=Y.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&L.update(X,Y,cn),(qi||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,le.setValue(B,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Je.envMapIntensity.value=F.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=X_()),qi){if(le.setValue(B,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&ap(Je,fs),ut&&H.fog===!0&&ot.refreshFogUniforms(Je,ut),ot.refreshMaterialUniforms(Je,H,vt,Nt,S.state.transmissionRenderTarget[M.id]),Et.needsLights&&Et.numLightProbeGrids>0){let be=w,Xe=0;for(let oi of S.state.lightProbeGridArray)oi.texture!==null&&(be.textures[Xe]=oi.texture,be.min[Xe]=oi.boundingBox.min,be.max[Xe]=oi.boundingBox.max,be.resolution[Xe]=oi.resolution,be.intensity[Xe]=oi.intensity,Xe++);for(let oi in be)be[oi].length=Xe;Je.probesSH.value=be.textures,Je.probesMin.value=be.min,Je.probesMax.value=be.max,Je.probesResolution.value=be.resolution,Je.probesIntensity.value=be.intensity}mr.upload(B,iu(Et),Je,Wt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(mr.upload(B,iu(Et),Je,Wt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&le.setValue(B,"center",X.center),le.setValue(B,"modelViewMatrix",X.modelViewMatrix),le.setValue(B,"normalMatrix",X.normalMatrix),le.setValue(B,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let be=H.uniformsGroups;for(let Xe=0,oi=be.length;Xe<oi;Xe++){let au=be[Xe];gt.update(au,cn),gt.bind(au,cn)}}return cn}function ap(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function op(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(M,F,Y){let H=Bt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Bt.get(M.texture).__webglTexture=F,Bt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let Y=Bt.get(M);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,Y=0){Z=M,k=F,G=Y;let H=null,X=!1,ut=!1;if(M){let ft=Bt.get(M);if(ft.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(B.FRAMEBUFFER,ft.__webglFramebuffer),at.copy(M.viewport),yt.copy(M.scissor),Zt=M.scissorTest,ct.viewport(at),ct.scissor(yt),ct.setScissorTest(Zt),q=-1;return}else if(ft.__webglFramebuffer===void 0)Wt.setupRenderTarget(M);else if(ft.__hasExternalTextures)Wt.rebindTextures(M,Bt.get(M.texture).__webglTexture,Bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Vt=M.depthTexture;if(ft.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(M.width!==Vt.image.width||M.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(M)}}let Mt=M.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ut=!0);let Lt=Bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Lt[F])?H=Lt[F][Y]:H=Lt[F],X=!0):M.samples>0&&Wt.useMultisampledRTT(M)===!1?H=Bt.get(M).__webglMultisampledFramebuffer:Array.isArray(Lt)?H=Lt[Y]:H=Lt,at.copy(M.viewport),yt.copy(M.scissor),Zt=M.scissorTest}else at.copy(Ot).multiplyScalar(vt).round(),yt.copy(me).multiplyScalar(vt).round(),Zt=Re;if(Y!==0&&(H=P),ct.bindFramebuffer(B.FRAMEBUFFER,H)&&ct.drawBuffers(M,H),ct.viewport(at),ct.scissor(yt),ct.setScissorTest(Zt),X){let ft=Bt.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,Y)}else if(ut){let ft=F;for(let Mt=0;Mt<M.textures.length;Mt++){let Lt=Bt.get(M.textures[Mt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Mt,Lt.__webglTexture,Y,ft)}}else if(M!==null&&Y!==0){let ft=Bt.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,Y)}q=-1};function ru(M){let F=Bt.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=Pe.textureFormatReadable(M.format),F.__typeReadable=Pe.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,Y,H,X,ut,At,ft=0){if(!(M&&M.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Lt=ct.getBoundFramebuffer(B.READ_FRAMEBUFFER);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Mt);try{let Vt=M.textures[ft],re=Vt.format,Ct=Vt.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let te=ru(Vt);if(te.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-H&&Y>=0&&Y<=M.height-X&&B.readPixels(F,Y,H,X,rt.convert(re),rt.convert(Ct),ut)}finally{ct.bindFramebuffer(B.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(M,F,Y,H,X,ut,At,ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(F>=0&&F<=M.width-H&&Y>=0&&Y<=M.height-X){let Lt=ct.getBoundFramebuffer(B.READ_FRAMEBUFFER);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Mt);let Vt=M.textures[ft],re=Vt.format,Ct=Vt.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let te=ru(Vt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Oe),B.bufferData(B.PIXEL_PACK_BUFFER,ut.byteLength,B.STREAM_READ),B.readPixels(F,Y,H,X,rt.convert(re),rt.convert(Ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(B.READ_FRAMEBUFFER,Lt);let ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await gf(B,ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ut),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Oe),B.deleteSync(ve),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Y=0){let H=Math.pow(2,-Y),X=Math.floor(M.image.width*H),ut=Math.floor(M.image.height*H),At=F!==null?F.x:0,ft=F!==null?F.y:0;Wt.setTexture2D(M,0),ct.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,At,ft,X,ut),ct.unbindTexture()},this.copyTextureToTexture=function(M,F,Y=null,H=null,X=0,ut=0){let At,ft,Mt,Lt,Vt,re,Ct,te,Oe,ve=M.isCompressedTexture?M.mipmaps[ut]:M.image;if(Y!==null)At=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,Lt=Y.min.x,Vt=Y.min.y,re=Y.isBox3?Y.min.z:0;else{let le=Math.pow(2,-X);At=Math.floor(M.width*le),ft=Math.floor(M.height*le),M.isDataArrayTexture?Mt=ve.depth:M.isData3DTexture?Mt=Math.floor(ve.depth*le):Mt=1,Lt=0,Vt=0,re=0}H!==null?(Ct=H.x,te=H.y,Oe=H.z):(Ct=0,te=0,Oe=0);let _e=rt.convert(F.format),ln=rt.convert(F.type),Et;F.isData3DTexture?(Wt.setTexture3D(F,0),Et=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),Et=B.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),Et=B.TEXTURE_2D),ct.activeTexture(B.TEXTURE0),ct.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ct.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ct.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Mn=ct.getParameter(B.UNPACK_ROW_LENGTH),ue=ct.getParameter(B.UNPACK_IMAGE_HEIGHT),us=ct.getParameter(B.UNPACK_SKIP_PIXELS),cn=ct.getParameter(B.UNPACK_SKIP_ROWS),Ta=ct.getParameter(B.UNPACK_SKIP_IMAGES);ct.pixelStorei(B.UNPACK_ROW_LENGTH,ve.width),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve.height),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,Lt),ct.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,re);let qi=M.isDataArrayTexture||M.isData3DTexture,fs=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let le=Bt.get(M),Je=Bt.get(F),Qn=Bt.get(le.__renderTarget),be=Bt.get(Je.__renderTarget);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Qn.__webglFramebuffer),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Xe=0;Xe<Mt;Xe++)qi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(M).__webglTexture,X,re+Xe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(F).__webglTexture,ut,Oe+Xe)),B.blitFramebuffer(Lt,Vt,Lt+At,Vt+ft,Ct,te,Ct+At,te+ft,B.DEPTH_BUFFER_BIT,B.NEAREST);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Bt.has(M)){let le=Bt.get(M),Je=Bt.get(F);ct.bindFramebuffer(B.READ_FRAMEBUFFER,U),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let Qn=0;Qn<Mt;Qn++)qi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,le.__webglTexture,X,re+Qn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,le.__webglTexture,X),fs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.__webglTexture,ut,Oe+Qn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Je.__webglTexture,ut),X!==0?B.blitFramebuffer(Lt,Vt,Lt+At,Vt+ft,Ct,te,Ct+At,te+ft,B.COLOR_BUFFER_BIT,B.NEAREST):fs?B.copyTexSubImage3D(Et,ut,Ct,te,Oe+Qn,Lt,Vt,At,ft):B.copyTexSubImage2D(Et,ut,Ct,te,Lt,Vt,At,ft);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else fs?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(Et,ut,Ct,te,Oe,At,ft,Mt,_e,ln,ve.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,ut,Ct,te,Oe,ve.width,ve.height,Mt,_e,ve.data):B.texSubImage3D(Et,ut,Ct,te,Oe,At,ft,Mt,_e,ln,ve):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ut,Ct,te,At,ft,_e,ln,ve.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ut,Ct,te,ve.width,ve.height,_e,ve.data):B.texSubImage2D(B.TEXTURE_2D,ut,Ct,te,At,ft,_e,ln,ve);ct.pixelStorei(B.UNPACK_ROW_LENGTH,Mn),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,us),ct.pixelStorei(B.UNPACK_SKIP_ROWS,cn),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,Ta),ut===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),ct.unbindTexture()},this.initRenderTarget=function(M){Bt.get(M).__webglFramebuffer===void 0&&Wt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Wt.setTextureCube(M,0):M.isData3DTexture?Wt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Wt.setTexture2DArray(M,0):Wt.setTexture2D(M,0),ct.unbindTexture()},this.resetState=function(){k=0,G=0,Z=null,ct.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var rn=Math.PI*2,St=(i,t,e)=>i<t?t:i>e?e:i,jt=(i,t,e)=>i+(t-i)*e,ie=(i,t,e)=>{let n=St((e-i)/(t-i),0,1);return n*n*(3-2*n)},Te=i=>{for(;i>Math.PI;)i-=rn;for(;i<-Math.PI;)i+=rn;return i},xe=(i,t,e,n)=>jt(i,t,1-Math.exp(-e*n)),pn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Il=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},ki=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return jt(jt(Il(e,n),Il(e+1,n),a),jt(Il(e,n+1),Il(e+1,n+1),a),o)*2-1},os=(i,t)=>ki(i,t)*.6+ki(i*2.1+9,t*2.1)*.28+ki(i*4.3,t*4.3+5)*.12;var Le=-.9,Mi=Math.hypot,qn=(i,t,e)=>ie(i,t,e),ri={birch:1,oak:4,apple:4,hive:5,hay:3,sheep:3,cow:8,horse:14,pond:6,mill:30,house:12,poppy:5,sun:9,flax:9,stone:1,blossom:9,well:4},bh={birch:["birch","birches"],oak:["oak","oaks"],apple:["apple tree","apple trees"],hive:["beehive","beehives"],hay:["haystack","haystacks"],sheep:["sheep","sheep"],cow:["cow","cows"],horse:["wild horse","wild horses"],pond:["pond","ponds"],mill:["windmill","windmills"],poppy:["field of poppies","fields of poppies"],sun:["field of sunflowers","fields of sunflowers"],flax:["field of flax","fields of flax"],stone:["old stone","old stones"],blossom:["orchard","orchards"],well:["well","wells"]},Sh=i=>{let t={things:[],herds:[],people:[],says:[],solids:[],ponds:[],fields:[],tents:[],mounds:[],roads:[],...i};return t.put=(e,n,s,r={})=>{let a={birch:.35,oak:.9,apple:.45,hive:.5,hay:1.5,mill:3.4,house:3.7,stone:.9,well:1.1}[e];a&&t.solids.push({x:n,z:s,r:a*(r.s||1)}),t.things.push({type:e,x:n,z:s,s:1,a:0,...r})},t.wood=(e,n,s,r,a,o)=>{let l=pn(o);for(let c=0,h=0;c<a&&h<400;h++){let f=l()*6.28,u=Math.sqrt(l())*r,d=n+Math.cos(f)*u,p=s+Math.sin(f)*u;t.things.some(_=>Mi(_.x-d,_.z-p)<3.4)||(t.put(e,d,p,{s:.8+l()*.55,a:l()*6}),c++)}},t.field=(e,n,s,r)=>{t.fields.push({type:e,x:n,z:s,r}),t.things.push({type:e,x:n,z:s,s:1,a:0,r})},t.pond=(e,n,s)=>{t.ponds.push({x:e,z:n,r:s}),t.things.push({type:"pond",x:e,z:n,s:1,a:0,r:s})},t},wh=(i,t,e,n,s=2.7)=>{for(let r of i.ponds)n-=s*qn(r.r+5,r.r-4,Mi(t-r.x,e-r.z));return n};function Th(){let i=Sh({id:"village",W:440,N:512,name:"The village",home:{x:-66,z:8},start:{x:-48,z:8,a:Math.PI/2}}),t=e=>62+Math.sin(e/38)*15;i.cx=t,i.pond(6,-62,13),i.pond(118,92,10),i.h=(e,n)=>{let s=1.1+1.35*os(e/74+3,n/74);return s+=7.5*qn(46,6,Mi(e-132,n+44)),s=wh(i,e,n,s),s-=2.3*qn(7.5,1.6,Math.abs(e-t(n)))*(1-qn(60,34,Mi(e-132,n+44))),jt(s,1.2,qn(26,13,Mi(e+60,n-8)))},i.mine=(e,n)=>e>=-60&&e<=-40&&n>=-2&&n<=18,i.put("house",-66,8,{mine:!0,a:Math.PI/2}),i.put("house",-34,-74,{who:"Semyon",a:.5}),i.put("house",-28,92,{who:"Darya",a:2.5}),i.put("house",30,128,{who:"the blacksmith",a:3}),i.wood("birch",34,52,17,9,4),i.wood("birch",108,26,20,10,9),i.wood("birch",-12,-126,24,9,14),i.put("oak",22,6,{s:1.1}),i.put("oak",92,-92,{s:1.3});for(let[e,n]of[[-10,40],[-6.5,41.5],[-9,44.5]])i.put("hive",e,n);for(let[e,n]of[[-26,30],[46,-26],[84,58],[-6,-98],[150,10]])i.put("hay",e,n,{a:e});return i.put("mill",132,-44,{a:-1.2}),i.put("well",-84,30),i.field("poppy",40,-96,17),i.field("sun",96,-10,15),i.herds.push({type:"sheep",x:-8,z:12,n:5,r:13},{type:"cow",x:14,z:-92,n:4,r:15},{type:"sheep",x:78,z:44,n:4,r:12}),i.people.push({who:"semyon",x:-27,z:-68,a:1.6},{who:"darya",x:-24,z:85,a:1},{who:"smith",x:24,z:123,a:-.4}),i.says.push({x:22,z:6,r:11,id:"oak"},{x:132,z:-44,r:26,id:"mill"}),i.roads.push([[-78,-220],[-80,-60],[-74,8],[-80,90],[-76,220]]),i.lush=(e,n)=>St(.42+.5*os(e/50,n/50)+.4*qn(40,10,Math.abs(e-t(n))),0,1),i}function td(i=90){let t=Sh({id:"beyond",W:960,N:800,name:"Beyond the river",home:{x:-352,z:0},start:{x:-326,z:4,a:Math.PI/2}}),e=n=>-392+Math.sin(n/95)*16;t.cx=e,t.pond(-150,120,24),t.pond(40,-150,32),t.pond(214,150,27),t.pond(-70,-330,22),t.h=(n,s)=>{let r=1.5+1.9*os(n/135+8,s/135);return r=wh(t,n,s,r,3.4),r+=9*qn(74,10,Mi(n-300,s+70)),r-=10*qn(10,-30,n-e(s)),jt(r,1.4,qn(46,22,Mi(n+346,s)))},t.mine=(n,s)=>n>=-342&&n<=-342+i&&Math.abs(s)<=i/2,t.put("house",-352,0,{mine:!0,a:Math.PI/2}),t.put("house",-196,-196,{who:"the ferryman",a:1}),t.put("house",-150,268,{who:"the widow",a:2.4}),t.put("house",96,40,{who:"the innkeeper",a:-.4,inn:!0}),t.wood("birch",-230,92,30,13,3),t.wood("birch",-40,60,26,10,5),t.wood("birch",120,-260,44,15,7),t.wood("apple",-120,-70,22,7,21),t.wood("apple",260,20,28,9,23),t.wood("birch",330,230,44,14,17),t.put("oak",-200,-40,{s:1.4}),t.put("oak",150,250,{s:1.5}),t.put("oak",30,330,{s:1.4});for(let[n,s]of[[-250,-120],[-90,170],[-20,-60],[170,-60],[80,190],[-170,40],[240,-200],[-260,210]])t.put("hay",n,s,{a:n,s:1.2});t.put("mill",300,-70,{a:-1.6});for(let n of[0,4,8])t.put("hive",-92+n,-112);return t.field("sun",-210,10,30),t.field("sun",20,-30,36),t.field("poppy",-60,220,30),t.field("flax",160,90,32),t.field("sun",210,-130,34),t.field("poppy",-120,-250,34),t.herds.push({type:"cow",x:-110,z:30,n:6,r:22},{type:"sheep",x:-240,z:-60,n:7,r:18},{type:"horse",x:130,z:-150,n:6,r:42},{type:"horse",x:-30,z:280,n:5,r:36},{type:"sheep",x:250,z:90,n:7,r:22}),t.people.push({who:"widow",x:-146,z:259,a:1}),t.rival={x:82,z:36,r:30},t.says.push({x:20,z:-30,r:40,id:"suns"},{x:130,z:-150,r:48,id:"horses"}),t.lush=(n,s)=>St(.62+.5*os(n/90,s/90),0,1),t}function ed(){let t=s=>-520+(s+660)*.72,e=s=>s*.82,n=Sh({id:"steppe",W:1400,N:1100,name:"The steppe",home:{x:-520,z:0},start:{x:-517,z:0,a:Math.PI/2},cap:!0});n.top=25;for(let[s,r,a]of[[-330,104,24],[96,-190,32],[400,60,42],[-120,330,28],[-160,-360,32]])n.pond(t(s),e(r),a);n.h=(s,r)=>{let a=1.6+1.7*os(s/170+2,r/170)+.3*os(s/37,r/37);a-=1.5*qn(54,12,Mi(s-t(-20),r-e(60))),a=wh(n,s,r,a,3.6);let o=Mi(s- -520,r);return jt(a,1.6,qn(150,90,o))+n.top*qn(92,9,o)},n.mine=(s,r)=>Mi(s- -520,r)<4.2;for(let[s,r,a,o]of[["poppy",-500,-70,30],["poppy",-420,70,24],["sun",-260,-110,36],["flax",-20,60,46],["poppy",60,210,42],["blossom",230,-60,36],["sun",290,210,46],["flax",480,-160,50],["blossom",620,70,52],["poppy",300,-330,50],["sun",-40,-260,40]])n.field(s,t(r),e(a),o);n.put("apple",t(-390),e(-20),{s:1.5});for(let[s,r,a,o,l,c]of[["birch",-170,40,22,9,31],["birch",170,90,30,13,33],["apple",230,-60,30,12,35],["apple",620,70,44,18,37],["birch",460,210,38,15,39],["birch",-300,260,32,11,41]])n.wood(s,t(r),e(a),o,l,c);n.put("oak",t(-90),e(-130),{s:1.7}),n.put("oak",t(350),e(-90),{s:1.8});for(let[s,r]of[[-240,30],[-60,150],[120,-60],[340,140],[520,-40],[-420,190],[-380,-230]])n.put("stone",t(s),e(r),{s:1+(s&3)*.3,a:s});for(let[s,r,a,o,l]of[["horse",-190,-40,6,32],["horse",260,30,8,44],["sheep",-470,30,8,20],["horse",520,120,8,44]])n.herds.push({type:s,x:t(r),z:e(a),n:o,r:l});for(let[s,r,a]of[[-46,-46,.4],[-62,-22,.1],[-56,30,2],[-34,58,1.2]])n.tents.push({x:-520+s,z:r,a});n.mounds.push(...[[86,22,.3],[90,9,1.9],[83,-8,.8],[94,-19,2.6],[79,35,1.2],[100,30,.1]].map(([s,r,a])=>({x:-520+s,z:r,a}))),n.spades=[[-300,-40],[-150,90],[-40,-30],[60,40],[150,0]].map(([s,r])=>({x:t(s),z:e(r),a:s}));for(let[s,r,a,o]of[[-530,8,16,"hills"],[-500,-70,32,"red"],[-390,-20,20,"appletree"],[-300,-40,16,"spade"],[-20,60,48,"flax"],[230,-60,44,"orchard"],[620,70,60,"end"],[170,90,34,"birches"],[-260,-110,38,"suns2"]])n.says.push({x:t(s),z:e(r),r:a,id:o});return n.lush=(s,r)=>St(.16+(s- -520)/900+.42*os(s/110,r/110),0,1),n}var q_=[60,74,84,95,172],Y_=["coat","boots","flask","cap"],Ve=Math.hypot,Z_={sheep:[1.1,5.2],cow:[.9,4.4],horse:[1.6,9]},_r=class{constructor(t,e={}){Object.assign(this,{p:t,day:e.day||1,items:{...e.items},horse:!!e.horse,last:!!t.cap,W:t.W,N:t.N,c:t.W/t.N,L:q_[(e.day||1)-1],ev:[],t:0,started:!1,out:!1,path:[],len:0,lost:!1,breath:1,tired:!1,burst:0,heart:0,thrown:[],need:0,needT:0,loops:0,gain:0,over:!1,bed:0,v:0,y:0,deep:0,slope:0,time:0,R:pn((e.day||1)*77+5)});let{x:n,z:s,a:r}=t.start;Object.assign(this,{x:n,z:s,a:r,va:r});let a=this.N*this.N;if(this.trail=new Uint8Array(a),t.own||(t.own=new Uint8Array(a),this.each((o,l,c)=>{t.mine(l,c)&&(t.own[o]=1)})),this.own=t.own,this.box(),this.y=this.ground(n,s),t.animals||(t.animals=t.herds.flatMap((o,l)=>{let c=pn(l*31+7);return Array.from({length:o.n},()=>{let h=c()*rn,f=Math.sqrt(c())*o.r;return{type:o.type,x:o.x+Math.cos(h)*f,z:o.z+Math.sin(h)*f,a:c()*rn,v:0,wait:c()*4,h:o,mine:!1,id:c()}})})),this.animals=t.animals,this.goat={x:n-Math.sin(r)*2+1.2,z:s-Math.cos(r)*2+1.2,a:r,v:0,mode:this.horse?"ride":"follow",wait:0},this.said=new Set,e.rival&&t.rival){let o=t.rival;this.rival={x:o.x,z:o.z,a:0,v:0,out:!1,path:[],len:0,plan:null,wait:3.5,area:0},t.rivalOwn||(t.rivalOwn=!0,this.each((l,c,h)=>{Ve(c-o.x,h-o.z)<o.r&&t.own[l]!==1&&(t.own[l]=2)}))}this.count()}each(t){let{N:e,c:n,W:s}=this;for(let r=0,a=0;r<e;r++)for(let o=0;o<e;o++,a++)t(a,(o+.5)*n-s/2,(r+.5)*n-s/2)}idx(t,e){let{N:n,c:s,W:r}=this;return St(Math.floor((e+r/2)/s),0,n-1)*n+St(Math.floor((t+r/2)/s),0,n-1)}at(t,e){return this.own[this.idx(t,e)]}count(){let t=0,e=0,n=this.own;for(let s=0;s<n.length;s++)n[s]===1?t++:n[s]===2&&e++;this.area=t*this.c*this.c,this.rival&&(this.rival.area=e*this.c*this.c)}box(){let{N:t,own:e}=this,n={x0:t,x1:0,z0:t,z1:0};for(let s=0,r=0;s<t;s++)for(let a=0;a<t;a++,r++)e[r]&&(a<n.x0&&(n.x0=a),a>n.x1&&(n.x1=a),s<n.z0&&(n.z0=s),s>n.z1&&(n.z1=s));this.bb=n}ground(t,e){return this.p.h(t,e)}walk(t,e,n,s,r){let a=Math.max(1,Math.ceil(Ve(n-t,s-e)/(this.c*.4))),o=-1;for(let l=0;l<=a;l++){let c=this.idx(jt(t,n,l/a),jt(e,s,l/a));c!==o&&r(o=c)}}gift(t,e,n){let s=[];this.each((r,a,o)=>{Ve(a-t,(o-e)*1.15)<n*(1+.12*Math.sin(Math.atan2(o-e,a-t)*3))&&this.own[r]!==1&&this.ground(a,o)>Le-1.1&&(this.own[r]=1)});for(let r of this.p.things)!r.got&&!r.mine&&this.at(r.x,r.z)===1&&(r.got=!0,s.push(r));for(let r of this.animals)this.at(r.x,r.z)===1&&(r.mine=!0);this.box(),this.count()}close(t,e){let{N:n,c:s,W:r,own:a}=this,o=[],l=this.trail,c={...this.bb};for(let k=3;k<e.length;k+=2)this.walk(e[k-3],e[k-2],e[k-1],e[k],G=>{if(l[G]!==9){l[G]=9,o.push(G);let Z=G%n,q=G/n|0;Z<c.x0&&(c.x0=Z),Z>c.x1&&(c.x1=Z),q<c.z0&&(c.z0=q),q>c.z1&&(c.z1=q)}});let h=c.x0-1,f=c.z0-1,u=c.x1-c.x0+3,d=c.z1-c.z0+3,p=new Uint8Array(u*d),_=new Int32Array(u*d),m=0,g=(k,G)=>{let Z=k+h,q=G+f;if(Z<0||q<0||Z>=n||q>=n)return!1;let tt=q*n+Z;return a[tt]===t||l[tt]===9};for(_[m++]=0,p[0]=1;m;){let k=_[--m],G=k%u,Z=k/u|0;for(let q=0;q<4;q++){let tt=G+(q===0)-(q===1),at=Z+(q===2)-(q===3);if(tt<0||at<0||tt>=u||at>=d)continue;let yt=at*u+tt;p[yt]||g(tt,at)||(p[yt]=1,_[m++]=yt)}}let v=[],T=[],w=o.filter(k=>a[k]!==t).map(k=>[k,0]),C=new Uint8Array(u*d),S=0,x=0,b=0,I=1e9,R=-1e9,D=1e9,O=-1e9;for(let[k]of w)C[((k/n|0)-f)*u+k%n-h]=1;for(let k=0;k<w.length;k++){let[G,Z]=w[k],q=G%n-h,tt=(G/n|0)-f;v.push(G),T.push(Z);for(let at=0;at<4;at++){let yt=q+(at===0)-(at===1),Zt=tt+(at===2)-(at===3),K=Zt*u+yt;if(yt<0||Zt<0||yt>=u||Zt>=d||p[K]||C[K])continue;let mt=(Zt+f)*n+yt+h;a[mt]!==t&&(C[K]=1,w.push([mt,Z+1]))}}for(let k of v){a[k]&&a[k]!==t&&S++,a[k]=t;let G=(k%n+.5)*s-r/2,Z=((k/n|0)+.5)*s-r/2;x+=G,b+=Z,G<I&&(I=G),G>R&&(R=G),Z<D&&(D=Z),Z>O&&(O=Z)}for(let k of o)l[k]=0;this.bb=c;let P=v.length||1,U=s*s,W={who:t,cells:v,dist:T,gain:v.length*U,taken:S*U,x:x/P,z:b/P,r:Math.max(R-I,O-D)/2||1,path:e.slice(),things:[],people:[],beasts:{}};if(this.area+=t===1?W.gain:-W.taken,this.rival&&(this.rival.area+=t===2?W.gain:-W.taken),t===1){for(let k of this.p.things)!k.got&&!k.mine&&this.at(k.x,k.z)===1&&(k.got=!0,(k.type==="house"?W.people:W.things).push(k));for(let k of this.animals)!k.mine&&this.at(k.x,k.z)===1&&(k.mine=!0,W.beasts[k.type]=(W.beasts[k.type]||0)+1)}return W}wipe(t){let e=this.trail,n=t===1?2:3;for(let s=0;s<e.length;s++)e[s]===n&&(e[s]=0)}far(){let{x:t,z:e}=this,n=1e9;if(this.last)return Math.max(0,Ve(t-this.p.home.x,e-this.p.home.z)-4);for(let s=0;s<40;s++){let r=Math.sin(s/40*rn),a=Math.cos(s/40*rn);for(let o=2;o<n;o+=3){let l=t+r*o,c=e+a*o;if(Math.abs(l)>this.W/2||Math.abs(c)>this.W/2)break;if(this.at(l,c)===1){n=o;break}}}return n>1e8?Ve(t-this.p.home.x,e-this.p.home.z):n}get cruise(){return this.horse?12.4:7.4*(this.items.boots?1.17:1)}get end(){return 1+(this.last?11:this.items.coat?8:0)/this.L}tick(t,e){let{p:n}=this;if(this.time+=t,this.over){this.v=xe(this.v,0,6,t),this.beasts(t);return}let s=Math.min(1,Ve(e.x,e.z)),r=this.last,a=r?ie(.46,.82,this.t):0,o=e.run&&!this.held;this.held=e.run;let l=r?1-ie(.42,.7,this.t):1,c=1;if(this.burst>0?(this.burst-=t,c=1.45/(1-a*.36)):e.run&&s>.2&&!this.tired&&this.breath>0?(c=this.horse?1.42:1.5,this.breath-=t/(this.items.flask?5:2.9),this.breath<=0&&(this.tired=!0)):this.breath+=t*(this.items.cap?.3:.17)*(this.v<1?1.6:1),this.running=c>1,this.breath=St(this.breath,0,l),(this.breath>.22||l<.22)&&(this.tired=l<.06),this.heart=Math.max(0,this.heart-t*.045),r&&l<.1&&o&&this.burst<=0&&this.out){let x=Y_.find(b=>this.items[b]);if(x)this.items[x]=!1,this.thrown.push(x),this.burst=4.4,this.ev.push(["throw",x]);else if(this.heart+=.15,this.pushes=(this.pushes||0)+1,this.burst=1.6,this.ev.push(["heart",this.heart]),this.heart>=1){this.over=!0,this.ev.push(["late","heart"]);return}}let h=Math.max(0,Le-this.y),f=ie(.02,.55,h);this.deep=h,h>.12&&(this.breath=Math.min(l,this.breath+t*.55));let u=this.cruise*c*(1-f*.5)*(1-St(this.slope*(this.burst>0?.3:.75),-.12,.3))*(1-a*.36),d=s>.05?Math.atan2(e.x,e.z):this.a;if(this.horse){let x=jt(5,2.5,St(this.v/15,0,1));this.a+=St(Te(d-this.a),-x*t,x*t),this.v+=St((s>.05?s*u*Math.max(.35,Math.cos(St(Te(d-this.a),-1.5,1.5))):0)-this.v,-17*t,10*t)}else{let x=this.v>9?7.5:11;this.a+=St(Te(d-this.a)*1,-x*t,x*t),this.v+=St((s>.05?s*u*Math.max(.2,Math.cos(St(Te(d-this.a),-1.5,1.5))):0)-this.v,-46*t,30*t)}this.a=Te(this.a);let p=this.x+Math.sin(this.a)*this.v*t,_=this.z+Math.cos(this.a)*this.v*t,m=this.W/2-5;p=St(p,-m,m),_=St(_,-m,m);let g=this.horse?.8:.4;for(let x of n.solids){let b=p-x.x,I=_-x.z,R=x.r+g,D=b*b+I*I;if(D<R*R&&D>0){let O=R/Math.sqrt(D);p=x.x+b*O,_=x.z+I*O,this.v>6&&!this.knock&&(this.ev.push(["bump",this.v]),this.knock=.5)}}this.knock=Math.max(0,(this.knock||0)-t);let v=this.ground(p,_);v<Le-1.25&&(this.ground(p,this.z)>=Le-1.25?_=this.z:this.ground(this.x,_)>=Le-1.25?p=this.x:(p=this.x,_=this.z),v=this.ground(p,_));let T=Ve(p-this.x,_-this.z);this.slope=xe(this.slope,T>.01?(v-this.y)/T:0,10,t);let w=this.x,C=this.z;this.x=p,this.z=_,this.y=v,this.va+=St(Te(this.a-this.va),-9*t,9*t);let S=this.at(p,_)===1;if(this.out){this.len+=T,!this.lost&&T>0&&this.walk(w,C,p,_,b=>{this.trail[b]===3&&this.cut(2),this.trail[b]||(this.trail[b]=2)});let x=this.path;!this.lost&&Ve(p-x[x.length-2],_-x[x.length-1])>.85&&x.push(p,_),S&&this.home()}else!S&&T>0&&(this.out=!0,this.lost=!1,this.len=0,this.path=[w,C],this.started||(this.started=!0),this.ev.push(["leave"]));if(this.out?this.gain=this.lost?0:this.guess():this.gain=0,(this.needT-=t)<=0&&(this.needT=.2,this.need=this.out?this.far()/(this.cruise*(r?.73:.94))/this.L:0),this.started&&(this.t+=t/this.L),this.t>=this.end){this.over=!0,this.ev.push(this.out?["late","sun"]:["night"]),this.out&&this.wipe(1);return}!r&&this.started&&!this.out&&this.t>.2&&this.v<.6&&Ve(p-n.home.x,_-n.home.z)<8?(this.bed+=t,this.bed>1.3&&(this.over=!0,this.ev.push(["night"]))):this.bed=0;for(let x of n.says)!this.said.has(x.id)&&Ve(p-x.x,_-x.z)<x.r&&(this.said.add(x.id),this.ev.push(["say",x.id]));this.beasts(t),this.follow(t),this.rival&&this.other(t)}guess(){let t=this.path,e=t.length,n=0;for(let s=0;s<e;s+=2){let r=(s+2)%e;n+=t[s]*t[r+1]-t[r]*t[s+1]}return Math.abs(n)/2}home(){let t=this.path;if(this.out=!1,this.lost){this.lost=!1,this.path=[];return}if(this.len<7){this.wipe(1),this.path=[],this.ev.push(["back"]);return}if(this.last&&this.guess()<1500){this.wipe(1),this.path=[],this.len=0,this.gain=0,this.ev.push(["back"]),this.ev.push(["say","small"]);return}t.push(this.x,this.z),this.wipe(1);let e=this.close(1,t);this.path=[],this.loops++,e.t=this.t,this.ev.push(["close",e]),this.goat.mode==="home"&&(this.goat.mode=this.horse?"ride":"follow"),this.last&&(this.over=!0,this.ev.push(["final",{lived:!this.thrown.length&&!this.pushes,area:e.gain,t:this.t}]))}cut(t){if(t===1)this.lost=!0,this.path=[],this.wipe(1),this.ev.push(["cut",1]);else{let e=this.rival;e.path=[],e.out=!0,e.lost=!0,e.plan=[],e.wait=2.6,this.wipe(2),this.ev.push(["cut",2])}}beasts(t){for(let e of this.animals){let[n,s]=Z_[e.type],r=e.x-this.x,a=e.z-this.z,o=Ve(r,a),l=this.horse?11:6.5;if(!(e.type==="horse"&&this.horse)&&o<l&&this.v>2&&!e.mine&&(e.flee=.9,e.want=Math.atan2(r,a)+(e.id-.5)*.9),e.flee>0)e.flee-=t,e.v=xe(e.v,s,5,t);else{if(e.wait-=t,e.wait<0){e.wait=2+this.R()*5,e.go=this.R()<.5;let f=Ve(e.x-e.h.x,e.z-e.h.z)>e.h.r*1.3;e.want=f&&!e.mine?Math.atan2(e.h.x-e.x,e.h.z-e.z):this.R()*rn}e.v=xe(e.v,e.go?n:0,3,t)}e.a+=St(Te((e.want??e.a)-e.a),-3.5*t,3.5*t);let c=e.x+Math.sin(e.a)*e.v*t,h=e.z+Math.cos(e.a)*e.v*t;e.v>.02&&(this.ground(c,h)<Le-.1||Math.abs(c)>this.W/2-6||Math.abs(h)>this.W/2-6||e.mine&&this.at(c,h)!==1?(e.want=e.a+2.4,e.a=Te(e.a+6*t)):(e.x=c,e.z=h)),e.a=Te(e.a),e.ph=(e.ph||0)+e.v*t}}follow(t){let e=this.goat,n=(1-this.t)*this.L,s=this.need*this.L;if(this.out&&!this.lost&&e.mode!=="home"&&this.len>14&&(this.last?n<s*1.04+13:n<s*1.12+3.5)&&(e.mode="home",e.told=0,this.ev.push(["goat"])),e.mode==="ride"||this.horse){e.x=this.x,e.z=this.z,e.a=this.a+(e.mode==="home"?Math.PI:0),e.v=0;return}let r,a,o;if(e.mode==="home"){let h=this.last?{x:this.p.home.x+4,z:2.4}:this.out&&this.path.length?{x:this.path[0],z:this.path[1]}:this.p.home;r=h.x,a=h.z;let f=Ve(r-e.x,a-e.z);e.told+=t,o=e.told<1.1||f<2?0:Math.min(this.cruise*.96,f*2)}else{r=this.x-Math.sin(this.a)*2.1+Math.cos(this.a)*1.5,a=this.z-Math.cos(this.a)*2.1-Math.sin(this.a)*1.5;let h=Ve(r-e.x,a-e.z);o=h<.8?0:Math.min(h*2.6,this.cruise*1.75),h>45&&(e.x=r,e.z=a)}let l=r-e.x,c=a-e.z;e.v=xe(e.v,o,7,t),e.v>.3&&(e.a+=Te(Math.atan2(l,c)-e.a)*Math.min(1,t*9)),e.x+=Math.sin(e.a)*e.v*t,e.z+=Math.cos(e.a)*e.v*t,e.ph=(e.ph||0)+e.v*t}other(t){let e=this.rival,n=this.p.rival,s=(u,d)=>this.at(u,d)===2;if(e.wait>0){e.wait-=t,e.v=xe(e.v,0,8,t);return}if(!e.plan&&!e.out){if(this.t>.84){e.wait=9;return}for(let u=0;u<12;u++){let d=this.R()*rn,p=22+this.R()*26+Math.sqrt(e.area)*.1,_=e.x+Math.sin(d)*p,m=e.z+Math.cos(d)*p;if(this.ground(_,m)<0||Math.abs(_)>430||Math.abs(m)>430||s(_+Math.sin(d)*p*.5,m+Math.cos(d)*p*.5)||this.at(_,m)===1&&this.R()<.7)continue;let g=this.R()<.5?1:-1;e.plan=[];for(let v=1;v<=12;v++){let T=d+Math.PI+g*v/13*rn;e.plan.push([_+Math.sin(T)*p,m+Math.cos(T)*p])}break}if(!e.plan){e.wait=1;return}}let r=e.plan?.[0];r||(r=[n.x,n.z]);let a=r[0]-e.x,o=r[1]-e.z;if(Ve(a,o)<3){if(e.plan?.length)e.plan.shift();else if(!e.out){e.plan=null,e.wait=1.4;return}}e.a+=St(Te(Math.atan2(a,o)-e.a),-5*t,5*t),e.v=xe(e.v,e.lost?7:9.4,4,t);let c=e.x+Math.sin(e.a)*e.v*t,h=e.z+Math.cos(e.a)*e.v*t;if(this.ground(c,h)<Le-1)e.plan=[],e.a+=1;else{if(e.out&&!e.lost){let u=!1;this.walk(e.x,e.z,c,h,p=>{this.trail[p]===2&&(u=!0),this.trail[p]||(this.trail[p]=3)}),u&&this.cut(1);let d=e.path;Ve(c-d[d.length-2],h-d[d.length-1])>.85&&d.push(c,h)}else!e.lost&&this.trail[this.idx(c,h)]===2&&this.cut(1);e.x=c,e.z=h}e.ph=(e.ph||0)+e.v*t;let f=s(e.x,e.z);if(!e.out&&!f)e.out=!0,e.lost=!1,e.path=[e.x,e.z];else if(e.out&&f){if(e.out=!1,e.lost)e.lost=!1;else if(e.path.length>16){this.wipe(2),e.path.push(e.x,e.z);let u=this.close(2,e.path);this.ev.push(["his",u])}e.path=[],e.plan=null,e.wait=1.2}}worth(){let t=this.area/420;for(let e of this.p.things)e.got&&(t+=ri[e.type]||0);for(let e of this.animals)e.mine&&(t+=ri[e.type]);return Math.round(t)}};function nd(i,t){let e=i.bot||={n:0},n=(1-i.t)*i.L,s=i.cruise*(t.run?1.13:1)*(i.last?.93:1),r=(h,f,u)=>{let d=Ve(h-i.x,f-i.z)||1;return{x:(h-i.x)/d,z:(f-i.z)/d,run:!!u}};if(!i.out&&!e.c||e.n!==i.loops){e.n=i.loops,e.c=null;let h=n*(t.k??.8)/(t.loops&&i.loops<t.loops-1?t.loops-i.loops:1);if(h<9)return Ve(i.x-i.p.home.x,i.z-i.p.home.z)>6?r(i.p.home.x,i.p.home.z):{x:0,z:0};let f=Math.min(h*s/rn*.93,i.W*.4);for(let u=0;u<40;u++){let d=f*(1-u*.02),p=Math.PI/2+(t.dirs?.[i.loops%t.dirs.length]??0)+(u%2?1:-1)*u*.06,_=i.x+Math.sin(p)*d,m=i.z+Math.cos(p)*d,g=Math.abs(_)+d<i.W/2-8&&Math.abs(m)+d<i.W/2-8;for(let v=0;v<16&&g;v++)i.ground(_+Math.sin(v/16*rn)*d,m+Math.cos(v/16*rn)*d)<Le-.9&&(g=!1);if(g){e.c=[_,m],e.R=d,e.a=p+Math.PI,e.done=0,e.dir=i.loops%2?1:-1;break}}if(!e.c)return{x:1,z:0}}if(!e.c)return{x:0,z:0};if(i.lost){e.c=null,e.n=-1;let h=i.p.home;return r(h.x,h.z,!0)}let a=Math.atan2(i.x-e.c[0],i.z-e.c[1]),o=Te(a-e.a)*e.dir;o>0&&(e.done+=o,e.a=a);let l=t.run&&i.breath>.3&&!i.tired;if(e.done>rn*.86||i.need*i.L>n*.97){let h=i.last?i.p.home:i.path.length?{x:i.path[0],z:i.path[1]}:i.p.home;return r(h.x,h.z,t.run&&(i.last&&i.need*i.L>n*.9?!i.held&&i.burst<=0:i.breath>.1))}let c=a+e.dir*Math.min(.5,7/e.R);return r(e.c[0]+Math.sin(c)*e.R,e.c[1]+Math.cos(c)*e.R,l)}function id(i,t){let e=i.bot||={late:0};i.goat.mode==="home"&&(e.late+=1/60);let s=e.late>(t.late||0),r=t.wide??.55,a=i.t<.2?1:i.t<.4?.8:.15,o=i.t<.2?-r*.6:i.t<.4?r:1;if(!s){let d=Ve(a,o);return{x:a/d,z:o/d,run:i.breath>.4&&!i.tired}}let l=i.p.home.x-i.x,c=-i.z,h=Ve(l,c)||1,f=(i.end-i.t)*i.L,u=h/(i.cruise*.66);return{x:l/h,z:c/h,run:i.t>.66?u>f&&i.burst<=0&&!i.held:i.breath>.3&&!i.tired}}function rd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=sd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);let p=sd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function sd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?wn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Me(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+f,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var $_=new Float64Array(1),ZM=new Int32Array($_.buffer);var Pl=new Rt,ad=new ce,vr=(i,t,e)=>new z(i,t,e),od=new An;function ld(i,t){let e=i.attributes.position.count,n=new Float32Array(e*3);Pl.set(t);for(let s=0;s<e;s++)n[s*3]=Pl.r,n[s*3+1]=Pl.g,n[s*3+2]=Pl.b;return i.setAttribute("color",new Me(n,3)),i}function Yn(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1,c=l,h=l){let f=i.index?i.toNonIndexed():i;return f.deleteAttribute("uv"),f.applyMatrix4(ad.compose(vr(e,n,s),od.setFromEuler(new Rn(r,a,o)),vr(l,c,h))),ld(f,t)}var dt=(i,t,e,n,...s)=>Yn(new ji(i,t,e),n,...s),Ft=(i,t,e,n,s,...r)=>Yn(new mi(i,t,e,n),s,...r),st=(i,t,e,n,s,r=1,a=1,o=1,l=2,c=0,h=0,f=0)=>Yn(new Oi(i,l>1?18:10,l>1?12:7),t,e,n,s,c,h,f,r,a,o),Mr=(i,t,e,n,s,r=1,a=1,o=1)=>Yn(new Xr(i,0),t,e,n,s,0,e+s,0,r,a,o),Yt=i=>rd(i.flat(9)),fe=(i,t,e,n,s=e)=>{let r=vr(...i),a=vr(...t),o=a.clone().sub(r),l=new mi(s,e,o.length(),7).toNonIndexed();return l.deleteAttribute("uv"),l.applyMatrix4(ad.compose(r.add(a).multiplyScalar(.5),od.setFromUnitVectors(vr(0,1,0),o.normalize()),vr(1,1,1))),ld(l,n)},bi=(i,t,e=20,n=1)=>Yn(new qr(i.slice().reverse().map(s=>new Pt(...s)),e),t,0,0,0,0,0,0,1,1,n),gn=new or({vertexColors:!0,roughness:.72}),Cn=new or({vertexColors:!0,roughness:.92,flatShading:!0}),Ze=(i,t=gn)=>{let e=new ne(i,t);return e.castShadow=e.receiveShadow=!0,e},yr="#eab491",J_="#e09a7a",K_=(i={})=>{let t=i.skin||yr,e=[st(.265,t,0,.25,0,1,1.02,.96),st(.062,i.nose||J_,0,.215,.265,1,1,1.15)];for(let s of[-1,1])e.push(st(.034,i.eye||"#1c1412",s*.098,.285,.232,1,1.2,.6,1),st(.058,t,s*.262,.24,0,.5,1,.9,1),st(.05,"#e48f78",s*.15,.195,.205,1,.7,.5,1));let n=i.hair||"#6b4a30";if(i.brow!==0)for(let s of[-1,1])e.push(dt(.1,.026,.04,n,s*.1,.358,.238,-.2,0,s*(i.brow??-.12)));if(i.beard&&e.push(st(.235,n,0,.1,.085,1.02,i.beard,.84),st(.1,n,0,.15,.235,1.25,.5,.6)),i.mus)for(let s of[-1,1])e.push(st(.085,n,s*.075,.155,.25,1.25,.5,.6,1,0,0,s*-.35));return i.hair&&!i.bald&&e.push(st(.278,n,0,.29,-.06,1.02,.98,.95),st(.262,n,0,.405,0,.98,.6,.97)),e};function mn(i={}){let t=new ye,e=t.userData.p={},n=i.shirt||"#efe3c8",s=i.trim||"#c2382c",r=i.belly||1,a=i.tall||1,o=(c,h,f=t)=>(e[c]=h,f.add(h),h);e.o=i,i.robe?o("body",Ze(Yt([bi([[.02,1.13],[.12,1.12],[.2,1.04],[.23*r,.86],[.27*r,.6],[.34*r,.3],[.41*r,.04],[.4*r,.02],[.02,.02]],n),bi([[.345*r,.3],[.425*r,.05],[.425*r,0],[.33*r,0]],s),i.sash?bi([[.255*r,.74],[.29*r,.7],[.285*r,.6],[.255*r,.6]],i.sash):[],i.front?dt(.12,.98,.03,i.front,0,.56,.3*r,-.17):[],i.apron?Yn(new mi(.27*r,.425*r,.66,14,1,!0,-.75,1.5),i.apron,0,.37,.012):[],i.extra||[]]))):o("body",Ze(Yt([bi([[.02,1.13],[.12,1.12],[.21,1.03],[.235*r,.86],[.255*r,.7],[.3*r,.46],[.29*r,.44],[.02,.47]],n),bi([[.293*r,.5],[.312*r,.44],[.3*r,.42]],s),bi([[.245*r,.74],[.27*r,.72],[.27*r,.67],[.25*r,.65]],i.belt||"#7a4a26"),dt(.07,.26,.02,s,0,.98,.2*Math.max(1,r*.96),-.18),i.extra||[]])));let l=o("head",new ye);l.position.y=1.1,l.scale.setScalar(i.head||1.08),o("face",Ze(Yt([K_(i),i.hat||[]])),l);for(let c of[-1,1]){let h=o(c<0?"armL":"armR",new ye);if(h.position.set(-c*.24*Math.max(1,r*.88),1,0),h.add(Ze(Yt([fe([0,0,0],[0,-.36,0],.078,i.sleeve||n,.07),st(.082,i.sleeve||n,0,0,0,1,1,1,1),Ft(.078,.082,.05,9,s,0,-.34,0),st(.074,i.skin||yr,0,-.43,0,1,1.1,1,1)]))),!i.robe){let f=o(c<0?"legL":"legR",new ye);f.position.set(-c*.115,.5,0),f.add(Ze(Ft(.088,.072,.4,9,i.pants||"#4a5a78",0,-.2,0))),e[(c<0?"L":"R")+"bare"]=f.add(Ze(Yt([st(.085,i.skin||yr,0,-.44,.04,.9,.6,1.5,1)]))).children.at(-1),e[(c<0?"L":"R")+"boot"]=f.add(Ze(Yt([Ft(.108,.1,.3,10,i.boot||"#3a2418",0,-.29,0),Ft(.12,.115,.05,10,"#5b3a24",0,-.14,0),st(.105,i.boot||"#3a2418",0,-.445,.06,.95,.55,1.55,1)]))).children.at(-1),e[(c<0?"L":"R")+"bare"].visible=!i.boots,e[(c<0?"L":"R")+"boot"].visible=!!i.boots}}return t.scale.setScalar(a),t}function Ll(){return Yt([fe([0,0,0],[0,1.18,0],.026,"#b98a55"),Ft(.026,.026,.24,7,"#b98a55",0,1.18,0,0,0,Math.PI/2),dt(.23,.3,.022,"#8d979e",0,-.13,0),Yn(new mi(.115,.115,.022,12,1,!1,0,Math.PI),"#8d979e",0,-.28,0,Math.PI/2,0,Math.PI/2+Math.PI),dt(.23,.03,.05,"#5d666c",0,.02,0)])}var ma="#7a4825",Q_="#d9682a",ga=(i,t)=>[Ft(.3,.305,.2,16,i,0,.47,-.01),st(.3,t,0,.55,-.01,1,.55,1),...Array.from({length:14},(e,n)=>st(.07,i,Math.sin(n/14*6.283)*.285,.4+n%2*.03,Math.cos(n/14*6.283)*.285-.01,1,1,1,1))];function cd(){let i=mn({shirt:"#f1e6cc",trim:"#c9382b",pants:"#52688c",hair:"#b85a26",beard:1.02,brow:-.1,belt:"#8a5a30"}),t=i.userData.p;t.coat=Ze(Yt([bi([[.03,1.15],[.15,1.14],[.235,1.05],[.265,.86],[.285,.66],[.375,.3],[.36,.29],[.02,.6]],"#2f5a62"),bi([[.35,.36],[.392,.33],[.395,.27],[.35,.26]],ma),bi([[.13,1.18],[.2,1.14],[.235,1.07],[.17,1.08]],ma),dt(.07,.8,.05,ma,0,.72,.292,-.14),...[0,1,2].map(e=>st(.026,"#e8c04a",.075,.92-e*.17,.262+e*.025,1,1,.6,1))])),i.add(t.coat);for(let e of["armL","armR"]){let n=t[e+"coat"]=Ze(Yt([fe([0,0,0],[0,-.35,0],.092,"#2f5a62",.084),st(.096,"#2f5a62",0,0,0,1,1,1,1),Ft(.1,.1,.075,10,ma,0,-.33,0)]));t[e].add(n)}return t.cap=Ze(Yt(ga(ma,"#5d3318"))),t.head.add(t.cap),t.flask=Ze(Yt([st(.115,"#a5713c",.3,.62,-.02,.62,1,1),Ft(.03,.035,.08,8,"#4a2d18",.3,.755,-.02),fe([.27,.74,.02],[.08,1.1,.16],.012,"#4a2d18")])),i.add(t.flask),t.spade=Ze(Ll()),t.armR.add(t.spade),t.spade.position.set(0,-.43,0),i}var Ah="#f5c518",xa={marfa:()=>mn({robe:!0,shirt:"#b0344a",trim:"#f0c23a",apron:"#f6efe0",sleeve:"#f6efe0",hair:"#7b4a28",brow:-.05,hat:[st(.306,"#f0c23a",0,.318,-.052,1.03,1,1),st(.255,"#f0c23a",0,.44,.012,1.05,.62,1.06),st(.1,"#f0c23a",0,.02,.1,1.4,.8,.9,1),st(.268,yr,0,.235,.035,.84,.84,.94),...[[-.6,.7,.42],[.05,1,.3],[.66,.62,.4],[-.3,.9,-.35],[.4,.85,-.4],[-.95,.25,-.2],[.95,.2,-.15],[0,.5,-.95],[-.6,.1,-.8],[.6,0,-.8],[-.2,.72,.78],[.32,.74,.74]].map(([i,t,e])=>{let n=Math.hypot(i,t,e);return st(.03,"#c9382b",i/n*.31,.318+t/n*.3,-.04+e/n*.312,1,1,1,1)})]}),sister:()=>mn({robe:!0,shirt:"#1f7f86",trim:"#0f4f5a",sash:"#f3d9e0",sleeve:"#1f7f86",hair:"#3a2418",brow:-.3,hat:[Ft(.36,.37,.035,22,"#e9dcc6",0,.47,0,-.12),Ft(.2,.23,.16,18,"#e9dcc6",0,.55,-.01,-.12),Ft(.235,.235,.05,18,"#c23b6a",0,.5,0,-.12),st(.09,"#c23b6a",.19,.62,.02,.5,1.9,.7,1,0,0,-.5)],extra:[st(.3,"#1f7f86",0,.42,-.2,1,.9,.9)]}),lady:()=>mn({robe:!0,shirt:"#33303c",trim:"#1f1d26",sash:"#5a5468",sleeve:"#33303c",skin:"#efc7ac",hair:"#e9e6e2",brow:.1,tall:.9,hat:[st(.3,"#f7f3ee",0,.34,-.05,1.02,.9,.98),...Array.from({length:11},(i,t)=>st(.05,"#ffffff",Math.sin(-1.4+t*.28)*.28,.36+Math.cos(-1.4+t*.28)*.16,.14,1,1,.7,1))]}),semyon:()=>mn({shirt:"#7d9a4e",trim:"#e9d9a0",pants:"#6b5a48",hair:"#d6ab55",mus:!0,brow:-.35,tall:1.12,belly:.84,boots:!0,boot:"#7a5a38",nose:"#d97f62",hat:[Ft(.42,.44,.03,20,"#e2c270",0,.43,0,-.1),Ft(.2,.25,.2,16,"#e2c270",0,.52,0,-.1)]}),darya:()=>mn({robe:!0,shirt:"#5a6fae",trim:"#e9e2d0",apron:"#d9d2c0",sleeve:"#e9e2d0",hair:"#8a5a34",tall:.88,hat:[st(.306,"#e9e2d0",0,.318,-.052,1.03,1,1),st(.255,"#e9e2d0",0,.44,.012,1.05,.62,1.06),st(.09,"#e9e2d0",0,.02,.1,1.4,.8,.9,1),st(.268,yr,0,.235,.035,.84,.84,.94)]}),smith:()=>mn({shirt:"#8a8f98",trim:"#4a4e55",pants:"#3f4248",hair:"#2a211c",beard:1.1,belly:1.22,boots:!0,tall:1.08,extra:[dt(.36,.5,.03,"#6b4226",0,.72,.31,-.12)]}),widow:()=>mn({robe:!0,shirt:"#4a3a56",trim:"#2f2438",sleeve:"#4a3a56",hair:"#8d8790",apron:"#8a7f92",hat:[st(.306,"#2f2438",0,.318,-.052,1.03,1,1),st(.255,"#2f2438",0,.44,.012,1.05,.62,1.06),st(.268,yr,0,.235,.035,.84,.84,.94)]}),innkeeper:()=>mn({shirt:"#f3ead6",trim:"#b3202c",pants:"#2f3440",hair:"#3a2418",bald:!0,mus:!0,belly:1.42,boots:!0,brow:.12,tall:1.02,nose:"#d8604a",extra:[bi([[.24,1.06],[.33,.9],[.372,.72],[.41,.52],[.36,.5]],"#b3202c"),dt(.13,.5,.06,"#f3ead6",0,.78,.37,-.12),...[0,1,2].map(i=>st(.024,"#f0c23a",.1,.9-i*.13,.36+i*.03,1,1,.6,1))]}),passer:()=>mn({robe:!0,shirt:"#6a6258",trim:"#4f483f",sash:"#8a3b2a",sleeve:"#6a6258",skin:"#c99b80",eye:Ah,hair:"#2b2320",brow:.34,tall:1.14,hat:[Ft(.44,.46,.035,22,"#4b4238",0,.42,0,.08),Ft(.19,.25,.24,16,"#4b4238",0,.54,-.01,.08)],extra:[st(.24,"#8d7a58",-.2,.92,-.27,.9,1.1,.8,1)]}),dealer:()=>mn({robe:!0,shirt:"#2f5a3c",trim:"#d9ae3a",sash:"#d9ae3a",front:"#f1e8d6",sleeve:"#2f5a3c",skin:"#d0a087",eye:Ah,hair:"#2b2320",brow:.34,tall:1.14,hat:[Ft(.36,.37,.03,22,"#1f1c22",0,.44,0,.06),Ft(.235,.22,.36,18,"#1f1c22",0,.63,-.01,.06),Ft(.24,.24,.06,18,"#d9ae3a",0,.49,0,.06)]}),chief:()=>mn({robe:!0,shirt:"#c2452f",trim:"#f0c23a",sash:"#2f6a78",front:"#f0c23a",sleeve:"#c2452f",skin:"#c98d68",hair:"#d9d4cc",beard:.8,brow:-.2,belly:1.3,tall:1.12,hat:[]}),other:()=>mn({robe:!0,shirt:"#26202c",trim:"#17131c",sleeve:"#26202c",skin:"#8f8a78",eye:Ah,hair:"#17131c",brow:.45,tall:1.2,hat:[Ft(.46,.48,.035,22,"#17131c",0,.42,0,.1),Ft(.19,.26,.3,16,"#17131c",0,.57,-.01,.1)]}),man1:()=>mn({robe:!0,shirt:"#3a7a86",trim:"#e9dcb0",sash:"#e9b23a",sleeve:"#3a7a86",skin:"#c98d68",hair:"#3a2c24",mus:!0,hat:ga("#8a6a4a","#5a3f2a")}),man2:()=>mn({robe:!0,shirt:"#d9a53a",trim:"#8a3b2a",sash:"#8a3b2a",sleeve:"#d9a53a",skin:"#d39a74",hair:"#e2ddd6",beard:.7,tall:.96,hat:ga("#e9e2d6","#c9bda8")}),man3:()=>mn({robe:!0,shirt:"#7a4a8a",trim:"#e9dcb0",sash:"#3a7a86",sleeve:"#7a4a8a",skin:"#c08058",hair:"#2a211c",mus:!0,tall:1.05,hat:ga("#4a3426","#2f2018")})},Eh=()=>Yt([ga(Q_,"#b84f1c"),st(.09,"#f6efe4",.22,.42,-.24,.8,2.4,.8,1,.5)]),hd=()=>Yt([fe([0,0,0],[.03,.5,.01],.024,"#5a3d26"),fe([.03,.5,.01],[-.04,.95,0],.022,"#5a3d26"),fe([-.04,.95,0],[.05,1.35,.02],.021,"#5a3d26"),Yn(new ar(.1,.021,6,12,3.9),"#5a3d26",-.045,1.38,.02,0,0,-.4)]);function ud(){let i=new ye,t=i.userData.p={},e="#f4ecdf",n="#a8683a",s="#4a3325";t.body=Ze(Yt([st(.23,e,0,.56,0,.92,.95,1.42),st(.2,n,0,.6,-.17,1.02,.92,1.05),st(.13,e,0,.72,.24,.9,1.3,1,2,.6),st(.05,e,0,.74,-.36,.9,1.7,.7,1,-.6),Ft(.055,.06,.045,12,"#c9382b",0,.82,.3,.6),st(.036,"#f0c23a",0,.775,.375,1,1,1,1)])),i.add(t.body);let r=t.head=new ye;r.position.set(0,.86,.32),i.add(r);let a=[st(.115,e,0,.06,.03,.95,1,1.05),st(.085,e,0,.015,.14,.86,.82,1.35),st(.046,"#d99a88",0,.02,.245,1.1,.7,.6,1),st(.05,"#e9dfcf",0,-.1,.13,.6,1.7,.6,1)];for(let o of[-1,1])a.push(st(.035,"#f3c63a",o*.083,.085,.1,.7,1,1,1),dt(.012,.014,.044,"#1c1412",o*.108,.086,.104),st(.075,n,o*.155,.06,-.01,1.35,.42,.6,1,0,0,o*-.5),Yn(new ar(.12,.024,7,10,1.9),s,o*.055,.1,-.1,0,Math.PI/2+o*.18,.5));return r.add(Ze(Yt(a))),t.legs=[[.1,.22],[-.1,.22],[.1,-.22],[-.1,-.22]].map(([o,l])=>{let c=new ye;return c.position.set(o,.46,l),c.add(Ze(Yt([fe([0,0,0],[0,-.38,0],.042,e,.034),Ft(.04,.046,.08,8,s,0,-.42,0)]))),i.add(c),c}),i.scale.setScalar(1.12),i}function fd(i="#9a5428",t="#3a2016",e=!0){let n=new ye,s=n.userData.p={};s.body=Ze(Yt([st(.4,i,0,1.22,0,.84,.9,1.62),st(.34,i,0,1.3,-.42,.95,.98,1),st(.33,i,0,1.26,.42,.92,1.02,.95),e?[Yn(new mi(.385,.4,.52,14,1,!0,-1.9,3.8),"#b3202c",0,1.24,.02,Math.PI/2,0,0,1,1,1.02),st(.2,"#5a321c",0,1.6,0,1,.42,1.35)]:[]])),n.add(s.body);let r=s.neck=new ye;return r.position.set(0,1.42,.58),n.add(r),r.add(Ze(Yt([fe([0,-.14,-.1],[0,.52,.3],.215,i,.135),st(.155,i,0,.6,.36,.86,.95,1.15),st(.11,i,0,.5,.6,.82,.86,1.5,2,.35),st(.095,"#4a2a1c",0,.455,.72,.86,.8,.8,1),...[-1,1].flatMap(a=>[st(.055,i,a*.075,.79,.28,.6,1.7,.6,1),st(.028,"#120c0a",a*.125,.63,.46,.6,1,1,1)]),...[0,1,2,3,4,5].map(a=>st(.09,t,0,.72-a*.13,.2-a*.085,.5,1.05,.95,1)),st(.06,t,0,.74,.42,.8,1.1,1,1),st(.03,"#fff4e4",0,.6,.535,1,2.2,.8,1)]))),s.legs=[[.17,.46],[-.17,.46],[.18,-.46],[-.18,-.46]].map(([a,o])=>{let l=new ye;return l.position.set(a,1.02,o),l.add(Ze(Yt([fe([0,.05,0],[0,-.46,0],.125,i,.075),fe([0,-.44,0],[0,-.9,.02],.066,i,.058),Ft(.07,.088,.12,9,"#241712",0,-.96,.03)]))),n.add(l),l}),s.tail=new ye,s.tail.position.set(0,1.46,-.74),s.tail.add(Ze(Yt([st(.1,t,0,-.1,-.06,.8,1.5,.8,1),st(.1,t,0,-.34,-.12,.8,2.1,.8,1)]))),n.add(s.tail),n}var Rh=(i,t,e,n,s,r)=>[[1,1],[-1,1],[1,-1],[-1,-1]].map(([a,o])=>fe([a*n,e,o*s],[a*n,0,o*s+.02],r,t,r*1.2)),dd=()=>{let i=Rh(0,"#3a302c",.34,.13,.2,.035),t=["#fbf5ea","#efe6d6","#fffaf0"],e=pn(4);for(let n=0;n<17;n++){let s=n*2.4,r=n/16;i.push(st(.15+e()*.05,t[n%3],Math.sin(s)*.15,.42+r*.24,Math.cos(s)*.27,1,1,1,1))}return i.push(st(.115,"#3a302c",0,.62,.42,.85,1,1.25,1),st(.09,t[0],0,.73,.38,1,.8,1,1),...[-1,1].flatMap(n=>[st(.05,"#3a302c",n*.13,.65,.38,1.4,.5,.7,1),st(.018,"#ffffff",n*.06,.655,.54,1,1,.6,1)])),Yt(i)},pd=()=>{let i="#f3ebdd",t="#8a4a2c",e=Rh(0,i,.66,.22,.44,.062);e.push(st(.36,i,0,.95,0,.86,.9,1.62),st(.22,t,.19,1.06,.18,.75,.95,1.1,1),st(.2,t,-.2,.98,-.26,.7,1,1.2,1),st(.18,t,.08,1.18,-.42,1,.6,1,1),st(.13,"#e6a998",0,.66,-.32,1,.8,1.1,1),st(.19,t,0,1.22,.72,.85,.95,1.1),st(.135,"#e9b9a4",0,1.13,.9,1,.8,.85),fe([0,1.12,-.58],[0,.62,-.66],.022,i),st(.05,t,0,.56,-.67,1,1.5,1,1));for(let n of[-1,1])e.push(st(.07,t,n*.24,1.25,.66,1.5,.5,.8,1),fe([n*.1,1.36,.66],[n*.2,1.5,.68],.032,"#e9dfc8",.012),st(.024,"#120c0a",n*.125,1.28,.85,.7,1,1,1));return Yt(e)},md=()=>{let i="#c9a27a",t="#5a3a28",e=Rh(0,i,.92,.15,.42,.055);e.push(st(.34,i,0,1.12,0,.8,.88,1.6),fe([0,1.22,.42],[0,1.78,.78],.17,i,.115),st(.13,i,0,1.82,.84,.85,.95,1.1),st(.095,i,0,1.74,1.04,.8,.85,1.5,1,.35),st(.08,t,0,1.7,1.14,.85,.8,.7,1),...[0,1,2,3,4].map(n=>st(.085,t,0,1.92-n*.13,.7-n*.09,.5,1.1,.9,1)),st(.1,t,0,1.12,-.6,.7,2.6,.7,1,.25));for(let n of[-1,1])e.push(st(.045,i,n*.065,1.98,.78,.6,1.6,.6,1));return Yt(e)},Dl=i=>{let t=pn(i*7+1),e=[fe([0,0,0],[.08,2.2,.05],.15,"#f3eee4",.12),fe([.08,2.2,.05],[-.04,4.4,0],.12,"#f3eee4",.06)];for(let s=0;s<11;s++)e.push(dt(.15,.05+t()*.05,.1,"#2c2826",(t()-.5)*.12,.3+s*.33,(t()<.5?1:-1)*.095,0,t()*3));let n=["#8fbf3f","#a6cf4a","#76aa38","#b9d655"];for(let s=0;s<13;s++){let r=s*2.4,a=s/12,o=(1.15-Math.abs(a-.4)*1.1)*.95;e.push(Mr(.62+t()*.42,n[s%4],Math.sin(r)*o,2.6+a*2.9,Math.cos(r)*o,1,.84,1))}return Yt(e)},gd=()=>{let i=pn(5),t=["#5d8a2f","#6f9c36","#4d7a2b","#83ab3e"],e=[fe([0,0,0],[.1,1.9,.06],.5,"#6a4a2e",.34),fe([.1,1.8,.06],[1.3,3.4,.3],.24,"#6a4a2e",.12),fe([.1,1.8,.06],[-1.2,3.5,-.3],.24,"#6a4a2e",.12),fe([.1,1.8,0],[0,3.8,-1],.2,"#6a4a2e",.1)];for(let n=0;n<26;n++){let s=n*2.4,r=Math.sqrt(n/26)*2.6;e.push(Mr(1+i()*.5,t[n%4],Math.sin(s)*r,4.5-r*r*.16+i()*.7,Math.cos(s)*r,1.1,.8,1.1))}return Yt(e)},Ch=(i=!1)=>{let t=pn(9),e=i?["#ffe3ee","#ffd0e0","#fff4f8","#f9b9d0"]:["#7fae3a","#93bf45","#6b9a34","#a4ca52"],n=[fe([0,0,0],[.1,1.2,0],.17,"#7a5a40",.12),fe([.1,1.2,0],[.7,2,.2],.09,"#7a5a40",.05),fe([.1,1.2,0],[-.6,2.1,-.2],.09,"#7a5a40",.05)];for(let s=0;s<13;s++){let r=s*2.4,a=Math.sqrt(s/13)*1.35;n.push(Mr(.62+t()*.3,e[s%4],Math.sin(r)*a,2.5-a*a*.2+t()*.3,Math.cos(r)*a,1,.82,1))}if(!i)for(let s=0;s<16;s++){let r=t()*7,a=1+t()*.75;n.push(st(.095,"#e0352b",Math.sin(r)*a,1.8+t()*1.1,Math.cos(r)*a,1,1,1,1))}return Yt(n)},xd=()=>{let i=[],t=["#e3b84a","#d6a63c","#efc95e"];for(let e=0;e<4;e++)i.push(Ft(1.45-e*.32-(e===3?.3:0),1.62-e*.28,.62,11,t[e%3],e%2*.05,.3+e*.56,0,0,e));return i.push(fe([0,2,0],[.05,2.9,0],.045,"#7a5a38")),Yt(i)},_d=()=>Yt([dt(.5,.42,.5,"#e8c56a",0,.5,0),dt(.5,.26,.5,"#d9b255",0,.84,0),dt(.62,.07,.62,"#8a5f38",0,1,0,.1),dt(.2,.04,.03,"#3a2618",0,.4,.26),...[[1,1],[-1,1],[1,-1],[-1,-1]].map(([i,t])=>dt(.06,.3,.06,"#7a5838",i*.2,.15,t*.2))]),vd=()=>Yt([Mr(.75,"#a9a79c",0,.72,0,.8,1.5,.55),Mr(.4,"#8f8d84",.6,.2,.2,1,.7,1),dt(.3,.04,.02,"#6e6c64",0,1.15,.4),dt(.04,.26,.02,"#6e6c64",0,.98,.42)]),yd=()=>Yt([Ft(.82,.88,.8,12,"#a39b8c",0,.4,0),Ft(.66,.66,.02,12,"#28485a",0,.72,0),fe([.75,0,0],[.75,2,0],.06,"#7a5838"),fe([-.75,0,0],[-.75,2,0],.06,"#7a5838"),fe([-.85,1.75,0],[.85,1.75,0],.07,"#8a6440"),fe([0,1.72,0],[0,1,0],.015,"#d9c79a"),Ft(.16,.13,.24,10,"#8a6440",0,.92,0),dt(2.1,.06,.8,"#9a5a34",0,2.15,.32,.7),dt(2.1,.06,.8,"#8a4e2c",0,2.15,-.32,-.7)]),j_=(i,t,e,n,s)=>{let r=i/2,a=t/2,o=[[-r,0,-a],[-r,0,a],[-r,e,0],[r,0,a],[r,0,-a],[r,e,0]],l=[0,1,2,3,4,5,1,3,5,1,5,2,4,0,2,4,2,5],c=new we;return c.setAttribute("position",new Me(new Float32Array(l.flatMap(h=>o[h])),3)),c.computeVertexNormals(),Yn(c,n,0,s,0)},t1=(i,t,e,n,s)=>{let r=[],a=Math.round(e/.3);for(let o=0;o<a;o++){let l=.15+o*.3,c=o%2?n:s;for(let h of[-1,1])r.push(Ft(.16,.16,i+.5,7,c,0,l,h*t/2,0,0,Math.PI/2),Ft(.16,.16,t+.5,7,c,h*i/2,l+.06,0,Math.PI/2))}return r},Ih=(i={})=>{let s=i.roof||"#c9a24a",r=i.roof2||"#b8903c",a=i.trim||"#3f86b0",o=[dt(5.6-.2,2.5,5-.2,"#6a4526",0,2.5/2,0),t1(5.6,5,2.5,"#8f6238","#7f5530")];for(let l of[-1,1]){o.push(dt(5.6+1.1,.2,3.62,l>0?s:r,0,2.5+1.02,l*1.42,l*.72));for(let c=0;c<6;c++)o.push(dt(5.6+1.16,.06,.13,l>0?r:s,0,2.5+2.02-c*.44,l*(.32+c*.5),l*.72))}o.push(j_(5.6+.1,5+.1,2.2,"#8a5d34",2.5-.02),dt(5.6+1.3,.16,.3,"#7a5530",0,2.5+2.3,0),dt(.62,1.5,.62,"#d9d2c6",1.4,2.5+2.1,-.7),dt(.76,.16,.76,"#b0503a",1.4,2.5+2.86,-.7)),o.push(dt(1.1,1.95,.1,"#5d3a20",-.9,1.02,5/2+.13),dt(1.32,.14,.16,a,-.9,2.06,5/2+.14),dt(1.6,.22,.9,"#8d8578",-.9,.1,5/2+.6));for(let[l,c,h]of[[1.35,5/2+.14,0],[5.6/2+.14,.8,Math.PI/2],[-5.6/2-.14,0,Math.PI/2]]){let f=Math.cos(h),u=Math.sin(h);o.push(dt(.92,.92,.06,"#ffdf8a",l,1.5,c,0,h),dt(1.18,.13,.1,a,l,2.02,c,0,h),dt(1.18,.13,.1,a,l,.98,c,0,h),dt(.07,.95,.09,"#f4efe4",l,1.5,c,0,h),dt(.95,.07,.09,"#f4efe4",l,1.5,c,0,h));for(let d of[-1,1])o.push(dt(.3,1,.08,a,l+d*.66*f,1.5,c-d*.66*u,0,h))}return Yt(o)},Md=()=>{let i=[Ft(1.5,2.6,6.4,8,"#8f6238",0,3.2,0,0,.39),Ft(1.75,1.75,.3,8,"#6a4526",0,6.4,0,0,.39),Ft(.05,1.8,1.8,8,"#b0503a",0,7.4,0,0,.39),dt(1,1.9,.2,"#5d3a20",0,.95,2.42,-.17),Ft(.2,.2,1.4,8,"#5d3a20",0,6.4,1.6,Math.PI/2)];for(let t=0;t<6;t++)i.push(Ft(1.64+t*.16,1.68+t*.16,.1,8,"#7f5530",0,5.6-t*.95,0,0,.39));return Yt(i)},bd=()=>{let i=[Ft(.34,.34,.3,10,"#5d3a20",0,0,0,Math.PI/2)];for(let t=0;t<4;t++){let e=t*Math.PI/2,n=Math.cos(e),s=Math.sin(e),r=(l,c)=>[l*n-c*s,l*s+c*n,0];i.push(fe(r(0,0),r(4.4,0),.08,"#6a4526"));let[a,o]=r(2.7,.48);i.push(dt(3.2,.85,.04,"#f3e8d2",a,o,.02,0,0,e));for(let l=0;l<5;l++){let c=r(1.2+l*.75,.48);i.push(dt(.05,.9,.07,"#6a4526",c[0],c[1],.03,0,0,e))}}return Yt(i)},Sd=()=>{let i=[Ft(2.7,2.8,1.9,18,"#efe4cf",0,.95,0),Ft(.55,2.95,1.5,18,"#e3d5ba",0,2.6,0),Ft(.5,.62,.2,12,"#8a5a38",0,3.4,0),Ft(2.84,2.84,.22,18,"#b83a2c",0,1.72,0),Ft(2.83,2.83,.1,18,"#2f6a78",0,.4,0),dt(1.1,1.6,.16,"#b83a2c",0,.8,2.74),dt(.86,1.38,.2,"#2f6a78",0,.76,2.74),dt(.4,.4,.24,"#f0c23a",0,.9,2.74,0,0,.785)];for(let t=0;t<18;t++){let e=t/18*6.283;i.push(dt(.24,.24,.06,t%2?"#f0c23a":"#2f6a78",Math.sin(e)*2.8,1.42,Math.cos(e)*2.8,0,e,.785))}return Yt(i)},Nl=()=>{let i=pn(6),t=[st(1,"#6a4a2a",0,-.42,0,.62,.78,1.22,1)];for(let e=0;e<26;e++){let n=e*2.4,s=Math.sqrt(e/26);t.push(Mr(.16+i()*.13,["#7a5631","#5f4124","#6f7a38","#8a653c"][e%4],Math.sin(n)*s*.56,.34-s*s*.34,Math.cos(n)*s*1.12))}return Yt(t)},wd=()=>Yt([dt(.13,1.02,.13,"#c9985c",0,.5,0),dt(.17,.06,.17,"#e3bd82",0,1.03,0),dt(.05,.1,3.04,"#b98850",0,.78,1.5),dt(.05,.1,3.04,"#ad7d47",0,.42,1.5)]),Td=()=>Yt([dt(.06,.9,.06,"#d9b57c",0,.45,0),dt(.02,.2,.34,"#e0352b",0,.78,.19)]),Ad=()=>Yt([dt(.06,.9,.06,"#4a3a2c",0,.45,0),dt(.02,.2,.34,"#7a1f6a",0,.78,.19)]),Ed=()=>{let i=[],t=pn(3);for(let e=0;e<9;e++){let n=(t()-.5)*.9,s=(t()-.5)*.9,r=1.1+t()*.7;i.push(fe([n,-.5,s],[n+(t()-.5)*.3,r,s],.02,"#7d9a48",.012)),e%2&&i.push(Ft(.04,.04,.22,6,"#6a4526",n+.02,r,s))}return Yt(i)};function Rd(){let i=[dt(6.6,.1,9.8,"#a8763f",0,-.05,2.2),dt(6.6,3.2,.16,"#8f6238",0,1.6,-2.62),dt(.16,3.2,9.8,"#7f5530",-3.3,1.6,2.2),dt(.16,3.2,9.8,"#7f5530",3.3,1.6,2.2),dt(6.7,.12,9.8,"#4a2f1a",0,3.2,2.2),...[-1.7,0,1.7].map(t=>Ft(.15,.15,9.8,8,"#6a4526",t,3.06,2.2,Math.PI/2))];for(let t=0;t<9;t++)i.push(Ft(.17,.17,6.6,8,t%2?"#94683c":"#865a32",0,.17+t*.335,-2.55,0,0,Math.PI/2));for(let t=0;t<9;t++)for(let e of[-1,1])i.push(Ft(.17,.17,9.8,8,t%2?"#865a32":"#94683c",e*3.24,.17+t*.335,2.2,Math.PI/2));for(let t=0;t<11;t++)i.push(dt(.02,.012,9.8,"#7a5229",-3+t*.6,.004,2.2));return i.push(dt(2.1,1.5,1.9,"#f3ede2",-2.05,.75,-1.55),dt(2.24,.14,2.04,"#d9cdb8",-2.05,1.53,-1.55),dt(1,1.7,.8,"#f3ede2",-2.55,2.3,-2.1),dt(.92,.72,.1,"#2a1a14",-1.95,.72,-.58),Yn(new mi(.46,.46,.1,16,1,!1,0,Math.PI),"#2a1a14",-1.95,1.06,-.58,Math.PI/2,Math.PI/2,0),dt(1.3,.1,.34,"#cfc3ae",-1.95,.32,-.48),...[0,1,2,3].map(t=>dt(.2,.2,.03,t%2?"#3f86b0":"#c9382b",-2.8+t*.56,1.34,-.585,0,0,.785)),dt(1.7,.16,.7,"#c2452f",-1.95,1.68,-1.3),dt(.5,.2,.6,"#f1e6cc",-2.72,1.72,-1.3)),i.push(dt(1.9,.08,1,"#b98850",1.35,.78,-.6),...[[.5,-1],[2.2,-1],[.5,-.2],[2.2,-.2]].map(([t,e])=>dt(.09,.76,.09,"#9a6c3c",t,.38,e)),dt(1.8,.07,.36,"#a8763f",1.35,.44,-1.45),dt(1.5,.02,.7,"#f6efe0",1.35,.83,-.6),Ft(.17,.13,.34,14,"#d99a3a",1.7,1.02,-.6),st(.17,"#e3a944",1.7,1.14,-.6,1,.7,1,1),Ft(.05,.07,.16,10,"#d99a3a",1.7,1.3,-.6),Ft(.055,.045,.08,10,"#ffffff",1.1,.87,-.45),Ft(.055,.045,.08,10,"#ffffff",1.35,.87,-.75),st(.16,"#c98a48",.85,.9,-.72,1.2,.6,1,1)),i.push(dt(1.2,1.2,.1,"#2a3a72",1.35,1.75,-2.36),dt(1.5,.15,.16,"#3f86b0",1.35,2.38,-2.33),dt(1.5,.15,.16,"#3f86b0",1.35,1.12,-2.33),dt(.15,1.3,.16,"#3f86b0",.68,1.75,-2.33),dt(.15,1.3,.16,"#3f86b0",2.02,1.75,-2.33),dt(.07,1.1,.12,"#f4efe4",1.35,1.75,-2.3),dt(1.1,.07,.12,"#f4efe4",1.35,1.75,-2.3),st(.13,"#fff6d8",1.62,2,-2.3,1,1,.2,1)),Yt(i)}var Ol=jr.toHalfFloat,Ul=Ol(1),Cd=Ol(-20),Id=512,Fl=(i,t,e,n,s=tn)=>{let r=new Ms(i,t,t,e,n);return r.minFilter=r.magFilter=s,r.wrapS=r.wrapT=Wn,r.needsUpdate=!0,r},Pd=`uniform float rest; uniform sampler2D tCover, tBloom, tOwn, tLine; uniform float W, clock, time, ripe; uniform vec3 wheat;
  float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }
  float shade(vec2 p){ return 1. - .26 * smoothstep(.5, .74, nn(p * .0085 + time * .012) * .7 + nn(p * .021 - time * .008) * .3); }`,Bl=class{constructor(t,e,n){this.p=t;let{W:s}=t,r=this.group=new ye,a=Id,o=new Uint8Array(a*a*4),l=new Uint8Array(a*a*4),c=new Uint16Array(a*a),h=this.H=new Float32Array(a*a),f=t.roads.flatMap(v=>v.slice(1).map((T,w)=>[v[w],T])),u={poppy:0,flax:1,sun:2,blossom:3};this.map=new Uint8ClampedArray(a*a*4);for(let v=0,T=0;v<a;v++)for(let w=0;w<a;w++,T++){let C=((w+.5)/a-.5)*s,S=((v+.5)/a-.5)*s,x=t.h(C,S),b=t.lush(C,S),I=ie(Le+.75,Le+.05,x);h[T]=x,c[T]=Ol(x);let R=0;for(let[U,W]of f){let k=W[0]-U[0],G=W[1]-U[1],Z=St(((C-U[0])*k+(S-U[1])*G)/(k*k+G*G),0,1),q=Math.hypot(U[0]+k*Z-C,U[1]+G*Z-S);R=Math.max(R,ie(2.6,1.2,q+ki(C/3,S/3)*.6))}for(let U of t.things)U.type==="house"&&(R=Math.max(R,ie(6.6,4.4,Math.hypot(U.x-C,U.z-S)+ki(C/2,S/2))*.9));for(let U of t.tents)R=Math.max(R,ie(5,3,Math.hypot(U.x-C,U.z-S))*.8);t.cap&&(R=Math.max(R,ie(12.5,7.5,Math.hypot(C-t.home.x,S)+ki(C/3,S/3)*1.6)*.82)),o[T*4]=R*255,o[T*4+1]=b*255,o[T*4+2]=I*255,o[T*4+3]=255;let D=[0,0,0,0];for(let U of t.fields){let W=Math.hypot(U.x-C,(U.z-S)*1.12);W<U.r*1.15&&(D[u[U.type]]=Math.max(D[u[U.type]],ie(U.r,U.r*.74,W+ki(C/9,S/9)*U.r*.16)*(.72+.28*ki(C/4,S/4+9))))}for(let U=0;U<4;U++)l[T*4+U]=D[U]*255;let O=x<Le,P=O?[92,158,190]:[b*-52+168+D[0]*70+D[2]*70-D[1]*50+R*30,b*8+178-D[0]*70+D[2]*10-D[1]*30-R*20,b*-40+104+D[1]*110-D[2]*60-D[0]*20];for(let U=0;U<3;U++)this.map[T*4+U]=P[U]*(1+St(x,-3,26)*.008);this.map[T*4+3]=255}let d=Fl(o,a,Tn,nn),p=Fl(l,a,Tn,nn);this.tHigh=Fl(c,a,pr,sn);let _=t.N;this.od=new Uint16Array(_*_*4),this.tOwn=Fl(this.od,_,Tn,sn),this.fresh=[];let m=s>500?2048:1024;this.line=new Ke(m,m,{depthBuffer:!1,generateMipmaps:!1});let g=new Rt(t.id==="village"?"#e2bf4a":t.id==="beyond"?"#eab53c":"#f0b132");this.u={tCover:{value:d},tBloom:{value:p},tOwn:{value:this.tOwn},tLine:{value:this.line.texture},tHigh:{value:this.tHigh},W:{value:s},clock:{value:0},rest:{value:0},time:{value:0},ripe:{value:t.id==="village"?.85:1.08},wheat:{value:g}},this.ground(t,r),this.water(t,r,e),this.tufts(t,r,e),this.m=e}high(t,e){let n=Id,s=this.p.W,r=St((t/s+.5)*n-.5,0,n-1.001),a=St((e/s+.5)*n-.5,0,n-1.001),o=r|0,l=a|0,c=r-o,h=a-l,f=this.H,u=l*n+o;return(f[u]*(1-c)+f[u+1]*c)*(1-h)+(f[u+n]*(1-c)+f[u+n+1]*c)*h}ground(t,e){let n=t.W,s=t.id==="village"?210:270,r=12,a=s+r*2,o=_=>{let m=(_-r)/s;if(m>=0&&m<=1)return(m-.5)*n*1.04;let g=m<0?-m*s:(m-1)*s;return(m<0?-1:1)*(n*.52+(g/r)**1.8*n*1.3)},l=new Float32Array((a+1)**2*3),c=0;for(let _=0;_<=a;_++)for(let m=0;m<=a;m++){let g=o(m),v=o(_);l[c++]=g,l[c++]=t.h(g,v),l[c++]=v}let h=new Uint32Array(a*a*6);c=0;for(let _=0;_<a;_++)for(let m=0;m<a;m++){let g=_*(a+1)+m,v=g+1,T=g+a+1,w=T+1;h[c++]=g,h[c++]=T,h[c++]=v,h[c++]=v,h[c++]=T,h[c++]=w}let f=new we;f.setAttribute("position",new Me(l,3)),f.setIndex(new Me(h,1)),f.computeVertexNormals();let u=new Ss,d=this.u;u.onBeforeCompile=_=>{Object.assign(_.uniforms,d),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wp = position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wp; ${Pd}`).replace("#include <map_fragment>",`
      vec2 q = wp.xz / W + .5; vec4 cv = texture2D(tCover, q), bl = texture2D(tBloom, q), ow = texture2D(tOwn, q), ln = texture2D(tLine, q); float far = length(cameraPosition - wp), a = nn(wp.xz * .35), b = nn(wp.xz * 1.7), c0 = nn(wp.xz * .045), fine = smoothstep(160., 30., far);
      vec3 dry = mix(vec3(.42, .40, .17), vec3(.52, .47, .21), a), wet = mix(vec3(.13, .26, .075), vec3(.20, .34, .11), a), c = mix(dry, wet, smoothstep(.05, .85, cv.g + (c0 - .5) * .5)); float br = nn(vec2(dot(wp.xz, vec2(.8, .6)) * .055, dot(wp.xz, vec2(-.6, .8)) * .42)); c *= .80 + .16 * b * fine + .1 * a + .2 * br;
      c = mix(c, vec3(.78, .085, .035), bl.r * (.42 + .3 * b)); c = mix(c, vec3(.13, .22, .72), bl.g * (.4 + .3 * b)); c = mix(c, vec3(.92, .60, .03), bl.b * (.46 + .3 * b)); c = mix(c, vec3(.95, .72, .76), bl.a * (.2 + .25 * b));
      c = mix(c, vec3(.17, .16, .07), cv.b * .8); vec3 dirt = mix(vec3(.33, .21, .11), vec3(.46, .32, .18), b); c = mix(c, dirt, cv.r * .9);
      // yours: rows of wheat, arriving as a wave with a bright front
      float mk = smoothstep(.34, .62, ow.r + (b - .5) * .12), age = clock - ow.g, up = mk * smoothstep(0., .3, age); vec2 rd = vec2(.86, .5); float rw = abs(fract(dot(wp.xz, rd) * .42) - .5) * 2., rowv = mix(.5, smoothstep(.15, .85, rw), fine); vec3 gold = mix(wheat * .62, wheat * 1.04, rowv) * (.88 + .24 * c0 + .1 * b); c = mix(c, gold, up * (1. - cv.b * .7)); float fw = (age - .16) * 6.5, front = mk * exp(-fw * fw); c = mix(c, wheat * 1.5, front * .85);
      float his = smoothstep(.34, .62, ow.b + (b - .5) * .12); c = mix(c, mix(vec3(.30, .10, .34), vec3(.46, .2, .46), rowv) * (.9 + .3 * a), his * .85 * (1. - up));
      float l = smoothstep(.25, .7, ln.r + (b - .5) * .3), l2 = smoothstep(.25, .7, ln.g + (b - .5) * .3); c = mix(c, vec3(.13, .075, .035) * (.8 + .5 * b), l * smoothstep(50., 130., far)); c *= 1. - l * .25; c = mix(c, vec3(.2, .05, .16), l2);
      c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(.62, .6, .78), rest * .62 * (1. - up)); diffuseColor.rgb = c * shade(wp.xz) * (1. - rest * .52 * (1. - up));`)};let p=this.ground=new ne(f,u);p.receiveShadow=!0,e.add(p)}water(t,e,n){let s=t.W,r=new gi(s*3.6,s*3.6,1,1);r.rotateX(-Math.PI/2),this.sea=new ne(r,new Ge({transparent:!0,depthWrite:!1,uniforms:{...this.u,sun:{value:n.dir},sunc:{value:n.sunc},top:{value:n.top},mid:{value:n.mid},low:{value:n.low},fogc:{value:n.fog},fogr:{value:new Pt},sunp:{value:1}},vertexShader:"varying vec3 w; void main(){ w = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 w; uniform sampler2D tHigh; uniform vec3 sun, sunc, top, mid, low, fogc; uniform vec2 fogr; uniform float W, time, sunp;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }
      void main(){ vec2 q = w.xz / W + .5; float dep = ${Le.toFixed(2)} - texture2D(tHigh, q).r; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) dep = max(dep, .6); vec3 v = cameraPosition - w; float d = length(v); v /= d; vec2 p = w.xz; float k = clamp(26. / d, .12, 1.); vec3 n = normalize(vec3((nn(p * vec2(.4, 1.1) + time * .5) - .5) * .15 * k + (nn(p * 2.1 - time * .7) - .5) * .07 * k, 1., (nn(p * vec2(.4, 1.1) + 7. - time * .4) - .5) * .15 * k + (nn(p * 2.1 + 3. + time * .6) - .5) * .07 * k)); vec3 r = reflect(-v, n); float h = max(r.y, 0.); vec3 s = mix(low, mid, smoothstep(0., .22, h)); s = mix(s, top, smoothstep(.12, .7, h)); float fr = .12 + .88 * pow(1. - max(dot(v, n), 0.), 3.); vec3 c = mix(mix(vec3(.05, .16, .19), top, .3) * .8, s, fr); float g = max(dot(r, sun), 0.); c += sunc * (pow(g, 220.) * 5. + pow(g, 28.) * .35) * sunp; float e = dep + (nn(p * 1.3 + time * .3) - .5) * .12; c = mix(c, vec3(.92, .96, .94) * (low * .6 + .3), smoothstep(.13, .02, e) * .5); c = mix(c, fogc, smoothstep(fogr.x, fogr.y, d) * .9); gl_FragColor = vec4(c, smoothstep(.0, .1, dep) * .93); }`})),this.sea.position.y=Le,this.sea.renderOrder=2,e.add(this.sea)}tufts(t,e,n){let r=[],a=[],o=this.max=42e3;for(let f=0;f<5;f++){let u=r.length/4;for(let[d,p]of[[-1,0],[1,0],[-1,.62],[1,.62],[0,1]])r.push(d,p,f,0);a.push(u,u+1,u+2,u+1,u+3,u+2,u+2,u+3,u+4)}let l=this.tg=new Qr;l.setAttribute("position",new Me(new Float32Array(r.flatMap((f,u)=>u%4===3?[]:[f])),3)),l.setIndex(a);let c=pn(8),h=new Float32Array(o*4);for(let f=0;f<o;f++)h[f*4]=c(),h[f*4+1]=c(),h[f*4+2]=c(),h[f*4+3]=c();l.setAttribute("off",new Ki(h,4)),l.instanceCount=o,this.gu={...this.u,cen:{value:new Pt},span:{value:112},vis:{value:1},hero:{value:new he(0,0,0,1)},goatp:{value:new Pt},sun:{value:n.dir},sunc:{value:n.sunc},skyc:{value:n.sky},gndc:{value:n.gnd},fogc:{value:n.fog},fogr:{value:new Pt},pw:{value:new Pt},eye:{value:new z}},this.grass=new ne(l,new Ge({side:Sn,uniforms:this.gu,vertexShader:`${Pd} uniform sampler2D tHigh; attribute vec4 off; uniform vec2 cen, goatp, pw; uniform float span, vis; uniform vec4 hero; uniform vec3 sun, sunc, skyc, gndc, eye; varying vec3 col; varying float dist;
      void main(){ vec2 o = off.xy * span, w = o + floor((cen - o) / span + .5) * span; float e = length(w - cen) / (span * .5), edge = 1. - smoothstep(.72, 1., e); vec2 q = w / W + .5; vec4 cv = texture2D(tCover, q), bl = texture2D(tBloom, q), ow = texture2D(tOwn, q); vec4 ln = texture2D(tLine, q); float y = texture2D(tHigh, q).r, s = position.x, t = position.y, b = position.z, r1 = hh(off.xy * 91. + b), r2 = hh(off.yx * 57. + b * 3.);
        float mk = step(.5, ow.r), age = clock - ow.g, up = mk * clamp(age * 2.6, 0., 1.), pop = 1. + .5 * exp(-age * 3.2) * sin(age * 13.) * mk; float his = step(.5, ow.b) * (1. - mk);
        // wild grass first
        vec4 fl = bl; float best = max(max(fl.r, fl.g), max(fl.b, fl.a)), isf = step(r1 * .9 + .06, best) * step(b, 2.5); vec3 petal = fl.r >= best ? vec3(.95, .07, .03) : fl.g >= best ? vec3(.22, .34, 1.) : fl.b >= best ? vec3(1., .66, .02) : vec3(1., .8, .86); float wildf = step(.965, off.z) * step(b, 1.5) * (1. - isf) * (1. - mk); if (wildf > .5) { petal = off.w < .4 ? vec3(1., .96, .86) : off.w < .7 ? vec3(1., .8, .1) : vec3(.72, .4, .95); isf = 1.; }
        float H = mix(.2, .5, cv.g) * (.6 + .75 * r1) * (1. + isf * .35 + bl.b * .9), wide = .021 + .012 * r2; vec3 c1 = mix(vec3(.31, .30, .11), vec3(.10, .21, .055), smoothstep(.1, .8, cv.g)) * .8, c2 = mix(vec3(.66, .60, .27), vec3(.32, .47, .15), smoothstep(.05, .8, cv.g + r1 * .3 - .15)); if (isf > .5) { c2 = petal; }
        float shape = t < .1 ? 1. : t < .8 ? mix(.8, 2.6 + bl.b * 2., isf) : 0.;
        // then what you made of it
        float WH = ripe * (.86 + .3 * r1) * pop; H = mix(H, max(.02, WH * up), mk); wide = mix(wide, .0195, mk); shape = mix(shape, t < .1 ? .8 : t < .8 ? 2.2 : 0., mk); c1 = mix(c1, wheat * .42, mk); c2 = mix(c2, wheat * (1.02 + .25 * r2), mk); H = mix(H, .5 + .25 * r1, his); c1 = mix(c1, vec3(.16, .05, .2), his); c2 = mix(c2, vec3(.62, .3, .62), his);
        H *= vis * edge * (1. - cv.r) * (1. - smoothstep(.45, .8, cv.b) * .8) * (1. - smoothstep(.15, .5, max(ln.r, ln.g))) * step(${(Le+.04).toFixed(2)}, y); if (H < .03) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float an = off.w * 6.283 + b * 1.257, lean = (.16 + .3 * r2) * (1. - mk * .6); vec2 dir = vec2(cos(an), sin(an)), sd = vec2(-dir.y, dir.x), base = w + dir * (.05 + .2 * r1) * (1. + mk * .4); float gust = nn(w * .05 + time * vec2(.55, .2)) , sw = (sin(time * 2.2 + w.x * .4 + w.y * .3) * .05 + (gust - .35) * .42) * (1. + mk * .35); vec2 bend = dir * lean + vec2(.8, .35) * sw;
        vec2 dv = w - hero.xy; float dd = length(dv), pr = smoothstep(hero.z, .15, dd) * hero.w; bend += normalize(dv + .001) * pr * 1.25; dv = w - goatp; dd = length(dv); bend += normalize(dv + .001) * smoothstep(.8, .1, dd) * .8; H *= 1. - pr * .55;
        float t2 = t * t; vec3 P = vec3(base.x, y, base.y) + vec3(sd.x, 0., sd.y) * s * wide * shape * (1. + mk * .1) + vec3(bend.x * t2, t * (1. - dot(bend, bend) * .22 * t), bend.y * t2) * H; vec3 V = normalize(eye - P); float back = pow(max(dot(-V, sun), 0.), 5.) * t; vec3 al = mix(c1, c2, smoothstep(.0, .95, t)) * shade(w);
        float nl = max(sun.y, 0.) * .8 + .2 * max(dot(vec3(dir.x, .4, dir.y), sun), 0.) + .1; col = al * (sunc * pw.x * nl + mix(gndc, skyc, .55 + .45 * t) * pw.y) / 3.14159 * (1. + .12 * mk) + al * sunc * back * pw.x * .55; float fw = (age - .18) * 6.; col += wheat * mk * exp(-fw * fw) * .7 * t; vec4 mv = viewMatrix * vec4(P, 1.); dist = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 col; varying float dist; uniform vec3 fogc; uniform vec2 fogr; void main(){ gl_FragColor = vec4(mix(col, fogc, smoothstep(fogr.x, fogr.y, dist)), 1.); }"})),this.grass.frustumCulled=!1,e.add(this.grass)}all(t){let e=this.od;for(let n=0;n<t.length;n++)e[n*4]=t[n]===1?Ul:0,e[n*4+1]=Cd,e[n*4+2]=t[n]===2?Ul:0;this.fresh=[],this.tOwn.needsUpdate=!0,this.u.clock.value=60}wave(t,e,n){let s=this.od;for(let l of this.fresh)s[l*4+1]=Cd;if(t.who===2){for(let l of t.cells)s[l*4]=0,s[l*4+2]=Ul;return this.fresh=[],this.tOwn.needsUpdate=!0,0}let r=1;for(let l of t.dist)l>r&&(r=l);let a=n||St(r*e/26,.35,1.7),o=a/r;return t.cells.forEach((l,c)=>{s[l*4]=Ul,s[l*4+1]=Ol(.05+t.dist[c]*o),s[l*4+2]=0}),this.fresh=t.cells,this.tOwn.needsUpdate=!0,this.u.clock.value=0,a}frame(t,e,n){let s=this.u;s.rest.value+=((n.rest||0)-s.rest.value)*Math.min(1,t*2.6),s.time.value+=t,s.clock.value+=t;let r=this.gu,a=this.sea.material.uniforms;r.cen.value.set(n.fx,n.fz),r.hero.value.set(n.x,n.z,n.big||1.35,1),r.goatp.value.set(n.gx,n.gz),r.fogr.value.set(e.near,e.far),r.pw.value.set(e.sunp,e.amb),r.eye.value.copy(n.eye),r.vis.value=1-(n.above||0),a.fogr.value.set(e.near,e.far*1.4),a.sunp.value=Math.min(1.2,e.sunp*.4)}free(){this.group.traverse(t=>{t.geometry?.dispose(),t.material?.dispose?.()});for(let t of["tCover","tBloom","tHigh","tOwn"])this.u[t].value.dispose();this.line.dispose()}};var Ph=[[-.22,"#070b22","#141d4a","#2f3468","#8fa6ee",.85,"#5468b8","#2c2c40",1.47,"#1e2550",30,300,1.2,1,1.2],[-.03,"#1d2a66","#7a5a94","#e0907e","#ff9a72",.9,"#8f8fce","#4a4450",1.55,"#b27f92",45,430,1.1,1.6,.35],[.03,"#2f55a6","#d99aa4","#ffc79c","#ffb482",3,"#c4c6ee","#8a8060",2.1,"#efb9a6",60,560,1.03,1.8,.05],[.15,"#2f80d2","#8cc6ea","#f8e6c6","#ffe4b4",3,"#b8daff","#8a8a50",1.78,"#e0e6d8",90,820,.98,1,0],[.5,"#1f74cf","#7dc0ee","#e4f1ee","#fff4dc",3.35,"#c2e2ff","#9a9a5a",1.86,"#d6e8ec",120,980,.95,1,0],[.72,"#2c70c4","#a4c8da","#ffe2ac","#ffdc9c",3.3,"#cfe0f4","#a08a4e",1.83,"#f0dfb8",110,900,.97,1.15,0],[.87,"#36569f","#f0ac70","#ffc870","#ffb052",3.3,"#ffd2a8","#a0703c",1.74,"#ffc284",80,760,1,1.9,0],[.95,"#2f3578","#e4624c","#ff9642","#ff7a30",2.9,"#f0a086","#8a4e34",1.63,"#f98b56",60,620,1.04,3.6,.02],[1,"#25275c","#b8424e","#ff7434","#ff5220",2,"#c07a86","#6a3a34",1.55,"#e0644c",50,520,1.08,4.6,.1],[1.05,"#171c48","#5a3468","#c4504a","#a04a50",.55,"#7a6aa4","#3e3040",1.55,"#7c4460",42,420,1.12,4.6,.4],[1.14,"#0a0f2c","#1b2354","#3f3a70","#8fa6ee",.7,"#566ab6","#2c2c40",1.47,"#262a56",34,330,1.2,1,1]],zl=Ph.map(i=>({t:i[0],c:[1,2,3,4,6,7,9].map(t=>new Rt(i[t])),n:[i[5],i[8],i[10],i[11],i[12],i[13],i[14]]})),Ld=()=>({top:new Rt,mid:new Rt,low:new Rt,sunc:new Rt,sky:new Rt,gnd:new Rt,fog:new Rt,sunp:1,amb:1,near:1,far:1,expo:1,disc:1,stars:0,dir:new z,moon:!1});function Dd(i,t){i=St(i,Ph[0][0],Ph.at(-1)[0]);let e=0;for(;e<zl.length-2&&i>zl[e+1].t;)e++;let n=zl[e],s=zl[e+1],r=St((i-n.t)/(s.t-n.t),0,1);["top","mid","low","sunc","sky","gnd","fog"].forEach((l,c)=>t[l].lerpColors(n.c[c],s.c[c],r)),["sunp","amb","near","far","expo","disc","stars"].forEach((l,c)=>{t[l]=jt(n.n[c],s.n[c],r)}),t.moon=i<-.1||i>1.1;let a=St(i,-.02,1.02)*Math.PI,o=Math.sin(a);return t.moon?t.dir.set(-.45,.62,.5):t.dir.set(Math.cos(a),Math.max(.012,o*.86),o*.5+.06),t.dir.normalize(),t}function Nd(){return new ne(new Oi(1900,40,24),new Ge({side:en,depthWrite:!1,fog:!1,uniforms:{top:{value:new Rt},mid:{value:new Rt},low:{value:new Rt},sunc:{value:new Rt},sun:{value:new z},stars:{value:0},disc:{value:1},t:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunc, sun; uniform float stars, disc, t;
      float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
      void main(){ vec3 n = normalize(d); float h = n.y, s = max(dot(n, normalize(sun)), 0.); vec3 c = mix(low, mid, smoothstep(-.02, .22, h)); c = mix(c, top, smoothstep(.12, .72, h));
        // long flat clouds, lit from the side of the sun
        vec2 q = n.xz / (abs(h) + .13); float cl = ns(q * vec2(.55, 1.5) + t * .008) * .55 + ns(q * vec2(1.4, 3.8) - t * .006) * .3 + ns(q * vec2(4., 9.) + 3.) * .15, k = smoothstep(.52, .72, cl) * smoothstep(.02, .15, h); vec3 cc = mix(mix(mid, vec3(1.), .45), low * 1.15 + sunc * .3, clamp(pow(s, 3.) + .15 * disc - .1, 0., 1.)); c = mix(c, cc, k * .62 * (1. - stars * .75));
        float r = acos(min(s, 1.)); c += sunc * (smoothstep(.0135 * disc, .0118 * disc, r) * mix(3.2, .95, smoothstep(1.3, 2.8, disc)) * step(-.004, h) + pow(s, 90.) * .55 + pow(s, 9.) * .26 * min(disc, 2.4));
        vec2 g = vec2(atan(n.x, n.z) * 60., h * 95.); vec2 gi = floor(g); float e = h1(gi); vec2 o = fract(g) - .5 - (vec2(h1(gi + 7.), h1(gi + 3.)) - .5) * .7; c += vec3(1., .95, .85) * stars * step(.92, e) * smoothstep(.13, .02, length(o)) * smoothstep(.04, .3, h) * (.6 + .4 * sin(t * 2. + e * 90.)) * (1. - k * .8);
        gl_FragColor = vec4(c, 1.); }`}))}var Ud="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",Fd=()=>new Ge({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},at:{value:new Pt},amt:{value:0}},vertexShader:Ud,fragmentShader:`varying vec2 u; uniform sampler2D map; uniform vec2 at; uniform float amt; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main(){ if (amt < .01) { gl_FragColor = vec4(0., 0., 0., 1.); return; } vec2 d = (at - u) / 26. * .92, p = u + d * h(gl_FragCoord.xy); vec3 c = vec3(0.); float w = 1.; for (int i = 0; i < 26; i++) { vec3 s = texture2D(map, clamp(p, .001, .999)).rgb; float l = dot(s, vec3(.3, .55, .15)); c += min(s, 4.) * smoothstep(.85, 2.2, l) * w; w *= .952; p += d; } gl_FragColor = vec4(c / 26. * 1.5 * amt, 1.); }`}),Od=()=>new Ge({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},glow:{value:null},expo:{value:1},fade:{value:0},tint:{value:new z(1,1,1)},close:{value:0},beat:{value:0},gold:{value:0}},vertexShader:Ud,fragmentShader:`varying vec2 u; uniform sampler2D map, glow; uniform float expo, fade, close, beat, gold; uniform vec3 tint;
  vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
  void main(){ vec3 c = texture2D(map, u).rgb + texture2D(glow, u).rgb; c *= expo * tint; c += c * vec3(1.1, .75, .2) * gold * .35; c = aces(c * .86); float g = dot(c, vec3(.299, .587, .114)); c = mix(vec3(g), c, 1.12); c = pow(max(c, 0.), vec3(1. / 2.2)); c = mix(c, c * c * (3. - 2. * c), .16);
    vec2 v = u - .5; float r = dot(v, v); c *= 1. - r * .4; float e = smoothstep(.02 + .16 * (1. - close), .42 - close * .2, r * (1. + beat * .35)); c = mix(c, vec3(.16, .02, .03), e * close * .94); c = mix(c, vec3(.045, .035, .06), fade); gl_FragColor = vec4(c, 1.); }`});var Pn=(i=0,t=0,e=0)=>new z(i,t,e),$e=new Rn(0,0,0,"YXZ"),br=new An,In=Pn(),ls=Pn(1,1,1),Sr=new ce,kl=new Rt,n1=new ce().makeScale(0,0,0),Bd=2600,Gl=900,i1=3.04;function s1(i,t,e,n,s,r){let a=(f,u)=>f>=0&&u>=0&&f<t&&u<t&&i[u*t+f]===s,o=new Set,l=[1,0,-1,0],c=[0,1,0,-1],h=[];for(let f=r.z0;f<=r.z1;f++)for(let u=r.x0;u<=r.x1;u++){if(!a(u,f)||a(u,f-1)||o.has(f*t+u))continue;let d=u,p=f,_=0,m=0,g=[];do{_===0&&o.add(p*t+d),d+=l[_],p+=c[_],g.push([d,p]);let I=_===0?a(d,p-1):_===1?a(d,p):_===2?a(d-1,p):a(d-1,p-1),R=_===0?a(d,p):_===1?a(d-1,p):a(_===2?d-1:d,p-1);_=I?(_+3)%4:R?_:(_+1)%4}while((d!==u||p!==f||_!==0)&&++m<6e4);if(g.length<20)continue;let v=g.map(([I,R])=>[I*e-n/2,R*e-n/2]);for(let I=0;I<3;I++){let R=v.length;v=v.map((D,O)=>{let P=0,U=0;for(let W=-2;W<=2;W++){let k=v[(O+W+R)%R];P+=k[0],U+=k[1]}return[P/5,U/5]})}let T=0;for(let I=0;I<v.length;I++){let R=v[(I+1)%v.length];T+=Math.hypot(R[0]-v[I][0],R[1]-v[I][1])}let w=Math.max(3,Math.round(T/3)),C=T/w,S=[],x=0,b=0;for(let I=0;I<w;I++){let R=I*C;for(;;){let D=v[b%v.length],O=v[(b+1)%v.length],P=Math.hypot(O[0]-D[0],O[1]-D[1]);if(x+P>=R||b>v.length*2){let U=P?(R-x)/P:0;S.push([D[0]+(O[0]-D[0])*U,D[1]+(O[1]-D[1])*U]);break}x+=P,b++}}S.forEach((I,R)=>{let D=S[(R+1)%w];h.push({x:I[0],z:I[1],a:Math.atan2(D[0]-I[0],D[1]-I[1]),len:Math.hypot(D[0]-I[0],D[1]-I[1])})})}return h}var Vl=class{constructor(t){let e=this.r=new El({canvas:t,antialias:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=ws,e.outputColorSpace=_s,e.info.autoReset=!1,e.autoClear=!0,this.scene=new vs,this.cam=new fn(55,1,.2,2700),this.m=Ld(),this.sky=Nd(),this.scene.add(this.sky),this.hemi=new Zr,this.sun=new Kr,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.07,this.scene.fog=new Br("#fff",1,2),this.scene.add(this.hemi,this.sun,this.sun.target),this.world=new ye,this.scene.add(this.world),this.hero=cd(),this.goat=ud(),this.horse=fd(),this.scene.add(this.hero,this.goat,this.horse),this.hero.userData.p.spade.geometry.translate(0,-.8,0),this.plough=new ne(Yt([dt(.05,.05,2.4,"#8a6440",.42,.62,-1.2,-.2),dt(.05,.05,2.4,"#8a6440",-.42,.62,-1.2,-.2),dt(.95,.06,.06,"#8a6440",0,.38,-2.36),dt(.07,.55,.1,"#6a4526",0,.28,-2.4,.3),dt(.3,.3,.05,"#8d979e",0,.06,-2.46,.5)]),gn),this.plough.castShadow=!0,this.horse.add(this.plough);let s=(u,d,p,_=!0)=>{let m=new bs(u,d,p);return m.frustumCulled=!1,m.castShadow=_,m.receiveShadow=!0,m.count=0,this.scene.add(m),m};this.fence=s(wd(),Cn,Bd),this.posts=[],this.moving=[],this.stakes=s(Td(),gn,400),this.reds=s(Ad(),gn,240),this.herd={sheep:s(dd(),gn,60),cow:s(pd(),gn,30),horse:s(md(),gn,60)},this.ls=new vs,this.lm=new ne(new gi(1,1),new Ge({depthTest:!1,depthWrite:!1,transparent:!0,blending:No,blendEquation:Uo,blendSrc:ta,blendDst:ta,uniforms:{a:{value:new he},w:{value:1},c:{value:new he(1,0,0,0)}},vertexShader:"uniform vec4 a; uniform float w; varying vec2 q; varying float L; void main(){ vec2 d = a.zw - a.xy; float l = length(d); d = l > 1e-5 ? d / l : vec2(1., 0.); vec2 n = vec2(-d.y, d.x); L = l / w; q = vec2(mix(-1., L + 1., position.x + .5), position.y * 2.); vec2 p = a.xy + d * q.x * w + n * q.y * w; gl_Position = vec4(p * 2. - 1., 0., 1.); }",fragmentShader:"uniform vec4 c; varying vec2 q; varying float L; void main(){ float d = length(vec2(q.x - clamp(q.x, 0., L), q.y)); gl_FragColor = c * smoothstep(1., .55, d); }"})),this.lm.frustumCulled=!1,this.ls.add(this.lm),this.lc=new is;let r=this.FN=2600,a=new we,o=this.fp=new Me(new Float32Array(r*15),3),l=this.fc=new Me(new Float32Array(r*15),3),c=new Uint32Array(r*24);o.setUsage(yl);for(let u=0,d=0;u<r-1;u++)for(let p=0;p<4;p++){let _=u*5+p;c[d++]=_,c[d++]=_+1,c[d++]=_+5,c[d++]=_+1,c[d++]=_+6,c[d++]=_+5}a.setAttribute("position",o),a.setAttribute("color",l),a.setIndex(new Me(c,1)),a.setDrawRange(0,0),this.furrow=new ne(a,new Ss({vertexColors:!0,flatShading:!0,side:Sn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})),this.furrow.frustumCulled=!1,this.furrow.receiveShadow=!0,this.scene.add(this.furrow),this.fn=0,this.fi=0;let h=new we,f=(u,d)=>{let p=new Me(new Float32Array(Gl*d),d);return p.setUsage(yl),h.setAttribute(u,p),p};this.dp=f("position",3),this.dc=f("col",4),this.ds=f("size",1),this.puffs=Array.from({length:Gl},()=>({l:0,p:Pn(),v:Pn(),c:new Rt})),this.pi=0,this.dust=new Gr(h,new Ge({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col; attribute float size; varying vec4 c; uniform float h; void main(){ c = col; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = clamp(size * h * projectionMatrix[1][1] / -m.z, 0., 220.); }",fragmentShader:"varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c.rgb, c.a * smoothstep(1., .12, d)); }"})),this.dust.frustumCulled=!1,this.dust.renderOrder=4,this.scene.add(this.dust),this.lamp=new cr("#ffc27a",0,26,1.5),this.lamp2=new cr("#ffb060",0,12,1.6),this.scene.add(this.lamp,this.lamp2),this.post=Od(),this.ray=Fd(),this.quad=new ne(new gi(2,2),this.post),this.quad.frustumCulled=!1,this.ps=new vs,this.ps.add(this.quad),this.pc=new is,this.rt=this.gl=null,this.quality=1,this.t=0,this.yaw=0,this.cy=0,this.fov=55,this.shake=0,this.kick=0,this.ph=0,this.gph=0,this.lift=0,this.up=0,this.when=null,this.cine=null,this.over=null,this.fall=0,this.meh=0,this.cast={},this.actors=[],this.flying=[],this.talk=0,this.speaks=null,this.hold=!1,this.boom=0,this.close=0,this.birds()}size(t,e,n){this.land&&(this.land.tg.instanceCount=this.land.max*St(this.quality*(t<700?.55:1),.25,1)|0),this.w=t,this.hh=e;let s=this.dpr=n*this.quality;this.r.setPixelRatio(s),this.r.setSize(t,e,!1),this.rt?.dispose(),this.gl?.dispose();let r=Math.round(t*s),a=Math.round(e*s);this.rt=new Ke(r,a,{type:sn,samples:this.quality>.8?4:0}),this.gl=new Ke(Math.max(64,r>>2),Math.max(64,a>>2),{type:sn,depthBuffer:!1}),this.post.uniforms.map.value=this.rt.texture,this.post.uniforms.glow.value=this.gl.texture,this.ray.uniforms.map.value=this.rt.texture,this.dust.material.uniforms.h.value=e*s/2,this.cam.aspect=t/e}load(t){this.S=t;let e=t.p;this.p!==e&&(this.cap&&(this.cap.removeFromParent(),this.cap=this.coins=this.camp=this.chief=null),this.p=e,this.land?.free(),this.land&&this.scene.remove(this.land.group),this.world.traverse(n=>{n.isMesh&&!n.userData.keep&&n.geometry.dispose()}),this.world.clear(),this.land=new Bl(e,this.m),this.land.tg.instanceCount=this.land.max*St(this.quality*(this.w<700?.55:1),.25,1)|0,this.scene.add(this.land.group),this.furnish(e)),this.land.group.visible=this.world.visible=!0,this.land.all(t.last?new Uint8Array(t.own.length):t.own),this.wipe(),this.build(!1);for(let n of this.flying)this.scene.remove(n.q);this.flying=[],this.fall=0,this.over=null,this.lift=0,this.up=0,this.snap=!0,this.yaw=t.a,this.cy=this.y(t.x,t.z),this.dress(t.items),this.horse.visible=t.horse,this.clearCast(),this.hero.visible=!0,this.pose=this.gpose=null,this.rest=0,this.unsteal(),this.built&&(this.built.removeFromParent(),this.doors=this.doors.filter(n=>n!==this.built),this.built=null),this.tomb&&(this.tomb.removeFromParent(),this.tomb=null),this.dead=!1,this.close=0,t.rival?(this.rival||=xa.innkeeper(),this.scene.add(this.rival),this.rival.visible=!0):this.rival&&(this.rival.visible=!1);for(let n in this.herd)this.herd[n].count=0;this.goat.visible=this.hero.visible=!0}y(t,e){return this.land.high(t,e)}dress(t){let e=this.hero.userData.p;e.coat.visible=e.armLcoat.visible=e.armRcoat.visible=!!t.coat,e.cap.visible=!!t.cap,e.flask.visible=!!t.flask;for(let n of["L","R"])e[n+"boot"].visible=!!t.boots,e[n+"bare"].visible=!t.boots}furnish(t){let e=this.world,n=(h,f,u,d,p=0,_=1,m=0)=>{let g=new ne(h,f);return g.position.set(u,this.land.high(u,d)+m,d),g.rotation.y=p,g.scale.setScalar(_),g.castShadow=g.receiveShadow=!0,e.add(g),g},s={};this.sails=[],this.pop=[],this.folk=[],this.doors=[];for(let h of t.things){let f=h.type;if(!["pond","poppy","sun","flax","blossom"].includes(f)){if(f==="house"){let u=n(Ih(h.mine?{}:h.inn?{roof:"#b04a34",roof2:"#9c3f2c",trim:"#e0b23a"}:{roof:h.x&1?"#a8873c":"#8f8a78",roof2:h.x&1?"#977734":"#7f7a69",trim:h.x&1?"#5a8a4a":"#b0503a"}),Cn,h.x,h.z,h.a,1.12,-.05);h.q=u,this.doors.push(u);continue}if(f==="mill"){h.q=n(Md(),Cn,h.x,h.z,h.a,1.25,-.1);let u=new ne(bd(),Cn);u.castShadow=!0,u.position.set(0,6.4,2.2),h.q.add(u),this.sails.push(u);continue}f==="birch"&&(f+=Math.abs(Math.round(h.x*3))%3),f==="apple"&&t.fields.some(u=>u.type==="blossom"&&Math.hypot(u.x-h.x,u.z-h.z)<u.r)&&(f="bloom"),(s[f]||=[]).push(h)}}let r={birch0:()=>Dl(1),birch1:()=>Dl(2),birch2:()=>Dl(3),oak:gd,apple:Ch,bloom:()=>Ch(!0),hive:_d,hay:xd,stone:vd,well:yd},a=Cn.clone();a.onBeforeCompile=h=>{h.uniforms.time=this.land.u.time,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 wo = instanceMatrix[3].xyz; float sk = smoothstep(1., 5., transformed.y); transformed.x += (sin(time * 1.3 + wo.x * .3 + transformed.y) * .07 + sin(time * .55 + wo.z * .1) * .1) * sk; transformed.z += cos(time * 1.1 + wo.z * .3) * .05 * sk;
#endif`)};for(let h in s){let f=new bs(r[h](),/birch|oak|apple|bloom/.test(h)?a:Cn,s[h].length);f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,s[h].forEach((u,d)=>{u.i=d,u.q=f,this.seat(u,1)}),e.add(f)}let o=pn(12),l=[];for(let h of t.ponds)for(let f=0;f<46;f++){let u=o()*rn,d=h.r+(o()-.5)*7,p=h.x+Math.cos(u)*d,_=h.z+Math.sin(u)*d,m=this.land.high(p,_);m<Le+.15&&m>Le-.7&&l.push([p,Le-.1,_,o()*6,.8+o()*.6])}if(l.length){let h=new bs(Ed(),Cn,l.length);l.forEach(([f,u,d,p,_],m)=>h.setMatrixAt(m,Sr.compose(In.set(f,u,d),br.setFromEuler($e.set(0,p,0)),ls.setScalar(_)))),h.frustumCulled=!1,e.add(h)}for(let h of t.tents)n(Sd(),Cn,h.x,h.z,h.a+1.57,1.1);let c=Ll();c.translate(0,.24,0);for(let h of t.mounds)n(Nl(),Cn,h.x,h.z,h.a,1.25),n(c,gn,h.x+Math.sin(h.a)*1.7,h.z+Math.cos(h.a)*1.7,h.a+.5,1,0).rotation.z=.12;for(let h of t.spades||[]){let f=n(c,gn,h.x,h.z,h.a,1.1);f.rotation.z=.16,n(Nl(),Cn,h.x+.5,h.z,1,.45)}for(let h of t.people){let f=xa[h.who]();f.position.set(h.x,this.land.high(h.x,h.z),h.z),f.rotation.y=h.a,e.add(f),this.folk.push({q:f,f:h,home:t.things.filter(u=>u.type==="house").sort((u,d)=>Math.hypot(u.x-h.x,u.z-h.z)-Math.hypot(d.x-h.x,d.z-h.z))[0]})}if(t.cap){let h=this.land.high(t.home.x,0);this.cap=new ne(Eh(),gn),this.cap.position.set(t.home.x,h-.38,0),this.cap.castShadow=!0,e.add(this.cap),this.coins=new ne(Yt(Array.from({length:9},(f,u)=>Ft(.075,.075,.03,12,u%2?"#f0c23a":"#d9a62e",u%3*.11-.1,.6+(u/3|0)*.032,u*7%3*.06-.05))),gn),this.coins.position.set(t.home.x,h-.38+.1,0),e.add(this.coins),this.camp=[["chief",-1.7,-.6,1.45],["man1",-2.6,1.3,1.2],["man2",-2.9,-2,1.7],["man3",-1.2,2.5,2]].map(([f,u,d,p],_)=>{let m=xa[f]();return f==="chief"&&(this.chief=m),m.position.set(t.home.x+u,this.land.high(t.home.x+u,d)-(f==="chief"?.2:0),d),m.rotation.y=p,e.add(m),{q:m,n:f,i:_}})}}seat(t,e){let n=(t.type==="stone"||t.type==="hay",0);t.q.setMatrixAt(t.i,Sr.compose(In.set(t.x,this.land.high(t.x,t.z)-.06,t.z),br.setFromEuler($e.set(n,t.a,0)),ls.set(t.s*(2-e),t.s*e,t.s*(2-e)))),t.q.instanceMatrix.needsUpdate=!0}build(t,e=1){let n=this.S,s=s1(n.own,n.N,n.c,n.W,1,n.bb).filter(h=>!n.last||Math.hypot(h.x-this.p.home.x,h.z)>14).slice(0,Bd),r=this.posts,a=new Map,o=(h,f)=>Math.round(h/3)*4096+Math.round(f/3);if(t)for(let h of r)a.set(o(h.x,h.z),h);let l=0;this.moving=[],s.forEach((h,f)=>{let u=null;if(t){let p=Math.round(h.x/3),_=Math.round(h.z/3);for(let m=-1;m<=1&&!u;m++)for(let g=-1;g<=1;g++){let v=a.get((p+m)*4096+_+g);if(v&&Math.hypot(v.x-h.x,v.z-h.z)<2.2){u=v;break}}}h.i=f,h.y=this.y(h.x,h.z);let d=this.y(h.x+Math.sin(h.a)*h.len,h.z+Math.cos(h.a)*h.len);h.p=-Math.atan2(d-h.y,h.len),t&&!u?(h.t=-l++,this.moving.push(h),this.fence.setMatrixAt(f,n1)):this.plant(h,1)});let c=Math.min(.012,1/Math.max(1,l));for(let h of this.moving)h.t*=c;return this.fence.count=n.last&&!n.over?0:s.length,this.fence.instanceMatrix.needsUpdate=!0,this.posts=s,l}plant(t,e){this.fence.setMatrixAt(t.i,Sr.compose(In.set(t.x,t.y-.04,t.z),br.setFromEuler($e.set(t.p,t.a,0)),ls.set(1,e,t.len/i1*Math.min(1,e))))}paint(t,e,n,s,r){let a=this.p.W,o=this.lm.material.uniforms,l=this.r;o.a.value.set(t/a+.5,1-(e/a+.5),n/a+.5,1-(s/a+.5)),o.a.value.y=e/a+.5,o.a.value.w=s/a+.5,o.w.value=Math.max(.5/a,.62/this.land.line.width),o.c.value.set(r?0:1,r?1:0,0,1);let c=l.getRenderTarget(),h=l.autoClear;l.autoClear=!1,l.setRenderTarget(this.land.line),l.render(this.ls,this.lc),l.setRenderTarget(c),l.autoClear=h}wipe(t){let e=this.r,n=e.getRenderTarget();e.setRenderTarget(this.land.line),e.setClearColor(0,0),e.clear(!0,!1,!1),e.setRenderTarget(n);let s=this.S,r=s.rival;if(t!==!0&&r?.path.length>3&&!r.lost)for(let a=2;a<r.path.length;a+=2)this.paint(r.path[a-2],r.path[a-1],r.path[a],r.path[a+1],!0);if(t===!0&&s.path.length>3)for(let a=2;a<s.path.length;a+=2)this.paint(s.path[a-2],s.path[a-1],s.path[a],s.path[a+1]);this.from=null,this.stakes.count=t===!0?this.stakes.count:0,t!==!0&&(this.mark=0)}row(t,e,n,s){let r=this.fp.array,a=this.fc.array,o=Math.cos(s),l=-Math.sin(s),c=(u=>u-Math.floor(u))(Math.sin(t*91.7)*4375.5),h=[-.44,-.23,0,.23,.44],f=[0,.1+c*.05,.012,.08+(1-c)*.05,0];for(let u=0;u<5;u++){let d=h[u]*(.9+(c*7+u)%1*.25),p=e+o*d,_=n+l*d,m=(t*5+u)*3;r[m]=p,r[m+1]=this.y(p,_)+f[u]+.035,r[m+2]=_,kl.set(u===2?"#3a2010":u%2?c>.5?"#8a5a32":"#74481f":"#6a4f28"),a[m]=kl.r,a[m+1]=kl.g,a[m+2]=kl.b}}dug(t){let e=t.path,n=Math.min(this.FN-1,e.length/2);if(!t.out||t.lost||n<1){this.fn&&(this.fn=0,this.furrow.geometry.setDrawRange(0,0));return}n<this.fn&&(this.fn=0);let s=Math.max(0,this.fn-1);for(let l=s;l<n;l++){let c=e[l*2],h=e[l*2+1],f=l+1<e.length/2,u=f?e[l*2+2]:t.x,d=f?e[l*2+3]:t.z,p=l>0,_=p?Math.atan2(c-e[l*2-2],h-e[l*2-1]):Math.atan2(u-c,d-h),m=Math.hypot(u-c,d-h)>.1?Math.atan2(u-c,d-h):_;this.row(l,c,h,_+Te(m-_)/2)}this.fn=n;let r=t.horse?2.3:.85,a=Math.hypot(t.x-e[n*2-2],t.z-e[n*2-1]),o=Math.max(0,a-r)/Math.max(a,.01);this.row(n,jt(e[n*2-2],t.x,o),jt(e[n*2-1],t.z,o),t.a),this.fp.needsUpdate=this.fc.needsUpdate=!0,this.furrow.geometry.setDrawRange(0,n*24)}drag(t){if(this.dug(t),t.out&&!t.lost&&!t.over){let n=this.from||[t.path[0],t.path[1]];if(Math.hypot(t.x-n[0],t.z-n[1])>.25&&(this.paint(n[0],n[1],t.x,t.z),this.from=[t.x,t.z],t.len>this.mark+13&&this.stakes.count<400)){this.mark=t.len;let s=this.stakes.count++;this.stakes.setMatrixAt(s,Sr.compose(In.set(t.x+.3,this.y(t.x,t.z)-.05,t.z),br.setFromEuler($e.set(0,t.a+1.57,.06)),ls.setScalar(1))),this.stakes.instanceMatrix.needsUpdate=!0}}else this.from=null;let e=t.rival;if(e)if(e.out&&!e.lost){let n=this.hisFrom||[e.path[0],e.path[1]];Math.hypot(e.x-n[0],e.z-n[1])>.3&&(this.paint(n[0],n[1],e.x,e.z,!0),this.hisFrom=[e.x,e.z])}else this.hisFrom=null}puff(t,e,n,s,r=6,a=.3,o=1.2,l=.6,c=1){for(let h=0;h<r;h++){let f=this.puffs[this.pi=(this.pi+1)%Gl];f.l=f.L=l*(.6+Math.random()*.7),f.p.set(t+(Math.random()-.5)*a,e+Math.random()*.2,n+(Math.random()-.5)*a),f.v.set((Math.random()-.5)*o,Math.random()*c,(Math.random()-.5)*o),f.c.set(s),f.s=a*(.5+Math.random()*.8),f.a=.32,f.g=.4,f.f=1}}bit(t,e,n,s,r,a=3,o=.07){for(let l=0;l<r;l++){let c=this.puffs[this.pi=(this.pi+1)%Gl];c.l=c.L=.5+Math.random()*.6,c.p.set(t,e,n);let h=Math.random()*rn;c.v.set(Math.cos(h)*a*Math.random(),1.5+Math.random()*a,Math.sin(h)*a*Math.random()),c.c.set(s),c.s=o*(.7+Math.random()*.8),c.a=1,c.g=9,c.f=0}}on(t){let e=this.S,n=t[0];if(n==="close"){let s=t[1],r=this.land.wave(s,e.c);this.wipe(),this.stakes.count=0;let a=this.build(!0,r);this.boom=1;for(let o of s.things)o.i!==void 0&&this.pop.push({t:o,k:-.25-Math.random()*r});s.r>11&&!e.last&&(this.over={t:0,T:1.55+Math.min(1.25,s.r/70),x:s.x,z:s.z,r:Math.max(16,s.r)});for(let o=0;o<26;o++){let l=s.cells[Math.random()*s.cells.length|0],c=(l%e.N+.5)*e.c-e.W/2,h=((l/e.N|0)+.5)*e.c-e.W/2;this.bit(c,this.y(c,h)+.6,h,"#ffd75a",3,3.4,.11)}return{n:a,T1:r}}return n==="back"||n==="late"?this.wipe():n==="cut"?t[1]===1?(this.wipe(),this.kick=1):(this.wipe(!0),this.reds.count=0):n==="his"?(this.land.wave(t[1],e.c),t[1].taken&&this.build(!0),this.wipe(!0)):n==="bump"?(this.kick=.5,this.puff(e.x,e.y+.8,e.z,"#c9a27a",6,.3,2)):n==="throw"?(this.toss(t[1]),this.boom=.7):n==="heart"?this.boom=.5:n==="goat"&&(this.meh=1.6),null}toss(t){let e=this.hero.userData.p,n=this.S,s={coat:e.coat,boots:e.Lboot,flask:e.flask,cap:e.cap}[t];for(let r=0;r<(t==="boots"?2:1);r++){let a=s.geometry.clone();a.computeBoundingBox();let o=a.boundingBox.getCenter(Pn());a.translate(-o.x,-o.y,-o.z);let l=new ne(a,gn);l.castShadow=!0,l.position.set(n.x,n.y+1,n.z),this.scene.add(l),this.flying.push({q:l,v:Pn(-Math.sin(n.a)*1.5+Math.cos(n.a)*(r?3.5:-3.2),5+r,-Math.cos(n.a)*1.5-Math.sin(n.a)*(r?3.5:-3.2)),w:Pn(4+Math.random()*5,3,5),h:.16})}this.dress(n.items)}enter(){if(this.room=!0,!this.hut){this.hut=new ye;let t=new ne(Rd(),Cn);t.receiveShadow=!0,this.hut.add(t),this.scene.add(this.hut)}this.hut.visible=!0,this.outside(!1)}leave(){this.room=!1,this.hut&&(this.hut.visible=!1),this.outside(!0)}outside(t){this.land.group.visible=this.world.visible=this.fence.visible=this.stakes.visible=this.reds.visible=this.furrow.visible=t;for(let e in this.herd)this.herd[e].visible=t;this.rival&&(this.rival.visible=t&&!!this.S.rival),t||(this.horse.visible=!1)}bare(){this.land.all(new Uint8Array(this.S.own.length)),this.fence.count=0,this.moving=[],this.posts=[],this.wipe(),this.stakes.count=0,this.fn=0,this.furrow.geometry.setDrawRange(0,0),this.S.path=[],this.S.out=!1}steal(){let t=this.goat.userData.p.head;this.cap&&(t.add(this.cap),this.cap.position.set(.02,-.33,.4),this.cap.rotation.set(.35,.3,.5),this.cap.scale.setScalar(.58),this.coins&&(this.coins.visible=!1))}unsteal(){!this.cap||this.cap.parent===this.world||(this.world.add(this.cap),this.cap.position.set(this.p.home.x,this.y(this.p.home.x,0)-.38,0),this.cap.rotation.set(0,0,0),this.cap.scale.setScalar(1),this.coins&&(this.coins.visible=!0))}grave(t,e,n=.9){let s=new ye,r=new ne(Nl(),Cn),a=new ne(Ll(),gn);r.rotation.y=n,r.scale.setScalar(1.25),a.position.set(Math.sin(n)*1.7,.24,Math.cos(n)*1.7),a.rotation.set(0,.5,.1);for(let o of[r,a])o.castShadow=o.receiveShadow=!0,s.add(o);return s.position.set(t,this.y(t,e)+.02,e),this.world.add(s),this.tomb=s}house(t,e){let n=new ne(Ih(),Cn);return n.position.set(t-3.2,this.y(t,e)-.05,e),n.rotation.y=Math.PI/2,n.scale.setScalar(1.12),n.castShadow=n.receiveShadow=!0,this.world.add(n),this.doors=[n,...this.doors],this.built=n}frame(t,e={}){let n=this.S,s=this.m,r=this.p;this.t+=t,Dd(this.when??n.t,s);let a=this.sky.material.uniforms;for(let c of["top","mid","low","sunc"])a[c].value.copy(s[c]);if(a.sun.value.copy(s.dir),a.stars.value=s.stars,a.disc.value=s.disc,a.t.value=this.t,this.hemi.color.copy(s.sky),this.hemi.groundColor.copy(s.gnd),this.hemi.intensity=s.amb,this.sun.color.copy(s.sunc),this.sun.intensity=s.sunp,this.scene.fog.color.copy(s.fog),r.cap&&(s.near*=1.7,s.far*=1.75),this.scene.fog.near=s.near,this.scene.fog.far=s.far,this.post.uniforms.expo.value=s.expo,this.room){let c=1-(this.dimv=xe(this.dimv||0,this.dim||0,1.6,t))*.82,h=1+Math.sin(this.t*11)*.05+Math.sin(this.t*17)*.04;this.hemi.color.set("#ffdcb0"),this.hemi.groundColor.set("#6a4428"),this.hemi.intensity=1.75*c,this.sun.intensity=0,this.lamp.position.set(1.7,2.3,.4),this.lamp.intensity=26*c,this.lamp2.position.set(-1.95,.85,-.1),this.lamp2.color.set("#ffb060"),this.lamp2.intensity=11*h*(.5+.5*c),this.scene.fog.near=50,this.scene.fog.far=90,this.post.uniforms.expo.value=1.02}else{let c=ie(.95,1.04,this.when??n.t)+ie(-0,-.1,this.when??n.t),h=this.cam;this.lamp2.color.set("#ffd2a0"),this.lamp2.position.set(h.position.x+Math.cos(this.cyaw||0)*1.5,h.position.y+1.1,h.position.z-Math.sin(this.cyaw||0)*1.5),this.lamp2.intensity=this.cine?c*9:0}this.hold||this.body(t,n,e),this.crowd(t,n),this.drag(n),this.things(t),this.fly(t),this.camera(t,n);let o=ie(1,1.08,this.when??n.t)+ie(-.03,-.12,this.when??n.t),l=this.doors?.[0];l&&!this.room&&(this.lamp.position.set(l.position.x+4.4,l.position.y+2,l.position.z),this.lamp.intensity=o*46),this.land.frame(t,s,{x:n.x,z:n.z,fx:this.focus?.x??n.x+Math.sin(this.yaw)*30,fz:this.focus?.z??n.z+Math.cos(this.yaw)*30,gx:n.goat.x,gz:n.goat.z,eye:this.cam.position,big:n.horse?2.1:this.clearing||0,above:this.above,rest:this.rest||0}),this.post.uniforms.close.value=xe(this.post.uniforms.close.value,this.close,3,t),this.boom=Math.max(0,this.boom-t*1.6),this.post.uniforms.gold.value=this.over?0:this.boom*.35,this.blind||this.draw()}gait(t,e,n,s={}){let r=t.userData.p,a=St(n/7,0,1.15),o=Math.sin(e),l=Math.cos(e);r.legL&&(r.legL.rotation.x=o*.95*a,r.legR.rotation.x=-o*.95*a,r.legL.position.y=.5+Math.max(0,l)*.1*a,r.legR.position.y=.5+Math.max(0,-l)*.1*a),r.armL.rotation.set(-o*.9*a,0,.12+a*.1),s.arm||r.armR.rotation.set(o*.9*a,0,-.12-a*.1);let c=Math.abs(l)*.075*a;r.body.position.y=c,r.head.position.y=1.1+c*1.25,r.body.rotation.x=a*.13,r.head.rotation.x=-a*.02,r.head.position.z=a*.13,r.body.rotation.y=o*.1*a;for(let h of["coat","flask"])r[h]&&(r[h].position.y=c,r[h].rotation.copy(r.body.rotation));r.armL.position.y=r.armR.position.y=1+c,r.armL.position.z=r.armR.position.z=a*.11}body(t,e){let n=this.hero,s=n.userData.p,r=this.y(e.x,e.z),a=e.v;this.ph+=a>.25?(3.2+a*1.42)*t:0,a<.25&&(this.ph=xe(this.ph,Math.round(this.ph/Math.PI)*Math.PI,8,t));let o=e.out&&!e.lost;if(this.dig=xe(this.dig||0,o&&a>.3?1:0,9,t),e.horse){let f=this.horse,u=f.userData.p;this.hph=(this.hph||0)+(a>.3?(2.2+a*.72)*t:0);let d=St(a/11,0,1.1),p=this.hph,_=Math.abs(Math.sin(p))*.14*d;f.position.set(e.x,Math.max(r-Math.min(.5,e.deep*.3),Le-1.25)+_,e.z),this.lean=xe(this.lean||0,St(Te(e.a-(this.la??e.a))/Math.max(t,.001)*-.1,-.28,.28),6,t),this.la=e.a,$e.set(St(-e.slope*.7,-.35,.35)+Math.sin(p*2)*.04*d,e.a,this.lean),f.quaternion.setFromEuler($e),[0,2.6,3.3,.5].forEach((m,g)=>{u.legs[g].rotation.x=Math.sin(p*2+m)*.75*d}),u.neck.rotation.x=.12+Math.sin(p*2+.8)*.11*d+(a<.4?Math.sin(this.t*.8)*.04:0),u.tail.rotation.x=-.2-d*.7+Math.sin(this.t*2.2)*.1,this.plough.visible=e.out&&!e.lost,n.position.set(0,1.12,-.02).applyQuaternion(f.quaternion).add(f.position),n.quaternion.copy(f.quaternion),this.gait(n,p*2,0,{arm:1}),s.legL.rotation.set(-1.15,0,.55),s.legR.rotation.set(-1.15,0,-.55),s.armL.rotation.set(-.95+Math.sin(p*2)*.1*d,0,-.15),s.armR.rotation.set(-.95+Math.sin(p*2)*.1*d,0,.15),s.spade.position.set(-.05,-.25,-.28),s.spade.rotation.set(2.5,.3,.5),a>3&&Math.random()<t*a*1.1&&this.puff(e.x-Math.sin(e.a)*.8,r+.1,e.z-Math.cos(e.a)*.8,e.deep>.1?"#dff0f2":"#c9b184",2,.38,1.4,.6,.9)}else{n.position.set(e.x,Math.max(r-Math.min(.35,e.deep*.5),Le-.98),e.z),this.lean=xe(this.lean||0,St(Te(e.a-(this.la??e.a))/Math.max(t,.001)*-.045,-.24,.24),8,t),this.la=e.a,$e.set(St(-e.slope*.25,-.2,.2),e.a,this.lean),n.quaternion.setFromEuler($e),this.gait(n,this.ph,a*(e.burst>0?1.15:1),{arm:1}),s.legL.rotation.y=s.legL.rotation.z=s.legR.rotation.z=0;let f=this.dig,u=Math.sin(this.ph)*St(a/7,0,1);if(s.armR.rotation.set(jt(-.92+u*.08,.72,f),0,jt(-.06,-.2,f)),s.spade.position.set(0,-.43,.02),s.spade.rotation.set(jt(-2.86,.98-.72+Math.sin(this.ph*2)*.05,f),0,jt(-.36,0,f)),o&&a>2&&e.deep<.12&&Math.random()<t*24){let d=e.x-Math.sin(e.a)*.95-Math.cos(e.a)*.24,p=e.z-Math.cos(e.a)*.95+Math.sin(e.a)*.24;this.bit(d,r+.08,p,Math.random()<.5?"#4a2c18":"#6a4526",1,1.8,.085)}a>5&&Math.random()<t*a*.7&&this.puff(e.x,r+.06,e.z,e.deep>.1?"#dff0f2":"#cdb78a",1,.26,.7,.5,.6)}if(e.deep>.15&&a>1&&Math.random()<t*14&&this.bit(e.x,Le+.1,e.z,"#d9eef2",3,2.2,.08),(e.last&&e.heart>.05||e.last&&e.t>.7)&&(s.head.rotation.x+=.16+Math.sin(this.t*7)*.04,s.body.rotation.x+=.1),this.cine&&this.speaks==="pahom"&&this.talk>0&&!this.pose&&!e.horse&&(s.armL.rotation.set(-.55+Math.sin(this.t*9)*.22,0,.3),s.head.rotation.set(Math.sin(this.t*13)*.06,0,Math.sin(this.t*6)*.05)),this.cine&&!e.horse&&!this.shoulder&&s.armR.rotation.set(0,0,-.14),this.pose){let f=this.pose;n.position.set(...f.at),f.lie===2?$e.set(-.12,0,Math.PI/2):$e.set(-Math.PI/2,Math.PI/2*.92,0),n.quaternion.setFromEuler($e),this.gait(n,0,0,{arm:1}),s.armR.rotation.set(-.3,0,-.5),s.armL.rotation.set(f.lie===2?-1.1:-.2,0,f.lie===2?.5:.7),s.head.rotation.set(0,(f.lie===2,0),f.lie===2?-.35+(this.talk>0&&this.speaks==="pahom"?Math.sin(this.t*11)*.05:0):0),s.spade.visible=!1}else if(this.fall>0){let f=ie(0,1,this.fall);n.position.y+=jt(0,.16,f),n.position.x+=Math.sin(e.a)*f*-.2,$e.set(f*1.46,e.a,0),n.quaternion.setFromEuler($e),s.armL.rotation.set(jt(-.3,-2.75,f),0,.15),s.armR.rotation.set(jt(-.3,-2.75,f),0,-.15),s.legL.rotation.x=.1,s.legR.rotation.x=-.08,s.head.rotation.x=-.25*f,s.spade.visible=f<.4}else s.spade.visible=!this.noSpade&&!this.room&&(!this.cine||!!this.shoulder);let l=e.goat,c=this.goat,h=c.userData.p;if(this.meh=Math.max(0,this.meh-t),this.gpose){let f=this.gpose,u=this.gk=xe(this.gk||0,f.eat&&this.meh<=0?1:0,5,t);c.position.set(f.x,this.room?0:this.y(f.x,f.z),f.z),c.rotation.set(0,f.a,0,"YXZ"),h.legs.forEach(d=>{d.rotation.x=0}),h.head.rotation.set(u*1.2+(u>.5?Math.sin(this.t*10)*.08:0)-(this.meh>0?.4+Math.sin(this.t*24)*.05:0),(1-u)*Math.sin(this.t*.9)*.18,0),h.head.position.y=.86-u*.2}else if(e.horse){c.position.set(0,1.42,-.6).applyQuaternion(this.horse.quaternion).add(this.horse.position);let f=l.mode==="home"?Math.atan2(e.p.home.x-e.x,e.p.home.z-e.z)-e.a:Math.PI/2;this.gturn=Te((this.gturn??f)+Te(f-(this.gturn??f))*(1-Math.exp(-5*t))),$e.setFromQuaternion(this.horse.quaternion),c.rotation.set($e.x,$e.y+this.gturn,$e.z,"YXZ"),h.legs.forEach(u=>{u.rotation.x=0}),h.head.rotation.set(-.1+Math.sin(this.t*1.7)*.06-(this.meh>0?.3:0),Math.sin(this.t*.7)*.4,0)}else{let f=St(l.v/6,0,1.2);this.gph+=l.v>.3?(4+l.v*1.7)*t:0,c.position.set(l.x,Math.max(this.y(l.x,l.z),Le-.42)+Math.abs(Math.sin(this.gph))*.17*f,l.z),c.rotation.set(Math.sin(this.gph*2)*.09*f,l.a,0,"YXZ"),[0,3.4,2.7,.4].forEach((d,p)=>{h.legs[p].rotation.x=Math.sin(this.gph+d)*.95*f});let u=l.v<.3&&this.meh<=0&&l.mode==="follow"&&!this.cine?ie(-.2,.5,Math.sin(this.t*.55)):0;h.head.rotation.set(u*1.25+(u>.5?Math.sin(this.t*11)*.07:0)-(this.meh>0?.45+Math.sin(this.t*24)*.05:0),u?0:Math.sin(this.t*.9)*.3,0),h.head.position.y=.86-u*.2}}crowd(t,e){let n={sheep:0,cow:0,horse:0},s=e.x,r=e.z;for(let o of e.animals){let l=this.herd[o.type],c=n[o.type]++;if(c>=l.instanceMatrix.count)continue;let h=St(o.v/4,0,1),f=this.y(o.x,o.z);l.setMatrixAt(c,Sr.compose(In.set(o.x,f+Math.abs(Math.sin(o.ph*2.2))*.16*h,o.z),br.setFromEuler($e.set(Math.sin(o.ph*2.2)*.1*h+(o.v<.1&&Math.sin(this.t*.4+o.id*20)>.1?.12:0),o.a,0)),ls.setScalar(o.type==="sheep"?1.15:1.1)))}for(let o in n)this.herd[o].count=Math.min(n[o],this.herd[o].instanceMatrix.count),this.herd[o].instanceMatrix.needsUpdate=!0;let a=e.rival;if(a&&this.rival){let o=this.rival;if(o.position.set(a.x,this.y(a.x,a.z),a.z),o.rotation.y=a.a,this.rph=(this.rph||0)+(a.v>.3?(3+a.v*1.5)*t:0),this.gait(o,this.rph,a.v),a.lost&&a.v<.5){let l=o.userData.p;l.armL.rotation.x=-2.6+Math.sin(this.t*18)*.4,l.armR.rotation.x=-2.6-Math.sin(this.t*18)*.4}if(a.out&&!a.lost&&a.v>2){Math.random()<t*14&&this.bit(a.x,this.y(a.x,a.z)+.1,a.z,"#6a4526",1,1.8,.085);let l=a.path.length/2/15|0;l>this.reds.count&&l<240&&(this.reds.setMatrixAt(this.reds.count++,Sr.compose(In.set(a.x,this.y(a.x,a.z)-.05,a.z),br.setFromEuler($e.set(0,a.a,.06)),ls.setScalar(1))),this.reds.instanceMatrix.needsUpdate=!0)}a.out||(this.reds.count=0)}for(let{q:o,f:l,home:c}of this.folk){let h=o.userData.p,f=c?.got,u=Math.hypot(o.position.x-s,o.position.z-r);if(u>130)continue;let d=ie(46,12,u);f?(h.armL.rotation.set(-1.25,0,-.75),h.armR.rotation.set(-1.25,0,.75),h.head.rotation.set(.08,Math.sin(this.t*3)*.28,0)):(h.armL.rotation.set(-.1,0,.12),h.armR.rotation.set(-.2-d*2.5,0,-.2+Math.sin(this.t*9)*.35*d),h.head.rotation.set(0,0,0)),o.rotation.y+=Te(jt(l.a,Math.atan2(s-o.position.x,r-o.position.z),d)-o.rotation.y)*Math.min(1,t*3),h.body.position.y=Math.abs(Math.sin(this.t*5))*.03*d}if(this.p.cap&&this.camp)for(let{q:o,n:l,i:c}of this.camp){let h=o.userData.p,f=e.out&&e.t>.8?ie(320,200,Math.hypot(e.x-this.p.home.x,e.z)):0;if(l==="chief"){let u=this.speaks==="chief"&&this.talk>0?1:0;u&&(o.position.y+=0);let d=this.laugh||0;h.armL.rotation.set(-.7-d*.2,0,-.55),h.armR.rotation.set(-.7-d*.2,0,.55),h.head.rotation.set(-d*.35+Math.sin(this.t*17)*.09*d+Math.sin(this.t*13)*.07*u,0,0),u&&h.armR.rotation.set(-1+Math.sin(this.t*10)*.25,0,-.3),h.body.position.y=Math.abs(Math.sin(this.t*13))*.04*d}else h.armR.rotation.set(-.2-f*2.6,0,-.2+Math.sin(this.t*10+c)*.4*f),h.armL.rotation.set(-.2-f*2.4,0,.2-Math.sin(this.t*10+c)*.4*f),o.position.y=this.y(o.position.x,o.position.z)+Math.abs(Math.sin(this.t*7+c))*.16*f}for(let o of this.actors)this.act(o,t)}act(t,e){let n=t.q.userData.p;if(t.stick){if(!t.eyes){t.eyes=new ye;for(let o of[-1,1]){let l=new ne(new Oi(.036,10,8),new ys({color:new Rt(3.4,2.3,.15),fog:!1}));l.position.set(o*.098,.285,.243),l.scale.z=.6,t.eyes.add(l)}n.head.add(t.eyes)}t.eyes.visible=!!t.glow||(t.laugh||0)>.1}let s=this.speaks===t.n&&this.talk>0;if(t.goat)return;if(t.k=xe(t.k||0,s?1:0,10,e),t.go){let o=Math.hypot(t.go[0]-t.q.position.x,t.go[1]-t.q.position.z);if(o>.1){let l=Math.min(o,t.sp*e);t.q.position.x+=(t.go[0]-t.q.position.x)/o*l,t.q.position.z+=(t.go[1]-t.q.position.z)/o*l,this.room||(t.q.position.y=this.y(t.q.position.x,t.q.position.z)),t.q.rotation.y+=Te(Math.atan2(t.go[0]-t.q.position.x,t.go[1]-t.q.position.z)-t.q.rotation.y)*Math.min(1,e*7),t.ph=(t.ph||0)+e*(2+t.sp*2)}else t.go=null}let r=t.go?Math.sin(t.ph):0;t.stick?(n.armR.rotation.set(-.62+r*.1,0,-.1),t.stick.rotation.x=.62-r*.1):n.armR.rotation.set(-.15-t.k*.75+Math.sin(this.t*11)*.22*t.k+r*.4,0,-.14-t.k*.25),n.armL.rotation.set(-.15-t.k*.4+Math.sin(this.t*9+2)*.2*t.k-r*.4,0,.14+t.k*.2);let a=t.laugh||0;n.head.rotation.set(Math.sin(this.t*13)*.07*t.k-a*.3+Math.sin(this.t*19)*.08*a,t.look||0,Math.sin(this.t*6)*.05*t.k),n.body.position.y=Math.abs(r)*.04+Math.abs(Math.sin(this.t*13))*.035*a,n.head.position.y=1.1+n.body.position.y,n.legL&&!t.lie&&(n.legL.rotation.x=r*.5,n.legR.rotation.x=-r*.5)}put(t,e,n,s,r,a={}){let o=xa[e]();o.position.set(n,a.y??this.y(n,s),s),o.rotation.y=r,this.scene.add(o);let l={n:t,q:o,...a};if(e==="chief"&&!a.bare){let c=new ne(Eh(),gn);o.userData.p.head.add(c),l.fox=c}return["passer","dealer","other"].includes(e)&&(l.stick=new ne(hd(),gn),l.stick.geometry.translate(0,-.98,0),l.stick.position.set(0,-.43,.04),l.stick.castShadow=!0,o.userData.p.armR.add(l.stick)),this.actors.push(l),l}clearCast(){for(let t of this.actors)this.scene.remove(t.q),t.q.traverse(e=>e.geometry?.dispose());this.actors=[],this.speaks=null}things(t){for(let e of this.sails||[])e.rotation.z+=t*.55;for(let e=this.moving.length;e--;){let n=this.moving[e];if(n.t+=t,n.t>0){let s=Math.min(1,n.t/.26);this.plant(n,s<1?1+(Math.sin(s*9)*.5-.9)*(1-s)**1.5:1),n.t-t<=0&&Math.random()<.5&&this.puff(n.x,n.y+.1,n.z,"#b99a68",1,.4,.8,.45,.6),s>=1&&this.moving.splice(e,1),this.fence.instanceMatrix.needsUpdate=!0}}for(let e=(this.pop||[]).length;e--;){let n=this.pop[e];n.k+=t,n.k>0&&(this.seat(n.t,n.k<.7?1+Math.sin(n.k*22)*.28*(1-n.k/.7):1),n.k-t<=0&&this.bit(n.t.x,this.y(n.t.x,n.t.z)+1.4,n.t.z,"#ffd75a",9,4,.12),n.k>.7&&this.pop.splice(e,1))}for(let e of this.flying){if(e.done)continue;e.v.y-=14*t,e.q.position.addScaledVector(e.v,t),e.q.rotation.x+=e.w.x*t,e.q.rotation.z+=e.w.z*t;let n=this.y(e.q.position.x,e.q.position.z)+e.h;e.q.position.y<n&&(e.q.position.y=n,Math.abs(e.v.y)<2.4?(e.done=!0,e.q.rotation.set(1.4,e.q.rotation.y,.2)):(e.v.multiplyScalar(.45),e.v.y*=-.8,e.w.multiplyScalar(.5),this.puff(e.q.position.x,n,e.q.position.z,"#cdb78a",5,.4,1.4)))}this.flock(t)}birds(){let t=new we;t.setAttribute("position",new Me(new Float32Array(252),3)),this.bm=new ne(t,new ys({color:"#2a2630",side:Sn})),this.bm.frustumCulled=!1,this.scene.add(this.bm),this.bd=Array.from({length:14},(e,n)=>({o:Math.random()*9,x:(n%7-3)*2.4+Math.random(),z:Math.abs(n%7-3)*2+(n>6?8:0),y:Math.random()*2})),this.bc={a:.6,r:90}}flock(t){let e=this.S,n=this.bm.geometry.attributes.position.array,s=this.bc;s.a+=t*.1;let r=e.x+Math.sin(s.a)*s.r,a=e.z+Math.cos(s.a)*s.r,o=this.cy+24+Math.sin(this.t*.2)*5,l=s.a+Math.PI/2,c=Math.sin(l),h=Math.cos(l);this.bd.forEach((f,u)=>{let d=Math.sin(this.t*7+f.o)*.55,p=(m,g,v)=>{let T=f.x+m,w=-f.z+v;return[r+T*h+w*c,o+f.y+g,a-T*c+w*h]},_=[p(0,0,.5),p(-1.1,d,-.1),p(0,0,-.25),p(0,0,.5),p(1.1,d,-.1),p(0,0,-.25)];for(let m=0;m<6;m++)n.set(_[m],u*18+m*3)}),this.bm.geometry.attributes.position.needsUpdate=!0,this.bm.visible=!this.room&&this.m.stars<.5&&!this.cine}fly(t){let{array:e}=this.dp,{array:n}=this.dc,{array:s}=this.ds,r=St(this.m.sunp*.28+this.m.amb*.3,.16,1.1);this.puffs.forEach((a,o)=>{if(a.l>0){a.l-=t,a.v.y-=a.g*t*(a.f?-.3:1),a.f&&a.v.multiplyScalar(1-t*1.6),a.p.addScaledVector(a.v,t);let l=St(a.l/a.L,0,1);e[o*3]=a.p.x,e[o*3+1]=a.p.y,e[o*3+2]=a.p.z,n[o*4]=a.c.r*r,n[o*4+1]=a.c.g*r,n[o*4+2]=a.c.b*r,n[o*4+3]=a.a*(a.f?l:Math.min(1,l*3)),s[o]=a.s*(a.f?2.2-l:1)}else s[o]=0}),this.dp.needsUpdate=this.dc.needsUpdate=this.ds.needsUpdate=!0}sunbox(t,e,n,s){let r=2*s/2048*6,a=this.sun.shadow.camera;In.set(Math.round(t/r)*r,e,Math.round(n/r)*r),this.sun.target.position.copy(In);let o=this.m.dir;this.sun.position.copy(In).addScaledVector(ls.set(o.x,Math.max(o.y,.1),o.z).normalize(),110),a.right!==s&&(a.left=a.bottom=-s,a.right=a.top=s,a.near=1,a.far=260,a.updateProjectionMatrix()),ls.setScalar(1)}camera(t,e){let n=this.cam,s=n.aspect<1,r=P=>{(Math.abs(P-n.fov)>.04||n.aspect!==this.ca)&&(n.fov=P,this.ca=n.aspect,n.updateProjectionMatrix())};this.kick=Math.max(0,this.kick-t*2.4),this.talk=Math.max(0,this.talk-t);let a=this.cine?.(this.t,t);if(a){let P=a,U=this.snap?1:1-Math.exp(-(P.k??2.4)*t);n.position.lerp(P.p,U),(this.aim||=Pn()).lerp(P.l,U),this.fov=this.snap?P.f??42:xe(this.fov,P.f??42,3,t),r(this.fov+(s?13:0)),n.lookAt(this.aim),this.snap=!1,this.focus=this.focus||Pn(),this.focus.copy(P.l).lerp(P.p,-.25),this.sunbox(P.l.x,P.l.y,P.l.z,P.s??22),this.yaw=e.a,this.up=0;return}this.focus=null;let o=Te(e.a-this.yaw),l=St(e.v/5,0,1),c=St(o,-1.1,1.1)*(e.horse?1.6:1.4)*l;Math.abs(o)>2.45&&(c*=.3),this.yaw=this.snap?e.a:Te(this.yaw+c*t);let h=this.y(e.x,e.z);this.cy=this.snap?h:xe(this.cy,h,6,t),this.up=this.snap?0:xe(this.up,e.out?ie(50,420,e.len):0,.9,t),this.fov=xe(this.fov,54+e.v*.75+(e.burst>0?9:0)+(s?12:0),3,t),r(Math.min(88,this.fov));let f=(e.horse?8.4:5.9)+this.up*4.6+e.v*.1+(s?1.6:0),u=(e.horse?4.5:3.25)+this.up*3.4+(s?1.1:0),d=Math.sin(this.yaw),p=Math.cos(this.yaw),_=e.x-d*f,m=e.z-p*f,g=St((this.y(e.x+d*15,e.z+p*15)-h)*.42,0,2.6);this.rise=this.snap?g:xe(this.rise||0,g,2.2,t);let v=0;for(let P of this.p.things){let U=P.type==="house"?5.4:P.type==="mill"?5:P.type==="oak"?3.6*P.s:P.type==="birch"||P.type==="apple"?1.9*P.s:0;if(!U)continue;let W=P.x-e.x,k=P.z-e.z;if(Math.abs(W)>22||Math.abs(k)>22)continue;let G=St(-(W*d+k*p)/f,.3,1.15),Z=Math.hypot(e.x-d*f*G-P.x,e.z-p*f*G-P.z);v=Math.max(v,ie(U+1.8,U*.6,Z)*(U>4?4.4:2.7))}this.lift=this.snap?0:xe(this.lift,v,4,t);let T=Math.max(this.cy+u+this.lift,this.y(_,m)+1.4),w=this.kick*.35,C=_+(Math.random()-.5)*w,S=T+(Math.random()-.5)*w,x=m+(Math.random()-.5)*w,b=this.snap?1:1-Math.exp(-15*t),I=this.base||=Pn(),R=this.eye||=Pn();I.lerp(In.set(C,S,x),b),R.lerp(In.set(e.x+d*(2.4+e.v*.24),this.cy+1.25+this.lift*.3+this.rise,e.z+p*(2.4+e.v*.24)),this.snap?1:1-Math.exp(-14*t)),this.snap=!1;let D=0,O=this.over;if(this.above=0,O&&(O.t+=t,D=ie(0,.42,O.t)*ie(O.T,O.T-.5,O.t),O.t>O.T&&(this.over=null)),this.above=ie(.25,.8,D),D>0){let P=O.r*(s?1.7:1.15)+8,U=In.set(O.x-d*P*.78,this.cy+P*1.05,O.z-p*P*.78);n.position.copy(I).lerp(U,D),(this.aim||=Pn()).copy(R).lerp(In.set(O.x,this.y(O.x,O.z),O.z),D),this.focus=Pn(jt(e.x,O.x,D),0,jt(e.z,O.z,D))}else n.position.copy(I),(this.aim||=Pn()).copy(R);n.lookAt(this.aim),this.sunbox(e.x+d*9*(1-D)+(O?(O.x-e.x)*D:0),this.cy,e.z+p*9*(1-D)+(O?(O.z-e.z)*D:0),D>.3?Math.min(90,Math.max(34,O.r*1.3)):34)}draw(){let t=this.r,e=this.m;this.sky.position.copy(this.cam.position),t.info.reset(),t.setRenderTarget(this.rt),t.render(this.scene,this.cam);let n=In.copy(this.cam.position).addScaledVector(e.dir,1e3).project(this.cam),s=n.z<1&&!this.room?ie(1.7,.75,Math.max(Math.abs(n.x),Math.abs(n.y))):0;this.ray.uniforms.at.value.set(n.x*.5+.5,n.y*.5+.5),this.ray.uniforms.amt.value=s*(e.moon?0:.3+ie(.7,.95,this.when??this.S.t)*.85+ie(.2,0,this.when??this.S.t)*.4),this.quad.material=this.ray,t.setRenderTarget(this.gl),t.render(this.ps,this.pc),this.quad.material=this.post,t.setRenderTarget(null),t.render(this.ps,this.pc)}};var Ut,Ps,Hl,Ls,Ds=!1,Gi={},Dh={},zd=1.5,xn={get on(){return!!Ut},get muted(){return Ds},get time(){return Ut?.currentTime||0},open(){if(Ut){Ut.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ut=new i;let t=Ut.createDynamicsCompressor(),e=Ut.createDynamicsCompressor(),n=Ut.createGain(),s=Ut.createWaveShaper();t.threshold.value=-22,t.ratio.value=2.6,t.attack.value=.005,t.release.value=.18,e.threshold.value=-5,e.ratio.value=20,e.attack.value=.001,e.release.value=.06,n.gain.value=.85;let r=new Float32Array(1025);for(let p=0;p<1025;p++)r[p]=Math.tanh(1.25*(p/512-1))/Math.tanh(1.25)*.93;s.curve=r,Ps=Ut.createGain(),Ps.gain.value=Ds?0:zd,Ps.connect(t),t.connect(e),e.connect(n),n.connect(s),s.connect(Ut.destination);let a=Ut.sampleRate*2;Ls=Ut.createBuffer(1,a,Ut.sampleRate);let o=Ls.getChannelData(0);for(let p=0;p<a;p++)o[p]=Math.random()*2-1;let l=Ut.sampleRate*1.2|0,c=Ut.createBuffer(2,l,Ut.sampleRate);for(let p=0;p<2;p++){let _=c.getChannelData(p);for(let m=0;m<l;m++)_[m]=(Math.random()*2-1)*(1-m/l)**5}let h=Ut.createConvolver();h.buffer=c,Hl=Ut.createGain(),Hl.gain.value=.2,Hl.connect(h),h.connect(Ps);let f=Ut.createBuffer(1,a,Ut.sampleRate),u=f.getChannelData(0);for(let p=0;p<a;p++){let _=p/Ut.sampleRate,m=Math.max(0,Math.sin(_*Math.PI*2*2.5))**3*(Math.sin(_*Math.PI*2*31)>0?1:0);u[p]=(Math.random()*2-1)*m}let d=(p,_,m,g)=>{let v=Ut.createBufferSource(),T=Ut.createBiquadFilter(),w=Ut.createGain();return v.buffer=p,v.loop=!0,T.type=_,T.frequency.value=m,T.Q.value=g,w.gain.value=0,v.connect(T),T.connect(w),w.connect(Ps),v.start(0,Math.random()),{s:v,k:T,g:w}};Gi={wind:d(Ls,"bandpass",380,.7),grass:d(Ls,"highpass",3200,.4),scrape:d(Ls,"bandpass",900,.9),night:d(f,"bandpass",4300,9),fire:d(Ls,"lowpass",260,.5)}},sleep(){Ut?.suspend()},wake(){Ut?.resume()},toggle(){return Ds=!Ds,Ut&&Ps.gain.setTargetAtTime(Ds?0:zd,Ut.currentTime,.02),Ds},bed(i){if(!Ut)return;let t=Ut.currentTime,e=(s,r,a=.1)=>s.g.gain.setTargetAtTime(r,t,a),n=Math.min(1,i.v/13);e(Gi.wind,i.in?.012:.045+n*.05+(i.high||0)*.11,.3),Gi.wind.k.frequency.setTargetAtTime(300+n*420+Math.sin(t*.7)*70,t,.3),e(Gi.grass,i.in?0:n*(i.wheat?.11:.055)*(i.wet?.3:1)),Gi.grass.k.frequency.setTargetAtTime(i.wheat?2300:3400,t,.1),e(Gi.scrape,i.dig?.03+n*.06:0,.06),Gi.scrape.k.frequency.setTargetAtTime(620+n*500+Math.sin(t*13)*160,t,.03),e(Gi.night,i.night*.5,.5),e(Gi.fire,i.in?.16:0,.4)}},pe=(i,t,e,n,s)=>{let r=Ut.createGain();if(r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),i+e),r.gain.exponentialRampToValueAtTime(1e-4,i+e+n),r.connect(Ps),s){let a=Ut.createGain();a.gain.value=s,r.connect(a),a.connect(Hl)}return r},Ee=(i,t,e,n,s,r,a)=>{let o=Ut.createBufferSource(),l=Ut.createBiquadFilter();o.buffer=Ls,l.type=e,l.frequency.setValueAtTime(n,i),a&&l.frequency.exponentialRampToValueAtTime(a,i+t),l.Q.value=s,o.connect(l),l.connect(r),o.start(i,Math.random()*1.6),o.stop(i+t+.02)},Zn=(i,t,e,n,s,r)=>{let a=Ut.createOscillator();a.frequency.setValueAtTime(t,i),a.frequency.exponentialRampToValueAtTime(e,i+n),a.connect(pe(i,s,.002,n,r)),a.start(i),a.stop(i+n+.03)},Lh=(i,t,e,n=.05,s=.15)=>{let r=Ut.createOscillator(),a=Ut.createBiquadFilter();r.type="square",r.frequency.value=t,a.type="bandpass",a.frequency.value=t*1.9,a.Q.value=3,r.connect(a),a.connect(pe(i,e,.001,n,s)),r.start(i),r.stop(i+n+.02),Ee(i,.018,"bandpass",t*4,1,pe(i,e*.7,.001,.016))},Is=(i,t,e,n,s,r,a,o={})=>{let l=Ut.createOscillator(),c=pe(i,s,o.a||.015,n,o.wet??.12);if(l.type="sawtooth",l.frequency.setValueAtTime(t,i),l.frequency.linearRampToValueAtTime(e,i+n),o.trem){let h=Ut.createOscillator(),f=Ut.createGain();h.frequency.value=o.trem,f.gain.value=t*(o.dep||.08),h.connect(f),f.connect(l.frequency),h.start(i),h.stop(i+n+.1);let u=Ut.createOscillator(),d=Ut.createGain(),p=Ut.createGain();u.frequency.value=o.trem,d.gain.value=.45,p.gain.value=.6,u.connect(d),d.connect(p.gain),u.start(i),u.stop(i+n+.1),p.connect(c),c.in=p}for(let[h,f,u]of[[r,6,1],[a,9,.55],[r*.4,1,.12]]){let d=Ut.createBiquadFilter(),p=Ut.createGain();d.type="bandpass",d.frequency.value=h,d.Q.value=f,p.gain.value=u,l.connect(d),d.connect(p),p.connect(c.in||c)}l.start(i),l.stop(i+n+.12),o.air&&Ee(i,n,"bandpass",a,1.5,pe(i,s*o.air,.02,n))},kd=[[730,1190],[530,1840],[390,1990],[570,840],[440,1020],[640,1190]],r1={pahom:[118,1],marfa:[215,1.14],sister:[245,1.18],lady:[188,1.1],semyon:[146,1.04],darya:[228,1.16],widow:[205,1.12],smith:[92,.94],ferryman:[104,.96],innkeeper:[100,.92],passer:[84,.9],dealer:[86,.9],chief:[96,.93],other:[72,.86],man1:[130,1],man2:[122,1],man3:[140,1.02]},Ae=(i,t)=>{if(!Ut||Ds||Ut.state!=="running")return 0;let e=Ut.currentTime;return e-(Dh[i]??-1)<t?0:(Dh[i]=e,e+.001)},Xt={step(i){let t=Ae("step",.07);if(t){if(i==="water"){Ee(t,.1,"bandpass",900+Math.random()*500,.8,pe(t,.3,.004,.09,.1),400);return}Ee(t,.05,"lowpass",520+Math.random()*300,.6,pe(t,.3,.002,.045)),Ee(t+.012,.07,"highpass",3e3+Math.random()*1500,.5,pe(t+.012,.06,.008,.055))}},hoof(){let i=Ae("hoof",.055);i&&(Zn(i,130+Math.random()*40,62,.06,.14),Ee(i,.03,"lowpass",900,.6,pe(i,.1,.001,.028)))},leave(){let i=Ae("leave",.2);i&&(Ee(i,.1,"bandpass",1400,.8,pe(i,.5,.003,.09,.1),700),Zn(i,150,70,.08,.35),Ee(i+.1,.16,"lowpass",900,.5,pe(i+.1,.3,.02,.13)))},fence(i,t){let e=Ae("fence",.1);if(!e)return;let n=Math.min(70,i),s=Math.min(.012,1/Math.max(1,i))*i/Math.max(1,n);for(let r=0;r<n;r++)Lh(e+r*s,330+r%5*26+Math.random()*50,.1+.16*(1-r/n*.5),.035,.1);Zn(e,110,42,.24,.75,.3),Ee(e+.04,t+.5,"bandpass",700,.5,pe(e+.04,.42+Math.min(.3,i*.002),t*.45,t*.7+.3,.3),4200),Zn(e+t*.8,90,38,.3,.55,.3)},tick(){let i=Ae("tick",.028);i&&Ee(i,.012,"highpass",4200,.6,pe(i,.1,.001,.011))},coin(i=0){let t=Ae("coin",.03);if(t){for(let e of[2700,4100,5650]){let n=Ut.createOscillator();n.type="triangle",n.frequency.value=e*(.97+Math.random()*.06),n.connect(pe(t,.035,.001,.07+Math.random()*.05,.3)),n.start(t),n.stop(t+.16)}Ee(t,.012,"highpass",5e3,.7,pe(t,.09,.001,.011))}},buy(){let i=Ae("buy",.2);if(i){for(let t=0;t<5;t++)setTimeout(()=>Xt.coin(),t*42);Ee(i+.2,.2,"bandpass",1500,.7,pe(i+.2,.3,.02,.17)),Zn(i+.24,170,80,.1,.4)}},no(){let i=Ae("no",.2);i&&(Lh(i,150,.4,.09),Lh(i+.11,130,.35,.1))},meh(i=1){let t=Ae("meh",.5);t&&Is(t,372,300,.5*i,.5,690,1720,{trem:13,dep:.07,a:.03,wet:.35,air:.12})},baa(){let i=Ae("baa",1.4);i&&Is(i,300,250,.55,.16,610,1500,{trem:9,dep:.09,a:.05,wet:.5})},moo(){let i=Ae("moo",2.4);i&&Is(i,118,98,1.1,.26,340,720,{a:.2,wet:.5})},neigh(){let i=Ae("neigh",2);i&&Is(i,900,420,.8,.16,1300,2500,{trem:17,dep:.12,a:.04,wet:.5,air:.4})},bird(){let i=Ae("bird",.5);if(!i)return;let t=2+Math.random()*4|0,e=2600+Math.random()*1900;for(let n=0;n<t;n++){let s=Ut.createOscillator(),r=i+n*(.09+Math.random()*.05);s.frequency.setValueAtTime(e*(1+Math.random()*.2),r),s.frequency.exponentialRampToValueAtTime(e*(.7+Math.random()*.5),r+.055),s.connect(pe(r,.022,.01,.05,.8)),s.start(r),s.stop(r+.08)}},splash(){let i=Ae("splash",.3);i&&Ee(i,.3,"bandpass",1300,.5,pe(i,.45,.01,.27,.3),420)},bump(){let i=Ae("bump",.2);i&&(Zn(i,190,70,.12,.8),Ee(i,.1,"lowpass",1100,.6,pe(i,.5,.001,.09)))},cut(){let i=Ae("cut",.3);i&&(Ee(i,.09,"highpass",2400,.8,pe(i,.5,.001,.08)),Zn(i,210,60,.22,.8,.3),Ee(i+.08,.3,"bandpass",700,.7,pe(i+.08,.4,.01,.28),260))},toss(i){let t=Ae("toss",.1);t&&(Ee(t,.26,"bandpass",600,.8,pe(t,.5,.03,.22),2200),i==="flask"?Ee(t+.55,.2,"bandpass",2600,2,pe(t+.55,.4,.001,.16)):Zn(t+.6,120,50,.12,.5))},beat(i=1){let t=Ae("beat",.16);t&&(Zn(t,74,38,.13,.9*i),Zn(t+.17,62,32,.15,.7*i))},gasp(i=1){let t=Ae("gasp",.3);t&&(Ee(t,.24,"bandpass",1500,1.1,pe(t,.22*i,.09,.14)),Ee(t+.3,.3,"bandpass",800,.9,pe(t+.3,.26*i,.05,.24)))},spade(){let i=Ae("spade",.3);i&&(Ee(i,.1,"bandpass",1900,1.4,pe(i,.55,.002,.09,.3)),Zn(i,130,52,.14,.8,.3),Ee(i+.42,.42,"lowpass",1500,.5,pe(i+.42,.5,.03,.36,.3),300))},fall(){let i=Ae("fall",.5);i&&(Zn(i,120,34,.3,1,.3),Ee(i,.4,"lowpass",900,.5,pe(i,.6,.004,.36,.2),200))},laugh(i=1){let t=Ae("laugh",.6);if(t)for(let e=0;e<5;e++){let n=t+e*.17;Is(n,104-e*5,86-e*5,.095,(.62-e*.08)*i,560,1050,{a:.012,wet:.6,air:.5})}},shout(){let i=Ae("shout",.22);if(!i)return;let t=150+Math.random()*120,e=kd[Math.random()*6|0];Is(i,t*1.5,t*1.15,.3,.13,e[0],e[1],{a:.03,wet:1.2,air:.3})},say(i,t){let e=Ae("say",.1);if(!e)return;if(i==="goat"){Dh.meh=-9,Xt.meh();return}let[n,s]=r1[i]||[130,1],r=Math.min(11,2+t/7|0),a=e;for(let o=0;o<r;o++){let l=kd[Math.random()*6|0],c=.055+Math.random()*.05,h=n*(1.08-o/r*.18+(Math.random()-.5)*.14);Is(a,h,h*(.95+Math.random()*.1),c,n<110?1.15:.85,l[0]*s,l[1]*s,{a:.012,wet:.1}),Math.random()<.3&&Ee(a,.025,"highpass",3500,.6,pe(a,.07,.002,.022)),a+=c+.035+(Math.random()<.16?.09:0)}},paper(){let i=Ae("paper",.06);i&&Ee(i,.06,"highpass",2400,.5,pe(i,.13,.004,.05))}};var Nh={pahom:"Pahom",marfa:"Marfa",sister:"Marfa\u2019s sister",goat:"The goat",lady:"The old lady",semyon:"Semyon",darya:"Darya",smith:"The blacksmith",ferryman:"The ferryman",widow:"The widow",innkeeper:"The innkeeper",passer:"A man passing by",dealer:"A trader",chief:"The chief",other:"\u2026",man1:"His men",man2:"His men",man3:"His men",none:""},Uh=[["Monday","One rouble"],["Tuesday","Good neighbours"],["The next spring","Beyond the river"],["Midsummer","The innkeeper"],["The last day","The steppe"]],_n={hut:[["sister","In the city we have theatres. Carriages. Soap."],["marfa","We have a goat."],["goat","Meh."],["pahom","We have everything we need. We\u2019re only short of land."],["pahom","If I had enough land, I wouldn\u2019t be afraid of the Devil himself."],["laugh"]],day1:[["lady","I\u2019m too old for all these fields. One rouble a day."],["pahom","How much land is that?"],["lady","As much as you can walk around before sunset."],["goat","Meh."]],night1:[["marfa","What are you doing out here?"],["pahom","Looking at my grass."],["marfa","It\u2019s the same grass as yesterday."],["pahom","No. Yesterday it was just grass."],["goat","Meh."]],day2:[["semyon","Morning, Pahom! You wouldn\u2019t walk around my cows, would you?"],["pahom","Would I?"],["goat","Meh."]],night2a:[["semyon","You walked around my cows."],["pahom","They were standing in my field."],["semyon","It wasn\u2019t your field yet."]],night2b:[["semyon","Pahom. There\u2019s a fence around my house."],["pahom","It\u2019s a good fence."],["semyon","I\u2019m on the wrong side of it."]],night2:[["marfa","That\u2019s enough now, isn\u2019t it?"],["pahom","Nearly."],["come"],["passer","Good evening. What a nice little field."],["pahom","Little?"],["passer","Beyond the river the wheat grows as tall as a horse. But you\u2019re happy here. Good night."],["laugh"],["marfa","Pahom?"],["pahom","Pack the goat."]],day3:[["pahom","Look at this soil! You could plant a button and get a coat."],["marfa","It\u2019s ten times what we had. Now it\u2019s enough."],["pahom","I\u2019ll just see where it ends."],["goat","Meh."]],night3:[["marfa","There\u2019s a man on the next hill."],["pahom","What\u2019s he doing?"],["marfa","Walking."],["pahom","In a line?"],["marfa","In a circle."]],day4:[["innkeeper","Good morning, neighbour! Lovely land. I\u2019m taking it."],["pahom","Not if I walk around you first."]],night4:[["dealer","Tired? I\u2019ve just come from the steppe. They don\u2019t sell land by the metre there."],["pahom","How do they sell it?"],["dealer","By the day. A thousand roubles, and whatever you walk around is yours."],["pahom","WHATEVER you walk around?"],["dealer","They\u2019re simple people."],["laugh"],["marfa","And where do I wait for you?"],["pahom","At home."],["marfa","You just sold it."]],dream:[["none","That night, somebody was laughing outside the tent."],["none","It was the chief.",0],["none","No. It was the trader.",1],["none","No. It was the man from the road.",2],["none","It was always the same man.",3],["none","Somebody was lying at his feet. No coat. No boots.",4],["none","I bent down to see who it was.",5]],wake:[["pahom","The things a man dreams."]],wake2:[["pahom","I dreamed I was late."]],wake3:[["pahom","I dreamed it again."]],day5:[["chief","Everything you can see is ours. Take what you like."],["pahom","And the price?"],["chief","A thousand roubles a day. Start at my cap. Be back at my cap before the sun goes down."],["pahom","And if I\u2019m late?"],["chief","Then we keep the money."],["pahom","What are those little hills down there?"],["chief","That\u2019s land too. Sold."],["goat","Meh."]],again:[["chief","Be back at my cap before the sun goes down."],["goat","Meh."]],late:[["chief","The sun is down. We keep the money."]],heart:[["chief","He was so close."]],won:[["chief","What a fine fellow! Look how much land he has!"]],still:[["man1","Chief\u2026 he isn\u2019t getting up."]],lived:[["chief","Back already? There\u2019s still light."],["pahom","I know."],["chief","Look how much more there is!"],["pahom","I looked."],["man2","Nobody has ever said that."],["goat","Mm."],["chief","My cap!"]],door:[["marfa","How much is it?"],["pahom","Enough."],["marfa","How much is enough?"],["pahom","You can see the end of it from the door."]]},Fh=["Mine.","And this bit.","It goes well with the other bit.","Now it\u2019s a nice shape.","I only made it round.","It looked lonely without me.","A little air around the house.","One more, and then supper."],Oh={Semyon:["semyon","Pahom? How do I get out?"],Darya:["darya","I only came out to hang the washing."],"the blacksmith":["smith","Did you just put a fence around my house?"],"the ferryman":["ferryman","I\u2019m a ferryman. You\u2019ve fenced me away from the river."],"the widow":["widow","I suppose I live at your place now."],"the innkeeper":["innkeeper","That\u2019s my HOUSE, Pahom!"]},Gd={oak:["pahom","A good tree. It\u2019d be a shame to leave it out."],mill:["pahom","A windmill. Do I need a windmill?"],suns:["pahom","Sunflowers! They all look at me."],horses:["pahom","Horses, and nobody\u2019s holding them."],goathome:["goat","MEH!"],firstgoat:["pahom","He always knows when it\u2019s time to go home."],lost:["pahom","Too dark. The line is gone."],cut1:["innkeeper","Oops. Was that your line?"],cut2:["innkeeper","My LINE!"],his:["innkeeper","And this bit!"],took:["innkeeper","Yours was nicer than mine, so I took it."],small:["chief","That\u2019s a garden! You have all day."],hills:["pahom","Funny little hills. Each one has a spade."],red:["pahom","Look at that red."],appletree:["pahom","One apple tree. A man needs an apple tree."],spade:["pahom","Somebody left a good spade here."],flax:["pahom","It\u2019s damp here. Flax loves that. It\u2019d be a shame to leave it out."],birches:["pahom","Firewood for a hundred years."],suns2:["pahom","The further I go, the better it gets."],orchard:["pahom","An orchard. Nobody even planted it."],end:["pahom","I can\u2019t see the hill any more."],leavegoat:["pahom","Go home, then. I\u2019m not finished."],noon:["pahom","It\u2019s hot. Only a little further."],sides:["pahom","I made it too long. I took too much."],coat:["pahom","I\u2019ll buy another coat."],boots:["pahom","I ran better without them."],flask:["pahom","It was empty anyway."],cap:["pahom","What does a man need a cap for?"],fool:["pahom","After all that, they\u2019d call me a fool if I stopped now."],gone:["pahom","The sun\u2019s gone. All for nothing."],shout:["man1","RUN! We can still see it from up here!"]},_a=[["flask","Flask",14,"More breath"],["boots","Boots",22,"You run faster"],["cap","Fur cap",50,"Your breath comes back sooner"],["coat","Good coat",95,"8 more seconds after sunset"]];var bt=i=>document.getElementById(i),Ai=(i,t,e)=>new z(i,t,e),Gh=matchMedia("(prefers-reduced-motion: reduce)").matches,Hi=i=>Math.round(i).toLocaleString("en-US"),Wl=()=>matchMedia("(pointer: coarse)").matches;var Ns,Ue,N,A,Qt="title",Dn=0,va=!1,Zl=0,Us=0,wr=0,Tr=[],ya=16,Xl=0,on={v:1,to:0,k:2},Si=null,Dt,$l=null,Vi=0,Vh=0,Hh=0,Wh=!1,ai=new Set,Vd=0,Hd=0,Wd=0,Sa=[],Xh=0,$h=0,cs=new Set,Os={x:0,z:0,run:!1},vn={stick:null,push:!1},$n={x:0,y:0},Xi=Symbol("stop"),De=i=>{if(i!==Dn)throw Xi},oe=(i,t=Dn)=>new Promise((e,n)=>Tr.push({s:i,ok:()=>t===Dn?e():n(Xi)})),He=async(i,t=.5)=>{let e=Dn;on.to=i,on.k=1/t,await oe(t+.05,e)},a1=i=>(...t)=>i(...t).catch(e=>{if(e!==Xi)throw e}),Ei=null,Ma=()=>{if(Ei){let i=Ei;return Ei=null,i(),!0}return!1};function Jl(i,t,e){e&&bt("place").classList.remove("on");let n=bt("card");n.className=`on ${i}${e?" stay":""}`,bt("who").textContent=Nh[i]??"",bt("words").textContent=t,Qd(i,t)}function Qd(i,t){xn.on&&i!=="none"&&Xt.say(i,t.length),N.speaks=i,N.talk=i==="none"?0:i==="goat"?.6:Math.min(3.4,.5+t.length*.036),i==="goat"&&t!=="Mm."&&(N.meh=1)}var Wi=()=>{bt("card").classList.remove("on","stay"),bt("say").hidden=!0,bt("meh").classList.remove("on"),N.speaks=null};function yn(i){let t=Array.isArray(i)?i:Gd[i];if(!t)return;let e=bt("say");e.hidden=!0,e.offsetWidth,e.className=t[0],e.firstChild.textContent=Nh[t[0]]??"",e.lastChild.textContent=t[1],e.hidden=!1,Qd(t[0],t[1]),Vh=1.7+t[1].length*.05}async function Ln(i,t={}){let e=Dn;for(let n of i){if(n.length===1){Wi(),await t.act?.(n[0]),De(e);continue}t.to?.(n),Jl(n[0],n[1],!0),await new Promise((s,r)=>{Ei=()=>e===Dn?s():r(Xi)}),De(e)}Wi()}var an=i=>{let t=bt("tip");t.dataset.t!==i&&(t.dataset.t=i,i&&(t.innerHTML=i),t.hidden=!i)},jd=(i,t)=>{bt("day").textContent=i,bt("pname").textContent=t;let e=bt("place");e.classList.remove("on"),e.offsetWidth,e.classList.add("on")},Ti=(i,t="")=>{let e=bt("big");e.classList.toggle("on",i!==null),i!==null&&(e.firstChild.innerHTML=`${Hi(i)} m&sup2;`,e.lastChild.textContent=t)};function Xd(){Xt.meh(),N.meh=1;let i=Ai(A.goat.x,N.y(A.goat.x,A.goat.z)+(A.horse?3.1:1.7),A.goat.z).project(N.cam),t=bt("meh");i.z>1||(t.style.transform=`translate(${St((i.x*.5+.5)*Ue.clientWidth,10,Ue.clientWidth-90)}px,${St((-i.y*.5+.5)*Ue.clientHeight,70,Ue.clientHeight-60)}px)`,t.classList.remove("on"),t.offsetWidth,t.classList.add("on"))}function qd(i){let t=bt("feed"),e=document.createElement("li");for(e.textContent=i,t.append(e),Sa.push({d:e,t:4.6});t.children.length>7;)t.firstChild.remove()}var ql=document.createElement("canvas"),ba=document.createElement("canvas"),Bh;function o1(){ql.width=ql.height=512,ql.getContext("2d").putImageData(new ImageData(N.land.map,512,512),0,0),qh()}function qh(){let t=ba.getContext("2d");ba.width!==512&&(ba.width=ba.height=512,Bh=t.createImageData(512,512));let e=Bh.data,n=A.own,s=A.N;for(let r=0,a=0;r<512;r++){let o=(r*s/512|0)*s;for(let l=0;l<512;l++,a+=4){let c=n[o+(l*s/512|0)];c===1?(e[a]=246,e[a+1]=195,e[a+2]=56,e[a+3]=255):c===2?(e[a]=122,e[a+1]=45,e[a+2]=130,e[a+3]=255):e[a+3]=0}}t.putImageData(Bh,0,0)}function l1(){let i=bt("map"),t=i.getContext("2d"),e=320,n=A.W,s=n<500?330:n<1e3?520:760,r=n/2-s/2,a=St(A.x,-r,r),o=St(A.z,-r,r),l=e/s,c=_=>(_-a)*l+e/2,h=_=>(_-o)*l+e/2,f=(a-s/2+n/2)/n*512,u=(o-s/2+n/2)/n*512,d=s/n*512;t.imageSmoothingEnabled=!0,t.drawImage(ql,f,u,d,d,0,0,e,e),t.drawImage(ba,f,u,d,d,0,0,e,e);for(let _ of A.p.things){let m=c(_.x),g=h(_.z);m<0||g<0||m>e||g>e||(_.type==="house"||_.type==="mill"?(t.fillStyle=_.mine?"#c9382b":"#5a3a22",t.fillRect(m-7,g-7,14,14)):/birch|oak|apple/.test(_.type)&&(t.fillStyle="#3f6b22",t.beginPath(),t.arc(m,g,4,0,7),t.fill()))}t.fillStyle="#fffaf0";for(let _ of A.animals)_.mine||(t.beginPath(),t.arc(c(_.x),h(_.z),2.8,0,7),t.fill());A.last&&(t.fillStyle="#d9682a",t.beginPath(),t.arc(c(A.p.home.x),h(0),9,0,7),t.fill());let p=(_,m,g,v)=>{if(_.length){t.lineWidth=6,t.lineJoin=t.lineCap="round",t.strokeStyle=v,t.beginPath(),t.moveTo(c(_[0]),h(_[1]));for(let T=6;T<_.length;T+=6)t.lineTo(c(_[T]),h(_[T+1]));t.lineTo(c(m),h(g)),t.stroke()}};p(A.path,A.x,A.z,"#2a1710"),A.rival&&(p(A.rival.path,A.rival.x,A.rival.z,"#a01f6a"),t.fillStyle="#a01f6a",t.beginPath(),t.arc(c(A.rival.x),h(A.rival.z),9,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=3,t.stroke()),t.save(),t.translate(c(A.x),h(A.z)),t.rotate(-A.a+Math.PI),t.fillStyle="#c9382b",t.strokeStyle="#fbf3df",t.lineWidth=4,t.beginPath(),t.moveTo(0,-15),t.lineTo(11,12),t.lineTo(0,6),t.lineTo(-11,12),t.closePath(),t.stroke(),t.fill(),t.restore()}function tp(i){if(Math.abs(Vi-A.area)>.5){let c=Vi;Vi=Math.abs(A.area-Vi)<2?A.area:xe(Vi,A.area,3.4,i),Math.abs(c-Vi)>1&&Xt.tick()}let t=Hi(A.last?A.out?A.gain<1e3?A.gain:Math.round(A.gain/10)*10:0:Vi),e=bt("m2");e.textContent!==t&&(e.textContent=t);let n=A.last?A.out&&A.gain>900?"if you make it back":"":A.out&&A.gain>20?`+${Hi(A.gain<1e3?A.gain:Math.round(A.gain/10)*10)} m\xB2`:A.lost&&A.out?"No line. Go home.":"";bt("plus").textContent!==n&&(bt("plus").textContent=n);let s=St(A.t,0,1.03),r=Math.PI*(1-s);bt("orb").setAttribute("cx",150+Math.cos(r)*130),bt("orb").setAttribute("cy",74-Math.sin(r)*62);let a=A.out&&!A.last?St(A.need*1.03,0,1):0;bt("need").style.strokeDasharray=`${a*100} 200`,bt("need").style.opacity=a>.004?1:0,bt("hud").classList.toggle("late",A.out&&1-A.t<Math.max(a,.03));let o=bt("breath"),l=A.last?1-ie(.42,.7,A.t):1;if(o.firstChild.style.transform=`scaleX(${St(A.breath,0,1).toFixed(3)})`,o.classList.toggle("dry",A.tired),o.classList.toggle("off",A.breath>.995||l<.06),A.last&&A.out&&l<.1){let c=["coat","boots","flask","cap"].filter(f=>A.items[f]),h=c.join();bt("left").dataset.s!==h&&(bt("left").dataset.s=h,bt("left").innerHTML=c.map(f=>`<span>${_a.find(u=>u[0]===f)[1]}</span>`).join("")),bt("push").textContent=c.length?"THROW":"RUN",bt("push").classList.toggle("long",!!c.length)}else bt("left").dataset.s&&(bt("left").dataset.s="",bt("left").innerHTML="",bt("push").textContent="RUN",bt("push").classList.remove("long"));(Xh=(Xh+1)%2)===0&&l1();for(let c=Sa.length;c--;){let h=Sa[c];h.t-=i,h.t<.6&&h.d.classList.add("off"),h.t<0&&(h.d.remove(),Sa.splice(c,1))}}var wi=(i,t)=>{let e=Dn,n=A;Tr.push({s:i,ok:()=>{e===Dn&&n===A&&t()}})};function c1(){let i=A.ev;A.ev=[];for(let t of i){let e=N.on(t),n=t[0];if(n==="leave")Xt.leave();else if(n==="bump")Xt.bump();else if(n==="close"){let s=t[1];if(Xt.fence(e.n,e.T1),qh(),Dt.log[A.day]=A.area,A.last)continue;Dt.best=Math.max(Dt.best||0,s.gain);let r={};for(let l of s.things)r[l.type]=(r[l.type]||0)+1;for(let l in s.beasts)r[l]=(r[l]||0)+s.beasts[l];let a=0;for(let l in r)wi(.5+a++*.16,()=>{qd(`${r[l]} ${bh[l][r[l]>1?1:0]}`),Xt.coin()});for(let l of s.people)l.who&&(wi(.5+a++*.16,()=>qd(l.who==="Darya"||l.who==="Semyon"?`${l.who}\u2019s house`:`${l.who[0].toUpperCase()}${l.who.slice(1)}\u2019s house`)),Dt.fenced.push(l.who));s.beasts.cow?(Dt.cows=!0,wi(.7,()=>Xt.moo())):s.beasts.sheep?wi(.7,()=>Xt.baa()):s.beasts.horse&&wi(.7,()=>Xt.neigh());let o=s.people.find(l=>Oh[l.who]);wi(N.over?N.over.T*.9:.7,()=>{o?yn(Oh[o.who]):(Hh<1||Math.random()<.6)&&yn(["pahom",Fh[Hh++%Fh.length]]),wi(o?2.6:1.5,Xd)})}else if(n==="goat")Xd(),A.last?wi(1.3,()=>yn("leavegoat")):Dt.goatSeen||(Dt.goatSeen=!0,wi(1.3,()=>yn("firstgoat")));else if(n==="cut")Xt.cut(),t[1]===1?yn("cut1"):(yn("cut2"),e===null&&(Xh=0));else if(n==="his")qh(),t[1].taken>150?(Xt.no(),yn("took")):Math.random()<.5&&yn("his");else if(n==="say")(A.last||!ai.has(t[1]))&&(ai.add(t[1]),yn(t[1]));else if(n==="throw")Xt.toss(t[1]),yn(t[1]);else if(n==="heart")Xt.beat(1),ai.has("fool")||(ai.add("fool"),yn("fool"));else if(n==="night"||n==="late"||n==="final"){let s=$l;$l=null,s?.(t)}}}var Fs=()=>Ue.clientWidth<Ue.clientHeight*.8,h1={dealer:1.42,passer:1.36,other:1.36};function Kl(i){let t=null,e=()=>t,n=(r,a)=>N.room?0:N.y(r,a);N.cine=()=>e();let s=r=>r==="pahom"?N.pose?[N.pose.at[0],N.pose.at[2],1.75]:[A.x,A.z,1.3+(A.horse?1.1:0)]:r==="goat"?N.gpose?[N.gpose.x,N.gpose.z,.85]:A.horse?[A.x-Math.sin(A.a)*.62,A.z-Math.cos(A.a)*.62,2.35]:[A.goat.x,A.goat.z,.85]:(a=>a?[a.q.position.x,a.q.position.z,(h1[r]||1.28)*a.q.scale.y]:null)(N.actors.find(a=>a.n===r)||N.camp&&N.camp.find(a=>a.n===r));return{set(r,a,o=1.6,l=40,c,h=1.75){let f=Ai(...r),u=Ai(...a);Fs()&&!N.room&&f.distanceTo(u)>4.2&&(f.sub(u).multiplyScalar(f.distanceTo(u)>30?1.45:h).add(u),f.y=Math.max(f.y,N.y(f.x,f.z)+1)),t={p:f,l:u,k:o,f:l,s:c}},snap(){N.snap=!0},on(r,a,o=2.9,l=.8,c=5,h=!0){let f=s(r);if(!f)return;if(r==="goat"&&A.horse&&!N.gpose){let g=n(A.x,A.z),v=Math.cos(A.a),T=-Math.sin(A.a);t={p:Ai(f[0]+v*3.1+Math.sin(A.a)*.7,g+2.65,f[1]+T*3.1+Math.cos(A.a)*.7),l:Ai(f[0]+Math.sin(A.a)*.2,g+2.15,f[1]+Math.cos(A.a)*.2),k:c,f:36,s:9},N.snap=!0;return}let u=a?s(a)||a:null,d=n(f[0],f[1]);if(!u){let g=r==="goat"?N.gpose?.a??A.goat.a:A.a;u=[f[0]+Math.sin(g),f[1]+Math.cos(g)]}let p=u[0]-f[0],_=u[1]-f[1];if(a){let g=Math.atan2(p,_)+(l>0?.16:-.16),v=N.actors.find(T=>T.n===r);r==="pahom"?A.horse||(A.a=g):v&&(v.q.rotation.y=g,v.a=g)}let m=Math.hypot(p,_)||1;p/=m,_/=m,t={p:Ai(f[0]+p*o+_*l,d+f[2]+.22,f[1]+_*o-p*l),l:Ai(f[0],d+f[2]-.1,f[1]),k:c,f:38,s:9},h&&(N.snap=!0)}}}var Yd=async(i,t)=>{let e=N.actors.find(n=>n.n===i);e&&(e.laugh=1),Xt.laugh(),await oe(1.5,t),e&&(e.laugh=0)},Ql=()=>{N.shoulder=!1,N.clearCast(),N.cine=null,N.when=null,N.pose=N.gpose=null,N.room&&x1(),bt("hud").hidden=!1};function ep(i){return i<3?Dt.village||=Th():i<5?Dt.beyond||=td(St(Math.sqrt(Dt.log[2]||14e3),78,190)):Dt.steppe=ed()}async function Zd(i,t){A=new _r(ep(i),{day:i,items:Dt.items,horse:i===3||i===4,rival:i===4}),Dt.gift&&(A.gift(...Dt.gift),Dt.gift=null),N.load(A),o1(),Vi=A.area,N.when=.035,N.hold=!1,Qt="scene",bt("hud").hidden=!0,bt("feed").innerHTML="",Sa=[];let e=A.p.start,n=Kl();if(Hh=i===1?0:1+(Math.random()*6|0),Wh=!0,N.clearing=i<5?2.5:0,i===5)await u1(n,t);else{i===1&&(N.put("lady","lady",e.x+3.4,e.z+.5,-1.45),n.set([e.x+1.2,N.y(e.x,e.z)+1.9,e.z+6.2],[e.x+1.5,N.y(e.x,e.z)+1.05,e.z],.5,40),n.snap()),i===2&&(N.put("semyon","semyon",e.x+3.3,e.z-.6,-1.75),n.set([e.x+.6,N.y(e.x,e.z)+1.7,e.z+5.4],[e.x+1.7,N.y(e.x,e.z)+1.1,e.z],.5,40),n.snap()),i===3&&(N.put("marfa","marfa",e.x+.4,e.z+3,3),n.set([e.x+6.5,N.y(e.x,e.z)+2.2,e.z+5.2],[e.x,N.y(e.x,e.z)+1.5,e.z+.9],.4,42),n.snap()),i===4&&(N.put("innkeeper","innkeeper",e.x+5.2,e.z-.8,-1.72),n.set([e.x+1.4,N.y(e.x,e.z)+2.2,e.z+7.4],[e.x+2.4,N.y(e.x,e.z)+1.5,e.z],.5,42),n.snap(),N.rival.visible=!1),He(0,.8).catch(()=>{}),jd(...Uh[i-1]),await oe(2.3,t);let r=!0,a={1:"lady",2:"semyon",3:"marfa",4:"innkeeper"}[i];await Ln(_n["day"+i],{to:o=>{if(r&&i!==4){r=!1,o[0]!=="goat"&&n.on(o[0],o[0]==="pahom"?a:"pahom",i===3&&o[0]==="pahom"?4.2:3,.9);return}r=!1,o[0]==="goat"?n.on("goat",null,1.8,.5):n.on(o[0],o[0]==="pahom"?a:"pahom",A.horse&&o[0]==="pahom"?4.4:3,.9)}}),De(t)}Ql(),N.clearing=0,N.rival&&A.rival&&(N.rival.visible=!0),N.snap=!0,N.yaw=A.a=e.a,A.va=e.a,Qt="play",A.time=0,bt("hud").hidden=!1,Vi=A.area,tp(.01);let s=await new Promise((r,a)=>{$l=o=>t===Dn?r(o):a(Xi)});return De(t),an(""),Dt.log[i]=A.last?0:A.area,s}async function u1(i,t){let e=A.p.home.x,n=N.y(e,0),s=Dt.tries>0;if(!s){Qt="scene",N.when=-.16,N.noSpade=!0;let o=e-44,l=44,c=(d,p)=>N.y(d,p);N.hold=!1,A.goat.x=e+40,A.goat.z=-60,N.dress({});let h=N.put("a","chief",o,l,.5);h.laugh=.8,N.pose={at:[o+1.5,c(o+1.5,l+1.7)+.2,l+1.9],lie:1.05},N.hero.visible=!1,i.set([o-1.5,c(o,l)+2.4,l+13],[o+.4,c(o,l)+1,l],.3,40,14),i.snap(),He(0,1.4).catch(()=>{}),await oe(1.2,t),Xt.laugh(.5);let f=!0;(async()=>{for(;f;)await oe(2.3,t),f&&Xt.laugh(.7)})().catch(()=>{});let u=d=>{let p=N.actors.pop();N.scene.remove(p.q);let _=N.put("a",d,o,l,.5);_.laugh=.9,N.puff(o,c(o,l)+1,l,"#8f86a8",12,.7,1,.8,.6),Xt.laugh(.9)};await Ln(_n.dream,{to:d=>{let p=d[2];p===0&&i.set([o+1.2,c(o,l)+1.75,l+6.4],[o,c(o,l)+1.35,l],.9,34),p===1&&(u("dealer"),i.set([o+1.1,c(o,l)+1.75,l+5.2],[o,c(o,l)+1.4,l],.9,34)),p===2&&(u("passer"),i.set([o+1,c(o,l)+1.7,l+4.2],[o,c(o,l)+1.45,l],.9,33)),p===3&&(u("other"),N.actors.at(-1).glow=1,i.set([o+.8,c(o,l)+1.65,l+3.1],[o,c(o,l)+1.5,l],.8,32)),p===4&&(N.hero.visible=!0,i.set([o+4.5,c(o+4.5,l+2.9)+.62,l+2.9],[o+.1,c(o,l)+.95,l+.5],1,38,6),N.snap=!0),p===5&&i.set([o+.55,c(o,l)+1.75,l+3.5],[o+.1,c(o,l)+.12,l+1.8],.7,30,6)}}),f=!1,De(t),on.v=on.to=1,N.clearCast(),N.pose=null,N.noSpade=!1,N.dress(A.items),await oe(.5,t)}if(!s||Dt.woke){let o=e-38,l=60;N.when=0,N.gpose={x:o,z:l,a:0},A.x=o+.2,A.z=l+3,A.a=Math.PI,N.hero.visible=!1,i.set([o+.1,N.y(o,l)+.95,l+1.55],[o,N.y(o,l)+.93,l],3,46,8),i.snap(),on.v=on.to=0,Jl("goat","MEH!",!0),N.meh=1.4,await new Promise((c,h)=>{Ei=()=>t===Dn?c():h(Xi)}),De(t),N.hero.visible=!0,A.x=o+.3,A.z=l+2.2,i.on("pahom","goat",2.5,.7),await Ln(_n[s?Dt.tries>1?"wake3":"wake2":"wake"]),De(t),await He(1,.5),N.gpose=null,Dt.woke=!1}let r=A.p.start;A.x=r.x,A.z=r.z+.6,A.a=-1.7,A.goat.x=r.x+1,A.goat.z=2.6,A.goat.a=-.6,N.when=.02,i.set([e-7,n+3.4,5.4],[e+14,n-1.4,-3],.25,50,24),i.snap(),He(0,.9).catch(()=>{}),jd(...Uh[4]),await oe(3,t);let a=0;await Ln(_n[s?"again":"day5"],{to:o=>{a++,o[0]==="goat"?i.on("goat",null,1.8,.5):!s&&a===1?i.set([e-4.6,n+2.3,4.2],[e+6,n+.4,-2.4],.5,48,20):!s&&a===6?(i.set([e+22,n+2.5,9],[e+92,1,4],1.4,34,60),N.snap=!0):i.on(o[0],o[0]==="pahom"?"chief":"pahom",2.9,.8)}}),De(t),A.x=r.x,A.z=r.z,A.a=r.a,N.when=null}async function f1(i,t,e){Qt="coast",t[0]==="late"?(yn("lost"),Xt.no(),await oe(2.2,e)):await oe(.5,e),await He(1,.7),Wi(),De(e),bt("hud").hidden=!0,an(""),Qt="scene";let n=A.p.start,s=Kl(),r=(c,h)=>N.y(c,h);N.when=1.12,A.v=0,A.out=!1,A.path=[],N.fn&&N.dug(A),N.over=null;let a=A.horse;A.horse=!1,N.horse.visible=!1,a&&(A.goat.mode="follow"),A.x=n.x+5,A.z=n.z+1,A.a=Math.PI/2,A.goat.x=A.x+1.6,A.goat.z=A.z+1.7,A.goat.a=.4,A.goat.v=0,N.clearing=3.4,N.rival&&(N.rival.visible=!1);let o=A.x,l=A.z;if(i===1&&(N.put("marfa","marfa",o-3.1,l+.3,1.5),s.set([o+3.2,r(o,l)+1.9,l+5.6],[o-.8,r(o,l)+1.15,l],.35,40,14),s.snap(),He(0,1).catch(()=>{}),await oe(1.7,e),await Ln(_n.night1,{to:c=>{c[0]==="marfa"?(A.a=-Math.PI/2+.1,s.on("marfa","pahom",2.8,-.8)):c[0]==="goat"?s.on("goat",null,1.8,.5):(A.a=c[1][0]==="L"?Math.PI/2-.4:-Math.PI/2+.2,c[1][0]==="L"?(s.set([o+3,r(o,l)+1.5,l+1.2],[o,r(o,l)+1.2,l],5,38,9),N.snap=!0):s.on("pahom","marfa",2.7,.8))}})),i===2){A.a=Math.PI/2;let c=Dt.fenced.includes("Semyon"),h=Dt.cows;(c||h)&&(N.put("semyon","semyon",o+3,l-.4,-1.6),s.set([o+1,r(o,l)+1.8,l+5.6],[o+1.4,r(o,l)+1.1,l],.4,40,14),s.snap(),He(0,1).catch(()=>{}),await oe(1.5,e),await Ln(_n[c?"night2b":"night2a"],{to:f=>s.on(f[0],f[0]==="pahom"?"semyon":"pahom",2.8,.8)}),await He(1,.4),N.clearCast()),N.put("marfa","marfa",o-.6,l-2.5,.4),A.a=-Math.PI+.3,s.set([o+4.4,r(o,l)+1.8,l+3.4],[o-.2,r(o,l)+1.1,l-1.1],.4,40,14),s.snap(),He(0,.8).catch(()=>{}),await oe(1.2,e),await Ln(_n.night2,{act:async f=>{if(f==="come"){let u=N.put("passer","passer",o+19,l+2.4,-1.7);u.go=[o+3.6,l+.7],u.sp=3,A.a=Math.PI/2-.2,s.set([o-1.4,r(o,l)+1.75,l+3.1],[o+9,r(o,l)+1.15,l+1],.4,34,18),N.snap=!0,await oe(5.3,e)}else await Yd("passer",e)},to:f=>s.on(f[0],f[0]==="passer"?"pahom":N.actors.some(u=>u.n==="passer")&&f[0]==="pahom"?"passer":f[0]==="marfa"?"pahom":"marfa",2.8,.8)})}if(i===3){N.put("marfa","marfa",o+.6,l-2,1.3),A.a=1.5,s.set([o+5.2,r(o,l)+1.7,l+1],[o,r(o,l)+1.15,l-.9],.4,40,14),s.snap(),He(0,1).catch(()=>{}),await oe(1.4,e);let c=0;await Ln(_n.night3,{to:h=>{c++,c===3||c===5?s.on("marfa",[o+6,l-1.4],2.7,.9):h[0]==="pahom"&&s.on("pahom",[o+6,l+.4],2.7,-.9)}})}if(i===4){A.a=1.5;let c=N.put("dealer","dealer",o+18,l+2,-1.7);c.go=[o+3.4,l+.5],c.sp=3.1,N.put("marfa","marfa",o-1.6,l-2.4,.9),s.set([o-2.6,r(o,l)+1.9,l+2.8],[o+9,r(o,l)+1.2,l+.8],.8,36,18),s.snap(),He(0,1).catch(()=>{}),await oe(4.7,e),await Ln(_n.night4,{act:()=>Yd("dealer",e),to:h=>s.on(h[0],h[0]==="dealer"?"pahom":h[1][0]==="A"&&h[0]==="pahom"?"marfa":h[0]==="pahom"?"dealer":"pahom",2.8,.8)})}De(e),Wi(),await d1(i,e),N.clearing=0,await He(1,.5),Ql()}async function d1(i,t){let e=Math.round(A.area/420),n={},s=e;for(let u of A.p.things)u.got&&ri[u.type]&&(n[u.type]=(n[u.type]||0)+1,s+=ri[u.type]);for(let u of A.animals)u.mine&&(n[u.type]=(n[u.type]||0)+1,s+=ri[u.type]);let r=Object.keys(n).filter(u=>u!=="house").sort((u,d)=>n[d]*ri[d]-n[u]*ri[u]).slice(0,4),a=[[`Wheat from ${Hi(A.area)} m\xB2`,e],...r.map(u=>[`${n[u]} ${bh[u][n[u]>1?1:0]}`,n[u]*ri[u]])],o=s-a.reduce((u,d)=>u+d[1],0);n.house&&a.push([n.house>1?`${n.house} neighbours who can\u2019t get out`:"A neighbour who can\u2019t get out",n.house*ri.house]);let l=s-a.reduce((u,d)=>u+d[1],0);l>0&&a.push(["Everything else",l]),i<4&&(Dt.money+=s),N.when=1.12;let c=bt("book"),h=_a.filter(u=>!Dt.items[u[0]]),f=()=>{c.innerHTML=i===4?`<h2>You sold everything</h2><ul class="rows"><li><span>${Hi(A.area)} m&sup2; of land</span><b>gone</b></li><li><span>The horse</span><b>gone</b></li><li><span>The house</span><b>gone</b></li><li><span>The goat</span><b>nobody wanted him</b></li><li class="sum"><span>It came to exactly</span><b>1,000 roubles</b></li></ul><div class="pair" style="margin-top:18px"><p></p><button type="button" class="big" id="sleep">Go to the steppe</button></div>`:`<h2>${["","Monday night","Tuesday night","The first harvest"][i]}</h2><ul class="rows">${a.map(u=>`<li><span>${u[0]}</span><b>${u[1]}</b></li>`).join("")}</ul><div class="shop">${_a.map(u=>`<button type="button" data-buy="${u[0]}" ${Dt.items[u[0]]?'class="got" disabled':Dt.money<u[2]?"disabled":""}><strong>${u[1]}</strong><b>${Dt.items[u[0]]?"Yours":u[2]}</b><small>${u[3]}</small></button>`).join("")}</div><div class="pair"><p>${Hi(Dt.money)} roubles</p><button type="button" class="big" id="sleep">${i===2?"Move":"Sleep"}</button></div>`};f(),bt("night").hidden=!1,Qt="book",Xt.paper(),a.forEach((u,d)=>setTimeout(()=>Xt.coin(),160+d*110)),await new Promise((u,d)=>{c.onclick=p=>{let _=p.target.closest("button");if(!_||_.disabled)return;if(t!==Dn)return d(Xi);if(_.id==="sleep"){Xt.paper(),c.onclick=null,u();return}let m=_a.find(g=>g[0]===_.dataset.buy);m&&Dt.money>=m[2]&&!Dt.items[m[0]]&&(Dt.money-=m[2],Dt.items[m[0]]=!0,Xt.buy(),N.dress(Dt.items),f())}}),De(t),bt("night").hidden=!0,Qt="scene"}async function p1(i,t){let e=A.p.home.x,n=N.y(e,0),s=Kl();if(Qt="end",A.v=0,bt("hud").hidden=!0,an(""),Wi(),i[0]==="late"){if(i[1]==="heart"){Xt.fall(),N.close=1;let d=0;for(;d<1;)d=Math.min(1,d+.05),N.fall=d,await oe(1/40,t);await oe(.8,t)}return s.on("chief",[e+6,.5],3,.8),await Ln(_n[i[1]==="heart"?"heart":"late"]),De(t),Xt.laugh(.6),await He(1,1.2),Dt.tries++,Dt.woke=!0,N.fall=0,N.close=0,Dt.items={...Dt.had},"again"}let r=i[1],a=A.fresh0;if(N.close=0,r.lived){A.a=-Math.PI/2,A.x=e+2.6,A.z=.5,A.goat.x=e+2.9,A.goat.z=3.1,A.goat.a=-2.2,A.goat.mode="follow",A.goat.v=0;let d=Dt.box,p=d.r*1.1+20;N.when=Math.min(.86,A.t),N.rest=1,N.land.wave(d,A.c,2.4),s.set([e-34,n+p*.85,d.z+6],[jt(e,d.x,.72),0,d.z],1.1,50,90),Ti(0);let _=performance.now();await zh(0,r.area,2.4,"and there was still light",t),await oe(1.6,t),Ti(null),N.rest=0,s.on("chief","pahom",2.9,.8);let m=0;await Ln(_n.lived,{to:v=>{m++,v[0]==="goat"?(N.gpose={x:e+.74,z:.22,a:-1.75,eat:1.18},s.set([e+.1,n+1,3.1],[e+.25,n+.55,.1],.4,36,8),N.snap=!0):v[0]==="man2"?s.on("man2","pahom",3,.8):v[1]==="My cap!"?(N.steal(),A.x=e+1.1,A.z=2.9,A.a=1.9,N.gpose={x:e+2.5,z:.35,a:1.25},s.set([e+5.6,n+1.35,.1],[e+.4,n+.95,.2],.4,38,8),N.snap=!0,N.laugh=.6):s.on(v[0],v[0]==="pahom"?"chief":"pahom",2.8,.8)}}),De(t),await oe(.3,t),await He(1,.8),N.gpose=null,N.laugh=0,N.unsteal();let g=m1();return N.when=.905,N.clearing=3.6,A.x=g.x+5.2,A.z=g.z+.4,A.a=-1.6,A.goat.x=A.x+.9,A.goat.z=A.z+1.9,A.goat.a=-1.3,N.put("marfa","marfa",g.x+2.7,g.z+.1,1.55),s.set([A.x+4.2,N.y(A.x,A.z)+2.2,A.z+4.6],[g.x+2.6,N.y(g.x,g.z)+1.2,g.z],.35,42,16),s.snap(),He(0,1.1).catch(()=>{}),await oe(2.2,t),await Ln(_n.door,{to:v=>{v[1][0]!=="Y"?s.on(v[0],v[0]==="pahom"?"marfa":"pahom",2.8,v[0]==="pahom"?-.8:.8):(A.a=Math.PI/2,A.x=g.x+6.6,A.z=g.z-1.6,A.goat.x=A.x+.5,A.goat.z=A.z+2.5,N.actors.forEach(T=>{T.q.position.set(g.x+5.2,N.y(g.x+5.2,g.z-2.6),g.z-2.6),T.q.rotation.y=1.4,T.x=g.x+5.2,T.z=g.z-2.6,T.a=1.4}),s.set([g.x+.7,N.y(g.x,g.z)+2.55,g.z+1.9],[g.x+24,N.y(g.x+24,g.z)+.35,g.z-2.2],.3,46,60),N.snap=!0)}}),await oe(1.4,t),$d(r),"over"}A.a=-Math.PI/2;let o=0,l=A.x;for(Xt.beat(1),s.set([e+1.2,n+2.1,4.4],[e+1.6,n+.8,0],3,40,10);o<1;)o=Math.min(1,o+1/26),A.x=jt(l,e+1.55,o),A.z=jt(A.z,0,.1),N.fall=o,await oe(1/60,t);Xt.fall(),N.kick=.4,await oe(1.3,t);let c=Dt.box,h=c.r*1.1+22;N.when=.9,N.rest=1,N.land.wave(c,A.c,3),s.set([e-36,n+h*.85,c.z+6],[jt(e,c.x,.74),0,c.z],.8,50,90),Ti(0),await zh(0,r.area,3.2,"",t),await oe(.6,t),Jl("chief",_n.won[0][1],!0),N.laugh=1,await new Promise((d,p)=>{Ei=()=>t===Dn?d():p(Xi)}),De(t),Wi(),N.laugh=0,Ti(null),N.when=1,N.rest=0,N.clearing=3,s.set([e+2.6,n+1.9,4.6],[e-.1,n+.62,-.2],.25,42,12),N.snap=!0,await oe(1.9,t),await Ln(_n.still,{to:()=>{}}),De(t),await oe(.3,t),await He(1,1.4);for(let d=0;d<3;d++)Xt.spade(),await oe(1.25,t);let f=e+88,u=-1;return N.bare(),N.grave(f,u,1),N.when=.05,N.hero.visible=!1,N.fall=0,A.x=f,A.z=u,N.clearing=4,N.gpose={x:f+1.5,z:u+2.1,a:2.6,eat:1},s.set([f+7.6,N.y(f,u)+2.5,u-6.8],Fs()?[f-.6,N.y(f,u)+1.1,u+1.1]:[f-5,N.y(f,u)+1.9,u+6.5],.2,40,14,1.12),s.snap(),await He(0,1.6),await oe(1,t),Ti(r.area),await oe(.9,t),await zh(r.area,2,2.6,"",t),Ti(2,"From his head to his feet."),await oe(2.2,t),N.gpose.eat=0,await oe(.5,t),Jl("goat","Meh.",!0),await new Promise((d,p)=>{Ei=()=>t===Dn?d():p(Xi)}),De(t),Wi(),await oe(.7,t),Ti(null),$d(r),"over"}async function zh(i,t,e,n,s){for(let r=0;r<e;r+=1/30){let a=r/e,o=i<t?jt(i,t,1-(1-a)**3):i*Math.pow(t/i,1-(1-a)**1.6);Ti(o,n),Xt.tick(),await oe(1/30,s)}Ti(t,n),Xt.buy()}function m1(){let i=(n,s)=>A.at(n,s)===1,t=null,e=-1e9;for(let n=A.p.home.x+70;n<A.W/2-40;n+=9)for(let s=-A.W*.38;s<A.W*.38;s+=9){if(!i(n,s)||!i(n-9,s)||!i(n+14,s+5)||!i(n+14,s-9)||!i(n+5,s+12)||N.y(n,s)<-.1||A.p.things.some(o=>Math.hypot(o.x-n,o.z-s)<15&&!["poppy","sun","flax","blossom"].includes(o.type)))continue;let r=14;for(;r<200&&i(n+r,s-r*.12);)r+=3;let a=-Math.abs(r-46)-Math.abs(N.y(n+r*.5,s)-N.y(n,s))*6;a>e&&(e=a,t={x:n,z:s,e:r})}return t||={x:A.p.home.x+40,z:0,e:40},N.house(t.x,t.z),t}function $d(i){let t=Dt.log,e=["","Monday","Tuesday","Beyond the river","The innkeeper"],n=[1,2,3,4].filter(s=>t[s]).map(s=>`<li><span>${e[s]}</span><b>${Hi(t[s])} m&sup2;</b></li>`).join("");bt("end").innerHTML=i.lived?`<h2>Enough</h2><ul class="rows">${n}<li><span>The last day</span><b>${Hi(i.area)} m&sup2;</b></li></ul><blockquote>In Tolstoy&rsquo;s story he doesn&rsquo;t turn back.</blockquote><div class="go"><button type="button" class="big" data-go="5">Go further</button><a class="more" href="#stories">The stories I read</a></div>`:`<h2>All he needed</h2><ul class="rows">${n}<li><span>At sunset</span><b>${Hi(i.area)} m&sup2;</b></li><li class="two"><span>At dawn</span><b>2 m&sup2;</b></li></ul><blockquote>Six feet from his head to his heels was all he needed.<cite>Leo Tolstoy, 1886</cite></blockquote><div class="go"><button type="button" class="big" data-go="5">Follow the goat this time</button><a class="more" href="#stories">The stories I read</a></div>`,bt("done").hidden=!1,Qt="done",Xt.paper()}async function g1(i){Qt="scene",bt("hud").hidden=!0,N.enter();let t=Kl();N.put("sister","sister",2.05,.55,-1.25,{y:0}),N.put("marfa","marfa",.55,.75,1.35,{y:0}),N.gpose={x:-.75,z:1.05,a:.35},N.pose={at:[-1.25,1.96,-1.22],lie:2},t.set(Fs()?[.55,1.95,6.7]:[.6,1.9,6.1],[Fs()?.32:-.05,1.15,-.5],.5,Fs()?54:42,6),t.snap(),He(0,1.2).catch(()=>{}),await oe(1.6,i),await Ln(_n.hut,{to:e=>{if(e[0]==="sister"&&t.set([.95,1.6,2.75],[2,1.35,.45],5,36,6),e[0]==="marfa"&&t.set([1.9,1.55,2.95],[.6,1.3,.7],5,36,6),e[0]==="goat"&&t.set([-.2,1.05,2.75],[-.72,.9,1.1],5,36,6),e[0]==="pahom"){{let n=Fs()?-.5:0;t.set(e[1][0]==="W"?[-.7+n,2.25,1.7-n*.8]:[-1.5+n,2.2,.75-n*.8],[-1.95+n,2,-1.25],e[1][0]==="W"?5:.5,Fs()?42:38,6)}if(e[1][0]!=="W")return}N.snap=!0},act:async()=>{N.dim=1;let e=N.put("other","other",-.42,-2.05,.15,{y:0});e.glow=1,t.set([-.02,1.72,.25],[-.42,1.55,-2.1],1.3,31,6),await oe(1.1,i),e.laugh=1,Xt.laugh(),await oe(1.9,i)}}),De(i),await He(1,.9),N.dim=0,Ql()}function x1(){N.leave()}var Jd=a1(async(i,t)=>{let e=++Dn;Tr=[],Ei=null,$l=null,Wi(),an(""),Ti(null),Ue.classList.remove("held"),bt("menu").hidden=bt("done").hidden=bt("night").hidden=!0,on.v<.98&&(Qt="fade",await He(1,.35),De(e)),await M1,De(e),N.fall=0,N.close=0,N.laugh=0,N.dim=0,N.clearing=0,N.noSpade=!1,N.capDown=!1,Ql(),bt("hud").hidden=!0,ai=new Set;let n=Dt;for(Dt={day:i,items:i===1?{}:i===2?{flask:!0}:i===3?{flask:!0,boots:!0}:i===4?{flask:!0,boots:!0,cap:!0}:{flask:!0,boots:!0,cap:!0,coat:!0},money:i===2?4:i===3?20:0,log:i===5&&n?.log?n.log:{},fenced:[],tries:i===5&&n?.ended?1:0,gift:i===2?[-16,8,44]:i===4?[-236,0,104]:null},i===3&&(Dt.log[2]=0),i===1&&!t&&(A=new _r(ep(1),{day:1}),N.load(A),await g1(e),De(e));i<=4;i++){let r=await Zd(i,e);De(e),await f1(i,r,e),De(e)}for(Dt.had={...Dt.items};;){Dt.items={...Dt.had};let r=await Zd(5,e);De(e);let a=await p1(r,e);if(De(e),a==="over"){Dt.ended=!0;return}}});function kh(){bt("menu").hidden=!0,Ue.classList.remove("held"),Qt="play"}function Kd(){Qt==="play"&&(Qt="pause"),bt("menu").hidden=!1,bt("done").hidden=!0;let i=Qt==="pause";bt("resume").hidden=!i,bt("first").textContent=i?"From the start":"Start",Ue.classList.toggle("held",i),cs.clear(),vn.push=!1}function Yl(){let i=(...h)=>h.some(f=>cs.has(f)),t=(i("KeyD","ArrowRight")?1:0)-(i("KeyA","ArrowLeft")?1:0),e=(i("KeyW","ArrowUp")?1:0)-(i("KeyS","ArrowDown")?1:0),n=vn.push||i("Space","ShiftLeft","ShiftRight"),s=vn.stick;if(s){let h=Math.min(70,Ue.clientWidth*.14),f=s.x-s.x0,u=s.y0-s.y,d=Math.hypot(f,u),p=St((d-7)/(h-7),0,1);t=d?f/d*p:0,e=d?u/d*p:0}let r=navigator.getGamepads?.().find?.(h=>h&&h.mapping==="standard");r&&(Math.hypot(r.axes[0],r.axes[1])>.2&&(t=r.axes[0],e=-r.axes[1]),r.buttons[0].pressed||r.buttons[7].value>.3?(n=!0,Yl.a||Ma(),Yl.a=!0):Yl.a=!1);let a=Math.hypot(t,e);a>1&&(t/=a,e/=a),$n.x=xe($n.x,t,20,1/60),$n.y=xe($n.y,e,20,1/60),Math.hypot($n.x,$n.y)<.02&&($n.x=$n.y=0);let o=N.yaw,l=Math.sin(o),c=Math.cos(o);Os.x=l*$n.y-c*$n.x,Os.z=c*$n.y+l*$n.x,Wh&&(n||(Wh=!1),n=!1),Os.run=n,window.__pilot&&Qt==="play"&&Object.assign(Os,window.__pilot(A)),n&&Qt==="play"&&($h=1)}var _1={x:0,z:0,run:!1};function v1(){let i=A.day;if(N.over){an("");return}if(i===1)A.loops===0?A.out?A.len>16&&an("Make a loop and come home. Everything inside is yours."):an(A.time<1?"":Wl()?"Drag to walk. Leave your land.":"<b>W A S D</b> to walk. Leave your land."):A.loops===1&&!A.out&&!N.over?an("Again, as big as you like. Be home before sunset."):A.loops>=2&&A.t>.3&&!A.out&&A.t<.9?an("Stop at your front door to end the day early."):an("");else if(i===2)an(!$h&&A.out?Wl()?"Hold <b>RUN</b> to go faster":"Hold <b>space</b> to run":A.time>1&&A.time<7&&!A.loops?"Cows, sheep, houses: if it\u2019s inside, it\u2019s yours.":"");else if(i===3)an(A.time>1&&A.time<6.5?"The red part of the arc is your way home.":"");else if(i===4)an(A.time>1&&A.time<9?"Cross his line and he loses it. He can do the same to you.":"");else{let t=1-ie(.42,.7,A.t);A.time>.8&&A.time<7.5?an("One loop. Start at the cap, end at the cap."):t<.1&&A.out&&!A.thrown.length&&!A.pushes?an(Wl()?"No breath left. Tap <b>THROW</b> to run lighter":"No breath left. Press <b>space</b> to throw something away and run"):t<.1&&A.out&&A.thrown.length&&!Object.values(A.items).some(Boolean)&&(A.pushes||0)<2?an(Wl()?"Nothing left to throw. <b>RUN</b>":"Nothing left to throw. <b>Space</b>"):an(""),A.t>.5&&!ai.has("noon")&&(ai.add("noon"),A.goat.mode!=="home"&&yn("noon")),A.t>.72&&A.need>(1-A.t)*.9&&!ai.has("sides")&&(ai.add("sides"),yn("sides")),A.t>=1&&!ai.has("gone")&&(ai.add("gone"),yn("gone"),wi(1.9,()=>{for(let e=0;e<6;e++)setTimeout(()=>Xt.shout(),e*170);yn("shout")}))}}function y1(i){let t=N.horse.visible&&A.horse,e=Math.floor((t?N.hph*2:N.ph)/Math.PI);e!==Vd&&(Vd=e,A.v>1.2&&(A.deep>.12?Xt.step("water"):t?Xt.hoof():Xt.step()));let n=N.when??A.t,s=ie(0,.06,n)*ie(1.02,.9,n);if(!N.room&&Math.random()<i*.5*s&&Xt.bird(),Qt==="play"&&Math.random()<i*.12){let r=A.animals[Math.random()*A.animals.length|0];r&&Math.hypot(r.x-A.x,r.z-A.z)<48&&Xt[{cow:"moo",sheep:"baa",horse:"neigh"}[r.type]]()}if(A.last&&Qt==="play"){let r=ie(.66,1,A.t)*.55+A.heart*.6;r>.12&&A.out&&((Hd-=i)<0&&(Hd=jt(1.05,.42,St(r,0,1)),Xt.beat(St(r,.2,1)),N.post.uniforms.beat.value=1),(Wd-=i)<0&&(Wd=jt(1.5,.8,r),Xt.gasp(St(r,.3,1)))),N.close=A.out?St(r*.95,0,.95):0,A.t>.93&&A.out&&Math.random()<i*2.2&&Math.hypot(A.x-A.p.home.x,A.z)<260&&Xt.shout()}N.post.uniforms.beat.value=xe(N.post.uniforms.beat.value,0,6,i),xn.bed({v:Qt==="pause"||Qt==="title"?0:A.v,in:N.room,wet:A.deep>.1,dig:A.out&&!A.lost&&Qt==="play",wheat:A.at(A.x,A.z)===1,night:N.room?0:ie(1,1.1,n)+ie(0,-.06,n),high:A.last?St(N.cy/26,0,1):0})}function Yh(i){if(wr=0,!va||document.hidden||window.__manual)return;wr=requestAnimationFrame(Yh);let t=Math.min(.05,(i-Zl)/1e3||0);Zl=i,np(t)}function np(i){ya=ya*.96+i*1e3*.04,Xl=ya>26?Xl+i:0,Xl>2.2&&N.quality>.5&&!window.__HQ&&(N.quality-=.22,Xl=0,ya=16,Zh(),N.quality<.6&&(N.sun.shadow.mapSize.set(1024,1024),N.sun.shadow.map?.dispose(),N.sun.shadow.map=null));let t=Tr;Tr=[];for(let r of t)Qt!=="pause"&&(r.s-=i),r.s<=0?r.ok():Tr.push(r);if(on.v+=St(on.to-on.v,-i*(on.k||2),i*(on.k||2)),N.post.uniforms.fade.value=on.v,Yl(),Qt==="play"||Qt==="coast"){if(N.over)Si=null,Us=0;else for(Us+=i,Us>.1&&(Us=.1);Us>=1/60;){Us-=1/60,Si=[A,A.x,A.z,A.a,A.goat.x,A.goat.z],A.tick(1/60,Qt==="play"?Os:_1);let r=A.ev.find(a=>a[0]==="close");if(r&&(Dt.box=r[1]),c1(),N.over)break}Qt==="play"&&(tp(i),v1(),Vh>0&&(Vh-=i)<=0&&!Ei&&Wi())}let e=Us*60,n=[A.x,A.z,A.a,A.goat.x,A.goat.z],s=Si&&Si[0]===A&&e<1&&(Qt==="play"||Qt==="coast");s&&(A.x=jt(Si[1],A.x,e),A.z=jt(Si[2],A.z,e),A.a=Si[3]+Te(A.a-Si[3])*e,A.goat.x=jt(Si[4],A.goat.x,e),A.goat.z=jt(Si[5],A.goat.z,e)),N.frame(Qt==="pause"?0:i,Os),s&&([A.x,A.z,A.a,A.goat.x,A.goat.z]=n),xn.on&&y1(i)}function Zh(){let i=Ue.clientWidth,t=Ue.clientHeight;i&&t&&N.size(i,t,Math.min(devicePixelRatio||1,i>1300?1.25:1.75))}var M1=Promise.all(["500 20px Podkova","600 20px Podkova","800 40px Podkova"].map(i=>document.fonts.load(i,"Sun9\xB2"))).catch(()=>{});function b1(){Dt={log:{},items:{},fenced:[],money:0},A=new _r(Dt.village=Th(),{day:1}),A.gift(-18,8,40),N.load(A),N.shoulder=!0,N.when=.968,A.x=-45.6,A.z=12.9,A.a=-1.4,A.goat.x=-44.8,A.goat.z=11.35,A.goat.a=-1.75,N.clearing=2.7,Qt="title",bt("hud").hidden=!0,N.cine=i=>{let t=Ue.clientWidth>900||Ue.clientHeight<661&&Ue.clientWidth>640,e=Gh?0:Math.sin(i*.14)*.3,n=N.y(-46,12.6);return{p:Ai(-40.3+e*.3,n+(t?1.7:1.8),12.4+e),l:t?Ai(-48,n+1.68,14+e*.5):Ai(-48,n-1,12.5+e*.5),k:4,f:t?42:50,s:16}},N.snap=!0}function S1(){Ns=bt("cv"),Ue=bt("stage");try{N=new Vl(Ns)}catch{bt("nogl").hidden=!1,bt("menu").hidden=!0,document.body.classList.add("flat");return}N.calm=Gh,addEventListener("keydown",e=>{if(!va||e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;let n=e.code,s=e.target.tagName==="BUTTON"||e.target.tagName==="A";if(n==="Escape"){Qt==="play"?Kd():Qt==="pause"&&kh();return}["title","pause","done","book"].includes(Qt)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(n)&&(s&&(n==="Space"||n==="Enter")&&e.target.blur(),e.preventDefault()),!e.repeat&&((n==="Space"||n==="Enter")&&Ma(),cs.add(n)))}),addEventListener("keyup",e=>cs.delete(e.code)),addEventListener("blur",()=>{cs.clear(),vn.stick=null,vn.push=!1}),Ns.addEventListener("pointerdown",e=>{if(xn.open(),Qt==="scene"||Qt==="end"){Ma();return}if(Qt!=="play")return;if(e.preventDefault(),e.button===2||vn.stick){vn.push=!0;return}try{Ns.setPointerCapture(e.pointerId)}catch{}vn.stick={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY};let n=Ue.getBoundingClientRect(),s=bt("stick");s.style.left=e.clientX-n.left+"px",s.style.top=e.clientY-n.top+"px",s.classList.add("on")}),Ns.addEventListener("pointermove",e=>{let n=vn.stick;if(!n||n.id!==e.pointerId)return;n.x=e.clientX,n.y=e.clientY;let s=Math.min(70,Ue.clientWidth*.14),r=n.x-n.x0,a=n.y-n.y0,o=Math.hypot(r,a)||1,l=Math.min(o,s)/o;bt("knob").style.transform=`translate(${r*l*.62}px, ${a*l*.62}px)`,o>s*1.5&&(n.x0=n.x-r/o*s*1.5,n.y0=n.y-a/o*s*1.5)});for(let e of["pointerup","pointercancel","lostpointercapture"])Ns.addEventListener(e,n=>{vn.stick?.id===n.pointerId?(vn.stick=null,bt("stick").classList.remove("on"),bt("knob").style.transform=""):e!=="lostpointercapture"&&(vn.push=!1),xn.on&&xn.wake()});Ns.addEventListener("contextmenu",e=>e.preventDefault());let i=bt("push");i.addEventListener("pointerdown",e=>{e.preventDefault(),xn.open(),vn.push=!0;try{i.setPointerCapture(e.pointerId)}catch{}});for(let e of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(e,()=>{vn.push=!1});bt("card").addEventListener("click",()=>Ma()),document.addEventListener("click",e=>{let n=e.target.closest("[data-go],[data-play],#resume");if(n){if(xn.open(),n.blur(),n.id==="resume")return kh();n.dataset.play&&Ue.scrollIntoView({behavior:Gh?"auto":"smooth"}),$h=0,Jd(+(n.dataset.go||n.dataset.play))}}),bt("b-menu").addEventListener("click",e=>{e.currentTarget.blur(),Qt==="pause"?kh():bt("menu").hidden?Kd():Qt!=="title"&&(bt("menu").hidden=!0)}),bt("b-sound").addEventListener("click",e=>{xn.open(),e.currentTarget.textContent=xn.toggle()?"Sound: off":"Sound: on",e.currentTarget.blur()});let t=bt("b-full");Ue.requestFullscreen||(t.hidden=!0),t.addEventListener("click",()=>{t.blur(),document.fullscreenElement?document.exitFullscreen():Ue.requestFullscreen().catch(()=>{t.hidden=!0})}),b1(),Zh(),on.v=1,on.to=0,on.k=1.2,new ResizeObserver(Zh).observe(Ue),new IntersectionObserver(e=>{va=e.at(-1).isIntersecting,va?(xn.wake(),wr||(Zl=performance.now(),wr=requestAnimationFrame(Yh))):(xn.sleep(),cs.clear())},{threshold:.15}).observe(Ue),document.addEventListener("visibilitychange",()=>{document.hidden?(xn.sleep(),cs.clear(),vn.stick=null):(xn.wake(),Zl=performance.now(),va&&!wr&&(wr=requestAnimationFrame(Yh)))}),window.__TEST&&(window.__game={get S(){return A},get mode(){return Qt},get st(){return Dt},view:N,start:Jd,tap:Ma,inp:Os,touch:vn,keys:cs,pilot:nd,walker:id,ms:()=>ya,fade:on,frame:np,sound:xn,get next(){return!!Ei}})}S1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
