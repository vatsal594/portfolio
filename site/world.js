var sf=0,jh=1,rf=2;var Ws=1,af=2,Wr=3,ys=0,ln=1,je=2,Xs=0,Xr=1,Ms=2,tu=3,eu=4,of=5;var qs=100,lf=101,cf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,nu=204,iu=205,gf=206,xf=207,_f=208,vf=209,yf=210,Mf=211,Sf=212,bf=213,wf=214,ul=0,dl=1,fl=2,Tr=3,pl=4,ml=5,gl=6,xl=7,Vl=0,Tf=1,Af=2,Ii=0,su=1,ru=2,au=3,ou=4,lu=5,cu=6,eo=7,Bh="attached",Ef="detached",hu=300,ji=301,Ss=302,no=303,io=304,fs=1e3,wi=1001,_l=1002,qe=1003,Hl=1004;var uu=1005;var vn=1006,Rf=1007;var ts=1008;var zn=1009,du=1010,fu=1011,qr=1012,Wl=1013,mi=1014,In=1015,Fn=1016,Xl=1017,ql=1018,Ys=1020,pu=35902,mu=35899,gu=1021,xu=1022,ei=1023,Ei=1026,Pi=1027,Yl=1028,Zl=1029,bs=1030,Jl=1031;var $l=1033,so=33776,ro=33777,ao=33778,oo=33779,Kl=35840,Ql=35841,jl=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37488,rc=37489,lo=37490,ac=37491,oc=37808,lc=37809,cc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,xc=37818,_c=37819,vc=37820,yc=37821,Mc=36492,Sc=36494,bc=36495,wc=36283,Tc=36284,co=36285,Ac=36286;var Sa=2300,vl=2301,cl=2302,zh=2303,kh=2400,Gh=2401,Vh=2402;var Cf=3200;var ho=0,If=1,es="",on="srgb",ba="srgb-linear",wa="linear",Pe="srgb";var hl=7680;var Pf=519,Lf=512,Df=513,Nf=514,_u=515,Uf=516,Ff=517,vu=518,yu=519,Mu=35044;var Su="300 es",$n=2e3,Ar=2001;function Em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rm.Float16Array=Float16Array);function Cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=Ta("canvas");return i.style.display="block",i}var ud={},Er=null;function Aa(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function Bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Bf(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Bf(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ti(...i){let t=i.join(" ");t in ud||(ud[t]=!0,$t(...i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kf={[ul]:ul,[fl]:gl,[pl]:pl,[Tr]:ml,[dl]:dl,[gl]:fl,[xl]:xl,[ml]:Tr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lh=Math.PI/180,Ea=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Im(i,t){return(i%t+t)%t}function ch(i,t,e){return(1-e)*i+e*t}function Ec(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==p||h!==m){let g=l*d+c*p+h*m+u*_;g<0&&(d=-d,p=-p,m=-m,_=-_,g=-g);let f=1-o;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);f=Math.sin(f*v)/w,o=Math.sin(o*v)/w,l=l*f+d*o,c=c*f+p*o,h=h*f+m*o,u=u*f+_*o}else{l=l*f+d*o,c=c*f+p*o,h=h*f+m*o,u=u*f+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new N,dd=new Kn,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=s[0],g=s[3],f=s[6],v=s[1],w=s[4],M=s[7],y=s[2],S=s[5],x=s[8];return r[0]=a*_+o*v+l*y,r[3]=a*g+o*w+l*S,r[6]=a*f+o*M+l*x,r[1]=c*_+h*v+u*y,r[4]=c*g+h*w+u*S,r[7]=c*f+h*M+u*x,r[2]=d*_+p*v+m*y,r[5]=d*g+p*w+m*S,r[8]=d*f+p*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uh=new re,fd=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let i={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ba]:{primaries:t,whitePoint:n,transfer:wa,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ge=Pm();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=Ta("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lm=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dh(s[a].image)):r.push(dh(s[a]))}else r=dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Dm=0,fh=new N,Nn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=vn,a=ts,o=ei,l=zn,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=ns(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=hu;Nn.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(p+1)/2,y=(f+1)/2,S=(h+d)/4,x=(u+_)/4,b=(m+g)/4;return w>M&&w>y?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=x/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ra=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,m,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,m,_,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,_=c*u;e[0]=d+_*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nm,t,Um)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),cs.crossVectors(n,Gn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),cs.crossVectors(n,Gn)),cs.normalize(),Co.crossVectors(Gn,cs),s[0]=cs.x,s[4]=Co.x,s[8]=Gn.x,s[1]=cs.y,s[5]=Co.y,s[9]=Gn.y,s[2]=cs.z,s[6]=Co.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],g=n[10],f=n[14],v=n[3],w=n[7],M=n[11],y=n[15],S=s[0],x=s[4],b=s[8],R=s[12],E=s[1],P=s[5],L=s[9],I=s[13],U=s[2],O=s[6],k=s[10],B=s[14],q=s[3],G=s[7],$=s[11],rt=s[15];return r[0]=a*S+o*E+l*U+c*q,r[4]=a*x+o*P+l*O+c*G,r[8]=a*b+o*L+l*k+c*$,r[12]=a*R+o*I+l*B+c*rt,r[1]=h*S+u*E+d*U+p*q,r[5]=h*x+u*P+d*O+p*G,r[9]=h*b+u*L+d*k+p*$,r[13]=h*R+u*I+d*B+p*rt,r[2]=m*S+_*E+g*U+f*q,r[6]=m*x+_*P+g*O+f*G,r[10]=m*b+_*L+g*k+f*$,r[14]=m*R+_*I+g*B+f*rt,r[3]=v*S+w*E+M*U+y*q,r[7]=v*x+w*P+M*O+y*G,r[11]=v*b+w*L+M*k+y*$,r[15]=v*R+w*I+M*B+y*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],_=t[7],g=t[11],f=t[15],v=l*p-c*d,w=o*p-c*u,M=o*d-l*u,y=a*p-c*h,S=a*d-l*h,x=a*u-o*h;return e*(_*v-g*w+f*M)-n*(m*v-g*y+f*S)+s*(m*w-_*y+f*x)-r*(m*M-_*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],_=t[13],g=t[14],f=t[15],v=e*o-n*a,w=e*l-s*a,M=e*c-r*a,y=n*l-s*o,S=n*c-r*o,x=s*c-r*l,b=h*_-u*m,R=h*g-d*m,E=h*f-p*m,P=u*g-d*_,L=u*f-p*_,I=d*f-p*g,U=v*I-w*L+M*P+y*E-S*R+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(o*I-l*L+c*P)*O,t[1]=(s*L-n*I-r*P)*O,t[2]=(_*x-g*S+f*y)*O,t[3]=(d*S-u*x-p*y)*O,t[4]=(l*E-a*I-c*R)*O,t[5]=(e*I-s*E+r*R)*O,t[6]=(g*M-m*x-f*w)*O,t[7]=(h*x-d*M+p*w)*O,t[8]=(a*L-o*E+c*b)*O,t[9]=(n*E-e*L-r*b)*O,t[10]=(m*S-_*M+f*v)*O,t[11]=(u*M-h*S-p*v)*O,t[12]=(o*R-a*P-l*b)*O,t[13]=(e*P-n*R+s*b)*O,t[14]=(_*w-m*y-g*v)*O,t[15]=(h*y-u*w+d*v)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,_=a*h,g=a*u,f=o*u,v=l*c,w=l*h,M=l*u,y=n.x,S=n.y,x=n.z;return s[0]=(1-(_+f))*y,s[1]=(p+M)*y,s[2]=(m-w)*y,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(d+f))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+w)*x,s[9]=(g-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,u=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===$n)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ar)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===$n)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ar)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new N,ci=new le,Nm=new N(0,0,0),Um=new N(1,1,1),cs=new N,Co=new N,Gn=new N,md=new le,gd=new Kn,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fm=0,xd=new N,lr=new Kn,Gi=new le,Io=new N,la=new N,Om=new N,Bm=new Kn,_d=new N(1,0,0),vd=new N(0,1,0),yd=new N(0,0,1),Md={type:"added"},zm={type:"removed"},cr={type:"childadded",child:null},ph={type:"childremoved",child:null},mh=!0,gh=!0,Be=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Qn,n=new Kn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new re}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=mh,this.matrixWorldAutoUpdate=gh,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(_d,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(yd,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_d,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(la,Io,this.up):Gi.lookAt(Io,la,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Gi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),cr.child=t,this.dispatchEvent(cr),cr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zm),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,t,Om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,Bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh=t}};Be.DEFAULT_UP=new N(0,1,0);var oe=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Us={h:0,s:0,l:0};function xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Im(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xh(a,r,t+1/3),this.g=xh(a,r,t),this.b=xh(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ge.workingToColorSpace(Rn.copy(this),t),Math.round(fe(Rn.r*255,0,255))*65536+Math.round(fe(Rn.g*255,0,255))*256+Math.round(fe(Rn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=on){ge.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Us),hi.s===0&&(hi.h=Us.h),Us.s===0&&(Us.h=hi.h);let n=ch(hi.h,Us.h,e),s=ch(hi.s,Us.s,e),r=ch(hi.l,Us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Ut;Ut.NAMES=Hf;var Ca=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yi=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new N,Vi=new N,_h=new N,Hi=new N,hr=new N,ur=new N,Sd=new N,vh=new N,yh=new N,Mh=new N,Sh=new xe,bh=new xe,wh=new xe,Pr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Vi.subVectors(n,e),_h.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Vi),l=ui.dot(_h),c=Vi.dot(Vi),h=Vi.dot(_h),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sh.setScalar(0),bh.setScalar(0),wh.setScalar(0),Sh.fromBufferAttribute(t,e),bh.fromBufferAttribute(t,n),wh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sh,r.x),a.addScaledVector(bh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Vi.subVectors(t,e),ui.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ui.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,n),ur.subVectors(r,n),vh.subVectors(t,n);let l=hr.dot(vh),c=ur.dot(vh);if(l<=0&&c<=0)return e.copy(n);yh.subVectors(t,s);let h=hr.dot(yh),u=ur.dot(yh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(hr,a);Mh.subVectors(t,r);let p=hr.dot(Mh),m=ur.dot(Mh);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ur,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Sd.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Sd,o);let f=1/(g+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ca),Lo.subVectors(this.max,ca),dr.subVectors(t.a,ca),fr.subVectors(t.b,ca),pr.subVectors(t.c,ca),!Th(Gm,dr,fr,pr,Lo)))return!1;hs.subVectors(fr,dr),us.subVectors(pr,fr),Fs.subVectors(dr,pr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Fs.z,Fs.y,hs.z,0,-hs.x,us.z,0,-us.x,Fs.z,0,-Fs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Fs.y,Fs.x,0];return Th(e,dr,fr,pr,Lo)?(Do.crossVectors(hs,us),e=[Do.x,Do.y,Do.z],Th(e,dr,fr,pr,Lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new N,new N,new N,new N,new N,new N,new N,new N],di=new N,Po=new Mn,dr=new N,fr=new N,pr=new N,hs=new N,us=new N,Fs=new N,ca=new N,Lo=new N,Do=new N,Os=new N,Gm=[1,0,0,0,1,0,0,0,1];function Th(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Os.fromArray(i,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new N,No=new ot,Vm=0,Ve=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.array)}};var Lr=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hm=new Mn,ha=new N,Ah=new N,fi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ha.subVectors(t,this.center);let e=ha.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ha.copy(t.center).add(Ah)),this.expandByPoint(ha.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wm=0,Jn=new le,Eh=new Be,mr=new N,Vn=new Mn,ua=new Mn,Si=new N,Uo=new N,Fo=new N,Se=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Em(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Uo.addVectors(this.boundingBox.min,Vn.min),Fo.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Uo),this.boundingBox.expandByPoint(Fo)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Uo.addVectors(Vn.min,ua.min),Fo.addVectors(Vn.max,ua.max),Vn.expandByPoint(Uo),Vn.expandByPoint(Fo)):(Vn.expandByPoint(ua.min),Vn.expandByPoint(ua.max))}Vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Si.fromBufferAttribute(o,c),l&&(mr.fromBufferAttribute(t,c),Si.add(mr)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;let h=new N,u=new N,d=new N,p=new ot,m=new ot,_=new ot,g=new N,f=new N;function v(R,E,P){c[R]=c[E]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),m.sub(p),_.sub(p);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(L),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(L),o[R].add(g),o[E].add(g),o[P].add(g),l[R].add(f),l[E].add(f),l[P].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,E=w.length;R<E;++R){let P=w[R],L=P.start,I=P.count;for(let U=L,O=Math.min(t.count,L+I);U<O;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new N,y=new N,S=new N,x=new N;function b(R){S.fromBufferAttribute(s,R),x.copy(S);let E=o[R];M.copy(E),M.sub(S.multiplyScalar(S.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),y.crossVectors(x,E);let L=y.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new Ve(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ia=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mu,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new N,Nr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Rc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.data.array)}},Rh=new N,Xm=new N,qm=new re,Hn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rh.subVectors(n,e).cross(Xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qm.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ym=0,jn=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Xr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=iu,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ur=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gr,da=new N,xr=new N,_r=new N,vr=new ot,fa=new ot,Wf=new le,Oo=new N,pa=new N,Bo=new N,wd=new ot,Ch=new ot,Td=new ot,Pa=class extends Be{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ia(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Nr(n,3,0,!1)),gr.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=gr,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-_r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;zo(Oo.set(-.5,-.5,0),_r,a,xr,s,r),zo(pa.set(.5,-.5,0),_r,a,xr,s,r),zo(Bo.set(.5,.5,0),_r,a,xr,s,r),wd.set(0,0),Ch.set(1,0),Td.set(1,1);let o=t.ray.intersectTriangle(Oo,pa,Bo,!1,da);if(o===null&&(zo(pa.set(-.5,.5,0),_r,a,xr,s,r),Ch.set(0,1),o=t.ray.intersectTriangle(Oo,Bo,pa,!1,da),o===null))return;let l=t.ray.origin.distanceTo(da);l<t.near||l>t.far||e.push({distance:l,point:da.clone(),uv:Pr.getInterpolation(da,Oo,pa,Bo,wd,Ch,Td,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function zo(i,t,e,n,s,r){vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fa.x=r*vr.x-s*vr.y,fa.y=s*vr.x+r*vr.y):fa.copy(vr),i.copy(t),i.x+=fa.x,i.y+=fa.y,i.applyMatrix4(Wf)}var Xi=new N,Ih=new N,ko=new N,Go=new N,Zi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ih.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Go.copy(this.origin).sub(Ih);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ko),o=Go.dot(this.direction),l=-Go.dot(ko),c=Go.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ih).addScaledVector(ko,d),p}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,f=n.x-a.x,v=n.y-a.y,w=n.z-a.z,M=Math.abs(l),y=Math.abs(c),S=Math.abs(h),x,b,R,E,P,L,I,U,O,k,B,q;if(M>=y&&M>=S?(R=l,L=u,O=m,q=f,l>=0?(x=c,b=h,E=d,P=p,I=_,U=g,k=v,B=w):(x=h,b=c,E=p,P=d,I=g,U=_,k=w,B=v)):y>=S?(R=c,L=d,O=_,q=v,c>=0?(x=h,b=l,E=p,P=u,I=g,U=m,k=w,B=f):(x=l,b=h,E=u,P=p,I=m,U=g,k=f,B=w)):(R=h,L=p,O=g,q=w,h>=0?(x=l,b=c,E=u,P=d,I=m,U=_,k=f,B=v):(x=c,b=l,E=d,P=u,I=_,U=m,k=v,B=f)),R===0)return null;let G=x/R,$=b/R,rt=1/R,Z=E-G*L,pt=P-$*L,H=I-G*O,at=U-$*O,ut=k-G*q,tt=B-$*q,lt=ut*at-tt*H,Et=Z*tt-pt*ut,Xt=H*pt-at*Z;if(s){if(lt<0||Et<0||Xt<0)return null}else if((lt<0||Et<0||Xt<0)&&(lt>0||Et>0||Xt>0))return null;let wt=lt+Et+Xt;if(wt===0)return null;let Lt=rt*(lt*L+Et*O+Xt*q);return(wt>0?Lt<0:Lt>0)?null:this.at(Lt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ad=new le,Bs=new Zi,Vo=new fi,Ed=new N,Ho=new N,Wo=new N,Xo=new N,Rd=new N,Cd=new N,Id=new N,qo=new ot,Yo=new ot,Zo=new ot,Ph=new xe,Jo=new xe,Pd=new N,$o=new N,Wt=class extends Be{constructor(t=new Se,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Jo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ph.fromBufferAttribute(a[c],e),o?Jo.addScaledVector(Ph,u):Jo.addScaledVector(Ph.sub(n),u))}n.add(Jo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Vo.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Vo,Ed)===null||Bs.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(Ad.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],f=a[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,y=w;M<y;M+=3){let S=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Ko(this,f,t,n,c,h,u,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){let v=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=Ko(this,a,t,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],f=a[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,y=w;M<y;M+=3){let S=M,x=M+1,b=M+2;s=Ko(this,f,t,n,c,h,u,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){let v=g,w=g+1,M=g+2;s=Ko(this,a,t,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zm(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ys,o),l===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($o);return c<e.near||c>e.far?null:{distance:c,point:$o.clone(),object:i}}function Ko(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ho),i.getVertexAttribute("position",l,Wo),i.getVertexAttribute("position",c,Xo);let h=Zm(i,t,e,n,Ho,Wo,Xo,Pd);if(h){let u=new N;Pr.getBarycoord(Pd,Ho,Wo,Xo,u),s&&(i.getVertexAttribute("uv",o,qo),i.getVertexAttribute("uv",l,Yo),i.getVertexAttribute("uv",c,Zo),h.uv=new ot().addScaledVector(qo,u.x).addScaledVector(Yo,u.y).addScaledVector(Zo,u.z)),r&&(i.getVertexAttribute("uv1",o,qo),i.getVertexAttribute("uv1",l,Yo),i.getVertexAttribute("uv1",c,Zo),h.uv1=new ot().addScaledVector(qo,u.x).addScaledVector(Yo,u.y).addScaledVector(Zo,u.z)),a&&(i.getVertexAttribute("normal",o,Rd),i.getVertexAttribute("normal",l,Cd),i.getVertexAttribute("normal",c,Id),h.normal=new N().addScaledVector(Rd,u.x).addScaledVector(Cd,u.y).addScaledVector(Id,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Pr.getNormal(Ho,Wo,Xo,d.normal),h.face=d,h.barycoord=u}return h}var ma=new xe,Ld=new xe,Dd=new xe,Nd=new xe,ga=new xe,Qo=new N,Lh=new fi,Ud=new le,Dh=new Zi,La=class extends Wt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bh,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(s),t.ray.intersectsSphere(Lh)!==!1&&(Ud.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ga.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ga),n.x=ga.x,n.y=ga.y,n.z=ga.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ld.fromBufferAttribute(s.attributes.skinIndex,t),Dd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ma.copy(e),e.set(0,0,0,0)):(ma.set(e.x,e.y,e.z,1),e.set(0,0,0)),ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Dd.getComponent(r);if(a!==0){let o=Ld.getComponent(r);Nd.copy(ma).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Nd,a)}}return e.isVector4&&(e.w=ma.w),e.applyMatrix4(this.bindMatrixInverse)}},Fr=class extends Be{constructor(){super(),this.isBone=!0,this.type="Bone"}},ps=class extends Nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,h=qe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new le,Jm=new le,Da=class i{constructor(t=[],e=[]){this.uuid=ns(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new le;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Jm;Fd.multiplyMatrices(o,e[r]),Fd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ps(e,t,t,ei,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&($t("Skeleton: No bone found with UUID:",r),a=new Fr),this.bones.push(a),this.boneInverses.push(new le().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ji=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new le,Od=new le,jo=[],Bd=new Mn,$m=new le,xa=new Wt,_a=new fi,pi=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),Bd.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),_a.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(_a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),t.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Od.multiplyMatrices(n,yr),xa.matrixWorld=Od,xa.raycast(t,jo);for(let a=0,o=jo.length;a<o;a++){let l=jo[a];l.instanceId=r,l.object=this,e.push(l)}jo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,Yl,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new fi,Km=new ot(.5,.5),tl=new N,ms=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],_=r[9],g=r[10],f=r[11],v=r[12],w=r[13],M=r[14],y=r[15];if(s[0].setComponents(c-a,p-h,f-m,y-v).normalize(),s[1].setComponents(c+a,p+h,f+m,y+v).normalize(),s[2].setComponents(c+o,p+u,f+_,y+w).normalize(),s[3].setComponents(c-o,p-u,f-_,y-w).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,p-d,f-g,y-M).normalize();else if(s[4].setComponents(c-l,p-d,f-g,y-M).normalize(),e===$n)s[5].setComponents(c+l,p+d,f+g,y+M).normalize();else if(e===Ar)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=Km.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new le,bl=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Or=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kd=new le,Hh=new Zi,el=new fi,nl=new N,Na=class extends Be{constructor(t=new Se,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;kd.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(kd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,_=p;m<_;m++){let g=c.getX(m);nl.fromBufferAttribute(u,g),Gd(nl,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,_=p;m<_;m++)nl.fromBufferAttribute(u,m),Gd(nl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gd(i,t,e,n,s,r,a){let o=Hh.distanceSqToPoint(i);if(o<e){let l=new N;Hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ua=class extends Nn{constructor(t=[],e=ji,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ci=class extends Nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Nn{constructor(t,e,n=mi,s,r,a,o=qe,l=qe,c,h=Ei,u=1){if(h!==Ei&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fa=class extends $i{constructor(t,e=mi,n=ji,s,r,a=qe,o=qe,l,c=Ei){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function m(_,g,f,v,w,M,y,S,x,b,R){let E=M/x,P=y/b,L=M/2,I=y/2,U=S/2,O=x+1,k=b+1,B=0,q=0,G=new N;for(let $=0;$<k;$++){let rt=$*P-I;for(let Z=0;Z<O;Z++){let pt=Z*E-L;G[_]=pt*v,G[g]=rt*w,G[f]=U,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[f]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(Z/x),u.push(1-$/b),B+=1}}for(let $=0;$<b;$++)for(let rt=0;rt<x;rt++){let Z=d+rt+O*$,pt=d+rt+O*($+1),H=d+(rt+1)+O*($+1),at=d+(rt+1)+O*$;l.push(Z,pt,at),l.push(pt,H,at),q+=6}o.addGroup(p,q,R),p+=q,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ba=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gs=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,_=[],g=n/2,f=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function v(){let M=new N,y=new N,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,P=E*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,U=I*l+o,O=Math.sin(U),k=Math.cos(U);y.x=P*O,y.y=-E*n+g,y.z=P*k,u.push(y.x,y.y,y.z),M.set(O,x,k).normalize(),d.push(M.x,M.y,M.z),p.push(I,1-E),R.push(m++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=_[R][b],P=_[R+1][b],L=_[R+1][b+1],I=_[R][b+1];(t>0||R!==0)&&(h.push(E,P,I),S+=3),(e>0||R!==r-1)&&(h.push(P,L,I),S+=3)}c.addGroup(f,S,0),f+=S}function w(M){let y=m,S=new ot,x=new N,b=0,R=M===!0?t:e,E=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*E,0),d.push(0,E,0),p.push(.5,.5),m++;let P=m;for(let L=0;L<=s;L++){let U=L/s*l+o,O=Math.cos(U),k=Math.sin(U);x.x=R*k,x.y=g*E,x.z=R*O,u.push(x.x,x.y,x.z),d.push(0,E,0),S.x=O*.5+.5,S.y=k*.5*E+.5,p.push(S.x,S.y),m++}for(let L=0;L<s;L++){let I=y+L,U=P+L;M===!0?h.push(U,U+1,I):h.push(U+1,U,I),b+=3}c.addGroup(f,b,M===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class i extends gs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new le;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(fe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(fe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends zr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Vd=new N,Hd=new N,Nh=new bu,Uh=new bu,Fh=new bu,Un=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Hd.subVectors(s[0],s[1]).add(s[0]),c=Hd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Nh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),Uh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Fh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Uh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Nh.calc(l),Uh.calc(l),Fh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Qm(i,t){let e=1-i;return e*e*t}function jm(i,t){return 2*(1-i)*i*t}function t0(i,t){return i*i*t}function ya(i,t,e,n){return Qm(i,t)+jm(i,e)+t0(i,n)}function e0(i,t){let e=1-i;return e*e*e*t}function n0(i,t){let e=1-i;return 3*e*e*i*t}function i0(i,t){return 3*(1-i)*i*i*t}function s0(i,t){return i*i*i*t}function Ma(i,t,e,n,s){return e0(i,t)+n0(i,e)+i0(i,n)+s0(i,s)}var za=class extends Wn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ma(t,s.x,r.x,a.x,o.x),Ma(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends Wn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ma(t,s.x,r.x,a.x,o.x),Ma(t,s.y,r.y,a.y,o.y),Ma(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Wn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Wn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Wn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ya(t,s.x,r.x,a.x),ya(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Wn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ya(t,s.x,r.x,a.x),ya(t,s.y,r.y,a.y),ya(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Wd(o,l.x,c.x,h.x,u.x),Wd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},El=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Un,CubicBezierCurve:za,CubicBezierCurve3:Tl,EllipseCurve:zr,LineCurve:ka,LineCurve3:Al,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Va,SplineCurve:Ha}),Rl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new El[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ki=class extends Rl{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ka(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ga(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new za(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new zr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$e=class extends Ki{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ki().fromJSON(s))}return this}};function r0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=h0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let p=i[d],m=i[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Wa(r,a,e,o,l,c,0),a}function Xf(i,t,e,n,s){let r;if(s===M0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Xd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Xd(a/n|0,i[a],i[a+1],r);return r&&kr(r,r.next)&&(qa(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&m0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?o0(i,n,s,r):a0(i)){t.push(l.i,i.i,c.i),qa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=l0(ks(i),t),Wa(i,t,e,n,s,r,2)):a===2&&c0(i,t,e,n,s,r):Wa(ks(i),t,e,n,s,r,1);break}}}function a0(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&va(s,o,r,l,a,c,m.x,m.y)&&Xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function o0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),f=Wh(p,m,t,e,n),v=Wh(_,g,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=f&&M&&M.z<=v;){if(w.x>=p&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&va(o,h,l,u,c,d,w.x,w.y)&&Xe(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&va(o,h,l,u,c,d,M.x,M.y)&&Xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=f;){if(w.x>=p&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&va(o,h,l,u,c,d,w.x,w.y)&&Xe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&va(o,h,l,u,c,d,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function l0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!kr(n,s)&&Yf(n,e,e.next,s)&&Xa(n,s)&&Xa(s,n)&&(t.push(n.i,e.i,s.i),qa(e),qa(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function c0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_0(a,o)){let l=Zf(a,o);a=ks(a,a.next),l=ks(l,l.next),Wa(a,t,e,n,s,r,0),Wa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function h0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Xf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(x0(c))}s.sort(u0);for(let r=0;r<s.length;r++)e=d0(s[r],e);return e}function u0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function d0(i,t){let e=f0(i,t);if(!e)return t;let n=Zf(e,i);return ks(n,n.next),ks(e,e.next)}function f0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(kr(i,e))return e;do{if(kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&qf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Xa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&p0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function p0(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function m0(i,t,e,n){let s=i;do s.z===0&&(s.z=Wh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,g0(s)}function g0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Wh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function va(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&qf(i,t,e,n,s,r,a,o)}function _0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!v0(i,t)&&(Xa(i,t)&&Xa(t,i)&&y0(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||kr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function kr(i,t){return i.x===t.x&&i.y===t.y}function Yf(i,t,e,n){let s=sl(Xe(i,t,e)),r=sl(Xe(i,t,n)),a=sl(Xe(e,n,i)),o=sl(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&il(i,e,t)||r===0&&il(i,n,t)||a===0&&il(e,i,n)||o===0&&il(e,t,n))}function il(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sl(i){return i>0?1:i<0?-1:0}function v0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xa(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function y0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zf(i,t){let e=Xh(i.i,i.x,i.y),n=Xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xd(i,t,e,n){let s=Xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var qh=class{static triangulate(t,e,n=2){return r0(t,e,n)}},Ai=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];qd(t),Yd(n,t);let a=t.length;e.forEach(qd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Yd(n,e[l]);let o=qh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mn=class i extends Se{constructor(t=new $e([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:S0,w,M=!1,y,S,x,b;if(f){w=f.getSpacedPoints(h),M=!0,d=!1;let nt=f.isCatmullRomCurve3?f.closed:!1;y=f.computeFrenetFrames(h,nt),S=new N,x=new N,b=new N}d||(g=0,p=0,m=0,_=0);let R=o.extractPoints(c),E=R.shape,P=R.holes;!Ai.isClockWise(E)&&(E=E.reverse());for(let nt=0,vt=P.length;nt<vt;nt++){let ct=P[nt];Ai.isClockWise(ct)&&(P[nt]=ct.reverse())}function I(nt){let ct=10000000000000001e-36,Pt=nt[0];for(let St=1;St<=nt.length;St++){let qt=St%nt.length,Ft=nt[qt],Qt=Ft.x-Pt.x,se=Ft.y-Pt.y,jt=Qt*Qt+se*se,z=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Pt.x),Math.abs(Pt.y)),Fe=ct*z*z;if(jt<=Fe){nt.splice(qt,1),St--;continue}Pt=Ft}}I(E),P.forEach(I);let U=P.length,O=E;for(let nt=0;nt<U;nt++){let vt=P[nt];E=E.concat(vt)}function k(nt,vt,ct){return vt||Jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(vt,ct)}let B=E.length;function q(nt,vt,ct){let Pt,St,qt,Ft=nt.x-vt.x,Qt=nt.y-vt.y,se=ct.x-nt.x,jt=ct.y-nt.y,z=Ft*Ft+Qt*Qt,Fe=Ft*jt-Qt*se;if(Math.abs(Fe)>Number.EPSILON){let ae=Math.sqrt(z),Me=Math.sqrt(se*se+jt*jt),yt=vt.x-Qt/ae,Le=vt.y+Ft/ae,zt=ct.x-jt/Me,Yt=ct.y+se/Me,C=((zt-yt)*jt-(Yt-Le)*se)/(Ft*jt-Qt*se);Pt=yt+Ft*C-nt.x,St=Le+Qt*C-nt.y;let T=Pt*Pt+St*St;if(T<=2)return new ot(Pt,St);qt=Math.sqrt(T/2)}else{let ae=!1;Ft>Number.EPSILON?se>Number.EPSILON&&(ae=!0):Ft<-Number.EPSILON?se<-Number.EPSILON&&(ae=!0):Math.sign(Qt)===Math.sign(jt)&&(ae=!0),ae?(Pt=-Qt,St=Ft,qt=Math.sqrt(z)):(Pt=Ft,St=Qt,qt=Math.sqrt(z/2))}return new ot(Pt/qt,St/qt)}let G=[];for(let nt=0,vt=O.length,ct=vt-1,Pt=nt+1;nt<vt;nt++,ct++,Pt++)ct===vt&&(ct=0),Pt===vt&&(Pt=0),G[nt]=q(O[nt],O[ct],O[Pt]);let $=[],rt,Z=G.concat();for(let nt=0,vt=U;nt<vt;nt++){let ct=P[nt];rt=[];for(let Pt=0,St=ct.length,qt=St-1,Ft=Pt+1;Pt<St;Pt++,qt++,Ft++)qt===St&&(qt=0),Ft===St&&(Ft=0),rt[Pt]=q(ct[Pt],ct[qt],ct[Ft]);$.push(rt),Z=Z.concat(rt)}let pt;if(g===0)pt=Ai.triangulateShape(O,P);else{let nt=[],vt=[];for(let ct=0;ct<g;ct++){let Pt=ct/g,St=p*Math.cos(Pt*Math.PI/2),qt=m*Math.sin(Pt*Math.PI/2)+_;for(let Ft=0,Qt=O.length;Ft<Qt;Ft++){let se=k(O[Ft],G[Ft],qt);Et(se.x,se.y,-St),Pt===0&&nt.push(se)}for(let Ft=0,Qt=U;Ft<Qt;Ft++){let se=P[Ft];rt=$[Ft];let jt=[];for(let z=0,Fe=se.length;z<Fe;z++){let ae=k(se[z],rt[z],qt);Et(ae.x,ae.y,-St),Pt===0&&jt.push(ae)}Pt===0&&vt.push(jt)}}pt=Ai.triangulateShape(nt,vt)}let H=pt.length,at=m+_;for(let nt=0;nt<B;nt++){let vt=d?k(E[nt],Z[nt],at):E[nt];M?(x.copy(y.normals[0]).multiplyScalar(vt.x),S.copy(y.binormals[0]).multiplyScalar(vt.y),b.copy(w[0]).add(x).add(S),Et(b.x,b.y,b.z)):Et(vt.x,vt.y,0)}for(let nt=1;nt<=h;nt++)for(let vt=0;vt<B;vt++){let ct=d?k(E[vt],Z[vt],at):E[vt];M?(x.copy(y.normals[nt]).multiplyScalar(ct.x),S.copy(y.binormals[nt]).multiplyScalar(ct.y),b.copy(w[nt]).add(x).add(S),Et(b.x,b.y,b.z)):Et(ct.x,ct.y,u/h*nt)}for(let nt=g-1;nt>=0;nt--){let vt=nt/g,ct=p*Math.cos(vt*Math.PI/2),Pt=m*Math.sin(vt*Math.PI/2)+_;for(let St=0,qt=O.length;St<qt;St++){let Ft=k(O[St],G[St],Pt);Et(Ft.x,Ft.y,u+ct)}for(let St=0,qt=P.length;St<qt;St++){let Ft=P[St];rt=$[St];for(let Qt=0,se=Ft.length;Qt<se;Qt++){let jt=k(Ft[Qt],rt[Qt],Pt);M?Et(jt.x,jt.y+w[h-1].y,w[h-1].x+ct):Et(jt.x,jt.y,u+ct)}}}ut(),tt();function ut(){let nt=s.length/3;if(d){let vt=0,ct=B*vt;for(let Pt=0;Pt<H;Pt++){let St=pt[Pt];Xt(St[2]+ct,St[1]+ct,St[0]+ct)}vt=h+g*2,ct=B*vt;for(let Pt=0;Pt<H;Pt++){let St=pt[Pt];Xt(St[0]+ct,St[1]+ct,St[2]+ct)}}else{for(let vt=0;vt<H;vt++){let ct=pt[vt];Xt(ct[2],ct[1],ct[0])}for(let vt=0;vt<H;vt++){let ct=pt[vt];Xt(ct[0]+B*h,ct[1]+B*h,ct[2]+B*h)}}n.addGroup(nt,s.length/3-nt,0)}function tt(){let nt=s.length/3,vt=0;lt(O,vt),vt+=O.length;for(let ct=0,Pt=P.length;ct<Pt;ct++){let St=P[ct];lt(St,vt),vt+=St.length}n.addGroup(nt,s.length/3-nt,1)}function lt(nt,vt){let ct=nt.length;for(;--ct>=0;){let Pt=ct,St=ct-1;St<0&&(St=nt.length-1);for(let qt=0,Ft=h+g*2;qt<Ft;qt++){let Qt=B*qt,se=B*(qt+1),jt=vt+Pt+Qt,z=vt+St+Qt,Fe=vt+St+se,ae=vt+Pt+se;wt(jt,z,Fe,ae)}}}function Et(nt,vt,ct){l.push(nt),l.push(vt),l.push(ct)}function Xt(nt,vt,ct){Lt(nt),Lt(vt),Lt(ct);let Pt=s.length/3,St=v.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);Ot(St[0]),Ot(St[1]),Ot(St[2])}function wt(nt,vt,ct,Pt){Lt(nt),Lt(vt),Lt(Pt),Lt(vt),Lt(ct),Lt(Pt);let St=s.length/3,qt=v.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);Ot(qt[0]),Ot(qt[1]),Ot(qt[3]),Ot(qt[1]),Ot(qt[2]),Ot(qt[3])}function Lt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Ot(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return b0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new El[s.type]().fromJSON(s)),new i(n,t.options)}},S0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(d,1-m),new ot(_,1-f)]:[new ot(o,1-l),new ot(h,1-u),new ot(p,1-m),new ot(g,1-f)]}};function b0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cn=class i extends Se{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new ot,p=new N,m=new N,_=new N,g=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-g,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let v=0;v<=e;v++){let w=n+v*h*s,M=Math.sin(w),y=Math.cos(w);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*y,a.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),o.push(d.x,d.y);let x=l[3*S+0]*M,b=l[3*S+1],R=l[3*S+0]*y;c.push(x,b,R)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let M=w+v*t.length,y=M,S=M+t.length,x=M+t.length+1,b=M+1;r.push(y,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ce=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],_=[],g=[];for(let f=0;f<h;f++){let v=f*d-a;for(let w=0;w<c;w++){let M=w*u-r;m.push(M,-v,0),_.push(0,0,1),g.push(w/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let w=v+c*f,M=v+c*(f+1),y=v+1+c*(f+1),S=v+1+c*f;p.push(w,M,S),p.push(M,y,S)}this.setIndex(p),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ya=class i extends Se{constructor(t=new $e([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,m=d.holes;Ai.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=m.length;g<f;g++){let v=m[g];Ai.isClockWise(v)===!0&&(m[g]=v.reverse())}let _=Ai.triangulateShape(p,m);for(let g=0,f=m.length;g<f;g++){let v=m[g];p=p.concat(v)}for(let g=0,f=p.length;g<f;g++){let v=p[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,f=_.length;g<f;g++){let v=_[g],w=v[0]+u,M=v[1]+u,y=v[2]+u;n.push(w,M,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return w0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function w0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var nn=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,p=[],m=[],_=[],g=[];for(let f=0;f<=n;f++){let v=[],w=f/n,M=a+w*o,y=t*Math.cos(M),S=Math.sqrt(t*t-y*y),x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let R=b/e,E=s+R*r;u.x=-S*Math.cos(E),u.y=y,u.z=S*Math.sin(E),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(R+x,1-w),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let w=h[f][v+1],M=h[f][v],y=h[f+1][v],S=h[f+1][v+1];(f!==0||a>0)&&p.push(w,M,S),(f!==n-1||l<Math.PI)&&p.push(M,y,S)}this.setIndex(p),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sn=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,p=new N,m=new N;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let f=0;f<=s;f++){let v=f/s*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(f/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let f=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(f,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xn=class i extends Se{constructor(t=new Va(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new ot,h=new N,u=[],d=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function _(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),v(),f()}function g(w){h=t.getPointAt(w/e,h);let M=a.normals[w],y=a.binormals[w];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,b=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+b*y.x,l.y=R*M.y+b*y.y,l.z=R*M.z+b*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let y=(s+1)*(w-1)+(M-1),S=(s+1)*w+(M-1),x=(s+1)*w+M,b=(s+1)*(w-1)+M;m.push(y,S,b),m.push(S,x,b)}}function v(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new El[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Gs=class extends jn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ut(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zd(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function T0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Cc={clone:Zs,merge:Pn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=T0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Za=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Vl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gr=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,o=2*e-n;break;case Vh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,l=2*n-e;break;case Vh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,f=-d*g+2*d*_-d*m,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,w=(-1-p)*g+(1.5+p)*_+.5*m,M=p*g-p*_;for(let y=0;y!==o;++y)r[y]=f*a[h+y]+v*a[c+y]+w*a[l+y]+M*a[u+y];return r}},Ll=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Dl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nl=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*m;return r}let d=o*2,p=t-1;for(let m=0;m!==o;++m){let _=a[c+m],g=a[l+m],f=p*d+m*2,v=u[f],w=u[f+1],M=t*d+m*2,y=h[M],S=h[M+1],x=C0(n,e,v,y,s);r[m]=Jf(x,_,w,S,g)}return r}};function Jf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function R0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function C0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Jf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=R0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rl(t.settings)&&(n.settings={inTangents:Mr(t.settings.inTangents,Array),outTangents:Mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rl(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rl(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=vl;var _s=class extends qn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Sa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="number";var Ol=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ja=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends qn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Sa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new zl,kl=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$a=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oh=new le,Kd=new N,Qd=new N,Vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new N,ol=new Kn,bi=new N,Ka=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,ol,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(al,ol,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new N,jd=new ot,tf=new ot,_n=class extends Ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,jd,tf),e.subVectors(tf,jd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yh=class extends Vr{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ea*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Qa=class extends Vs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Zh=class extends Vr{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},Qi=class extends Vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Hs=class extends Ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jh=class extends Vr{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Sr=-90,br=1,Hr=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Sr,br,t,e);s.layers=this.layers,this.add(s);let r=new _n(Sr,br,t,e);r.layers=this.layers,this.add(r);let a=new _n(Sr,br,t,e);a.layers=this.layers,this.add(a);let o=new _n(Sr,br,t,e);o.layers=this.layers,this.add(o);let l=new _n(Sr,br,t,e);l.layers=this.layers,this.add(l);let c=new _n(Sr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Gl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tu="\\[\\]\\.:\\/",I0=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",P0="[^"+Tu.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",Au),D0=/(WCOD+)?/.source.replace("WCOD",P0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),U0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),F0=new RegExp("^"+L0+D0+N0+U0+"$"),O0=["material","materials","bones","map"],ll=["__proto__","constructor","prototype"],$h=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(t){let e=F0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(ll.includes(n)||ll.includes(e.objectIndex)||ll.includes(s)||ll.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=$h;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var ef=new le,to=class{constructor(t,e,n=0,s=1/0){this.ray=new Zi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ef.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(t,e=!0,n=[]){return Kh(t,this,n,e),n.sort(nf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kh(t[s],this,n,e);return n.sort(nf),n}};function nf(i,t){return i.distance-t.distance}function Kh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kh(r[a],t,e,!0)}}var Qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Eu(i,t,e,n){let s=B0(n);switch(e){case gu:return i*t;case Yl:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case xu:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case $l:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Kl:case jl:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:case sc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:case lo:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mc:case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wc:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case co:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function B0(i){switch(i){case zn:case du:return{byteLength:1,components:1};case qr:case fu:case Fn:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case mi:case Wl:case In:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _p(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function W0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let _=d[p],g=d[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,_=d.length;m<_;m++){let g=d[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fg=`#ifdef USE_ANISOTROPY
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
}`,Hg=`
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tx=`#if defined( USE_POINTS_UV )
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
#endif`,ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sx=`#if defined( USE_MORPHCOLORS )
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
#endif`,rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fx=`#ifdef USE_NORMALMAP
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
#endif`,px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cx=`float getShadowMask() {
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
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xx=`uniform sampler2D t2D;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform float backgroundBlurriness;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`#include <common>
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
}`,Kx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,o_=`#define LAMBERT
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
}`,l_=`#define MATCAP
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
}`,c_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,u_=`#define NORMAL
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
}`,d_=`#define PHONG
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
}`,f_=`#define PHONG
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
}`,g_=`#define TOON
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
}`,x_=`#define TOON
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
}`,__=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,M_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:X0,alphahash_pars_fragment:q0,alphamap_fragment:Y0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:$0,aomap_fragment:K0,aomap_pars_fragment:Q0,batching_pars_vertex:j0,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:dg,color_vertex:fg,common:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:xg,emissivemap_fragment:_g,emissivemap_pars_fragment:vg,colorspace_fragment:yg,colorspace_pars_fragment:Mg,envmap_fragment:Sg,envmap_common_pars_fragment:bg,envmap_pars_fragment:wg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Fg,envmap_vertex:Ag,fog_vertex:Eg,fog_pars_vertex:Rg,fog_fragment:Cg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Ug,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:kg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Hg,lights_fragment_maps:Wg,lights_fragment_end:Xg,lightprobes_pars_fragment:qg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:$g,map_fragment:Kg,map_pars_fragment:Qg,map_particle_fragment:jg,map_particle_pars_fragment:tx,metalnessmap_fragment:ex,metalnessmap_pars_fragment:nx,morphinstance_vertex:ix,morphcolor_vertex:sx,morphnormal_vertex:rx,morphtarget_pars_vertex:ax,morphtarget_vertex:ox,normal_fragment_begin:lx,normal_fragment_maps:cx,normal_pars_fragment:hx,normal_pars_vertex:ux,normal_vertex:dx,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,iridescence_pars_fragment:xx,opaque_fragment:_x,packing:vx,premultiplied_alpha_fragment:yx,project_vertex:Mx,dithering_fragment:Sx,dithering_pars_fragment:bx,roughnessmap_fragment:wx,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Ex,shadowmap_vertex:Rx,shadowmask_pars_fragment:Cx,skinbase_vertex:Ix,skinning_pars_vertex:Px,skinning_vertex:Lx,skinnormal_vertex:Dx,specularmap_fragment:Nx,specularmap_pars_fragment:Ux,tonemapping_fragment:Fx,tonemapping_pars_fragment:Ox,transmission_fragment:Bx,transmission_pars_fragment:zx,uv_pars_fragment:kx,uv_pars_vertex:Gx,uv_vertex:Vx,worldpos_vertex:Hx,background_vert:Wx,background_frag:Xx,backgroundCube_vert:qx,backgroundCube_frag:Yx,cube_vert:Zx,cube_frag:Jx,depth_vert:$x,depth_frag:Kx,distance_vert:Qx,distance_frag:jx,equirect_vert:t_,equirect_frag:e_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:s_,meshbasic_frag:r_,meshlambert_vert:a_,meshlambert_frag:o_,meshmatcap_vert:l_,meshmatcap_frag:c_,meshnormal_vert:h_,meshnormal_frag:u_,meshphong_vert:d_,meshphong_frag:f_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:__,points_frag:v_,shadow_vert:y_,shadow_frag:M_,sprite_vert:S_,sprite_frag:b_},po=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Xs});r.uniforms.tEquirect.value=e;let a=new Wt(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=vn),new Hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Lc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Wt(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ji||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dc(i,t,e){return new po(i,{minFilter:ts,generateMipmaps:t,type:Fn,colorSpace:ba,depthBuffer:e})}function Zr(i,t,e){return new Qe({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:ln,blending:Xs,depthTest:!1,depthWrite:!1})}function Kf(i){return Zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(i){return Zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w_=256,jf=256,T_=512,Iu=class{constructor(t){this._cubeMapGenerator=new Lc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ec(6/r),16),w_),o=Math.min(2*a,jf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dc(a,!1,!1),n.texture.minFilter=vn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ec(s),jf),T_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A_(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Di={basic:{uniforms:Pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Pn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Pn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Pn([It.points,It.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Pn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Pn([It.common,It.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Pn([It.sprite,It.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Pn([It.common,It.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Pn([It.lights,It.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Di.physical={uniforms:Pn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Ic={r:0,b:0,g:0},E_=new le,vp=new re;vp.set(-1,0,0,0,1,0,0,0,1);function R_(i,t,e,n,s,r){let a=new Ut(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function _(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ji||x===Ss||x===no||x===io)&&y.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(y):S=t.get(S)}return S}function g(y){let S=y.background,x=p.get(y);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(y,x));let b=y.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Iu(i)),x.renderTarget=m.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function f(y){let S=!1,x=_(y);x===null?w(a,o):x&&x.isColor&&(w(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new Wt(new ti(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Zs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vp),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Pe,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Wt(new Ce(2,2),new Qe({name:"BackgroundMaterial",uniforms:Zs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function w(y,S){y.getRGB(Ic,wu(i)),e.buffers.color.setClear(Ic.r,Ic.g,Ic.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,w(a,o)},render:f,addToRenderList:v,dispose:M}}function C_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,L,I,U,O){let k=!1,B=u(P,U,I,L);r!==B&&(r=B,c(r.object)),k=p(P,U,I,O),k&&m(P,U,I,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(P,L,I,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,L,I,U){let O=U.wireframe===!0,k=n[L.id];k===void 0&&(k={},n[L.id]=k);let B=P.isInstancedMesh===!0?P.id:0,q=k[B];q===void 0&&(q={},k[B]=q);let G=q[I.id];G===void 0&&(G={},q[I.id]=G);let $=G[O];return $===void 0&&($=d(l()),G[O]=$),$}function d(P){let L=[],I=[],U=[];for(let O=0;O<e;O++)L[O]=0,I[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:U,object:P,attributes:{},index:null}}function p(P,L,I,U){let O=r.attributes,k=L.attributes,B=0,q=I.getAttributes();for(let G in q)if(q[G].location>=0){let rt=O[G],Z=k[G];if(Z===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),rt===void 0||rt.attribute!==Z||Z&&rt.data!==Z.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function m(P,L,I,U){let O={},k=L.attributes,B=0,q=I.getAttributes();for(let G in q)if(q[G].location>=0){let rt=k[G];rt===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor));let Z={};Z.attribute=rt,rt&&rt.data&&(Z.data=rt.data),O[G]=Z,B++}r.attributes=O,r.attributesNum=B,r.index=U}function _(){let P=r.newAttributes;for(let L=0,I=P.length;L<I;L++)P[L]=0}function g(P){f(P,0)}function f(P,L){let I=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;I[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),O[P]!==L&&(i.vertexAttribDivisor(P,L),O[P]=L)}function v(){let P=r.newAttributes,L=r.enabledAttributes;for(let I=0,U=L.length;I<U;I++)L[I]!==P[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function w(P,L,I,U,O,k,B){B===!0?i.vertexAttribIPointer(P,L,I,O,k):i.vertexAttribPointer(P,L,I,U,O,k)}function M(P,L,I,U){_();let O=U.attributes,k=I.getAttributes(),B=L.defaultAttributeValues;for(let q in k){let G=k[q];if(G.location>=0){let $=O[q];if($===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let rt=$.normalized,Z=$.itemSize,pt=t.get($);if(pt===void 0)continue;let H=pt.buffer,at=pt.type,ut=pt.bytesPerElement,tt=at===i.INT||at===i.UNSIGNED_INT||$.gpuType===Wl;if($.isInterleavedBufferAttribute){let lt=$.data,Et=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Xt=$.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let wt=0;wt<G.locationSize;wt++)f(G.location+wt,lt.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let wt=0;wt<G.locationSize;wt++)g(G.location+wt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let wt=0;wt<G.locationSize;wt++)w(G.location+wt,Z/G.locationSize,at,rt,Et*ut,(Xt+Z/G.locationSize*wt)*ut,tt)}else{if($.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)f(G.location+lt,$.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let lt=0;lt<G.locationSize;lt++)w(G.location+lt,Z/G.locationSize,at,rt,Z*ut,Z/G.locationSize*lt*ut,tt)}}else if(B!==void 0){let rt=B[q];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(G.location,rt);break;case 3:i.vertexAttrib3fv(G.location,rt);break;case 4:i.vertexAttrib4fv(G.location,rt);break;default:i.vertexAttrib1fv(G.location,rt)}}}}v()}function y(){R();for(let P in n){let L=n[P];for(let I in L){let U=L[I];for(let O in U){let k=U[O];for(let B in k)h(k[B].object),delete k[B];delete U[O]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let I in L){let U=L[I];for(let O in U){let k=U[O];for(let B in k)h(k[B].object),delete k[B];delete U[O]}}delete n[P.id]}function x(P){for(let L in n){let I=n[L];for(let U in I){let O=I[U];if(O[P.id]===void 0)continue;let k=O[P.id];for(let B in k)h(k[B].object),delete k[B];delete O[P.id]}}}function b(P){for(let L in n){let I=n[L],U=P.isInstancedMesh===!0?P.id:0,O=I[U];if(O!==void 0){for(let k in O){let B=O[k];for(let q in B)h(B[q].object),delete B[q];delete O[k]}delete I[U],Object.keys(I).length===0&&delete n[L]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function I_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function P_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==zn&&x!==In&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:y,samples:S}}function L_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,w=v*4,M=f.clippingState||null;l.value=M,M=h(m,d,w,p);for(let y=0;y!==w;++y)M[y]=e[y];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let f=p+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,M=p;w!==_;++w,M+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var tp=256,D_=3,N_=20,yp=256,Mp=16,U_=3,F_=new N,O_=new Ut,ws=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=F_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(O_));let g=new Hr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tp,Ec(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===Ss?this._setSize(t.image.length===0?tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dc(t,!1,!1),n=Math.log2(t)-D_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B_(),this._integrationMaterial=z_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-U_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function B_(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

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
	`)}function z_(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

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
	`)}function k_(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N_}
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
	`)}function G_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===no||p===io)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new po(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===no||p===io,_=p===ji||p===Ss;if(m||_){let g=e.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new ws(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ws(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===no?d.mapping=ji:p===io&&(d.mapping=Ss),d}function l(d){let p=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function V_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ti("WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(m){let _=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,w=g.count>=65535?Dr:Lr,M=new w(Math.ceil(v/3)*6,1),y=M.array;if(_!==null){let x=_.array;f=_.version;for(let b=0,R=0;b<v;b+=3){let E=x[b+0],P=x[b+1],L=x[b+2];y[R++]=E,y[R++]=P,y[R++]=P,y[R++]=L,y[R++]=L,y[R++]=E}}else{f=g.version;for(let x=0,b=0;x<v;x+=3){let R=x+0,E=x+1,P=x+2;y[b++]=R,y[b++]=E,y[b++]=E,y[b++]=P,y[b++]=P,y[b++]=R}}M.version=f;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function d(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function W_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let _=0;for(let g=0;g<p;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q_(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;p===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let M=o.attributes.position.count*w,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*y*4*u),x=new Ra(S,M,y,u);x.type=In,x.needsUpdate=!0;let b=w*4;for(let E=0;E<u;E++){let P=g[E],L=f[E],I=v[E],U=M*y*4*E;for(let O=0;O<P.count;O++){let k=O*b;p===!0&&(s.fromBufferAttribute(P,O),S[U+k+0]=s.x,S[U+k+1]=s.y,S[U+k+2]=s.z,S[U+k+3]=0),m===!0&&(s.fromBufferAttribute(L,O),S[U+k+4]=s.x,S[U+k+5]=s.y,S[U+k+6]=s.z,S[U+k+7]=0),_===!0&&(s.fromBufferAttribute(I,O),S[U+k+8]=s.x,S[U+k+9]=s.y,S[U+k+10]=s.z,S[U+k+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ot(M,y)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Y_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Z_={[su]:"LINEAR_TONE_MAPPING",[ru]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[ou]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[eo]:"NEUTRAL_TONE_MAPPING",[lu]:"CUSTOM_TONE_MAPPING"};function J_(i,t,e,n,s,r){let a=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Wt(h,u),p=new Hs(-1,1,1,-1,0,1),m=null,_=null,g=!1,f,v=null,w=[],M=!1,y=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<w.length;b++){let R=w[b];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new yn(x,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(x,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new $i(x,b),r===!0&&(c.format=Pi,c.type=Ys)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<w.length;E++){let P=w[E];P.setSize&&P.setSize(x,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===Ii&&w.length===0)return!1;if(v=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&S.setRenderTarget(a),f=S.toneMapping,S.toneMapping=Ii,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=f,g=!0;let x=performance.now(),b=(x-y)/1e3;y=x;let R=a,E=o;for(let P=0;P<w.length;P++){let L=w[P];L.enabled!==!1&&(L.render(S,E,R,b),L.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,u.defines={},ge.getTransfer(m)===Pe&&(u.defines.SRGB_TRANSFER="");let P=Z_[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(v),S.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Sp=new Nn,bp=new $i(1,1),wp=new Fa(1),Tp=new Ra,Ap=new Sl,Ep=new Ua,ep=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);function Jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uc(i,t){let e=np[t];e===void 0&&(e=new Int32Array(t),np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function t1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),hn(e,n)}}function e1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;sp.set(n),i.uniformMatrix3fv(this.addr,!1,sp),hn(e,n)}}function n1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),hn(e,n)}}function i1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function o1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Fc(i){return i.version===0&&(i.compareFunction=yu,i.needsUpdate=!0),i}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(bp):r=Sp,e.setTexture2D(t||r,s)}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ap,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(wp):r=Ep,e.setTextureCube(t||r,s)}function p1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tp,s)}function m1(i){switch(i){case 5126:return $_;case 35664:return K_;case 35665:return Q_;case 35666:return j_;case 35674:return t1;case 35675:return e1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return o1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return p1}}function g1(i,t){i.uniform1fv(this.addr,t)}function x1(i,t){let e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function _1(i,t){let e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function v1(i,t){let e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function y1(i,t){let e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M1(i,t){let e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S1(i,t){let e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b1(i,t){i.uniform1iv(this.addr,t)}function w1(i,t){i.uniform2iv(this.addr,t)}function T1(i,t){i.uniform3iv(this.addr,t)}function A1(i,t){i.uniform4iv(this.addr,t)}function E1(i,t){i.uniform1uiv(this.addr,t)}function R1(i,t){i.uniform2uiv(this.addr,t)}function C1(i,t){i.uniform3uiv(this.addr,t)}function I1(i,t){i.uniform4uiv(this.addr,t)}function P1(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fc(bp):a=Sp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function L1(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ap,r[a])}function D1(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fc(wp):a=Ep;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function N1(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tp,r[a])}function U1(i){switch(i){case 5126:return g1;case 35664:return x1;case 35665:return _1;case 35666:return v1;case 35674:return y1;case 35675:return M1;case 35676:return S1;case 5124:case 35670:return b1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return E1;case 36294:return R1;case 36295:return C1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return N1}}var Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m1(e.type)}},Lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U1(e.type)}},Du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function ap(i,t){i.seq.push(t),i.map[t.id]=t}function F1(i,t,e){let n=i.name,s=n.length;for(Ru.lastIndex=0;;){let r=Ru.exec(n),a=Ru.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ap(e,c===void 0?new Pu(o,i,t):new Lu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Du(o),ap(e,u)),e=u}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);F1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function op(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O1=37297,B1=0;function z1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var lp=new re;function k1(i){ge._getMatrix(lp,ge.workingColorSpace,i);let t=`mat3( ${lp.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+z1(i.getShaderSource(t),o)}else return r}function G1(i,t){let e=k1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V1={[su]:"Linear",[ru]:"Reinhard",[au]:"Cineon",[ou]:"ACESFilmic",[cu]:"AgX",[eo]:"Neutral",[lu]:"Custom"};function H1(i,t){let e=V1[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pc=new N;function W1(){ge.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),t=Pc.y.toFixed(4),e=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function q1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fo(i){return i!==""}function hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(Z1,J1)}function J1(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(i){return i.replace($1,K1)}function K1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Q1={[Ws]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function j1(i){return Q1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tv={[Ss]:"ENVMAP_MODE_REFRACTION"};function ev(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nv={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function iv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nv[i.combine]||"ENVMAP_BLENDING_NONE"}function sv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=j1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ev(e),u=iv(e),d=X1(e),p=q1(r),m=s.createProgram(),_,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fo).join(`
`),g.length>0&&(g+=`
`)):(_=[fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),g=[fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ii?H1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,G1("linearToOutputTexel",e.outputColorSpace),W1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),a=Nu(a),a=hp(a,e),a=up(a,e),o=Nu(o),o=hp(o,e),o=up(o,e),a=dp(a),o=dp(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=f+_+a,w=f+g+o,M=op(s,s.VERTEX_SHADER,v),y=op(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,y),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(y)||"",U=P.trim(),O=L.trim(),k=I.trim(),B=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,y);else{let G=cp(s,M,"vertex"),$=cp(s,y,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+G+`
`+$)}else U!==""?$t("WebGLProgram: Program Info Log:",U):(O===""||k==="")&&(q=!1);q&&(E.diagnostics={runnable:B,programLog:U,vertexShader:{log:O,prefix:_},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(y),x=new Yr(s,m),b=Y1(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,O1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=y,this}var rv=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fu(t),e.set(t,n)),n}},Fu=class{constructor(t){this.id=rv++,this.code=t,this.usedTimes=0}};function av(i){return i===bs||i===lo||i===co}function ov(i,t,e,n,s,r){let a=new Cr,o=new Uu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,R,E,P,L){let I=E.fog,U=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||O,k),q=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,rt=$!==void 0?$.length:0,Z=0;U.morphAttributes.position!==void 0&&(Z=1),U.morphAttributes.normal!==void 0&&(Z=2),U.morphAttributes.color!==void 0&&(Z=3);let pt,H,at,ut;if(q){let Ct=Di[q];pt=Ct.vertexShader,H=Ct.fragmentShader}else{pt=x.vertexShader,H=x.fragmentShader;let Ct=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,Ct,ce),at=Ct.id,ut=ce.id}let tt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Et=P.isInstancedMesh===!0,Xt=P.isBatchedMesh===!0,wt=!!x.map,Lt=!!x.matcap,Ot=!!B,nt=Ot&&B.isPMREMTexture===!0,vt=!!x.aoMap,ct=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,qt=!!x.displacementMap,Ft=!!x.emissiveMap,Qt=!!x.metalnessMap,se=!!x.roughnessMap,jt=x.anisotropy>0,z=x.clearcoat>0,Fe=x.diffuseRoughness>0,ae=x.dispersion>0,Me=x.retroreflectivity>0,yt=x.iridescence>0,Le=x.sheen>0,zt=x.transmission>0,Yt=jt&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,X=z&&!!x.clearcoatRoughnessMap,dt=Fe&&!!x.diffuseRoughnessMap,st=yt&&!!x.iridescenceMap,V=yt&&!!x.iridescenceThicknessMap,et=Le&&!!x.sheenColorMap,J=Le&&!!x.sheenRoughnessMap,K=!!x.specularMap,_t=!!x.specularColorMap,Rt=!!x.specularIntensityMap,D=zt&&!!x.transmissionMap,j=zt&&!!x.thicknessMap,ht=!!x.gradientMap,it=!!x.alphaMap,xt=x.alphaTest>0,Mt=!!x.alphaHash,Ht=!!x.extensions,gt=Ii;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let ie=nt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Gt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:pt,fragmentShader:H,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Xt,batchingColor:Xt&&P._colorsTexture!==null,instancing:Et,instancingColor:Et&&P.instanceColor!==null,instancingMorph:Et&&P.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:wt,matcap:Lt,envMap:Ot,envMapMode:Ot&&B.mapping,envMapPMREM:nt,envMapMaxLod:nt?ie.length-1:null,envMapSize:nt?ie[0].width:null,aoMap:vt,lightMap:ct,bumpMap:Pt,normalMap:St,displacementMap:qt,emissiveMap:Ft,normalMapObjectSpace:St&&x.normalMapType===If,normalMapTangentSpace:St&&x.normalMapType===ho,packedNormalMap:St&&x.normalMapType===ho&&av(x.normalMap.format),metalnessMap:Qt,roughnessMap:se,anisotropy:jt,anisotropyMap:Yt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Fe,diffuseRoughnessMap:dt,dispersion:ae,retroreflection:Me,iridescence:yt,iridescenceMap:st,iridescenceThicknessMap:V,sheen:Le,sheenColorMap:et,sheenRoughnessMap:J,specularMap:K,specularColorMap:_t,specularIntensityMap:Rt,transmission:zt,transmissionMap:D,thicknessMap:j,gradientMap:ht,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:xt,alphaHash:Mt,combine:x.combine,mapUv:wt&&p(x.map.channel),aoMapUv:vt&&p(x.aoMap.channel),lightMapUv:ct&&p(x.lightMap.channel),bumpMapUv:Pt&&p(x.bumpMap.channel),normalMapUv:St&&p(x.normalMap.channel),displacementMapUv:qt&&p(x.displacementMap.channel),emissiveMapUv:Ft&&p(x.emissiveMap.channel),metalnessMapUv:Qt&&p(x.metalnessMap.channel),roughnessMapUv:se&&p(x.roughnessMap.channel),anisotropyMapUv:Yt&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:V&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:_t&&p(x.specularColorMap.channel),specularIntensityMapUv:Rt&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:j&&p(x.thicknessMap.channel),alphaMapUv:it&&p(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(St||jt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(wt||it),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===je,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(b,x),f(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function f(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],R;if(b){let E=Di[b];R=Cc.clone(E.uniforms)}else R=x.uniforms;return R}function w(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new sv(i,b,x,s),c.push(R),h.set(b,R)),R}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:y,programs:c,dispose:S}}function lv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,_,g,f){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:f},i[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=f),t++,v}function l(d,p,m,_,g,f,v){v.reversedDepth===!0&&(g=-g);let w=o(d,p,m,_,g,f);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(d,p,m,_,g,f){let v=o(d,p,m,_,g,f);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||cv),n.length>1&&n.sort(p||pp),s.length>1&&s.sort(p||pp)}function u(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function hv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new mp,i.set(n,[a])):s>=r.length?(a=new mp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ut};break;case"SpotLight":e={position:new N,direction:new N,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fv=0;function pv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mv(i){let t=new uv,e=dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new le,a=new le;function o(c){let h=0,u=0,d=0,p=0,m=0,_=0,g=0,f=0,v=0,w=0,M=0,y=0,S=0,x=0,b=0,R=0;c.sort(pv);for(let P=0,L=c.length;P<L;P++){let I=c[P],U=I.color,O=I.intensity,k=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=B;let rt=G.getViewportCount();for(let Z=0;Z<rt;Z++)n.sunShadowMatrix[_+Z]=G.getMatrix(Z),n.sunShadowCascade[_+Z]=G._cascadeData[Z];_+=rt,m++}n.sun[p]=q,p++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=I.shadow.matrix,y++}n.directional[g]=q,g++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(U).multiplyScalar(O),q.distance=k,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[v]=q;let G=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,G.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=G.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=B,x++}v++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(U).multiplyScalar(O),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=q,w++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,n.pointShadow[f]=$,n.pointShadowMap[f]=B,n.pointShadowMatrix[f]=I.shadow.matrix,S++}n.point[f]=q,f++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(O),q.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[M]=q,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==p||E.directionalLength!==g||E.pointLength!==f||E.spotLength!==v||E.rectAreaLength!==w||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==y||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=f,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=p,E.directionalLength=g,E.pointLength=f,E.spotLength=v,E.rectAreaLength=w,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=y,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=b,n.version=fv++)}function l(c,h){let u=0,d=0,p=0,m=0,_=0,g=0,f=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let y=n.sun[u];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),d++}else if(M.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:n}}function gp(i){let t=new mv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gp(i),t.set(s,[o])):r>=a.length?(o=new gp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`,vv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],yv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],xp=new le,uo=new N,Cu=new N;function Mv(i,t,e){let n=new ms,s=new ot,r=new ot,a=new xe,o=new Gr,l=new Il,c={},h=e.maxTextureSize,u={[ys]:ln,[ln]:ys,[je]:je},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:xv,fragmentShader:_v}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Wt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let f=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===af&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Xs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=f!==this.type;I&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=S.length;U<O;U++){let k=S[U],B=k.shadow;if(B===void 0){$t("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Wr){if(k.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new yn(s.x,s.y,{format:bs,type:Fn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new $i(s.x,s.y,In),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=Ei,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qe,B.map.depthTexture.magFilter=qe}else k.isPointLight?(B.map=new po(s.x),B.map.depthTexture=new Fa(s.x,mi)):(B.map=new yn(s.x,s.y),B.map.depthTexture=new $i(s.x,s.y,mi)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=Ei,this.type===Ws?(B.map.depthTexture.compareFunction=G?vu:_u,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qe,B.map.depthTexture.magFilter=qe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,b);let rt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Z=0;Z<$;Z++){let pt=B.getCamera(Z);if(k.isPointLight){let H=B.camera,at=B.matrix,ut=k.distance||H.far;ut!==H.far&&(H.far=ut,H.updateProjectionMatrix()),uo.setFromMatrixPosition(k.matrixWorld),H.position.copy(uo),Cu.copy(H.position),Cu.add(vv[Z]),H.up.copy(yv[Z]),H.lookAt(Cu),H.updateMatrixWorld(),at.makeTranslation(-uo.x,-uo.y,-uo.z),xp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),B._frustum.setFromProjectionMatrix(xp,H.coordinateSystem,H.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(B.map),i.clear());let H=B.getViewport(Z);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),L.viewport(a)}n=B.getFrustum(Z),M(x,b,pt,k,rt,this.type)}B.isPointLightShadow!==!0&&this.type===Wr&&v(B,b),B.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,P)};function v(S,x){let b=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new yn(s.x,s.y,{format:bs,type:Fn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,p,_,null)}function w(S,x,b,R){let E=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=E.uuid,I=x.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let O=U[I];O===void 0&&(O=E.clone(),U[I]=O,x.addEventListener("dispose",y)),E=O}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Wr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=b}return E}function M(S,x,b,R,E,P){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Wr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=t.update(S),O=S.material;if(Array.isArray(O)){let k=U.groups;for(let B=0,q=k.length;B<q;B++){let G=k[B],$=O[G.materialIndex];if($&&$.visible){let rt=w(S,$,R,P);S.onBeforeShadow(i,S,x,b,U,rt,G),i.renderBufferDirect(b,null,U,rt,S,G),S.onAfterShadow(i,S,x,b,U,rt,G)}}}else if(O.visible){let k=w(S,O,R,P);S.onBeforeShadow(i,S,x,b,U,k,null),i.renderBufferDirect(b,null,U,k,S,null),S.onAfterShadow(i,S,x,b,U,k,null)}}let I=S.children;for(let U=0,O=I.length;U<O;U++)M(I[U],x,b,R,E,P)}function y(S){S.target.removeEventListener("dispose",y);for(let b in c){let R=c[b],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Sv(i,t){function e(){let D=!1,j=new xe,ht=null,it=new xe(0,0,0,0);return{setMask:function(xt){ht!==xt&&!D&&(i.colorMask(xt,xt,xt,xt),ht=xt)},setLocked:function(xt){D=xt},setClear:function(xt,Mt,Ht,gt,ie){ie===!0&&(xt*=gt,Mt*=gt,Ht*=gt),j.set(xt,Mt,Ht,gt),it.equals(j)===!1&&(i.clearColor(xt,Mt,Ht,gt),it.copy(j))},reset:function(){D=!1,ht=null,it.set(-1,0,0,0)}}}function n(){let D=!1,j=!1,ht=null,it=null,xt=null;return{setReversed:function(Mt){if(j!==Mt){let Ht=t.get("EXT_clip_control");Mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),j=Mt;let gt=xt;xt=null,this.setClear(gt)}},getReversed:function(){return j},setTest:function(Mt){Mt?lt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(Mt){ht!==Mt&&!D&&(i.depthMask(Mt),ht=Mt)},setFunc:function(Mt){if(j&&(Mt=kf[Mt]),it!==Mt){switch(Mt){case ul:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=Mt}},setLocked:function(Mt){D=Mt},setClear:function(Mt){xt!==Mt&&(xt=Mt,j&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){D=!1,ht=null,it=null,xt=null,j=!1}}}function s(){let D=!1,j=null,ht=null,it=null,xt=null,Mt=null,Ht=null,gt=null,ie=null;return{setTest:function(Gt){D||(Gt?lt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Gt){j!==Gt&&!D&&(i.stencilMask(Gt),j=Gt)},setFunc:function(Gt,Ct,ce){(ht!==Gt||it!==Ct||xt!==ce)&&(i.stencilFunc(Gt,Ct,ce),ht=Gt,it=Ct,xt=ce)},setOp:function(Gt,Ct,ce){(Mt!==Gt||Ht!==Ct||gt!==ce)&&(i.stencilOp(Gt,Ct,ce),Mt=Gt,Ht=Ct,gt=ce)},setLocked:function(Gt){D=Gt},setClear:function(Gt){ie!==Gt&&(i.clearStencil(Gt),ie=Gt)},reset:function(){D=!1,j=null,ht=null,it=null,xt=null,Mt=null,Ht=null,gt=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],_=null,g=!1,f=null,v=null,w=null,M=null,y=null,S=null,x=null,b=new Ut(0,0,0),R=0,E=!1,P=null,L=null,I=null,U=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=q>=2);let $=null,rt={},Z=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),H=new xe().fromArray(Z),at=new xe().fromArray(pt);function ut(D,j,ht,it){let xt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(D,Mt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<ht;Ht++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(j+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Mt}let tt={};tt[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Tr),St(!1),qt(jh),lt(i.CULL_FACE),ct(Xs);function lt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Xt(D,j){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[D]===j?!1:(i.bindFramebuffer(D,j),d[D]=j,!0)}function wt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Lt(D,j){let ht=m,it=!1;if(D){ht=p.get(j),ht===void 0&&(ht=[],p.set(j,ht));let xt=D.textures;if(ht.length!==xt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Ht=xt.length;Mt<Ht;Mt++)ht[Mt]=i.COLOR_ATTACHMENT0+Mt;ht.length=xt.length,it=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,it=!0);it&&i.drawBuffers(ht)}function Ot(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let nt={[qs]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};nt[hf]=i.MIN,nt[uf]=i.MAX;let vt={[df]:i.ZERO,[ff]:i.ONE,[pf]:i.SRC_COLOR,[nu]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[iu]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(D,j,ht,it,xt,Mt,Ht,gt,ie,Gt){if(D===Xs){g===!0&&(Et(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),D!==of){if(D!==f||Gt!==E){if((v!==qs||y!==qs)&&(i.blendEquation(i.FUNC_ADD),v=qs,y=qs),Gt)switch(D){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}w=null,M=null,S=null,x=null,b.set(0,0,0),R=0,f=D,E=Gt}return}xt=xt||j,Mt=Mt||ht,Ht=Ht||it,(j!==v||xt!==y)&&(i.blendEquationSeparate(nt[j],nt[xt]),v=j,y=xt),(ht!==w||it!==M||Mt!==S||Ht!==x)&&(i.blendFuncSeparate(vt[ht],vt[it],vt[Mt],vt[Ht]),w=ht,M=it,S=Mt,x=Ht),(gt.equals(b)===!1||ie!==R)&&(i.blendColor(gt.r,gt.g,gt.b,ie),b.copy(gt),R=ie),f=D,E=!1}function Pt(D,j){D.side===je?Et(i.CULL_FACE):lt(i.CULL_FACE);let ht=D.side===ln;j&&(ht=!ht),St(ht),D.blending===Xr&&D.transparent===!1?ct(Xs):ct(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let it=D.stencilWrite;o.setTest(it),it&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Qt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function qt(D){D!==sf?(lt(i.CULL_FACE),D!==L&&(D===jh?i.cullFace(i.BACK):D===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),L=D}function Ft(D){D!==I&&(B&&i.lineWidth(D),I=D)}function Qt(D,j,ht){D?(lt(i.POLYGON_OFFSET_FILL),(U!==j||O!==ht)&&(U=j,O=ht,a.getReversed()&&(j=-j,ht=-ht),i.polygonOffset(j,ht))):Et(i.POLYGON_OFFSET_FILL)}function se(D){D?lt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function jt(D){D===void 0&&(D=i.TEXTURE0+k-1),$!==D&&(i.activeTexture(D),$=D)}function z(D,j,ht){ht===void 0&&($===null?ht=i.TEXTURE0+k-1:ht=$);let it=rt[ht];it===void 0&&(it={type:void 0,texture:void 0},rt[ht]=it),(it.type!==D||it.texture!==j)&&($!==ht&&(i.activeTexture(ht),$=ht),i.bindTexture(D,j||tt[D]),it.type=D,it.texture=j)}function Fe(){let D=rt[$];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function yt(){try{i.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Le(){try{i.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function X(){try{i.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function dt(){try{i.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function st(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function V(D,j){u[D]!==j&&(i.pixelStorei(D,j),u[D]=j)}function et(D){H.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function J(D){at.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function K(D,j){let ht=c.get(j);ht===void 0&&(ht=new WeakMap,c.set(j,ht));let it=ht.get(D);it===void 0&&(it=i.getUniformBlockIndex(j,D.name),i.uniformBlockBinding(j,it,it),ht.set(D,it))}function _t(D,j,ht){let xt=c.get(j).get(D);l[xt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,ht),l[xt]=ht)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,rt={},d={},l={},p=new WeakMap,m=[],_=null,g=!1,f=null,v=null,w=null,M=null,y=null,S=null,x=null,b=new Ut(0,0,0),R=0,E=!1,P=null,L=null,I=null,U=null,O=null,H.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Et,bindFramebuffer:Xt,getBoundFramebuffer:wt,drawBuffers:Lt,useProgram:Ot,setBlending:ct,setMaterial:Pt,setFlipSided:St,setCullFace:qt,setLineWidth:Ft,setPolygonOffset:Qt,setScissorTest:se,activeTexture:jt,bindTexture:z,unbindTexture:Fe,compressedTexImage2D:ae,compressedTexImage3D:Me,texImage2D:X,texImage3D:dt,pixelStorei:V,getParameter:st,updateUBOMapping:K,uniformBlockBinding:_t,texStorage2D:C,texStorage3D:T,texSubImage2D:yt,texSubImage3D:Le,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:et,viewport:J,reset:Rt}}function bv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,T){return g?new OffscreenCanvas(C,T):Ta("canvas")}function v(C,T,X){let dt=1,st=Yt(C);if((st.width>X||st.height>X)&&(dt=X/Math.max(st.width,st.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let V=Math.floor(dt*st.width),et=Math.floor(dt*st.height);d===void 0&&(d=f(V,et));let J=T?f(V,et):d;return J.width=V,J.height=et,J.getContext("2d").drawImage(C,0,0,V,et),$t("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+V+"x"+et+")."),J}else return"data"in C&&$t("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function w(C){return C.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,T,X,dt,st,V=!1){if(C!==null){if(i[C]!==void 0)return i[C];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et;dt&&(et=t.get("EXT_texture_norm16"),et||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8),X===i.UNSIGNED_SHORT&&et&&(J=et.R16_EXT),X===i.SHORT&&et&&(J=et.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),T===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8),X===i.UNSIGNED_SHORT&&et&&(J=et.RG16_EXT),X===i.SHORT&&et&&(J=et.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&et&&(J=et.RGB16_EXT),X===i.SHORT&&et&&(J=et.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let K=V?wa:ge.getTransfer(st);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=K===Pe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&et&&(J=et.RGBA16_EXT),X===i.SHORT&&et&&(J=et.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,T){let X;return C?T===null||T===mi||T===Ys?X=i.DEPTH24_STENCIL8:T===In?X=i.DEPTH32F_STENCIL8:T===qr&&(X=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===Ys?X=i.DEPTH_COMPONENT24:T===In?X=i.DEPTH_COMPONENT32F:T===qr&&(X=i.DEPTH_COMPONENT16),X}function b(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==qe&&C.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),_.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function P(C){I(C.target)}function L(C){U(C.target)}function I(C){C.removeEventListener("dispose",P),E(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function U(C){C.removeEventListener("dispose",L),E(C),q(C)}function O(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):I(T))}m.clear(),u.clear()}function k(C){let T=n.get(C);if(T.__webglInit===void 0)return;let X=C.source,dt=p.get(X);if(dt){let st=dt[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&B(C),Object.keys(dt).length===0&&p.delete(X)}n.remove(C)}function B(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let X=C.source,dt=p.get(X);delete dt[T.__cacheKey],a.memory.textures--}function q(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&I(X),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let V=0;V<T.__webglFramebuffer[st].length;V++)i.deleteFramebuffer(T.__webglFramebuffer[st][V]);else i.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)i.deleteFramebuffer(T.__webglFramebuffer[st]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let dt=C.textures;for(let st=0,V=dt.length;st<V;st++){let et=n.get(dt[st]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(dt[st])}n.remove(C)}let G=0;function $(){G=0}function rt(){return G}function Z(C){G=C}function pt(){let C=G;return C>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function H(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function at(C,T){let X=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let dt=C.image;if(dt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function ut(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ct(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function tt(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ct(X,C,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function lt(C,T){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Pt(X,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Et={[fs]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},Xt={[qe]:i.NEAREST,[Hl]:i.NEAREST_MIPMAP_NEAREST,[uu]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Rf]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},wt={[Lf]:i.NEVER,[yu]:i.ALWAYS,[Df]:i.LESS,[_u]:i.LEQUAL,[Nf]:i.EQUAL,[vu]:i.GEQUAL,[Uf]:i.GREATER,[Ff]:i.NOTEQUAL};function Lt(C,T){let X=T.magFilter,dt=T.minFilter;if(T.type===In&&T.format!==Ei&&T.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((X!==qe||dt!==qe&&dt!==Hl)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=qe,dt=dt!==qe&&dt!==vn&&T.mipmaps.length>0?Hl:qe),i.texParameteri(C,i.TEXTURE_WRAP_S,Et[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Et[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Et[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Xt[X]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Xt[dt]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==uu&&T.minFilter!==ts||T.type===In&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ot(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),R(T));let dt=T.source,st=p.get(dt);st===void 0&&(st={},p.set(dt,st));let V=H(T);if(V!==C.__cacheKey){st[V]===void 0&&(st[V]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[V].usedTimes++;let et=st[C.__cacheKey];et!==void 0&&(st[C.__cacheKey].usedTimes--,et.usedTimes===0&&B(T)),C.__cacheKey=V,C.__webglTexture=st[V].texture}return X}function nt(C,T,X){return Math.floor(Math.floor(C/X)/T)}function vt(C,T,X,dt){let V=C.updateRanges;if(V.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,dt,T.data);else{V.sort((Rt,D)=>Rt.start-D.start);let et=0;for(let Rt=1;Rt<V.length;Rt++){let D=V[et],j=V[Rt],ht=D.start+D.count,it=nt(j.start,T.width,4),xt=nt(D.start,T.width,4);j.start<=ht+1&&it===xt&&nt(j.start+j.count-1,T.width,4)===it?D.count=Math.max(D.count,j.start+j.count-D.start):(++et,V[et]=j)}V.length=et+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,D=V.length;Rt<D;Rt++){let j=V[Rt],ht=Math.floor(j.start/4),it=Math.ceil(j.count/4),xt=ht%T.width,Mt=Math.floor(ht/T.width),Ht=it,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,xt,Mt,Ht,gt,X,dt,T.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function ct(C,T,X){let dt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=i.TEXTURE_3D);let st=Ot(C,T),V=T.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+X);let et=n.get(V);if(V.version!==et.__version||st===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let gt=ge.getPrimaries(ge.workingColorSpace),ie=T.colorSpace===es?null:ge.getPrimaries(T.colorSpace),Gt=T.colorSpace===es||gt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=v(T.image,!1,s.maxTextureSize);K=zt(T,K);let _t=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),D=S(T.internalFormat,_t,Rt,T.normalized,T.colorSpace,T.isVideoTexture);Lt(dt,T);let j,ht=T.mipmaps,it=T.isVideoTexture!==!0,xt=et.__version===void 0||st===!0,Mt=V.dataReady,Ht=b(T,K);if(T.isDepthTexture)D=x(T.format===Pi,T.type),xt&&(it?e.texStorage2D(i.TEXTURE_2D,1,D,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,_t,Rt,null));else if(T.isDataTexture)if(ht.length>0){it&&xt&&e.texStorage2D(i.TEXTURE_2D,Ht,D,ht[0].width,ht[0].height);for(let gt=0,ie=ht.length;gt<ie;gt++)j=ht[gt],it?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,_t,Rt,j.data):e.texImage2D(i.TEXTURE_2D,gt,D,j.width,j.height,0,_t,Rt,j.data);T.generateMipmaps=!1}else it?(xt&&e.texStorage2D(i.TEXTURE_2D,Ht,D,K.width,K.height),Mt&&vt(T,K,_t,Rt)):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,_t,Rt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,D,ht[0].width,ht[0].height,K.depth);for(let gt=0,ie=ht.length;gt<ie;gt++)if(j=ht[gt],T.format!==ei)if(_t!==null)if(it){if(Mt)if(T.layerUpdates.size>0){let Gt=Eu(j.width,j.height,T.format,T.type);for(let Ct of T.layerUpdates){let ce=j.data.subarray(Ct*Gt/j.data.BYTES_PER_ELEMENT,(Ct+1)*Gt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Ct,j.width,j.height,1,_t,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,K.depth,_t,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,D,j.width,j.height,K.depth,0,j.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,K.depth,_t,Rt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,D,j.width,j.height,K.depth,0,_t,Rt,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{it&&xt&&e.texStorage2D(i.TEXTURE_2D,Ht,D,ht[0].width,ht[0].height);for(let gt=0,ie=ht.length;gt<ie;gt++)j=ht[gt],T.format!==ei?_t!==null?it?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,D,j.width,j.height,0,j.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,_t,Rt,j.data):e.texImage2D(i.TEXTURE_2D,gt,D,j.width,j.height,0,_t,Rt,j.data)}else if(T.isDataArrayTexture)if(it){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,D,K.width,K.height,K.depth),Mt)if(T.layerUpdates.size>0){let gt=Eu(K.width,K.height,T.format,T.type);for(let ie of T.layerUpdates){let Gt=K.data.subarray(ie*gt/K.data.BYTES_PER_ELEMENT,(ie+1)*gt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,K.width,K.height,1,_t,Rt,Gt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,_t,Rt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,_t,Rt,K.data);else if(T.isData3DTexture)it?(xt&&e.texStorage3D(i.TEXTURE_3D,Ht,D,K.width,K.height,K.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,_t,Rt,K.data)):e.texImage3D(i.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,_t,Rt,K.data);else if(T.isFramebufferTexture){if(xt)if(it)e.texStorage2D(i.TEXTURE_2D,Ht,D,K.width,K.height);else{let gt=K.width,ie=K.height;for(let Gt=0;Gt<Ht;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,D,gt,ie,0,_t,Rt,null),gt>>=1,ie>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==gt){gt.appendChild(K),u.add(T),gt.onpaint=ce=>{let Ye=ce.changedElements;for(let xn of u)Ye.includes(xn.image)&&(xn.needsUpdate=!0)},gt.requestPaint();return}let ie;try{ie=gt.getElementImageDefaultSize(K)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;gt.requestPaint();return}let Gt=Math.ceil(ie.width),Ct=Math.ceil(ie.height);if(Gt===0||Ct===0)return;(xt||C.__width!==Gt||C.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Gt,C.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Gt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(it&&xt){let gt=Yt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Ht,D,gt.width,gt.height)}for(let gt=0,ie=ht.length;gt<ie;gt++)j=ht[gt],it?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,_t,Rt,j):e.texImage2D(i.TEXTURE_2D,gt,D,_t,Rt,j);T.generateMipmaps=!1}else if(it){if(xt){let gt=Yt(K);e.texStorage2D(i.TEXTURE_2D,Ht,D,gt.width,gt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Rt,K)}else e.texImage2D(i.TEXTURE_2D,0,D,_t,Rt,K);w(T)&&T.mipmapsAutoUpdate===!0&&M(dt),et.__version=V.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Pt(C,T,X){if(T.image.length!==6)return;let dt=Ot(C,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let V=n.get(st);if(st.version!==V.__version||dt===!0){e.activeTexture(i.TEXTURE0+X);let et=ge.getPrimaries(ge.workingColorSpace),J=T.colorSpace===es?null:ge.getPrimaries(T.colorSpace),K=T.colorSpace===es||et===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Ct=0;Ct<6;Ct++)!_t&&!Rt?D[Ct]=v(T.image[Ct],!0,s.maxCubemapSize):D[Ct]=Rt?T.image[Ct].image:T.image[Ct],D[Ct]=zt(T,D[Ct]);let j=D[0],ht=r.convert(T.format,T.colorSpace),it=r.convert(T.type),xt=S(T.internalFormat,ht,it,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,Ht=V.__version===void 0||dt===!0,gt=st.dataReady,ie=b(T,j);Lt(i.TEXTURE_CUBE_MAP,T);let Gt;if(T.isDepthTexture){if(xt=x(T.format===Pi,T.type),Ht)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,j.width,j.height,0,ht,it,null)}else if(_t){Mt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,xt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){Gt=D[Ct].mipmaps;for(let ce=0;ce<Gt.length;ce++){let Ye=Gt[ce];T.format!==ei?ht!==null?Mt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce,0,0,Ye.width,Ye.height,ht,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce,xt,Ye.width,Ye.height,0,Ye.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce,0,0,Ye.width,Ye.height,ht,it,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce,xt,Ye.width,Ye.height,0,ht,it,Ye.data)}}}else{if(Gt=T.mipmaps,Mt&&Ht){Gt.length>0&&ie++;let Ct=Yt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,xt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Rt){Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,D[Ct].width,D[Ct].height,ht,it,D[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,D[Ct].width,D[Ct].height,0,ht,it,D[Ct].data);for(let ce=0;ce<Gt.length;ce++){let xn=Gt[ce].image[Ct].image;Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce+1,0,0,xn.width,xn.height,ht,it,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce+1,xt,xn.width,xn.height,0,ht,it,xn.data)}}else{Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ht,it,D[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,ht,it,D[Ct]);for(let ce=0;ce<Gt.length;ce++){let Ye=Gt[ce];Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce+1,0,0,ht,it,Ye.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce+1,xt,ht,it,Ye.image[Ct])}}}w(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),V.__version=st.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function St(C,T,X,dt,st,V){let et=r.convert(X.format,X.colorSpace),J=r.convert(X.type),K=S(X.internalFormat,et,J,X.normalized,X.colorSpace),_t=n.get(T),Rt=n.get(X);if(Rt.__renderTarget=T,!_t.__hasExternalTextures){let D=Math.max(1,T.width>>V),j=Math.max(1,T.height>>V);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,V,K,D,j,T.depth,0,et,J,null):e.texImage2D(st,V,K,D,j,0,et,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,st,Rt.__webglTexture,0,Me(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,st,Rt.__webglTexture,V),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(C,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let dt=T.depthTexture,st=dt&&dt.isDepthTexture?dt.type:null,V=x(T.stencilBuffer,st),et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),V,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),V,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,V,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,C)}else{let dt=T.textures;for(let st=0;st<dt.length;st++){let V=dt[st],et=r.convert(V.format,V.colorSpace),J=r.convert(V.type),K=S(V.internalFormat,et,J,V.normalized,V.colorSpace);yt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),K,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(C,T,X){let dt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let V=dt?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||V.width!==T.width||V.height!==T.height)&&(V.width=T.width,V.height=T.height,T.depthTexture.needsUpdate=!0),dt?lt(T.depthTexture,0):at(T.depthTexture,0);let et=st.__webglTexture,J=Me(T),K=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,_t=T.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ei)yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,K,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,_t,K,et,0);else if(T.depthTexture.format===Pi)yt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,K,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,_t,K,et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(C){let T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",st)};dt.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=dt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let dt=0;dt<6;dt++)Ft(T.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],C,0):Ft(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=i.createRenderbuffer(),qt(T.__webglDepthbuffer[dt],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=T.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,V)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),qt(T.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,V)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(C,T,X){let dt=n.get(C);T!==void 0&&St(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Qt(C)}function jt(C){let T=C.texture,X=n.get(C),dt=n.get(T);C.addEventListener("dispose",L),R(C);let st=C.textures,V=C.isWebGLCubeRenderTarget===!0,et=st.length>1;if(et||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=T.version,a.memory.textures++),V){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)X.__webglFramebuffer[J][K]=i.createFramebuffer()}else X.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)X.__webglFramebuffer[J]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(et)for(let J=0,K=st.length;J<K;J++){let _t=n.get(st[J]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&yt(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<st.length;J++){let K=st[J];X.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let _t=r.convert(K.format,K.colorSpace),Rt=r.convert(K.type),D=S(K.internalFormat,_t,Rt,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),j=Me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,X.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)St(X.__webglFramebuffer[J][K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else St(X.__webglFramebuffer[J],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(et){for(let J=0,K=st.length;J<K;J++){let _t=st[J],Rt=n.get(_t),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Rt.__webglTexture),Lt(D,_t),St(X.__webglFramebuffer,C,_t,i.COLOR_ATTACHMENT0+J,D,0),w(_t)&&M(D)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,dt.__webglTexture),Lt(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)St(X.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,J,K);else St(X.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,J,0);w(T)?M(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Qt(C)}function z(C){let T=C.textures;for(let X=0,dt=T.length;X<dt;X++){let st=T[X];if(w(st)&&st.mipmapsAutoUpdate===!0){let V=y(C),et=n.get(st).__webglTexture;e.bindTexture(V,et),M(V),e.unbindTexture()}}}let Fe=[];function ae(C){if(C.samples>0){if(yt(C)===!1){let T=C.textures,X=C.width,dt=C.height,st=i.COLOR_BUFFER_BIT,V=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(C),J=T.length>1;if(J)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[_t]);let Rt=n.get(T[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,X,dt,0,0,X,dt,st,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Fe.push(V),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,et.__webglColorRenderbuffer[_t]);let Rt=n.get(T[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Me(C){return Math.min(s.maxSamples,C.samples)}function yt(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function zt(C,T){let X=C.colorSpace,dt=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==ba&&X!==es&&(ge.getTransfer(X)===Pe?(dt!==ei||st!==zn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",X)),T}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=$,this.getTextureUnits=rt,this.setTextureUnits=Z,this.setTexture2D=at,this.setTexture2DArray=ut,this.setTexture3D=tt,this.setTextureCube=lt,this.rebindTextures=se,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=yt,this.dispose=O}function wv(i,t){function e(n,s=es){let r,a=ge.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===fu)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===gu)return i.ALPHA;if(n===xu)return i.RGB;if(n===ei)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===so||n===ro||n===ao||n===oo)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Ql||n===jl||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===lo||n===ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return r.COMPRESSED_R11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lo)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Tc||n===co||n===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",g=new Ou,f={},v=e.getContextAttributes(),w=null,M=null,y=[],S=[],x=new ot,b=null,R=null,E=new _n;E.viewport=new xe;let P=new _n;P.viewport=new xe;let L=[E,P],I=new Gl,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let at=y[H];return at===void 0&&(at=new Ir,y[H]=at),at.getTargetRaySpace()},this.getControllerGrip=function(H){let at=y[H];return at===void 0&&(at=new Ir,y[H]=at),at.getGripSpace()},this.getHand=function(H){let at=y[H];return at===void 0&&(at=new Ir,y[H]=at),at.getHandSpace()};function k(H){let at=S.indexOf(H.inputSource);if(at===-1)return;let ut=y[at];ut!==void 0&&(ut.update(H.inputSource,H.frame,c||a),ut.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let H=0;H<y.length;H++){let at=S[H];at!==null&&(S[H]=null,y[H].disconnect(at))}U=null,O=null,g.reset();for(let H in f)delete f[H];if(t.setRenderTarget(w),p=null,d=null,u=null,s=null,M=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,tt=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?Pi:Ei,tt=v.stencil?Ys:mi);let Et={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new yn(d.textureWidth,d.textureHeight,{format:ei,type:zn,depthTexture:new $i(d.textureWidth,d.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new yn(p.framebufferWidth,p.framebufferHeight,{format:ei,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(H){for(let at=0;at<H.removed.length;at++){let ut=H.removed[at],tt=S.indexOf(ut);tt>=0&&(S[tt]=null,y[tt].disconnect(ut))}for(let at=0;at<H.added.length;at++){let ut=H.added[at],tt=S.indexOf(ut);if(tt===-1){for(let Et=0;Et<y.length;Et++)if(Et>=S.length){S.push(ut),tt=Et;break}else if(S[Et]===null){S[Et]=ut,tt=Et;break}if(tt===-1)break}let lt=y[tt];lt&&lt.connect(ut)}}function G(H,at){at===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(at.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let at=H.near,ut=H.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),I.near=P.near=E.near=at,I.far=P.far=E.far=ut,(U!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,O=I.far),I.layers.mask=H.layers.mask|6,E.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let tt=H.parent,lt=I.cameras;G(I,tt);for(let Et=0;Et<lt.length;Et++)G(lt[Et],tt);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),$(H,I,tt)};function $(H,at,ut){ut===null?H.matrix.copy(at.matrixWorld):(H.matrix.copy(ut.matrixWorld),H.matrix.invert(),H.matrix.multiply(at.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(at.projectionMatrix),H.projectionMatrixInverse.copy(at.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ea*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(H){return f[H]};let rt=null;function Z(H,at){if(h=at.getViewerPose(c||a),m=at,h!==null){let ut=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let tt=!1;ut.length!==I.cameras.length&&(I.cameras.length=0,tt=!0);for(let wt=0;wt<ut.length;wt++){let Lt=ut[wt],Ot=null;if(p!==null)Ot=p.getViewport(Lt);else{let vt=u.getViewSubImage(d,Lt);Ot=vt.viewport,wt===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let nt=L[wt];nt===void 0&&(nt=new _n,nt.layers.enable(wt),nt.viewport=new xe,L[wt]=nt),nt.matrix.fromArray(Lt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Lt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),wt===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),tt===!0&&I.cameras.push(nt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let wt=u.getDepthInformation(ut[0]);wt&&wt.isValid&&wt.texture&&g.init(wt,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let wt=0;wt<ut.length;wt++){let Lt=ut[wt].camera;if(Lt){let Ot=f[Lt];Ot||(Ot=new Oa,f[Lt]=Ot);let nt=u.getCameraImage(Lt);Ot.sourceTexture=nt}}}}for(let ut=0;ut<y.length;ut++){let tt=S[ut],lt=y[ut];tt!==null&&lt!==void 0&&lt.update(tt,at,c||a)}rt&&rt(H,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}let pt=new _p;pt.setAnimationLoop(Z),this.setAnimationLoop=function(H){rt=H},this.dispose=function(){}}},Ev=new le,Rp=new re;Rp.set(-1,0,0,0,1,0,0,0,1);function Rv(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,wu(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,v,w,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,v,w):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===ln&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===ln&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=t.get(f),w=v.envMap,M=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rp),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=w*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,v){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let v=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cv(i,t,e,n){let s={},r={};function a(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let y=w.program;n.updateUBOMapping(v,y);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let w=i.createBuffer(),M=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,y),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,x=M.length;S<x;S++){let b=M[S];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)h(b[R],S,R,y);else h(b,S,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,y){if(d(v,w,M,y)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let E=x[R],P=_(E,!0);u(E,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function d(v,w,M,y){let S=v.value,x=w+"_"+M;if(Array.isArray(S)){y[x]===void 0&&(y[x]=[]);let b=y[x],R=!1;for(let E=0;E<S.length;E++)p(S[E],b,E)===!0&&(R=!0);return R}return p(S,y,x)}function p(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let y=w[M];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function m(v){let w=v.uniforms,M=0,y=16;for(let x=0,b=w.length;x<b;x++){let R=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,P=R.length;E<P;E++){let L=R[E],I=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(w[x])||Array.isArray(L.value),O=M;for(let B=0,q=I.length;B<q;B++){let G=I[B],$=_(G,U),rt=M%y,Z=rt%$.boundary,pt=rt+Z;M+=Z,pt!==0&&y-pt<$.storage&&(M+=y-pt),B===0&&(O=M),M+=$.storage}let k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((M-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let S=M%y;return S>0&&(M+=y-S),v.__size=M,v.__cache={},this}function _(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var Iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Pv(){return Li===null&&(Li=new ps(Iv,16,16,bs,Fn),Li.name="DFG_LUT",Li.minFilter=vn,Li.magFilter=vn,Li.wrapS=wi,Li.wrapT=wi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Nc=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=zn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=p,g=new Set([$l,Jl,Zl]),f=new Set([zn,mi,qr,Ys,Xl,ql]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,S=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,L=null,I=null,U=null,O=null;this._outputColorSpace=on;let k=0,B=0,q=null,G=-1,$=null,rt=new xe,Z=new xe,pt=null,H=new Ut(0),at=0,ut=e.width,tt=e.height,lt=1,Et=null,Xt=null,wt=new xe(0,0,ut,tt),Lt=new xe(0,0,ut,tt),Ot=!1,nt=new ms,vt=new bl,ct=!1,Pt=!1,St=new le,qt=new N,Ft=new xe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function jt(){return q===null?lt:1}let z=n;function Fe(A,F){return e.getContext(A,F)}let ae,Me,yt,Le,zt,Yt,C,T,X,dt,st,V,et,J,K,_t,Rt,D,j,ht,it,xt,Mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){let F="webgl2";if(z=Fe(F,A),z===null)throw Fe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(A){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Jt("WebGLRenderer: "+A.message),A}function Ht(){ae=new V_(z),ae.init(),it=new wv(z,ae),Me=new P_(z,ae,t,it),yt=new Sv(z,ae),Me.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),I=z.createFramebuffer(),U=z.createFramebuffer(),O=z.createFramebuffer(),Le=new X_(z),zt=new lv,Yt=new bv(z,ae,yt,zt,Me,it,Le),C=new G_(E),T=new W0(z),xt=new C_(z,T),X=new H_(z,T,Le,xt),dt=new Y_(z,X,T,xt,Le),D=new q_(z,Me,Yt),K=new L_(zt),st=new ov(E,C,ae,Me,xt,K),V=new Rv(E,zt),et=new hv,J=new gv(ae),Rt=new R_(E,C,yt,dt,m,l),_t=new Mv(E,dt,Me),Mt=new Cv(z,Le,Me,yt),j=new I_(z,ae,Le),ht=new W_(z,ae,Le),Le.programs=st.programs,E.capabilities=Me,E.extensions=ae,E.properties=zt,E.renderLists=et,E.shadowMap=_t,E.state=yt,E.info=Le}_!==zn&&(R=new J_(_,e.width,e.height,o,s,r));let gt=new Bu(E,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(A){A===void 0||A===lt||(lt=A,this.setSize(ut,tt,!1))},this.getSize=function(A){return A.set(ut,tt)},this.setSize=function(A,F,Q=!0){if(gt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=A,tt=F,e.width=Math.floor(A*lt),e.height=Math.floor(F*lt),Q===!0&&(e.style.width=A+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(ut*lt,tt*lt).floor()},this.setDrawingBufferSize=function(A,F,Q){ut=A,tt=F,lt=Q,e.width=Math.floor(A*Q),e.height=Math.floor(F*Q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(_===zn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(rt)},this.getViewport=function(A){return A.copy(wt)},this.setViewport=function(A,F,Q,W){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,F,Q,W),yt.viewport(rt.copy(wt).multiplyScalar(jt()).round())},this.getScissor=function(A){return A.copy(Lt)},this.setScissor=function(A,F,Q,W){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,F,Q,W),yt.scissor(Z.copy(Lt).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(A){yt.setScissorTest(Ot=A)},this.setOpaqueSort=function(A){Et=A},this.setTransparentSort=function(A){Xt=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Q=!0){let W=0;if(A){let Y=!1;if(q!==null){let bt=q.texture.format;Y=g.has(bt)}if(Y){let bt=q.texture.type,Bt=f.has(bt),At=Rt.getClearColor(),Dt=Rt.getClearAlpha(),Zt=At.r,ne=At.g,me=At.b;Bt?(v[0]=Zt,v[1]=ne,v[2]=me,v[3]=Dt,z.clearBufferuiv(z.COLOR,0,v)):(w[0]=Zt,w[1]=ne,w[2]=me,w[3]=Dt,z.clearBufferiv(z.COLOR,0,w))}else W|=z.COLOR_BUFFER_BIT}F&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),R!==null&&R.dispose(),Rt.dispose(),et.dispose(),J.dispose(),Yt.dispose(),zt.dispose(),C.dispose(),dt.dispose(),X.dispose(),xt.dispose(),Mt.dispose(),st.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",sr),gt.removeEventListener("sessionend",zi),dn.stop()};function ie(A){A.preventDefault(),Aa("WebGLRenderer: Context Lost."),P=!0}function Gt(){Aa("WebGLRenderer: Context Restored."),P=!1;let A=Le.autoReset,F=_t.enabled,Q=_t.autoUpdate,W=_t.needsUpdate,Y=_t.type;Ht(),Le.autoReset=A,_t.enabled=F,_t.autoUpdate=Q,_t.needsUpdate=W,_t.type=Y}function Ct(A){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ce(A){let F=A.target;F.removeEventListener("dispose",ce),Ye(F)}function Ye(A){xn(A),zt.remove(A)}function xn(A){let F=zt.get(A).programs;F!==void 0&&(F.forEach(function(Q){st.releaseProgram(Q)}),(A.isShaderMaterial||A.isNodeMaterial)&&st.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Q,W,Y,bt){F===null&&(F=Qt);let Bt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,At=aa(A,F,Q,W,Y);yt.setMaterial(W,Bt);let Dt=Q.index,Zt=1;if(W.wireframe===!0){if(Dt=X.getWireframeAttribute(Q),Dt===void 0)return;Zt=2}let ne=Q.drawRange,me=Q.attributes.position,Vt=ne.start*Zt,pe=(ne.start+ne.count)*Zt;bt!==null&&(Vt=Math.max(Vt,bt.start*Zt),pe=Math.min(pe,(bt.start+bt.count)*Zt)),Dt!==null?(Vt=Math.max(Vt,0),pe=Math.min(pe,Dt.count)):me!=null&&(Vt=Math.max(Vt,0),pe=Math.min(pe,me.count));let Ze=pe-Vt;if(Ze<0||Ze===1/0)return;xt.setup(Y,W,At,Q,Dt);let Oe,Ne=j;if(Dt!==null&&(Oe=T.get(Dt),Ne=ht,Ne.setIndex(Oe)),Y.isMesh)W.wireframe===!0?(yt.setLineWidth(W.wireframeLinewidth*jt()),Ne.setMode(z.LINES)):Ne.setMode(z.TRIANGLES);else if(Y.isLine){let Tn=W.linewidth;Tn===void 0&&(Tn=1),yt.setLineWidth(Tn*jt()),Y.isLineSegments?Ne.setMode(z.LINES):Y.isLineLoop?Ne.setMode(z.LINE_LOOP):Ne.setMode(z.LINE_STRIP)}else Y.isPoints?Ne.setMode(z.POINTS):Y.isSprite&&Ne.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Tn=Y._multiDrawStarts,kt=Y._multiDrawCounts,Ln=Y._multiDrawCount,Re=Dt?T.get(Dt).bytesPerElement:1,Ds=zt.get(W).currentProgram.getUniforms();for(let An=0;An<Ln;An++)Ds.setValue(z,"_gl_DrawID",An),Ne.render(Tn[An]/Re,kt[An])}else if(Y.isInstancedMesh)Ne.renderInstances(Vt,Ze,Y.count);else if(Q.isInstancedBufferGeometry){let Tn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,kt=Math.min(Q.instanceCount,Tn);Ne.renderInstances(Vt,Ze,kt)}else Ne.render(Vt,Ze)};function vi(A,F,Q,W){L!==null&&A.isNodeMaterial&&L.setObject(W,A),ct===!0&&K.setState(A,Q,!1),A.transparent===!0&&A.side===je&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,Ee(A,F,W),A.side=ys,A.needsUpdate=!0,Ee(A,F,W),A.side=je):Ee(A,F,W)}this.compile=function(A,F,Q=null){Q===null&&(Q=A),L!==null&&L.renderStart(A,F,Q),S=J.get(Q),S.init(F),b.push(S),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),A!==Q&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Pt=this.localClippingEnabled,ct=K.init(this.clippingPlanes,Pt),ct===!0&&K.setGlobalState(this.clippingPlanes,F),L!==null&&_t.render(S.state.shadowsArray,Q,F);let W=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Bt=0;Bt<bt.length;Bt++){let At=bt[Bt];vi(At,Q,F,Y),W.add(At)}else vi(bt,Q,F,Y),W.add(bt)}),S=b.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(A,F,Q=null){let W=this.compile(A,F,Q);return new Promise(Y=>{function bt(){if(W.forEach(function(Bt){let Dt=zt.get(Bt).currentProgram;(Dt===void 0||Dt.isReady())&&W.delete(Bt)}),W.size===0){Y(A);return}setTimeout(bt,10)}ae.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let oi=null;function Eo(A){oi&&oi(A)}function sr(){dn.stop()}function zi(){dn.start()}let dn=new _p;dn.setAnimationLoop(Eo),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(A){oi=A,gt.setAnimationLoop(A),A===null?dn.stop():dn.start()},gt.addEventListener("sessionstart",sr),gt.addEventListener("sessionend",zi),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(A,F);let Q=gt.enabled===!0&&gt.isPresenting===!0,W=R!==null&&(q===null||Q)&&R.begin(E,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,q),S=J.get(A,b.length),S.init(F),S.state.textureUnits=Yt.getTextureUnits(),b.push(S),St.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?vt.setFromArrayCamera(F):nt.setFromProjectionMatrix(St,$n,F.reversedDepth),Pt=this.localClippingEnabled,ct=K.init(this.clippingPlanes,Pt),y=et.get(A,x.length),y.init(),x.push(y),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Bt=E.xr.getDepthSensingMesh();Bt!==null&&os(Bt,F,-1/0,E.sortObjects)}os(A,F,0,E.sortObjects),y.finish(),L!==null&&L.updateLights(S.state.lightsArray),E.sortObjects===!0&&y.sort(Et,Xt),se=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,se&&Rt.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&K.beginShadows();let Y=S.state.shadowsArray;if(_t.render(Y,A,F),ct===!0&&K.endShadows(),(W&&R.hasRenderPass())===!1){let Bt=y.opaque,At=y.transmissive;if(S.setupLights(),F.isArrayCamera){let Dt=F.cameras;if(At.length>0)for(let Zt=0,ne=Dt.length;Zt<ne;Zt++){let me=Dt[Zt];mt(Bt,At,A,me)}se&&Rt.render(A);for(let Zt=0,ne=Dt.length;Zt<ne;Zt++){let me=Dt[Zt];rr(y,A,me,me.viewport)}}else At.length>0&&mt(Bt,At,A,F),se&&Rt.render(A),rr(y,A,F)}q!==null&&B===0&&(Yt.updateMultisampleRenderTarget(q),Yt.updateRenderTargetMipmap(q)),W&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),xt.resetDefaultState(),G=-1,$=null,b.pop(),b.length>0?(S=b[b.length-1],Yt.setTextureUnits(S.state.textureUnits),ct===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,L!==null&&L.renderEnd()};function os(A,F,Q,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Bt=F.isArrayCamera?vt:nt;if(!A.frustumCulled||A.intersectsFrustum(Bt)){W&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(St);let At=dt.update(A),Dt=A.material;Dt.visible&&y.push(A,At,Dt,Q,Ft.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Bt=F.isArrayCamera?vt:nt;if(!A.frustumCulled||A.intersectsFrustum(Bt)){let At=dt.update(A),Dt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ft.copy(At.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(St)),Array.isArray(Dt)){let Zt=At.groups;for(let ne=0,me=Zt.length;ne<me;ne++){let Vt=Zt[ne],pe=Dt[Vt.materialIndex];pe&&pe.visible&&y.push(A,At,pe,Q,Ft.z,Vt,F)}}else Dt.visible&&y.push(A,At,Dt,Q,Ft.z,null,F)}}}let bt=A.children;for(let Bt=0,At=bt.length;Bt<At;Bt++)os(bt[Bt],F,Q,W)}function rr(A,F,Q,W){let{opaque:Y,transmissive:bt,transparent:Bt}=A;S.setupLightsView(Q),ct===!0&&K.setGlobalState(E.clippingPlanes,Q),W&&yt.viewport(rt.copy(W)),Y.length>0&&Tt(Y,F,Q),bt.length>0&&Tt(bt,F,Q),Bt.length>0&&Tt(Bt,F,Q),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function mt(A,F,Q,W){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Vt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new yn(1,1,{generateMipmaps:!0,type:Vt?Fn:zn,minFilter:ts,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let bt=S.state.transmissionRenderTarget[W.id],Bt=W.viewport||rt;bt.setSize(Bt.z*E.transmissionResolutionScale,Bt.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),Dt=E.getActiveCubeFace(),Zt=E.getActiveMipmapLevel();E.setRenderTarget(bt),E.getClearColor(H),at=E.getClearAlpha(),at<1&&E.setClearColor(16777215,.5),E.clear(),se&&Rt.render(Q);let ne=E.toneMapping;E.toneMapping=Ii;let me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),ct===!0&&K.setGlobalState(E.clippingPlanes,W),Tt(A,Q,W),Yt.updateMultisampleRenderTarget(bt),Yt.updateRenderTargetMipmap(bt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let pe=0,Ze=F.length;pe<Ze;pe++){let Oe=F[pe],{object:Ne,geometry:Tn,material:kt,group:Ln}=Oe;if(kt.side===je&&Ne.layers.test(W.layers)){let Re=kt.side;kt.side=ln,kt.needsUpdate=!0,be(Ne,Q,W,Tn,kt,Ln),kt.side=Re,kt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Yt.updateMultisampleRenderTarget(bt),Yt.updateRenderTargetMipmap(bt))}E.setRenderTarget(At,Dt,Zt),E.setClearColor(H,at),me!==void 0&&(W.viewport=me),E.toneMapping=ne}function Tt(A,F,Q){let W=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,bt=A.length;Y<bt;Y++){let Bt=A[Y],{object:At,geometry:Dt,group:Zt}=Bt,ne=Bt.material;ne.allowOverride===!0&&W!==null&&(ne=W),At.layers.test(Q.layers)&&be(At,F,Q,Dt,ne,Zt)}}function be(A,F,Q,W,Y,bt){L!==null&&Y.isNodeMaterial&&L.setObject(A,Y),A.onBeforeRender(E,F,Q,W,Y,bt),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(E,F,Q,W,A,bt),Y.transparent===!0&&Y.side===je&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,E.renderBufferDirect(Q,F,W,Y,A,bt),Y.side=ys,Y.needsUpdate=!0,E.renderBufferDirect(Q,F,W,Y,A,bt),Y.side=je):E.renderBufferDirect(Q,F,W,Y,A,bt),A.onAfterRender(E,F,Q,W,Y,bt)}function we(A){let F=0;for(let Q of A)Q.texture!==null&&F++;return F}function Ee(A,F,Q){F.isScene!==!0&&(F=Qt);let W=zt.get(A),Y=S.state.lights,bt=S.state.shadowsArray,Bt=Y.state.version,At=st.getParameters(A,Y.state,bt,F,Q,S.state.lightProbeGridArray),Dt=st.getProgramCacheKey(At),Zt=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let ne=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,ne),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",ce),Zt=new Map,W.programs=Zt,W.programVariants=new Map);let me=Zt.get(Dt);if(me!==void 0){if(W.currentProgram===me&&W.lightsStateVersion===Bt)return fn(A,At),me}else At.uniforms=st.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Q,At),A.onBeforeCompile(At,E),me=st.acquireProgram(At,Dt),Zt.set(Dt,me),W.uniforms=At.uniforms;let Vt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=K.uniform),fn(A,At),W.needsLights=ki(A),W.lightsStateVersion=Bt,W.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.sunLights.value=Y.state.sun,Vt.sunLightShadows.value=Y.state.sunShadow,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Vt.sunShadowCascade.value=Y.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=we(S.state.lightProbeGridArray),W.currentProgram=me,W.uniformsList=null,me}function Ke(A,F,Q,W,Y){let bt=zt.get(A),Bt=bt.currentProgram.id+","+W+","+Y,At=bt.programVariants.get(Bt);return At===void 0?(At=Ee(A,F,Q),bt.programVariants.set(Bt,At)):(bt.currentProgram=At,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=Y),At}function He(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Yr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function fn(A,F){let Q=zt.get(A);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function aa(A,F,Q,W,Y){F.isScene!==!0&&(F=Qt),Yt.resetTextureUnits();let bt=F.fog,Bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,At=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ge.workingColorSpace,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Zt=C.get(W.envMap||Bt,Dt),ne=W.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,me=!!Q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Vt=!!Q.morphAttributes.position,pe=!!Q.morphAttributes.normal,Ze=!!Q.morphAttributes.color,Oe=Ii;W.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Oe=E.toneMapping);let Ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Tn=Ne!==void 0?Ne.length:0,kt=zt.get(W),Ln=S.state.lights;if(ct===!0&&(Pt===!0||A!==$)){let ke=A===$&&W.id===G;K.setState(W,A,ke)}let Re=!1,Ds=!1;W.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Ln.state.version||Y.isBatchedMesh&&kt.batching===!1||!Y.isBatchedMesh&&kt.batching===!0||Y.isBatchedMesh&&kt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&kt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&kt.instancing===!1||!Y.isInstancedMesh&&kt.instancing===!0||Y.isSkinnedMesh&&kt.skinning===!1||!Y.isSkinnedMesh&&kt.skinning===!0||Y.isInstancedMesh&&kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&kt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&kt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&kt.instancingMorph===!1&&Y.morphTexture!==null||kt.envMap!==Zt||W.fog===!0&&kt.fog!==bt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==K.numPlanes||kt.numIntersection!==K.numIntersection)||kt.vertexAlphas!==ne||kt.vertexTangents!==me||kt.morphTargets!==Vt||kt.morphNormals!==pe||kt.morphColors!==Ze||kt.morphTargetsCount!==Tn||kt.numLightProbeGrids!==we(S.state.lightProbeGridArray)?Re=!0:(kt.outputColorSpace!==At||kt.toneMapping!==Oe)&&(Ds=!0):(Re=!0,kt.__version=W.version);let An=kt.currentProgram;(Re===!0||Ds===!0)&&(An=Ds===!0?Ke(W,F,Y,At,Oe):Ee(W,F,Y),L&&W.isNodeMaterial&&L.onUpdateProgram(W,An,kt));let Ro=!1,ls=!1,Ns=!1,Te=An.getUniforms(),pn=kt.uniforms;if(yt.useProgram(An.program)&&(Ro=!0,ls=!0,Ns=!0),W.id!==G&&(G=W.id,ls=!0),Ro||$!==A){yt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Te.setValue(z,"projectionMatrix",A.projectionMatrix),Te.setValue(z,"viewMatrix",A.matrixWorldInverse);let an=Te.map.cameraPosition;an!==void 0&&an.setValue(z,qt.setFromMatrixPosition(A.matrixWorld)),Me.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Te.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,ls=!0,Ns=!0)}if(kt.needsLights&&(Ln.state.sunShadowMap.length>0&&Te.setValue(z,"sunShadowMap",Ln.state.sunShadowMap,Yt),Ln.state.directionalShadowMap.length>0&&Te.setValue(z,"directionalShadowMap",Ln.state.directionalShadowMap,Yt),Ln.state.spotShadowMap.length>0&&Te.setValue(z,"spotShadowMap",Ln.state.spotShadowMap,Yt),Ln.state.pointShadowMap.length>0&&Te.setValue(z,"pointShadowMap",Ln.state.pointShadowMap,Yt)),Y.isSkinnedMesh){Te.setOptional(z,Y,"bindMatrix"),Te.setOptional(z,Y,"bindMatrixInverse");let ke=Y.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Te.setValue(z,"boneTexture",ke.boneTexture,Yt))}Y.isBatchedMesh&&(Te.setOptional(z,Y,"batchingTexture"),Te.setValue(z,"batchingTexture",Y._matricesTexture,Yt),Te.setOptional(z,Y,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",Y._indirectTexture,Yt),Te.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",Y._colorsTexture,Yt));let li=Q.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&D.update(Y,Q,An),(ls||kt.receiveShadow!==Y.receiveShadow)&&(kt.receiveShadow=Y.receiveShadow,Te.setValue(z,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(pn.envMapIntensity.value=F.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Pv()),ls){if(Te.setValue(z,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&yi(pn,Ns),bt&&W.fog===!0&&V.refreshFogUniforms(pn,bt),V.refreshMaterialUniforms(pn,W,lt,tt,S.state.transmissionRenderTarget[A.id]),kt.needsLights&&kt.numLightProbeGrids>0){let ke=M,an=0;for(let Mi of S.state.lightProbeGridArray)Mi.texture!==null&&(ke.textures[an]=Mi.texture,ke.min[an]=Mi.boundingBox.min,ke.max[an]=Mi.boundingBox.max,ke.resolution[an]=Mi.resolution,ke.intensity[an]=Mi.intensity,an++);for(let Mi in ke)ke[Mi].length=an;pn.probesSH.value=ke.textures,pn.probesMin.value=ke.min,pn.probesMax.value=ke.max,pn.probesResolution.value=ke.resolution,pn.probesIntensity.value=ke.intensity}Yr.upload(z,He(kt),pn,Yt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Yr.upload(z,He(kt),pn,Yt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Te.setValue(z,"center",Y.center),Te.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Te.setValue(z,"normalMatrix",Y.normalMatrix),Te.setValue(z,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let ke=W.uniformsGroups;for(let an=0,Mi=ke.length;an<Mi;an++){let hd=ke[an];Mt.update(hd,An),Mt.bind(hd,An)}}return An}function yi(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ki(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,F,Q){let W=zt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=F,zt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Q=zt.get(A);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Q=0){q=A,k=F,B=Q;let W=null,Y=!1,bt=!1;if(A){let At=zt.get(A);if(At.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,At.__webglFramebuffer),rt.copy(A.viewport),Z.copy(A.scissor),pt=A.scissorTest,yt.viewport(rt),yt.scissor(Z),yt.setScissorTest(pt),G=-1;return}else if(At.__webglFramebuffer===void 0)Yt.setupRenderTarget(A);else if(At.__hasExternalTextures)Yt.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ne=A.depthTexture;if(At.__boundDepthTexture!==ne){if(ne!==null&&zt.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(A)}}let Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(bt=!0);let Zt=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[F])?W=Zt[F][Q]:W=Zt[F],Y=!0):A.samples>0&&Yt.useMultisampledRTT(A)===!1?W=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?W=Zt[Q]:W=Zt,rt.copy(A.viewport),Z.copy(A.scissor),pt=A.scissorTest}else rt.copy(wt).multiplyScalar(lt).round(),Z.copy(Lt).multiplyScalar(lt).round(),pt=Ot;if(Q!==0&&(W=I),yt.bindFramebuffer(z.FRAMEBUFFER,W)&&yt.drawBuffers(A,W),yt.viewport(rt),yt.scissor(Z),yt.setScissorTest(pt),Y){let At=zt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,At.__webglTexture,Q)}else if(bt){let At=F;for(let Dt=0;Dt<A.textures.length;Dt++){let Zt=zt.get(A.textures[Dt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Dt,Zt.__webglTexture,Q,At)}}else if(A!==null&&Q!==0){let At=zt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,Q)}G=-1};function oa(A){let F=zt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Me.textureFormatReadable(A.format),F.__typeReadable=Me.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Q,W,Y,bt,Bt,At=0){if(!(A&&A.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Zt=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);try{let ne=A.textures[At],me=ne.format,Vt=ne.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let pe=oa(ne);if(pe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&Q>=0&&Q<=A.height-Y&&z.readPixels(F,Q,W,Y,it.convert(me),it.convert(Vt),bt)}finally{yt.bindFramebuffer(z.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,F,Q,W,Y,bt,Bt,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(F>=0&&F<=A.width-W&&Q>=0&&Q<=A.height-Y){let Zt=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let ne=A.textures[At],me=ne.format,Vt=ne.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let pe=oa(ne);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ze),z.bufferData(z.PIXEL_PACK_BUFFER,bt.byteLength,z.STREAM_READ),z.readPixels(F,Q,W,Y,it.convert(me),it.convert(Vt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(z.READ_FRAMEBUFFER,Zt);let Oe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await zf(z,Oe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ze),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ze),z.deleteSync(Oe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Q=0){let W=Math.pow(2,-Q),Y=Math.floor(A.image.width*W),bt=Math.floor(A.image.height*W),Bt=F!==null?F.x:0,At=F!==null?F.y:0;Yt.setTexture2D(A,0),yt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Bt,At,Y,bt),yt.unbindTexture()},this.copyTextureToTexture=function(A,F,Q=null,W=null,Y=0,bt=0){let Bt,At,Dt,Zt,ne,me,Vt,pe,Ze,Oe=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(Q!==null)Bt=Q.max.x-Q.min.x,At=Q.max.y-Q.min.y,Dt=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,ne=Q.min.y,me=Q.isBox3?Q.min.z:0;else{let Te=Math.pow(2,-Y);Bt=Math.floor(A.width*Te),At=Math.floor(A.height*Te),A.isDataArrayTexture?Dt=Oe.depth:A.isData3DTexture?Dt=Math.floor(Oe.depth*Te):Dt=1,Zt=0,ne=0,me=0}W!==null?(Vt=W.x,pe=W.y,Ze=W.z):(Vt=0,pe=0,Ze=0);let Ne=it.convert(F.format),Tn=it.convert(F.type),kt;F.isData3DTexture?(Yt.setTexture3D(F,0),kt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Yt.setTexture2DArray(F,0),kt=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(F,0),kt=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Ln=yt.getParameter(z.UNPACK_ROW_LENGTH),Re=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ds=yt.getParameter(z.UNPACK_SKIP_PIXELS),An=yt.getParameter(z.UNPACK_SKIP_ROWS),Ro=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Zt),yt.pixelStorei(z.UNPACK_SKIP_ROWS,ne),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,me);let ls=A.isDataArrayTexture||A.isData3DTexture,Ns=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let Te=zt.get(A),pn=zt.get(F),li=zt.get(Te.__renderTarget),ke=zt.get(pn.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,li.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let an=0;an<Dt;an++)ls&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,Y,me+an),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,bt,Ze+an)),z.blitFramebuffer(Zt,ne,Zt+Bt,ne+At,Vt,pe,Vt+Bt,pe+At,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||zt.has(A)){let Te=zt.get(A),pn=zt.get(F);yt.bindFramebuffer(z.READ_FRAMEBUFFER,U),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let li=0;li<Dt;li++)ls?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.__webglTexture,Y,me+li):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,Y),Ns?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,bt,Ze+li):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,bt),Y!==0?z.blitFramebuffer(Zt,ne,Zt+Bt,ne+At,Vt,pe,Vt+Bt,pe+At,z.COLOR_BUFFER_BIT,z.NEAREST):Ns?z.copyTexSubImage3D(kt,bt,Vt,pe,Ze+li,Zt,ne,Bt,At):z.copyTexSubImage2D(kt,bt,Vt,pe,Zt,ne,Bt,At);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ns?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(kt,bt,Vt,pe,Ze,Bt,At,Dt,Ne,Tn,Oe.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(kt,bt,Vt,pe,Ze,Oe.width,Oe.height,Dt,Ne,Oe.data):z.texSubImage3D(kt,bt,Vt,pe,Ze,Bt,At,Dt,Ne,Tn,Oe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,bt,Vt,pe,Bt,At,Ne,Tn,Oe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,bt,Vt,pe,Oe.width,Oe.height,Ne,Oe.data):z.texSubImage2D(z.TEXTURE_2D,bt,Vt,pe,Bt,At,Ne,Tn,Oe);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Ln),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ds),yt.pixelStorei(z.UNPACK_SKIP_ROWS,An),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ro),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(kt),yt.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&Yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Yt.setTextureCube(A,0):A.isData3DTexture?Yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Yt.setTexture2DArray(A,0):Yt.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){k=0,B=0,q=null,yt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var mo=new N;function ni(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(t),mo[n]=0,mo.normalize();let c=.5*a/(a+o),h=1-mo.angleTo(i)/l;return Math.sign(mo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Oc=class i extends ti{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,_=new N,g=.5/a;for(let f=0,v=0;f<u.length;f+=3,v+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/m)){case 0:_.set(1,0,0),p[v+0]=ni(_,c,"z","y",r,n),p[v+1]=1-ni(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[v+0]=1-ni(_,c,"z","y",r,n),p[v+1]=1-ni(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[v+0]=1-ni(_,c,"x","z",r,t),p[v+1]=ni(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[v+0]=1-ni(_,c,"x","z",r,t),p[v+1]=1-ni(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[v+0]=1-ni(_,c,"x","y",r,t),p[v+1]=1-ni(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[v+0]=ni(_,c,"x","y",r,t),p[v+1]=1-ni(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Bc=class extends Yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ti;t.deleteAttribute("uv");let e=new _e({side:ln}),n=new _e,s=new Qi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Wt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new pi(t,n,6),o=new Be;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Wt(t,$r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Wt(t,$r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Wt(t,$r(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Wt(t,$r(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Wt(t,$r(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Wt(t,$r(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function $r(i){return new Za({color:0,emissive:16777215,emissiveIntensity:i})}function Js(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Cp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][d]);let m=Cp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Cp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?In:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ve(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Lv=new Float64Array(1),Ob=new Int32Array(Lv.buffer);function $s(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let y=0;y<r;y++)a[3*y+0]=s.getX(y),a[3*y+1]=s.getY(y),a[3*y+2]=s.getZ(y)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let y=0;y<c;y++){let S=9*y,x=a[S+0],b=a[S+1],R=a[S+2],E=a[S+3],P=a[S+4],L=a[S+5],I=a[S+6],U=a[S+7],O=a[S+8],k=I-E,B=U-P,q=O-L,G=x-E,$=b-P,rt=R-L,Z=B*rt-q*$,pt=q*G-k*rt,H=k*$-B*G,at=1/(Math.sqrt(Z*Z+pt*pt+H*H)||1);h[3*y+0]=Z*at,h[3*y+1]=pt*at,h[3*y+2]=H*at}let u=new Int32Array(r),d=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let m=p-1,_=new Int32Array(p),g=0;for(let y=0;y<r;y++){let S=3*y,x=Math.trunc(a[S+0]*l),b=Math.trunc(a[S+1]*l),R=Math.trunc(a[S+2]*l),E=(Math.imul(x,73856093)^Math.imul(b,19349663)^Math.imul(R,83492791))&m;for(;;){let P=_[E];if(P===0){let I=3*g;d[I+0]=x,d[I+1]=b,d[I+2]=R,_[E]=g+1,u[y]=g++;break}let L=3*(P-1);if(d[L+0]===x&&d[L+1]===b&&d[L+2]===R){u[y]=P-1;break}E=E+1&m}}let f=new Int32Array(g+1);for(let y=0;y<r;y++)f[u[y]+1]++;for(let y=0;y<g;y++)f[y+1]+=f[y];let v=new Int32Array(r),w=f.slice(0,g);for(let y=0;y<c;y++){let S=3*y;v[w[u[S+0]]++]=y,v[w[u[S+1]]++]=y,v[w[u[S+2]]++]=y}let M=new Float32Array(r*3);for(let y=0;y<c;y++){let S=3*y,x=h[S+0],b=h[S+1],R=h[S+2];for(let E=0;E<3;E++){let P=S+E,L=u[P],I=0,U=0,O=0;for(let B=f[L],q=f[L+1];B<q;B++){let G=3*v[B],$=h[G+0],rt=h[G+1],Z=h[G+2];x*$+b*rt+R*Z>o&&(I+=$,U+=rt,O+=Z)}let k=1/(Math.sqrt(I*I+U*U+O*O)||1);M[3*P+0]=I*k,M[3*P+1]=U*k,M[3*P+2]=O*k}}return n.setAttribute("normal",new Ve(M,3,!1)),n}var On="#2a2638",Ts="#f3e9d8";var We="#f35b26",Sn="#6a55d4",Ks="#c5b8ff",As="#8fd6b1";var Es="#ffc34d",Gc="#fffdf8",go="#ff894d",de=matchMedia("(prefers-reduced-motion: reduce)"),ze=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),he=i=>(i=ze(i),i*i*(3-2*i)),gi=i=>(i=ze(i),i===0?0:1+2.2*(i-1)**3+1.2*(i-1)**2),kc=new _e({vertexColors:!0,roughness:.42,metalness:0}),Kt=(i,t,e,n=.08,s=Math.max(i,t,e)<.7?1:2)=>new Oc(i,t,e,s,n),De=()=>new Promise(i=>window.requestIdleCallback?requestIdleCallback(i,{timeout:900}):setTimeout(i,120)),ee=(i,t,e=i,n=36)=>new gs(e,i,t,n),Nt=(i,t,e)=>new ti(i,t,e);function ft(i,t=kc){let e=new Wt(Js(i.map(([n,s,r=[0,0,0],a=[0,0,0]])=>{let o=n;o.index||o.setIndex([...Array(o.attributes.position.count).keys()]),o.deleteAttribute("uv"),o.rotateX(a[0]).rotateY(a[1]).rotateZ(a[2]).translate(...r);let l=new Ut(s),c=o.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)l.toArray(h,u*3);return o.setAttribute("color",new Ve(h,3))})),t);return e.castShadow=e.receiveShadow=!0,e}function rn(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d"),r=new Ci(n);return r.colorSpace=on,r.anisotropy=4,{map:r,paint:(...o)=>{s.clearRect(0,0,i,t),e(s,...o),r.needsUpdate=!0}}}function xo(i,t,e){return new Wt(new Ce(i,t),new Je({map:e,transparent:!0,toneMapped:!1}))}var ku=[".X....X.",".X....X.","X......X",".X....X.","..XXXX.."];function Pp(i=kc,t=kc,e=kc){let n=new Je({vertexColors:!0,toneMapped:!1}),s=new oe,r=[];return ku.forEach((a,o)=>[...a].forEach((l,c)=>{l==="X"&&r.push([Nt(.082,.082,.02),go,[(c-3.5)*.082,.69-o*.082,.416]])})),s.add(ft([[Kt(1.06,.98,.8,.13),Ts,[0,.58,0]],[Kt(.16,.05,.04,.02),We,[-.3,.19,.39]]],i),ft([[Kt(.84,.66,.06,.06),On,[0,.62,.385]]],t),ft([[ee(.15,.2),On,[-.34,.1,.24],[0,0,Math.PI/2]],[ee(.15,.2),On,[.34,.1,.24],[0,0,Math.PI/2]],[ee(.15,.2),On,[-.34,.1,-.24],[0,0,Math.PI/2]],[ee(.15,.2),On,[.34,.1,-.24],[0,0,Math.PI/2]]],e),ft(r,n)),s.children.at(-1).castShadow=!1,s}var tn,Lp,zu=0,zc=0,ii={ready:!1,quality:0},Dp=()=>{ii.ready=!0};function Np(){tn=new Nc({alpha:!0,antialias:!0,powerPreference:"high-performance"}),tn.toneMapping=eo,tn.toneMappingExposure=1.05,tn.shadowMap.enabled=!0,tn.shadowMap.type=Ws,tn.setPixelRatio(1),ii.quality=ii.best=Math.min(devicePixelRatio,innerWidth<800?1.3:1.5),tn.domElement.addEventListener("webglcontextlost",()=>{tn=null,document.querySelectorAll(".drawn").forEach(i=>i.classList.remove("drawn")),document.querySelector(".road").classList.remove("pinned"),document.documentElement.classList.add("flat")})}function Up(){let i=new ws(tn);Lp=i.fromScene(new Bc,.04,.1,100,{size:64}).texture,i.dispose()}var Ip=()=>document.documentElement.classList.contains("gaming"),Vc=()=>tn;function Bn(i,{fov:t=30,shadow:e=0,sharp:n=!1}={}){let s=new Yi,r=new _n(t,1,.1,120);s.environment=Lp,s.environmentIntensity=.55;let a=new ja("#fff3e2",2.1);a.position.set(-5,10,6);let o=new $a("#ffffff","#b9a8e6",.7);s.add(a,a.target,o),a.castShadow=!0;let l=e?innerWidth<800?512:1024:16,c=e||1;a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:1,far:34}),a.shadow.bias=-6e-4,a.shadow.normalBias=.03,a.shadow.radius=5,e||(a.shadow.autoUpdate=!1);let h=document.createElement("canvas"),u=h.getContext("2d");h.setAttribute("aria-hidden","true"),i.append(h);let d={host:i,canvas:h,scene:s,camera:r,sun:a,sky:o,width:0,height:0,frame:()=>!1,fit:()=>{}},p=!1,m=!1,_=0,g=0,f=0,v=0;function w(){d.width=i.clientWidth,d.height=i.clientHeight,!(!d.width||!d.height)&&(r.aspect=d.width/d.height,r.updateProjectionMatrix(),d.fit(),S())}function M(){let x=n?ii.quality/ii.best*Math.min(2,Math.max(1.5,devicePixelRatio)):ii.quality,b=Math.round(d.width*x),R=Math.round(d.height*x);(b>zu||R>zc)&&tn.setSize(zu=Math.max(b,zu),zc=Math.max(R,zc),!1),h.width!==b||h.height!==R?(h.width=b,h.height=R):u.clearRect(0,0,b,R);let E=()=>{tn.setViewport(0,0,b,R),tn.setScissor(0,0,b,R),tn.setScissorTest(!0)};d.paint?d.paint(tn,b,R,E,x):(E(),tn.render(s,r)),u.drawImage(tn.domElement,0,zc-R,b,R,0,0,b,R)}function y(x){if(Ip()||!p||document.hidden||!tn||!d.width){m=!1;return}let b=x-_;_=x,ii.ready&&b<200&&++f>30&&(g=b>22?g+1:Math.max(0,g-.3),g>16&&ii.quality>.85&&(ii.quality=Math.max(.8,ii.quality-.2),g=f=0));let R=d.frame(Math.min(b,50)/1e3,x/1e3);M(),v!==ii.quality&&(i.dataset.quality=(v=ii.quality).toFixed(2)),R&&!de.matches?requestAnimationFrame(y):m=!1}function S(){m||Ip()||!p||document.hidden||(m=!0,f=0,_=performance.now(),requestAnimationFrame(y))}return d.wake=S,d.begin=async()=>{w(),tn.setRenderTarget(d.film||null);let x=tn.compileAsync(s,r);tn.setRenderTarget(null),await x;let b=d.width?d.warm:null;for(let R of b||[])await De(),R();b&&(await De(),M()),new ResizeObserver(w).observe(i),new IntersectionObserver(R=>{p=R.at(-1).isIntersecting,S()}).observe(i),document.addEventListener("visibilitychange",S),addEventListener("game-over",S),i.classList.add("drawn")},d}function Kr(i,t=80){let e=new Wt(new Ce(t,t),new Gs({color:"#2a1638",opacity:i}));return e.rotation.x=-Math.PI/2,e.receiveShadow=!0,e}var Dv=new Hs(-1,1,1,-1,0,1),Gu=class extends Se{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},Nv=new Gu,Hc=class{constructor(t){this._mesh=new Wt(Nv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Dv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};function Uv(i=256){let t=7,e=()=>(t=t*16807%2147483647)/2147483647,n=new Uint8Array(i*i*4);for(let r=0;r<3;r++){let a=new Float32Array(i*i);for(let c=r===2?64:4,h=.5;c<=128;c*=2,h*=.55){let u=Float32Array.from({length:c*c},e),d=i/c;for(let p=0;p<i;p++)for(let m=0;m<i;m++){let _=m/d,g=p/d,f=_|0,v=g|0,w=(f+1)%c,M=(v+1)%c,y=_-f,S=g-v;y=y*y*(3-2*y),S=S*S*(3-2*S),a[p*i+m]+=h*((u[v*c+f]*(1-y)+u[v*c+w]*y)*(1-S)+(u[M*c+f]*(1-y)+u[M*c+w]*y)*S)}}let o=9,l=-9;for(let c of a)o=Math.min(o,c),l=Math.max(l,c);a.forEach((c,h)=>n[h*4+r]=(c-o)/(l-o)*255)}for(let r=3;r<n.length;r+=4)n[r]=255;let s=new ps(n,i,i);return s.wrapS=s.wrapT=fs,s.magFilter=vn,s.minFilter=ts,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var Fv,un=()=>Fv||=Uv();function Ae(i,{wear:t=.5,scale:e=.6,bump:n=.02,blocks:s=0,run:r=[1,1],ground:a=-.2,rise:o=1.2,...l}){let c=new _e({vertexColors:!0,...l});return c.onBeforeCompile=h=>{Object.assign(h.uniforms,{grain:{value:i},look:{value:[t,e,n,s]},base:{value:new ot(a,o)},run:{value:new ot(...r)}}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL, vLn; varying float vH;`).replace("#include <project_vertex>",`#include <project_vertex>
        vL = position; vLn = normal; vec4 wp = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vH = (modelMatrix * wp).y;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D grain; uniform float look[4]; uniform vec2 base, run; varying vec3 vL, vLn; varying float vH;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 an = abs(vLn); vec2 tuv = an.y > .6 ? vL.xz : an.x > .6 ? vL.zy : vL.xy;
        vec4 g1 = texture2D(grain, tuv * run * look[1]), g2 = texture2D(grain, tuv * run * look[1] * .19);
        float streak = texture2D(grain, vec2(tuv.x * .9, tuv.y * .05)).g * (1. - step(.6, an.y));
        float height = g1.r * .7 + g1.b * .3, joint = 0.;
        if (look[3] > 0.) {
          vec2 b = vec2(tuv.x / .2, tuv.y / .1); b.x += step(1., mod(b.y, 2.)) * .5;
          vec2 e = min(fract(b), 1. - fract(b)) * vec2(.2, .1), w = fwidth(tuv) + .002;
          joint = 1. - min(smoothstep(0., w.x + .004, e.x), smoothstep(0., w.y + .004, e.y));
          float shade = texture2D(grain, floor(b) * .137).r; diffuseColor.rgb *= 1. + (shade - .5) * .26 * look[3]; height -= joint * .3;
        }
        // Diamond knurling around a steel grip that lies along x
        if (look[3] < -1.5) height += abs(sin(atan(vL.x, vL.z) * 34.)) * 2. * (1. - step(.5, an.y)); // Ridges on a coin's edge
        else if (look[3] < 0.) { float a = atan(vL.z, vL.y) * 18., x = vL.x * 62., k = max(abs(sin((a + x) * .5)), abs(sin((a - x) * .5))) * (1. - smoothstep(.46, .5, abs(vL.x))); height += k * 1.6; diffuseColor.rgb *= 1. - .45 * smoothstep(.93, 1., k); }
        diffuseColor.rgb *= 1. + look[0] * ((g1.r + g2.r) * .75 - .78);
        diffuseColor.rgb *= 1. - look[0] * .5 * smoothstep(.5, .9, streak) - joint * .13 * look[3];
        diffuseColor.rgb *= mix(.45, 1., smoothstep(base.x, base.x + base.y, vH));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (g1.g - .5) * .7 * look[0], .06, 1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1);
          vec2 dh = vec2(dFdx(height), dFdy(height)) * look[2]; normal = normalize(abs(det) * normal - sign(det) * (dh.x * r1 + dh.y * r2)); }`)},c.customProgramCacheKey=()=>"weathered",c}var Ov="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Wc=(i,t)=>new Hc(new Qe({uniforms:i,vertexShader:Ov,fragmentShader:`varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1,toneMapped:!1}));function Fp(){let i=(d=0)=>new yn(4,4,{type:Fn,samples:d,depthBuffer:d>0}),t=i(4),e=[i(),i()],n=[i(),i()],s=i(),r=Wc({map:{value:null}},`uniform sampler2D map; void main() { vec3 c = min(texture2D(map, vUv).rgb, vec3(9.)); float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(.95, 1.9, l), 1.); }`),a=Wc({map:{value:null},way:{value:new ot}},`uniform sampler2D map; uniform vec2 way; void main() {
    gl_FragColor = texture2D(map, vUv) * .227 + (texture2D(map, vUv + way * 1.385) + texture2D(map, vUv - way * 1.385)) * .316 + (texture2D(map, vUv + way * 3.231) + texture2D(map, vUv - way * 3.231)) * .0703; }`),o=Wc({map:{value:null},sun:{value:new ot}},`uniform sampler2D map; uniform vec2 sun; void main() { vec2 p = vUv, d = (sun - vUv) / 18.; vec3 c = vec3(0.); float w = 1.;
    for (int i = 0; i < 16; i++) { p += d; c += texture2D(map, p).rgb * w; w *= .93; } gl_FragColor = vec4(c / 11., 1.); }`),l=Wc({map:{value:t.texture},near:{value:e[0].texture},far:{value:n[0].texture},rays:{value:s.texture},glow:{value:1},ray:{value:0},exposure:{value:1},warm:{value:0},dark:{value:0}},`uniform sampler2D map, near, far, rays; uniform float glow, ray, exposure, warm, dark;
    vec3 curve(vec3 x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main() {
      vec3 c = texture2D(map, vUv).rgb + (texture2D(near, vUv).rgb * .5 + texture2D(far, vUv).rgb * .75) * glow + texture2D(rays, vUv).rgb * ray;
      c = curve(c * exposure);
      // Grade: warm light with teal shade by day, deeper blue shade at night.
      float l = dot(c, vec3(.2126, .7152, .0722));
      c += mix(vec3(-.012, .004, .022), vec3(.004, .005, .014), dark) * (1. - l) + vec3(.03, .008, -.03) * l * (.5 + warm);
      c = mix(vec3(l), c, mix(1.1, .84, dark));
      vec2 v = vUv - .5; c *= 1. - dot(v, v) * .42;
      c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
      gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) / 255., 1.);
    }`),c=0,h=0,u=(d,p,m,_)=>{p.material.uniforms.map.value=m.texture,d.setRenderTarget(_),p.render(d)};return{film:t,look:l.material.uniforms,sun:o.material.uniforms.sun.value,size(d,p){if(!(d===c&&p===h)){[c,h]=[d,p],t.setSize(d,p);for(let m of[...e,s])m.setSize(Math.ceil(d/4),Math.ceil(p/4));for(let m of n)m.setSize(Math.ceil(d/10),Math.ceil(p/10))}},develop(d,p){u(d,r,t,e[0]),l.material.uniforms.ray.value>.01&&u(d,o,e[0],s);let m=(_,g,f,v)=>{a.material.uniforms.way.value.set(1/f,0),u(d,a,g,_[1]),a.material.uniforms.way.value.set(0,1/v),u(d,a,_[1],_[0])};m(e,e[0],e[0].width,e[0].height),m(n,e[0],n[0].width,n[0].height),d.setRenderTarget(null),p(),l.render(d)}}}var _o=.56,vo=256,Rs=6,Bv=new Set([Ts,Gc,As,Ks,Es,We]);function Bp(i,t,e,n){let s=n?Kt(1,_o,1,.1,3):Kt(1,_o,1,.13),r=n?.17:.2,a=n?1.7:1,o=n?.75:1,l=s.attributes.position;for(let _=0;_<l.count;_++){let g=1-r*(l.getY(_)/_o+.5);l.setX(_,l.getX(_)*g),l.setZ(_,l.getZ(_)*g)}let c=Math.ceil(t.length/Rs),h=rn(Math.round(Rs*vo*a*o),c*vo*o,_=>t.forEach((g,f)=>{_.setTransform(o,0,0,o,0,0);let v=(f%Rs+.5)*vo*a,w=(Math.floor(f/Rs)+.5)*vo;if(_.fillStyle=Bv.has(e[f])?On:Gc,g===":)"){for(let[M,y,S,x]of[[-62,-52,26,48],[36,-52,26,48],[-78,14,24,24],[54,14,24,24],[-54,38,108,24]])_.fillRect(v+M,w+y,S,x);return}_.font="800 "+(n?Math.min(90,412*(n[f]>1.3?2:n[f]**.6)/g.length):Math.min(104,400/g.length))+"px PlusJakartaSans, Arial",_.textAlign="center",_.textBaseline="middle",_.fillText(g,v,w+4,vo*(n?Math.min(1.6,n[f]*.96):.86))}));h.paint();let u=new pi(s,new _e({roughness:n?.46:.38}),t.length);n&&zv(u,n);let d=Js([new Ce(.74*a,.74).rotateX(-Math.PI/2).translate(0,_o/2+.004,0),new Ce(.84*a,.84).rotateX(Math.PI/2).translate(0,-_o/2-.004,0)]);d.setAttribute("cell",new Ji(new Float32Array(t.flatMap((_,g)=>[g%Rs/Rs,1-(Math.floor(g/Rs)+1)/c])),2));let p=new _e({map:h.map,transparent:!0,roughness:1,envMapIntensity:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});p.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 cell;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = uv * vec2(`+(1/Rs).toFixed(6)+","+(1/c).toFixed(6)+") + cell;")},p.customProgramCacheKey=()=>"keys-"+c+(n?"w":"");let m=new pi(d,p,t.length);return t.forEach((_,g)=>u.setColorAt(g,new Ut(e[g]))),u.castShadow=u.receiveShadow=!0,u.frustumCulled=m.frustumCulled=!1,(i.deck||i.scene).add(u,m),{body:u,text:m,place(_,g){u.setMatrixAt(_,g),m.setMatrixAt(_,g)},done(){u.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0}}}var zp=.94;function zv(i,t){let e=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float more; varying vec3 spot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
spot = vec3(position.x, normal.y, more); transformed.x += sign(position.x) * more;`)};i.geometry.setAttribute("more",new Ji(Float32Array.from(t,n=>(n-1)/zp/2),1)),i.material.onBeforeCompile=n=>{e(n),n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      if (normal.y > .5) objectNormal.x -= sign(position.x) * .17 * smoothstep(.2, .4, abs(position.x));`)},i.material.customProgramCacheKey=()=>"keycap",i.customDepthMaterial=new Gr,i.customDepthMaterial.onBeforeCompile=e,i.customDepthMaterial.customProgramCacheKey=()=>"keycap-shade"}var Xc=[[".com",We,.475,.17,1,[.95,.35,.25],1],[".in",Sn,.955,.4,.95,[1,-.5,-.3],.8],[":)",On,.462,.845,.82,[.85,.3,-.25],1.3],[".net",As,.725,.085,.68,[1.1,-.2,.3],.5],[".org",Es,.925,.845,.78,[.9,-.4,.28],1.1],[".io",Ks,.028,.62,.8,[1,.5,.3],.9]];function kp(i){let t=Bn(i,{fov:20}),e=Bp(t,Xc.map(u=>u[0]),Xc.map(u=>u[1])),n=new Be,s={x:0,y:0,px:-9999,py:-9999},r={x:0,y:0},a=Xc.map(()=>({x:0,y:0,spin:0})),o=92,l={0:[.87,.255],3:[.09,.625]},c,h;return t.fit=()=>{t.camera.position.z=t.height/o/2/Math.tan(Math.PI/18),h=i.getBoundingClientRect(),h={left:h.left,top:h.top+scrollY}},de.matches||addEventListener("pointermove",u=>{!h||u.pointerType!=="mouse"||(s.x=u.clientX/innerWidth-.5,s.y=u.clientY/innerHeight-.5,s.px=u.clientX-h.left,s.py=u.clientY+scrollY-h.top)},{passive:!0}),t.frame=(u,d)=>(c??=d,r.x+=(s.x-r.x)*Math.min(1,u*4),r.y+=(s.y-r.y)*Math.min(1,u*4),Xc.forEach(([,,p,m,_,g,f],v)=>{let w=t.width<900,M=de.matches?9:d-c-v*.11,y=M<0?0:1-Math.exp(-M*5)*Math.cos(M*9),[S,x]=w&&l[v]||[p,m],b=S*t.width,R=x*t.height,E=a[v],P=b-s.px,L=R-s.py,I=Math.hypot(P,L),U=I<150?(1-I/150)*70:0;E.x+=((I?P/I:0)*U-E.x)*Math.min(1,u*7),E.y+=((I?L/I:0)*U-E.y)*Math.min(1,u*7),E.spin+=(U/45-E.spin)*Math.min(1,u*5);let O=de.matches?0:Math.max(0,scrollY)*.34*f,k=de.matches?0:Math.sin(d*.9+v*1.7);n.position.set((b+E.x-t.width/2-r.x*46*f)/o,(t.height/2-R-E.y-O+k*8+r.y*30*f)/o,0),n.rotation.set(g[0]+k*.09-r.y*.5+O*.004,g[1]+r.x*.8+E.spin,g[2]+Math.cos(d*.7+v)*.07+O*.003),n.scale.setScalar(Math.max(.001,_*y*(w?.58:1)*(w&&!l[v]?0:1))),n.updateMatrix(),e.place(v,n.matrix)}),e.done(),!0),t}var Op=[[[".in",Es],[".net"],[".org"],[".ai",As],[".io"],[".dev"],[".app"],[".co",Ks],[".xyz"],[".me"],[".store",Sn,2]],[[".online",Sn,1.5],[".shop"],[".tech"],[".site",Ks],[".info"],[".biz"],[".blog",As],[".pro"],[".live"],[".club"],[".cloud",Sn,1.5]],[[".website",Sn,1.75],[".art"],[".fun",As],[".host"],[".news"],[".link",Es],[".tv"],[".so"],[".wiki"],[".com",We,2.25]],[[".uk",Sn,1.25],[".us",Sn,1.25],[".agency",Sn,1.25],[".space",Ts,4.5],[":)",Es,1.25],[".gg",Sn,1.25],[".co.in",Sn,1.25]]],kv=[[[".in",Es],[".net"],[".org"],[".ai",As],[".io"]],[[".shop",Sn,1.5],[".dev"],[".app",Ks],[".store",Sn,1.5]],[[".online",Sn,1.5],[".xyz"],[".me",As],[".com",We,1.5]],[[":)",Es,1.25],[".space",Ts,2.5],[".co",Sn,1.25]]];function Gv(i,t,e){let n=[[.2,-.34],[.3,-.26],[.33,-.1],[.33,.2],[.3,.27],[.24,.3],[.14,.3],[.09,.28],[.07,.24],[.07,0]],s=[],r=[],a=40,o=n.length;for(let h=0;h<a;h++){let u=Math.floor(h/10),d=(u+h%10/9)*Math.PI/2,p=Math.cos(d),m=Math.sin(d),_=(u%3?-1:1)*(i/2-.12),g=(u<2?1:-1)*(t/2-.12);n.forEach(([f,v],w)=>{if(s.push(_+p*(f+.12),v,g+m*(f+.12)),w<o-1){let M=h*o+w,y=(h+1)%a*o+w;r.push(M,M+1,y,y,M+1,y+1)}})}let l=new Se().setAttribute("position",new te(s,3));l.setIndex(r),l.computeVertexNormals();let c=ft([[l,Ts],[Nt(i+.3,.1,t+.3),"#453b63",[0,-.05,0]],...e.map(([h,u])=>[Kt(.34,.2,.34,.05,1),Ks,[h,.08,u]])],Ae(un(),{wear:.1,scale:.5,bump:.004,ground:-99,roughness:.5}));return c.material.envMapIntensity=.6,c}var Zc=1.32,Jc=.84,Vv=.74,qc=1.4;function Yc(i,t){let e=Math.min(1,(Math.abs(i/Jc)**2.5+Math.abs(t/Zc)**2.5)**.4),n=t/Zc;return Vv*Math.sqrt(1-e**3)*(1+.1*n-.1*n*n)}function Vu(i,t,e=0,n=0,s=0){let r=[],a=[],l=Math.round(t*12),c=l+1;for(let u=0;u<=15;u++)for(let d=0;d<=l;d++){let p=i+t*d/l,m=Math.cos(p),_=Math.sin(p),g=u>14?.97:Math.max(.002,Math.sin(u/14*Math.PI/2))*(1-s*.5),f=g/(Math.abs(m/Jc)**2.5+Math.abs(_/Zc)**2.5)**.4,v=m*f+e*(1-g),w=_*f+n*(1-g);if(r.push(v,u>14?-.12:Yc(v,w)-s,w),u<=14&&d<l){let M=u*c+d;a.push(M,M+1,M+c,M+c,M+1,M+c+1)}}let h=new Se().setAttribute("position",new te(r,3));return h.setIndex(a),h.computeVertexNormals(),h}function Hv(i){let t=new oe,e=Math.PI/2,n=.045,s=-.74,r=new Un([[0,.06,-1.25],[-.01,.02,-1.55],[-.16,-.04,-1.86],[-.55,-.1,-1.9],[-.95,-.14,-1.56],[-1.45,-.16,-1.2]].map(l=>new N(...l))),a=ft([[Vu(0,e*2,0,n),Ts],[Vu(0,e*4,0,0,.12),"#453b63"],[Kt(.27,.2,.62,.09,2),"#453b63",[0,Yc(0,s)-.07,s],[-.3,0,0]],[ee(.21,.15).rotateZ(e),We,[0,Yc(0,s)-.06,s]],...Array.from({length:12},(l,c)=>[Nt(.16,.03,.03),"#b93f14",[0,Yc(0,s)-.06+Math.sin(c*Math.PI/6)*.21,s+Math.cos(c*Math.PI/6)*.21],[-c*Math.PI/6,0,0]]),[ee(.075,.26).rotateX(e),"#453b63",[0,.05,-1.34]],[new Xn(r,40,.045,8),"#453b63"]],i),o=[-1,1].map(l=>ft([[Vu(e*(l+5)/2,e,l*n,-n),Ts]],i));return t.add(a,...o),{group:t,buttons:o}}function Gp(i){let t=innerWidth<700?kv:Op,e=t.flat(),n=t[0].reduce((Z,[,,pt=1])=>Z+pt,0),s=100,r=.34,a=.36,o=Bn(i,{fov:20,shadow:9}),{canvas:l}=o,c=o.deck=new oe,h=Bp(o,e.map(Z=>Z[0]),e.map(Z=>Z[1]||Gc),e.map(Z=>Z[2]||1));h.body.material.envMapIntensity=.5;let u=t.flatMap((Z,pt)=>{let H=-n/2;return Z.map(([,,at=1])=>({hx:(H+=at)-at/2,hz:pt-(t.length-1)/2,w:at,x:0,y:0,z:0,vx:0,vy:0,vz:0,a:0,b:0,va:0,vb:0}))}),d=Gv(n,t.length,u.map(Z=>[Z.hx,Z.hz]));c.add(d);let p=t===Op&&Hv(d.material),m=p?2.75:0,_=n/2+.6+Jc*qc,g=.05,f={x:0,z:0},v=[0,0];p&&c.add(p.group);let w=Kr(.3,60);w.position.y=-.95,c.add(w),o.scene.add(c),o.sun.position.set(-4,8,13);let M={x:-99,z:-99},y=i.parentNode.querySelector(".blurb"),S=new N,x=new N,b=new Be,R=null,E,P=-9,L=1,I=!1,U=0,O=-9,k=0;o.fit=()=>{o.camera.position.z=o.height/s/2/Math.tan(Math.PI/18);let Z=y.offsetHeight,pt=o.height-Z,H=Math.min(o.width*(p?.945:.93)/(n+.9+m),pt/(t.length+.9),124);c.scale.setScalar(H/s),c.position.x=-m/2*H/s,c.position.y=(o.height/2-Z-pt/2+(o.width<700?12:26))/s,c.rotation.x=Math.PI/2-r},o.frame=(Z,pt)=>{E??=pt,o.time=pt,I&&(P=pt,I=!1,L=-L);let H=!0,at=Math.exp(-Z*9),ut=Math.exp(-Z*7.5);if(u.forEach((tt,lt)=>{let Et=de.matches?9:Math.max(0,pt-E-lt*.016),Xt=1-Math.exp(-Et*5),wt=(pt-P-(L*tt.hx+n/2)/n*.6)/1.45,Lt=wt>0&&wt<1?Math.sin(wt*Math.PI)**2:0,Ot=Math.sin(wt*7+tt.hz*.9),nt=Lt*Ot*.2,vt=Lt*(.8+.2*Math.sin(lt*2.4)),ct=Lt*Math.cos(wt*6+lt)*.14;if(tt===R)tt.vx=ze((M.x-tt.hx-tt.x)*11,-14,14),tt.vz=ze((M.z-tt.hz-tt.z)*11,-14,14),vt=.9;else{let St=tt.hx+tt.x-M.x,qt=tt.hz+tt.z-M.z,Ft=Math.hypot(Math.max(0,Math.abs(St)-(tt.w-1)/2),qt),Qt=R||Ft>1.5?0:(1-Ft/1.5)**2;vt-=Qt*.2,nt+=ze(St,-1,1)*Qt*.14,ct+=ze(qt,-1,1)*Qt*.14,tt.vx+=(nt-tt.x)*42*Z,tt.vz+=(ct-tt.z)*42*Z}vt+=Math.abs(Math.sin(tt.a/2))*.8,tt.vy+=(vt-tt.y)*60*Z,tt.vx*=at,tt.vy*=at,tt.vz*=at,tt.x+=tt.vx*Z,tt.y+=tt.vy*Z,tt.z+=tt.vz*Z,tt.va=(tt.va+(Lt*Ot*.3-tt.a)*26*Z)*ut,tt.vb=(tt.vb+(Lt*Math.cos(wt*6+lt)*.2/tt.w-tt.b)*26*Z)*ut,tt.a+=tt.va*Z,tt.b+=tt.vb*Z,(Lt>.02||Math.hypot(tt.x,tt.z)>.12||Math.abs(tt.y)>.2||Math.abs(tt.a)>.08)&&(H=!1);let Pt=de.matches?0:Math.sin(pt*1.3-tt.hx*.5+tt.hz*.6);b.position.set(tt.hx+tt.x,Math.max(a-.14,a+tt.y+Pt*.03)+(1-Xt)*1.6,tt.hz+tt.z),b.rotation.set(tt.a+ze(tt.vz*.05,-.35,.35),0,tt.b-ze(tt.vx*.05,-.35,.35)),b.scale.setScalar(Math.max(.001,zp*Xt)),b.updateMatrix(),h.place(lt,b.matrix)}),h.done(),p){let tt=M.x>-99&&!de.matches,lt=Math.min(1,Z*6),Et=(pt-P)/1.45,Xt=Et>0&&Et<1?Math.sin(Et*Math.PI)**2:0;f.x+=((tt?ze(M.x/n,-.6,.6)*.22:0)-f.x)*lt,f.z+=((tt?ze(M.z/4,-1,1)*.16:0)-f.z)*lt;let wt=de.matches?9:Math.max(0,pt-E-.45),Lt=1-Math.exp(-wt*5);p.group.position.set(_+f.x,-.2+Xt*.3+(1-Lt)*1.6,g+f.z),p.group.rotation.set(0,-.07+f.x*.3,Xt*.08),p.group.scale.setScalar(Math.max(.001,Lt*qc)),p.buttons.forEach((Ot,nt)=>{v[nt]+=((nt===k&&pt-O<.18?1:0)-v[nt])*Math.min(1,Z*26),Ot.rotation.x=-v[nt]*.08})}return i.dataset.moving=!H,!0};let B=Z=>{let pt=l.getBoundingClientRect();S.copy(o.camera.position),x.set((Z.clientX-pt.left)/pt.width*2-1,1-(Z.clientY-pt.top)/pt.height*2,.5).unproject(o.camera),c.worldToLocal(S),c.worldToLocal(x).sub(S);let H=(a+.26-S.y)/x.y,at=S.x+x.x*H,ut=S.z+x.z*H;U+=Math.hypot(at-M.x,ut-M.z),M.x=at,M.z=ut},q=()=>u.find(Z=>Math.abs(Z.hx+Z.x-M.x)<Z.w/2&&Math.abs(Z.hz+Z.z-M.z)<.5),G=()=>p&&Math.abs(M.x-_)<Jc*qc&&Math.abs(M.z-g)<Zc*qc,$=()=>{M.x=M.z=-99},rt=Z=>{Math.abs(Z.a)<1&&(Z.a-=Math.PI*2)};return l.onpointermove=Z=>{!o.width||Z.pointerType!=="mouse"||de.matches||(B(Z),R||(l.style.cursor=G()?"pointer":q()?"grab":""))},l.onpointerdown=Z=>{if(!o.width||de.matches)return;if(B(Z),G()){O=o.time,k=Z.button===2||M.x>_?1:0,o.shake();return}let pt=q();if(Z.pointerType==="mouse"){if(!pt)return;R=pt,U=0,l.setPointerCapture(Z.pointerId),l.style.cursor="grabbing"}else $(),pt&&rt(pt)},l.onpointerup=l.onpointercancel=()=>{R&&U<.1&&rt(R),R=null,l.style.cursor=""},l.onpointerleave=$,l.oncontextmenu=Z=>{G()&&Z.preventDefault()},o.shake=()=>{de.matches||(I=!0,o.wake())},o}var Hu=`-168 66 -156 71 -128 70 -110 68 -95 69 -82 67 -85 62 -94 59 -92 57 -82 55 -79 51 -77 57 -77 62 -70 61 -64 58 -56 52 -60 50 -66 49 -65 45 -70 43 -74 40 -76 35 -81 31 -80 25 -83 29 -90 29 -97 27 -97 21 -91 18 -87 21 -88 16 -83 14 -83 9 -78 9 -80 7 -86 11 -95 15 -105 20 -113 31 -115 30 -110 23 -117 33 -124 40 -124 48 -134 57 -146 60 -158 57 -164 54 -158 59 -165 61
-80 73 -68 70 -62 66 -66 62 -74 65 -85 70|-90 77 -75 78 -62 82 -80 83 -95 80|-117 72 -105 73 -102 69 -115 69|-55 82 -25 83 -20 75 -25 70 -40 65 -44 60 -50 62 -54 70 -68 76
-78 9 -72 12 -62 10 -52 5 -50 0 -44 -2 -35 -6 -39 -15 -41 -22 -48 -26 -53 -33 -58 -35 -62 -39 -65 -42 -66 -47 -69 -52 -69 -55 -74 -52 -75 -45 -73 -37 -70 -20 -76 -14 -81 -5 -80 1
-6 36 10 37 11 33 20 31 32 31 35 27 37 21 43 12 51 12 48 5 41 -2 39 -7 40 -15 35 -20 35 -25 32 -29 26 -34 18 -34 14 -23 12 -16 13 -8 9 -1 9 4 4 6 -8 4 -13 8 -17 15 -16 22 -10 30|49 -12 50 -16 47 -25 44 -24 44 -17
-9 37 -9 43 -1 43 -1 46 -5 48 2 51 8 54 8 57 11 56 12 54 20 54 22 57 24 59 30 60 22 60 21 63 25 65 22 66 17 61 18 59 14 55 10 59 5 59 5 62 14 68 26 71 40 67 34 66 38 64 44 66 54 68 68 68 72 73 80 73 104 77 113 74 130 71 140 73 160 70 180 69 178 63 170 60 163 59 162 55 157 51 156 57 163 62 155 59 142 59 135 54 141 52 140 48 132 43 128 39 129 35 126 35 125 39 121 40 118 39 122 37 119 35 122 30 120 26 114 22 108 21 106 19 109 13 107 10 105 9 101 13 99 10 103 5 103 1 101 3 98 8 98 16 94 16 91 22 87 21 80 15 80 10 77 8 73 17 72 21 67 25 57 27 51 28 48 30 50 27 51 24 56 26 60 22 55 17 43 13 39 21 35 28 35 33 36 36 27 37 26 40 30 41 41 41 37 45 30 46 28 43 23 40 23 37 20 40 13 45 18 40 16 38 10 44 3 43 0 39 -5 36
-5 50 1 51 0 53 -2 56 -3 58 -6 58 -5 55 -3 54 -5 52|-10 52 -6 52 -6 55 -9 54|-24 65 -18 66 -14 65 -19 63|130 31 135 34 140 35 142 40 145 43 141 45 140 41 136 36 131 34|80 9 82 7 80 6
95 5 104 -3 106 -6 100 -1|105 -6 114 -8 106 -7.5|109 1 117 7 119 5 116 -4 110 -3|120 1 125 1 121 -5 119 -3|131 -1 141 -3 150 -10 143 -9 138 -8|120 18 122 17 126 7 122 7
114 -22 122 -18 130 -12 136 -12 136 -15 140 -17 142 -11 146 -19 153 -26 150 -37 144 -38 138 -35 131 -31 124 -33 115 -34|145 -41 148 -41 147 -43|173 -35 178 -38 175 -41|173 -41 171 -44 167 -46 170 -43
-180 -76 -150 -76 -100 -73 -62 -65 -60 -75 -20 -73 20 -69 80 -67 140 -66 170 -72 180 -76 180 -90 -180 -90`.split(/[\n|]/).map(i=>i.split(" ").map(Number));function Vp(){let i=document.createElement("canvas"),t=i.getContext("2d"),e=i.width=1024,n=i.height=512,s=t.createLinearGradient(0,0,0,n);s.addColorStop(0,"#3f8fc4"),s.addColorStop(.5,"#1766a8"),s.addColorStop(1,"#3f8fc4"),t.fillStyle=s,t.fillRect(0,0,e,n);let r=o=>{t.beginPath();for(let l=0;l<o.length;l+=2)t.lineTo((o[l]+180)/360*e,(90-o[l+1])/180*n);t.closePath()};t.lineJoin="round";for(let[o,l]of[[13,"#4db0d655"],[6,"#7fd0e266"]])for(let c of Hu)r(c),t.lineWidth=o,t.strokeStyle=l,t.stroke();for(let o of Hu)r(o),t.fillStyle="#5d9a4c",t.fill(),t.lineWidth=2.5,t.strokeStyle="#3d7438",t.stroke();r([50,45,53,45,54,37,49,38]),t.fillStyle="#3f8fc4",t.fill(),t.globalCompositeOperation="source-atop";for(let o of Hu){t.save(),r(o),t.clip();for(let[l,c,h,u]of[[-60,-5,70,"#2f7a3a"],[22,0,62,"#2f7a3a"],[110,5,70,"#2f7a3a"],[-80,40,60,"#6fa850"],[95,60,150,"#4f8f4a"],[-105,58,90,"#4f8f4a"],[10,22,62,"#c9b46a"],[48,24,40,"#c9b46a"],[133,-25,40,"#c2a25c"],[78,20,32,"#55a04a"],[-40,75,70,"#eeeae0"],[0,-85,600,"#eeeae0"]]){let d=(l+180)/360*e,p=(90-c)/180*n,m=t.createRadialGradient(d,p,0,d,p,h);m.addColorStop(0,u),m.addColorStop(1,u+"00"),t.fillStyle=m,t.fillRect(d-h,p-h,h*2,h*2)}t.restore()}t.strokeStyle="#e8f6ff38",t.lineWidth=1.2;for(let o=0;o<=12;o++)t.beginPath(),t.moveTo(o*e/12,0),t.lineTo(o*e/12,n),t.stroke();for(let o=1;o<6;o++)t.beginPath(),t.moveTo(0,o*n/6),t.lineTo(e,o*n/6),t.stroke();let a=new Ci(i);return a.colorSpace=on,a.anisotropy=4,a}var is=15.5,Wp=[Math.PI/2,0,0],yo=(i,t=24)=>new nn(i,t,t/2),Cs=(i,t=48)=>new Cn((i[0][1]>i.at(-1)[1]?i.reverse():i).map(e=>new ot(...e)),t),Mo=(i,t,e=24)=>new Xn(new Un(i.map(n=>new N(...n))),e,t,6),Ie;function Wv(){let i=(t={})=>Ae(un(),{ground:.02,rise:.42,...t});Ie={cloth:i({wear:.3,scale:5,bump:.014,roughness:.86}),paper:i({wear:.55,scale:3,run:[.05,7],bump:.012,roughness:.95}),felt:i({wear:.35,scale:6,bump:.02,roughness:1}),thread:i({wear:.5,scale:6,run:[3,.2],bump:.01,roughness:.5}),lacquer:i({wear:.1,scale:3,bump:.003,roughness:.3}),glaze:i({wear:.06,scale:2,bump:.002,roughness:.16}),oak:Ae(un(),{wear:.6,scale:1.1,run:[.1,2.6],bump:.012,roughness:.55,ground:-9,rise:1}),walnut:i({wear:.6,scale:2,run:[2,.3],bump:.006,roughness:.42}),brass:i({wear:.2,scale:2,bump:.003,metalness:1,roughness:.26}),coin:i({wear:.1,scale:3,bump:.0035,blocks:-2,metalness:1,roughness:.3,ground:-.5}),metal:i({wear:.16,scale:3,bump:.005,metalness:.55,roughness:.44}),casing:i({wear:.13,scale:5,bump:.006,roughness:.5}),stone:Ae(un(),{wear:.4,scale:1.4,bump:.03,roughness:.9,ground:-9,rise:1}),rubber:i({wear:.3,scale:4,bump:.01,roughness:.8}),glass:new _e({vertexColors:!0,roughness:.08,metalness:.2}),light:new Je({vertexColors:!0,toneMapped:!1})}}var Is=(...i)=>{let t=new oe;return t.add(...i),t};function Xv(){let i=[[2.5,.46,1.8,"#4534a4",.2,.1],[2.25,.4,1.65,"#c2421d",.66,-.16],[2.1,.44,1.55,"#2f8763",1.1,.12]].map(([a,o,l,c,h,u])=>{let d=[[Kt(a,.05,l,.02),c,[0,o/2-.025,0]],[Kt(a,.05,l,.02),c,[0,.025-o/2,0]],[Kt(.09,o,l,.04,3),c,[-a/2+.03,0,0]]],p=[-.3,-.22,.24].map(_=>[Nt(.012,o*.8,.03),"#e0b45a",[-a/2-.016,0,_*l]]),m=Is(ft(d,Ie.cloth),ft([[Nt(a-.16,o-.1,l-.14),"#efe6d2",[0,0,0]]],Ie.paper),ft(p,Ie.brass));return m.position.y=h+.12,m.rotation.y=u,m}),t=[[Mo([[0,.54,0],[.3,.545,.3],[.62,.535,.62],[.7,.47,.7],[.71,.2,.71],[.71,.02,.71]],.022,40),"#d99a2b"]];for(let a=0;a<26;a++){let o=a*2.4,l=.012+.05*Math.sqrt(a/26);t.push([Mo([[.71+Math.cos(o)*l*.5,.02,.71+Math.sin(o)*l*.5],[.71+Math.cos(o)*l*1.2,-.14,.71+Math.sin(o)*l*1.2],[.71+Math.cos(o)*l*1.35,-.36-a%3*.012,.71+Math.sin(o)*l*1.35]],.012,4),a%3?"#e0a43a":"#c98a22"])}let e=Is(ft([[Cs([[0,.44],[.6,.44],[.585,.2],[.62,-.02],[.6,-.03],[.56,.1],[0,.1]]),"#24222b"],[Kt(1.95,.055,1.95,.022,2),"#24222b",[0,.485,0],[0,.75,0]],[Cs([[0,.05],[.05,.04],[.08,0],[0,0]],20),"#24222b",[0,.512,0]]],Ie.felt),ft([...t,[Cs([[0,.05],[.045,.04],[.055,0],[.045,-.04],[0,-.05]],18),"#b97a1a",[.71,.02,.71]]],Ie.thread));e.position.y=1.62;let n=new oe,s=Is(ft([[ee(.115,1.55,.115,6),"#e9a21c",[0,.1,0]]],Ie.lacquer),ft([[ee(.118,.34,.035,24),"#d9b483",[0,1.04,0]],[ee(.036,.1,.006,16),"#2b2a2e",[0,1.255,0]]],Ie.cloth),ft([ee(.122,.2,.122,28),...[-.06,-.02,.04].map(a=>new sn(.122,.01,6,28).rotateX(Math.PI/2).translate(0,a,0))].map(a=>[a,"#c9ccd2",[0,-.76,0]]),Ie.metal),ft([[Cs([[0,-.12],[.08,-.115],[.11,-.08],[.113,.1],[0,.1]],24),"#d9757a",[0,-.94,0]]],Ie.rubber));s.rotation.set(0,.52,-Math.PI/2,"YXZ"),n.add(s),n.position.set(1.95,.215,1.05);let r=Is(ft([[Cs([[0,.02],[.27,.02],[.31,.05],[.335,.14],[.345,.68],[.335,.715],[.315,.7],[.305,.6],[0,.6]],56),"#f1ece2"],[Mo([[-.33,.58,0],[-.5,.6,0],[-.6,.46,0],[-.57,.28,0],[-.44,.17,0],[-.32,.17,0]],.045,30),"#f1ece2"]],Ie.glaze),ft([[ee(.306,.01,.306,48),"#3b2016",[0,.625,0]],[new sn(.292,.012,6,48),"#8a5a3a",[0,.63,0],Wp]],Ie.glass));return r.position.set(-1.9,.1,.75),[...i,e,n,r]}var Hp=(i,t,e)=>{let n=(t+180)*Math.PI/180,s=(90-i)*Math.PI/180;return new N(-Math.cos(n)*Math.sin(s),Math.cos(s),Math.sin(n)*Math.sin(s)).multiplyScalar(e)};function qv(){let i=new oe,t=new oe,e=new oe,n=new Wt(new nn(1.2,64,40),new _e({map:Vp(),color:"#b9b9b9",roughness:.34}));n.castShadow=n.receiveShadow=!0;let s=Hp(19,73,1.2),r=[],a=[[yo(.055,16),"#ff6a2e",s.toArray()]];for(let[h,u]of[[51,0],[41,-74],[1,104],[-34,151],[-1,37],[25,55],[36,140]]){let d=Hp(h,u,1.2),p=s.clone().add(d).normalize().multiplyScalar(1.2+Math.min(.19,s.distanceTo(d)*.12)),m=g=>s.clone().lerp(p,g).normalize().multiplyScalar(1.2+(p.length()-1.2)*(1-(1-g)**2)),_=g=>p.clone().lerp(d,g).normalize().multiplyScalar(1.2+(p.length()-1.2)*(1-g**2));r.push([new Xn(new Un([s,m(.5),p,_(.5),d]),32,.011,6),"#ffe9c2"]),a.push([yo(.036,12),"#ffd27a",d.toArray()])}let o=ft([...r,...a],Ie.light);o.castShadow=o.receiveShadow=!1,e.add(n,o),e.position.y=0,t.add(e,ft([[new sn(1.5,.035,10,90,Math.PI*1.08),"#d3a550",[0,0,0],[0,0,Math.PI*.96]],...[-1,1].map(h=>[ee(.03,.32,.03,12),"#d3a550",[0,h*1.34,0]]),...[-1,1].map(h=>[yo(.06,16),"#d3a550",[0,h*1.5,0]])],Ie.brass)),t.position.y=2,t.rotation.z=-.41,t.children[1].rotation.z=Math.PI/2,i.add(t);let l=Is(ft([[Cs([[0,.34],[.1,.34],[.14,.27],[.3,.22],[.62,.19],[.74,.14],[.76,.05],[.74,0],[0,0]]),"#6d4227",[0,.1,0]]],Ie.walnut),ft([[ee(.07,.16,.045,24),"#d3a550",[0,.47,0]],[new sn(.63,.012,6,60),"#d3a550",[0,.29,0],Wp]],Ie.brass)),c=[[-2.15,0,2.3],[2.25,-.25,1.75]].map(([h,u,d],p)=>{let m=[[Kt(1.15,d,1,.035,2),"#3a3b45",[0,d/2+.14,0]]],_=[],g=[],f=[];for(let M of[-.48,.48])for(let y of[-.4,.4])g.push([ee(.05,.06,.05,12),"#17171b",[M,.13,y]]);for(let M=.36;M<d;M+=.3){g.push([Nt(1,.275,.02),"#121216",[0,M,.5]]),_.push([Kt(.97,.25,.05,.015),"#8b8e99",[0,M,.515]],...[-.43,.43].map(y=>[Mo([[y,M-.07,.54],[y,M-.06,.585],[y,M+.06,.585],[y,M+.07,.54]],.012,8),"#c9ccd4"]));for(let y=0;y<4;y++)g.push([Nt(.1,.15,.012),"#24252c",[-.31+y*.115,M,.54]]);for(let y=0;y<7;y++)g.push([Nt(.014,.13,.012),"#1a1a20",[.14+y*.028,M,.54]]);f.push([yo(.017,8),"#5dffb0",[.345,M+.04,.545]],[yo(.017,8),Math.round(M*10)%4===2?"#ffae4a":"#5dffb0",[.345,M-.04,.545]])}let v=ft(f,Ie.light);v.castShadow=!1;let w=Is(ft([...m,..._],Ie.metal),ft(g,Ie.casing),v);return w.position.set(h,0,u),w.rotation.y=p?-.35:.35,w});return i.spin=e,[l,i,...c]}function Yv(){let i=new oe,t="789\xF7456\xD7123\u2212C0.=",e=[],n=[[Kt(2.3,2.9,.42,.13,4),"#e4dfd3",[0,1.5,0]],[Kt(2,.92,.06,.03,2),"#b9b3a5",[0,2.3,.2]]];[...t].forEach((f,v)=>e.push([Kt(.38,.31,.16,.055,3),f==="="?"#e2501f":f==="C"?"#2f8763":v%4===3?"#55525f":"#f7f3ea",[-.72+v%4*.48,1.56-Math.floor(v/4)*.385,.25]])),i.add(ft(n,Ie.casing),ft(e,Ie.casing),ft([[Kt(1.9,.8,.05,.02),"#1d1a26",[0,2.3,.225]]],Ie.glass));let s=rn(512,440,f=>{f.textAlign="center",f.textBaseline="middle",f.font="700 52px PlusJakartaSans, Arial",[...t].forEach((v,w)=>{f.fillStyle=v==="="||v==="C"||w%4===3?"#fff":"#2a2638",f.fillText(v,64+w%4*128,55+Math.floor(w/4)*102.7)})});s.paint();let r=xo(1.92,1.65,s.map);r.position.set(0,.982,.333),i.add(r);let a=rn(512,216,(f,v)=>{f.fillStyle=go,f.textAlign="right",f.font="800 150px PlusJakartaSans, Arial",f.fillText(v,330,160),f.textAlign="left",f.font="700 62px PlusJakartaSans, Arial",f.fillText("min",348,160)}),o=xo(1.82,.77,a.map);o.position.set(0,2.3,.256),i.add(o),i.rotation.x=-.14,i.position.z=-.1;let l=rn(128,128,f=>{f.fillStyle="#7d4f12",f.font="700 86px Arial",f.textAlign="center",f.textBaseline="middle",f.fillText("\u20B9",64,68)});l.paint();let c=new _e({map:l.map,transparent:!0,roughness:.5,metalness:.4,polygonOffset:!0,polygonOffsetFactor:-2}),h=[[1.75,.2,7],[2.15,1,4],[1.25,1.15,2]].map(([f,v,w])=>{let M=[],y=new N;for(let b=0;b<w;b++)M.push([Cs([[0,-.05],[.34,-.05],[.36,-.035],[.36,.035],[.345,.05],[.3,.05],[.29,.036],[0,.036]],56),b%2?"#ffd069":"#f5bd4f",y.set(Math.sin(b*2.1)*.03,.155+b*.102,Math.cos(b*1.7)*.03).toArray()]);let S=xo(.44,.44,l.map);S.material=c,S.rotation.set(-Math.PI/2,0,.2),S.position.copy(y).y+=.038;let x=Is(ft(M,Ie.coin),S);return x.position.set(f,0,v),x}),u=new $e,d=new $e;u.moveTo(-.9,.5),u.lineTo(.5,.5),u.lineTo(.95,.14),u.quadraticCurveTo(1,0,.95,-.14),u.lineTo(.5,-.5),u.lineTo(-.9,-.5),u.closePath(),d.absarc(.68,0,.075,0,Math.PI*2),u.holes.push(d);let p=Is(ft([[new mn(u,{depth:.03,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:16}),"#dd5224"]],Ie.casing),ft([[new sn(.09,.026,10,28),"#d3a550",[.68,0,.04]]],Ie.brass),ft([[Mo([[.68,0,-.03],[.72,.02,.09],[.92,.2,.1],[1.12,.1,.02],[1.05,-.25,-.03],[.9,-.5,.06],[1.1,-.66,.2]],.016,50),"#e9dcc0"]],Ie.thread)),m=rn(256,128,f=>{f.fillStyle="#fff6e6",f.font="800 96px PlusJakartaSans, Arial",f.textAlign="center",f.fillText("25%",128,98)});m.paint();let _=xo(1.1,.55,m.map);_.position.set(-.2,0,.05),p.add(_),p.position.set(-2,.68,.55),p.rotation.set(-.2,.35,.1);let g;return i.count=f=>{g!==f&&a.paint(g=f)},i.count(12),[i,...h,p]}async function Xp(i,t){let e=Bn(i,{fov:24,shadow:8}),{scene:n,camera:s,sun:r,sky:a}=e;n.add(Kr(.3,120)),n.environmentIntensity=.72,r.intensity=2.15,a.intensity=.45,r.shadow.radius=4,Wv();let o=[...t.querySelectorAll("li")],l=[];for(let b of[Xv,qv,Yv])l.push(b()),await De();let c=l.map((b,R)=>{let E=new oe,P=ft([[Cs([[0,.1],[3.2,.1],[3.27,.08],[3.3,.03],[3.3,-.1],[0,-.1]],96),"#cfa878"]],Ie.oak);return P.castShadow=!1,E.add(P,...b),E.position.x=R*is,b.forEach((L,I)=>L.order=I),n.add(E),{island:E,props:b}}),h=c[1].props[1],u=c[2].props[0],d=[];for(let b=-5.6;b<is*2+6;b+=.74)_(b)>3.55&&d.push([Kt(.42,.07,.2,.03),"#efe8da",[b,.03,g(b)],[0,-f(b),0]]);let p=ft(d,Ie.stone);p.castShadow=!1,n.add(p),await De();let m=Pp(Ie.casing,Ie.glass,Ie.rubber);m.scale.setScalar(.82),n.add(m);function _(b){return Math.hypot(b-ze(Math.round(b/is),0,2)*is,g(b))}function g(b){return 2.35+Math.sin((b/is-.5)*Math.PI*2)*0+Math.cos(b/is*Math.PI*2)*.75}function f(b){return-Math.sin(b/is*Math.PI*2)*.75*Math.PI*2/is}let v=0,w=1,M=0,y=0,S=-1,x=()=>{let b=t.getBoundingClientRect();v=b.top+scrollY,w=Math.max(1,b.height-innerHeight)};return e.fit=()=>{x();let b=e.width<800,E=Math.max((b?7.6:15.5)/2/Math.tan(s.fov*Math.PI/360)/s.aspect,b?20:17);e.near={narrow:b,distance:E}},e.warm=[()=>{e.frame(0,0),e.born=void 0}],e.frame=(b,R)=>{let E=ze((scrollY-v)/w)*2,P=Math.min(1,Math.floor(E)),L=P+he((E-P-.22)/.56);M+=(L-M)*Math.min(1,b*9),Math.abs(L-M)>1.2&&(M=L);let I=M*is,U=(I-(m.lastX??I))/Math.max(b,.001);m.lastX=I,y+=(U-y)*Math.min(1,b*8);let O=Math.min(1,Math.abs(y)/4),k=I-.2;m.position.set(k,.03+.08*he((3.7-_(k))/.5)+Math.abs(Math.sin(R*13))*.05*O,g(k)),m.rotation.set(0,O*Math.sign(y)*1.05*(1-.15)-f(k)*O+(1-O)*(.16+Math.sin(R*1.1)*.14),-y*.008),c.forEach(({props:pt},H)=>{let at=H?ze((M-H+.62)/.55):ze((R-(e.born??=R))/1.1);pt.forEach(ut=>{let tt=gi(ze(at*1.9-ut.order*(.9/pt.length)));ut.scale.setScalar(Math.max(.001,tt))})}),h.spin.rotation.y=Math.sin(R*.25)*.6-3.2;let B=ze((M-1.55)/.45);u.count(Math.round(12-10*he(B)));let{narrow:q,distance:G}=e.near,$=q?0:-3.1;s.position.set(I+$+1.6,G*.3+1.2,G*.955),s.lookAt(I+$,q?3.5:1.75,0),r.position.set(I-5,11,7),r.target.position.set(I,0,0);let rt=Math.round(M);rt!==S&&(S=rt,t.dataset.chapter=rt);let Z=Math.abs(M-rt)<.2;return o.forEach((pt,H)=>pt.classList.toggle("now",Z&&H===rt)),!0},t.addEventListener("focusin",b=>{let R=o.indexOf(b.target.closest("li"));R>=0&&R!==S&&t.classList.contains("pinned")&&(x(),scrollTo({top:v+w*R/2,behavior:"instant"}))}),new IntersectionObserver(([b])=>document.documentElement.classList.toggle("riding",b.isIntersecting),{rootMargin:"-45% 0px"}).observe(t),new ResizeObserver(x).observe(document.body),e}var{abs:Qs,atan2:Zv,cos:Jv,max:_i,min:Ui,sin:js,sqrt:bo}=Math,qp=Math.PI,wo=(i,t,e)=>{let n=_i(e-Qs(i-t),0)/e;return Ui(i,t)-n*n*e/4},Kc=(i,t,e)=>-wo(-i,t,e),ss=(i,t,e)=>-wo(-i,-t,e),jr=(i,t,e=0)=>bo(i*i+t*t+e*e),Ue=(i,t,e,n,s,r)=>{let a=1/n,o=1/s,l=1/r;return(c,h,u)=>{let d=(c-i)*a,p=(h-t)*o,m=(u-e)*l,_=bo(d*d+p*p+m*m);return _<1e-4?-Ui(n,s,r):_*(_-1)/bo(d*d*a*a+p*p*o*o+m*m*l*l)}},bn=(i,t,e,n,s,r,a,o,l=0)=>{let c=n-i,h=s-t,u=r-e,d=1/(c*c+h*h+u*u);return(p,m,_)=>{p-=i,m-=t,_-=e;let g=Ui(1,_i(0,(p*c+m*h+_*u)*d));return p-=g*c,m-=g*h,_-=g*u,bo(p*p+m*m+_*_)-a-(o-a)*g-l*4*g*(1-g)}},Fi=(...i)=>(t,e,n)=>{let s=9;for(let r=0;r<i.length;r++){let a=i[r],o=a[0](t,e,n),l=a[1]||.001;s=a[2]?Kc(s,o,l):wo(s,o,l)}return s},$u=(i,t)=>{let e=t.map((s,r)=>s-i[r]),n=Math.hypot(...e);return e.map(s=>s/n)},qu=(i,t,e)=>(i[0]-t[0])*e[0]+(i[1]-t[1])*e[1]+(i[2]-t[2])*e[2],$v=.63,Kv=.58,Qv=.97,jv=.87,So=[.2,2.03,0],si=[.43,.2,-.05],Ku=.42,Qc=i=>[3.47+i*1.09,.5-.06*i-.38*he((i-.3)/.7)],$p=(i,t,e,n,s)=>{let r=t.clone().sub(i),a=Ui(r.length(),(e+n)*.9985);r.normalize();let o=(a*a+e*e-n*n)/(2*a),l=s.clone().addScaledVector(r,-s.dot(r)).normalize();return i.clone().addScaledVector(r,o).addScaledVector(l,bo(_i(0,e*e-o*o)))},Kp=(i,t,e=0)=>{let[n,s]=Qc(i),r=new N(t*(.47-.05*i),3.15-e+.13*i,-.03),a=new N(t*(Ku+.015),n-e-.17,s-.09);return{shoulder:r,wrist:a,elbow:$p(r,a,$v,Kv,new N(t*(.62+.5*i),-1+i*.95,.22))}},Qu=.3,ju=Kp(Qu,1),Ni=ju.shoulder.toArray(),Yn=ju.elbow.toArray(),xi=ju.wrist.toArray(),Qp=(i,t)=>$p(i,new N(t*si[0],si[1],si[2]),Qv,jv,new N(t*.3,0,1)),Qr=Qp(new N(...So),1).toArray(),Ps=(i,t,e,n=0,s=0,r=0)=>i.map((a,o)=>a+(t[o]-a)*e+[n,s,r][o]),jp=Fi([Ue(0,2.86,-.01,.41,.44,.25)],[Ue(0,2.4,.01,.3,.42,.19),.2],[Ue(0,2.08,-.01,.36,.22,.235),.2],[Ue(.19,2.96,.15,.22,.15,.12),.07],[Ue(.33,2.8,-.07,.13,.34,.17),.1],[bn(.06,3.4,-.07,.42,3.2,-.05,.09,.1),.14]),Wu=Fi([bn(...So,...Qr,.225,.14,.035)],[Ue(.31,1.6,.09,.15,.36,.14),.1],[Ue(.24,1.27,.1,.075,.13,.08),.08],[Ue(.17,1.98,-.14,.2,.22,.18),.1],[Ue(Qr[0],Qr[1],Qr[2]+.05,.095,.12,.085),.06],[bn(...Qr,...si,.12,.072),.08],[Ue(.36,.8,-.045,.125,.25,.125),.08],[Ue(.405,.77,-.05,.09,.24,.1),.04]),ty=Fi([Ue(Ni[0]+.07,Ni[1]+.04,Ni[2],.19,.175,.18)],[bn(...Ni,...Yn,.13,.088,.02),.1],[bn(...Ps(Ni,Yn,.25,0,-.03,-.05),...Ps(Ni,Yn,.8,0,-.02,-.03),.085,.07,.03),.06],[bn(...Ps(Ni,Yn,.25,0,.03,.05),...Ps(Ni,Yn,.75,0,.03,.03),.07,.055,.04),.06],[bn(...Yn,...xi,.09,.064),.05],[bn(...Ps(Yn,xi,.1),...Ps(Yn,xi,.62),.083,.07,.03),.06]),tm=Ue(0,3.76,-.03,.215,.245,.26),Yu=Fi([tm],[Ue(0,3.6,.06,.155,.19,.175),.12],[Ue(0,3.465,.145,.085,.055,.07),.08],[Ue(.1,3.5,.03,.06,.07,.1),.08],[bn(.02,3.745,.222,.11,3.745,.185,.022,.02),.05],[Ue(.083,3.69,.25,.05,.032,.05),.05,"cut"],[Ue(.08,3.69,.188,.038,.028,.03),.015],[bn(0,3.71,.225,0,3.625,.262,.018,.03),.035],[Ue(0,3.557,.222,.055,.012,.022),.02],[Ue(0,3.53,.218,.045,.014,.022),.02],[Fi([Ue(.222,3.67,-.02,.03,.07,.05)],[Ue(.255,3.68,0,.02,.04,.025),.02,"cut"]),.03],[bn(0,3.2,-.05,0,3.52,-.02,.15,.135),.07]),$c=Fi([jp],[ty,.11],[Yu,.09]),ey=Fi([jp],[Ue(0,2.3,0,.34,.4,.24),.12]),Yp=(i,t,e)=>{let n=ey(i,t,e)-.026-.007*(1+js(t*17+js(i*9+1)*1.7+e*7))*he((2.75-t)/.4);return n=Kc(ss(n,2.1-t,.03),jr(i,(t-3.5)*.62)-.215+_i(0,-e)*.35,.03),Kc(n,jr(i-.62,(t-3.16)*.78)-.29,.03)},ny=Fi([bn(.2,1.98,-.02,.33,1.3,.03,.265,.245)],[Ue(0,2.1,-.01,.37,.24,.25),.1]),Zp=(i,t,e)=>{let n=ny(i,t,e)-.006*(1+js(i*24+t*9+e*15))*he((1.95-t)/.4);return ss(ss(n,t-2.24,.02),1.36+(i-.3)*.12-t,.025)},em=i=>(t,e,n)=>(t-=si[0],i(t*.97-n*.24,e,t*.24+n*.97)),iy=Fi([Ue(0,.12,.2,.115,.1,.24)],[Ue(0,.15,-.06,.1,.14,.15),.12],[bn(0,.2,-.05,0,.1,.28,.09,.07),.06]),sy=em((i,t,e)=>ss(ss(iy(i,t,e),.07-t,.01),t-.27-e*.1,.02)),ry=em((i,t,e)=>{let n=Ui(1,_i(0,(e+.1)/.38));return ss(jr(i-.008*n,e+.1-n*.38)-.108-.022*n,Qs(t-.05)-.05,.035)}),ay=bn(si[0],.1,si[2],si[0]-.025,.48,si[2]+.01,.088,.094),oy=(i,t,e)=>ss(ay(i,t,e),t-.42,.03),ly=(i,t,e)=>{let n=he((t-3.8)/.16),s=js(i*34+js(e*17)*2)*js(e*27+i*9),r=e>.03?3.64+(e-.03)*1.55-.2*_i(0,e-.15):3.64+(e-.03)*.5;return ss(tm(i,t,e)-.01-n*(.045+.12*_i(0,e)+.014*s),Ui(r,3.875+i*.1)-t,.02)},Xu=.1,cy=Fi([Ue(0,-.075,-.115,.13,.125,.062)],[bn(.01,-.1,-.1,.015,-.2,-.1,.075,.07),.08],[bn(-.1,-.1,-.07,-.06,-.13,.05,.045,.034),.05]),[Zu,Ju]=Qc(Qu),Jp=(i,t,e)=>{i-=Ku,t-=Zu,e-=Ju;let n=9,s=Zv(t,e);s<-qp/2&&(s+=2*qp);for(let r=0;r<4;r++){let a=Ui(3.5,_i([-.5,-.65,-.6,-.3][r],s));n=wo(n,jr(i-(r-1.5)*.064,t-js(a)*(Xu+.034),e-Jv(a)*(Xu+.034))-.034+(r===3)*.004,.012)}return Kc(wo(n,cy(i,t,e),.035),jr(t,e)-Xu,.01)},hy=bn(...Ps(Yn,xi,.72),...Ps(Yn,xi,1.1),.078,.084),nm=$u(Yn,xi),uy=(i,t,e)=>ss(hy(i,t,e),Qs(qu([i,t,e],xi,nm)+.05)-.085,.02);function dy(i,[t,e,n],[s,r,a],o,l,c,h,u){let d=(P,L,I)=>i(Qs(P),L,I),[m,_,g]=[s-t,r-e,a-n].map(P=>Math.ceil(P/o/4)*4),f=m+1,v=f*(_+1),w=new Float32Array(v*(g+1)).fill(9),M=[],y=o*4*1.25;for(let P=0;P<g;P+=4)for(let L=0;L<_;L+=4)for(let I=0;I<m;I+=4)if(!(Qs(d(t+(I+2)*o,e+(L+2)*o,n+(P+2)*o))>y)){M.push([I,L,P]);for(let U=P;U<=P+4;U++)for(let O=L;O<=L+4;O++)for(let k=I;k<=I+4;k++){let B=U*v+O*f+k;w[B]===9&&(w[B]=d(t+k*o,e+O*o,n+U*o))}}let S=new Map,x=new Ut(l),b=.004,R=[0,1,f,f+1,v,v+1,v+f,v+f+1],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let[P,L,I]of M)for(let U=I;U<I+4;U++)for(let O=L;O<L+4;O++)for(let k=P;k<P+4;k++){let B=U*v+O*f+k,q=0;for(let Xt of R)q+=w[B+Xt]<0;if(!q||q===8)continue;let G=0,$=0,rt=0,Z=0;for(let[Xt,wt]of E){let Lt=w[B+R[Xt]],Ot=w[B+R[wt]];if(Lt<0==Ot<0)continue;let nt=Lt/(Lt-Ot);G+=(Xt&1)+nt*((wt&1)-(Xt&1)),$+=(Xt>>1&1)+nt*((wt>>1&1)-(Xt>>1&1)),rt+=(Xt>>2)+nt*((wt>>2)-(Xt>>2)),Z++}let pt=t+(k+G/Z)*o,H=e+(O+$/Z)*o,at=n+(U+rt/Z)*o,ut,tt,lt;for(let Xt=0;Xt<2;Xt++){let wt=d(pt,H,at);ut=d(pt+b,H,at)-wt,tt=d(pt,H+b,at)-wt,lt=d(pt,H,at+b)-wt;let Lt=jr(ut,tt,lt)||1;if(ut/=Lt,tt/=Lt,lt/=Lt,!Xt){let Ot=_i(-.5*o,Ui(.5*o,wt));pt-=ut*Ot,H-=tt*Ot,at-=lt*Ot}}S.set(B,u.at.length/3),u.at.push(pt,H,at),u.normal.push(ut,tt,lt);let Et=.5+.5*he(h(Qs(pt+ut*.09),H+tt*.09,at+lt*.09)/.085);u.color.push(x.r*Et,x.g*Et,x.b*Et),py(pt,H,at,c,u)}for(let P of S.keys())for(let[L,I,U]of[[1,f,v],[f,v,1],[v,1,f]]){let O=w[P]<0,k=w[P+L]<0;if(O===k)continue;let B=S.get(P),q=S.get(P-I),G=S.get(P-I-U),$=S.get(P-U);q===void 0||G===void 0||$===void 0||(O?u.index.push(B,q,G,B,G,$):u.index.push(B,G,q,B,$,G))}}var im=$u(Ni,Yn),fy=$u([0,0,0],im.map((i,t)=>i+nm[t]));function py(i,t,e,n,s){let r=i<0?7:2,a=[Qs(i),t,e],o;if(n==="hand")o=[[r+2,1]];else if(n==="shoe")o=[[1,1]];else if(t<2.35){let c=he((2.2-t)/.42)*he(a[0]/.09+.25),h=he((Qr[1]+.12-t)/.24),u=he((.3-t)/.16);o=[[0,1-c],[r+3,c*(1-h)],[r+4,c*h*(1-u)],[1,u]]}else{let c=a[0]>.29?he(qu(a,Yn,fy)/.24+.5):0,h=_i(c,he((qu(a,Ni,im)+.06)/.34)*he((a[0]-.22)/.2)*_i(he((a[0]-.5)/.14),he((t-2.82)/.25)))*(n==="shirt"?.4:1);o=[[0,1-h],[r,h*(1-c)],[r+1,h*c]]}let l=o.reduce((c,[,h])=>c+h,0)||1;for(let c=0;c<4;c++)s.bone.push(o[c]?.[0]||0),s.weight.push((o[c]?.[1]||0)/l)}function sm(i=1){let t=new oe,e={at:[],normal:[],color:[],bone:[],weight:[],index:[]},n=.046/i,s="#9a6340",r=(g,f,v)=>Ui(Wu(g,f,v),Zp(g,f,v)),a=(g,f,v)=>Ui($c(g,f,v),Yp(g,f,v)),o=()=>1,l=Array.from({length:12},()=>new Fr),c=new le,h=new N,u=new N,d=new N,p=(g,f,v,w)=>{d.copy(v).sub(f).normalize(),h.crossVectors(d,w).normalize(),u.crossVectors(h,d),g.position.copy(f),g.quaternion.setFromRotationMatrix(c.makeBasis(d,u,h))},m=new N;t.pose=(g,f=0)=>{l[0].position.set(0,-f,0);for(let M of[1,-1]){let y=M>0?2:7,{shoulder:S,elbow:x,wrist:b}=Kp(g,M,f),[R,E]=Qc(g);m.copy(b).sub(S),p(l[y],S,x,m),p(l[y+1],x,b,m.copy(S).sub(b)),l[y+2].position.set(M*Ku,R-f,E);let P=new N(M*So[0],So[1]-f,So[2]),L=Qp(P,M);p(l[y+3],P,L,m.set(0,0,1)),p(l[y+4],L,new N(M*si[0],si[1],si[2]),m)}let[v,w]=Qc(g);return[v-f,w]};let _=(...g)=>()=>dy(...g,e);return t.steps=[_(Wu,[.1,.3,-.3],[.62,1.5,.4],n,s,"skin",r),_(Wu,[-.62,.3,-.3],[-.1,1.5,.4],n,s,"skin",r),_($c,[-1.24,2.62,-.4],[-.2,3.5,.74],n,s,"skin",a),_($c,[-.2,2.9,-.4],[.2,3.5,.5],n,s,"skin",a),_($c,[.2,2.62,-.4],[1.24,3.5,.74],n,s,"skin",a),_(Yu,[-.3,3.4,-.34],[.3,4.05,.34],.026/i,s,"skin",Yu),_(Yp,[-.6,2,-.4],[.6,3.5,.4],n,"#e2491b","shirt",a),_(Zp,[-.7,1.25,-.44],[.7,2.34,.44],n,On,"skin",r),_(ly,[-.3,3.4,-.36],[.3,4.15,.36],.026/i,"#1d1715","skin",o),_(sy,[-.8,0,-.4],[.8,.4,.6],.034/i,"#f4f1ea","shoe",o),_(ry,[-.8,-.06,-.4],[.8,.18,.6],.034/i,We,"shoe",o),_(oy,[-.6,.05,-.24],[.6,.48,.16],.034/i,"#f4f1ea","shoe",o),_(Jp,[-.62,Zu-.34,Ju-.26],[.62,Zu+.22,Ju+.22],.026/i,s,"hand",Jp),_(uy,[-.9,xi[1]-.3,xi[2]-.25],[.9,xi[1]+.2,xi[2]+.2],.034/i,On,"hand",o),()=>{let g=new Se,f=(w,M,y,S=Float32Array)=>g.setAttribute(w,new Ve(new S(M),y));f("position",e.at,3),f("normal",e.normal,3),f("color",e.color,3),f("skinIndex",e.bone,4,Uint8Array),f("skinWeight",e.weight,4),g.setIndex(e.index);let v=new La(g,Ae(un(),{wear:.1,scale:2.2,bump:.0025,roughness:.8,ground:-9,rise:1}));v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,t.pose(Qu),t.add(v,...l),t.updateMatrixWorld(!0),v.bind(new Da(l)),t.triangles=e.index.length/3}],t}var my=.55,rm=[0,0,Math.PI/2],tr={ground:-9,rise:1},am=(i,t=48)=>new Cn(i.map(e=>new ot(...e)),t);function gy(i=1,t=0){let e=new oe,n=un(),s=Ae(n,{wear:.1,scale:1.2,bump:.006,blocks:i<1?0:-1,metalness:1,roughness:.2,...tr}),r=Ae(n,{wear:.3,scale:2.6,bump:.012,roughness:.62,...tr}),a=Ae(n,{wear:.25,scale:2,bump:.004,roughness:.5,...tr}),l=[[am([[0,-.84],[.15,-.84],[.145,-.66],[.15,-.52],[.18,-.25],[.192,0],[.18,.25],[.15,.52],[.145,.66],[.15,.84],[0,.84]].map(([f,v])=>[f*i,v*(1+t/.84)])),"#dfe1e8",[0,0,0],rm]];for(let f of[-1,1])l.push([am([[0,-.07],[.27,-.07],[.3,-.04],[.3,.04],[.27,.07],[0,.07]].map(([v,w])=>[v*(i+1)/2,w])),"#d3d5dd",[f*(.73+t),0,0],rm]);let c=new $e,h=.7,u=.09;for(let f=0;f<6;f++){let v=E=>[Math.cos(E*Math.PI/3)*h,Math.sin(E*Math.PI/3)*h],[w,M]=v(f),[y,S]=v(f-1),[x,b]=v(f+1),R=u/h;c[f?"lineTo":"moveTo"](w+(y-w)*R,M+(S-M)*R),c.quadraticCurveTo(w,M,w+(x-w)*R,M+(b-M)*R)}c.closePath();let d=$s(new mn(c,{depth:.72,bevelSize:.1,bevelOffset:-.06,bevelThickness:.13,bevelSegments:5,curveSegments:4}).translate(0,0,-.36),.7),p=[],m=[],{map:_,paint:g}=rn(256,256,f=>{f.fillStyle="#f4efe6",f.textAlign="center",f.textBaseline="middle",f.font="800 118px PlusJakartaSans",f.fillText("VS",128,134)});g();for(let f of[-1,1]){p.push([d.clone(),"#26242c",[f*(1.24+t),0,0],[0,Math.PI/2,0]],[new sn(.47,.03,10,56),"#26242c",[f*(1.73+t),0,0],[0,Math.PI/2,0]]),m.push([new sn(.4,.016,8,56),We,[f*(1.732+t),0,0],[0,Math.PI/2,0]]);let v=new Wt(new Ce(.62,.62),new _e({map:_,transparent:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2}));v.position.x=f*(1.735+t),v.rotation.y=f*Math.PI/2,e.add(v)}return e.add(ft(l,s),ft(p,r),ft(m,a)),e}function xy(){let i=un(),t=new oe,e=Ae(i,{wear:.75,scale:3,run:[2.4,.09],bump:.006,roughness:.5,...tr}),n=Ae(i,{wear:.1,scale:3.2,bump:.002,roughness:.34,...tr}),s=Ae(i,{wear:.5,scale:6,bump:.01,roughness:.95,...tr}),r=new $e;r.moveTo(-.17,-.8),r.bezierCurveTo(-.2,-.6,-.5,-.56,-.72,-.28),r.bezierCurveTo(-1.04,.14,-.98,1.27,0,1.29),r.bezierCurveTo(.98,1.27,1.04,.14,.72,-.28),r.bezierCurveTo(.5,-.56,.2,-.6,.17,-.8);let a=new $e;a.moveTo(-.55,-.43),a.bezierCurveTo(-.61,-.39,-.67,-.34,-.71,-.28),a.bezierCurveTo(-1.02,.14,-.96,1.25,0,1.27),a.bezierCurveTo(.96,1.25,1.02,.14,.71,-.28),a.bezierCurveTo(.67,-.34,.61,-.39,.55,-.43),a.closePath();let o=(u,d,p,m=.004)=>$s(new mn(u,{depth:d,bevelSize:m,bevelOffset:-m,bevelThickness:m,bevelSegments:2,curveSegments:40}).translate(0,0,p),.6),l=["#d9b98a","#a87445","#e0c396","#a87445","#d9b98a"].map((u,d)=>[o(r,.018,-.05+d*.02,.002),u]),c=new $e;c.moveTo(-.15,-.66),c.bezierCurveTo(-.13,-1,-.15,-1.3,-.21,-1.68),c.quadraticCurveTo(0,-1.73,.21,-1.68),c.bezierCurveTo(.15,-1.3,.13,-1,.15,-.66),c.closePath();let h=u=>$s(new mn(c,{depth:.055,bevelSize:.07,bevelOffset:-.05,bevelThickness:.075,bevelSegments:6,curveSegments:16}).translate(0,0,u),1);return t.add(ft([...l,[h(.06),"#8a5530"],[h(-.115),"#8a5530"]],e),ft([[o(a,.035,.056),"#f0a63c"],[o(a,.035,-.091),"#f0a63c"]],s),ft([[o(a,.028,.093,.006),"#b5140f"],[o(a,.028,-.121,.006),"#17161a"]],n),ft([[ee(.062,.012,.062,28),We,[0,-.86,.194],[Math.PI/2,0,0]]],n)),t.ball=ft([[new nn(.24,40,28),"#f6f3ec"],[new sn(.2395,.0016,4,64),"#d8d3c8",[0,0,0],[.5,.4,0]]],Ae(i,{wear:.1,scale:5,bump:.003,roughness:.48,...tr})),t}async function td(i,t){let e=Bn(i,{fov:24,shadow:3.2}),{scene:n,camera:s}=e,r=t==="bat"?xy():new oe;n.add(r);let{sun:a,sky:o}=e,l=new Wt(new Ce(9,9),new Gs({color:"#170f45",opacity:.34}));l.position.z=-1.05,l.receiveShadow=!0,n.add(l),a.position.set(-2.6,5,11),a.intensity=2.5,a.shadow.mapSize.set(512,512),a.shadow.autoUpdate=!1,o.intensity=.35,n.environmentIntensity=.85,r.ball&&n.add(r.ball);let c,h;if(t!=="bat"){c=sm(innerWidth<800?.8:1);for(let g of c.steps)await De(),g();r.add(c,h=gy(.52,.14)),l.position.set(0,0,0),l.rotation.x=-Math.PI/2,r.add(l),r.position.y=-2.12,r.rotation.x=my,a.position.set(-2.2,9,8),Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4})}e.fit=()=>{s.position.set(0,0,t==="bat"?10.4:14.6)};let u={x:0,y:0,tx:0,ty:0};de.matches||i.parentNode.addEventListener("pointermove",g=>{if(g.pointerType!=="mouse")return;let f=i.getBoundingClientRect();u.tx=(g.clientX-f.left-f.width/2)/f.width,u.ty=(g.clientY-f.top-f.height/2)/f.height},{passive:!0});let d=-9,p=0,m=0,_=()=>{p-d>(c?6:1)&&(d=p),e.wake()};return i.addEventListener("pointerenter",_),i.addEventListener("click",_),e.warm=[()=>e.frame(0,0)],e.frame=(g,f)=>{p=de.matches?2:f,a.shadow.needsUpdate=m++%2===0||de.matches,u.x+=(Math.max(-1.2,Math.min(1.2,u.tx))-u.x)*Math.min(1,g*5),u.y+=(Math.max(-1.2,Math.min(1.2,u.ty))-u.y)*Math.min(1,g*5);let v=(p-d)/1,w=v>0&&v<1?Math.sin(v*Math.PI):0;if(t==="bat"){r.position.set(.02,.36+Math.sin(p*1.1)*.06,0),r.rotation.set(-.15+u.y*.5-w*.7,.5+u.x*.9,-.5+u.x*.12);let M=Math.abs(Math.sin(p*2.6));r.ball.position.set(1.5+u.x*.2,.9+M*(.55+w*.5),.5)}else{de.matches?d=p-2.6:p-d>8&&(d=p);let M=p-d,y=he((M-.55)/1.35)*(1-he((M-3.4)/1.9)),S=1-he(M*2)*(1-he((M-5.2)/.8)),x=.1*he(M/.45)*(1-he((M-.5)/.4))+.04*he((M-4.7)/.5)*(1-he((M-5.3)/.7)),b=Math.sin(p*1.9)*.012*S,[R,E]=c.pose(y+b*.5,x-b);h.position.set(0,R,E),h.rotation.set(.35-y*.5,0,Math.sin(p*1.3)*.012*y),r.rotation.y=-.48+u.x*.35}return!0},e}var ri=1.35,_y=.13,ea=.058,ta=72,ed=8,jc=12,th=i=>ri*(1-_y*(1-Math.abs(i)**1.7)),om=i=>new Qe({transparent:!0,depthWrite:!1,side:je,uniforms:{cells:{value:new ot(10,10)},span:{value:3}},vertexShader:"attribute vec2 at; varying vec2 vP; void main() { vP = at; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec2 cells; uniform float span; varying vec2 vP;
    float band(float d, float a, float w) { return clamp((min(d + w * .5, a) - max(d - w * .5, -a)) / w, 0., 1.); }
    float cord(float x, float w) { return mix(band(fract(x + .5) - .5, .075, w), .15, smoothstep(.6, 1.1, w)); }
    void main() {
      float x = abs(vP.x), y = vP.y, end = span - .13;
      vec2 w = fwidth(vP)${i?" + vec2(.012 + .055 * y)":""}, c = vP * cells, cw = w * cells;
      float up = cord(c.x, cw.x), across = cord(c.y, cw.y), net = max(up, across);
      vec2 k = abs(fract(c + .5) - .5); float far = max(cw.x, cw.y);
      net = max(net, (1. - smoothstep(.13, .13 + far, length(k))) * (1. - smoothstep(.3, .8, far)));
      net = max(net, band(y - .035, .018, w.y)) * step(.018, y);
      net = max(net * band(x, end, w.x), band(x - end, .022, w.x) * step(.01, y));
      // Short laces tie the side hem to the post.
      net = max(net, band(fract(y * 5. + .5) - .5, .07, w.y * 5.) * step(end, x) * step(x, span) * step(.06, y) * step(y, .95));
      ${i?`net = max(net * .8 * (1. - smoothstep(.9, .96, y)), band(y - .95, .055, w.y) * band(x, span, w.x));
      net = max(net, max(band(x - span, ${ea}, w.x), band(x, .035, w.x)) * band(y, 1.01, w.y));
      gl_FragColor = vec4(.09, .06, .27, net * .42);`:`float lit = smoothstep(.0, .07, fract(c.y + .5) - .5) * across;
      gl_FragColor = vec4(mix(vec3(.085, .075, .14), vec3(.36, .33, .46), lit * .6), net * .94);`}
    }`});function lm(i){let t=Bn(i,{fov:20}),{scene:e,camera:n,sun:s,sky:r}=t,a=un(),o=new oe,l=i.closest(".offtime"),c={ground:-9,rise:1},h=Ae(a,{wear:.12,scale:1.5,bump:.003,metalness:1,roughness:.36,...c}),u=Ae(a,{wear:.25,scale:2,bump:.006,roughness:.55,...c}),d=()=>{let L=new Ce(1,1,ta,ed);return L.setAttribute("at",new Ve(new Float32Array(L.attributes.position.count*2),2)),L},p=new Wt(d(),om(!1)),m=new Wt(d(),om(!0));m.renderOrder=-1,p.renderOrder=1;let{map:_,paint:g}=rn(128,128,L=>{L.fillStyle="#fbfaf6",L.fillRect(0,0,128,128),L.fillStyle="#00000009";for(let I=0;I<128;I+=4)L.fillRect(I,0,2,128),L.fillRect(0,I,128,2);L.fillStyle="#a19bb5";for(let I of[24,80])for(let U=2;U<128;U+=16)L.fillRect(U,I,10,8)});_.wrapS=_.wrapT=fs,g();let f=new Wt(new Ce(1,1,ta,jc),new _e({map:_,emissive:"#fff",emissiveMap:_,emissiveIntensity:.16,roughness:.7,side:je})),v=[-1,1].map(L=>{let I=new oe,U=[Math.PI/2,0,0],k=[[new Cn([[ea,0],[ea,ri+.03]].map(q=>new ot(...q)),28),"#c6c8d4",[0,0,0],U]];for(let q=0;q<4;q++)k.push([ee(.016,.02,.014,6),"#f0f1f6",[Math.cos(q*1.571+.785)*.098,Math.sin(q*1.571+.785)*.098,.034],U]);let B=[[ee(.125,.025,.115),"#3a3745",[0,0,.014],U],[ee(.085,.05,.07),"#3a3745",[0,0,.045],U],[new Cn([[0,.045],[.03,.042],[.058,.02],[.066,-.01],[.066,-.05],[ea,-.05]].map(q=>new ot(...q)).reverse(),28),"#26242c",[0,0,ri+.03],U],[new sn(ea+.002,.01,8,28),We,[0,0,ri-.32]]];return L>0&&(B.push([Kt(.1,.14,.2,.025),"#26242c",[.01,-.09,ri*.56]]),k.push([ee(.03,.05),"#d9dbe4",[.01,-.18,ri*.56],[0,0,0]],[Kt(.03,.02,.17,.009),"#d9dbe4",[.01,-.205,ri*.56+.06]]),B.push([ee(.02,.08),We,[.01,-.245,ri*.56+.13],[0,0,0]])),I.add(ft(k,h),ft(B,u)),I}),w=th(0),M=ft([[Kt(.075,.016,w,.006),"#f7f5ef",[0,-.045,w/2]],[Kt(.1,.03,.06,.012),"#c9cbd6",[0,-.055,w*.3]],[ee(.05,.02),"#c9cbd6",[0,-.03,.01],[Math.PI/2,0,0]]],u);o.add(m,p,f,M,...v),e.add(o),s.position.set(-2.6,5,11),s.castShadow=!1,s.intensity=2.3,r.intensity=.5,e.environmentIntensity=.9;let y=3,S=!0,x=100,b=[],R=0,E=new ot;function P(){let L=(k,B)=>{let q=0;for(let G of b){let $=R-G.at,rt=(k-G.x)/(.45+$*.7);q+=G.force*Math.exp(-$*2.6-rt*rt)*Math.sin($*15-Math.abs(k-G.x)*2.2)}return q*(B*(1-B)*3.4+.12*B)*Math.min(1,Math.abs(k)*3,(y-Math.abs(k))*2)},I=p.geometry.attributes,U=m.geometry.attributes,O=f.geometry.attributes;for(let k=0,B=0;B<=ed;B++)for(let q=0;q<=ta;q++,k++){let G=q/ta*2-1,$=G*y,rt=B/ed,Z=rt*th(G),pt=L($,rt);I.position.setXYZ(k,$,pt,Z),I.at.setXY(k,$,rt);let H=G*(y+.25),at=rt*1.12,ut=at*th(Math.min(1,Math.abs(H/y)));U.position.setXYZ(k,H+E.x*ut,L(Math.max(-y,Math.min(y,H)),rt)+E.y*ut,.004),U.at.setXY(k,H,at)}for(let k=0,B=0;B<=jc;B++)for(let q=0;q<=ta;q++,k++){let G=q/ta*2-1,$=G*(y-ea*.6),rt=B/jc*Math.PI*2,Z=Math.sin(rt),pt=Math.cos(rt);O.position.setXYZ(k,$,L($,1)-Math.sign(Z)*Math.abs(Z)**.6*.034,th(G)-.065+Math.sign(pt)*Math.abs(pt)**.6*.075),O.uv.setXY(k,$*2,B/jc*2)}for(let k of[I.position,I.at,U.position,U.at,O.position,O.uv])k.needsUpdate=!0;f.geometry.computeVertexNormals()}if(t.fit=()=>{let{width:L,height:I}=t,U=-(L<I?i.offsetTop:i.offsetLeft);S=L<I;let O=Math.min(L,I)/2,k=Math.max(L,I)/2;x=Math.min(150,O*.78),y=(k-U*.62)/x;let B=Math.max(6,Math.round(x/12)),q=Math.round(y*B)/y;for(let lt of[p,m])lt.material.uniforms.cells.value.set(q,B),lt.material.uniforms.span.value=y;o.rotation.z=S?Math.PI/2:0,E.set(...S?[-.3,-.5]:[.3,-.5]);let G=ri+y*ri/Math.max(.03,U*.2/x),$=(G-ri)/ri,rt=G*.5,Z=G*1.1,pt=rt/G;n.position.set(S?$:0,S?0:-$,G);let[H,at]=[n.position.x,n.position.y],ut=L/2/x,tt=I/2/x;n.projectionMatrix.makePerspective((-ut-H)*pt,(ut-H)*pt,(tt-at)*pt,(-tt-at)*pt,rt,Z),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();for(let[lt,Et]of v.entries())Et.position.x=(lt*2-1)*y;p.frustumCulled=m.frustumCulled=f.frustumCulled=!1,P()},!de.matches){let L=null,I=U=>{let O=i.getBoundingClientRect(),k=(U.clientX-O.left-O.width/2)/x,B=(O.top+O.height/2-U.clientY)/x,q=(S?-k:B)-.45,G=S?B:k,$=L;L=q,!(!(U.type==="pointerdown"?Math.abs(q)<.6:U.pointerType==="mouse"&&$!==null&&$*q<0)||Math.abs(G)>y)&&(b=[...b.slice(-2),{x:G,at:R=performance.now()/1e3,force:Math.sign(q-($??0)||1)*.16}],t.wake())};l.addEventListener("pointermove",I,{passive:!0}),l.addEventListener("pointerdown",I,{passive:!0})}return t.frame=(L,I)=>{R=I;let U=b.length>0;return b=b.filter(O=>I-O.at<2.2),U&&P(),U},t}var To=Math.PI*2,rs="#dba94f",nd=[Math.PI/2,0,0],wn=(i={})=>Ae(un(),{ground:0,rise:.5,...i}),er=(i,t=48)=>new Cn(i.map(e=>new ot(...e)),t),id=i=>new Un(i.map(t=>new N(...t))),vy=(i,t,e=24,n=6)=>new Xn(id(i),e,t,n),ia=(...i)=>{let t=new oe;return t.add(...i),t},ih=(i,t,e)=>{let n=rn(i,t,e);return n.paint(),n.map},cm=(i,t,e={})=>{let n=new Wt(i,new _e({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...e}));return n.receiveShadow=!0,n};function na(i,t,e,{flip:n=!1,shade:s,sharp:r=!1}={}){let a=[],o=[],l=[],c=[];for(let u=0;u<=e;u++)for(let d=0;d<=t;d++){let p=d/t,m=u/e;a.push(...i(p,m)),o.push(p,m),s&&l.push(s(p,m))}for(let u=0;u<e;u++)for(let d=0;d<t;d++){let p=u*(t+1)+d,m=p+1,_=p+t+1,g=_+1;c.push(...n?[p,_,m,m,_,g]:[p,m,_,m,g,_])}let h=new Se;return h.setAttribute("position",new te(a,3)),h.setAttribute("uv",new te(o,2)),s&&h.setAttribute("shade",new te(l,1)),h.setIndex(c),r&&(h=h.toNonIndexed()),h.computeVertexNormals(),h}function sa(i,t){let{position:e,color:n,shade:s}=i.geometry.attributes;for(let r=0;r<e.count;r++){let a=t?t(e.getX(r),e.getY(r),e.getZ(r)):s.getX(r);n.setXYZ(r,n.getX(r)*(s?a**.35:a),n.getY(r)*a,n.getZ(r)*a)}return s&&i.geometry.deleteAttribute("shade"),i}function nh(i,t,e,n,s=90,r=3){let a=id(i),{normals:o,binormals:l}=a.computeFrenetFrames(s),c=a.getSpacedPoints(s);return[...Array(r)].map((h,u)=>[new Xn(new Un(c.map((d,p)=>{let m=p/s*e*To+u*To/r;return d.clone().addScaledVector(o[p],Math.cos(m)*t*.54).addScaledVector(l[p],Math.sin(m)*t*.54)})),s,t*.56,5),n])}var hm=(i,t)=>er([[i,-t],[i+.035,-t],[i+.055,0],[i+.035,t],[i+.008,t],[i-.012,0],[i,-t]],32);function um(){let t=wn({wear:.16,scale:2.2,bump:.004,roughness:.5}),e=wn({wear:.15,scale:2,bump:.002,metalness:1,roughness:.28}),n=wn({wear:.4,scale:6,bump:.01,roughness:.7}),s=y=>1.25*(1-.025*y/2.7),r=y=>.5-.17*(y/2.7)**1.4,a=y=>.36*ze((y-.42)/(2.7-.42)),o=(y,S,x=0)=>{let b=y*2-1,R=S*2.7,E=1-b**6;return[b*(s(R)-Math.abs(x)),R,r(R)+x+E*(.045*Math.sin(S*Math.PI)*(1-b*b)+.013*Math.sin(b*3.1+S*5)*Math.sin(S*6.5+1)-.016*Math.exp(-(((R-.56)/.03)**2)))]},l=(y,S,x=0)=>{let[b,R,E]=o(y,S,x);return[-b,R,-E]},c=(y,S)=>(x,b,R=0)=>{let E=b*2.7,P=S?1-x:x,L=s(E)+R-a(E)*(S?1-x:x)-.012*Math.sin(x*Math.PI)*Math.sin(b*5);return[y*L,E,y*(S?-1:1)*(1-P)*(r(E)+R)*y]},h=[[o,1],[l,1],[c(1,0),1],[c(1,1),1],[c(-1,0),0],[c(-1,1),0]],u=[];for(let[y,S]of h){let x=y===o||y===l?16:5;u.push([na((b,R)=>y(b,R),x,50,{flip:!S}),"#6e1330"],[na((b,R)=>y(b,.7+R*.3,-.022),x,6,{flip:!!S}),"#4d0f26"],[na((b,R)=>y(b,1,-.022*R),x,1,{flip:!S}),"#9c3a55"])}for(let[y,S]of[[1,0],[-1,0],[1,1],[-1,1]])u.push([vy([...Array(9)].map((x,b)=>c(y,S)(S,b/8)),.011,24,5),"#7c1a39"]);let d=sa(ft(u,t),(y,S,x)=>Math.abs(y)>.8?1-.42*he((s(S)-Math.abs(y))/.3)*(Math.abs(x)<r(S)-.03?1:0):1),p=cm(na((y,S)=>o(y,S,.005),16,50),ih(1e3,1080,y=>{let S=y.createLinearGradient(0,200,1e3,900);for(let[x,b]of[[0,"#e8b04e"],[.22,"#ffe9ae"],[.4,"#d99a38"],[.55,"#fff0c0"],[.75,"#dda040"],[1,"#ffe3a0"]])S.addColorStop(x,b);y.fillStyle=y.strokeStyle=S,y.textAlign="center",y.lineWidth=7,y.strokeRect(46,46,908,988),y.lineWidth=2.5,y.strokeRect(62,62,876,956),y.font="italic bold 232px Georgia, serif",y.letterSpacing="-7px",y.fillText("Diwali",496,545);for(let x=90;x<880;x+=41)y.beginPath(),y.moveTo(x,262),y.quadraticCurveTo(x+2,232,x+20,214),y.quadraticCurveTo(x+38,232,x+40,262),y.stroke(),y.beginPath(),y.arc(x+20,247,4.5,0,7),y.fill();y.fillRect(84,270,832,5),y.fillRect(84,282,832,2);for(let[x,b,R]of[[88,9,62],[164,13,68],[246,17,74]])for(let E=0;E<=b;E++){y.save(),y.translate(500,1018),y.rotate((E/b-.5)*Math.PI),y.lineWidth=3.5,y.beginPath(),y.moveTo(0,-x);let P=x*1.5/b+5;y.bezierCurveTo(-P*1.6,-x-R*.4,-P,-x-R*.7,0,-x-R),y.bezierCurveTo(P,-x-R*.7,P*1.6,-x-R*.4,0,-x),y.stroke(),y.beginPath(),y.arc(0,-x-R*.42,4,0,7),y.fill(),y.restore()}for(let x of[80,156,238])y.lineWidth=2.5,y.beginPath(),y.arc(500,1018,x,Math.PI,0),y.stroke()}),{metalness:.65,roughness:.34,emissive:"#fff",emissiveIntensity:.22});p.material.emissiveMap=p.material.map;let m=[],_=[],g=[],f=2.45;for(let y of[1,-1]){let S=r(f)+.012;for(let b of[-.5,.5])m.push([hm(.055,.02),rs,[b,f,y*S],[y*Math.PI/2,0,0]]),_.push([ee(.056,.01,.056,20),"#2a0a16",[b,f,y*(S-.004)],nd]);let x=y>0?.1:-.02;g.push(...nh([[-.5,f,y*S-y*.05],[-.5,f+.02,y*S+y*.06],[-.51,f+.22,y*S+y*.05],[-.4,f+.58,S*y+x],[-.14,f+.78,S*y+x*1.2],[.14,f+.78,S*y+x*1.2],[.4,f+.58,S*y+x],[.51,f+.22,y*S+y*.05],[.5,f+.02,y*S+y*.06],[.5,f,y*S-y*.05]],.05,17,"#e3b45c",120))}let v=11,w=()=>(v=v*16807%2147483647)/2147483647,M=[];for(let[y,S,x]of[[-.2,.36,"#f4d3b4"],[-.02,.3,"#fff3e2"],[.15,.2,"#fbe3c8"]]){let b=[...Array(24)].map(()=>[w(),w(),w()]),R=w();M.push([na((E,P)=>{let L=Math.round(E*22),[I,U,O]=b[L],k=Math.abs((E*3.3+R)%1-.5)*2;return[(E*2-1)*(.78+.22*P*P)+(I-.5)*.06*P,2.3+P*(.42+S*k+U*.06),y+(L%2?.05:-.05)*(.5+P)+(O-.5)*.2*P+Math.sin(P*9+L)*.02]},22,5,{sharp:!0,shade:(E,P)=>.38+.62*he(P*1.35)}),x])}return ia(d,p,ft(m,e),ft([...g,..._],n),sa(ft(M,wn({side:2,wear:.15,scale:3,bump:.006,roughness:.8}))))}function eh(i){let t=i.attributes.position;for(let r=0;r<t.count;r++){let a=t.getX(r),o=t.getY(r),l=t.getZ(r),c=Math.abs(Math.atan2(l,-a)),h=he((o-.12)/.5),u=Math.exp(-((c/.36)**2))*h,d=(1+.27*u-.075*Math.exp(-(((c-.8)/.32)**2))*h)*(1+.009*Math.sin(c*3+l*2));t.setXYZ(r,a*d,o+.07*u+.01*Math.sin(c*2.4+1)*h,l*d)}i.computeVertexNormals();let{points:e,segments:n}=i.parameters,s=i.attributes.normal;return e&&e.forEach((r,a)=>{let o=e.length*n+a,[l,c,h]=["getX","getY","getZ"].map(u=>(s[u](a)+s[u](o))/2);s.setXYZ(a,l,c,h),s.setXYZ(o,l,c,h)}),i}function dm(){let i=wn({wear:.55,scale:1.3,bump:.022,roughness:.86,rise:.3}),t=id([[0,0],[.46,0],[.5,.035],[.49,.1],[.62,.17],[.86,.34],[.985,.53],[1.03,.645],[1.012,.69],[.95,.675],[.885,.55],[.72,.38],[.4,.28],[0,.26]].map(p=>[...p,0])).getSpacedPoints(64),e=eh(er(t.map(({x:p,y:m},_)=>[Math.max(0,p+(_>15&&_<36?.0065*Math.sin(_*2.05):0)),m]),88).rotateY(Math.PI)),n=sa(ft([[e,"#c8613a"]],i),(p,m,_)=>{let g=Math.hypot(p,_),f=Math.exp(-(((p+1.24)/.2)**2)-(_/.2)**2)*he((m-.5)/.2),v=g<1&&m>.25&&m<.6&&(!(p>-1)||g<.93)&&m<.58?.45:0;return(1-f*.82)*(1-v)}),s=[];for(let p=0;p<26;p++){let m=(p+.5)*To/26;s.push([eh(new nn(.036,10,8).scale(1,1,.7).rotateY(Math.PI/2-m).translate(Math.cos(m)*.955,.51,Math.sin(m)*.955)),p%2?"#f2b53c":"#f6ead2"])}for(let[p,m]of[[.9,.385],[1.016,.61]])s.push([eh(new sn(p,.0125,6,88).rotateX(Math.PI/2).translate(0,m,0)),"#f6ead2"]);let r=eh(er([[.9,.575],[.4,.575],[0,.575]],72).rotateY(Math.PI)),a=new _e({vertexColors:!0,roughness:.16,metalness:.6,emissive:"#8a3a08",emissiveIntensity:.12});{let{position:p,normal:m}=r.attributes;for(let _=0;_<p.count;_++)p.setY(_,.575),m.setXYZ(_,p.getX(_)*.3,1,p.getZ(_)*.3)}a.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= vec3(.7, .31, .1);
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"oil";let o=ft([[r,"#8a4210"]],a);o.castShadow=!1;let l=sa(ft(nh([[-.3,.55,.16],[-.6,.59,.1],[-.95,.66,.02],[-1.16,.78,0],[-1.28,.87,0],[-1.3,.95,0]],.05,9,"#f4ead6",60),wn({wear:.3,scale:8,bump:.01,roughness:1,ground:-9})),p=>1-.93*he((-p-1.17)/.12)),c=new Qe({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{time:{value:0}},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 p; uniform float time; void main() {
      float t = p.y / 1.16, s = clamp(t, 0., 1.), x = p.x - .05 * sin(time * 2.3) * s * s - .016 * sin(time * 9. - s * 7.) * s;
      float w = .35 * pow(s, .5) * pow(1. - s, .78) + .012, d = abs(x) / w, body = (1. - smoothstep(.42, 1.08, d)) * smoothstep(-.03, .07, t) * (1. - smoothstep(.86, 1., t));
      vec3 c = mix(vec3(1., .5, .07), vec3(1., .8, .3), smoothstep(1., .55, d)); c = mix(c, vec3(1., .975, .84), smoothstep(.8, .2, d) * smoothstep(.98, .55, t) * smoothstep(.02, .3, t));
      float low = 1. - smoothstep(.02, .2, t); c = mix(c, vec3(.62, .5, .75), low * .55); body *= 1. - low * .45;
      float l = length(p - vec2(0., .46)), halo = .62 * exp(-l * l * 9.) + .34 * exp(-l * l * 1.9) * smoothstep(1.45, .7, l);
      float a = body + halo * (1. - body); gl_FragColor = vec4(mix(vec3(1., .84, .46), c, body / max(a, .001)), a); }`}),h=ia(new Wt(new Ce(3,3).translate(0,.46,0),c)),u=new Qi("#ff9a3c",5,6,1.7);h.renderOrder=5,h.children[0].renderOrder=5,h.position.set(-1.3,.87,0),u.position.set(-1.2,1.5,.15);let d=ia(n,ft(s,wn({wear:.25,scale:4,bump:.006,roughness:.7})),o,l,u,h);return Object.assign(d,{flame:h,glow:u,fire:c.uniforms})}function fm(){let i=new $e,t=new Ki,e=(a,o)=>{a.moveTo(-1.25+o,-.5+o),a.lineTo(.95-o*.4,-.5+o),a.lineTo(1.4-o*1.3,0),a.lineTo(.95-o*.4,.5-o),a.lineTo(-1.25+o,.5-o),a.closePath()};e(i,0),t.absarc(1.06,0,.075,0,To,!0),i.holes.push(t);let n=ft([[new mn(i,{depth:.036,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:20}),"#0f0e12"]],wn({wear:.14,scale:4,bump:.003,roughness:.88,rise:.3})),s=cm(new Ce(2.7,1),ih(1080,400,a=>{a.save(),a.translate(520,200),a.scale(400,400),a.strokeStyle="#e0b05a",a.lineWidth=.011,a.beginPath(),e(a,.06),a.stroke(),a.lineWidth=.004,a.beginPath(),e(a,.082),a.stroke(),a.restore(),a.fillStyle="#fff4d8",a.textAlign="center",a.font="800 122px PlusJakartaSans, Arial",a.letterSpacing="-6px",a.fillText("Black Friday",446,243)}),{roughness:.42,metalness:.25,emissive:"#fff",emissiveIntensity:.14});s.material.emissiveMap=s.material.map,s.position.set(.05,0,.0495);let r=nh([[1.06,0,-.05],[1.05,0,.1],[1.13,.05,.15],[1.27,.1,.1],[1.34,.02,.07],[1.2,-.05,.13],[1.3,-.16,.17],[1.48,-.34,.2],[1.66,-.58,.3],[1.95,-.74,.5],[2.15,-.75,.8]],.021,26,"#efe2c6",110);return r.push(...nh([[1.24,0,.12],[1.36,-.1,.2],[1.42,-.3,.3],[1.45,-.58,.45],[1.6,-.72,.7],[1.5,-.72,1]],.021,20,"#efe2c6",80),[new nn(.045,12,10),"#e6d6b4",[1.24,0,.125]]),ia(n,s,ft([[hm(.07,.035),rs,[1.06,0,.03],nd]],wn({wear:.12,scale:2,bump:.002,metalness:1,roughness:.24})),ft(r,wn({wear:.3,scale:8,bump:.008,roughness:.9,ground:-9})))}function pm(i,t){let e=[],n=5,s=()=>(n=n*16807%2147483647)/2147483647,r=(a,o,l,c,h,[u,d,p],m,_)=>{let g=Math.cos(h),f=Math.sin(h),v=s()*6;e.push([na((w,M)=>{let y=(w-.5)*c*(.45+.75*Math.sin(M*2.1)),S=o-M*.55,x=a+Math.cos(S)*M*l,b=Math.sin(S+.2)*M*l+.05*l*Math.sin(w*9+v)*M;return[u+g*x-f*y,d+b,p+f*x+g*y]},4,3,{flip:!0,shade:(w,M)=>_+(1-_)*he(M*1.15)}),m])};for(let[a,o,l,c,h]of i)[[17,.36,-.25,.48,.2],[17,.36,.05,.5,.28],[17,.32,.35,.48,.35],[16,.26,.65,.44,.42],[13,.19,.95,.38,.48],[10,.11,1.2,.32,.52],[6,.04,1.45,.25,.55]].forEach(([u,d,p,m,_],g)=>{for(let f=0;f<u;f++)r(d*c,p+s()*.3,m*c*(1.1+s()*.3),c*.36,(f+g*.5+s()*.3)*To/u,[a,o+(_+s()*.09)*c,l],h[(f+g)%h.length],.3)});for(let[a,o,l,c]of t)r(0,.5,.24,.17,l,[a,.015,o],c,.8);return sa(ft(e,wn({side:2,wear:.2,scale:5,bump:.004,roughness:.72,rise:.16})))}function sd(i,t,e){let n=new Wt(new Ce(i,t).rotateX(-Math.PI/2),new Je({transparent:!0,depthWrite:!1,toneMapped:!1,map:ih(512,Math.round(512*t/i),s=>{for(let[r,a,o,l,c,h,u]of e){s.save(),s.scale(512/i,512/i),s.translate(r+i/2,a+t/2),s.rotate(-c),s.scale(o,l);let d=s.createRadialGradient(0,0,0,0,0,1);for(let[p,m]of[[0,1],[.5,.85],[.7,.5],[.85,.17],[1,0]])d.addColorStop(p,`rgba(${h},${m*u})`);s.fillStyle=d,s.fillRect(-1,-1,2,2),s.restore()}})}));return n.position.y=.006,n.renderOrder=-1,n}function mm(i){let t=wn({wear:.62,scale:1.1,run:[3,.12],bump:.006,roughness:.42,ground:-.1,rise:.35}),e=wn({wear:.15,scale:2,bump:.002,metalness:1,roughness:.27,ground:-9}),n=wn({wear:.03,scale:5,run:[6,.05],bump:.0012,metalness:.72,roughness:.3,ground:.2,rise:.6}),s=wn({wear:.05,scale:3,bump:.002,roughness:.24,ground:.2,rise:.5,transparent:!0,opacity:.88,emissive:"#1c7a55",emissiveIntensity:.22}),r=[...[-.98,.98].map(c=>[Nt(5.56,.012,.022),rs,[0,.301,c]]),...[-2.78,2.78].map(c=>[Nt(.022,.012,1.98),rs,[c,.301,0]])],a=[],o=new oe;i.forEach(([c,h],u)=>{let d=-2.4+u*.8;r.push([Nt(.014,.012,.1),rs,[d,.301,.9]]);for(let[p,m]of[[c,-.32],[h,.42]]){r.push([Kt(.6,.05,.6,.018,2),rs,[d,.322,m]]);let _=sa(ft([[Kt(.5,p,.5,.045,3),m<0?"#8b72ff":"#8fe0b8",[0,p/2,0]]],m<0?n:s),(g,f,v)=>.74+.36*f/p+(Math.abs(g)+Math.abs(v)>.465||f>p-.015?.3:0));_.position.set(d,.34,m),_.delay=u*.08+(m>0?.2:0),a.push(_)}});let l=ft([[Kt(.3,6,2.5,.045,4),"#6f4023"]],t);return l.rotation.z=Math.PI/2,l.position.y=.15,o.add(l,ft(r,e),...a),{group:o,bars:a}}function gm(){let i=wn({wear:.14,scale:2,bump:.002,metalness:1,roughness:.2,ground:-9}),t=wn({wear:.5,scale:1.6,run:[2.6,.14],bump:.004,roughness:.3,ground:-9}),e=er([[.575,-.05],[.6,-.085],[.66,-.085],[.675,-.06],[.668,-.03],[.69,0],[.668,.03],[.675,.06],[.66,.085],[.6,.085],[.575,.05],[.585,0],[.575,-.05]],72),n=er([[.05,0],[.09,0],[.1,.02],[.1,.07],[.08,.09],[.075,.2],[.095,.22],[.095,.25],[.06,.27],[.05,.34],[0,.34]],28),s=er([[0,0],[.06,.005],[.085,.03],[.085,.06],[.07,.075],[0,.075]],28),r=er([[0,0],[.07,0],[.1,.03],[.118,.1],[.122,.2],[.112,.36],[.092,.58],[.078,.78],[.082,.84],[.1,.87],[.1,.91],[.08,.94],[0,.94]],32),a=ia(ft([[n,rs,[0,-.98,0]],[s,rs,[0,-1.96,0]]],i),ft([[r,"#6e2a1a",[0,-1.9,0]]],t));a.rotation.z=Math.PI/4;let o=new Wt(new Ba(.585,56),new Je({transparent:!0,depthWrite:!1,toneMapped:!1,map:ih(384,384,l=>{((h,u=192,d=192,p=192)=>{let m=l.createRadialGradient(u,d,0,192,192,p);h.forEach(([_,g])=>m.addColorStop(_,g)),l.fillStyle=m,l.fillRect(0,0,384,384)})([[0,"#ffffff12"],[.6,"#f4f2ff1c"],[.82,"#e6e2ff3a"],[.92,"#4b3f7a50"],[.97,"#ffffff70"],[1,"#2a204860"]]),l.filter="blur(7px)",l.lineCap="round";for(let[h,u,d,p,m]of[[146,3.45,4.45,24,"#ffffff80"],[146,4.58,4.78,24,"#ffffff60"],[158,.45,1.15,9,"#ffffff50"]])l.lineCap="butt",l.strokeStyle=m,l.lineWidth=p,l.beginPath(),l.arc(192,192,h,u,d),l.stroke()})}));return o.position.z=.02,o.renderOrder=3,ia(ft([[e,rs,[0,0,0],nd]],i),a,o)}function yy(){let i=new oe,t=um(),e=dm(),n=fm(),{flame:s,glow:r,fire:a}=e;t.position.set(-.1,0,-.75),t.rotation.y=.5,e.position.set(-1.48,0,1.3),e.rotation.y=.42,n.position.set(1.25,.66,1.02),n.rotation.set(-.2,-.2,.14);let o=["#f58a12","#ee6f0e","#fa9c1e"],l=["#ffb822","#ffa812","#ffc63e"],c=pm([[2.28,0,1.12,.36,l],[-.02,0,1.72,.33,l],[.42,0,1.95,.26,o]],[[-.5,2.1,.4,"#fbb01c"],[1.05,2.15,2.2,"#f58a12"],[2.95,1.5,4,"#ffc531"],[-2.7,2,1.2,"#f58a12"]]),h=sd(9,6,[[-1.8,1.4,2.5,1.5,0,"255,214,120",.5],[-.1,-.75,1.6,.85,.5,"60,10,20",.55],[-1.48,1.3,.78,.55,0,"60,14,10",.6],[1.15,1.08,1.45,.2,-.2,"50,12,20",.5],[2.28,1.12,.4,.3,0,"70,20,10",.5],[-.02,1.72,.38,.28,0,"70,20,10",.5],[.42,1.95,.3,.22,0,"70,20,10",.5]]);return i.add(h,t,e,n,c),{group:i,move(u,d,p){t.scale.setScalar(gi(d*1.5)||.001),e.scale.setScalar(.92*gi(d*1.5-.25)||.001),n.scale.setScalar(gi(d*1.5-.5)||.001),c.scale.setScalar(gi(d*1.5-.6)||.001),h.material.opacity=ze(d*1.5-.5)*(1-p*.15);let m=Math.sin(u*7.3)*.07+Math.sin(u*13)*.04;a.time.value=u,s.scale.set(1+Math.sin(u*9)*.05,1+m+p*.25,1),s.rotation.set(0,-e.rotation.y-i.rotation.y,Math.sin(u*3.1)*.05),r.intensity=(11+m*18+p*3)*ze(d*1.5-.25),n.rotation.z=.14+Math.sin(u*1.3)*.012+p*Math.sin(u*14)*.05,t.position.y=p*.25}}}var My=[[1.1,.5],[1.35,.62],[1.2,.55],[1.6,.75],[2.15,.75],[2.6,.78],[3,.8]];function Sy(){let{group:i,bars:t}=mm(My),e=gm(),n=sd(9,5,[[0,0,3.7,1.75,0,"40,24,70",.5]]);return i.add(n,e),{group:i,move(s,r,a){for(let l of t)l.scale.y=Math.max(.02,gi(r*1.1-l.delay)+a*.12*Math.sin(s*9-l.position.x));let o=de.matches?1.5:Math.sin(s*.55)*1.9;e.position.set(o,1.35+(o+2)*.22+Math.sin(s*1.2)*.06,1.55),e.rotation.set(-.1,o*-.08,0),e.scale.setScalar(gi(r-.6)||.001)}}}function rd(i,t){let e=Bn(i,{fov:24,shadow:4.6}),{scene:n,camera:s,sun:r,sky:a}=e,o=t==="sale",l=o?yy():Sy(),c=i.closest(".project");n.add(Kr(.3,60),l.group),n.environmentIntensity=.75,r.intensity=2.2,a.intensity=.45,r.shadow.radius=3,r.shadow.autoUpdate=!1;let h={x:0,y:0,tx:0,ty:0},u=!1,d=0,p=0,m;return de.matches||(c.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse")return;let g=c.getBoundingClientRect();u=!0,h.tx=(_.clientX-g.left)/g.width-.5,h.ty=(_.clientY-g.top)/g.height-.5},{passive:!0}),c.addEventListener("pointerleave",()=>{u=!1,h.tx=h.ty=0})),e.fit=()=>{e.far=(o?12.4:14.6)*Math.max(1,1.42/s.aspect)},e.warm=[()=>{e.frame(0,0),m=void 0}],e.frame=(_,g)=>(m??=g,de.matches&&(g=2),r.shadow.needsUpdate=p++%2===0||de.matches,h.x+=(h.tx-h.x)*Math.min(1,_*5),h.y+=(h.ty-h.y)*Math.min(1,_*5),d+=((u?1:0)-d)*Math.min(1,_*6),l.move(g,de.matches?9:ze(g-m,0,9),d),l.group.rotation.y=(o?-.12:-.42)+h.x*.7,s.position.set(0,e.far*(o?.3:.42)-h.y*2.4,e.far*.93),s.lookAt(0,o?1.4:1.25,0),!0),e}var Ao=class i extends Wt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Ut(e.color):new Ut(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Hn,u=new N,d=new N,p=new N,m=new le,_=new N(0,0,-1),g=new xe,f=new N,v=new N,w=new xe,M=new le,y=new yn(r,a,{samples:c,type:Fn}),S=new Qe({name:l.name!==void 0?l.name:"unspecified",uniforms:Cc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=y.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=M,this.material=S,this.onBeforeRender=function(x,b,R){let E=this.getReflectionCamera(R);if(d.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(R.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),f.subVectors(d,p),f.dot(u)>0===!0&&this.forceUpdate===!1)return;f.reflect(u).negate(),f.add(d),m.extractRotation(R.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(p),v.subVectors(d,_),v.reflect(u).negate(),v.add(d),E.position.copy(f),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(u),E.lookAt(v),E.far=R.far,E.updateMatrixWorld(),E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(E.projectionMatrix),M.multiply(E.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(E.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=E.projectionMatrix;E.isOrthographicCamera?(w.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],w.z=-R.far,w.w=1):(w.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],w.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],w.z=-1,w.w=(1+L.elements[10])/L.elements[14]),g.multiplyScalar(2/g.dot(w)),L.elements[2]=g.x,L.elements[6]=g.y,E.isOrthographicCamera?(L.elements[10]=g.z-o,L.elements[14]=g.w-1):(L.elements[10]=g.z+1-o,L.elements[14]=g.w),n.visible=!1;let I=x.getRenderTarget(),U=x.xr.enabled,O=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(y),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,E),x.xr.enabled=U,x.shadowMap.autoUpdate=O,x.setRenderTarget(I);let k=R.viewport;k!==void 0&&x.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=()=>{super.dispose(),y.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};Ao.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var by=new Ut("#2fa39a"),kn=1.15,ad=Math.PI*2,od=[[0,"#060a1c","#1b2140","#050b18","#8fa6e8",.55,1,1.15],[5,"#0d1430","#3a3658","#0a1324","#9aa8e6",.55,.92,1.15],[6.3,"#4f6fa6","#e8a27c","#1c3040","#ffb27a",2,.3,.85],[8.5,"#1f5fb4","#9cc3df","#0f3c4c","#ffe6c4",3.6,0,.72],[16,"#1f5db0","#a6c6da","#103e4b","#ffe9cc",3.7,0,.72],[18.2,"#37508f","#f08a50","#1f2a3e","#ff9d58",2.7,.28,.8],[19.1,"#16204a","#7c4f63","#0e1729","#a59ad8",.6,.85,1.05],[20.2,"#070c20","#232a4c","#060c1a","#8fa6e8",.55,1,1.1],[24,"#060a1c","#1b2140","#050b18","#8fa6e8",.55,1,1.15]].map(([i,...t])=>[i,...t.map(e=>typeof e=="string"?new Ut(e):e)]);function wy(i){let t=Math.max(1,od.findIndex(r=>r[0]>=i)),e=od[t-1],n=od[t],s=he((i-e[0])/(n[0]-e[0]));return e.slice(1).map((r,a)=>r.isColor?r.clone().lerp(n[a+1],s):r+(n[a+1]-r)*s)}var xm=11,ve=()=>(xm=xm*16807%2147483647)/2147483647,sh=i=>i[Math.floor(ve()*i.length)],ai=new Be;function Oi(i,t,e,n=!0){let s=new pi(i,t,e.length);return e.forEach(([r,a=[1,1,1],o=[0,0,0],l],c)=>{ai.position.set(...r),ai.scale.set(...a),ai.rotation.set(...o),ai.updateMatrix(),s.setMatrixAt(c,ai.matrix),l&&s.setColorAt(c,l)}),s.castShadow=s.receiveShadow=n,s.frustumCulled=!1,s}var rh=i=>{let t=(i.index,i);return t.setAttribute("color",new Ve(new Float32Array(t.attributes.position.count*3).fill(1),3))};function _m(i,t,e,n){let s=new N(...i),r=new N(...t),a=r.clone().sub(s),o=new gs(e,e,a.length(),5),l=new Qn().setFromQuaternion(new Kn().setFromUnitVectors(new N(0,1,0),a.normalize()),"ZYX");return[o,n,s.add(r).multiplyScalar(.5).toArray(),[l.x,l.y,l.z]]}var vm="#b9b4a8";function Ty(i,t){let e=[[Nt(64,.2,1.9),vm,[0,kn-.01,0]],[Nt(64,.12,1.3),"#9d988d",[0,kn-.16,0]],[Nt(64,.17,.06),"#cbc6ba",[0,kn+.18,.92]],[Nt(64,.17,.06),"#cbc6ba",[0,kn+.18,-.92]]];for(let r=-29;r<=30;r+=4.9)e.push([Kt(.55,2.2,1.1,.1,1),vm,[r,0,0]],[Kt(1.3,.3,1.6,.05,1),"#8b867b",[r,.03,0]]);for(let r of[1.6,9.4]){for(let a of[-1,1])e.push(_m([r,-.4,a*1.5],[r,4.3,a*.16],.165,"#d4cfc3"));e.push([Kt(.34,1.9,.46,.06,1),"#d4cfc3",[r,5,0]],[Kt(1.7,.36,3.7,.08,1),"#8b867b",[r,.05,0]])}let n=[];for(let r of[1.6,9.4])for(let a of[-1,1])for(let o=1;o<11;o++)for(let l of[-.9,.9])n.push(_m([r,5.85-o*.12,0],[r+a*o*.36,kn+.2,l],.011,"#e9e7e0"));let s=[[Nt(64,.02,1.66),"#3b3b40",[0,kn+.1,0]]];for(let r=-30;r<=30;r+=1.2)s.push([Nt(.5,.004,.045),"#d8d6cf",[r,kn+.113,0]]);return[ft(e,i),ft(n,t),s]}function Ay(i,t){let e=(u,d,p)=>{let m=new $e;m.moveTo(-u,0),m.lineTo(u,0),m.lineTo(u,d),m.lineTo(-u,d),m.closePath();for(let[_,g,f]of p){let v=new Ki;v.moveTo(_-g,.001),v.lineTo(_-g,f),v.quadraticCurveTo(_-g,f+g*.95,_,f+g*1.4),v.quadraticCurveTo(_+g,f+g*.95,_+g,f),v.lineTo(_+g,.001),v.closePath(),m.holes.push(v)}return m},n=(u,d)=>new mn(u,{depth:d,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:12}),s="#c39a63",r="#d3ad78",a="#a87f4d",l=[[n(e(1.72,2.3,[[0,.56,1.15],[-1.22,.25,.82],[1.22,.25,.82]]),1.2),s,[0,.45,-.6]],[n(e(.84,2.62,[[0,.5,1.13]]),1.5),r,[0,.45,-.75]],[Nt(3.66,.09,1.44),r,[0,2.77,0]],[Nt(3.56,.07,1.34),a,[0,2.6900000000000004,0]],[Nt(1.9,.08,1.74),r,[0,3.1300000000000003,0]],[Nt(1.8,.3,1.5),s,[0,3.27,0]],[Nt(1.94,.07,1.66),r,[0,3.45,0]],[Nt(3.5,.05,1.26),a,[0,2.11,0]],[Nt(1.76,.05,1.54),a,[0,2.43,0]]];for(let u=-1.66;u<1.7;u+=.166)l.push([Nt(.07,.11,1.38),r,[u,.45+2.41,0]]);for(let u=-.84;u<.9;u+=.14)l.push([Nt(.06,.1,1.6),r,[u,.45+3.08,0]]);for(let u of[-1,1])for(let d=0;d<4;d++)for(let p=0;p<3;p++)l.push([Nt(.05,.1,.02),a,[u*(1.08+p*.14),.45+1.78+d*.12,.615]]);for(let u of[-.8,.8])for(let d of[-.62,.62])l.push([ee(.17,.16,.15,8),r,[u,.45+3.1,d]],[ee(.125,.62,.12,8),s,[u,.45+3.42,d]],[ee(.17,.05,.17,12),r,[u,.45+3.75,d]],[new Cn([[0,.3],[.04,.24],[.13,.13],[.155,.03],[.14,0],[0,0]].map(p=>new ot(...p)),14),r,[u,.45+3.78,d]],[ee(.012,.2,.004,5),"#d8b25a",[u,.45+4.16,d]]);for(let u of[-1.66,1.66])for(let d of[-.56,.56])l.push([ee(.13,2.42,.11,8),r,[u,.45+1.2,d]],[new nn(.12,12,8),r,[u,.45+2.46,d]]);let c=[[Nt(6.2,.8,3.4),"#8c8271",[0,.02,.1]],[Nt(6.34,.1,3.54),"#a99e8a",[0,.42,.1]]];for(let u=0;u<4;u++)c.push([Nt(1.7,.1,.16),"#a99e8a",[0,.3-u*.1,1.85+u*.16]]);let h=[];for(let u=-3;u<=3.01;u+=.5)h.push([ee(.028,.26,.022,6),"#3a3a3c",[u,.6,1.74]]);return h.push([Nt(6.1,.02,.02),"#3a3a3c",[0,.71,1.74]],[Nt(6.1,.015,.015),"#3a3a3c",[0,.62,1.74]]),[ft(l,i),ft([...c,...h],t)]}function Ey(){let i=new Ce(1,.46,8,2).translate(.5,0,0),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e);t.setXYZ(e,n*(1-n*.16),.3*n-.78*n*n-Math.abs(s)*.5,s)}return i.computeVertexNormals(),i}function Ry(){let i=document.createElement("canvas"),t=i.getContext("2d");i.width=256,i.height=128;for(let n=0;n<46;n++)for(let s of[-1,1]){let r=4+n*5.3,a=Math.sin(Math.min(1,(n+5)/46)*Math.PI*.93)*60;t.strokeStyle=`hsl(${88+n*7%22} ${34+n%9}% ${19+n*5%14}%)`,t.lineWidth=3.1,t.beginPath(),t.moveTo(r,64),t.quadraticCurveTo(r+12,64+s*a*.5,r+22,64+s*a),t.stroke()}t.strokeStyle="#6d6a3c",t.lineWidth=3,t.beginPath(),t.moveTo(0,64),t.lineTo(246,64),t.stroke();let e=new Ci(i);return e.colorSpace=on,e.anisotropy=4,e}function Cy(){let i=[],t=[],e=[],n=[],s=[],r=[],a=["#cfc3ab","#c9b79a","#b9b2a6","#d6cdbd","#b7a58d","#a9b0ae","#c7a78b","#d8d2c6","#9fa39c","#c4b6ae"];for(let o of[2,1,0])for(let l=-21;l<21;){let c=o===2||o===1&&ve()>.6,h=(o===2?.8:1)+ve()*.9,u=o===2?2.6+ve()*3.1:o?1.9+ve()*2.5:.9+ve()*1.1,d=[-8.3,-10.6,-17][o],p=d+.7,m=.34;if(c){t.push([Nt(h,u,1.4),sh(["#3c5563","#46606a","#54656c","#39485a"]),[l+h/2,u/2+.3,d]]);for(let f=.3+m;f<u+.3;f+=m)n.push([[l+h/2,f,d],[h+.05,.035,1.46],,new Ut("#b6bcbd")]);for(let f=.12;f<h;f+=.26)n.push([[l+f,u/2+.3,p],[.018,u,.03],,new Ut("#98a2a6")]);i.push([Nt(h*.55,.3,.8),"#8f9492",[l+h/2,u+.45,d]])}else{let f=sh(a);i.push([Nt(h,u,1.4),f,[l+h/2,u/2+.3,d]],[Nt(h+.06,.09,1.46),f,[l+h/2,u+.32,d]]),ve()>.3&&i.push([Nt(.3,.32,.4),f,[l+h*.3,u+.5,d]]),ve()>.25&&s.push([[l+h*.68,u+.49,d+.25],[1,1,1]],[[l+h*.68-.22,u+.47,d+.2],[.85,.85,.85]])}let _=!c&&ve()>.4,g=c?.2:.15;for(let f=.3+m*.55;f<u+.1;f+=m)for(let v=.2;v<h-.1;v+=.26){let w=ve()>(c?.5:.42),M=w?new Ut(sh(["#ffbf73","#ffd59a","#fff0d0","#ffb15e","#dfeaff"])).multiplyScalar(.45+ve()*.9):new Ut(0,0,0);e.push([[l+v,f,p+.004],[g,.19,.02],,M]),_&&o<2?(n.push([[l+v,f-.125,p+.05],[.21,.018,.1],,new Ut("#a8a093")]),n.push([[l+v,f-.08,p+.1],[.21,.07,.01],,new Ut(sh(["#77716a","#8e9a98","#a39178"]))])):!c&&ve()>.72&&r.push([[l+v+.06,f-.135,p+.04],[.1,.07,.07]])}l+=h+(o===2?.2+ve()*.9:.05+ve()*.12)}return{walls:i,glass:t,windows:e,ledges:n,tanks:s,units:r}}var Sm=(i,t,e,n)=>i.flatMap(s=>[-t,t].flatMap(r=>[[ee(e,.1,e,18),"#141416",[s,n,r],[Math.PI/2,0,0]],[ee(e*.55,.104,e*.55,14),"#b9bcc0",[s,n,r],[Math.PI/2,0,0]]])),ld=(i,t,e,n=.035)=>{let s=new $e(i.map(r=>new ot(...r)));return[new mn(s,{depth:t-n*2,bevelSize:n,bevelThickness:n,bevelSegments:3}),e,[0,0,-t/2+n]]},ym=i=>ft([ld([[-.66,.2],[.68,.2],[.7,.36],[.6,.45],[.3,.48],[-.34,.5],[-.62,.46],[-.7,.36]],.6,"#101114"),ld([[-.4,.47],[.3,.47],[.14,.74],[-.3,.74]],.5,"#26343c",.03),ld([[-.34,.745],[.17,.745],[.1,.79],[-.28,.79]],.52,"#f2b21c",.025),...[-.37,-.07,.2].flatMap(t=>[-.262,.262].map(e=>[Nt(.035,.27,.012),"#101114",[t,.6,e],[0,0,t>.1?.48:0]])),[Kt(.18,.07,.12,.02,1),"#f4efe0",[-.08,.84,0]],[Kt(.05,.05,.58,.02,1),"#d5d8dc",[.71,.25,0]],[Kt(.05,.05,.58,.02,1),"#d5d8dc",[-.7,.25,0]],[Nt(.02,.09,.26),"#c3c6ca",[.7,.36,0]],...[-.21,.21].map(t=>[ee(.05,.03,.05,14),"#fff7e0",[.69,.38,t],[0,0,Math.PI/2]]),...[-.24,.24].map(t=>[Nt(.02,.06,.07),"#b3201c",[-.7,.38,t]]),...Sm([-.41,.42],.27,.14,.16)],i),Iy=i=>{let t=[[Kt(2.05,.5,.66,.05,2),"#b01f1d",[0,.42,0]],[Kt(2.05,.24,.66,.04,2),"#b01f1d",[0,.98,0]],[Kt(2.05,.17,.66,.05,2),"#b01f1d",[0,1.47,0]],[Nt(2,.9,.6),"#1c262c",[0,.98,0]],[Nt(2.06,.035,.67),"#eadfc4",[0,.68,0]],[Nt(2.06,.03,.67),"#eadfc4",[0,1.1,0]],[Nt(2,.06,.6),"#6d1614",[0,.17,0]],[Nt(.02,.13,.4),"#f3e7b8",[1.03,1,0]],[Kt(.05,.07,.66,.02,1),"#2a2a2c",[1.03,.24,0]]];for(let e=0;e<8;e++)for(let n of[.79,1.25])t.push([Nt(.045,.3,.655),"#b01f1d",[-1+e*2/7,n,0]]);for(let e of[-.24,.24])t.push([ee(.05,.03,.05,12),"#fff7e0",[1.03,.36,e],[0,0,Math.PI/2]],[Nt(.02,.1,.07),"#7a1210",[-1.03,.4,e]]);return ft([...t,...Sm([-.64,.66],.3,.17,.19)],i)},cd=(i,t,e)=>{let n=(l,c,h)=>new $e([[-l,-c],[h*.45,-c-.02],[h,0],[h*.45,c+.02],[-l,c]].map(u=>new ot(...u))),s=(l,c,h,u,d=1)=>[new mn(n(.92*d,l,1.08*d),{depth:c,bevelSize:.03,bevelThickness:.03,bevelSegments:2}).rotateX(-Math.PI/2),h,[0,u,0]],r=[s(.24,.1,"#8f2f22",-.06,.96),s(.27,.11,"#f2eee4",.07),s(.285,.035,e,.2,1.02),[Nt(1.5,.02,.48),"#a97c50",[-.12,.29,0]],[Kt(.36,.34,.4,.03,1),"#f2eee4",[.34,.46,0]],[Nt(.365,.13,.33),"#1d2c36",[.345,.53,0]],[ee(.014,.66,.01,6),"#e8e2d4",[.72,.6,0]],[Nt(.01,.11,.19),"#f07a22",[.72,.88,.1]]];for(let l=0;l<9;l++)r.push([Nt(.15,.03,.68),l%2?"#f6f1e6":e,[-.83+l*.15,.86,0]],...[-.34,.34].map(c=>[Nt(.15,.06,.012),l%2?"#f6f1e6":e,[-.83+l*.15,.825,c]]));for(let l of[-.85,-.4,.05,.42])for(let c of[-.29,.29])r.push([ee(.012,.54,.012,5),"#e8e2d4",[l,.58,c]]);for(let l of[-.7,-.42,-.14])r.push([Nt(.1,.08,.42),e,[l,.35,0]]);for(let l of[-.6,-.15,.3])r.push([ee(.065,.05,.065,12),"#1a1a1b",[l,.14,.325],[Math.PI/2,0,0]]);let a=[];for(let l=0;l<7;l++)a.push([[-.8+l*.2,.765-Math.sin(l/6*Math.PI)*.03,.35]]);a.push([[.72,.96,0],[1.3,1.3,1.3]],[[1.02,.25,0],[.9,.9,.9]]);let o=new oe;return o.add(ft(r,i),Oi(new nn(.024,8,6),t,a,!1)),o};function Py(){let i=document.createElement("canvas"),t=i.getContext("2d");i.width=i.height=64;let e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffff66"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ci(i)}function Ly(i){return new Qe({side:ln,depthWrite:!1,fog:!1,uniforms:{grain:{value:i},high:{value:new Ut},low:{value:new Ut},glow:{value:new Ut},sun:{value:new N},moon:{value:new N},dark:{value:0},time:{value:0},disc:{value:1}},vertexShader:"varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D grain; uniform vec3 high, low, glow, sun, moon; uniform float dark, time, disc; varying vec3 way;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
      void main() {
        vec3 d = normalize(way); float up = max(d.y, 0.), s = max(dot(d, sun), 0.), m = max(dot(d, moon), 0.);
        vec3 c = mix(low, high, 1. - exp(-up * 8.5));
        float day = 1. - dark;
        c += glow * (pow(s, 24.) * .1 + pow(s, 160.) * .28 + pow(s, 1400.) * 1.1) * smoothstep(-.12, .05, sun.y);
        vec2 q = d.xz / (up + .16); q.x += time * .004;
        float cloud = texture2D(grain, q * .09).r * .6 + texture2D(grain, q * .23 + .3).g * .4;
        cloud = smoothstep(.5, .86, cloud) * smoothstep(.02, .2, up) * .75;
        c = mix(c, mix(low * 1.12 + glow * (.12 + pow(s, 5.) * .5), high * 2. + .01, dark), cloud * mix(1., .45, dark));
        vec2 g = vec2(atan(d.x, d.z) * 190., d.y * 190.), cell = floor(g); float star = hash(cell);
        c += step(.985, star) * smoothstep(.42, 0., length(fract(g) - .5)) * smoothstep(.06, .3, up) * (1. - cloud) * smoothstep(.5, 1., dark) * (star - .985) * 150.;
        c += glow * disc * smoothstep(.99962, .99978, s) * 16. * step(-.05, sun.y);
        float face = smoothstep(.99968, .99976, m);
        c = mix(c, vec3(1.5, 1.45, 1.3) * (.62 + .5 * texture2D(grain, d.xy * 7.).r), face * disc * dark); c += vec3(.3, .36, .55) * pow(m, 240.) * .35 * dark;
        gl_FragColor = vec4(c, 1.);
      }`})}var Mm="float swell(vec2 p) { return (sin(p.x * .55 + p.y * 1.15 + time * .95) * .5 + sin(p.x * -.38 + p.y * 1.9 + time * 1.3) * .3 + sin(p.x * 1.3 + p.y * 2.7 + time * 1.7) * .2); }",Dy={name:"Sea",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},grain:{value:null},deep:{value:new Ut},shallow:{value:new Ut},haze:{value:new Ut},glow:{value:new Ut},sun:{value:new N},time:{value:0},foam:{value:1}},vertexShader:`uniform mat4 textureMatrix; uniform float time; varying vec4 seen; varying vec3 at; varying float lift; ${Mm}
    void main() { vec3 p = position; vec2 w = (modelMatrix * vec4(p, 1.)).xz; lift = swell(w); p.z += lift * .12 * smoothstep(-6., -1., w.y);
      seen = textureMatrix * vec4(position, 1.); at = (modelMatrix * vec4(p, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform sampler2D tDiffuse, grain; uniform vec3 color, deep, shallow, haze, glow, sun; uniform float time, foam; varying vec4 seen; varying vec3 at; varying float lift; ${Mm}
    void main() {
      vec2 p = at.xz * vec2(.55, 1.); vec3 look = cameraPosition - at; float far = length(look); look /= far;
      vec2 r = texture2D(grain, p * .13 + vec2(time * .012, time * .018)).rg + texture2D(grain, p * .31 - vec2(time * .02, -time * .011)).gr + texture2D(grain, p * .9 + vec2(-time * .03, time * .05)).bb * .5 - 1.25;
      float h = swell(at.xz); vec2 roll = vec2(swell(at.xz + vec2(.12, 0.)) - h, swell(at.xz + vec2(0., .12)) - h) / .12;
      vec3 n = normalize(vec3(r.x * .2 - roll.x * .075, 1., r.y * .2 - roll.y * .075));
      vec2 uv = seen.xy / seen.w + vec2(r.x * .035 + roll.x * .006, r.y * .06 + roll.y * .014);
      // Ripples stretch a reflection towards the viewer.
      vec3 mirror = texture2D(tDiffuse, uv).rgb * .4 + texture2D(tDiffuse, uv + vec2(0., .016)).rgb * .25 + texture2D(tDiffuse, uv - vec2(.002, .016)).rgb * .2 + texture2D(tDiffuse, uv + vec2(.003, .034)).rgb * .15;
      float f = .06 + .94 * pow(1. - max(dot(look, n), 0.), 3.6);
      // Deep color in the troughs, brighter sea green where light shines through a crest
      float patch1 = texture2D(grain, p * .045 + time * .003).r;
      vec3 body = mix(deep, shallow, clamp(.3 + h * .6 + (patch1 - .5) * .9 + r.x * .2, 0., 1.));
      vec3 c = mix(body, min(mirror, vec3(6.)), clamp(f * .85, 0., 1.));
      c += glow * pow(max(dot(reflect(-look, n), sun), 0.), 420.) * .9;
      // Foam on the crests and where the sea meets the rocks
      float lace = texture2D(grain, p * .75 + vec2(time * .02, -time * .03)).b * .55 + texture2D(grain, p * 1.9 - time * .02).g * .45;
      float crest = smoothstep(.42, .9, h + (patch1 - .5) * .5) * smoothstep(.5, .68, lace);
      float shore = smoothstep(.55, 0., abs(at.z + 4.85 + h * .16 + (lace - .5) * .5)) * smoothstep(.36, .6, lace);
      c = mix(c, (haze * .55 + .35) * foam, clamp(crest * .8 + shore * .75, 0., .8));
      gl_FragColor = vec4(mix(c, haze, smoothstep(34., 74., far) * .8), 1.);
    }`};async function bm(i,t){let e=Bn(i,{fov:22,shadow:12}),{scene:n,camera:s,sun:r,sky:a}=e,o=innerWidth<800,l=un();await De();let c=Fp();e.film=c.film,n.fog=new Ca("#ffffff",24,105),r.shadow.autoUpdate=!1,r.shadow.radius=3;let h=Ly(l),u=new Wt(new nn(80,32,20),h);u.frustumCulled=!1;let d=new Yi,p=new Wt(u.geometry,h);d.add(p);let m=Ae(l,{wear:.62,scale:.55,bump:.02,roughness:.88,ground:.2,rise:.9}),_=Ae(l,{wear:.5,scale:.5,bump:.025,roughness:.82,ground:-.5,rise:1.4}),g=Ae(l,{wear:.6,scale:.9,bump:.022,blocks:1,roughness:.84,ground:.3,rise:.8}),f=Ae(l,{wear:.7,scale:.7,bump:.03,blocks:1,roughness:.8,ground:-.35,rise:.7}),v=Ae(l,{wear:.4,scale:1.6,bump:.012,roughness:.78,ground:-9,rise:1}),w=Ae(l,{wear:.12,scale:.3,bump:.004,roughness:.14,metalness:.72,ground:.1,rise:1}),M=Ae(l,{wear:.14,scale:1.5,bump:.002,roughness:.24,metalness:.12,ground:-9,rise:1}),y=Ae(l,{wear:.55,scale:1.3,bump:.02,roughness:.62,ground:-.1,rise:.35}),S=new _e({vertexColors:!0,roughness:.4,metalness:.3}),x=Cy();await De();let b=ft([...x.walls,[Nt(48,.7,6),"#8f897d",[0,0,-9]],[Nt(48,.16,.3),"#b3ac9f",[0,.42,-6.05]],[Nt(60,.7,8),"#6f6d68",[0,-.02,-17]]],m),R=ft(x.glass,w);await De();let E=new _e({color:"#131a20",roughness:.12,metalness:.5,emissive:"#ffffff",emissiveIntensity:0});E.onBeforeCompile=mt=>{mt.fragmentShader=mt.fragmentShader.replace("#include <color_fragment>","").replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vColor.rgb;")},E.customProgramCacheKey=()=>"pane";let P=Oi(Nt(1,1,1),E,x.windows,!1),L=Oi(rh(Nt(1,1,1)),m,x.ledges),I=Oi(rh(Js([ee(.1,.2,.1,12),ee(.1,.05,.04,12).translate(0,.125,0)])),new _e({color:"#17181a",roughness:.55}),x.tanks),U=Oi(rh(Nt(1,1,1)),new _e({color:"#c9c8c2",roughness:.6}),x.units);await De();let O=(...mt)=>ee(.115,.36,.07,7).translate(0,.17,0).rotateX(mt[0]).rotateY(mt[1]),k=rh(Js([O(0,0),O(1.91,0),O(1.91,ad/3),O(1.91,-ad/3)])),B=Oi(k,_,[...Array(o?110:190)].map(()=>{let mt=ve(),Tt=.75+ve()*.3;return[[-21+ve()*42,.3-mt*.42,-5.85+mt*.75],[1.15,1.15,1.15],[ve()*6,ve()*6,ve()*6],new Ut("#9d998f").multiplyScalar(Tt)]})),[q,G,$]=Ty(_,S),rt=ft($,v);q.position.z=G.position.z=rt.position.z=-2,G.castShadow=!1,await De();let Z=new oe;Z.add(...Ay(g,f)),Z.rotation.y=.3,Z.position.set(-4.9,0,.6),await De();let pt=[],H=[],at=(mt,Tt,be,we,Ee)=>{for(let He=0;He<8;He++)pt.push([ee((.075-He*.005)*(we>1.2?1:.6),we/8+.02,(.085-He*.005)*(we>1.2?1:.6),7),He%2?"#7c6a55":"#8b7963",[mt+Ee*((He+.5)/8)**2,Tt+we*(He+.5)/8,be]]);let Ke=we>1.2?1.08:.62;for(let He=0;He<11;He++)H.push([[mt+Ee,Tt+we,be],[Ke*(.85+ve()*.3),Ke,Ke],[(ve()-.5)*.3,He*ad/11+ve()*.4,(ve()-.25)*.55]])},ut=(mt,Tt)=>[mt*Math.cos(.3)+Tt*Math.sin(.3)-4.9,-mt*Math.sin(.3)+Tt*Math.cos(.3)+.6];for(let[mt,Tt,be,we]of[[2.45,.9,2.05,.3],[-2.5,1,1.6,-.25],[2.7,-.5,1.7,.2]]){let[Ee,Ke]=ut(mt,Tt);at(Ee,.45,Ke,be,we)}for(let mt=-19;mt<20;mt+=1.7)at(mt+ve()*.6,.4,-6.5-ve()*.3,.8+ve()*.35,(ve()-.5)*.25);let tt=new _e({map:Ry(),alphaTest:.4,side:je,roughness:.6}),lt={value:0};tt.onBeforeCompile=mt=>{mt.uniforms.wind=lt,mt.vertexShader=mt.vertexShader.replace("#include <common>",`#include <common>
uniform float wind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y += sin(wind * 1.7 + instanceMatrix[3].x * 2. + position.x * 2.) * .05 * position.x; transformed.z += sin(wind * 1.1 + instanceMatrix[3].x) * .04 * position.x;`)};let Et=Oi(Ey(),tt,H),Xt=ft(pt,y);await De();let wt=[...Array(15)].map((mt,Tt)=>-30.5+Tt*4.3),Lt=ft(wt.flatMap(mt=>[[ee(.02,.95,.014,6),"#4a4c50",[mt,kn+.55,-2.88]],[Nt(.02,.02,.34),"#4a4c50",[mt,kn+1.02,-2.72]]]),S),Ot=new Je({color:"#ffc27a"}),nt=Oi(Nt(.1,.03,.14),Ot,[...wt.map(mt=>[[mt,kn+1,-2.56]]),...[...Array(24)].map((mt,Tt)=>[[-20+Tt*1.75,.86,-6.2],[.7,2,.5]])],!1),vt=new Qe({transparent:!0,depthWrite:!1,side:je,blending:Ms,fog:!1,uniforms:{power:{value:0},tint:{value:new Ut("#ffb566")}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; vec4 p = vec4(position, 1.);
#ifdef USE_INSTANCING
 p = instanceMatrix * p;
#endif
 gl_Position = projectionMatrix * modelViewMatrix * p; }`,fragmentShader:"uniform float power; uniform vec3 tint; varying vec2 vUv; void main() { gl_FragColor = vec4(tint * power * pow(max(vUv.y, 0.), 2.2) * .34, 1.); }"}),ct=Oi(new Br(.5,.95,20,1,!0).translate(0,-.475,0),vt,wt.map(mt=>[[mt,kn+1,-2.5]]),!1),Pt=Py(),St=new Je({map:Pt,color:"#ff9c48",transparent:!0,blending:Ms,depthWrite:!1,fog:!1}),qt=Oi(new Ce(2.3,1.5).rotateX(-Math.PI/2),St,wt.map(mt=>[[mt,kn+.125,-2.1]]),!1),Ft=new Qi("#ffab5c",0,7,1.6);Ft.position.set(-3.7,1.5,4.2);let Qt=vt.clone();Qt.uniforms.tint.value=new Ut("#ffe2b0");let se=[[ym(M),2.1,-1.55,1,-5,.7],[Iy(M),1.35,-2.45,-1,6,1.04],[ym(M),1.9,-1.55,1,9,.7]].map(([mt,Tt,be,we,Ee,Ke])=>{let He=new oe,fn=new oe;for(let aa of[-.22,.22]){let yi=new Wt(new nn(.045,10,8),Ot),ki=new Wt(new Br(.2,1.5,16,1,!0).translate(0,-.75,0).rotateZ(Math.PI/2-.05),Qt);yi.position.set(Ke,.37,aa),ki.position.copy(yi.position),fn.add(yi,ki)}return He.add(mt,fn),He.rotation.y=we<0?Math.PI:0,He.position.set(Ee,kn+.11,be),n.add(He),{car:He,lights:fn,speed:Tt*we,hop:-9}}),jt=Ae(l,{wear:.3,scale:1.6,bump:.008,roughness:.5,ground:-.15,rise:.35,emissive:"#ffcf9a",emissiveIntensity:0}),z=jt.onBeforeCompile;jt.onBeforeCompile=mt=>{z(mt),mt.fragmentShader=mt.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= diffuseColor.rgb;")},jt.customProgramCacheKey=()=>"boat";let Fe=[[cd(jt,Ot,"#1f6fb2"),.9,3.5,.2,1.45],[cd(jt,Ot,"#e2572b"),6.6,.9,-.15,1.3],[cd(jt,Ot,"#1f9a7a"),-5.9,5.3,.12,1.25]].map(([mt,Tt,be,we,Ee])=>(mt.position.set(Tt,0,be),mt.scale.setScalar(Ee),we<0&&(mt.rotation.y=Math.PI),n.add(mt),{b:mt,x:Tt,speed:we}));await De();let ae=new Se;ae.setAttribute("position",new Ve(new Float32Array([0,0,.1,.16,.02,.03,0,0,-.06,.16,.02,.03,.36,0,-.07,0,0,-.06,0,0,.1,0,0,-.06,-.16,.02,.03,-.16,.02,.03,0,0,-.06,-.36,0,-.07,0,.01,.17,.03,.01,-.03,0,.01,-.17,0,.01,.17,0,.01,-.17,-.03,.01,-.03]),3));let Me=new Je({side:je,color:"#ffffff"}),yt={value:0};Me.onBeforeCompile=mt=>{mt.uniforms.flap=yt,mt.vertexShader=mt.vertexShader.replace("#include <common>",`#include <common>
uniform float flap;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float beat = sin(flap * 8. + float(gl_InstanceID) * 1.9) * smoothstep(-.4, .5, sin(flap * .6 + float(gl_InstanceID))); transformed.y += abs(position.x) * beat * .75;`)};let Le=[...Array(o?12:20)].map(()=>({p:new N(ve()*12-8,4+ve()*2,-3-ve()*4),v:new N(1+ve(),0,ve()-.5)})),zt=new pi(ae,Me,Le.length);zt.frustumCulled=!1;let Yt=new N,C=new N,T=new N,X=new N;function dt(mt){Le.forEach((Tt,be)=>{Yt.set(0,0,0),C.set(0,0,0),T.set(0,0,0);let we=0;for(let Ee of Le)if(Ee!==Tt){let Ke=Ee.p.distanceTo(Tt.p);Ke<2.4&&(C.add(Ee.p),T.add(Ee.v),we++,Ke<.62&&Yt.add(Tt.p).sub(Ee.p))}we&&Tt.v.addScaledVector(C.divideScalar(we).sub(Tt.p),mt*.5).addScaledVector(T.divideScalar(we).sub(Tt.v),mt*.8),Tt.v.addScaledVector(Yt,mt*5),Tt.v.x+=(Tt.p.x>9?-2.4:Tt.p.x<-10?2.4:0)*mt,Tt.v.y+=((Tt.p.y>6.1?-1.6:Tt.p.y<3.9?1.8:0)-Tt.v.y*.8)*mt,Tt.v.z+=(Tt.p.z>.5?-2:Tt.p.z<-6.5?2:0)*mt,Tt.v.clampLength(1.1,2),Tt.p.addScaledVector(Tt.v,mt),ai.position.copy(Tt.p),ai.scale.setScalar(1),ai.lookAt(X.copy(Tt.p).add(Tt.v)),ai.rotateZ(Math.sin(yt.value*.7+be)*.25),ai.updateMatrix(),zt.setMatrixAt(be,ai.matrix)}),zt.instanceMatrix.needsUpdate=!0}ai.rotation.set(0,0,0);let st=new Se;st.setAttribute("position",new Ve(new Float32Array([...Array(26)].flatMap(()=>[-20+ve()*40,.15+ve()*.7,-5.4+ve()*1.9])),3));let V=new Or({map:Pt,size:5.4,transparent:!0,opacity:.1,depthWrite:!1,fog:!1}),et=new Na(st,V);et.frustumCulled=!1;let J=new Ao(new Ce(170,120,o?110:190,o?90:150),{shader:Dy,textureWidth:512,textureHeight:256,clipBias:.002,multisample:0});J.rotation.x=-Math.PI/2,J.position.z=-26;let K=J.material.uniforms;K.grain.value=l;let _t=[G,L,U,I,B,et,ct,qt,zt],Rt=J.onBeforeRender,D=!1;J.onBeforeRender=(...mt)=>{if(!D){for(let Tt of _t)Tt.visible=!1;Rt.apply(J,mt);for(let Tt of _t)Tt.visible=!0;Ht()}};for(let mt of[u,ct,qt,et,nt])mt.castShadow=mt.receiveShadow=!1;n.add(u,J,b,R,P,L,I,U,B,q,G,rt,Z,Xt,Et,Lt,nt,ct,qt,Ft,zt,et);let j=new ws(Vc()),ht,it=-9,xt=-9,Mt=0;function Ht(){let mt=Mt>.03;ct.visible=qt.visible=mt,zt.visible=Mt<.8;for(let Tt of se)Tt.lights.visible=mt}function gt(mt,Tt){let[be,we,Ee,Ke,He,fn,aa]=wy(mt);Mt=fn,i.style.background=`linear-gradient(#${be.getHexString()}, #${we.getHexString()} 62%)`;let yi=(mt-6+24)%24/12.8*Math.PI,ki=(mt-18.6+24)%24/11.6*Math.PI,oa=Math.min(.37,s.aspect*.15),A=yi<Math.PI,F=h.uniforms;F.sun.value.set(-Math.cos(yi)*oa,A?.055+Math.sin(yi)*.2:-.3,-1).normalize(),F.moon.value.set(-Math.cos(ki)*oa,ki<Math.PI?.045+Math.sin(ki)*.025:-.5,-1).normalize(),F.high.value.copy(be),F.low.value.copy(we),F.glow.value.copy(Ke),F.dark.value=fn,n.fog.color.copy(we).lerp(be,.18),K.deep.value.copy(Ee),K.haze.value.copy(we),K.glow.value.copy(Ke).multiplyScalar(A?1-fn*.6:.25),K.sun.value.copy(A?F.sun.value:F.moon.value),r.color.copy(Ke),r.intensity=He;let Q=A?yi:ki;r.position.set(-Math.cos(Q)*11,4+Math.sin(Q)*9,7.5),a.color.copy(be).lerp(we,.5),a.groundColor.copy(Ee),a.intensity=.5+fn*1.1;let W=he(fn*1.35-.1);E.emissiveIntensity=W*1.15,Ot.color.set("#ffc27a").multiplyScalar(.25+W*3),vt.uniforms.power.value=W,Qt.uniforms.power.value=W*.8,St.opacity=W*.5,Ft.intensity=W*7,jt.emissiveIntensity=W*.34,K.shallow.value.copy(Ee).lerp(by,.5*(1-fn)+.1).lerp(Ke,.1),K.foam.value=1-fn*.72,Me.color.set("#f4f3ee").multiplyScalar(.16+(1-fn)*.75),V.color.copy(we).lerp(Ke,.2),V.opacity=.05+.07*Math.max(fn*.6,1-Math.abs(mt-6.6)/1.6);let Y=c.look,bt=A?Math.exp(-(((F.sun.value.y-.055)/.09)**2)):0;if(Y.exposure.value=aa,Y.dark.value=fn,Y.warm.value=bt,Y.ray.value=bt*.32,Y.glow.value=.5+fn*.2,Ht(),Math.abs(mt-it)>.35&&Tt-xt>.25||it<0){it=mt,xt=Tt,F.disc.value=0;let Bt=j.fromScene(d,0,.1,200,{size:64});F.disc.value=1,ht?.dispose(),n.environment=(ht=Bt).texture}n.environmentIntensity=.95}let ie=t.querySelector("input"),Gt=t.querySelector("output"),Ct=t.querySelector(".when"),ce=t.querySelector(".reset"),Ye=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),xn=!0,vi=0,oi,Eo=mt=>{vi=mt/60;let Tt=[mt/60,mt%60].map(be=>String(Math.floor(be)).padStart(2,"0")).join(":");Gt.textContent=Tt,ie.setAttribute("aria-valuetext",Tt),Ct.textContent=xn?"Mumbai now":"Mumbai",ce.hidden=xn,e.wake()},sr=()=>{if(!xn)return;let[mt,Tt]=Ye.format(new Date).split(":").map(Number);ie.value=mt*60+Tt,Eo(mt*60+Tt)};ie.addEventListener("input",()=>{xn=!1,Eo(+ie.value)}),ce.addEventListener("click",()=>{xn=!0,sr(),ie.focus()}),setInterval(sr,15e3),sr(),t.querySelector(".dial").hidden=!1;let zi={x:0,to:0};de.matches||i.addEventListener("pointermove",mt=>{mt.pointerType==="mouse"&&(zi.to=mt.offsetX/e.width-.5)},{passive:!0});let dn=0,os=0;i.addEventListener("click",()=>{se.forEach((mt,Tt)=>mt.hop=dn+Tt*.12),e.wake()}),e.fit=()=>{let mt=s.aspect<1.5;e.far=mt?32:25,e.at=mt?-2.5:0};let rr=new N;return e.paint=(mt,Tt,be,we,Ee)=>{c.size(Tt,be);let Ke=Ee<1?.35:.5;J.getRenderTarget().setSize(Math.ceil(Tt*Ke),Math.ceil(be*Ke)),r.shadow.needsUpdate=os%2===0,D=os%2===1&&os>2,os++,rr.copy(h.uniforms.sun.value).multiplyScalar(70).add(s.position).project(s),c.sun.set(rr.x/2+.5,rr.y/2+.5);let He=mt.toneMapping;mt.setScissorTest(!1),mt.setRenderTarget(c.film),mt.render(n,s),c.develop(mt,we),mt.toneMapping=He},e.warm=[()=>e.frame(0)],e.frame=mt=>{oi===void 0&&(oi=de.matches?vi:Math.max(0,vi-5)),oi=de.matches||Math.abs(vi-oi)<.002?vi:oi+(vi-oi)*Math.min(1,mt*3.2),de.matches||(dn+=mt),zi.x+=(zi.to-zi.x)*Math.min(1,mt*4),s.position.set(e.at+zi.x*3.4,4.7,e.far),s.lookAt(e.at+zi.x*.6,s.aspect<1.5?1.5:1.75,-2),s.updateMatrixWorld(),u.position.copy(s.position),gt(oi,dn),lt.value=yt.value=K.time.value=h.uniforms.time.value=dn,zt.visible&&dt(de.matches?0:mt),et.position.x=Math.sin(dn*.05)*2;for(let Tt of se){de.matches||(Tt.car.position.x+=Tt.speed*mt),Math.abs(Tt.car.position.x)>17&&(Tt.car.position.x=-17*Math.sign(Tt.speed));let be=(dn-Tt.hop)/.55;Tt.car.position.y=kn+.11+(be>0&&be<1?Math.sin(be*Math.PI)*.9:0),Tt.car.rotation.z=be>0&&be<1?Math.sin(be*Math.PI*2)*.16:0}return Fe.forEach(({b:Tt,x:be,speed:we},Ee)=>{Tt.position.set(be+Math.sin(dn*we+Ee)*.9,.02+Math.sin(dn*1.1+Ee*2)*.06,Tt.position.z),Tt.rotation.z=Math.sin(dn*.95+Ee)*.05,Tt.rotation.x=Math.sin(dn*.8+Ee*1.7)*.04}),!0},e}var oh="Hi Vatsal, let\u2019s talk!",ir=.2,as=Math.PI/2,gn=(i,t,e)=>i+(t-i)*e,ye=(...i)=>new N(...i),Bi=(i,t=40)=>new Cn((i[0][1]>i.at(-1)[1]?i.reverse():i).map(e=>new ot(...e)),t),ra=(i,t,e=24,n=6)=>new Xn(new Un(i.map(s=>ye(...s))),e,t,n),Ls=(...i)=>{let t=new oe;return t.add(...i),t};function Ny(){let i=(e={})=>Ae(un(),{ground:-.06,rise:.34,...e}),t={ground:-9,rise:1};return{wood:i({wear:.6,scale:.8,run:[.12,2.6],bump:.007,roughness:.44,...t}),plaster:i({wear:.1,scale:.6,bump:.02,roughness:.95,ground:-1.2,rise:4.5}),linen:i({wear:.1,scale:4,run:[2,2],bump:.004,roughness:1,side:je,emissive:"#ffe2bd",emissiveIntensity:0,...t}),enamel:i({wear:.08,scale:2,bump:.002,roughness:.24,...t}),steel:i({wear:.15,scale:3,bump:.003,metalness:1,roughness:.28}),brass:i({wear:.2,scale:2,bump:.003,metalness:1,roughness:.28}),casing:i({wear:.14,scale:5,bump:.005,roughness:.5}),caps:i({wear:.14,scale:7,bump:.006,roughness:.58}),rubber:i({wear:.2,scale:4,bump:.006,roughness:.7}),paper:i({wear:.14,scale:3,bump:.006,roughness:.9,side:je,emissive:"#fff1dc",emissiveIntensity:.16,...t}),satin:i({wear:.06,scale:3,bump:.0015,roughness:.33,...t}),smoke:new _e({vertexColors:!0,roughness:.1,envMapIntensity:2.2,transparent:!0,opacity:.34,depthWrite:!1}),cream:i({wear:.08,scale:5,bump:.004,roughness:.42,...t}),polish:i({wear:.04,scale:2,bump:.001,metalness:1,roughness:.16,...t}),gloss:new _e({vertexColors:!0,roughness:.07,metalness:.1})}}function wm(i){let n=document.createElement("canvas"),s=n.getContext("2d");n.width=192,n.height=128,s.scale(2,2);let r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=s.createLinearGradient(0,0,0,46);(i?["#101a3c","#2b2f63","#8a4f6d"]:["#8fb7da","#cfdfe9","#f6e4cd"]).forEach((c,h)=>o.addColorStop(h/2,c)),s.fillStyle=o,s.fillRect(0,0,96,64),[[i?"#343358":"#bccad4",20,15],[i?"#1d1e3c":"#98aab8",12,19]].forEach(([c,h,u],d)=>{s.fillStyle=c;for(let p=-2;p<98;){let m=3+a()*6,_=u-9+a()*h*(p<50?.22:1);if(s.fillRect(p,46-_,m-(d?.6:0),_),!i){s.fillStyle="#ffffff30";for(let g=47-_;g<45;g+=1.5)s.fillRect(p+.4,g,m-1.4,.55);s.fillStyle=c}p+=m}}),s.fillStyle=i?"#1a2146":"#8fb0bd",s.fillRect(0,45,96,19),s.fillStyle=i?"#d98f5a30":"#ffffff48";for(let c=0;c<90;c++){let h=46+a()**1.6*18;s.fillRect(a()*96,h,1.5+a()*(h-42)*.5,.35)}s.strokeStyle=i?"#d9a06a":"#f4f1ea",s.lineWidth=.8,s.beginPath(),s.moveTo(0,44),s.lineTo(62,44),s.moveTo(23,45),s.lineTo(25,20),s.lineTo(27,45),s.stroke(),s.lineWidth=.35,s.beginPath();for(let c=1;c<7;c++)for(let h of[-1,1])s.moveTo(25,20+c),s.lineTo(25+h*c*3,44);s.stroke();let l=rn(768,512,c=>{c.imageSmoothingQuality="high",c.drawImage(n,0,0,768,512),c.globalCompositeOperation="screen";for(let h=0;i&&h<120;h++)c.globalAlpha=.2+a()*.5,c.fillStyle=["#ffb35c","#ffd9a0","#ff7d4a","#9db8ff","#ffc87a"][h%5],c.beginPath(),c.arc(a()*768,512*(.4+a()*.36),4+a()*9,0,7),c.fill()});return l.paint(),l.map}function Uy(i){let t=ye(0,.42,0),e=ye(.72,2.02,0),n=ye(-.78,3.3,0),s=(f,v,w,M=.032)=>ra([f,v].map(y=>[y.x,y.y,y.z+w]),M,1,10),r=(f,v,w)=>{let M=v.clone().sub(f),y=ye(-M.y,M.x,0).normalize(),S=[];for(let x=0;x<=112;x++){let b=x*Math.PI/4;S.push(f.clone().addScaledVector(M,x/112).addScaledVector(y,Math.cos(b)*.055).add(ye(0,0,w+Math.sin(b)*.055)).toArray())}return ra(S,.0125,200,4)},a=(f,v,w,M="#d8dae0")=>[ee(v,w,v,24),M,f.toArray(),[as,0,0]],o=Ls(ft([[Bi([[0,.15],[.6,.15],[.68,.125],[.7,.07],[.7,0],[0,0]],56),We],[Bi([[0,.44],[.1,.42],[.13,.3],[.13,.2],[.2,.15],[0,.15]],28),We]],i.enamel),ft([[s(t,e,.1),"#dfe1e6"],[s(t,e,-.1),"#dfe1e6"],[s(e,n,.07),"#dfe1e6"],[s(e,n,-.07),"#dfe1e6"],[r(ye(.08,.6,0),ye(.4,1.3,0),.17),"#c6c9d1"],[r(ye(.08,.6,0),ye(.4,1.3,0),-.17),"#c6c9d1"],a(t,.085,.44),a(e,.1,.34),a(n,.07,.2),a(ye(.4,1.3,0),.03,.42),a(ye(.08,.6,0),.03,.42)],i.steel));o.add(ft([[ra([[.5,.05,-.3],[.9,.03,-.5],[1.4,.03,-.35],[2.4,.03,-.9]],.03,24),"#2b2830"]],i.rubber));let l=new oe,c=[[0,.2],[.11,.19],[.15,.12],[.155,-.1],[.2,-.16],[.36,-.3],[.54,-.55],[.63,-.82],[.645,-.83]],h=new _e({color:"#fff4df",roughness:.6,side:je,emissive:"#ffb765",emissiveIntensity:0}),u=new Wt(Bi([[.16,-.14],[.345,-.31],[.525,-.56],[.632,-.826]],48),h),d=new Wt(new nn(.15,24,16),new Je({color:"#fff",toneMapped:!1}));d.position.y=-.52;let p=ft([[Bi(c,56),We],[new sn(.64,.016,8,56),We,[0,-.826,0],[as,0,0]]],i.enamel),m=new oe,_=[];for(let f=0;f<17;f++)_.push([new nn(.018,6,5),"#e0b45a",[0,-f*.041,0]]);_.push([Bi([[0,0],[.03,-.02],[.05,-.12],[.045,-.17],[0,-.19]],16),"#e0b45a",[0,-.69,0]]),m.add(ft(_,i.brass)),m.children[0].castShadow=!1,m.position.set(-.3,-.72,.28),l.add(p,u,d,m),l.position.copy(n);let g=Ls(o,l);return Object.assign(g,{head:l,chain:m,inner:h,bulb:d})}function Fy(i){let t=[[...Array(13).fill(1),2],[1.5,...Array(12).fill(1),1.5],[1.75,...Array(11).fill(1),2.25],[2.25,...Array(10).fill(1),1.75,1],[1.25,1.25,1.25,6.25,1.25,1.25,1.25,1.25]],e=[],n=[],s=0;t.forEach((d,p)=>{let m=-7.5;d.forEach((_,g)=>{let f=Kt(_*ir-.018,.13,ir-.018,.028,2),v=f.attributes.position,w=(m+_/2)*ir,M=(p-2)*ir,y=p===2&&g===d.length-1;for(let S=0;S<v.count;S++)v.getY(S)>0&&(v.setX(S,v.getX(S)-Math.sign(v.getX(S))*.02),v.setZ(S,v.getZ(S)*.8-.006));n.push([f,y||!p&&!g?We:_>1&&_<6||p===4&&g!==3||g===d.length-1?"#8a82b8":"#eae3d5",[w,.2,M]]),e.push({cx:w,cz:M,w:_*ir,start:s,count:v.count,enter:y,down:0,to:0}),s+=v.count,m+=_})});let r=ft(n,i.caps),a=r.geometry.attributes.position.array.slice(),o=rn(64,64,d=>{d.strokeStyle="#fff",d.lineWidth=6,d.lineJoin=d.lineCap="round",d.beginPath(),d.moveTo(50,16),d.lineTo(50,36),d.lineTo(14,36),d.moveTo(26,24),d.lineTo(14,36),d.lineTo(26,48),d.stroke()});o.paint();let l=e.find(d=>d.enter),c=new Wt(new Ce(.13,.13).rotateX(-as),new _e({map:o.map,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2}));c.position.set(l.cx,.267,l.cz);let h=Ls(ft([[Kt(3.14,.17,1.14,.05,3),"#e6dfd0",[0,.085,0]]],i.casing),ft([[Nt(3.02,.02,1.02),"#3a3545",[0,.172,0]]],i.rubber),r,c),u=ft([[ra([[.9,.08,-.56],[.95,.05,-.85],[.5,.035,-1.5],[.2,.035,-2.4],[.1,.035,-3.6]],.03,24),We]],i.rubber);return h.add(u),h.rotation.x=.045,h.position.y=.03,Object.assign(h,{keys:e,move(d){let p=r.geometry.attributes.position;for(let m=d.start;m<d.start+d.count;m++)p.array[m*3+1]=a[m*3+1]-d.down*.062;p.needsUpdate=!0,d.enter&&(c.position.y=.267-d.down*.062)}})}function Tm(i,t,e){let n=new $e,s=i/2-e,r=t/2-e,a=.8;for(let[o,l,c]of[[1,1,0],[-1,1,1],[-1,-1,0],[1,-1,1]])for(let h=0;h<=20;h++){let u=(c?20-h:h)/20*as,d=o*(s+e*Math.cos(u)**a),p=l*(r+e*Math.sin(u)**a);n[n.curves.length||n.started?"lineTo":"moveTo"](d,p),n.started=!0}return n.closePath(),n}function Oy(i){let t=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),e=1.06,n=2.2,s=.245,r=.038,a=rn(640,1381,(f,{chat:v,text:w,sent:M,away:y})=>{f.setTransform(2,0,0,2,0,0);let S=f.createLinearGradient(0,0,320,690);(v?["#f6f1ff","#efe7f8"]:["#33277a","#7a4aa8","#e9734a"]).forEach((E,P,L)=>S.addColorStop(P/(L.length-1),E)),f.fillStyle=S,f.fillRect(0,0,320,691);let x=(E,P,L,I,U,O)=>{f.fillStyle=O,f.beginPath(),f.roundRect(E,P,L,I,U),f.fill()};x(112,17,96,28,14,"#08070b"),x(183,24,14,14,7,"#1b2036");let b=(E,P,L)=>{f.fillStyle=go,ku.forEach((I,U)=>[...I].forEach((O,k)=>{O==="X"&&f.fillRect(E+k*L,P+U*L,L+.5,L+.5)}))},R=(E,P,L,I,U,O)=>{f.font="700 "+P+"px PlusJakartaSans, Arial",f.fillStyle=O;let k="";for(let B of E.split(" "))f.measureText(k+B).width>U&&(f.fillText(k,L,I),I+=P*1.18,k=""),k+=B+" ";f.fillText(k,L,I)};if(x(116,674,88,5,3,v?"#2a263866":"#ffffffb0"),!v){f.textAlign="center",f.fillStyle="#fff",f.font="650 29px PlusJakartaSans, Arial",f.fillText("Mumbai",160,112),f.font="780 96px PlusJakartaSans, Arial",f.fillText(t.format(new Date),160,202),x(65,292,190,136,42,"#211f2b"),y||b(105,326,13.75),x(26,548,268,86,43,"#fffffff2"),f.fillStyle=On,f.font="750 39px PlusJakartaSans, Arial",f.fillText("Say hi",160,605);return}f.textAlign="left",x(24,74,78,62,20,"#211f2b"),y||b(39,90,6),f.font="800 32px PlusJakartaSans, Arial",f.fillStyle=On,f.fillText("Say hi",118,116),x(20,166,236,116,[34,34,34,10],"#fff"),R("What\u2019s on your mind?",36,42,216,205,On),w&&(x(56,308,246,w.length>10?148:90,[38,38,10,38],Sn),R(w,43,80,366,210,"#fff")),x(22,574,276,76,38,M?"#d9f2e4":"#fff"),f.textAlign="center",f.font="750 31px PlusJakartaSans, Arial",f.fillStyle=M?"#176b4a":"#6d677c",f.fillText(M?"Now for real":w.length<oh.length?"Tap the keys":"Press Enter",160,623)});a.map.anisotropy=8;let o=(f,v)=>new Ya(Tm(e-f*2,n-f*2,s-f)).translate(0,n/2,v),l=new Je({map:a.map,toneMapped:!1}),c=new Wt(o(r,.076),l),h=c.geometry.attributes.position,u=c.geometry.attributes.uv;for(let f=0;f<h.count;f++)u.setXY(f,h.getX(f)/(e-r*2)+.5,(h.getY(f)-r)/(n-r*2));let d=$s(new mn(Tm(e,n,s),{depth:.07,bevelSize:.026,bevelOffset:-.026,bevelThickness:.03,bevelSegments:5}).translate(0,n/2,-.03),.9),p=[[-1,1.62,.1],[-1,1.4,.17],[-1,1.18,.17],[1,1.45,.28]].map(([f,v,w])=>[Kt(.03,w,.045,.014,3),"#c9c7d4",[f*(e/2+.002),v,.005]]),m=Ls(ft([[d,"#c9c7d4"],...p],i.polish),ft([[o(.012,.0715),"#060509"]],i.gloss),c);for(let f of m.children)f.receiveShadow=!1;m.position.set(0,.13,.02),m.rotation.x=-.24;let _=ft([[Kt(.8,.17,.56,.06,4),"#8d5f38",[0,.085,-.06]]],i.wood),g=ft([[ra([[-.25,.12,-.2],[-.25,.75,-.42],[0,.98,-.47],[.25,.75,-.42],[.25,.12,-.2]],.025,30,8),"#d3a550"]],i.brass);return Object.assign(Ls(_,g,m),{glass:l,body:m,paint:a.paint})}function By(i){let t=d=>.3+d*.075,e="#5f4bcf",n=new oe,s=ft([[Bi([[0,.02],[.27,.02],[.3,.05],[t(.3),.3],[t(1.2),1.2],[t(1.2)-.02,1.2],[.285,.09],[0,.09]],56),"#aeb4cc"]],i.smoke);s.castShadow=!1,s.renderOrder=2;let r=ft([[Bi([[0,.095],[.27,.095],[.285,.13],[t(.86)-.032,.86],[t(.86)-.032,.9],[0,.9]],48),"#a8734b"],[Bi([[t(.88)-.03,.885],[t(.93)-.03,.93],[t(.94)-.05,.955],[.18,.945],[0,.95]],48),"#e3c7a6"]],i.cream),a=Bi([[0,1.16],[.4,1.16],[.418,1.18],[.418,1.36],[.4,1.395],[.3,1.43],[0,1.44]],64),o=a.attributes.position;for(let d=0;d<o.count;d++){let p=o.getY(d),m=Math.atan2(o.getZ(d),o.getX(d)),_=p>1.17&&p<1.37?1+.016*Math.cos(m*32):1;o.setX(d,o.getX(d)*_),o.setZ(d,o.getZ(d)*_)}let l=[.26,.36,.46,.56,.66,.76].map((d,p)=>[new sn(t(d)+.003,.007,5,14,p%2?.28:.5).rotateX(as).rotateY(-1.3).translate(0,d,0),"#f4efe8"]),c=ft([...l,[a,e],[Bi([[0,1.43],[.13,1.43],[.125,1.53],[.11,1.55],[0,1.55]],32),"#4836ab",[-.13,0,.1]],[Kt(.17,.06,.46,.028,3),We,[-.13,1.575,.02]],[ee(.045,.2,.045,16),"#4836ab",[-.13,1.5,-.2],[0,0,as]],[ra([[.16,1.42,.2],[.2,1.6,.2],[.24,1.72,.08],[.24,1.72,-.08],[.2,1.6,-.2],[.16,1.42,-.2]],.034,36,10),e]],i.satin);n.add(r,s,c);let h=r.geometry.attributes.position,u=h.array.slice();return n.slosh=(d,p)=>{for(let m=0;m<h.count;m++)u[m*3+1]>.8&&(h.array[m*3+1]=u[m*3+1]+u[m*3]*d+u[m*3+2]*p);h.needsUpdate=!0},n}function zy(i){let t=[0,.02,-.72],e=o=>[[...t,o*.05,.2,.5,o*.5,.3,.5]],n=o=>[[...t,o*.05,.2,.5,0,-.08,.5]],s=new Se,r=[e(1),e(-1),n(1),n(-1)].flat(2);s.setAttribute("position",new te(r,3)),s.setAttribute("uv",new te(new Float32Array(24),2)),s.computeVertexNormals();let a=ft([[s,"#fffaf0"]],i.paper);return Ls(a)}var Zn,ah;function nr(i){if(window.AudioContext)try{if(Zn||=new AudioContext,Zn.resume(),!ah){ah=Zn.createBuffer(1,Zn.sampleRate,Zn.sampleRate);let r=ah.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1}let t=Zn.currentTime+.004,e=.92+Math.random()*.16,n=(r,a,o,l,c=.002,h=a)=>{let u=Zn.createBufferSource(),d=Zn.createBiquadFilter(),p=Zn.createGain();u.buffer=ah,d.type="bandpass",d.frequency.setValueAtTime(a,r),d.frequency.exponentialRampToValueAtTime(h,r+l),p.gain.setValueAtTime(1e-4,r),p.gain.linearRampToValueAtTime(o,r+c),p.gain.exponentialRampToValueAtTime(1e-4,r+l),u.connect(d).connect(p).connect(Zn.destination),u.start(r,Math.random()*.4),u.stop(r+l)},s=(r,a,o,l,c="sine")=>{let h=Zn.createOscillator(),u=Zn.createGain();h.type=c,h.frequency.setValueAtTime(a*1.4,r),h.frequency.exponentialRampToValueAtTime(a,r+.02),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(o,r+.002),u.gain.exponentialRampToValueAtTime(1e-4,r+l),h.connect(u).connect(Zn.destination),h.start(r),h.stop(r+l)};if(i==="key"||i==="deep"){let r=i==="deep"?.72:1;s(t,205*r*e,.2,.09/r),n(t,2100*r*e,.3,.035),n(t+.07,3e3*r*e,.09,.025)}if(i==="lamp"&&(n(t,3400,.3,.018),s(t,620,.05,.03,"triangle"),n(t+.055,2300,.36,.026),s(t+.055,380,.09,.05,"triangle")),i==="ball"&&[0,.3,.52,.68,.79].forEach((r,a)=>{s(t+r,880*e,.2*.62**a,.05),n(t+r,4200,.1*.62**a,.012)}),i==="shake")for(let r=0;r<9;r++){let a=t+.1+r*.117;n(a,900*e,.1,.08,.02),n(a+.03,3600+r%3*500,.07,.02),s(a+.03,1500+r%3*260,.018,.035)}i==="plane"&&n(t,500,.16,.9,.25,1500)}catch{}}async function Am(i){let t=Bn(i,{fov:27,shadow:5.4,sharp:!0}),{scene:e,camera:n,sun:s,sky:r}=t,a=Ny(),o=document.documentElement,l={lamp:o.classList.contains("night"),chat:!1,text:"",sent:!1,away:o.classList.contains("buddy-away")},c=new Wt(new Ce(20,13.4),new Je({map:wm(!1),toneMapped:!1})),h=new Wt(c.geometry,new Je({map:wm(!0),transparent:!0,toneMapped:!1}));c.position.set(2,2.3,-18),h.position.set(2,2.3,-17.9),e.add(c,h),await De();let u=[];for(let V=0;V<5;V++)u.push([Kt(16,.3,1.66,.012,1),["#8a6342","#7f5a3b","#936b49","#84603f","#8d6645"][V],[0,-.15,-1.9+V*1.665]]);let d=ft(u,a.wood),p="#ece6dc",m=ft([[Kt(12,.2,.5,.03),p,[-2.4,.2,-2.95]],[Nt(.16,8,.2),p,[-.62,4.2,-2.98]],[Nt(.16,8,.16),p,[-5.2,4.2,-2.98]],[Nt(.09,8,.12),"#cfc8bd",[-.5,4.2,-2.9]]],a.enamel),_=ft([[Nt(7,12,.3),"#cfc3dc",[6.1,4,-3]],[Nt(16,1.6,.3),"#cfc3dc",[-2,-.7,-3]]],a.plaster),g=new Ce(1.9,9,96,1),f=g.attributes.position;for(let V=0;V<f.count;V++)f.setZ(V,Math.sin(f.getX(V)*15)*.1+Math.sin(f.getX(V)*6.3+1)*.09);g.computeVertexNormals();let v=ft([[g,"#efe3d2",[2.55,4.3,-2.4]]],a.linen);e.add(d,m,_,v),await De();let w=Uy(a);await De();let M=Fy(a);await De();let y=Oy(a),S=zy(a);w.position.set(1.72,0,-1.15),w.rotation.y=.42,w.head.rotation.set(-.34,0,-.3),M.position.set(.12,.03,.72),M.rotation.y=.1,y.position.set(-1.95,0,.35),y.rotation.y=.12,await De();let x=By(a),b=ye(-.86,0,-.62);x.position.copy(b),x.rotation.y=.1;let R=new $e,E=(V,et,J)=>$s(new mn(V,{depth:et,bevelSize:.006,bevelOffset:-.006,bevelThickness:.006,bevelSegments:2,curveSegments:24}).rotateX(-as).translate(0,J,0),.6);R.moveTo(-.12,-.6),R.bezierCurveTo(-.16,-.44,-.4,-.42,-.55,-.2),R.bezierCurveTo(-.78,.14,-.7,.95,0,.97),R.bezierCurveTo(.7,.95,.78,.14,.55,-.2),R.bezierCurveTo(.4,-.42,.16,-.44,.12,-.6);let P=Ls(ft([[E(R,.05,.05),"#d9b98a"],[Kt(.25,.17,.86,.07,3),"#8a5530",[0,.085,.86]]],a.wood),ft([[E(R,.03,.1),"#c01f17"]],a.rubber));P.position.set(2.5,0,.55),P.rotation.y=.5;let L=ft([[new nn(.2,32,20),"#fbf7ee"]],a.casing),I=ye(2.33,.33,.35),U=ye(1.75,.1,1.95);S.rotation.order="YXZ";let O=Kt(.46,.27,.46,.06,4),k=O.attributes.position;for(let V=0;V<k.count;V++){let et=1-.2*(k.getY(V)/.27+.5);k.setX(V,k.getX(V)*et),k.setZ(V,k.getZ(V)*et)}let B=rn(128,128,V=>{V.fillStyle="#fff",V.font="800 40px PlusJakartaSans, Arial",V.textAlign="center",V.textBaseline="middle",V.fillText(".com",62,66)});B.paint();let q=new Wt(new Ce(.36,.36).rotateX(-as).translate(0,.274,0),new _e({map:B.map,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2})),G=Ls(ft([[O,We,[0,.136,0]]],a.satin),q);G.rotation.order="YXZ",G.position.set(-1.72,.08,1.62),G.rotation.set(.5,-.42,0),G.scale.setScalar(.88);let $=rn(512,420,V=>{let et=(J,K,_t,Rt)=>{V.setTransform(64,0,0,64,256,180),V.translate(J,K),V.rotate(-_t),V.beginPath(),Rt(),V.fill()};V.fillStyle="#1c0f0a";for(let[J,K]of[[5,.75],[20,.5]])V.globalAlpha=K,V.filter="blur("+J+"px)",et(.12,.74,.1,()=>V.roundRect(-1.57,-.57,3.14,1.14,.08)),et(-1.95,.3,.12,()=>V.roundRect(-.4,-.28,.8,.56,.08)),et(1.72,-1.15,0,()=>V.arc(0,0,.69,0,7)),et(b.x,b.z,0,()=>V.arc(0,0,.29,0,7)),et(2.5,.55,.5,()=>{V.arc(0,-.32,.6,0,7),V.rect(-.12,.2,.24,1.05)}),et(-1.72,1.65,-.42,()=>V.roundRect(-.2,-.18,.4,.4,.06))});$.paint();let rt=new Wt(new Ce(8,6.5625).rotateX(-as),new Je({map:$.map,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1}));rt.position.set(0,.003,.46875),e.add(rt),e.add(w,M,y,S,x,P,L,G),s.position.set(-6.5,8,-5.2),s.target.position.set(0,0,.3),s.shadow.radius=2.6,s.shadow.autoUpdate=!1;let Z=new Qa("#ffc98f",0,14,.92,.75,1.7);w.updateMatrixWorld(),Z.position.copy(w.head.localToWorld(ye(0,-.45,0))),Z.target.position.copy(w.head.localToWorld(ye(.02,-4,-.5))),Z.castShadow=!0,Z.shadow.autoUpdate=!1,Z.shadow.mapSize.set(1024,1024),s.shadow.mapSize.set(1024,1024),Z.shadow.camera.near=.6,Z.shadow.bias=-8e-4,Z.shadow.normalBias=.02,Z.shadow.radius=2.6;let pt=rn(128,128,V=>{let et=V.createRadialGradient(64,64,0,64,64,64);et.addColorStop(0,"#ffd59a"),et.addColorStop(.25,"#ff9c4a66"),et.addColorStop(1,"#ff8a3000"),V.fillStyle=et,V.fillRect(0,0,128,128)});pt.paint();let H=new Pa(new Ur({map:pt.map,blending:Ms,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));H.scale.setScalar(3.4),H.position.copy(w.head.localToWorld(ye(0,-.72,0))).add(ye(-.25,0,.95)),e.add(Z,Z.target,H);let at=l.lamp?1:0,ut=at,tt=0,lt=9,Et=9,Xt=9,wt=9,Lt=9,Ot=2,nt="",vt=0,ct={x:0,y:0,tx:0,ty:0},[Pt,St,qt]=i.parentNode.querySelectorAll("button"),Ft=i.parentNode.querySelector("[role=status]"),Qt=()=>Pt.setAttribute("aria-pressed",l.lamp),se=()=>y.paint(l),jt=()=>t.wake(),z=V=>{V.to=1,V.hold=.09,jt()},Fe=()=>{l.chat||(l.chat=!0,wt=0)},ae=M.keys.slice(14,54).filter(V=>V.w===ir);t.lamp=()=>{l.lamp=!l.lamp,lt=0,Ot=2,nr("lamp"),Qt(),jt()},t.type=V=>{let et=V||ae[vt=(vt+11)%ae.length];if(et.enter)return t.send();z(et),Fe(),nr(et.w>.3?"deep":"key"),l.sent&&Object.assign(l,{sent:!1,text:""}),l.text=oh.slice(0,l.text.length+2),Ft.textContent=l.text===oh?"Your note is ready. Send the plane.":"",se()},t.send=()=>{z(M.keys.find(V=>V.enter)),Fe(),nr("deep"),Et>3&&nr("plane"),l.text=oh,l.sent=!0,Et>3&&(Et=0),Ft.textContent="Off it goes. For a real reply, pick a link.",de.matches||document.querySelectorAll(".contacts a").forEach((V,et)=>V.animate([{},{transform:"translateY(-6px)"},{}],{duration:420,delay:500+et*90,easing:"ease-in-out"})),se()},t.phone=()=>{l.chat?Object.assign(l,{chat:!1,text:"",sent:!1}):Fe(),nr("key"),se(),jt()},t.ball=()=>{Xt=0,de.matches||nr("ball"),jt()},Pt.onclick=t.lamp,St.onclick=()=>t.type(),qt.onclick=t.send,Qt(),t.shake=()=>{Lt>1.3&&(Lt=0,nr("shake")),jt()};let Me=new to,yt=new ot,Le=ye(),zt={},Yt=V=>{let et=i.getBoundingClientRect();Me.setFromCamera(yt.set((V.clientX-et.left)/et.width*2-1,1-(V.clientY-et.top)/et.height*2),n);let J="",K=99;for(let[it,xt]of Object.entries(zt))for(let Mt of xt)if(Me.ray.intersectBox(Mt,Le)){let Ht=Le.distanceTo(n.position);Ht<K&&(K=Ht,J=it)}if(J!=="keys")return[J];let _t=new Zi().copy(Me.ray).applyMatrix4(M.matrixWorld.clone().invert()),Rt=(.24-_t.origin.y)/_t.direction.y,D=_t.at(Rt,ye()),j,ht=9;for(let it of M.keys){let xt=Math.max(0,Math.abs(D.x-it.cx)-it.w/2)+Math.max(0,Math.abs(D.z-it.cz)-ir/2);xt<ht&&(ht=xt,j=it)}return["keys",j]};i.addEventListener("click",V=>{if(V.target!==t.canvas)return;let[et,J]=Yt(V);et==="lamp"&&t.lamp(),et==="keys"&&t.type(J),et==="phone"&&t.phone(),et==="plane"&&t.send(),et==="ball"&&t.ball(),et==="bottle"&&t.shake()}),i.addEventListener("pointermove",V=>{if(V.pointerType!=="mouse")return;let et=i.getBoundingClientRect(),[J]=V.target===t.canvas?Yt(V):[""];ct.tx=(V.clientX-et.left)/et.width-.5,ct.ty=(V.clientY-et.top)/et.height-.5,J!==nt&&(nt=J,t.canvas.style.cursor=J&&!(de.matches&&(J==="ball"||J==="bottle"))?"pointer":""),jt()},{passive:!0}),i.addEventListener("pointerleave",()=>{ct.tx=ct.ty=0,nt="",jt()}),new MutationObserver(()=>{let V=o.classList.contains("night");V!==t.night&&(t.night=V,l.lamp!==V&&(l.lamp=V,Ot=2,Qt()),jt());let et=o.classList.contains("buddy-away");et!==l.away&&(l.away=et,se(),jt())}).observe(o,{attributeFilter:["class"]}),t.night=l.lamp;let C=new Un([U,ye(1.5,.5,1.1),ye(.7,1.5,.1),ye(-.9,2.5,-.6),ye(-2.3,3.1,-1.4),ye(-3.9,4.9,-1.9)]),T=ye(),X=ye(),dt=ye();t.fit=()=>{let V=n.aspect<1.12,J=Math.max((V?5.5:6.5)/2/Math.tan(n.fov*Math.PI/360)/n.aspect,V?10.2:9.6);dt.set(V?-.12:.2,V?1.42:1.46,0),X.copy(dt).add(ye(-.27,.2,.94).normalize().multiplyScalar(J)),n.position.copy(X),n.lookAt(dt),n.updateMatrixWorld(),U.set(V?1.12:1.75,.1,V?1.98:1.95),C.updateArcLengths(),zt.plane=[new Mn().setFromCenterAndSize(U.clone().setY(.2),ye(1.1,.45,.9))],e.updateMatrixWorld();let K=y.body.localToWorld(ye(0,1.05,.08)).project(n),_t=y.body.localToWorld(ye(.29,1.05,.08)).project(n);for(let[Rt,D]of[["x",K.x*50+50],["y",50-K.y*50],["w",(_t.x-K.x)*100]])i.style.setProperty("--phone-"+Rt,D.toFixed(1)+"%")},t.warm=[...[c,h,y.glass].map(V=>()=>Vc().initTexture((V.material||V).map)),()=>t.frame(0,0)],t.frame=(V,et)=>{let J=de.matches,K=(it,xt,Mt)=>J||Math.abs(xt-it)<.002?xt:it+(xt-it)*(1-Math.exp(-V*Mt)),_t=at+ut+tt+ct.x+ct.y;at=K(at,l.lamp?1:0,l.lamp?11:16),ut=K(ut,l.lamp||t.night?1:0,3.2),tt=K(tt,l.chat?1:0,9),ct.x=J?0:K(ct.x,ct.tx,4),ct.y=J?0:K(ct.y,ct.ty,4);let Rt=_t!==at+ut+tt+ct.x+ct.y;J&&(lt=Et=Xt=wt=Lt=9);let D=at*(lt<.3&&l.lamp?.55+.45*Math.sin(lt*62)**2:1);lt<2.4&&(lt+=V,Rt=!0);let j=lt<.22?Math.sin(lt/.22*Math.PI):0,ht=lt<2.4?Math.exp(-lt*2.2)*Math.sin(lt*9):0;w.chain.position.y=-.72-j*.13,w.chain.rotation.set(ht*.1,0,.3+ht*.3),w.head.rotation.z=-.3+j*.045+ht*.015,Z.intensity=D*84,w.inner.emissiveIntensity=D*1.5,H.material.opacity=D*.62,w.bulb.material.color.setRGB(1,gn(.97,.93,D),gn(.92,.74,D)).multiplyScalar(gn(gn(.82,.34,ut),1,D)),h.material.opacity=ut,h.visible=ut>0,s.intensity=gn(3.5,.5,ut),s.color.setRGB(gn(1,.42,ut),gn(.89,.55,ut),gn(.72,1,ut)),r.intensity=gn(.5,.2,ut)+D*.08,r.color.setRGB(gn(1,.5,ut),gn(1,.55,ut),1),r.groundColor.setRGB(gn(.72,.3,ut)+D*.5,gn(.55,.2,ut)+D*.25,gn(.5,.3,ut)),e.environmentIntensity=gn(.54,.1,ut)+D*.07,a.linen.emissiveIntensity=gn(.3,0,ut);for(let it of M.keys)(it.to||it.down)&&(J?it.to=it.down=0:(it.down=ze(it.down+(it.to?V*26:-V*11)),it.to&&(it.hold-=V)<0&&(it.to=0),Rt=!0),M.move(it));if(y.glass.color.setScalar(gn(gn(.86,.6,ut),1,tt)),wt<.5&&(wt+=V,Rt=!0),y.body.rotation.z=wt<.5?Math.sin(wt*90)*.012*(1-wt*2):0,Et<4&&(Et+=V,Rt=!0,Ot=Et<4?1:2),Et<2.1){let it=he(Et/2.1)**1.15;C.getPoint(it,S.position),C.getPoint(Math.min(1,it+.02),T),it<.97&&S.lookAt(T.sub(S.position).negate().add(S.position)),S.rotateZ(Math.sin(Et*4.2)*.35*he(Et)),S.scale.setScalar(1)}else S.position.copy(U),S.rotation.set(.06,.55,.12),S.scale.setScalar(Math.max(.001,gi((Et-2.8)/.6)));Xt<1.1&&(Xt+=V,Rt=!0,Ot=Math.max(Ot,1)),L.position.copy(I);for(let[it,xt,Mt]of[[0,.3,.9],[.3,.52,.5],[.52,.68,.26],[.68,.79,.12]])if(Xt>it&&Xt<xt){let Ht=(Xt-it)/(xt-it);L.position.y+=4*Ht*(1-Ht)*Mt}if(Lt<2.6){Lt+=V,Rt=!0,Ot=Math.max(Ot,1);let it=he(Lt/.2)*he((1.2-Lt)/.25),xt=Math.sin(Lt*27),Mt=Lt>.1&&Lt<2.5?Math.exp(-Math.max(0,Lt-1)*2.6):0;x.position.set(b.x+it*.05,it*(.42+xt*.15),b.z+it*.12),x.rotation.set(0,.1,it*(-.2+xt*.07)),x.slosh(Mt*Math.sin(Lt*15)*.34,Mt*Math.cos(Lt*12)*.2)}return n.position.copy(X).add(T.set(ct.x*.7,-ct.y*.35,0)),n.lookAt(dt),Ot&&(s.shadow.needsUpdate=Ot>1||at<.5,Z.shadow.needsUpdate=Ot>1||at>.01,Ot=0),Rt},se(),e.updateMatrixWorld();let st=(V,et=.03)=>new Mn().setFromObject(V).expandByScalar(et);return Object.assign(zt,{lamp:[st(w.head,.05),st(w.children[0].children[0]),new Mn(ye(1.6,.4,-1.9),ye(2.7,2.3,-.9))],keys:[new Mn().setFromObject(M.children[0]).expandByScalar(.09)],phone:[st(y)],bottle:[st(x)],ball:[new Mn().setFromCenterAndSize(I,ye(.55,.55,.55))]}),t}async function tw(){await document.fonts.load("800 80px PlusJakartaSans");let i=n=>document.querySelector(n),t=[()=>kp(i(".floaters")),()=>{let n=Gp(i(".pile")),s=i(".shake");return s.hidden=de.matches,s.onclick=n.shake,n},()=>Xp(i(".road .scene"),i(".road")),()=>rd(i("#campaigns .model"),"sale"),()=>rd(i("#growth .model"),"week"),()=>bm(i(".city .skyline"),i(".city")),()=>td(i(".gear.weights"),"weights"),()=>td(i(".gear.paddle"),"bat"),()=>lm(i(".net"))];try{for(let n of[Np,Up])await De(),n();for(let n of t){await De();let s=await n();await De(),await s.begin()}}catch(n){if(console.warn("3D scenes unavailable",n.message),!i(".scene.drawn"))throw n;return}Dp(),document.documentElement.dataset.world="ready";let e=i(".talk");new IntersectionObserver(async(n,s)=>{if(n.at(-1).isIntersecting){s.disconnect();try{await De();let r=await Am(e);await De(),await r.begin()}catch(r){console.warn("Desk unavailable",r.message)}}},{rootMargin:"250% 0px"}).observe(e)}export{tw as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
